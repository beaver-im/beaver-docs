<!--
  Copyright (c) 2024-2026 Beaver IM Team
  SPDX-License-Identifier: Apache-2.0
  Project: beaver-docs
  https://github.com/beaver-im/beaver-docs

  beaver-docs-header-v1
-->

# FC-001 · 海狸 IM 总览（认识层）

- 类型：认识层（截图为证据，不需要代码行号）
- 对应选题：F0-1
- 对应文章：[001 总介绍](../../../06-文章/3.0/001-一个IM装下团队所有协作.md)、[002 架构分解](../../../06-文章/3.0/002-海狸IM-3.0-架构分解.md)、[003 Markdown 消息](../../../06-文章/3.0/003-群里贴代码还在发截图-Markdown消息.md)

## 能干嘛（一句话断言）

海狸 IM 把聊天、在线文档、音视频会议、AI 助手放进同一个桌面客户端，聊天记录里的方案可以直接接着在文档里写。

## 证据（截图，全部真实存在）

| 断言 | 截图 | 截图里能看到什么 |
|---|---|---|
| 聊天、好友、朋友圈、工作台在同一客户端 | `public/screenshots/desktop/聊天-Markdown消息.png` | 左侧竖排图标：聊天 / 好友 / 朋友圈 / 工作台；右侧聊天区；顶部电话与摄像头图标 |
| 在线文档是客户端内的独立模块 | `public/screenshots/desktop/在线文档-首页.png` | 顶部标签「在线文档」；左侧「我的桌面」，文档 / 表格 / 新建文件夹；支持新建文档、表格、幻灯片、思维导图 |
| Markdown 消息直接渲染 | `public/screenshots/desktop/聊天-Markdown消息.png` | 群里的「部署成功」消息有加粗标题、「更新内容」小标题、绿色勾选列表 |
| 有独立的 AI 助手入口 | `public/screenshots/desktop/AI窗口-首页.png` | 左侧「海理助手」，新建任务 / 专家·技能·连接器 / 定时任务 / 会话 / 空间；右侧「海狸，我帮你」与快捷场景标签，底部模型选择 DeepSeek V3 |
| 机器人 / 智能体在开放平台配置 | `public/screenshots/open/智能体-首页.png`、`open/推送机器人-首页.png` | 开放平台里有智能体、推送机器人配置入口 |

## 代码事实（可核）

| 断言 | 证据 |
|---|---|
| 生态版本 3.0.4，区分核心 IM 闭环与可选增值包 | `beaver-server/CHANGELOG.md:10-15` |
| 桌面端 Electron + Vue3，版本 3.0.4 | `beaver-desktop/package.json:4` |
| 移动端 Flutter | `beaver-flutter/pubspec.yaml` |
| 后端 Go + go-zero | `beaver-server/README.md` |
| Apache-2.0 协议，部署端须保留「关于」署名「基于海狸 IM 开发」+ 仓库地址，不得删改 LICENSE | `beaver-server/LEGAL.md` |

## 边界（不能写）

- 截图里的 `v2.1.2`（海理助手）、`v1.0.0`（示例部署消息）是历史遗留，**不等于当前版本**，发布前裁掉或打码。
- 不写「完整 Web IM 客户端」——代码未证实（见 8.1）。
- 不写极限词、不写导流话术。
- 增值包能力（`beaver-server-package/*`、`beaver-desktop-package/*`）不等于核心自带，分开表述。
- 不虚构「AI 能读到所有群聊」这类截图没显示的能力。

## 取舍 / 人味点

- AI 助手的默认模型在截图里是 DeepSeek V3，且能切「日常办公 / 代码开发 / 设计创意 / 文档处理 / 群聊总结 / 数据分析 / 幻灯片」这些预设场景——这说明它是按场景组织的，不是一个空输入框。这个是真实细节，值得写。
- 在线文档支持文档、表格、幻灯片、思维导图四种，且左侧是「我的桌面」+ 搜索，像一个轻量 Office，而不是 IM 里挂个链接。
- 一个诚实的点：AI 助手界面明确写着「内容由 AI 生成，请核实重要信息」——这行字比任何「智能」形容词都真实。

## 配图（发布前处理）

1. `desktop/聊天-Markdown消息.png` —— 裁掉左下角用户头像昵称（若有真实信息），消息里的 `111` / `100000` 是测试账号，建议打码。
2. `desktop/在线文档-首页.png` —— 创建者列显示 `100000`，打码。
3. `desktop/AI窗口-首页.png` —— 左下角 `v2.1.2` 版本号裁掉；会话列表里的 `111` 打码。

处理后放进 `../02-assets/`，不改原图。
