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

# 海狸 IM 文档站工程手册

这本手册回答三件事：**文档站怎么组织、页面该怎么写、新增内容要改哪里。** 适用目录：`beaver-docs`。最后核验：2026-11-29（Asia/Shanghai）。

本仓是 **VitePress 静态文档站**，不是代码工程。因此本手册讲的是"文档站维护"，而非后端/前端编码规范——那两类见 `beaver-server/docs/` 与 `beaver-open/docs/`。产品文档本身（面向用户）在站点根的各内容目录里，本手册是给维护者看的元文档。

## 最高原则：事实优先，不留兼容

- **不捏造产品能力**：写进站点或推广产物的能力，必须能在真实代码或已确认的配置里找到依据。代码未证实的能力（如"端到端加密"）不得作为已实现功能书写，详见[第 8 章](08-facts/)。
- **不考虑兼容成本**：改目录、改命名、改导航可直接破坏性调整，同时同步全部受影响链接与配置，不留旧路径跳转或双轨目录。
- **哪里有问题改哪里**：不因"改动面大"妥协，也不做"先这样、以后再迁"的过渡。
- **边界不放松**：`public/screenshots/` 里的真实头像、手机号、域名、密钥在对外使用前必须打码；`.env` 与真实令牌不读不记。

## 文档结构标准（固定）

1. **一个目录 = 一章**，目录名带序号：`01-site/`、`02-layout/` …
2. **章入口固定 `README.md`（章首）**：只写编号、一句话说明、小节目录，不把小节正文堆进去。
3. **小节 = 章目录下的正文文件**：`01-主题.md` 对应 `1.1`，文件内标题写 `# 1.1 主题`。
4. **再往下拆 = 再开子目录**，子目录同样有入口 `README.md`。
5. **编号规则**：章 `1` → 小节 `1.1` → 子节 `1.1.1`；标题与目录序号一致。
6. **不要提前拆**：写长了或确有独立主题才升级成子目录。
7. **全书目录**：本页目录必须列出全部章与小节；增删小节时同步改本页与章首。

参考页（不算章）：[工程目录](directory.md)、[术语](glossary.md)、[校验清单](knowledge-checks.json)。

## 怎么读

- **第一次接手**：第 1 章看站点全貌 → 第 2 章决定内容放哪 → 第 3、4 章学会写和挂导航 → 第 7 章验证。
- **加一篇产品文档**：第 2 章定位置 → 第 3 章写 → 第 4 章挂导航 → 第 7 章构建。
- **加推广产物**：第 6 章 → 第 8 章事实边界；视频脚本正文看第 9 章。
- **AI 接手**：只打开相关章节，本书不是每次全量注入的提示词。

## 全书目录

### 参考

- [工程目录](directory.md)
- [术语](glossary.md)
- [校验清单](knowledge-checks.json)

### 章与小节

1. [站点全貌](01-site/)
   - [1.1 VitePress 与构建命令](01-site/01-VitePress与构建命令.md)
   - [1.2 配置入口 config.mts](01-site/02-配置入口.md)
   - [1.3 主题与 SEO](01-site/03-主题与SEO.md)

2. [目录与命名](02-layout/)
   - [2.1 内容目录分区](02-layout/01-内容目录分区.md)
   - [2.2 命名与版权头](02-layout/02-命名与版权头.md)

3. [写文档](03-authoring/)
   - [3.1 Markdown 与组件](03-authoring/01-Markdown与组件.md)
   - [3.2 内链与图片引用](03-authoring/02-内链与图片引用.md)
   - [3.3 新增页面步骤](03-authoring/03-新增页面步骤.md)

4. [导航与侧栏](04-nav/)
   - [4.1 顶部导航 nav](04-nav/01-顶部导航.md)
   - [4.2 侧栏 sidebar](04-nav/02-侧栏.md)
   - [4.3 新增栏目步骤](04-nav/03-新增栏目步骤.md)

5. [静态资源与截图](05-assets/)
   - [5.1 public 目录](05-assets/01-public目录.md)
   - [5.2 截图规范与打码](05-assets/02-截图规范与打码.md)

6. [推广产物](06-promotion/)
   - [6.1 文章目录](06-promotion/01-文章目录.md)
   - [6.2 视频脚本与渲染](06-promotion/02-视频脚本与渲染.md)

7. [构建与验证](07-build/)
   - [7.1 命令与产物](07-build/01-命令与产物.md)
   - [7.2 验证清单](07-build/02-验证清单.md)

8. [事实边界与维护](08-facts/)
   - [8.1 能力表述边界](08-facts/01-能力表述边界.md)
   - [8.2 变更同步清单](08-facts/02-变更同步清单.md)

9. [视频脚本库（产物正文，非手册规范章）](09-video/)
   - 该目录是**脚本文档归位**，脚本用 `NN-xxx.md` 命名，不套用手册的 `# N.N` 编号。
   - [脚本总览](09-video/README.md)、00 小白操作手册、01–10 共 10 条独立脚本（每条视频一份，三平台通用）。
   - 2026-11-29 定稿：一条视频 = 一份脚本，按产品卖点各讲一件事，30 秒；同一条视频三个平台发一样的内容。
   - 渲染成片放 `promotion/02-videos/`，不在此目录。

## 规则的含义与维护

每章区分：**当前事实**（已核查现状）、**统一规范**（全站唯一目标，有问题按规范整改）、**未整改差异**（现状尚未达标，不得冒充已修完）。

源码、配置、清单是实现事实源；本手册只描述与约束文档站维护。改入口、目录、导航或命令时，同次更新对应章节；重要取舍可留决策记录，未知历史动机不要补故事。

本仓目前**没有** `scripts/check-knowledge.mjs`（另外两仓有），只有 `scripts/add-copyright-header.mjs`。校验以[第 7 章](07-build/)的构建与人工清单为准，不要臆称存在自动校验脚本。
