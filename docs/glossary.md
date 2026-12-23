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

# 术语表

跨章高频且易混淆的名词只在这里定义一次；各章使用本表口径。最后核验：2026-11-29。

| 术语 | 含义 |
| --- | --- |
| VitePress | 本仓使用的静态站点生成器；`.md` 编译成 `.html`，配置集中在 `.vitepress/config.mts` |
| `base` | 站点根路径前缀，本仓为 `/beaver-docs/`；所有站内链接以此为准，VitePress 会自动处理 |
| `cleanUrls` | 当前为 `true`，生成的 URL 不带 `.html`；写链接时用 `/guide/`，不要写 `/guide.html` |
| `ignoreDeadLinks` | 当前为 `true`，构建不会因死链失败——因此死链不会被构建发现，须人工核对 |
| nav | 顶部导航，定义在 `themeConfig.nav`；决定栏目是否出现在顶栏 |
| sidebar | 侧栏，定义在 `themeConfig.sidebar`，按路径前缀分组（如 `'/open/'`） |
| 章首 / 章入口 | 每章目录下的 `README.md`，只放编号、说明、小节目录 |
| 小节 | 章目录下的 `01-xxx.md` 等正文文件，标题写 `# 1.1 xxx` |
| 产品文档 | 面向用户的内容目录（`guide/`、`backend/`、`open/` 等），讲"怎么用" |
| 推广产物 | `promotion/` 下的文章产物与视频成片，讲"怎么讲出去"；脚本文案归 `docs/09-video/` |
| 内容目录 | 站点根下直接被 VitePress 编译成页面的目录；与 `docs/`（元文档）区分 |
| 静态资源 | `public/` 下文件，构建时原样拷到站点根，可用绝对路径引用（如 `/logo.png`） |
| 截图基准 | `public/screenshots/{desktop,mobile,flutter,manager,open}/`；产物里写相对该目录的路径 |
| 版权头 | `scripts/add-copyright-header.mjs` 注入的 HTML 注释（`.md`）或块注释（代码），带 `SPDX-License-Identifier: Apache-2.0` 行 |
| 过审规范 | `docs/09-video/00-制作与过审规范.md`：极限词、私域导流、AI 声明、截图打码规则 |
| 事实边界 | 代码未证实、不得写成已实现的能力清单，见[第 8 章](08-facts/) |
| 视频脚本 | `docs/09-video/NN-xxx.md`：逐秒分镜（旁白 + 截图 + 字幕 + 标题/标签） |
| 成片 | 由脚本渲染出的 MP4；放 `promotion/02-videos/`，渲染脚本在 `.video-build/` |
| 手册 | 本 `docs/` 目录，维护者用；主体不进 VitePress 导航，视频脚本一节例外挂侧栏 |
| 兼容代码 | 仅为旧路径/旧接口存在的跳转、双轨目录或占位；本项目禁止 |

[返回全书目录](README.md)
