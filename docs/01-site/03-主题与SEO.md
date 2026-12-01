<!--
  Copyright (c) 2024-2026 Beaver IM Team
  SPDX-License-Identifier: MIT
  Project: beaver-docs
  https://github.com/beaver-im/beaver-docs

  beaver-docs-header-v1
-->

# 1.3 主题与 SEO

## 当前事实

**主题**：`.vitepress/theme/index.ts` 目前是空壳——`extends: Theme`（默认主题），`Layout` 插槽与 `enhanceApp` 都留空。全站样式在 `.vitepress/theme/style.css`。

**品牌色**：定义在 `config.mts` 的 `head` 内联 `<style>`（`:root` 与 `.dark`），主色 `#FF7D45`：

| 变量 | 值 |
| --- | --- |
| `--vp-c-brand-1` | `#FF7D45` |
| `--vp-c-brand-2` | `#E86835` |
| `--vp-c-brand-3` / `--vp-c-brand-soft` | `#FFE6D9` |
| Hero 名称/图片渐变 | `#FF7D45 → #E86835` |

**SEO**（都在 `config.mts` 的 `head`）：

- `lang: 'zh-CN'`、`lastUpdated: true`、`sitemap.hostname` 指向 GitHub Pages 域名。
- meta：keywords / description / author / robots、百度/Google/Bing 爬虫标签。
- Open Graph（`og:*`）与 Twitter Card（`twitter:*`）。
- JSON-LD `SoftwareApplication` 结构化数据（`applicationCategory`、`operatingSystem`、`license` 等）。
- 百度统计脚本（`hm.baidu.com`）。

## 统一规范

- **品牌色只在 `config.mts` 的 `head` style 定义**；`style.css` 放布局与组件样式，不重复定义品牌变量。
- 改站点描述/关键词要同时看三处是否一致：`index.md`（首页）、`README.md`（仓库说明）、`config.mts` 的 meta 与 JSON-LD。
- SEO meta 属于对外表述，受[事实边界](../08-facts/01-能力表述边界.md)约束——例如 description 里现有"端到端加密"字样与已确认事实不符，按第 8 章处理。
- 新增统计/验证类 head 项，保留注释结构，不删既有项。

## 未整改差异

- `config.mts` 的 description / keywords / JSON-LD 仍写有"端到端加密"，代码未证实。属待整改表述，见[8.1](../08-facts/01-能力表述边界.md)；不在本手册里擅自改成"已支持/不支持"之外的事实断言。

[返回本章](README.md) · [返回全书](../README.md)
