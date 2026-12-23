# 📁 推广文章产物目录（CSDN）

本目录用于存放海狸IM（Beaver IM）的对外推广文章，主要发布渠道为 **CSDN**。

**文章按版本号前两位分目录**：`2.1/`（历史发布稿）、`3.0/`（当前版本）。新文章写进对应版本目录。

文章均基于 **官方更新公告**、各仓 CHANGELOG / README、`beaver-docs` 文档与 `public/screenshots/` 下的真实产品截图撰写。3.0 目录的稿子已直接引用验证过的 CSDN 图床 URL，可复制发布；2.1 目录的历史稿配图见文末替换速查表。

> 📌 登录能力统一表述为 **OAuth 授权码登录 + 移动端扫码确认**（由 beaver-oauth 统一授权页与开放平台支撑）。**不要使用 `auto2` 一词**——作者已确认它并非该功能的名称。

---

## 文章清单

### 3.0（当前）

| 序号 | 文件名 | 标题 | 角度 | 状态 |
|------|--------|------|------|------|
| 01 | [3.0/01-海狸IM-3.0-发布与功能总览.md](3.0/01-海狸IM-3.0-发布与功能总览.md) | 海狸IM 3.0 发布了：开源 IM 私有化部署，核心闭环独立可跑、功能按需加 | 发布 + 功能总览（搜索词标题 + 场景开篇；16 张已验证图床图；结尾行动号召） | ✅ 已完成 |
| 02 | [3.0/02-海狸IM-3.0-架构分解.md](3.0/02-海狸IM-3.0-架构分解.md) | 海狸IM 3.0 架构分解：go-zero 微服务，核心独立跑、增值包按需装 | 架构专题（开篇 ASCII 架构图；9 业务域 + 网关 ES256/JWKS；两个 package 目录 6+2 可选服务；部署前算账） | ✅ 已完成 |
| 03 | [3.0/03-海狸IM-3.0-适合谁.md](3.0/03-海狸IM-3.0-适合谁.md) | 海狸IM 3.0 适合谁：小团队、企业，还是社群 | 人群分层（小团队/企业/社群；日志走 OpenSearch；不适合谁 + 署名边界） | ✅ 已完成 |
| 04 | [3.0/04-海狸IM-3.0-数据主权的三笔账.md](3.0/04-海狸IM-3.0-数据主权的三笔账.md) | 海狸IM 3.0 为什么要把 IM 搭在自己服务器上：数据主权的三笔账 | 价值论证（数据落哪 / 能改到什么程度 / 运维账；Apache-2.0 与署名边界） | ✅ 已完成 |
| 05 | [3.0/05-海狸IM-3.0-一个客户端的全景.md](3.0/05-海狸IM-3.0-一个客户端的全景.md) | 海狸IM 3.0 一个客户端装下聊天、文档、音视频通话、数字伙伴：海狸 IM 全景 | 客户端体验（用户视角走一遍；开箱聊天 vs 装包才有的文档/AI/音视频；15 张图） | ✅ 已完成 |
| 06 | [3.0/06-海狸IM-3.0-和微信钉钉飞书的区别.md](3.0/06-海狸IM-3.0-和微信钉钉飞书的区别.md) | 海狸IM 3.0 和微信、钉钉、飞书有什么不一样 | 对比文（数据归属 / 能否改码 / 谁维护；诚实写不占优的地方 + 隐性成本 + 选型建议；5 张图） | ✅ 已完成 |
| 07 | [3.0/07-海狸IM-3.0-开源IM怎么选.md](3.0/07-海狸IM-3.0-开源IM怎么选.md) | 海狸IM 3.0 开源 IM 怎么选：在几个主流方案里的位置 | 选型文（成品 vs 底座 / 联邦与 E2EE / 端覆盖 / 二开 / 运维五个维度；给维度不下结论，摆海狸位置；4 张图） | ✅ 已完成 |
| 08 | [3.0/08-海狸IM-3.0-桌面端界面走一遍.md](3.0/08-海狸IM-3.0-桌面端界面走一遍.md) | 海狸IM 3.0 开源 IM 桌面端长什么样：界面走一遍 | 界面走查（登录→消息→好友群→圈子→设置顺序走一遍；约 30 张已验证图；点出截图版本边界与端差异） | ✅ 已完成 |

待写方向：单点功能介绍、部署实战、开放平台。

### 2.1（历史存档）

| 序号 | 文件名 | 标题 | 角度 | 状态 |
|------|--------|------|------|------|
| 01 | [2.1/01-海狸IM-2.1-发布与功能总览.md](2.1/01-海狸IM-2.1-发布与功能总览.md) | 🦫 海狸IM 2.1 正式发布：一个全平台开源即时通讯平台（私聊 / 群聊 / 音视频 / 朋友圈 / 好友 / 圈子 / 工作台） | 发布 + 功能总览（基于官方更新公告，仅桌面端截图） | ✅ 已完成 |
| 02 | [2.1/02-深度体验海狸IM-2.0.md](2.1/02-深度体验海狸IM-2.0.md) | 海狸IM 2.1 上手一周：部署、日常使用与真实不足 | 上手体验叙事（部署踩坑 + 日常用法 + 诚实不足；与 01 功能/技术总览错开，不重复功能清单，仅桌面端精选 12 图） | ✅ 已完成 |
| 03 | [2.1/03-海狸IM-2.1-Flutter移动端介绍.md](2.1/03-海狸IM-2.1-Flutter移动端介绍.md) | 海狸IM 2.1 移动端（Flutter）功能介绍：手机上也能聊、发圈、管圈子 | 移动端功能梳理（Flutter / Android+iOS，仅 Flutter 端 23 图；登录/聊天/好友/群/朋友圈/设置；与 01/02 错开） | ✅ 已完成 |
| 04 | [2.1/04-海狸IM-2.1-整体介绍.md](2.1/04-海狸IM-2.1-整体介绍.md) | 海狸IM 2.1 整体介绍：全端覆盖的开源 IM（桌面 / 移动 / 管理后台）与技术栈 | 产品全景 + 能力矩阵 + 技术栈（有哪些端 / 各端能力 / 技术选型；与 01/02/03 错开） | ✅ 已完成 |
| 05 | [2.1/05-海狸IM-2.1-OAuth扫码登录全流程.md](2.1/05-海狸IM-2.1-OAuth扫码登录全流程.md) | 海狸IM 2.1 OAuth 授权码登录 + 移动端扫码确认：一次登录到底发生了什么 | 登录技术原理（澄清「不是 auto2」；桌面端 SDK + beaver-oauth 授权页 + Flutter 扫码确认 + 后端换 token 四端协同；含第三方应用接入流程与安全要点） | ✅ 已完成 |
| 06 | [2.1/06-海狸IM-2.1-圈子模块单独深讲.md](2.1/06-海狸IM-2.1-圈子模块单独深讲.md) | 海狸IM 2.1 圈子模块怎么用：从建组到拉人 | 圈子模块专题（区别于群聊/朋友圈；桌面端三栏布局+建圈+发帖+三种拉人方式；Flutter 端 7 子模块代码事实；与 01-05 错开） | ✅ 已完成 |

---

## 事实依据（已核对，非杜撰）

- **版本号**：统一为 2.1（桌面端 v2.1.0，移动端 / 管理后台 / 开放平台 / OAuth / 服务端 均为 v2.1.1；与官方更新公告对应）。
- **登录**：密码登录、扫码登录；OAuth 授权码登录（beaver-oauth 统一授权页）+ 移动端扫码确认；多端登录设备管理（在线状态 / 踢下线）。
- **聊天**：富文本、引用回复、合并转发、Markdown、语音播放；群通知机器人（Webhook）；群详情 / 安全设置。
- **音视频**：基于 LiveKit，私聊 / 群聊，移动端来电横幅。
- **朋友圈**：独立窗口、发布互动、通知红点实时同步。
- **好友 / 群组**：加好友、建群、群成员管理、入群申请。
- **圈子**：社区 / 兴趣组模块（发帖、评论、二维码 / 链接 / 名片分享）。
- **工作台**：桌面端应用中心，可嵌入 Web 应用（截图示例：百度）。
- **管理后台**：运营工作台、用户 360、连接监控、消息审计、内容安全、开放生态、版本发布、资源管理。
- **开放平台 / OAuth**：开发者门户、应用配置、机器人（智能机器人 + Webhook）、事件订阅、安全设置。
- **技术栈**：后端 Go + go-zero；实时通信 WebSocket；多端 Electron / Flutter / Vue3；Apache-2.0 开源、私有化部署。

---

## 后续可补充的文章方向（待写）

- 《海狸IM 2.1 私有化部署从零到一》（部署实战）
- 《beaver-oauth 与开放平台接入：第三方应用授权登录原理》→ 已在 05 中覆盖核心流程
- 《用圈子做团队私域社区：运营 SOP》→ 已在 06 中覆盖用法
- 《海狸IM vs 某商业 IM：选型对比》（对比测评）

---

> 目录维护说明：新增文章后，请按 `01 / 02 / 03 …` 顺序命名并追加一行到"文章清单"表格，同步更新上方"事实依据"。

---

### 一、桌面端（desktop）· 共 55 张

**用户认证**

| 图片 | URL 地址 |
|------|----------|
| 登录-密码登录.png | https://i-blog.csdnimg.cn/direct/3229c1fc62ee4677af072ce113afe407.png |
| 登录-扫码登录.png | https://i-blog.csdnimg.cn/direct/5f82e082310a4966bc14d3142cd3f185.png |

**聊天**

| 图片 | URL 地址 |
|------|----------|
| 聊天-消息主界面.png | https://i-blog.csdnimg.cn/direct/ec0198547eb94c0cb24806a41818ea5f.png |
| 聊天-语音.png | https://i-blog.csdnimg.cn/direct/5ad664804b9f4160b358f9052006cc97.png |
| 聊天-Markdown消息.png | https://i-blog.csdnimg.cn/direct/db12a6d34b714ad5af60dde619169369.png |
| 聊天-图片预览.png | https://i-blog.csdnimg.cn/direct/76a6d09f6c4a465e9bc3732dfce495e8.png |
| 聊天-视频预览.png | https://i-blog.csdnimg.cn/direct/57a84935a454487b9c4dbce602e9b07c.png |
| 聊天-私聊详情.png | https://i-blog.csdnimg.cn/direct/2a944fe2788240fabb6ed3f26d36a5b7.png |
| 表情-表情商店.png | https://i-blog.csdnimg.cn/direct/2bfcd38217cf4a15aeeae2237774ead2.png |
| 表情-表情收藏.png | https://i-blog.csdnimg.cn/direct/82a8d5a80a6844308b41d120abe6324a.png |
| 聊天-消息转发.png | https://i-blog.csdnimg.cn/direct/3ab2e4f286124a96b6974a2f75175479.png |
| 聊天-消息回复.png | https://i-blog.csdnimg.cn/direct/252d013a424146548360b7f71f4f8277.png |
| 聊天-多选消息.png | https://i-blog.csdnimg.cn/direct/4da4dc8c93c14373a8b80c2b4b6b59d0.png |
| 聊天-音视频通话.png | https://i-blog.csdnimg.cn/direct/cea6807635bd432e89b2d84c0c693689.png |

**群**

| 图片 | URL 地址 |
|------|----------|
| 群聊-创建群聊.png | https://i-blog.csdnimg.cn/direct/24c463de406943bba9315285482d5e90.png |
| 群助手-列表.png | https://i-blog.csdnimg.cn/direct/05a858eb13de4750bf5cfe063f0280a9.png |
| 群助手-添加群助手.png | https://i-blog.csdnimg.cn/direct/71096df0cb544f7f952417b43755eb3a.png |
| 群聊-分享.png | https://i-blog.csdnimg.cn/direct/38502b09447f4fadbd1e34470675a5f4.png |
| 群聊-分享-链接.png | https://i-blog.csdnimg.cn/direct/49aa93c0f2a14e188b7cebcb77ec5e2d.png |
| 群聊-群聊详情.png | https://i-blog.csdnimg.cn/direct/062e2de32dae4ebb8fa9b88f3a58cd58.png |

**好友**

| 图片 | URL 地址 |
|------|----------|
| 好友-好友申请.png | https://i-blog.csdnimg.cn/direct/47d4049f60904787a0c03bf6d4a17f9e.png |
| 好友-好友列表.png | https://i-blog.csdnimg.cn/direct/c405c9fcb6ff40a1bee1d0dad36e7ea4.png |
| 好友-好友详情.png | https://i-blog.csdnimg.cn/direct/5cba0604dfca41448c7ef7354bd15598.png |

**朋友圈**

| 图片 | URL 地址 |
|------|----------|
| 朋友圈-主页.png | https://i-blog.csdnimg.cn/direct/787fa2c5ae82444f9f0f9798aeabcd89.png |
| 朋友圈-发布朋友圈.png | https://i-blog.csdnimg.cn/direct/06b4ff95575c4845a7089806b9eab13f.png |
| 朋友圈-详情内容.png | https://i-blog.csdnimg.cn/direct/203f15f3c2c34bcfbd793685aaf0c310.png |
| 朋友圈-点赞.png | https://i-blog.csdnimg.cn/direct/21d1bcab11ce4b0cab4f6039bd42a7e4.png |
| 朋友圈-评论.png | https://i-blog.csdnimg.cn/direct/38da2377c3de4e9fbbc393c44e91d101.png |

**圈子**

| 图片 | URL 地址 |
|------|----------|
| 圈子模块.png | https://i-blog.csdnimg.cn/direct/7637fc896c7e438091f06ab18804d76f.png |
| 创建圈子.png | https://i-blog.csdnimg.cn/direct/2553bc4d5e2849fbbb4d8896c0075917.png |
| 圈子发布帖子.png | https://i-blog.csdnimg.cn/direct/1920a41ef1e6456ab2cdc711bf450574.png |
| 圈子帖子详情.png | https://i-blog.csdnimg.cn/direct/5f69c1d739ff4092bfa416bfe653a6bb.png |
| 最近会话-圈子详情.png | https://i-blog.csdnimg.cn/direct/9177b9e0d3a4483295b89b5dc16a8268.png |
| 圈子-分享.png | https://i-blog.csdnimg.cn/direct/a78175117a504b6aaa9b73845f5e0d9d.png |
| 圈子分享-名片.png | https://i-blog.csdnimg.cn/direct/8f054b42139f4294859133573d6e4935.png |
| 圈子二维码添加.png | https://i-blog.csdnimg.cn/direct/adb174f0b65d4d7d8749635af3555733.png |

**工作台**

| 图片 | URL 地址 |
|------|----------|
| 工作台.png | https://i-blog.csdnimg.cn/direct/38ee1c9beef64b3193d00d45ca909979.png |
| 工作台-百度.png | https://i-blog.csdnimg.cn/direct/2e765f62ae424fc9915c83b71363aa0c.png |

**个人中心**

| 图片 | URL 地址 |
|------|----------|
| 个人中心-编辑个人资料.jpg | https://i-blog.csdnimg.cn/direct/948e4f45e5394184b06d68446d30bab3.jpeg |

**系统功能**

| 图片 | URL 地址 |
|------|----------|
| 系统-关于页面.png | https://i-blog.csdnimg.cn/direct/ca26d9e93ead4895bc129f9ccc768651.png |
| 系统-开源致谢.png | https://i-blog.csdnimg.cn/direct/353e726999e749669e547e14ae2c47dd.png |
| 设置-检查更新.png | https://i-blog.csdnimg.cn/direct/84b42ce21d1143a281a2107bf69cb7ee.png |
| 设置-快捷键.png | https://i-blog.csdnimg.cn/direct/7befcd0517344ca2b5bb7bceeb844ef8.png |
| 设置-账号与存储.png | https://i-blog.csdnimg.cn/direct/b7e8b7970cb04f019dc3e91d42395740.png |

**AI 窗口**

| 图片 | URL 地址 |
|------|----------|
| AI窗口-首页.png | https://i-blog.csdnimg.cn/direct/cf31ca2587ee44fab163cf353df6fa01.png |
| Ai窗口-设置.png | https://i-blog.csdnimg.cn/direct/fdad231e25fe4d0c8cba8d48ed5792bb.png |

**在线文档**

| 图片 | URL 地址 |
|------|----------|
| 在线文档-首页.png | https://i-blog.csdnimg.cn/direct/64d1fa42871d45ed94507722ec352b37.png |
| 在线文档-文档.png | https://i-blog.csdnimg.cn/direct/6c94570f8784446dbfb4120f9ab23ec3.png |
| 在线文档-表格.png | https://i-blog.csdnimg.cn/direct/4d9c4db9cbe84bb587dd8d0398bacdd9.png |
| 在线文档-幻灯片.png | https://i-blog.csdnimg.cn/direct/6d17a7377c90423381aef91520ed8616.png |
| 在线文档-思维导图.png | https://i-blog.csdnimg.cn/direct/6a6aebb700bb4c6e9eb305f0bb0659e2.png |

**机器人与数字伙伴**

| 图片 | URL 地址 |
|------|----------|
| 好友-机器人.png | https://i-blog.csdnimg.cn/direct/9742ffb511084588b15079ad8e52b25f.png |
| 聊天-机器人主页.png | https://i-blog.csdnimg.cn/direct/07065e53b79e497885b48514d3332cb1.png |
| 聊天-数字伙伴.png | https://i-blog.csdnimg.cn/direct/31336b75ac274502877c0419848bf7f7.png |
| 聊天-聊天主页.png | https://i-blog.csdnimg.cn/direct/5351b23d2187484f8a9273d545bb15bc.png |

### 二、Flutter 端（跨平台移动端）· 共 22 张

**用户认证**

| 图片 | URL 地址 |
|------|----------|
| 账号-登录.jpg | https://i-blog.csdnimg.cn/direct/b7a9c252987f4b40b9b2c54187345f1e.jpeg |
| 账号- 找回密码.jpg | https://i-blog.csdnimg.cn/direct/f669d105454a47669219f07d01c47a7e.jpeg |

**聊天**

| 图片 | URL 地址 |
|------|----------|
| 消息.jpg | https://i-blog.csdnimg.cn/direct/9c420b29a6974d8dbd7565ee695b2765.jpeg |
| 聊天-markdown.jpg | https://i-blog.csdnimg.cn/direct/5ab0618d154b46bf9f94547486e56c43.jpeg |
| 聊天-图片预览.jpg | https://i-blog.csdnimg.cn/direct/b136151c55584775ad27da4179f35522.jpeg |
| 私聊-设置.jpg | https://i-blog.csdnimg.cn/direct/91064da0e1c442b1aaf7c24bafbe974f.jpeg |
| 表情-商店.jpg | https://i-blog.csdnimg.cn/direct/8c5c0434d8094d748a56cffcbce2f126.jpeg |

**好友**

| 图片 | URL 地址 |
|------|----------|
| 朋友.jpg | https://i-blog.csdnimg.cn/direct/e934a8e76a65480794ad85f8d7e5fc28.jpeg |
| 好友-新的朋友.jpg | https://i-blog.csdnimg.cn/direct/a0cddc3f9ac6435690061b929c2fcfb6.jpeg |
| 好友-详情.jpg | https://i-blog.csdnimg.cn/direct/dde1481d4a2c42818e027674387cc490.jpeg |
| 添加朋友.jpg | https://i-blog.csdnimg.cn/direct/e1278093f9ad41f6a01599793ed216b9.jpeg |
| 搜索好友.jpg | https://i-blog.csdnimg.cn/direct/9497fa1a57a04f2ba1f68ea7bd6830c6.jpeg |
| 扫码.jpg | https://i-blog.csdnimg.cn/direct/fbc141bc89dd470592e77314036201a0.jpeg |

**群**

| 图片 | URL 地址 |
|------|----------|
| 群聊-发起群聊.jpg | https://i-blog.csdnimg.cn/direct/0560e11a182941ce87450ff37e9b584c.jpeg |
| 群聊-列表.jpg | https://i-blog.csdnimg.cn/direct/fe3cf47ae4144d09afb53bdcc357c87d.jpeg |
| 群聊-群聊设置.jpg | https://i-blog.csdnimg.cn/direct/daf8aed195354e518772989b2df8fa3a.jpeg |

**朋友圈**

| 图片 | URL 地址 |
|------|----------|
| 朋友圈-详情.jpg | https://i-blog.csdnimg.cn/direct/5f72c79aea104c81a2c7620d79b8d412.jpeg |
| 朋友圈-回复.jpg | https://i-blog.csdnimg.cn/direct/e4d3810b08974f8ba468441355a51257.jpeg |

**个人中心**

| 图片 | URL 地址 |
|------|----------|
| 我的.jpg | https://i-blog.csdnimg.cn/direct/87bd93d497d248c39ccdffc8e1aa41b3.jpeg |
| 我的-二维码.jpg | https://i-blog.csdnimg.cn/direct/65b487b7c2d24c22b24201f081ccba31.jpeg |

**系统功能**

| 图片 | URL 地址 |
|------|----------|
| 基础-通用设置.jpg | https://i-blog.csdnimg.cn/direct/c37c15d2aa3c405f88b12e7e1a69fb37.jpeg |
| 升级.jpg | https://i-blog.csdnimg.cn/direct/844158ae3ebc4671bee3d09271cb4c36.jpeg |

### 三、管理端（manager）· 共 9 张

**运营工作台**

| 图片 | URL 地址 |
|------|----------|
| 工作台.png | https://i-blog.csdnimg.cn/direct/adac0282ef0c44098c0bb6a7676c81a8.png |

**用户管理**

| 图片 | URL 地址 |
|------|----------|
| 用户管理-用户列表.png | https://i-blog.csdnimg.cn/direct/7273d3d42152457a8653bf4ad0e8fd89.png |
| 用户管理-用户360.png | https://i-blog.csdnimg.cn/direct/0bf3e368b9184118bca508f7b60154e7.png |

**版本发布**

| 图片 | URL 地址 |
|------|----------|
| 版本发布-版本管理.png | https://i-blog.csdnimg.cn/direct/83ead54145d24ebeb851624dcf11b1da.png |
| 版本管理.png | https://i-blog.csdnimg.cn/direct/c1b57985e8fc4e16a9346521b428874c.png |

**资源管理**

| 图片 | URL 地址 |
|------|----------|
| 文件存储-文件列表.png | https://i-blog.csdnimg.cn/direct/da5ce243319f4ebdbbdf52b09f242821.png |
| 表情包-表情包合理.png | https://i-blog.csdnimg.cn/direct/28e706011bdb403291401441e108cb2f.png |

**产品与开放**

| 图片 | URL 地址 |
|------|----------|
| 产品与开放- 开发者.png | https://i-blog.csdnimg.cn/direct/476507b912264aeca05b1fe6dd655623.png |

**系统**

| 图片 | URL 地址 |
|------|----------|
| 连接监控.png | https://i-blog.csdnimg.cn/direct/08d2795d123441889777fc9860e2d22e.png |

> 开放平台等本地截图已按同一速查表格式上传 CSDN 图床并回填 URL；本地图片与清单一一对应。

### 四、开放平台（open）· 共 17 张

**控制台**

| 图片 | URL 地址 |
|------|----------|
| 首页-控制台.png | https://i-blog.csdnimg.cn/direct/7cd286790fc144b898419fc08bd247dd.png |

**身份与接入**

| 图片 | URL 地址 |
|------|----------|
| 身份与接入-oauth.png | https://i-blog.csdnimg.cn/direct/c855bd93b3024138b586fa9422331b11.png |
| auth-端适配.png | https://i-blog.csdnimg.cn/direct/ed58c61bc10a465c9047f08bf854570b.png |

**OAuth 登录配置**

| 图片 | URL 地址 |
|------|----------|
| oauth-开发者选项.png | https://i-blog.csdnimg.cn/direct/61114516e7c44538a2ebf0e8d5ce6279.png |
| oauth登录- 端配置.png | https://i-blog.csdnimg.cn/direct/d0ba3130716e414aa6497eab71134cac.png |
| oauth登录-设置.png | https://i-blog.csdnimg.cn/direct/e962c7b0198a4b1f848ce7c35601621f.png |
| ouah登录-创建.png | https://i-blog.csdnimg.cn/direct/a25251cf65414bd5aaff7a98b0085dfa.png |

**推送机器人**

| 图片 | URL 地址 |
|------|----------|
| 推送机器人-首页.png | https://i-blog.csdnimg.cn/direct/064098417ff3489287b6ad2ea00a2c7f.png |
| 推送机器人-设置界面.png | https://i-blog.csdnimg.cn/direct/013381587aa24ec5a4feee220f9f5611.png |
| 推送机器人-设置签名.png | https://i-blog.csdnimg.cn/direct/b75c461dac174d4ba590c1e3c520faa5.png |

**智能体**

| 图片 | URL 地址 |
|------|----------|
| 智能体-首页.png | https://i-blog.csdnimg.cn/direct/d9761f94e2aa4b01b7772578fc34f239.png |
| 智能体-创建.png | https://i-blog.csdnimg.cn/direct/fb06de63ae2746ec8aa93e2f4abb6ed7.png |
| 智能体-创建知识源.png | https://i-blog.csdnimg.cn/direct/80baf3522016459285a7fb1ff59f2ba4.png |
| 智能体-添加mcp.png | https://i-blog.csdnimg.cn/direct/00ea191fb83f4bcabcbcd0b9e7e20cad.png |
| 智能体-编排提示词模式.png | https://i-blog.csdnimg.cn/direct/ff693addb9754c71a045a0bcf6cdf2ac.png |
| 智能体-编排模式设置.png | https://i-blog.csdnimg.cn/direct/093d5863ced34d20add6a84e2b5bd32c.png |
| 智能体-长链接模式.png | https://i-blog.csdnimg.cn/direct/bcb83a4ed6684d64b4126e7a6c3843e8.png |

> 注：`Ai窗口-设置.png` 与 `AI窗口-首页.png` 的大小写不一致，`ouah登录-创建.png` 为本地实际文件名（疑似 `oauth` 笔误）；这里按本地文件名原样登记，若后续重命名请同步改表。
