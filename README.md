> **2026 AI Vibe Coding 大赛**
> 主办单位｜香港中文大学（深圳）人文社科学院跨文化交流学科部
>
> **2026 AI Vibe Coding Competition**
> Presented by the Division of Intercultural Communication
> School of Humanities and Social Science
> The Chinese University of Hong Kong, Shenzhen

# 闲龙 · 校园闲置与求购 / Xianlong — Campus Second-hand Marketplace

**可运行作品（H5 演示镜像）**: https://gku-0101.github.io/xianlong-vibe-demo/

> 本仓库只包含比赛材料：可点开的 H5 演示镜像、本 README、AI 协作日志。
> 真实作品是原生微信小程序，源码在私有仓库中，不在此公开。演示镜像里的物品、用户和交易全部来自 `database/seed.ts` 的虚构种子数据。
>
> This repository holds the competition materials only: a clickable H5 mirror, this README, and the AI collaboration log. The real product is a native WeChat Mini Program kept in a private repository. All listings, users and trades in the mirror are fictional seed data.

---

## 一、为谁解决什么问题 / Who it is for, and what it solves

**中文**：为香港中文大学（深圳）在校同学解决校内二手交易的问题。教材和宿舍闲置现在散落在几十个微信群里——信息翻不到、成色说不清、约了人放鸽子没有凭证。闲龙把这些收敛到一个校内实名范围内的地方：按课程代码和版次找教材、按公共区约线下交接、用「交易确认卡」把版本、价格和地点锁死。

**English**: For students at The Chinese University of Hong Kong, Shenzhen. Second-hand textbooks and dorm items currently scatter across dozens of WeChat groups — you cannot search them, condition claims are unverifiable, and a no-show leaves no record. Xianlong pulls this into one campus-scoped place: find textbooks by course code and edition, meet at named public areas on campus, and lock the edition, price and location with a trade confirmation card.

---

## 二、怎么用 / How to use

**中文**
1. 打开 https://gku-0101.github.io/xianlong-vibe-demo/ ，页面上是一个可以直接点的手机界面。
2. 首页：用「教材 / 宿舍 / 求购」和「上园 / 下园 / 图书馆外」筛选，或直接搜索 `MAT1001`。点任意一张卡片进入详情。
3. 详情页：看课程代码、版次、交接区域和**瑕疵说明**。点「联系卖家」进入对话。
4. **交易确认卡由卖家发起**。先点底部「我的」→「当前身份」切成 **卖家（阿晴）**；回到对话，底部会出现「发起交易确认卡」。点开是**独立的一屏**（不打断对话）：写清成交价、交接地点、瑕疵说明，外加双方各一条承诺。点「发出给买家」。
5. 切回 **买家（小林）**，回到同一段对话：会多出一条系统消息和一张**卡片气泡**（状态「待买家确认」）。点气泡进入同一屏 →「确认接受」。
6. 成交：买家点「我确认已验货并付款」，卖家点「我确认已交付并收款」——**两边都点过才变「交易已完成」**。任一方都能「取消这次交易」，取消会在对话里留一条记录。
7. 「发布」页：试着不填瑕疵说明、也不选图片直接提交，两样都会被拦下——这是本站的硬规则，不是 bug。没有照片可点「用一张示例图」继续。
8. 「我的 → 帮助与交易守则」里有完整规则和署名页。
9. 手机右上角点 **EN**，整个界面切成英文；再点一次回中文（交易进行到一半也能切，状态保留）。
10. 底部「消息」上有个红色数字，是未读条数；点进去就清零。**想重放演示**：「我的 → 账号与环境设置」里点「↺ 重置整个演示」，或直接刷新页面。

不需要登录，不需要演示账号。这是纯前端镜像，不发起任何网络请求，不上传任何数据。

**English**
1. Open https://gku-0101.github.io/xianlong-vibe-demo/ — a clickable phone interface.
2. Home: filter by textbook / dorm / wanted and by campus area, or search `MAT1001`, then tap any card.
3. Detail: course code, edition, hand-over area and the **defect statement**. Tap "Contact seller" to open the chat.
4. **The seller issues the confirmation card.** Go to "Me → Acting as" and switch to **Seller (A-Qing)**; back in the chat, an "Issue a confirmation card" button appears. It opens its **own screen** (the chat is not disturbed): agreed price, meeting spot, the defect statement, plus one promise from each side. Tap "Send to buyer".
5. Switch back to **Buyer (Xiao Lin)**: the same chat now shows a system line and a **card bubble** ("Awaiting buyer"). Tap it → "Accept".
6. To close: the buyer taps "I inspected and paid", the seller taps "I handed over and got paid" — **both must tap before it becomes "Completed"**. Either side can cancel, which leaves a record in the chat.
7. Publish: submit without the defect statement and without a photo and both are rejected — hard rules of the product, not bugs.
8. "Me → Help and trade rules" holds the full rules and the credit block.
9. Switch language with **EN** at the top right; mid-trade switching keeps the state.
10. The number on the "Messages" tab is the unread count; it clears when you open the chat. To replay the demo: "Me → Account & environment → Reset the whole demo", or just refresh the page.

No sign-in, no demo account. It is a static front-end mirror: no network requests, no data leaves the page.

**关于真实作品 / About the real product**
原生微信小程序（4 个主页面 + 9 个分包页面）+ NestJS API + PostgreSQL + 运营后台。小程序当前需要在开发者工具或局域网真机调试环境下运行，因为微信要求 request 合法域名必须已完成 ICP 备案，而备案尚未完成——这也是本次提交使用 H5 镜像作为可运行入口的原因。
The real product is a native WeChat Mini Program (4 main pages + 9 sub-package pages) on a NestJS API, PostgreSQL and a Vue admin console. It currently runs in the devtools or via LAN real-device debugging only: WeChat requires every request domain to hold an ICP filing, which is not yet in place — which is exactly why this submission uses an H5 mirror as the runnable entry point.

---

## 三、AI 工具与协作方式 / AI tools and how we worked

**中文**

- **AI 工具**：Hermes Agent（Nous Research 的 agent 客户端，会话内可切换底层模型）。用它做代码修改、文档撰写、构建与测试运行。
- **创作平台 / 基础设施**：微信开发者工具、Node 24 + pnpm、PostgreSQL、S3 兼容对象存储、Mailpit。
- **人工参与**：所有判断、取舍和验收由本人完成；AI 负责提出方案、写代码、跑命令，我负责决定采不采、并逐项实测。

**如实说明项目基础 / Disclosed project basis（重要）**

本作品由**两人团队**提交：bybybye317-source（工程发起人）与 GKU-0101（本人）。这个工程不是比赛期间从零开始的，必须在开头说清楚：

| 阶段 | 时间 | 谁做的 |
| --- | --- | --- |
| 工程起点：小程序 + API + worker + 运营后台的 P0 | 2026-09-22 起 | 项目发起人（GitHub: [bybybye317-source](https://github.com/bybybye317-source)），使用 macOS + Codex |
| 本地容器、微信身份接入、原生 UI 验收等阶段审查 | 2026-10 | 发起人主导，记录在 `docs/a1`、`docs/a2` |
| Windows 端接手：环境复现、生产部署包、后台接口地址构建期注入、微信内容安全 `msgSecCheck` 接入、生产模式启动硬校验、接口地址收成唯一常量 | 2026-11-28 起 | **本人（GitHub: GKU-0101）** |
| 本次比赛材料：H5 演示镜像、双语 README、AI 协作日志 | 2026-12 | **本人** |

小程序主体：**本人注册**（AppID `wxe4a06e50a8a66dc2`，个人主体）。工程配置里仍保留开发期使用的候选号 `wx31ad9cfa94275690`，正式联调前会替换为上式——真实微信登录本身尚未验收，因此本作品按「未上线」申报。

比赛期内（11/23 起）由本人完成上表后两行；前两行是团队既有基础。两人都在报名表上署名——把分工写清楚不是为了把已有成果说成自己的，而是让评审能判断谁做了什么，规则也要求如实说明已有项目基础与外部协助。

This is a **two-person team** submission: bybybye317-source (project initiator) and GKU-0101 (the author of this repository). The P0 build was completed before the competition window; the Windows hand-over, production hardening, content-security integration and all competition materials were done by the author during the window. Both members are credited on the entry form.

**English**

- **AI tools**: Hermes Agent (an agent client by Nous Research; the underlying model can be switched per session), used for code edits, documentation and running builds/tests.
- **Platforms**: WeChat DevTools, Node 24 + pnpm, PostgreSQL, S3-compatible object storage, Mailpit.
- **Human involvement**: every judgement call and acceptance check was made by the author. The AI proposed, wrote and ran; I decided what to keep and verified each item by actually running it.

**Disclosed project basis** — the project did not start during the competition: the P0 of the mini program, API, worker and admin console was built by the project owner (GitHub `bybybye317-source`, macOS + Codex) from 2026-09-22. Between 2026-11-28 and submission day, the author (GitHub `GKU-0101`) did the Windows hand-over: environment reproduction, production deploy bundle, build-time API base injection for the admin console, WeChat content-security `msgSecCheck`, seven hard startup checks in production mode, and consolidating the mini-program API base into a single constant — plus all competition materials in this repository.

---

## 四、用户反馈与改进 / User feedback and what changed

> 规则要求至少 2 位真实用户反馈及相应改进。以下两位均为校内同学，在测试前已口头同意：可记录其反馈内容，不公开真实姓名。数据与操作均为虚构种子，不涉及任何个人信息。

### 反馈 1 / Feedback 1 · 发布页没有实物图

| 项 | 内容 |
| --- | --- |
| 用户 | 大一，SME 学院学生（已征得同意记录反馈，不公开姓名） |
| 时间 | 2026-12-04 |
| 使用方式 | 自己用**手机**点开链接，全程约 5 分钟，没有人在旁边教 |
| 原话 | 「我去还挺强」「那个发布页面得加个附图吧」「没实物有点搞感觉」「毕竟买东西不附图有点搞」「不过其他都行，模式很像咸鱼」「保障可以的」 |
| 我发现的问题 | 发布页只让人填文字，列表和详情也都没有实物图。二手交易里"没有照片"是不可接受的——真实小程序本来就有「图片审核 → 发布审核」两级流程，镜像却没把图片这一环做出来，等于丢掉了产品最关键的一步。 |
| 我的改动 | ① 发布页新增「附图 *（至少一张）」，一张都没有就直接拦下提交；② 列表每条加缩略图、详情加大图；③ 给没有照片的人一个「用一张示例图」按钮，方便评委和试用人 3 秒走完流程；④ 图片只在本页预览，不上传任何服务器。**镜像已上线**。<br>同时回到真实工程核对：服务端 `/listings/:id/publish` 本来就有这条硬校验（`assetIds` 为空返回 `INVALID_LISTING`），但小程序要等发布失败才知道，于是给发布页加了提交前拦截（分支 `feat/publish-photo-and-credit`）。 |
| 用户确认 | 本条未单独做二次回访；改动已在同一版本里生效，并由反馈 2 的同学在回访时一并看过这个版本。 |

### 反馈 2 / Feedback 2 · 交易确认卡看不懂（同一位同学，两轮）

**第一轮（2026-12-04）**

| 项 | 内容 |
| --- | --- |
| 用户 | 大一，SME 学院学生（与反馈 1 不是同一位，已同意记录，不公开姓名） |
| 使用方式 | 自己用**手机**点开链接，自己走到聊天与交易那一步 |
| 原话 | 「这个有点没看懂」「这四个步骤感觉太快了」「然后发信息希望有已读未读标识」「或者有时间」<br>补充（参与者转述）：「在最下面这一行"消息"那里，加一个提示，如果有消息就显示」 |
| 我发现的问题 | 三个真问题。① **看不懂**：交易确认卡一上来就是四行步骤，没写谁做什么，用户不知道"我"在哪一步、该点哪个。② **太快**：从聊天直接掉进一张四步卡片，中间没有解释，四步一起亮着，像签了个看不懂的合同。③ 消息区没有时间、也没有送达/已读状态，线上聊天最基本的两个信息都没有。 |
| 我的改动 | ① 卡片顶部加「卖家 = 阿晴 · 开发卖家　买家 = 我」的角色图例；② 四步每行前面标**谁**做（卖家/买家），当前步加粗高亮；③ 加一个「现在这一步（1 / 4）」说明块，一句话讲清这一步做什么、为什么；④ 每条消息加时间，自己发的加「已读/已送达」；⑤ 会话列表右侧显示时间 + 未读数字，**底部"消息"标签上加红色未读提示**，点进去即清零；⑥ 聊天页加一键重放演示。 |

**第二轮（2026-12-05，同一人看到新版之后）**

| 项 | 内容 |
| --- | --- |
| 原话 | 「我觉得好一点」（红点和说明生效）→「但是那个界面确实看的不太懂」→「是那个确认卡」→「但其实也还好」→「**套用一下淘宝流程**」→「就大概能明白」→ 我说明"每一步都加了一串文字解释"之后：「可以」 |
| 我发现的问题 | 说明文字治了症状，没治病根：我用的四个步骤名（生成确认卡 / 接受并预约 / 确认收到并付款 / 确认交付并收款）是**自造词**。她说"套用淘宝流程就大概能明白"——意思是她脑子里已经有现成的状态模型（待付款 / 待发货 / 待收货 / 已完成），只要我对上那套词，她不用重新学。 |
| 我的改动 | ① 卡片顶部加一块**大字「订单状态」**：待买家确认 → 待见面交接 → 已完成，还没完成时用暖色、完成时整块变绿底白字；② 大字下面固定一行"接下来该谁做什么"，按角色和状态变（例如「见面验货，没问题再点下面的按钮确认付款。没验货不要点。」）；③ 四步文案改成淘宝式：「卖家发起确认卡 → 买家确认，进入待见面交接 → 买家验货后付款 → 卖家确认交付，交易完成」。 |
| 用户确认 | 用户对"每步都有文字解释"的版本回了「可以」。 |

**这一条反馈链是完整的**：用户提问题 → 我改 → 用户看新版说「我觉得好一点」→ 指出还差什么 → 我再改 → 用户说「可以」。

### English summary of both

| | Feedback 1 | Feedback 2 |
| --- | --- | --- |
| Who | Year-1 SME student (consented, not named) | Another Year-1 SME student (consented, not named) |
| How | Opened the link on a phone, ~5 minutes, no guidance | Walked to the chat and trade flow on her own |
| Said | "Post page needs photos" · "no real photo feels weird" · "mode is a lot like Xianyu" · "otherwise fine" | "Don't understand this" · "the four steps feel too fast" · "want read/unread and timestamps" · later: "a bit better" · "still don't get that card" · **"just copy the Taobao flow and I'd get it"** · "okay" |
| Problem | No photos anywhere; the mirror dropped the one step the product depends on | Self-invented step names; no role labels; no status; chat lacked time and read state |
| Changed | Photos required on publish, thumbnails + hero image, a "use a sample" button, preview-only (no upload) | Role legend, per-step "who", current-step highlight, explanation block, message times + read marks, unread badge on the Messages tab, one-tap replay — then a **Taobao-style order-status header** (Awaiting buyer → Awaiting hand-over → Completed) with a "whose turn now" line |
| Confirmed | Not separately re-visited | "A bit better" → then "okay" after the Taobao wording |

---

## 五、合规声明 / Compliance

- 演示镜像中的物品、用户、聊天与交易全部为虚构种子数据，不含任何真实个人信息。
- 未收集或上传任何用户数据：镜像为纯静态页，无网络请求、无埋点、无 Cookie。
- 未公开任何 API Key、Token 或账号密码；本仓库不含源码与配置。
- 未使用未经授权的品牌标识或素材；界面中的文字与图形为本项目自绘。
- 未使用现成项目或模板换皮：H5 镜像由本项目自有小程序界面与样式（`app.wxss`）改写而来。
- 反馈来源已征得对方同意，未公开真实身份。
- 引用规则原文：不得抄袭、代做、伪造材料；不得隐瞒已有项目基础与外部协助。本 README 第三节即为该项的如实说明。

All listings, users, chats and trades in the mirror are fictional seed data. The mirror is a static page with no network requests, no analytics and no cookies. No API keys, tokens or credentials are published here; this repository contains no product source code. No third-party brand marks or assets are used. The H5 mirror is a re-implementation of the project's own mini-program UI and styles, not a template reskin. Feedback sources consented before participation and are not identified.

---

## 六、文件 / Files

| 文件 | 说明 |
| --- | --- |
| `index.html` `style.css` `app.js` | H5 演示镜像（单页，无依赖，无网络请求，中英双语） |
| `README.md` | 本文件（中英双语） |
| `AI-COLLABORATION-LOG.md` | AI 协作日志，8 轮迭代 + 溯源 |
| `docs/RECORDING-SCRIPT.md` | 1 分钟演示录屏分镜脚本 |
| `docs/SUBMISSION-CHECKLIST.md` | 提交前核对表 |
| `docs/SUBMISSION-FORM.md` | 报名表逐格填写单（复制即用） |
