# S09 · 开放平台：OAuth 接入

40 秒竖版。面向开发者和集成方，主推 B 站和抖音。卖点：第三方应用用 OAuth 授权码登录 + 移动端扫码确认接入，开放平台统一配置。

> B 站可放宽到 60–90 秒，配合文档 `promotion/01-articles/05-海狸IM-2.1-OAuth扫码登录全流程.md` 做成讲解版。

## 三平台标题

- **抖音**：第三方应用接入 IM 登录，扫码就搞定
- **B 站**：OAuth 授权码登录 + 扫码确认：海狸 IM 接入流程拆解
- **小红书**：开发者收藏｜OAuth 授权码登录全流程

## 分镜脚本

| 时间 | 旁白 | 画面（截图路径，均需裁浏览器边框） | 字幕 |
|---|---|---|---|
| 0–6s | 第三方应用接入登录，流程其实不复杂。 | `public/screenshots/open/oauth-开发者选项.png` | 开放平台 · 开发者 |
| 6–14s | 先配置身份与接入方式。 | `public/screenshots/open/身份与接入-oauth.png` | OAuth 配置 |
| 14–22s | 设置 OAuth 应用，拿到接入凭证。 | `public/screenshots/open/oauth登录-设置.png` | 应用设置 |
| 22–30s | 配置回调与端适配。 | `public/screenshots/open/oauth登录- 端配置.png` | 端适配 |
| 30–40s | 用户用移动端扫码确认，完成授权登录。 | `public/screenshots/flutter/扫码.jpg` | 扫码确认 · 授权登录 |

## 封面文字

- 抖音：`扫码完成 IM 授权登录`
- B 站：`OAuth 授权码 + 扫码确认`

## 话题标签

`#OAuth` `#单点登录` `#开放平台` `#开发者` `#开源IM`

## 过审注意

- **不要出现"auto2"**（不是该功能名称），统一说"OAuth 授权码登录 + 移动端扫码确认"。
- 截图里的 AppID / AppSecret / token 必须打码。
- 浏览器地址栏 `localhost:4012`、标签页、书签栏必须裁掉。
- Bot 文档里的事件名、帧名与代码不一致，本片不引用。

## 事实边界

OAuth 链路代码证据：`beaver-oauth`、`beaver-server-open/app/open/open_api/api/oauth*.api`、`beaver-sdk`。事件订阅只说"具备事件推送机制"，不说完整事件订阅中心。

## 截图清单

`open/oauth-开发者选项.png`、`open/身份与接入-oauth.png`、`open/oauth登录-设置.png`、`open/oauth登录- 端配置.png`、`flutter/扫码.jpg`
