<!--
  Copyright (c) 2024-2026 Beaver IM Team
  SPDX-License-Identifier: MIT
  Project: beaver-docs
  https://github.com/wsrh8888/beaver-docs

  中文：
  本文件为海狸 IM（Beaver IM）开源项目源代码。
  版权所有 © 2024-2026 Beaver IM Team，基于 MIT 协议授权。
  禁止删除、篡改或替换本文件头部版权与许可声明。
  使用与商业授权说明：https://wsrh8888.github.io/beaver-docs/community/license.html

  English:
  This file is part of the Beaver IM open-source project.
  Copyright (c) 2024-2026 Beaver IM Team. Licensed under the MIT License.
  Do not remove, alter, or replace this copyright and license header.
  Usage & commercial licensing: https://wsrh8888.github.io/beaver-docs/community/license.html

  beaver-docs-header-v1
-->

# 🦫 海狸IM  官方文档

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-3.0.4-blue.svg)](package.json)
[![Go](https://img.shields.io/badge/go-1.26.8-blue.svg)](https://golang.org/)
[![Go-Zero](https://img.shields.io/badge/Go--Zero-v1.7.4-green.svg)](https://github.com/zeromicro/go-zero)
[![QQ群](https://img.shields.io/badge/QQ群-1013328597%2B-blue.svg)](https://qm.qq.com/q/82rbf7QBzO)

> 🚀 **企业级即时通讯平台官方文档** - 海狸IM的完整使用指南和技术文档

[English](README_EN.md) | [中文](README.md)

---

## 🌟 项目简介

海狸IM是一款轻量级、高性能、重安全、专注于私有化部署的开源即时通讯系统。**核心后端（`beaver-server`）与核心客户端（`beaver-flutter` / `beaver-desktop`）自身即构成完整可运行的 IM 闭环**；`beaver-server-package` 与 `beaver-desktop-package` 下的各能力包均为**独立可选的增值服务**，不部署/不安装也不影响核心 IM 正常使用。

### 🎯 核心特性

- 🆓 **开源免费** - MIT 协议开源，个人学习、闭源自用商用及二次开源均可免费
- 🔏 **私有化部署** - 核心服务独立闭环，数据完全自主控制
- 🆚 **消息必达** - WebSocket + ACK 机制与 `datasync` 增量同步保证消息送达
- 🔐 **内容安全** - 网关 JWT 验签 + ES256 断言与 S2S 机器票隔离
- 💽 **永久存储** - 服务端持久化与客户端本地库协同存储
- 📱 **多端同步** - 支持移动端、桌面端实时增量同步
- 📟 **全平台与可选扩展** - 覆盖 Android、iOS、Windows、macOS、Linux、Web，按需选配 AI、通话、在线文档、社交圈子、开放平台与可观测性增值服务

### 🏗️ 技术架构

- **核心后端**: Go 1.26.8 + go-zero v1.7.4 微服务架构（`beaver-server`）
- **移动端**: Flutter + Dart（`beaver-flutter`）
- **桌面端**: Electron + Vue 3 + TypeScript（`beaver-desktop`）
- **门户与管理后台**: Vue 3 + Element Plus + TypeScript（`beaver-manager` / `beaver-open` / `beaver-oauth`）
- **开放平台 SDK**: TypeScript Monorepo（`beaver-sdk`）
- **文档**: VitePress + Vue 3（`beaver-docs`）

## 🌐 官方地址

- 📖 **详细文档**: [https://wsrh8888.github.io/beaver-docs/](https://wsrh8888.github.io/beaver-docs/)
- 🎥 **视频教程**: [B站频道](https://space.bilibili.com/269553626/lists)
- 📱 **体验包下载**: [海狸IM Android体验包](https://github.com/wsrh8888/beaver-docs/releases/download/lastest/latest.apk)
- 💬 **QQ群**: [1013328597](https://qm.qq.com/q/82rbf7QBzO)

## 🔗 相关项目

以下仓库均位于 GitHub `beaver-im` 组织。**核心模块自己就是一个完整闭环**；`beaver-server-package/` 与 `beaver-desktop-package/` 均为**独立可选的增值服务/能力包**。

| 类别 | 项目 | 仓库地址 | 说明 |
|------|------|----------|------|
| **核心闭环** | beaver-server | [GitHub](https://github.com/beaver-im/beaver-server) | 后端微服务核心仓（自身即完整闭环） |
| | beaver-flutter | [GitHub](https://github.com/beaver-im/beaver-flutter) | 移动端（Flutter，推荐） |
| | beaver-desktop | [GitHub](https://github.com/beaver-im/beaver-desktop) | 桌面端核心（Electron） |
| **门户 / SDK / 文档** | beaver-web-manager | [GitHub](https://github.com/beaver-im/beaver-web-manager) | 后台管理系统 |
| | beaver-web-open | [GitHub](https://github.com/beaver-im/beaver-web-open) | 开放平台门户 |
| | beaver-web-oauth | [GitHub](https://github.com/beaver-im/beaver-web-oauth) | OAuth 授权登录 |
| | beaver-sdk | [GitHub](https://github.com/beaver-im/beaver-sdk) | JS SDK & OpenClaw 插件 |
| | beaver-docs | [GitHub](https://github.com/beaver-im/beaver-docs) | 官方文档站点（本仓库） |
| **可选服务端增值包** | beaver-server-package | [beaver-server-ai](https://github.com/beaver-im/beaver-server-ai) · [backend](https://github.com/beaver-im/beaver-server-backend) · [call](https://github.com/beaver-im/beaver-server-call) · [observability](https://github.com/beaver-im/beaver-server-observability) · [online](https://github.com/beaver-im/beaver-server-online) · [open](https://github.com/beaver-im/beaver-server-open) · [social](https://github.com/beaver-im/beaver-server-social) | 独立可选增值服务（不部署不影响核心 IM） |
| **可选桌面增值包** | beaver-desktop-package | [beaver-desktop-ai](https://github.com/beaver-im/beaver-desktop-ai) · [online](https://github.com/beaver-im/beaver-desktop-online) | 桌面端独立可选能力包 |
## 📚 文档与帮助

- 📖 **详细文档**: [Beaver IM 文档](https://wsrh8888.github.io/beaver-docs/)
- 🎥 **视频教程**: [B站教程](https://www.bilibili.com/video/BV1HrrKYeEB4/)
- 📱 **体验包下载**: [海狸IM Android体验包](https://github.com/wsrh8888/beaver-docs/releases/download/lastest/latest.apk)
- 💬 **QQ群**:
  - [1013328597](https://qm.qq.com/q/82rbf7QBzO) - 群一
  - [1044762885](https://qm.qq.com/q/82rbf7QBzO) - 群二
  - [1003121259](https://qm.qq.com/q/82rbf7QBzO) - 群三

## 🤝 贡献指南

我们欢迎社区为海狸IM文档做出贡献！

### 如何贡献

1. **Fork** 本仓库
2. **创建** 特性分支 (`git checkout -b docs/improvement`)
3. **提交** 更改 (`git commit -m 'Improve documentation'`)
4. **推送** 到分支 (`git push origin docs/improvement`)
5. **开启** Pull Request

### 贡献领域

- 📝 **内容改进** - 完善和修正文档内容
- 🎨 **结构优化** - 改进文档组织结构
- 🌍 **翻译工作** - 添加多语言支持
- 🐛 **问题修复** - 修复文档错误和链接问题

## 📄 开源协议与免责声明

本项目基于 [MIT](LICENSE) 协议开源，详见 [LICENSE](LICENSE)。

**使用要点（摘要）：**

- 闭源自用商用、二次开源均可免费，但须保留根目录 `LICENSE`，上线前端须有「关于」署名（基于海狸 IM + 仓库地址）
- 闭源交付第三方、去掉署名、对外 SaaS 收费等，请采购商业授权（书面合同）
- 无论是否付费，**不得删除或篡改 `LICENSE`**

完整免责与署名要求：[LEGAL.md](LEGAL.md)  
商业授权产品线与报价：[版权与商业授权](https://wsrh8888.github.io/beaver-docs/community/license.html)  
联系：[751135385@qq.com](mailto:751135385@qq.com)

--- 
