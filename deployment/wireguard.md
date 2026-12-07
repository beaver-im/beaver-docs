<!--
  Copyright (c) 2024-2026 Beaver IM Team
  SPDX-License-Identifier: MIT
  Project: beaver-docs
  https://github.com/beaver-im/beaver-docs

  中文：
  本文件为海狸 IM（Beaver IM）开源项目源代码。
  版权所有 © 2024-2026 Beaver IM Team，基于 MIT 协议授权。
  禁止删除、篡改或替换本文件头部版权与许可声明。
  使用与商业授权说明：https://beaver-im.github.io/beaver-docs/community/license.html

  English:
  This file is part of the Beaver IM open-source project.
  Copyright (c) 2024-2026 Beaver IM Team. Licensed under the MIT License.
  Do not remove, alter, or replace this copyright and license header.
  Usage & commercial licensing: https://beaver-im.github.io/beaver-docs/community/license.html

  beaver-docs-header-v1
-->

# 多机组网（WireGuard）

## 为什么需要组网

Beaver IM 分布式部署时，etcd 注册、RPC 调用、服务发现都要求各节点能通过**固定地址**互相访问。

如果服务器来自不同厂商（阿里云、腾讯云、自建机房……），它们各自处在独立的 VPC 里，**互相看不到对方的内网**。此时只有两条路：

- 用公网 IP 互连：延迟高、端口全暴露、云厂商 NAT 还可能把回包路径改掉
- 先建一层虚拟内网：各节点在内网里用固定地址通信，公网只负责承载加密流量

本方案采用第二种，工具是 **WireGuard**。它代码量小、性能接近线速、配置只有几十行，是目前跨云组网最常用的选择。

组网完成后，所有服务的配置文件里只写 `10.66.0.x` 这类隧道地址，**不需要关心公网 IP**，后续换机器、加节点都不影响业务配置。

## 地址规划

| 节点 | 角色 | 公网地址 | 隧道地址 |
|---|---|---|---|
| A | 增值服务 | `203.0.113.11` | `10.66.0.11` |
| B | 核心服务 + 基础设施 | `203.0.113.12` | `10.66.0.12` |
| C | 增值服务 | `203.0.113.13` | `10.66.0.13` |

> 表中公网地址为文档示例地址，实际部署时替换成自己的服务器 IP。
> 隧道网段 `10.66.0.0/24` 可以按需更换，只要三台一致即可。

采用**全互联（mesh）**拓扑：任意两台之间都有直连隧道，不经过中转节点。三台机器时共 3 条链路，每台机器配 2 个 Peer。

## 前置条件

1. 每台机器都有**固定的公网 IP**（云服务器默认满足）
2. 云厂商安全组放行 **UDP 51820** 入站
3. 各节点系统时间准确（`timedatectl` 检查）

## 方案一：Ubuntu / Debian

内核 5.6 起 WireGuard 已进入主线，Ubuntu 20.04+ / Debian 11+ 都自带模块，**不需要编译**。

### 1. 安装

```bash
sudo apt update
sudo apt install -y wireguard wireguard-tools
```

### 2. 确认模块可用

```bash
sudo modprobe wireguard && echo OK
```

输出 `OK` 即通过。

### 3. 生成密钥

```bash
sudo -i
mkdir -p /etc/wireguard && chmod 700 /etc/wireguard
cd /etc/wireguard
umask 077
wg genkey > privatekey
wg pubkey < privatekey > publickey
chmod 600 privatekey
cat publickey
```

最后输出的 44 字符字符串是本机**公钥**，需要填到其他节点的配置里。

> **私钥永远不出本机。** `privatekey` 只用于本机 `wg0.conf` 的 `PrivateKey` 字段，不要复制、上传或发送给任何人。公钥则可以公开，它本来就是给对方用的。

### 4. 写入配置

```bash
cat > /etc/wireguard/wg0.conf <<EOF
[Interface]
Address = 10.66.0.11/24
ListenPort = 51820
PrivateKey = $(cat /etc/wireguard/privatekey)

[Peer]
# 节点 B
PublicKey = <节点B的公钥>
Endpoint = 203.0.113.12:51820
AllowedIPs = 10.66.0.12/32
PersistentKeepalive = 25

[Peer]
# 节点 C
PublicKey = <节点C的公钥>
Endpoint = 203.0.113.13:51820
AllowedIPs = 10.66.0.13/32
PersistentKeepalive = 25
EOF

chmod 600 /etc/wireguard/wg0.conf
```

`$(cat /etc/wireguard/privatekey)` 会自动展开成真实私钥，不需要手工抄写。

> heredoc 的 `<<EOF` **不能加引号**（写成 `<<'EOF'` 就不会展开变量了）。

### 5. 启动

```bash
systemctl enable --now wg-quick@wg0
wg show
```

## 方案二：CentOS 7

### 1. 为什么不能直接装

CentOS 7 的内核是 **3.10**，而 WireGuard 从 **5.6** 才进主线内核。直接 `yum install wireguard-tools` 只能装到命令行工具，`wg-quick up` 会报：

```
Error: Unknown device type
```

缺的是**内核模块**，不是工具。

另外，CentOS 7 已于 2024-06-30 EOL，两条常见路线都已经失效：

- **ELRepo `kmod-wireguard`**：el7 目录已清空，`yum install kmod-wireguard` 只会得到 `No package available`
- **`kernel-plus`**：依赖 `centosplus` 仓库，而云厂商的 CentOS 7 镜像把 `CentOS-Base.repo` 换成了自家源，里面没有 centosplus，`yum-config-manager` 会直接报 `repository not found`

所以只能走 **DKMS 现场编译**。它不换内核、不重启，对已有业务的机器是安全的。

### 2. 编译并安装模块

```bash
yum install -y epel-release
yum install -y gcc make dkms kernel-devel-$(uname -r) kernel-headers-$(uname -r)

curl -s -o /etc/yum.repos.d/jdoss-wireguard.repo \
  https://copr.fedorainfracloud.org/coprs/jdoss/wireguard/repo/epel-7/jdoss-wireguard-epel-7.repo

yum install -y wireguard-dkms wireguard-tools
```

第三条命令会现场编译，耗时 1~2 分钟。

### 3. 确认模块加载

```bash
dkms status
modprobe wireguard && echo OK
```

`dkms status` 必须是 `installed`：

```
wireguard/1.0.20220627, 3.10.0-1160.119.1.el7.x86_64, x86_64: installed
```

如果显示 `built`，说明编译成功但没装进模块树，`modprobe` 仍然会失败，通常是 `kernel-devel` 版本和 `uname -r` 不一致导致。

### 4. 锁定内核版本（必做）

DKMS 模块是**绑定内核版本**编译的。`yum update` 升级内核后模块会失配，而且这个问题不会当场报错，要等下次重启才暴露——那时机器起不来 WireGuard，依赖它的 etcd 全部失效。

```bash
grep -q '^exclude=' /etc/yum.conf || sed -i '1a exclude=kernel*' /etc/yum.conf
```

验证：

```bash
head -3 /etc/yum.conf
```

应看到 `exclude=kernel*` 出现在 `[main]` 之后。

> 这里用 `1a`（在第 1 行后追加）而不是匹配 `[main]`，是因为方括号在部分终端粘贴时会被吞掉，导致 `sed` 静默失效。

以后确实要升级内核，正确顺序是：升 `kernel-devel` → `dkms autoinstall` → `dkms status` 确认 `installed` → 再重启。

### 5. 生成密钥

```bash
mkdir -p /etc/wireguard && chmod 700 /etc/wireguard
cd /etc/wireguard
umask 077
wg genkey > privatekey
wg pubkey < privatekey > publickey
chmod 600 privatekey
cat publickey
```

### 6. 写入配置

与方案一相同，只需把 `Address` 换成本节点的隧道地址：

```bash
cat > /etc/wireguard/wg0.conf <<EOF
[Interface]
Address = 10.66.0.12/24
ListenPort = 51820
PrivateKey = $(cat /etc/wireguard/privatekey)

[Peer]
# 节点 A
PublicKey = <节点A的公钥>
Endpoint = 203.0.113.11:51820
AllowedIPs = 10.66.0.11/32
PersistentKeepalive = 25

[Peer]
# 节点 C
PublicKey = <节点C的公钥>
Endpoint = 203.0.113.13:51820
AllowedIPs = 10.66.0.13/32
PersistentKeepalive = 25
EOF

chmod 600 /etc/wireguard/wg0.conf
```

### 7. 启动

```bash
systemctl enable --now wg-quick@wg0
wg show
```

> CentOS 7 默认启用 firewalld，需要额外放行端口：
>
> ```bash
> firewall-cmd --permanent --add-port=51820/udp
> firewall-cmd --reload
> ```

## 配置字段含义

`[Interface]` 段描述**本机**，`[Peer]` 段描述**对端**，这是最容易填错的地方。

| 字段 | 位置 | 填谁的 |
|---|---|---|
| `Address` | Interface | 本机在隧道里的地址 |
| `ListenPort` | Interface | 本机监听端口，固定 `51820` |
| `PrivateKey` | Interface | 本机私钥 |
| `PublicKey` | Peer | **对端**的公钥 |
| `Endpoint` | Peer | **对端**的公网 IP 与端口 |
| `AllowedIPs` | Peer | **对端**的隧道地址，单机用 `/32` |
| `PersistentKeepalive` | Peer | 保持 NAT 映射，固定 `25` 秒 |

一句话记法：**Interface 全是自己的，Peer 全是对方的。**

`Endpoint` 的含义是“往这个地址发包”，所以要填对端。两台机器互相知道对方地址，各自都能主动发起连接，这就是 mesh。

## 安全组配置

WireGuard 走 **UDP 51820**，云厂商安全组默认只开 22，不放行这个端口的话 `wg show` 里永远没有握手。

最小权限配法：每台只允许另外两台的公网 IP 访问。

| 节点 | 规则 |
|---|---|
| A | UDP 51820 ← `203.0.113.12/32`、`203.0.113.13/32` |
| B | UDP 51820 ← `203.0.113.11/32`、`203.0.113.13/32` |
| C | UDP 51820 ← `203.0.113.11/32`、`203.0.113.12/32` |

只需要 IPv4 规则。`0.0.0.0/0` 是所有 IPv4，`::/0` 是所有 IPv6，两者是分开的两条规则；`Endpoint` 填的是 IPv4 地址，IPv6 规则用不上。

## 验证

三台全部启动后，逐项检查。

### 1. 接口地址

```bash
ip addr show wg0
```

应看到 `inet 10.66.0.x/24`。

### 2. 握手状态

```bash
wg show
```

正常输出：

```
interface: wg0
  public key: <本机公钥>
  private key: (hidden)
  listening port: 51820

peer: <对端公钥>
  endpoint: 203.0.113.12:51820
  allowed ips: 10.66.0.12/32
  latest handshake: 15 seconds ago
  transfer: 1.23 KiB received, 456 B sent
```

**`latest handshake` 和 `transfer` 有数值，说明隧道已建立。**

### 3. 连通性

```bash
ping -c 3 10.66.0.12
ping -c 3 10.66.0.13
```

三台互相 ping 通，组网完成。

### 4. 路由

```bash
ip route | grep wg0
```

应有一行 `10.66.0.0/24 dev wg0`。

## 扩容：新增节点

WireGuard 支持增量加节点，**已有链路不受影响**。

新增节点 D（`10.66.0.14`）：

1. 在 D 上生成密钥、写配置，`[Peer]` 段写 A、B、C 三个
2. 在 A、B、C 的 `wg0.conf` **末尾追加**一段 D 的 `[Peer]`
3. 三台执行 `systemctl restart wg-quick@wg0`
4. D 上执行 `systemctl enable --now wg-quick@wg0`

不需要修改 `[Interface]` 段，也不需要重新生成任何密钥。

## 常见问题

### 握手一直为空

按顺序排查：

1. 安全组是否放行 **UDP** 51820（不是 TCP）
2. `Endpoint` 填的是不是**对端**公网 IP
3. 对端 `PublicKey` 是不是**对端**公钥（填成自己的会静默失败）
4. 对端服务是否在运行：`systemctl status wg-quick@wg0`

### 有握手但 ping 不通

- 检查 `AllowedIPs`：应是对端的 `10.66.0.x/32`，不是 `/24`
- 检查本机防火墙：CentOS 7 的 firewalld、Ubuntu 的 ufw
- 检查路由：`ip route | grep wg0` 是否有 `10.66.0.0/24`

### 配置文件写成了空文件

执行 `cat > /etc/wireguard/wg0.conf` 后按 `Ctrl+C`，文件会被**截断成 0 字节**，因为 `>` 在命令执行瞬间就会清空文件。

逐行追加更安全，每行独立，不会因为粘贴失败毁掉已有内容：

```bash
cd /etc/wireguard
echo '[Interface]' > wg0.conf
echo 'Address = 10.66.0.11/24' >> wg0.conf
echo 'ListenPort = 51820' >> wg0.conf
echo "PrivateKey = $(cat privatekey)" >> wg0.conf
echo '' >> wg0.conf
echo '[Peer]' >> wg0.conf
echo 'PublicKey = <对端公钥>' >> wg0.conf
echo 'Endpoint = 203.0.113.12:51820' >> wg0.conf
echo 'AllowedIPs = 10.66.0.12/32' >> wg0.conf
echo 'PersistentKeepalive = 25' >> wg0.conf
```

第一条用 `>`（覆盖），之后全部用 `>>`（追加）。

### `cd /etc/wireguard` 报 Permission denied

目录权限是 `700`、属主 `root`，普通用户连进入都需要 `x` 权限。切到 root 即可：

```bash
sudo -i
```

### 重启后隧道不自动恢复

```bash
systemctl is-enabled wg-quick@wg0
```

应返回 `enabled`。如果没有，执行 `systemctl enable wg-quick@wg0`。

## 与 K8s 部署的关系

如果后续改用 K8s / K3s 部署，WireGuard 依然有用：

- K3s 的 `--flannel-backend=wireguard-native` 可以让 Pod 网络直接走 WireGuard 加密，但仍需内核模块支持
- 跨云节点需要额外指定 `--node-external-ip` 和 `--flannel-external-ip`，否则 flannel 会选错网卡

也就是说，**先有内核模块，再谈 K8s 组网**。CentOS 7 上这一步无论如何都绕不过去，这也是本方案把内核模块放在最前面的原因。
