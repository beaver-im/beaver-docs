<!--
  Copyright (c) 2024-2026 Beaver IM Team
  SPDX-License-Identifier: MIT
  Project: beaver-docs
  https://github.com/beaver-im/beaver-docs

  beaver-docs-header-v1
-->

# 3.1 Markdown 与组件

## 当前事实

- VitePress 用 Markdown 写页面，支持 Vue 组件与自定义容器；现有页面里能看到两类用法：
  - **内联 HTML/CSS**：`guide/index.md` 用 `<img style="…">` 控制图标尺寸、用 `<div class="deployment-nav">` 等自定义卡片布局。
  - **标题里嵌 HTML**：如 `## <img …>部署指南`，用于给标题加图标。
- 样式来源：`.vitepress/theme/style.css`（全站）+ `config.mts` 的 `head` style（品牌变量）。
- 首页 `index.md` 使用 VitePress 的 Home 布局（hero / features）。

## 统一规范

- **默认用纯 Markdown**；只有纯 Markdown 表达不了（多列卡片、图标混排、特殊布局）才内联 HTML。
- 内联样式尽量短；可复用的类名放 `style.css`，不要在多个页面复制同一段 `<style>`。
- 代码块写清语言标签（```bash / ```go / ```ts），命令用 `$` 前缀与否全站一致。
- 表格用于结构化对照；长句叙述不用表格硬塞。
- 新增自定义组件需改 `theme/index.ts` 的 `enhanceApp` 注册，并在这里记录用法。

## 未整改差异

- 部分既有页面内联 HTML 较多，属历史写法；本手册不追溯重写，只约束新增内容。

[返回本章](README.md) · [返回全书](../README.md)
