> **2026 AI Vibe Coding 大赛** / **2026 AI Vibe Coding Competition**
> 主办单位｜香港中文大学（深圳）人文社科学院跨文化交流学科部
> Presented by the Division of Intercultural Communication, School of Humanities and Social Science, The Chinese University of Hong Kong, Shenzhen

# AI 协作日志 / AI Collaboration Log

参赛者：GKU-0101 · 作品：闲龙 · 校园闲置与求购
Period: 2026-11-13 → 2026-12-06

**关于这份日志的写法 / How this log is written**

每条只写三样东西：我提出的要求、AI 给出的东西、**我为什么改成另一版**。判断都带具体的技术理由，因为评审要看的是人怎么决策，不是 AI 有多能干。
原文 Prompt 用「」标出；标着 **[原文待补]** 的地方，是我要从当时会话里原样粘贴的真实输入——规则禁止伪造对话记录，所以宁缺不编。

Each round records three things: what I asked, what the AI produced, and **why I changed it**. Prompts are quoted verbatim where marked with 「」; entries marked **[原文待补]** are placeholders I fill from the real session log — fabricating a dialogue record is explicitly forbidden, so I would rather leave them empty than invent them.

---

## 第 1 轮 · 让工程在一台没有 Docker 的 Windows 上跑起来

**时间** 2026-11-13 → 11-14　**结果** 客户端测试 29/29、集成测试 16/16 全绿，`/v1/health/ready` 返回 200

**我的要求（原文待补）**
大意：交接包是 macOS + Docker 的，我这台 Win11 家庭版装不了 Docker（`wsl --install` 返回 403），要在不动业务代码的前提下，把 PostgreSQL / Mailpit / SeaweedFS 三个依赖用原生进程跑起来，端口必须和 `infra/compose.yaml` 完全一致，否则 `.env` 里的连接串全得改。

**AI 第一版给的方案**
把三个容器换成三个原生可执行程序，写一个 `control.ps1` 统一 start/stop/status/login。

**AI 没预料到、我实测撞上的四个问题**

| # | 现象 | 真实原因 | 我怎么定的 |
| --- | --- | --- | --- |
| 1 | `pnpm dev` 起不来 | `scripts/dev.ts` 用 `child.kill(-pid)` 这种 POSIX 进程组写法，Windows 没有 | 不改共享脚本（会破坏 macOS 端），改为分别起 `dev:api` / `dev:worker` / `dev:admin`，由 control.ps1 封装 |
| 2 | 连库报 `P1001` | 交接快照里 `.env` 的 `DATABASE_URL` 密码是脱敏的 `***` | 本地 `.env` 改回 `local-xianlong-only`；`.env` 本来就在 `.gitignore` 里，不入库 |
| 3 | SeaweedFS 一启动就崩 | 默认 `s3.port + 10000` 算出 69000，端口越界 | 显式加 `-s3.port.grpc=59001` |
| 4 | 集成测试全 fail，但库和 API 都是健康的 | 默认卷数太少，测试库拿不到可写卷 | 加 `-volume.max=64` |
| 5 | `pnpm test` 静默不动 | `scripts/test.ts` 里 `spawnSync('pnpm')`，Windows 上得写 `pnpm.cmd` | 本机手工执行等价三步（建测试库 → `prisma migrate deploy` → `tsx --test`），把差异写进文档交给学长决定要不要改脚本 |

**我的判断**
第 1、5 条都是「脚本用了 POSIX 假设」。我没有直接改共享脚本 —— 因为改完 macOS 那边可能坏，而我无法验证。**能只在本地规避的，就不动共享代码**，这是接手别人工程时的第一条纪律。

**产出** `docs/给学长-Windows接手说明.md`（其中「与原始 macOS 流程的差异」一节就是上表）

---

## 第 2 轮 · 从「禁止生产启动」到「生产能起来」

**时间** 2026-11-28　**提交** `f10ba9a`、`fc68909`　**结果** `APP_MODE=production` 下 7 项缺失即拒绝启动

**我的要求（原文待补）**
大意：原代码显式禁止生产启动，这是上线最硬的缺口。我要它支持生产模式，但**不能是加个开关就放行**——必须启动前把我列出的类风险逐项拦掉：生产环境标记、功能档位、数据库不能是回环地址、对象存储必须 https、SMTP 不能是回环、微信必须走 code2session、管理员密码长度下限。另外后台接口地址现在是写死的，要改成构建期注入。

**AI 第一版的问题**
第一版是把校验散在几个 service 的构造函数里，启动顺序一变就可能漏；后台接口地址也仍有一处回退到 `127.0.0.1`。

**我怎么改的**
1. 校验全部收进 `apps/api/src/core.ts` 的 production 分支，**启动时一次性跑完 7 条**，任一条不过直接 `startup_failed` 退出 —— 宁可起不来，也不要带着开发配置上生产。
2. 报错信息**故意不打印细节**（只给 `startup_failed`），避免生产日志里泄露连接串。
3. 后台接口地址改成 `VITE_API_BASE` 构建期注入，并在部署手册里写明「换域名必须重新 build，改 .env 不生效」——这条是它没提、我补的坑。

**我的判断**
「硬校验」的价值不在拦住配置错误，而在于：**当有人想偷偷用测试配置跑一个看起来正常的服务时，它不给他机会**。

**产出** `deploy/`（Dockerfile + compose + Caddy + `deploy.sh` + 104 行部署手册），文档开头我明确写了**「本手册尚未在任何真实服务器上实测」**——因为这台机器跑不了 Docker。宁可被说没做完，也不假装验收过。

---

## 第 3 轮 · 内容安全与接口地址收口

**时间** 2026-11-28　**提交** `dc43d2a`、`0a5e57b`　**结果** 违规标题返回 `CONTENT_REJECTED`，不进审核队列

**我的要求（原文待补）**
大意：小程序发布内容和私聊要走微信内容安全 `msgSecCheck`；另外小程序里的接口地址现在有两处，上线换 HTTPS 域名时一定会漏改一处，收成一个常量。

**AI 第一版的问题**
`msgSecCheck` 被放在「提交审核之后」，也就是违规内容先进了队列再被拦；接口地址只改了 `environment.ts`，`api.ts` 里还有一处回退默认值。

**我怎么改的**
1. 检查点前移到**入库之前**：`CONTENT_REJECTED` 直接返回给用户，不进审核队列——否则后台会积一堆永远不该被看到的条目。
2. 全仓搜 `127.0.0.1:3300` 和旧域名，收成唯一的 `DEFAULT_API` 常量，并在接手文档里写明「上线只改这一处」。

**我的判断**
「先入库再审核」看起来只差一个顺序，但它决定了后台是「审核队列」还是「垃圾场」。**顺序即设计**。

---

## 第 4 轮 · 比赛材料：可点开的 H5 镜像

**时间** 2026-12-04 → 12-06　**结果** 静态镜像上线（无后端、无网络请求）

**我的要求（原文）**
「我打算把闲龙提交上去参赛，你觉得我现在还需要做什么工作完善闲龙」
「你不用找报名提交入口，那是一个二维码，你只需要确定接下来还需要做什么，你能做什么，我需要做什么，以及总共大概需要多久」

**为什么需要这一轮**
报名表要求填「可运行作品链接（https://）」。但微信要求小程序的 request 合法域名必须已完成 ICP 备案，而备案尚未完成；体验版又要求评委先被加为体验成员。**两天内让小程序在评委手机上打开，客观不可能。**

**我的决定**
不去改真实工程去凑一个假链接，而是把小程序**已有的界面与样式**（`app.wxss` 的配色、字号、圆角，`database/seed.ts` 的 5 条虚构种子）改写成一份纯前端单页镜像：不连后端、不发起任何请求，但**真的能点**——筛选、搜索、进详情、发布（含瑕疵说明的强制校验）、聊天、走完四步交易、读交易守则。

**我拒绝的两种做法**
- 把源码打公开仓库直接开 Pages（会违反「不隐瞒已有项目基础」，也把学长的代码暴露了）→ 改为只公开镜像与文档。
- 用录屏代替链接（录屏是"备用材料"，不是作品）→ 录屏照做，但链接必须有。

**我的判断**
镜像不能代替真作品，所以 README 里**先写清楚它是镜像**，再写真实作品是什么、为什么现在打不开。**把限制讲在前面，比被评委发现要强得多。**

---

## 附：我用的 AI 工具 / Tools used

| 工具 | 用途 |
| --- | --- |
| Hermes Agent（Nous Research） | 代码修改、构建与测试执行、文档撰写 |
| 底层模型 | 会话内可切换；本工程主要使用 DeepSeek 与 Claude 系列 **[具体型号与轮次待本人核对]** |
| 微信开发者工具 | 小程序编译与预览 |
| 其他（如有） | **[待补：Cursor / ChatGPT / 豆包等，如未使用请删除本行]** |

所有判断、取舍与验收由本人完成。表中工具只负责提出方案和执行命令，不代替决定。
