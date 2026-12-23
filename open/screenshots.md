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

# 开放平台界面展示

## 控制台首页

<div class="screenshots-grid">
  <div class="screenshot-item">
    <img src="/screenshots/open/首页-控制台.png" alt="控制台首页" />
    <p>控制台首页</p>
  </div>
</div>

## 身份与接入（OAuth）

<div class="screenshots-grid">
  <div class="screenshot-item">
    <img src="/screenshots/open/身份与接入-oauth.png" alt="身份与接入" />
    <p>身份与接入</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/oauth-开发者选项.png" alt="开发者选项" />
    <p>开发者选项</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/oauth登录- 端配置.png" alt="OAuth 登录端配置" />
    <p>OAuth 登录端配置</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/oauth登录-设置.png" alt="OAuth 登录设置" />
    <p>OAuth 登录设置</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/ouah登录-创建.png" alt="创建 OAuth 登录应用" />
    <p>创建 OAuth 登录应用</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/auth-端适配.png" alt="认证端适配" />
    <p>认证端适配</p>
  </div>
</div>

## 推送机器人

<div class="screenshots-grid">
  <div class="screenshot-item">
    <img src="/screenshots/open/推送机器人-首页.png" alt="推送机器人首页" />
    <p>推送机器人首页</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/推送机器人-设置界面.png" alt="机器人设置界面" />
    <p>机器人设置界面</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/推送机器人-设置签名.png" alt="签名校验设置" />
    <p>签名校验设置</p>
  </div>
</div>

## 智能体（Agent）

<div class="screenshots-grid">
  <div class="screenshot-item">
    <img src="/screenshots/open/智能体-首页.png" alt="智能体首页" />
    <p>智能体首页</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/智能体-创建.png" alt="创建智能体" />
    <p>创建智能体</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/智能体-创建知识源.png" alt="创建知识源" />
    <p>创建知识源</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/智能体-添加mcp.png" alt="添加 MCP 服务" />
    <p>添加 MCP 服务</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/智能体-编排提示词模式.png" alt="提示词编排模式" />
    <p>提示词编排模式</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/智能体-编排模式设置.png" alt="编排模式设置" />
    <p>编排模式设置</p>
  </div>
  <div class="screenshot-item">
    <img src="/screenshots/open/智能体-长链接模式.png" alt="长连接模式" />
    <p>长连接模式</p>
  </div>
</div>

<style>
.screenshots-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin: 20px 0;
}

.screenshot-item {
  text-align: center;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
  background: var(--vp-c-bg);
}

.screenshot-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.screenshot-item img {
  width: 100%;
  height: auto;
  display: block;
}

.screenshot-item p {
  margin: 10px 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
  font-weight: 500;
}

@media (max-width: 768px) {
  .screenshots-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 15px;
  }
  .screenshot-item p {
    font-size: 12px;
  }
}
</style>
