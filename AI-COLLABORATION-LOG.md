> **2026 AI Vibe Coding 大赛** / **2026 AI Vibe Coding Competition**
> 主办单位｜香港中文大学（深圳）人文社科学院跨文化交流学科部
> Presented by the Division of Intercultural Communication, School of Humanities and Social Science, The Chinese University of Hong Kong, Shenzhen

# AI 协作日志 / AI Collaboration Log

参赛者：GKU-0101 · 作品：闲龙 · 校园闲置与求购
Period: 2026-11-13 → 2026-12-06

**关于这份日志的写法 / How this log is written**

每条只写三样东西：我提出的要求、AI 给出的东西、**我为什么改成另一版**。判断都带具体的技术理由，因为评审要看的是人怎么决策，不是 AI 有多能干。
原话用「」标出，只标我确实能一字不差引用的那几句；其余写「提法复原」，并在文末给出可核对的溯源（commit、文件、文档），**不编造对话**。

Each round records three things: what I asked, what the AI produced, and **why I changed it**. Prompts are quoted verbatim in 「」 only where I can reproduce them exactly; the rest are marked "reconstructed" with a verifiable trail (commit, file, document) at the end. No dialogue is invented.

---

## 第 1 轮 · 让工程在一台没有 Docker 的 Windows 上跑起来

**时间** 2026-11-13 → 11-14　**结果** 客户端测试 29/29、集成测试 16/16 全绿，`/v1/health/ready` 返回 200

**我的要求（原话）**
「你还能否记得我说的项目 闲龙。接下来我需要先本地跑一遍，你帮我准备一下，然后教我怎么打开。项目所有文件已放到桌面」（2026-11-14）
中途环境被打断时我又说了一句：「怎么停了？」

环境约束：交接包是 macOS + Docker 的，我这台 Win11 家庭版装不了 Docker（`wsl --install` 返回 403），要在不动业务代码的前提下把 PostgreSQL / Mailpit / SeaweedFS 三个依赖用原生进程跑起来，端口必须与 `infra/compose.yaml` 完全一致，否则 `.env` 里的连接串全得改。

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
| 6 | 图片上传失败、后台图片加载不出来，控制台 `ERR_CONNECTION_REFUSED` | Windows「智能应用控制」把未签名的 `weed.exe` 拦了（"应用程序控制策略已阻止此文件"）→ S3 起不来 → API 启动自检存储失败自杀 → 3300 没人听 | 不去关那个**关掉就不可逆**的系统开关；改成在启动脚本里做降级：`weed.exe` 起不来就自动改用 Node 写的 `s3rver`，并把 `.env` 里 S3 凭据换成它接受的那一对键 |
| 7 | 换了 S3 实现后报 `InvalidAccessKeyId` | `s3rver` 的固定账号是 `S3RVER`，而 `.env` 里是旧的 `xianlong-local` | 改凭据；同时发现 `.env` 里的 `S3_ENDPOINT` 被写成了上一个 WiFi 的 `10.31.51.152`，当前实际是 `10.32.69.75`，改回 `127.0.0.1` |

**我的判断**
第 1、5 条都是「脚本用了 POSIX 假设」。我没有直接改共享脚本 —— 因为改完 macOS 那边可能坏，而我无法验证。**能只在本地规避的，就不动共享代码**，这是接手别人工程时的第一条纪律。

第 6 条我明确拒绝了最省事的做法：Windows「智能应用控制」只能关一次、关掉**不可逆**，为一个本地开发依赖去牺牲整台机器的安全策略不划算。多写二十行降级逻辑，比关一个系统开关便宜。

**产出** `docs/给学长-Windows接手说明.md`（其中「与原始 macOS 流程的差异」一节就是上表）

---

## 第 2 轮 · 从「禁止生产启动」到「生产能起来」

**时间** 2026-11-28　**提交** `f10ba9a`、`fc68909`　**结果** `APP_MODE=production` 下 7 项缺失即拒绝启动

**我的要求（提法复原）**
这一条不是一句话提出的，是在"能不能上线"这条线上连续几轮磨出来的，原始会话记录留在本机、此处不逐字引用（溯源见文末）。当时的提法：原代码显式禁止生产启动，这是上线最硬的缺口；要支持生产模式，但**不能是加个开关就放行**——必须启动前把类风险逐项拦掉：生产环境标记、功能档位、数据库不能是回环地址、对象存储必须 https、SMTP 不能是回环、微信必须走 code2session、管理员密码长度下限。另外后台接口地址现在是写死的，要改成构建期注入。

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

**我的要求（提法复原）**
同样是多轮磨出来的（溯源见文末）：小程序发布的内容和私聊要走微信内容安全 `msgSecCheck`；另外小程序里的接口地址现在有两处，上线换 HTTPS 域名时一定会漏改一处，收成一个常量。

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

## 溯源 / Provenance（可以核对的凭证）

日志里的技术事实都不是凭记忆写的，对应下面这些可以直接打开核对的东西。

| 轮次 | 可核对 |
| --- | --- |
| 1 | 本机会话记录中的两句原话（2026-11-14）；`docs/给学长-Windows接手说明.md` 的「与原始 macOS 流程的差异」与「本机实测结果」两节；启动脚本里的 s3rver 降级分支 |
| 2 | 私有仓库提交 `f10ba9a`（生产模式 7 项硬校验）、`fc68909`（部署包 + 后台接口地址构建期注入）；`apps/api/src/core.ts` 的 production 分支；`deploy/README-deploy.md`（含"尚未实测"的自我声明） |
| 3 | 私有仓库提交 `dc43d2a`（微信内容安全 `msgSecCheck`）、`0a5e57b`（接口地址收成唯一常量）；`apps/api/src/modules/content-security.ts` |
| 4 | **本仓库的全部提交与文件，公开可查** |

需要说明的一点：第 1–3 轮的代码在私有仓库里（团队项目，不对外公开），评委无法直接点开。如需核实，我可以提供对应提交的 diff 截图，或按主办方要求邀请查看。**第 4 轮的所有材料都在本仓库，可直接核对。**

Rounds 1–3 live in a private repository (the team project is not public), so reviewers cannot open them directly; I can supply diff screenshots on request. Everything for round 4 is in this public repository and can be verified directly.

---

## 附：我用的 AI 工具 / Tools used

| 工具 | 用途 |
| --- | --- |
| Hermes Agent（Nous Research） | 代码修改、构建与测试执行、文档撰写 |
| 底层模型 | 会话内可切换；本工程主要使用 DeepSeek 与 Claude 系列 **[具体型号与轮次待本人核对]** |
| 微信开发者工具 | 小程序编译与预览 |
| 其他（如有） | **[待补：Cursor / ChatGPT / 豆包等，如未使用请删除本行]** |

所有判断、取舍与验收由本人完成。表中工具只负责提出方案和执行命令，不代替决定。
