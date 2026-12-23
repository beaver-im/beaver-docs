<!--
  Copyright (c) 2024-2026 Beaver IM Team
  SPDX-License-Identifier: Apache-2.0
  Project: beaver-docs
  https://github.com/beaver-im/beaver-docs

  中文：
  本文件为海狸 IM（Beaver IM）开源项目源代码。
  版权所有 © 2024-2026 Beaver IM Team，基于 Apache-2.0 协议授权。
  禁止删除、篡改或替换本文件头部版权与许可声明。
  使用与商业授权说明：https://beaver-im.github.io/beaver-docs/community/license.html

  English:
  This file is part of the Beaver IM open-source project.
  Copyright (c) 2024-2026 Beaver IM Team. Licensed under the Apache License, Version 2.0.
  Do not remove, alter, or replace this copyright and license header.
  Usage & commercial licensing: https://beaver-im.github.io/beaver-docs/community/license.html
-->

# 多机组网（WireGuard）

跨厂商部署时各节点内网不通，用 WireGuard 建虚拟内网，服务配置统一写 `10.66.0.x`。

| 节点 | 公网地址 | 隧道地址 |
|---|---|---|
| A | `203.0.113.11` | `10.66.0.11` |
| B | `203.0.113.12` | `10.66.0.12` |
| C | `203.0.113.13` | `10.66.0.13` |

## Ubuntu / Debian {#ubuntu}

### 1. 安装

```bash
sudo apt update && sudo apt install -y wireguard wireguard-tools
sudo modprobe wireguard && echo OK
```

### 2. 生成密钥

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

输出的 44 字符为本机公钥，填入其他节点。私钥不出本机。

### 3. 写入配置

```bash
cat > /etc/wireguard/wg0.conf <<EOF
[Interface]
Address = 10.66.0.11/24
ListenPort = 51820
PrivateKey = $(cat /etc/wireguard/privatekey)

[Peer]
# 节点 B
PublicKey = <节点B公钥>
Endpoint = 203.0.113.12:51820
AllowedIPs = 10.66.0.12/32
PersistentKeepalive = 25

[Peer]
# 节点 C
PublicKey = <节点C公钥>
Endpoint = 203.0.113.13:51820
AllowedIPs = 10.66.0.13/32
PersistentKeepalive = 25
EOF
chmod 600 /etc/wireguard/wg0.conf
```

### 4. 启动

```bash
systemctl enable --now wg-quick@wg0
```

## CentOS 7 {#centos7}

内核 3.10 无 WireGuard 模块，需 DKMS 编译。

### 1. 安装

```bash
yum install -y epel-release
yum install -y gcc make dkms kernel-devel-$(uname -r) kernel-headers-$(uname -r)
curl -s -o /etc/yum.repos.d/jdoss-wireguard.repo \
  https://copr.fedorainfracloud.org/coprs/jdoss/wireguard/repo/epel-7/jdoss-wireguard-epel-7.repo
yum install -y wireguard-dkms wireguard-tools
```

### 2. 确认模块

```bash
dkms status
modprobe wireguard && echo OK
```

`dkms status` 需显示 `installed`。

### 3. 锁定内核版本

```bash
grep -q '^exclude=' /etc/yum.conf || sed -i '1a exclude=kernel*' /etc/yum.conf
```

### 4. 配置与启动

密钥生成、`wg0.conf` 内容同 Ubuntu，`Address` 改成本节点隧道地址。

```bash
systemctl enable --now wg-quick@wg0
firewall-cmd --permanent --add-port=51820/udp && firewall-cmd --reload
```

## 安全组

各节点放行 UDP 51820，来源填另外两台的公网 IP。

## 验证

```bash
ip addr show wg0        # inet 10.66.0.x/24
wg show                 # latest handshake 有数值
ping -c 3 10.66.0.12
```

## 配置字段

`[Interface]` 填本机，`[Peer]` 填对端。

| 字段 | 填写 |
|---|---|
| `Address` | 本机隧道地址 |
| `PrivateKey` | 本机私钥 |
| `PublicKey` | 对端公钥 |
| `Endpoint` | 对端公网 IP:51820 |
| `AllowedIPs` | 对端隧道地址 `/32` |
