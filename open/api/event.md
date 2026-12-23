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

# 外部智能体事件与可靠投递

`runtime=external` 的智能体（自己写的 Agent、OpenClaw/龙虾等）以**独立 IM 身份/工号**接入，通过统一票据 + WebSocket 长连接接收事件，通过定向 OAPI 回复。

## 1. 换票

```text
POST /beaver-open/api/open/auth_public/v1/token
```

用 `digitalKey` + `digitalSecret` 换取 `accessToken`（HS256 JWT，`styp=digital`、`sub=DigitalID`、受众 `open:api`）。需已申请工号并发布。

## 2. 长连接

```text
GET /beaver-open/api/open/ws_public/v1/connect?digitalKey=...&ticket=...&lastEventId=...
```

- `ticket` 为上一步的 `accessToken`。
- `lastEventId` 可选，重连时携带最后确认的传输层游标 `seq`，服务端按序补推未确认事件。

服务端下行帧（业务帧）：

```json
{
  "code": 0,
  "command": "CHAT_MESSAGE",
  "content": {
    "timestamp": 1730000000000,
    "messageId": "42",
    "data": {
      "type": "im.message.receive",
      "conversationId": "private_a_b",
      "body": { "...标准事件信封..." }
    }
  },
  "messageId": "42",
  "serverTime": 1730000000
}
```

`content.data.body` 为标准事件信封（对标飞书/钉钉）：

```json
{
  "event_id": "msg_xxx",
  "event_type": "im.message.receive",
  "create_time": 1730000000000,
  "sender_id": "A100001",
  "conversation_id": "private_a_b",
  "sender": {
    "sender_id": "A100001",
    "sender_name": "张三",
    "sender_type": "user"
  },
  "message": {
    "message_id": "msg_xxx",
    "chat_id": "private_a_b",
    "chat_type": "private",
    "msg_type": "text",
    "content": "你好",
    "resource": null,
    "mentions": [],
    "reply_to": ""
  }
}
```

- 文本 / Markdown 直接放 `message.content`。
- 图片 / 文件 / 语音 / 视频等放可读占位文本 + 结构化 `message.resource`（`url` / `fileName` / `size` / `mimeType` / `duration` 等）；服务端不做 OCR/ASR，把资源 URL 暴露给外部 Agent 自行处理。

## 3. 可靠投递（ACK + 补推）

| 帧 | 方向 | 说明 |
|---|---|---|
| `{"command":"PING","timestamp":...}` | 双向 | 心跳，对端回 `PONG` |
| `{"command":"PONG","timestamp":...}` | 双向 | 心跳回应 |
| `{"command":"ACK","messageId":"42","timestamp":...}` | 客户端→服务端 | 累计确认到 `messageId`（传输游标 `seq`） |

服务端为每个事件分配单调递增的 `seq`（帧顶层 `messageId` 与 `content.messageId`），完整帧持久化到 Redis 待投递队列：

1. 客户端处理完一条业务帧后回 `ACK`，服务端累计删除 `seq <= 确认值` 的事件。
2. 离线期间事件保留在队列；重连携带 `lastEventId=<最后确认的 seq>`，服务端按 `seq` 升序补推未确认事件。
3. 因此「离线」不再等于「丢消息」。

## 4. Webhook 回调（无长连接时）

若外部 Agent 无法维持长连接（如 serverless），可在渠道配置里设置 `ExternalConfig.CallbackURL`，服务端会：

- 按 `seq` 升序 POST 标准事件信封到该地址；
- 附带 `X-Beaver-Timestamp`（毫秒）、`X-Beaver-Sign`（`Base64(HMAC-SHA256(callbackSecret, timestamp + "\n" + body))`）、`X-Beaver-Delivery-Id`；
- 收到 `2xx` 视为成功并累计确认，失败保留队列按轮询重试；
- 长连接在线时以长连接为准，不双投。

`callbackSecret` 在保存 `callbackUrl` 时自动生成，用于验签。

## 5. 回复与流式增量

回复**不走 WS**，统一走定向会话 OAPI（身份由票据解析，无需传 `Beaver-User-Id`）：

```text
POST /beaver-open/api/open/agent_public/v1/send_message
Authorization: Bearer <accessToken>
```

```json
{
  "conversationId": "private_a_b",
  "msgType": "text",
  "content": "你好，我是外部智能体",
  "resource": null,
  "replyMsgId": "msg_xxx"
}
```

`msgType` 支持 `text` / `markdown` / `image` / `file` / `link`；后三类需在 `resource` 中提供 `url`。

打字机流式增量走 WS 上行 `CHAT_MESSAGE`（`data.type=chat_message_stream_send`），旁路转发、不落库；终稿仍需调用上面的 OAPI 落库。
