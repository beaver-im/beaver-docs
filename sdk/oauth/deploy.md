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

# 打包部署

beaver-oauth 构建产物为静态文件，可部署到 Nginx、OSS 或任意静态托管。

## 构建命令

```bash
# 测试环境构建
npm run build_test

# 生产环境构建
npm run build_prod
```

构建完成后，产物输出到 **`dist/`** 目录。

部署后请确认：

1. 站点可通过公网 HTTPS 访问（扫码、第三方回调通常需要）
2. beaver-open 应用详情中的 OAuth **回调地址** 与业务侧 `redirectUri` 一致
