<!--
  Copyright (c) 2024-2026 Beaver IM Team
  SPDX-License-Identifier: MIT
  Project: beaver-docs
  https://github.com/beaver-im/beaver-docs

  beaver-docs-header-v1
-->

# 5.1 public 目录

## 当前事实

`public/` 下的文件在构建时**原样拷到站点根**，用绝对路径引用。当前顶层内容：

| 路径 | 用途 |
| --- | --- |
| `logo.png` | 站点 logo（`config.mts` 的 `themeConfig.logo` 引用 `/logo.png`） |
| `favicon.ico` | **当前不存在**，但 `config.mts` 的 `head` 有引用（见[1.2](../01-site/02-配置入口.md)） |
| `robots.txt` | 爬虫规则 |
| `screenshots/` | 产品截图，按端分 `desktop/`、`mobile/`、`flutter/`、`manager/`、`open/` |
| `image/` | 文档配图，按栏目分 `guide/`、`backend/`、`deployment/`、`desktop/`、`manager/`、`mobile/`、`home/`、`community/`、`tutorials/` |
| `icons/`、`logos/`、`api/`、`deployment/`、`guide/`、`backend/`、`money/`、`server_dev_build/` | 其它静态资源目录 |

`add-copyright-header.mjs` **跳过** `public/`，所以这里的资源不受版权头脚本影响。

## 统一规范

- 图片引用用绝对路径：`/logo.png`、`/image/guide/rocket.svg`、`/screenshots/desktop/xxx.png`（见[3.2](../03-authoring/02-内链与图片引用.md)）。
- 新增配图按栏目放 `image/<栏目>/`，不要散落在根目录。
- 截图统一放 `public/screenshots/<端>/`，产物里写相对该基准的路径（见[5.2](02-截图规范与打码.md)）。
- 大图注意体积：宣传片/文档配图优先清晰但不过大（现有截图单张多为几十 KB 到几百 KB）。
- 不往 `public/` 放源文件、脚本或含真实凭据的文件——它会被原样公开。

## 未整改差异

- favicon 引用存在但文件缺失；需要时单独补，不在本手册里造资源。

[返回本章](README.md) · [返回全书](../README.md)
