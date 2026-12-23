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

# 工程目录速查

找文件、判断能否改、确认副作用。这里只记录事实位置，规范见[第 2 章](02-layout/)。最后核验：2026-11-29。

## 顶层

| 路径 | 作用 | 改动注意 |
| --- | --- | --- |
| `index.md` | 站点首页（Home 布局） | Hero/特性改写同步 `README.md` 的仓库说明 |
| `README.md` / `README_EN.md` | 仓库说明（GitHub 首屏） | 与首页、部署文档的描述保持一致 |
| `.vitepress/config.mts` | 站点配置唯一入口：nav、sidebar、SEO、主题色 | 加页面后必须挂这里，否则无导航 |
| `.vitepress/theme/index.ts` | 主题扩展入口（当前为空壳，仅继承默认主题） | 布局插槽在这里加 |
| `.vitepress/theme/style.css` | 全站自定义样式 | 品牌色在主配置的 `head` style 里，不在这里 |
| `docs/` | 本工程手册 + 视频脚本文档（维护者用） | 改入口/目录/命令时同次更新；脚本见[第 9 章](09-video/) |
| `package.json` / `package-lock.json` | 脚本与依赖 | 脚本改动同步[第 7 章](07-build/) |
| `scripts/add-copyright-header.mjs` | 批量加版权头（`.md/.ts/.vue/.js/.mjs/.cjs`） | 会改全仓文件；跳过 `public/`、`dist/`、`node_modules/` 等 |
| `promotion/` | 推广产物：文章 + 视频成片 | 见[第 6 章](06-promotion/) |
| `public/` | 静态资源（截图、图示、图标） | 原样拷到站点根，见[第 5 章](05-assets/) |
| `tutorials/` | 视频教程合集页 | 一般只放嵌入/链接 |

## 内容目录（面向用户）

| 路径 | 内容 | 站点路径 |
| --- | --- | --- |
| `guide/` | 使用指南、软件要求（含嵌套子目录） | `/guide/` |
| `deployment/` | 部署指南、服务器初始化、镜像 | `/deployment/` |
| `backend/` | 服务端开发、API、打包部署 | `/backend/` |
| `flutter/` | Flutter 移动端文档与截图页 | `/flutter/` |
| `desktop/` | 桌面端文档与截图页 | `/desktop/` |
| `manager/` | 后台管理文档与截图页 | `/manager/` |
| `open/` | 开放平台、开发者门户、API、接入流程 | `/open/` |
| `sdk/` | 登录接入、Web 授权页、JS-SDK | `/sdk/` |
| `uniapp/` | uni-app 端（导航中暂注释，目录仍在） | `/uniapp/` |
| `community/` | 社区首页、版权与免责声明 | `/community/` |
| `donors/` | 捐献鸣谢、赞助支持 | `/donors/` |
| `commercial/` | 价格（导航中暂注释） | `/commercial/` |

## 产物与资源目录

| 路径 | 作用 |
| --- | --- |
| `promotion/01-articles/` | CSDN 推广文章产物，按版本分目录：`3.0/`（当前）/ `2.1/`（历史存档）+ 清单 |
| `promotion/02-videos/` | 视频成片与素材（如 `S01-品牌主片.mp4`），只放产出 |
| `docs/09-video/` | 视频文案：抖音/B站/小红书三份产品介绍 + 小白手册 + 总览 |
| `docs/10-content/` | 内容策略与批量写作规范：战略 / 规范 / 选题库 / 百日计划 / 模板 / **文章（06）** / 写作底稿（07） |
| `public/screenshots/desktop/` | 桌面端截图 |
| `public/screenshots/mobile/` | 移动端截图 |
| `public/screenshots/flutter/` | Flutter 端截图 |
| `public/screenshots/manager/` | 管理后台截图 |
| `public/screenshots/open/` | 开放平台截图 |
| `public/image/` | 文档配图（按 `guide/`、`home/`、`mobile/` 等分目录） |
| `public/logo.png` | 站点 logo（`config.mts` 的 `themeConfig.logo` 引用） |

## 构建产物（不手改）

| 路径 | 说明 |
| --- | --- |
| `.vitepress/dist/` | `docs:build` 输出，提交时不带 |
| `.vitepress/cache/`（`dist/client` 等） | 构建缓存 |
| `.video-build/` | 视频渲染临时产物（脚本、分段、抽帧），可删 |

[返回全书目录](README.md)
