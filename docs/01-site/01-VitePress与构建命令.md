<!--
  Copyright (c) 2024-2026 Beaver IM Team
  SPDX-License-Identifier: MIT
  Project: beaver-docs
  https://github.com/beaver-im/beaver-docs

  beaver-docs-header-v1
-->

# 1.1 VitePress 与构建命令

## 当前事实

- 生成器：VitePress（依赖在 `package.json`，锁文件 `package-lock.json`）。
- 站点基路径：`base: '/beaver-docs/'`，部署在 GitHub Pages 的子路径下。
- 构建/开发命令（`package.json` 的 `scripts`，两套别名等价）：

| 命令 | 作用 |
| --- | --- |
| `npm run docs:dev` / `npm run dev` | 本地开发服务器 |
| `npm run docs:build` / `npm run build` | 构建到 `.vitepress/dist/` |
| `npm run docs:preview` / `npm run preview` | 预览构建产物 |
| `npm run add-copyright-header` | 批量注入版权头（见[2.2](../02-layout/02-命名与版权头.md)） |

- 本仓依赖已安装在 `node_modules/`；本机可用 `node`（v22.22.2）直接跑 VitePress：`node node_modules/vitepress/bin/vitepress.js build`。

## 统一规范

- **只用 `package.json` 里已有的脚本**，改脚本名要同步本手册第 7 章与 `knowledge-checks.json` 的 `rootScripts`。
- **本地验证必须跑一次 build**：dev 能看不等于 build 能过（详见[7.1](../07-build/01-命令与产物.md)）。
- 构建产物 `.vitepress/dist/` 与缓存不提交，属于生成物。

## 未整改差异

- 无。

[返回本章](README.md) · [返回全书](../README.md)
