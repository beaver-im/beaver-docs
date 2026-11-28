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

# 🦫 Beaver IM Official Documentation

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-3.0.4-blue.svg)](package.json)
[![Go](https://img.shields.io/badge/go-1.26.8-blue.svg)](https://golang.org/)
[![Go-Zero](https://img.shields.io/badge/Go--Zero-v1.7.4-green.svg)](https://github.com/zeromicro/go-zero)

> 🚀 **Enterprise Instant Messaging Platform Official Documentation** - Complete usage guide and technical documentation for Beaver IM

[English](README_EN.md) | [中文](README.md)

---

## 🌟 Project Introduction

Beaver IM is a lightweight, high-performance, and security-focused open-source instant messaging system dedicated to private deployment, providing complete instant messaging solutions for enterprises and developers.

> 💡 **Modular Architecture — Core Closed Loop vs. Optional Value-Added Services**:
> - **Core Closed Loop (`beaver-server` + `beaver-flutter` / `beaver-desktop`)**: Complete instant messaging works out of the box on its own, including accounts, friendships, single/group chats, real-time messaging, multi-device sync, file transfer, notifications, and emoji management.
> - **Optional Value-Added Services (`beaver-server-package/*`, `beaver-desktop-package/*`, `beaver-manager`, `beaver-open`, `beaver-oauth`, `beaver-sdk`)**: Independent optional capability packs (AI assistant, voice/video calls, social Moments, admin panel, open platform & OAuth, observability, etc.). Core IM runs completely normally without deploying or enabling them.

### 🎯 Core Features

- 🆓 **Open Source & Free** - MIT license, commercial use allowed
- 🔏 **Private Deployment** - Complete data autonomy and control
- 🆚 **Message Delivery Guarantee** - TCP + ACK mechanism ensures message delivery
- 🔐 **Content Security** - End-to-end encrypted transmission
- 💽 **Permanent Storage** - Messages saved permanently without loss
- 📱 **Multi-platform Sync** - Real-time synchronization across all platforms
- 📟 **Full Platform Support** - iOS, Android, Windows, macOS, Linux, Web

### 🏗️ Technical Architecture

- **Backend**: Go (`1.26.8`) + go-zero (`v1.7.4`) microservices framework
- **Mobile**: Flutter + Dart
- **Desktop**: Electron + Vue 3 + TypeScript
- **Admin & Portals**: Vue 3 + Element Plus + TypeScript
- **Documentation**: VitePress + Vue 3

## 🌐 Official Links

- 📖 **Detailed Documentation**: [https://wsrh8888.github.io/beaver-docs/](https://wsrh8888.github.io/beaver-docs/)
- 🎥 **Video Tutorials**: [Bilibili Channel](https://space.bilibili.com/269553626/lists)
- 📱 **Download Experience Package**: [Beaver IM Android Experience Package](https://github.com/wsrh8888/beaver-docs/releases/download/lastest/latest.apk)
- 💬 **QQ Groups**: [1013328597](https://qm.qq.com/q/82rbf7QBzO)

## 🔗 Related Projects

### Core Closed Loop (Standalone Complete IM)

| Project | Repository | Description |
|---------|------------|-------------|
| **beaver-server** | [GitHub](https://github.com/beaver-im/beaver-server) \| [Gitee](https://gitee.com/dawwdadfrf/beaver-server) | Core backend microservices (standalone complete IM closed loop) |
| **beaver-flutter** | [GitHub](https://github.com/beaver-im/beaver-flutter) \| [Gitee](https://gitee.com/dawwdadfrf/beaver-flutter) | Core mobile client (Flutter, recommended) |
| **beaver-desktop** | [GitHub](https://github.com/beaver-im/beaver-desktop) \| [Gitee](https://gitee.com/dawwdadfrf/beaver-desktop) | Core desktop client (Electron) |

### Optional Value-Added Services & Ecosystem (Deploy on Demand)

| Project | Repository | Description |
|---------|------------|-------------|
| **beaver-server-package** | [GitHub](https://github.com/beaver-im) | Independent optional backend services (`ai`, `backend`, `call`, `observability`, `online`, `open`, `social`) |
| **beaver-desktop-package** | [GitHub](https://github.com/beaver-im) | Independent optional desktop capability packs (`beaver-desktop-ai`, `beaver-desktop-online`) |
| **beaver-web-manager** | [GitHub](https://github.com/beaver-im/beaver-web-manager) \| [Gitee](https://gitee.com/dawwdadfrf/beaver-web-manager) | Admin management panel (pairs with `beaver-server-backend`) |
| **beaver-web-open** | [GitHub](https://github.com/beaver-im/beaver-web-open) \| [Gitee](https://gitee.com/dawwdadfrf/beaver-web-open) | Open platform portal (pairs with `beaver-server-open`) |
| **beaver-web-oauth** | [GitHub](https://github.com/beaver-im/beaver-web-oauth) \| [Gitee](https://gitee.com/dawwdadfrf/beaver-web-oauth) | OAuth authorization portal (pairs with `beaver-server-open`) |
| **beaver-sdk** | [GitHub](https://github.com/beaver-im/beaver-sdk) | OpenClaw / JS SDK (optional developer integration suite) |
| **beaver-docs** | [GitHub](https://github.com/beaver-im/beaver-docs) \| [Gitee](https://gitee.com/dawwdadfrf/beaver-docs) | Official documentation & deployment guides (this repo) |

## 📚 Documentation & Help

- 📖 **Detailed Documentation**: [Beaver IM Documentation](https://wsrh8888.github.io/beaver-docs/)
- 🎥 **Video Tutorials**: [Bilibili Tutorials](https://www.bilibili.com/video/BV1HrrKYeEB4/)
- 📱 **Download Experience Package**: [Beaver IM Android Experience Package](https://github.com/wsrh8888/beaver-docs/releases/download/lastest/latest.apk)
- 💬 **QQ Groups**:
  - [1013328597](https://qm.qq.com/q/82rbf7QBzO) - Group 1
  - [1044762885](https://qm.qq.com/q/82rbf7QBzO) - Group 2
  - [1003121259](https://qm.qq.com/q/82rbf7QBzO) - Group 3

## 🤝 Contributing Guide

We welcome community contributions to Beaver IM documentation!

### How to Contribute

1. **Fork** this repository
2. **Create** a feature branch (`git checkout -b docs/improvement`)
3. **Commit** changes (`git commit -m 'Improve documentation'`)
4. **Push** to the branch (`git push origin docs/improvement`)
5. **Open** a Pull Request

### Contribution Areas

- 📝 **Content Improvement** - Enhance and correct documentation content
- 🎨 **Structure Optimization** - Improve documentation organization
- 🌍 **Translation Work** - Add multilingual support
- 🐛 **Bug Fixes** - Fix documentation errors and broken links

## 📄 License & Legal Disclaimer

This project is licensed under the [MIT License](LICENSE) — see [LICENSE](LICENSE).

**Summary:**

- Closed-source self-use and re-open-sourcing derivatives are free if you keep the root `LICENSE` and show About attribution when deployed (Based on Beaver IM + repo link)
- Closed-source delivery to third parties, removing About, or running a paid IM SaaS requires a commercial license (written contract)
- **Do not delete or alter `LICENSE`**, whether paid or free

Full disclaimer & attribution: [LEGAL.md](LEGAL.md)  
Commercial product lines & pricing: [Copyright & Commercial Licensing](https://wsrh8888.github.io/beaver-docs/community/license.html)  
Contact: [751135385@qq.com](mailto:751135385@qq.com)

---