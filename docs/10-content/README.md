<!--
  Copyright (c) 2024-2026 Beaver IM Team
  SPDX-License-Identifier: Apache-2.0
  Project: beaver-docs
  https://github.com/beaver-im/beaver-docs

  beaver-docs-header-v1
-->

# 10 内容策略与批量写作规范

这一章回答三件事：**内容写给谁、文章怎么写才不像 AI、100 天怎么排。** 面向 CSDN / 公众号 / 小红书；策略与规范在此，事实源在代码，文章产物正文在 `promotion/`。

> 定位：与 01–08 章一样是维护者元文档，按手册体例不进 VitePress 导航。视频脚本库（09 章）是产物例外，已挂导航，本章不效仿。

## 为什么这么定：代码事实锚点

内容不能凭宣传稿写。以下断言都能在代码里核到，是全套选题的证据底座：

| 事实 | 证据 | 能写成什么 |
|---|---|---|
| Go 1.26.8 + go-zero 1.7.4，9 个业务域；网关验票后签 ES256 断言、业务侧 JWKS 验签 | `beaver-server/README.md`、`app/gateway/gateway_api/core/auth.go`、`utils/assertion/assertion.go` | 源码拆解：一套 IM 的鉴权链路 |
| WebSocket 按 `userID_deviceType` 注册、桌面/手机槽位互踢；服务端 240s Ping、客户端 30s 心跳 / 15s PONG 超时 / 5s 重连 | `app/ws/.../conn/manager.go`、`heartbeat/manager.go`、`beaver-flutter/lib/common/websocket/index.dart` | "多端为什么会掉线" |
| 消息入库 `MAX(seq)+1`、"只增不改"；撤回限 3 分钟、用新 `WithdrawMsg` 指令；已读用 `user_read_seq` + 版本 | `app/message/.../sendmsglogic.go`、`message_api/.../recallmessagelogic.go` | 消息模型三篇 |
| 增量同步两套水位：消息走 `fromSeq/toSeq/nextSeq`（默认 100 条、`limit+1` 判 hasMore），基础数据走 `since` 版本 | `app/message/.../chatsynclogic.go`、`core/version/version.go` | 多端同步原理 |
| 机器人 Webhook 校验 HMAC-SHA256（时间戳 1h）、关键词、IP 白名单 | `beaver-server-package/beaver-server-open/.../botsendlogic.go` | 开放平台 / 机器人实战 |
| 在线文档 Yjs 房间 `docId@epoch`、根类型 `Y.XmlFragment('prosemirror')`、离线态 IndexedDB 400ms 防抖 | `beaver-desktop/packages/app-doc/.../useDocProvider.ts` | 协同编辑原理 |
| 133 张真实截图 | `beaver-docs/public/screenshots/` | 全平台配图，发布前打码 |
| Apache-2.0 协议，部署端须有"关于"署名"基于海狸 IM 开发"+仓库地址；不得删改 LICENSE | `beaver-server/LEGAL.md` | 合规说明 / 开源态度 |

一句话定位：**一个能私有化、代码全公开、工程细节经得起看的开源 IM。** 内容要证明这句话，不是喊这句话。

**内容的两层结构**（顺序不能反）：先用总介绍 + 单点功能介绍让人知道"这是什么、有什么能用的"（认识层，选题 F 组，最先发），再用源码拆解和部署实战让人信服、动手（A/B 组）。上来就讲网关验票，不知道海狸 IM 的人根本不会点开。

## 三条不可破的红线

与[8.1 能力表述边界](../08-facts/01-能力表述边界.md)、[9 章过审规范](../09-video/00-制作与过审规范.md)一致：

1. **不写没证实的能力**：完整 Web IM 客户端、编造的 Bot 事件名——一律不写。
2. **不写极限词、不导流**：`100% / 第一 / 唯一 / 最好 / 最强` 不写；`进群 / 私信我 / 加群` 换成"评论区聊聊 / 开源地址在简介"。
3. **截图必须真实且打码**：姓名头像、手机号邮箱、内部群名、IP/域名、token/secret、地址栏——发布前逐项处理。

## 怎么用这一章

想看**写出来的文章**，去 `promotion/01-articles/<版本>/`——那是真正发布到 CSDN 的稿子。想看**3.0 要发的 100 篇题目**，读 [10.9 题目池](09-百篇大纲.md)，按 001→100 顺序挨着发。想自己写，**先读 [10.8 发布稿规范](08-发布稿规范.md)**，它按实际发出去的稿子校准过，是这一章的落地点。写好之后怎么发三平台，看 [10.10 三平台发布适配](10-三平台发布适配.md)——正文锁死，只换标题简介标签。

顺序是：读 [10.1](01-内容战略.md) 定定位 → [10.8](08-发布稿规范.md) 学怎么写 → 从 [10.3](03-选题库.md) 挑题 → 照 [10.4](04-百日计划.md) 排期 → 用 [10.5 发布稿模板](05-模板/发布稿模板.md) 开写。事实卡、配图、发布记录放 [10.7 写作底稿](07-写作底稿/README.md)。**判定标准只有一条：读者会不会往下读。**

## 小节目录

- [10.1 内容战略](01-内容战略.md)
- [10.2 文档架构与写作规范](02-文档架构与写作规范.md)
- [10.3 选题库](03-选题库.md)
- [10.4 百日计划](04-百日计划.md)
- [10.5 模板](05-模板/README.md)
- [10.6 文章](06-文章/README.md) —— **写出来的文章，点开标题就是正文**
- [10.7 写作底稿](07-写作底稿/README.md) —— 事实卡 / 配图 / 发布记录（过程文档，不对外）
- [10.8 发布稿规范](08-发布稿规范.md) —— **怎么写能发出去的文章（落地点，优先读）**
- [10.9 题目池](09-百篇大纲.md) —— **100 题清单，按 001→100 顺序挨着发**
- [10.10 三平台发布适配](10-三平台发布适配.md) —— **正文锁死一字不动，只换标题/简介/标签/封面/置顶评论**

[返回全书目录](../README.md)
