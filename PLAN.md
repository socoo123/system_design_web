# 系统设计蓝图 · 全站教学图解改造计划

> 唯一执行计划与进度。清空上下文后先读 `AGENTS.md` 与本文件 §0；以最新任务的批次表和远端提交为准，不从聊天记录猜进度。
> 旧排版、学习定位与阅读样式任务均已收口。下方旧记录及 §1–§7 原样保留，不作为新一轮的派工、验收或发布授权。
> 已完成的中文文案计划原样归档于 [PLAN.archive-2026-10-29.md](./PLAN.archive-2026-10-29.md)，此前技术计划见 2026-10-25、2026-10-22 两份归档；历史与归档均不改写。

## 0. 当前状态与续接位置

### 全站教学图解改造（2026-12-01）

**当前：图解-01–08 已推送；图解-09（Ch41–45）及全站 45 章入口对账已验收通过。** 08 的远端提交为 `66fe4c397fb4bc87195ac824578a2d60b58adad6`。以 GitHub `origin/main` 上的 `diagram-batch-09:` 提交为最终发布凭据；无后续批次，不直接部署。

#### 改什么，以什么为准

- **范围是章节教学图，不是给全站 UI 换肤。** 按用户执行首批时的最新授权，首页整体保持原样，包括请求路径、课程圆盘、样式和链接；只登记，不重绘、不纳入提交。覆盖 Ch01–45 全部教学图（逐步图的每一帧、独立总览图及实际引用的图资产），以及旧版章节中确实展示的技术图。桌面应用复用 `legacy`，不另造第三份图。图标、装饰、截图、预览稿和历史评审不纳入。每批按当前源文件列实物，不把历史帧数当完成数。
- **先选图型。** 要回答“谁在什么时候向谁发消息、什么时候返回”，用 D2 `sequence_diagram`；要回答“哪些组件相连、哪条是主路径、哪个依赖可选”，用 D2 架构图。样板第 1、2 帧看时序，第 3、4 帧看拓扑。状态图、数据模型、定量曲线等保留适合其含义的表达，不为统一外观硬套时序或编造节点。
- **配色按角色，不按帧换色。** 应用服务用深陶橙 `#A44722`，权威数据库用钢蓝 `#3D6083`，均配白字。调用方、转发器、消费者用浅沙色；缓存、队列、租约等辅助节点用淡灰紫。普通组件不留纯白空框，容器和画布可透明。浅底用低透明度叠色，深底自然变深；直接参照 `diagrams/ch01/d1s1.d2` 至 `d1s4.d2` 的 class、描边、渐变和活动条，不从截图取近似色。
- **箭头说明关系，颜色不是唯一线索。** 请求用实线，返回用铜橙虚线；异步和可选依赖各自标明含义；错误和降级保留与正常路径不同的线型与文字。图例随图同步。跨帧保持角色、相对位置和阅读方向稳定；架构连线优先横平竖直，不穿框、不让标签遮箭头。不为填满空间添组件。
- **保留教学和交互。** 只改图源、展示资产、必要的嵌入及与图直接相关的中英图注、图例、可访问描述。保留已有步骤、帧 ID、双语、主题切换、播放/暂停、章节链接和学习进度；不借重绘改技术结论、数字、代码或普通正文。正式静态页沿用 D2 v0.7.1 / ELK → 双主题本地 SVG，不新增浏览器编译或外链。专用图和旧版用现有合适的渲染入口。

#### 批次与关键词

每组 **5 个子代理、5 章、一人一章**；主代理不占名额。各作者和只读复核者固定 `gpt-6.2-astra`、extra high（`xhigh`；完整模型标识 `openai-codex/gpt-6.2-astra:xhigh`）。派工时显式指定并核对实际配置；不可用就记录阻塞，不换模型、不降档。复核沿用同组五人轮换，不再开一组。

| 批次 | 五人分别负责的连续章节 | 主代理额外职责 | 验收状态 |
|---|---|---|---|
| 01 | Ch01–05 | 已登记全站入口；首页保留原样；Ch01 定稿四帧随其余章节图一起交付 | 验收通过 |
| 02 | Ch06–10 | 本批跨页一致性 | 验收通过 |
| 03 | Ch11–15 | 本批跨页一致性 | 验收通过 |
| 04 | Ch16–20 | 本批跨页一致性 | 验收通过 |
| 05 | Ch21–25 | 本批跨页一致性 | 验收通过 |
| 06 | Ch26–30 | 本批跨页一致性 | 验收通过 |
| 07 | Ch31–35 | 本批跨页一致性 | 验收通过 |
| 08 | Ch36–40 | 本批跨页一致性 | 验收通过 |
| 09 | Ch41–45 | 按入口清单对账首页、45 章、独立图及旧版复用；无漏项才收口 | 验收通过 |

**触发规则：** 用户清空上下文后只需输入 `执行图解-NN`（两位批号）。这句话授权执行**该批**、验收并把该批成果提交和推送至 GitHub `origin/main`，不授权直接部署、强推、顺手提交其他改动或自动开始下一批。只讨论计划不触发。首个关键词是 **`执行图解-01`**。

**04–09 连续授权（2026-12-02）：** 用户已明确授权连续执行六批。仅在前一批独立复核、实页验收通过，选择性提交且确认该提交已在 `origin/main` 后，才自动开下一批；无需再次输入关键词。验收失败在本批返修，遇权限、远端冲突或需用户决策的阻塞则停。09 按入口清单核对全站后结束。不部署、不强推、不提交无关改动。

#### 一批怎样从派工走到 GitHub

1. **开批。** 主代理读取本节、批次行和交接栏，核对前批已推送、本批工作区与远端基线。登记每章图组/帧 ID、独立图、旧版图及其出处，逐项标记「重绘 / 已符合，保留」。定稿四帧也列入清单但不重画。区分原有未提交改动；首批需把尚未上游的定稿图源、元数据、双主题产物和对应页面接入一并纳入交付，不能只推新增引用。
2. **派工。** 主代理一次分配五个不重叠的章节包：各自的 `chapters/chNN.html`、`diagrams/chNN/`、`assets/diagrams/chNN/` 及 `legacy/src/content/chapters/chNN.json` 的对应图段。源图由作者改；双主题资产由主代理集中生成。共享渲染/样式、工具及本计划仅主代理改，确需公共改动先明确影响面。子代理不提交、不推送，不运行全站 build、lint、tests 或格式化器。交接按**图 ID、图型、改动或保留理由、文件、待复核项**报，不只报“章节完成”。
3. **验收。** 主代理按本批实际变更的 `.d2` 路径运行 `node tools/diagrams/build.mjs <源文件…>` 及其 `--check`，只对当批章节运行 `node tools/audit-chapter.mjs <章号…>`。在真实浏览器切帧、切浅/深色；逐图看双主题渲染（可用逐帧联系表），再对最长标签、最密连线与窄屏实页检查遮挡、裁切和整页横溢；改到的旧版图也要打开其真实入口。只看 D2 编译成功不算验收。五人按章序循环只读复核下一人的成图与技术语义，第五人看第一人；有问题交原作者返修，仅复验受影响图。
4. **汇总与提交。** 五章均有清单、独立 PASS、实页证据且无未解决项后，主代理更新批次行为「验收通过」，在本节记录本批范围、图数与检查结果，再按批做一次选择性提交，主题前缀固定为 `diagram-batch-NN:`。用 `commit.draft()` 选本批修改；生成的 SVG、跨会话样板及计划按已验收文件/变更块显式纳入，混有用户编辑时不整文件选。禁止 `git add .`。确认目标是项目 GitHub 仓库，推送仅限本批及已核对的前置历史；远端分叉或夹带无关提交时停在本批，不覆盖远端。
5. **远端确认后才发下一词。** 核实该批 SHA 已在 `origin/main` 历史中。主代理回复五章结果、验证结果、GitHub 提交链接及**一个可复制的下一批关键词**，然后停止。第 09 批只发全站汇总与最后的提交链接，不生成第 10 批。GitHub 自身可能触发 Pages，不把“已推送”说成“已部署”。

**恢复与防重复：** 主代理在下方交接栏记录当前批、五章各自状态、活动派工标识、最近证据和下一步；只在阶段转换时更新，不靠聊天传递状态。批次行「验收通过」随成果提交，**发布凭据是远端能查到同批提交，不要求把提交自己的 SHA 写进自己**。再次输入同一词：进行中则先接回原任务，未证明结束不重复派；已验收未提交则从提交继续；已提交未推送只续推；已推送只回报结果和下一词。越批则返回当前应输入的词。遇阻保留当前词，不跳号。

**入口清单（首批开工基线）：** `index.html` 中请求路径是首页唯一教学图，课程圆盘不计。`chapters/ch01.html`–`ch45.html` 共 276 个播放器、1,411 帧；逐页解析未见播放器以外的 SVG 或独立图片，外引图仅 Ch01 定稿 4 帧的 8 个 SVG。组内总览按所在帧计一次。旧版 45 个章节均为 `interleaved`，实际读取 `sections[].body/bodyEn` 内 D2：329 个中文版、329 个英文版；双语页不再渲染右栏英文图。`tutorialMd` 是未走到的备用入口，不另计；Tauri 的开发与打包复用 `legacy`。预览、工具示例与历史资料不作为读者入口。

**01 交付清单：** 正式页 25 组、119 帧：69 帧 D2（138 个主题 SVG，含 Ch01 定稿四帧），其余 50 帧为按主题显示的原生定量图、时间轴或索引图。旧版 31 图均检查中／英文实际入口；组内总览不重复计数。

| 章 | 正式图组／帧 ID 与取舍 | 旧版图（各有中英） | 作者 → 独立复核 |
|---|---|---|---|
| 01 | `d1s1–4` 保留定稿；`d2s1–4` 信任边界与接口契约；`d3s1–4` 容量／回源预算；`d4s1–4` GET 路径；`d5s1–4` 缓存故障、配额与拒绝 | 8：理解目标、阅读路线、方法总览、步骤1–3、卡点、交流路线 | AtlasOne → AtlasFive：PASS |
| 02 | `a1–5` 拆层及会话；`b1–5` 读路径与滞后；`c1–4` 共享状态与 outbox；`d1–4` 分片；`e1–5` 以 D4 正常态为 E1 基准再推演故障 | 6：八阶段、拆层、缓存、会话、多机房、写后读 | AtlasTwo → AtlasOne：PASS |
| 03 | `d1s1–5` 速率与台数；`d2s1–5` 网络及 CDN；`d3s1–5` 留存／副本；`d4s1–6` 延迟瀑布与磁盘；`d5s1–5` 错误与回源预算 | 5：推导路线、时间单位、年度预算、读写策略、HDD／NVMe | AtlasThree → AtlasTwo：PASS |
| 04 | `d1s1–5` 准入往返和总览；`d2s1–5` 令牌余额；`d3s1–5` 原子扣减与并发；`d4s1–5` 滚动时间窗；`d5s1–5` 配额故障策略 | 6：设计次序、部署、拓扑、算法、Lua、响应分支 | AtlasFour → AtlasThree：PASS |
| 05 | `d1s1–5` 取模归属；`d2s1–5` 本地索引查找；`d3s1–5` 迁移比例；`d4s1–5` 虚拟节点份额；`d5s1–5` 隔离、接管、发布时序 | 6：选型、迁移估算、查找、区间迁移、虚拟节点、Maglev | AtlasFive → AtlasFour：PASS |

**验收证据：** 五位作者与轮换复核者均为 `openai-codex/gpt-6.2-astra:xhigh`。D2 v0.7.1 / ELK 的 138 个章节 SVG 均经 `build.mjs --check` 字节比对；切换 ELK 所影响的工具示例两份产物另核，不计入读者图数。五章均通过 `audit-chapter.mjs`。Chrome 实页逐帧点击、切明暗主题，检查双语图注、播放／暂停；桌面与 375px 窄屏检查最密连线、长标题和图内横滚，无整页横溢。旧版 31 图逐一实际渲染中英两版、两主题；375px 另测五章重点图，Ch05 查找图最小字号由 5.92px 提高到 16px，可在框内滚到末列。最终复验覆盖原作者修复的线向、超时归属、角色色、出框标签与刻度。未改首页。

**交接栏：** 01 已验收、五章无活动写锁或待复核项；本地实页证据 `/tmp/diagram01-P040t2/ch01/`–`ch05/`。发布凭据以 `origin/main` 中的 `diagram-batch-01:` 为准；远端确认后下一词为 `执行图解-02`。不自动启动下一批，不直接部署。

**02 交付清单：** 开批时本地与项目 GitHub `origin/main` 同在图解-01 的 `2222e09`。表中列正式页原帧 ID、旧版可见图段（section ID 均以 `sec-` 开头）、图型数量及轮换复核者。播放器内总览不重复计算，无额外独立图或外引图。

| 章／作者 | 正式播放器帧（按原顺序） | 旧版 `sections[].body/bodyEn` 图段（每项中英各一份） | 图型及独立复核 |
|---|---|---|---|
| Ch06 / AtlasSix | `d1s1–5`、`d2s1–5`、`d3s1–5`、`d4s1–4`、`d5s1–6`、`d6s1–5` | answer、arch、quorum ×2、lsm、2026 | 25 帧 D2，5 帧原生；AtlasTen：PASS |
| Ch07 / AtlasSeven | `d1s1–5`、`d2s1–5`、`d3s1–5`、`d4s1–5`、`d5s1–6` | answer、arch、why、bits、clock | 12 帧 D2，14 帧原生；AtlasSix：PASS |
| Ch08 / AtlasEight | `d1s1–5`、`d2s1–5`、`d3s1–5`、`d4s1–6`、`d5s1–5` | answer、arch、setnx ×2、fence、watchdog | 24 帧 D2，2 帧原生；AtlasSeven：PASS |
| Ch09 / AtlasNine | `d1s1–5`、`d2s1–5`、`d3s1–5`、`d4s1–5`、`d5s1–5`、`d6s1–5`、`d7s1–4` | answer、arch ×3、redirect、code ×2、hot | 24 帧 D2，10 帧原生；AtlasEight：PASS |
| Ch10 / AtlasTen | `d1s1–5`、`d2s1–6`、`d3s1–5`、`d4s1–5`、`d5s1–5`、`d6s1–5` | answer、arch ×2、reliable、channel ×2、anti | 24 帧 D2，7 帧原生；AtlasNine：PASS |

**验收证据：** 五章 29 组 147 帧：109 帧 D2（218 个主题 SVG），38 帧原生专图。旧版共 32 图，每图中英各一版。五名作者及轮审者使用 `openai-codex/gpt-6.2-astra:xhigh`。D2 v0.7.1 / ELK 的 `--check` 逐字节比对通过，五章 `audit-chapter.mjs` 均通过。Chrome 实页逐帧切换明暗、查看双语图注（294 个帧／主题组合），逐章操作播放／暂停；旧版两语两主题共 128 个组合，含展开 Ch06 历史小节后的末图。375px 手机检查长标签、密集帧及图内横滚两端，无整页横溢。正文、示例代码、进度入口和旧版 `tutorialMd` 未改，未改首页或共享样式。

**返修与交接：** Ch06 消除副本活动条与并发消息文字重叠，区分达到 W=2 与迟到 ACK；Ch07 半开授权窗公式不再与说明叠字；Ch08 在同一视野标明同进程 Watchdog 与外部 Redis，区分尝试加锁和收到确认；Ch09 分清本地 base62 编码、条件写与持久化返回；Ch10 区分本地 202、供应商接受与队列 ACK，并将退订限定于同一邮件通道与列表。对应正式帧、旧版中英图及手机证据均由非作者复看通过。五章无待办、无活动写锁；本地实页证据 `/tmp/diagram02-LOXPS6/ch06/`–`ch10/`。发布凭据以 `origin/main` 中的 `diagram-batch-02:` 为准；不自动执行下一批，不直接部署。

**03 交付清单：** 本地和项目 GitHub `origin/main` 的开批基线均为 `e67eef9`。正式页 30 组、152 帧，均在原播放器内，无额外独立图；旧版 36 图均有中英文，按 `sections[].body/bodyEn` 核对。五名作者及同组轮换复核者均为 `openai-codex/gpt-6.2-astra:xhigh`。

| 章／作者 | 原帧编号 | 旧版图段（省略 `sec-`） | 图型／独立复核 |
|---|---|---|---|
| Ch11 / AtlasEleven | `d1s1–6`、`d2s1–6`、`d3–6` 各 `s1–5` | answer、arch ×2、pushpull、celeb、cursor ×2 | 29 D2＋3 原生；AtlasFifteen：PASS |
| Ch12 / AtlasTwelve | `d1–6` 各 `s1–5` | answer、arch、protocol、msg ×2、group ×2 | 25 D2＋5 原生；AtlasEleven：PASS |
| Ch13 / AtlasThirteen | `d1–6` 各 `s1–5` | answer、arch ×2、index、rank ×2、ac | 22 D2＋8 原生；AtlasTwelve：PASS |
| Ch14 / AtlasFourteen | `d1–6` 各 `s1–5` | answer、clarify、arch、transcode、play ×2、cdn | 23 D2＋7 原生；AtlasThirteen：PASS |
| Ch15 / AtlasFifteen | `d1–6` 各 `s1–5` | answer、clarify、arch ×2、chunk、resume、version ×2 | 25 D2＋5 原生；AtlasFourteen：PASS |

**验收证据：** 124 帧 D2 由 v0.7.1 / ELK 生成 248 个本地双主题 SVG，全部通过 `build.mjs --check` 的字节比对；28 帧原生专图保留定量曲线、时间轴、清单与索引的表达。五章 `audit-chapter.mjs` 均通过。Chrome 正式页逐帧切换明暗，核对中英图注与播放／暂停；旧版 36 图逐幅打开中英两版、两种主题。375px 实页检查密集图、长标签和图内横滚两端，无整页横溢。Ch13 旧版图外变化限于配图说明和图例；首页、普通正文、示例代码及备用 `tutorialMd` 未改。

**返修与交接：** Ch11 拆清发帖确认与后续扇出，修正推／拉成本对照列；Ch12 的在线租约与回执水位不再叠图或压框；Ch13 修正联想防抖箭头和排名标题；Ch14 区分同源并行转码、可选 AV1 和 CDN 出口费用；Ch15 明确对象存储直传与目录删除／独立回收边界。终稿均由非作者复看通过。无活动写锁、无未决项；实页证据在 `/tmp/diagram03-unxpa4/ch11/` 至 `ch15/`。发布凭据以远端同批提交为准，本批不直接部署，不自动启动下一批。

**04 开批交接：** 本地 HEAD 与 GitHub `refs/heads/main` 同为 `68ec891`。已清点 Ch16–20：各 6 组，依章序分别 30、30、25、29、30 帧（合计 144）；未见播放器外独立 SVG 或外引图。旧版实际入口分别 7、7、7、7、8 图（共 36 图，每图中英各一份）。

**04 交付清单：** 五名作者与同组轮审使用已固定为 `openai-codex/gpt-6.2-astra:xhigh` 的 `@chapter_worker`。正式 30 组 144 帧中 107 帧为 D2（214 个双主题 SVG），37 帧为原生专图。

| 章／作者 | 正式帧（原 ID）与 D2／原生数 | 旧版实际图段（各有中英，省略 `sec-`） | 独立复核 |
|---|---|---|---|
| Ch16 / AtlasSixteen | `d1–6` 各 `s1–5`；19／11 | answer、arch、nested、counter ×2、cursor ×2 | AtlasTwenty：PASS |
| Ch17 / AtlasSeventeen | `d1–6` 各 `s1–5`；23／7 | answer、arch、bff、auth ×2、route ×2 | AtlasSixteen：PASS |
| Ch18 / AtlasEighteen | `d1–6` 分别 4、4、5、4、4、4 帧；17／8 | answer、arch ×2、fsm、hold、callback ×2 | AtlasSeventeen：PASS |
| Ch19 / AtlasNineteen | `d1–6` 分别 5、4、5、5、5、5 帧；21／8 | answer、arch ×2、geokey、radius ×2、hotspot | AtlasEighteen：PASS |
| Ch20 / AtlasTwenty | `d1–6` 各 `s1–5`；27／3 | answer、arch ×2、partition、group、isr ×3 | AtlasNineteen：PASS |

**04 验收与交接：** 本批 D2 v0.7.1 / ELK 构建、双主题逐字节 `--check`、章节审计均通过；Chrome 操作正式页切帧、切主题与播放／暂停，看完 288 个帧／主题组合；旧版 36 图共 144 个语言／主题组合；375px 检查长标签、密集图和图内横滚两端，无整页横溢。已复验评论审核的异步投递与条件写、网关 429／504 的不同来源、付款和关单对同一行的竞争、地理召回与降级箭头，以及消息队列在 ISR 条件满足后才确认。五章独立 PASS，无未解决项或活动写锁。证据 `/tmp/diagram04-09-yQrDTZ/ch16/` 至 `ch20/`。发布以远端同批提交为凭，不直接部署。

**05 开批：** 已核对远端前批与工作区基线。Ch21–25 各 6 组，依次为 29、30、31、30、31 帧（151 帧）；旧版每章 7 图、各中英两份。五个既有路由 `@chapter_worker` 任务 `Atlas05One` 至 `Atlas05Five` 依章序独占本章，交接后轮换只读复核下一章。

**05 交付清单：** 五名作者与同组轮审均为 `openai-codex/gpt-6.2-astra:xhigh`。正式页 30 组 151 帧（86 帧 D2、172 个双主题 SVG、65 帧原生专图），无播放器外独立图；旧版 35 图各有中英两版。下表帧数依 `d1`–`d6` 原序。

| 章／作者 | 各组帧数；D2／原生 | 旧版真实图段（省略 `sec-`） | 独立复核 |
|---|---|---|---|
| Ch21 / Atlas05One | 5、5、4、5、5、5；18／11 | answer、arch、models ×2、redis ×2、idem | Atlas05Five：PASS |
| Ch22 / Atlas05Two | 每组 5；18／12 | answer、arch ×2、meta、durability ×2、shard | Atlas05One：PASS |
| Ch23 / Atlas05Three | 5、5、5、5、5、6；14／17 | answer、arch、zset ×2、shard、hot ×2 | Atlas05Two：PASS |
| Ch24 / Atlas05Four | 每组 5；17／13 | answer、arch ×2、idem ×2、ledger、recon | Atlas05Three：PASS |
| Ch25 / Atlas05Five | 5、5、5、5、5、6；19／12 | answer、arch、shard ×2、misfire、delay ×2 | Atlas05Four：PASS |

**05 验收与交接：** V0.7.1 / ELK 逐图生成与 `--check` 字节比对、五章章节审计均通过。Chrome 正式页切帧、双主题、双语与播放／暂停，旧版逐图中英双主题；375px 检查密集帧、长标与横滚两端。返修确认了 Ch21 的三个行锁共用提交点、2,000/s 是到 API 的放行量；Ch22/23 的时间线不再穿过已提交事件；Ch23 两幅旧版图在真实渲染器可见。Ch24/25 的超时发起方、去重结果与接收端 ACK 均已独立核对。图外差异限于 Ch22 条带图导读、Ch25 展示图图例。五章无未决返修，证据 `/tmp/diagram04-09-yQrDTZ/ch21/` 至 `ch25/`。额外环境观察（不作本批 PASS 依据）：复核者在无头 WebKit 的旧版 Ch01 基线与 Ch21 均遇 `d2.compile` 未定义；约定的 Chrome 实页通过，未改共用渲染器。

**06 开批：** 本地与远端基线 `8ad677c`，当批章页、图源、资产和旧版图段无已有工作区改动。正式每章 6 组，按章序 31、31、31、31、32 帧（156 帧），未见播放器外独立图或外引图；旧版分别 7、8、7、7、7 图，每图中英两版。`Atlas06One` 至 `Atlas06Five` 按 Ch26–30 依次独占一章。

**06 交付清单：** 30 组 156 帧：90 帧 D2／180 个本地主题 SVG，66 帧原生。五名 `openai-codex/gpt-6.2-astra:xhigh` 作者按章轮换复核，旧版 36 幅图各有中英两版。

| 章／作者 | `d1–6` 各组帧数；D2／原生 | 旧版真实图段（省略 `sec-`） | 独立复核 |
|---|---|---|---|
| Ch26 / Atlas06One | 5、5、6、5、5、5；20／11 | answer、arch、split、stock ×2、refund ×2 | Atlas06Five：PASS |
| Ch27 / Atlas06Two | 5、5、6、5、5、5；16／15 | answer、arch、match ×3、capacity、location ×2 | Atlas06One：PASS |
| Ch28 / Atlas06Three | 5、6、5、5、5、5；16／15 | answer、arch、watch、version、gray ×3 | Atlas06Two：PASS |
| Ch29 / Atlas06Four | 6、5、5、5、5、5；15／16 | clarify、arch ×2、kv、batch、pd ×2 | Atlas06Three：PASS |
| Ch30 / Atlas06Five | 5、6、5、5、5、6；23／9 | clarify、arch ×3、chunk、hybrid、cite | Atlas06Four：PASS |

**06 验收与交接：** D2 v0.7.1 / ELK 双主题生成及 `--check`、五章审计与原帧范围核对通过。Chrome 操作切帧、双语、切换明暗、播放／暂停；旧版每图中英双主题；375px 复核图内横滚两端，无整页横溢。定向复验了 Ch26 退款确认与红包状态独立提交、Ch27 候选索引和两条容量曲线、Ch28 不续期的 10 秒心跳、Ch29 权重读取与页映射、Ch30 的 4,032 正文 + 64 元数据预算。五章无未决项或写锁。证据 `/tmp/diagram04-09-yQrDTZ/ch26/` 至 `ch30/`。

**07 开批：** 已核对前批远端 `feae372` 及干净的当批文件。Ch31–35 各 6、6、6、7、6 组，共 167 帧（33、32、32、37、33），播放器外未见独立图或外引图；旧版各 7 图，均有中英文。`Atlas07One` 至 `Atlas07Five` 按章序独占一章，交接后同组轮换复审。

**07 交付清单：** 五名 `openai-codex/gpt-6.2-astra:xhigh` 作者及非作者轮审覆盖正式 31 组 167 帧，96 帧使用 D2（192 个主题 SVG），71 帧为原生专图。35 幅旧版图各有中英两版。

| 章／作者 | 各组原帧数；D2／原生 | 旧版真实图段（省略 `sec-`） | 独立复核 |
|---|---|---|---|
| Ch31 / Atlas07One | 5、5、6、6、6、5；16／17 | pitch、arch、index、filter ×2、scale ×2 | Atlas07Five：PASS |
| Ch32 / Atlas07Two | 5、5、6、5、5、6；22／10 | pitch、arch ×2、route ×2、cache ×2 | Atlas07One：PASS |
| Ch33 / Atlas07Three | 5、5、5、6、6、5；19／13 | pitch、arch、gw、mcp、retry ×3 | Atlas07Two：PASS |
| Ch34 / Atlas07Four | 5、5、5、6、5、6、5；24／13 | pitch、arch ×2、loop、handoff、hitl ×2 | Atlas07Three：PASS |
| Ch35 / Atlas07Five | 5、5、6、6、5、6；15／18 | pitch、arch ×2、sched、rollout ×3 | Atlas07Four：PASS |

**07 验收与交接：** D2 v0.7.1 / ELK 双主题生成及 `--check`、五章结构及原帧范围核对通过。Chrome 实页正式全部帧双主题、双语及播放／暂停，旧版逐图中英双主题，375px 实测密集图和长标签横滚两端。返修确认了 Ch32 网关缓存与账本支路，Ch33 注册表、执行库和业务库各自职责及窄屏到期拒绝终点，Ch35 圆柱内文字和五张容量图的末列表头。Ch31 的同片重试和 Ch34 的补偿顺序、确认边界均获非作者签核。五章无未决项或写锁，证据 `/tmp/diagram04-09-yQrDTZ/ch31/` 至 `ch35/`。

**08 开批：** 已核验远端前批 `bfc5a73`，当批路径无已有改动。五章各 7 组，共 185 帧（36、38、38、37、36），播放器外未见独立图或外引图；旧版分别 9、9、8、10、8 图，每图中英两版。`Atlas08One` 至 `Atlas08Five` 按 Ch36–40 依次独占一章，交接后同组轮换只读复审。

**08 交付清单：** 正式页 35 组 185 帧中 123 帧采用 D2（246 个主题 SVG），62 帧为原生专图；旧版 44 图各有中英两版。五名 `openai-codex/gpt-6.2-astra:xhigh` 作者轮换进行非作者复核。

| 章／作者 | 各组原帧数；D2／原生 | 旧版真实图段（省略 `sec-`） | 独立复核 |
|---|---|---|---|
| Ch36 / Atlas08One | 5、5、5、5、5、5、6；25／11 | pitch、cap ×2、pacelc、slo ×2、compare ×2、papers | Atlas08Five：PASS |
| Ch37 / Atlas08Two | 5、6、5、5、6、6、5；28／10 | pitch、access ×3、engine ×2、compare、papers、used | Atlas08One：PASS |
| Ch38 / Atlas08Three | 5、6、6、5、5、5、6；25／13 | pitch、aside ×3、stampede、cdn、choose、papers | Atlas08Two：PASS |
| Ch39 / Atlas08Four | 5、5、6、5、6、5、5；23／14 | pitch、l4l7 ×3、session ×2、maglev ×2、choose、papers | Atlas08Three：PASS |
| Ch40 / Atlas08Five | 5、5、5、6、5、5、5；22／14 | pitch、rest-grpc ×2、ws-sse ×2、quic、papers ×2 | Atlas08Four：PASS |

**08 验收与交接：** D2 v0.7.1 / ELK 的生成与 `--check` 字节比对、五章审计与原帧范围核对通过。Chrome 验收正式页全部帧双主题、双语和播放／暂停，旧版逐图中英双主题；375px 验收密集图和长标签的图内横滚。Ch36 已区分副本 B 的持久确认与 A 的多数判定、窗口消耗速率与阈值；Ch37 修正丢回包、提交与刷盘方向；Ch38 控制面接收 purge 不代表所有 POP 已生效。Ch39 正常与 RESET 的 DSR 回程、Ch40 的两类超时及按游标续订均独审通过。Ch37/39/40 的图外差异只涉及配图读法。五章无未决项，证据 `/tmp/diagram04-09-yQrDTZ/ch36/` 至 `ch40/`。

**09 开批：** 远端及前批基线 `66fe4c3`；当批章页、图源、资产与旧版图段无已有改动。Ch41–45 分别 8、7、7、7、7 组，共 190 帧（40、40、37、36、37），无播放器外独立图或外引图；旧版 10、10、8、8、8 图，均有中英文。`Atlas09One` 至 `Atlas09Five` 按章序独占一章。全站最终对账包含保留原样的首页和复用旧版的桌面配置。

**09 交付清单：** 正式页 36 组 190 帧（126 帧 D2、252 个本地主题 SVG、64 帧原生专图）；旧版 44 图各有中英文。五人按原章序轮换独立复核，均为 `openai-codex/gpt-6.2-astra:xhigh`。

| 章／作者 | 各组原帧数；D2／原生 | 旧版真实图段（省略 `sec-`） | 独立复核 |
|---|---|---|---|
| Ch41 / Atlas09One | 8 组各 5；26／14 | pitch、repl ×2、shard、tx ×4、choose、papers | Atlas09Five：PASS |
| Ch42 / Atlas09Two | 6、6、5、6、6、5、6；24／16 | pitch、delivery ×2、backlog ×3、resilience ×3、papers | Atlas09One：PASS |
| Ch43 / Atlas09Three | 5、5、5、6、5、6、5；22／15 | pitch、tier、column ×2、partition、pick ×2、papers | Atlas09Two：PASS |
| Ch44 / Atlas09Four | 5、5、5、6、5、5、5；28／8 | pitch、split ×2、sync ×2、gov ×2、papers | Atlas09Three：PASS |
| Ch45 / Atlas09Five | 5、6、5、6、5、5、5；26／11 | pitch、context ×2、agg ×2、events ×2、papers | Atlas09Four：PASS |

**09 验收：** D2 v0.7.1 / ELK 生成与 `--check`、五章结构与原帧范围核对通过。Chrome 正式页逐帧明暗、双语、播放／暂停；旧版中英双主题和 375px 重点图横滚两端均已实页复核。返修确认 Ch42 的 Running 与业务 Ready、Ch43 恢复任务的持久受理与 SQL 投影字段、Ch44 订单／搜索双行拓扑和本地超时重试、Ch45 两个上下文各写自己的库。五份独立 PASS，无待返修项或写锁。

**全站最终对账：** 与开工前版本 `ac917a5` 比对，首页字节不变，45 个章节链接与旧版课程目录均逐章匹配；首页请求路径保留，课程圆盘不计教学图。正式页 276 个播放器、1,411 帧，逐章分组、原帧标识及顺序一致，播放器外独立教学图为 0。930 份章节 D2、930 份同名描述及 1,860 个主题 SVG 与实际引用一一匹配，无缺件、孤立产物或描述；其余 481 帧由原生专图承载。旧版 `sections[].body/bodyEn` 分节计数逐章与基线一致，中英文各 329 图，每个展示图块均有 `# alt:` 描述；Tauri 开发与打包复用 `legacy`，没有第三套图。证据目录 `/tmp/diagram04-09-yQrDTZ/ch41/`–`ch45/`，逐章对账结果 `reconciliation.log`。图解任务按约定的 Chrome 验收范围收口；05 记录的旧版无头 WebKit 基线问题不计为通过。

### 历史记录（以下日期、角色和发布授权均不属于上述图解批次）

2026-11-20 发布授权：将已验收的正式首页与 Ch01–Ch45 阅读样式提交至 GitHub `main`；本地预览稿、设计参考图和编辑器配置不在本次发布范围。

2026-11-20（首页）：在现有请求路径图和课程圆盘基础上调整两排独立栏宽。桌面上排图宽文窄，下排以圆盘决定两侧高度，只有章节目录内部滚动；手机单列随页面滚动。选卷键保持原样，章节改为纯文字行，悬停或键盘聚焦会指向对应章节刻度，不改变选卷或进度。Chrome 实页验证 1440px 下两侧等高、长卷局部滚动、悬停及键盘指针、跨卷搜索与清除；375px 深色双语可从搜索结果打开 Ch29，无整页横溢。仅本地首页，未提交或发布。
同日按截图修正首屏：桌面左侧标语与「请求路径」标签共用顶部留白，1568px Chrome 实测文本顶边一致。课程圆盘的外圈刻度可悬停预览、点击固定章号与章名；目录行悬停或键盘聚焦使用同一指针，原生章节链接不变。已验证 Ch45 跨卷固定、Ch36 临时预览及移出恢复、切英文和键盘打开 Ch36。未发布。
Ch01 正文按反馈收窄：仅调整桌面双栏阅读宽度，保留字号、图文对齐和手机排版。1568px Chrome 实测正文由 1007px 减至 906px；375px 手机视口无横向溢出。仅本地预览，未发布。
Ch01 最新预览：桌面正文在上一版基础上加宽约 5%，1568px Chrome 实测由 906px 调至 953px，图文仍同宽。仅表内字号调小：数据单元格 14px、表头 13.44px，正文保持 17px。未发布。
按新增授权，Ch02–Ch45 分两波、每波四个新子代理接入 Ch01 定稿阅读样式，全 45 章共用 `field-guide.css?v=20261120-3`。44 个新增接入页逐文件校验：除样式链接外字节未变。Chrome 实页抽查：1568px 的 Ch02 图文同宽 953px，正文 17px、表格 14px；375px 的 Ch45 深色双语无整页横向溢出。未提交、推送或部署。


### 当前任务：系统学习与技术交流定位调整（2026-11-15）

- **授权**：用户明确要求整站内外一起调整，不做样板，允许并行。以「系统学习设计方法，理解架构取舍，清晰交流技术方案」为定位，学习、技术交流与方案评审是常用场景，不以招聘面试、评分或限时答题为默认场景；不是重开已完成的45章代码排版或旧中文润色批次。
- **模型**：用户再次确认长期坚持 **GPT-6.1-Sol（`gpt-6.1-sol`）＋Max（`max`）**；本次显式选择 `openai-codex/gpt-6.1-sol:max`，不得替换或降档。以工具实际解析的模型和档位为准，不以自述充当验证；不可用或明确不符时报告，不静默切换。
- **品牌与简介**：保留「系统设计蓝图 · System Blueprint」。简介为「从设计方法与容量估算，到分布式系统、大模型与 Agent 基础设施。沿着请求理解系统，通过案例分析取舍，在学习、技术交流与方案评审中讲清设计依据。」英文自然对应；静态站、旧版首页及桌面窗口展示一致。
- **统一名称**：M1「设计思路与方法 / Design thinking and methods」；Ch01「系统设计入门与四步分析法 / Introduction to system design and the four-step method」；Ch03「容量与性能估算 / Capacity and performance estimation」；M3「经典系统案例 / Classic system case studies」；展示分类「设计案例 / Design case」。初始继续学习提示与章节引用同步。
- **文案原则**：按语境重写需求澄清、假设、取舍与方案讲解，不机械替换人物称谓。面试追问、复盘、收尾、口述分别改为延伸讨论、设计回顾、方案总结、方案讲解；保留有用的白板推演、口头讲解、学习时长与技术问答、闪卡。
- **范围与保护**：调整45章静态HTML、对应旧版JSON与7个共享文件中的当前中英文定位及展示文案，另有下述单文件表格显示授权；保持技术含义、技术数字与公式、可执行代码、链接/引用书名与URL、章节ID/JSON结构、SVG、动画及进度存储。除下述明确例外外，D2、样式和JS行为保持不变。只精确编辑，不整页格式化HTML、不整文件重序列化JSON，不改导出符号或标识符；历史条目、`PLAN.archive-*`、`docs/reviews/*`及技术验证代码原样保留。
- **所有权与交接**：父代理编排调查、接收独立结论并汇总验收；四组章节作者各独占所分范围的HTML与旧JSON。`LearningEntrypoints`独占 `index.html`、`PLAN.md`、`AGENTS.md`、`legacy/index.html`、`legacy/src/content/index.json`、`legacy/src/i18n/ui.ts`、`src-tauri/tauri.conf.json`，是本轮PLAN与AGENTS唯一写入者，并按追加授权修改 `legacy/src/components/MarkdownView.tsx`、执行统一窄验证。全部作者与复核均已交接，所有活动写锁、复核任务与共享记录维护锁已释放。
- **独立验收**：四组共45章静态HTML与45份旧JSON全部完成独立只读复核，返修均对应最终版本精确确认；7个共享文件独立PASS，追加表格修复由非作者独立复核PASS。作者不自编自审；子任务中途未运行build、lint、tests或formatters，收齐编辑交接后才执行本次统一验证。
- **当前状态**：**本轮已完成，无剩余任务或活动锁。** 相对97文件原始候选基线及追加UI基线，共修改94文件：41章静态HTML、45份旧章JSON、7个共享文件、1个表格渲染文件；未改的章节已纳入复核，不为改动量强行重写。旧排版45/45与本轮验收分开记录。未提交、未推送、未部署；后续修改或发布仍须另行明确授权。
- **授权例外：旧D2展示标签**：用户授权去除Ch01旧图中的招聘角色、级别和强制时间框，仅改 `sec-essence`、`sec-overview`、`sec-step2`、`sec-step3`、`sec-script` 的标签，并同步 `body`、`bodyEn`、`tutorialMd`。精确映射共5节×3份；节点ID、边、class、布局、字号及其他fenced块不变，不新写或重画D2。闪卡同步允许暂停整理思路，不再要求禁止沉默。
- **授权例外：表格局部横滚**：真实320px英文旧版Ch01因两张表格撑宽页面，随后明确授权仅在 `MarkdownView.tsx` 现有映射中给Markdown表格加 `overflow-x-auto` 容器；保留原 `table` 语义、children及其余属性，不下传内部node，不改pre、组件接口、正文或全局CSS。此项是已明确授权并实际验证的显示行为变化，不冒充纯字符串修改。
- **统一静态检查与构建**：`node tools/check.mjs`仅运行一次并PASS：45章、276组幻灯片、1411帧、206代码块。legacy生产构建仅运行一次并PASS，输出在本次专用临时目录；**构建早于最后D2标签及表格容器修订**，不把它作为最终标签或容器的构建证明。后续仅通过JSON解析、精确差异保护、最终源码Vite实页及表格定向页面验证，不重复构建或检查套件。
- **保护验证**：原97文件快照与manifest对应一致；206个HTML代码块、1411个SVG、全部HTML标签属性及47份JSON结构保持。990个fenced块中975个逐字保持，唯一15处差异精确符合上述5节标签白名单，未改变图形结构或可执行代码。原有旧版技术表述仅记录、未趁机纠正；本轮去定位验收不等于对旧版技术内容重新背书。
- **实际页面证据**：真实Chromium查看静态首页、Ch01、Ch03、Ch43及旧版首页、Ch01，分别覆盖1440px中文与320px英文，确认新名称、语言切换和实际导航；最终均无整页横溢。Ch01五张旧图真实显示新标签且无渲染错误。两张旧表在320px的容器宽272px、内容宽304/328px，真实横滚0→32/56px，document/body均320px、页面横移0；1440px桌面两表均1112px，无需横滚。
- **余项与清理**：扫描当前入口、45章静态及旧JSON未发现仍以面试/招聘为默认场景的文案；保留普通口头讲解、学习时长、技术评分/候选概念和原样历史，内部指引中的相关词仅用于明确边界。22张截图均已实际查看后精确删除，专用临时构建目录已删除，未创建临时验证脚本；本人启动的静态/Vite服务及两个浏览器页均已关闭。原文基线和 `local://learning-positioning-protected-validation.json`、`local://learning-positioning-browser-validation.json`、`local://markdown-table-wrapper-browser-evidence.json` 等会话证据保留供追溯。

以下旧任务条目与排版计划保留原文，仅作历史参考；其中的「本轮」「当前」和续接提示词均指当时任务，不覆盖上面的新授权与状态。


### 新任务：UI 二次美化与改名（2026-11-07）

- 用户明确要求：站名去掉"面试"、换酷炫名字；改橙/粉系配色；加强代码高亮；优化交互与排版。单代理实施，未派子 agent。
- 发布授权：用户随后明确要求「帮我提交到远端github上面」，授权将本次改名、配色、高亮、交互及本记录提交并推送至 `origin/main`（Pages 来源 `main:/`）。推送前 `git fetch` 无远端独有提交，`node tools/check.mjs`、`git diff --check` 通过。**已发布并核验**：提交 `ea8b035`（52 文件）推送成功，`ls-remote` 确认；Pages 运行 `42348270291` success，构建状态 built `ea8b035`；线上 `index.html`、`style.css`、`nav.js`、`slides.js`、`code-highlight.js`、`ch01.html`、`ch45.html` 的 SHA-256 与本地一致，首页标题为「系统设计蓝图 · System Blueprint」。
- 改名：46 页顶栏品牌改为「系统设计**蓝图** / System **Blueprint**」（logo 改 CSS 绘制节点图标），首页 `<title>` 同步；主题按钮"护眼/Paper"改"浅色/Light"，键仍为 `parchment`/`dracula`。正文、章节 `<title>`、模块名里的"面试"字样未动；`src-tauri`（指向 legacy）未动。
- 配色：`style.css` 重写为浅色"暖白＋珊瑚粉"、深色"紫黑＋霓虹粉"，主渐变橙→粉→紫；首页 6 个模块各一档日落色；动图节点改靛蓝描边，灰/绿/橙/红语义不变。
- 代码：两主题下代码块均为深色编辑器窗口（窗口圆点、语言胶囊、悬停行高亮＋行号点亮）；`tools/code-highlight.mjs` 新增成员访问、赋值目标、运算符、带单位数字（伪代码）、Lua 常量、伪代码 `is`，以及跳过字符串/注释的三色彩虹括号；已重建 `assets/js/code-highlight.js`。
- 交互：章节头大号描边章号、上一章/下一章（标题取自首页卡片，`file://` 退回章号）、回到顶部进度环、滚动渐入（减少动态效果时关闭）、卡片光斑、闪卡翻转动画、学完彩屑；`slides.js` 仅加两行，播放时当前步进度条按间隔填充。`index.html` 首页标题第二行加 `.hl` 渐变。
- 验证：`node tools/check.mjs`、`git diff --check` 通过；206 块高亮后文本逐字一致；真实 Chrome 46 页×（1440 浅色 zh、320 深色 both）无溢出、无外部请求、无页面错误，行号与行高对齐，每章有导航与章号；两主题交互脚本（自动播放填充、悬停行、彩屑、导航标题、进度环）通过；`file://` 正常。截图只在 `/tmp/sd-ui/v2` 临时查看。

### 新任务：全站阅读 UI 重构（2026-11-07）

- 用户明确授权重做 UI：配色自选、完善代码高亮、改善正文分块，动态图解与新 UI 一致；**内容不变**。单代理实施，未派子 agent，未独立复核，未提交推送；视觉效果待用户确认。
- 改动：`assets/css/style.css` 重写（浅色"暖纸＋靛蓝"、深色"午夜蓝"，主题键 `parchment`/`dracula` 不变，修正原先无效的 `rgba(var(--x), a)` 写法）；`assets/js/nav.js` 增加代码行号栏（在 `<pre>` 之外，复制文本不变）、语言色点、复制图标/已复制状态、动图提示类名、顶栏阅读进度条；`tools/code-highlight.mjs` 为 Java/Python/Lua 补调用处、类型、常量着色及 PostgreSQL 类型，并用 `node tools/build-code-highlight.mjs` 重建 `assets/js/code-highlight.js`。
- 未改：45 章 HTML、正文、代码文本、SVG 几何与语义 class、`slides.js`/`lang.js`/`progress.js`/`boot.js`、`index.html`、许可证。
- 验证：`node tools/check.mjs`、`git diff --check` 通过；真实 Chrome 覆盖 46 页×（1440 浅色 zh、320 深色 both），206 块代码 `textContent` 与源 HTML 逐字一致、行号与行高对齐、无整页横向溢出、无外部请求与页面错误；真实剪贴板复制与拒绝回退通过；`file://` 打开正常。截图仅在 `/tmp/sd-ui` 临时查看，不入库。
- 追加修复（用户点名）：Ch01 唯一伪代码块的行尾 `#` 注释原在第 42/44 列参差，现统一到第 43 列；只改 `examples/ch01/product-read.pseudo` 与 `chapters/ch01.html` 对应三行注释前的空格。`python3 examples/ch01/verify_traces.py` 页面/源码同源及全部用例 PASS，代码块外 HTML 与改前逐字节相同。
- 发布：用户明确要求「提交并部署」，授权将上述 UI 重构、Ch01 对齐和本记录提交并推送至 `origin/main`（Pages 来源 `main:/`）。**已发布并核验**：`git fetch` 后无远端独有提交，提交 `4682a33` 推送成功，`ls-remote` 确认；Pages 运行 `42261904368`（build＋deploy）success，构建状态 built `4682a33`；线上 `style.css`、`nav.js`、`code-highlight.js`、`ch01.html` 的 SHA-256 与本地一致，真实 Chrome 打开线上 Ch01 显示新 UI、高亮与行号，无页面错误。

### 新任务：全站编辑器风格语法配色（2026-11-03）

- 发布授权更新：用户随后明确要求提交到GitHub查看增强配色，授权将本次高亮实现、增强配色和相关记录提交并推送至 `origin/main`；Pages来源已核实为 `main:/`（legacy自动构建），视觉效果由用户在线验证。下述“不提交推送”为实施阶段历史约定。
- 用户另行明确授权公共代码高亮 CSS/JS；原45章排版维持45/45完成，不重开旧批次，不改 `AGENTS.md`，不提交或推送。
- 用户追加配色增强：**配色增强已修改，视觉效果待用户验证**。仅增强 `assets/css/style.css` 的深浅主题token配色，不改JS、代码文本或排版；依用户要求仅做 `git diff --check`，不逐章验证、不跑浏览器/截图/结构测试、不派复核、不提交推送。下述验证、hash及独立PASS仅属于首版，不代表新颜色已通过验证。
- 首版实施负责人：GPT-6.1-Sol / max；首版**已完成，独立只读复核PASS，无阻断**。复核者 `ses_e5e471154ffebUuPE82JpsKe1R` / Sol + max 的结论已由外层转交并正式接收；实施写锁、复核任务及共享记录锁全部释放。
- 基线：干净 `main`，HEAD `094ca5d47a7ae04d07da2376ad36079199403e2c`；已有文件哈希：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-highlighting-nc82eekw/baseline.json`。
- 方案：复用本地 Highlight.js 11.11.2，精简语言包本地托管，随现有浅色/深色主题切换；保持206个示例的文本、排版、复制、语言切换及移动端横向滚动。无新增主题选择器或CDN。
- 作者验证：结构与JS语法检查、`git diff --check`通过；真实Chrome覆盖45章/206块，高亮前后 `textContent`、字体与尺寸完全一致；320px两主题×三语言的真实剪贴板复制、横向滚动及选中回退通过，9张最终截图均实际查看，未发现页面异常或外部请求。
- 独立复核确认：9张截图实看、45章/206块证据hash、内存重建JS逐字节一致、版本/BSD许可证及2,553个受保护文件均通过；最终6个实施文件hash与交接清单一致。9张临时截图已于双方实看后精确清理，原证据与hash清单保留。
- 首版实现、最终哈希、浏览器证据与维护方式见 [本次高亮交接记录](./docs/reviews/code-highlighting-2026-11-03.md)。首版收口仅更新两份记录并清理截图，不改实施文件、不重跑测试；首版任务已结束，未提交或推送。以下原表格保留为已完成排版轮次的历史状态。

| 项目 | 当前记录 |
|---|---|
| 目标 | 改善章节示例代码的缩进、换行、分段与结构可读性，保持行为与讲解含义 |
| 当前阶段 | **第11批Ch42–Ch45已验收并收口，全站完成**；四份最终hash独立PASS已正式接收 |
| 已验收 | **45/45：Ch01–Ch45**；旧轮中文文案45/45单独保留 |
| 待完成 | **0/45**；本轮无下一批 |
| 当前任务 | 本轮结束：25hash/16同源、主验证/27class原字节/语义/结构、48浏览器组合/44截图实看清理、四独立PASS及最终范围封存通过；所有作者/复核已交接 |
| 下次从哪里开始 | **停止，不再重开排版或中文润色**；见[第11批记录](./docs/reviews/code-format-batch-11.md)。其他任务或发布等待另行明确授权 |
| 任务锁 | **全部释放**；无作者写锁、活动只读复核或共享记录维护锁，四原子会话及临时恢复主均succeeded/idle |
| 授权 | 用户明确执行最后第11批Ch42–Ch45，允许嵌套四linked child，全员Sol/max；不提交、推送、部署，验收交接清锁后停止 |
| 工作区基线 | 执行前已有Ch01–Ch41、入口与历史记录改动全部保留；Ch42–45原无改动，基线已备份，见下文 |
| 提交状态 | 用户于2026-11-03授权推送；排版提交`ea4ec71`及此前本地提交`fd61a12`已推送至GitHub `main`，远端hash已核实；Pages自动构建配置见§6，未验收上线 |

样板基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-ch39-5tvy1tej`。执行前 HEAD 为 `fd61a122399c786edc8b169e8f62d5c8ec829de4`；`baseline.json` 保存 HEAD、工作区状态和 2,543 个已有文件的 SHA-256，另备份原计划、入口、Ch39 页面及四个示例目录文件。临时基线失效时，先根据记录、Git 和当前工作区恢复证据，不能直接还原用户改动。

第1批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-01-kygy0bvy`。HEAD 同上；`baseline.json` 保存执行前状态、2,545个已有文件 SHA-256、四章页面去除代码内容后的哈希；`files/` 备份本批文件、原 PLAN/AGENTS 及原有 Ch04 测试结果。

第2批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-02-ls6x2ebc`。HEAD同上；`baseline.json` 保存执行前状态、2,546个已有文件SHA-256、四页受保护部分哈希；`files/` 备份四章全部维护文件、页面与既有计划/记录。保留前批全部未提交改动。

第3批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-03-44a1tuqt`。HEAD同上；`baseline.json` 保存执行前状态、2,547个已有文件SHA-256、四页代码外HTML哈希；`files/`备份四章完整示例目录、页面、PLAN/AGENTS及已有排版记录。实际主代理 `ses_e77fee873ffe66XPhI2Ohdz661` 为 `openai/gpt-6.1-sol#max`，外层仅路由，不实施/复核/写共享记录。

第4批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-04-u9yo2imh`。HEAD同上；`baseline.json`保存执行前状态、2,548个已有文件SHA-256与四页代码外HTML哈希，`files/`备份44个本批/共享记录文件。实际主代理 `ses_e77dd669dffe16mxIzJDFqhq2Y` 已由会话API确认 `openai/gpt-6.1-sol#max`；外层仅路由，不实施/复核/写共享记录。

第5批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-05-tjqzwkmp`。HEAD同上，main ahead 1；`baseline.json`保存2,549个已有文件SHA-256、原状态及四页代码外HTML哈希，`files/`备份49个本批/共享文件。实际主代理 `ses_e75ad27d6ffenb0CLB36eT9sXK` 经API确认 `openai/gpt-6.1-sol#max`；外层仅路由。四作者linked child精确模型/max已核验，上一批会话均succeeded/idle。

第6批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-06-_s4t20nj`。HEAD同上，main ahead 1；`baseline.json`保存2,550个Git可见已有文件SHA-256、原状态和四页代码外HTML哈希，`files/`备份59个本批/共享文件。完整文件系统另封存12,619个受保护文件/符号链接（含忽略目录，不含.git与本批允许范围）。实际主代理 `ses_e68b56218ffetCzd9eOaMoHUSy` 经API确认 `openai/gpt-6.1-sol#max`，外层Astra仅路由，不实施/复核/写共享记录。前批四会话已核对succeeded/idle，无在办旧任务。

第7批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-07-1tcxdc4h`。HEAD同上，main ahead 1；`baseline.json`保存2,551个Git可见文件SHA-256、原状态和四页代码外HTML哈希，`files/`备份59个本批/共享文件，完整文件系统另封存12,620个受保护文件/符号链接。实际主代理 `ses_e68621b2affeQy0Ke7t06k8vbm` 经API确认 `openai/gpt-6.1-sol#max`；外层Astra仅路由。第6批四会话均已核对succeeded/idle，四新linked child精确模型/max及parent已确认。

第8批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-08-j9QepHAI`。HEAD同上，main ahead 1；`baseline.json`保存2,552个Git可见文件SHA-256、原状态和四页代码外HTML哈希，`files/`备份265个本批/相关历史证据/共享文件，完整文件系统另封存12,636个受保护文件/符号链接。实际主代理 `ses_e681ae856ffec5AeNtFF2lz6K6` 经API确认 `openai/gpt-6.1-sol#max`；外层Astra仅路由。第7批四会话已核对succeeded/idle，四新linked child精确模型/max及parent已确认。

第9批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-09-KxLeoNEr`。HEAD同上，main ahead 1；`baseline.json`保存2,553个Git可见文件SHA-256、原状态和四页代码外HTML哈希，`files/`备份236个本批/相关历史证据/共享文件，完整文件系统另封存12,642个受保护文件/符号链接。实际主代理 `ses_e631ee6c9ffeGHVuhezltOLFKK` 经API确认 `openai/gpt-6.1-sol#max`；外层Astra仅路由。第8批四会话已核实succeeded/idle，四新linked child精确模型/max、目录及parent已确认。

第10批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-10-nuL9mTi8`。HEAD同上，main ahead 1；`baseline.json`保存2,554个Git可见文件SHA-256、原状态及四页代码外HTML，`files/`备份319个本批/相关历史证据/共享文件，完整文件系统另封存12,637个受保护文件/符号链接。实际主代理`ses_e6143b40fffeK6VlVf4PbkKYrk`经API确认`openai/gpt-6.1-sol#max`；外层Astra仅路由，不实施/复核/写共享记录。第9批四会话已核实succeeded/idle；四新linked child精确模型/max、目录及parent已确认。

第11批基线：`/private/var/folders/5k/y6qh6sfd2g30js0v0qrv4mfr0000gn/T/opencode/code-format-batch-11-h21vqZmH`。HEAD同上，main ahead 1；`baseline.json`保存2,555个Git可见文件SHA-256、原状态与四页代码外HTML哈希，`files/`备份245个本批/相关历史证据/共享文件，完整文件系统另封存12,641个受保护文件/符号链接。实际主代理`ses_e612821f2ffeD918KdlwJYNWmr`因服务超时中断，Sol/max恢复主`ses_e5e79d94effeom6ICsoDKGNAGA`仅恢复原四子、接续证据；原主回归后经明确交接及恢复主idle核对接回唯一维护权，完成最终接收与收口。全部模型/max由API确认，原parent不变，无第二套作者团队、无共享记录并写；见`original-main-return-handoff.md`。

### 0.1 任务锁与交接

| 任务 | 负责人 / 模型 | 独占范围 | 状态 | 下一步 |
|---|---|---|---|---|
| Ch39 样板编写 | format_ch39_writer / `ses_e7ad3c1bcffej3qg3ekO4YxDz8` / gpt-6.1-sol + max | 无活动写锁 | 已交接 | 最终39项测试及3/3同源检查通过 |
| 独立复核 | format_ch39_reviewer / `ses_e7ad0163cffeRwDkEEAKL8NM5R` / gpt-6.1-sol + max | 只读任务已结束 | PASS，已交接 | 最终两版8个class逐字节一致，语义与范围通过，无阻断项 |
| 样板计划与记录 | 主 agent | 无活动维护锁 | 样板已收口 | 最终12个浏览器组合、8张实看画面与范围检查通过；后续见第1批记录 |
| 第1批 Ch01 作者 A / 复核 | `ses_e78a69d3affeJXQLxKwRdYvYRu` / gpt-6.1-sol + max | 无活动写锁或复核任务 | 作者已交接；Ch02最终复核PASS并交接 | 新页面hash精确确认，首轮排版返修项已关闭；本批结束 |
| 第1批 Ch02 作者 B / 复核 | `ses_e78a69d3affdc40ypC3wdxflBG` / gpt-6.1-sol + max | 无写锁或复核任务 | Ch02返修已交接；审Ch03 PASS已交接 | 仅2行拆4行，Java未变；本批结束 |
| 第1批 Ch03 作者 C / 复核 | `ses_e78a69d39ffeKYaJSPvg6RYlBw` / gpt-6.1-sol + max | 无活动写锁或复核任务 | 作者已交接；审Ch04 PASS已交接 | 3文件hash、Lua346token、PythonAST及Redis7/7确认；本批结束 |
| 第1批 Ch04 作者 D / 复核 | `ses_e78a69d3affcH0bFmFIC36eb1M` / gpt-6.1-sol + max | 无写锁或复核任务 | Ch04作者已交接；审Ch01 PASS已交接 | 最终3文件hash、674个非布局token及AST确认；本批结束 |
| 第1批 计划与验收 | `ses_e78a7fa15ffe2gQOc85mHp2Ioo` / gpt-6.1-sol + max | 无活动维护锁 | 已验收并收口 | 最终48个浏览器组合、40张实际read后清理截图、2,534个受保护文件检查通过；下一批Ch05–Ch08 |
| 第2批 Ch05 作者 A / 复核 | `ses_e7857dd63ffesr9t9vUqWxAVX0` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch06最终PASS已交接，succeeded/idle | D对Ch05最终5hash PASS；本批结束 |
| 第2批 Ch06 作者 B / 复核 | `ses_e7857dd62ffdSmHhMcdm9P00Gb` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch07最终PASS已交接，succeeded/idle | A对Ch06最终5hash PASS；本批结束 |
| 第2批 Ch07 作者 C / 复核 | `ses_e7857dd63ffd8Ydfq6eRGb453K` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch08最终PASS已交接，succeeded/idle | B对Ch07最终5hash PASS；本批结束 |
| 第2批 Ch08 作者 D / 复核 | `ses_e7857dd62ffep96i38BlekybnR` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch05最终PASS已交接，succeeded/idle | C对Ch08最终10hash PASS（含未改release）；本批结束 |
| 第2批 计划与验收 | `ses_e78591ea9ffe0l1cIGheDf5cR1` / gpt-6.1-sol + max | 无活动维护锁 | 全部验收并收口；25目标hash闭环、48浏览器组合、72张实看后清理截图及范围通过 | 累计9/45，下一批Ch09–Ch12，本次停止 |
| 第3批 Ch09 作者 A / 复核 | `ses_e77fdbe6fffe32wdLkGj7vY4Qg` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch10最终PASS均已交接，succeeded/idle | D对Ch09最终6hash PASS；本批结束 |
| 第3批 Ch10 作者 B / 复核 | `ses_e77fdbe6cffeIa6kbJddMGXpmc` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch11最终PASS均已交接，succeeded/idle | A对Ch10最终7hash PASS；本批结束 |
| 第3批 Ch11 作者 C / 复核 | `ses_e77fdbe6effdsi8Ogg9uVZhZR0` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch12最终PASS均已交接，succeeded/idle | B对Ch11最终8hash PASS；本批结束 |
| 第3批 Ch12 作者 D / 复核 | `ses_e77fdbe6effe6SBstQpqS44eJd` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch09最终PASS均已交接，succeeded/idle | C对Ch12最终8hash PASS；本批结束 |
| 第3批 计划与验收 | `ses_e77fee873ffe66XPhI2Ohdz661` / gpt-6.1-sol + max | 无活动维护锁 | 全部验收并收口；29hash闭环、48浏览器组合、54张实看清理截图及2,517保护文件通过 | 累计13/45，下一批Ch13–Ch16，本次停止 |
| 第4批 Ch13 作者 A / 复核 | `ses_e77dbb4b9ffeGBPO4ljs6RUQLj` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch14独立PASS均交接，succeeded/idle | D对Ch13最终6hash PASS；本批结束 |
| 第4批 Ch14 作者 B / 复核 | `ses_e77dbb4b9ffc8zWgYH9fZE3YR6` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch15独立PASS均交接，succeeded/idle | A对Ch14最终7hash PASS；本批结束 |
| 第4批 Ch15 作者 C / 复核 | `ses_e77dbb4baffe4UqF0RfZcEthMV` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch16独立PASS均交接，succeeded/idle | B对Ch15最终8hash PASS；本批结束 |
| 第4批 Ch16 作者 D / 复核 | `ses_e77dbb4b9ffdgr0s1aIanQSISB` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch13独立PASS均交接，succeeded/idle | C对Ch16最终9hash PASS；本批结束 |
| 第4批 计划与验收 | `ses_e77dd669dffe16mxIzJDFqhq2Y` / gpt-6.1-sol + max | 无活动维护锁 | 全部验收并收口；30hash闭环、48浏览器组合、48张实看清理截图及2,517保护文件通过 | 累计17/45，下一批Ch17–Ch20，本次停止 |
| 第5批 Ch17 作者 A / 复核 | `ses_e75aaca36ffdC0SWD3nFYmb386` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch18独立PASS均已交接，succeeded/idle | D对Ch17最终7hash PASS及主代理验收通过；本批结束 |
| 第5批 Ch18 作者 B / 复核 | `ses_e75aaca36ffeuTyMP4urepcKoi` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch19独立PASS均已交接，succeeded/idle | A对Ch18最终10hash PASS及主代理验收通过；本批结束 |
| 第5批 Ch19 作者 C / 复核 | `ses_e75aaca39ffeX9C65OFwmGYvn4` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch20独立PASS均已交接，succeeded/idle | B对Ch19最终8hash PASS及主代理验收通过；本批结束 |
| 第5批 Ch20 作者 D / 复核 | `ses_e75aaca34ffecQ3TXpZ3Ef1LfM` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch17独立PASS均已交接，succeeded/idle | C对Ch20最终10hash PASS及主代理验收通过；本批结束 |
| 第5批 计划与验收 | `ses_e75ad27d6ffenb0CLB36eT9sXK` / gpt-6.1-sol + max | 无活动维护锁 | 已验收并收口；35hash/19原入口/33class/48组合/56实看截图及最终范围封存通过 | 累计21/45，下一批Ch21–Ch24，本次停止 |
| 第6批 Ch21 作者 A / 复核 | `ses_e68b13532ffdi7Gm7On6XsM1aU` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch22独立PASS均已交接，succeeded/idle | D对Ch21最终12hash PASS及主代理验收通过；本批结束 |
| 第6批 Ch22 作者 B / 复核 | `ses_e68b13532ffewKB1PQxCdOXvaR` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch23独立PASS均已交接，succeeded/idle | A对Ch22最终9hash PASS及主代理验收通过；run_java.py/sync原样 |
| 第6批 Ch23 作者 C / 复核 | `ses_e68b13531ffe7dhbo7Cug5c1QT` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch24独立PASS均已交接，succeeded/idle | B对Ch23最终9hash PASS及主代理验收通过；原区域标记保持 |
| 第6批 Ch24 作者 D / 复核 | `ses_e68b13530ffeUVISbf1q6vNxaR` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch21独立PASS均已交接，succeeded/idle | C对Ch24最终12hash PASS及主代理验收通过；keys.sql原样，旧文案探针失败另列 |
| 第6批 计划与验收 | `ses_e68b56218ffetCzd9eOaMoHUSy` / gpt-6.1-sol + max | 无活动维护锁 | 已验收并收口；42hash/19原入口/16class/48组合/62实看截图/四独立PASS及最终范围封存通过 | 累计25/45，下一批Ch25–Ch28，本次停止；历史探针原失败未计PASS |
| 第7批 Ch25 作者 A / 复核 | `ses_e685d8fa2ffe2ORWved8ftRy6O` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch26独立PASS均已交接，succeeded/idle | D对Ch25最终9hash PASS及主代理验收通过；本批结束 |
| 第7批 Ch26 作者 B / 复核 | `ses_e685d8f98ffe0fwXmTCy79TAqp` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch27独立PASS均已交接，succeeded/idle | A对Ch26最终12hash PASS及主代理验收通过；真实RedisLua已执行 |
| 第7批 Ch27 作者 C / 复核 | `ses_e685d8f99ffeTrt8xUbYOl8Fqs` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch28独立PASS均已交接，succeeded/idle | B对Ch27最终11hash PASS及主代理验收通过；keys.sql原样，可选Redis跳过单列 |
| 第7批 Ch28 作者 D / 复核 | `ses_e685d8f9affeR0nfQKLMiTed8Y` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch25独立PASS均已交接，succeeded/idle | C对Ch28最终10hash PASS及主代理验收通过；api.txt原样 |
| 第7批 计划与验收 | `ses_e68621b2affeQy0Ke7t06k8vbm` / gpt-6.1-sol + max | 无活动维护锁 | 已验收并收口；42hash/21原入口及探针命令/28class/48组合/64实看清理截图/四独立PASS及最终范围封存通过 | 累计29/45，下一批Ch29–Ch32，本次停止；Ch27可选Redis未计PASS |
| 第8批 Ch29 作者 A / 复核 | `ses_e681740d5ffdfxIb9GwPdkG6BW` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch30独立PASS均已正式接收，succeeded/idle | D对Ch29最终10hash PASS及主代理验收通过；本批结束 |
| 第8批 Ch30 作者 B / 复核 | `ses_e681740d5ffeJVZl9Gt3s2UL76` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch31独立PASS均已正式接收，succeeded/idle | A对Ch30最终8hash PASS；原会话超时已恢复，旧事务表述缺口另列 |
| 第8批 Ch31 作者 C / 复核 | `ses_e681740d3ffdP9KwsWgTAT0PBc` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch32独立PASS均已正式接收，succeeded/idle | B对Ch31最终4hash PASS及主代理验收通过；本批结束 |
| 第8批 Ch32 作者 D / 复核 | `ses_e681740d3ffesje77F5Csr5yHy` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch29独立PASS均已正式接收，succeeded/idle | C对Ch32最终5hash PASS及主代理验收通过；本批结束 |
| 第8批 计划与验收 | `ses_e681ae856ffec5AeNtFF2lz6K6` / gpt-6.1-sol + max | 无活动维护锁 | 已验收并收口；27hash/21原入口及探针命令/31class/48组合/52实看清理截图/四独立PASS及最终范围封存通过 | 累计33/45，下一批Ch33–Ch36，本次停止；Ch30旧表述缺口另行授权返修 |
| 第9批 Ch33 作者 A / 复核 | `ses_e631c8337ffeJD3p90Xbms7cwu` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch34最终7hash PASS已接收，succeeded/idle | D对Ch33最终6hash PASS及主验收通过；旧问题另列 |
| 第9批 Ch34 作者 B / 复核 | `ses_e631c8338ffeoFHu0Vn7B5oKLl` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch35最终4hash PASS已接收，succeeded/idle | A对Ch34最终7hash PASS及主验收通过；英文期限旧限定缺口另列 |
| 第9批 Ch35 作者 C / 复核 | `ses_e631c8337ffdUTJDh8hF0N3NBS` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch36最终5hash PASS已接收，succeeded/idle | B对Ch35最终4hash PASS及主验收通过；Ch36旧hash包装器失败另列 |
| 第9批 Ch36 作者 D / 复核 | `ses_e631c8334ffeWS2j3lp62hhnoW` / gpt-6.1-sol + max | 无作者写锁或活动复核 | 作者及审Ch33最终6hash PASS已接收，succeeded/idle | Ch33/Ch36主验收通过，旧问题另列 |
| 第9批 计划与验收 | `ses_e631ee6c9ffeGHVuhezltOLFKK` / gpt-6.1-sol + max | 无活动维护锁 | 已验收并收口；22hash/14原入口/1class/48组合/42实看清理截图、四独立PASS及最终范围/会话封存通过 | 累计37/45，下一批Ch37/38/40/41，本次停止；三项旧问题另列 |
| 第10批 Ch37 作者A / 复核 | `ses_e6141c2cfffeTAHggOYKQ3Cphu` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch38最终7hash PASS均已接收，succeeded/idle | D对Ch37最终8hash PASS及主验收通过；publication原样 |
| 第10批 Ch38 作者B / 复核 | `ses_e6141c2cbffeJswCaKIYl1xJ0n` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch40最终4hash PASS均已接收，succeeded/idle | A对Ch38最终PASS已接收 |
| 第10批 Ch40 作者C / 复核 | `ses_e6141c2cdffe7pnts4QvDnkYes` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch41最终9hash PASS均已接收，succeeded/idle | B对Ch40最终4hash PASS及主验收通过 |
| 第10批 Ch41 作者D / 复核 | `ses_e6141c2c9ffe93KKaJxtDedBnN` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch37最终8hash PASS均已接收，succeeded/idle | C对Ch41最终9hash PASS及主验收通过 |
| 第10批 计划与验收 | `ses_e6143b40fffeK6VlVf4PbkKYrk` / gpt-6.1-sol + max | 无活动维护锁 | 已验收并收口；28hash/15原入口/19class/48组合/40实看清理截图、四独立PASS及最终范围/会话封存通过 | 累计41/45，下一批Ch42–45；辅助器失败/未运行旧hash包装器如实留证 |
| 第11批 计划与验收 | 原主`ses_e612821f2ffeD918KdlwJYNWmr`；临时恢复主`ses_e5e79d94effeom6ICsoDKGNAGA`已交回 / Sol + max | 无活动维护锁 | 已验收并收口；25hash/16同源/27class/48组合/44实看清理截图及四独立PASS通过，超时恢复如实留证 | **累计45/45，停止，无下一批**；未提交推送部署 |
| 第11批 Ch42 作者A / 复核 | `ses_e61253aa7ffcG672P6mkIF4ETr` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch43最终4hash独立PASS已接收，succeeded/idle | D对Ch42最终7hash PASS及主验收通过；本轮结束 |
| 第11批 Ch43 作者B / 复核 | `ses_e61253aa7ffdH2vJ7lbEYi999s` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch44最终7hash独立PASS已接收，succeeded/idle | A对Ch43最终4hash PASS及主验收通过；本轮结束 |
| 第11批 Ch44 作者C / 复核 | `ses_e61253aa7ffeCgu6elDST4ipAq` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch45最终7hash独立PASS已接收，succeeded/idle | B对Ch44最终7hash PASS及主验收通过；原区域机制保持 |
| 第11批 Ch45 作者D / 复核 | `ses_e61253aa6ffeZzckDIX5sI66iy` / gpt-6.1-sol + max | 无写锁或活动复核 | 作者及审Ch42最终7hash独立PASS已接收，succeeded/idle | C对Ch45最终7hash PASS及主验收通过；本轮结束 |

主 agent 是共享记录的唯一写入者；子 agent 不写计划、入口或共享文件。没有完成交接的旧锁不能直接视作仍在运行：清空上下文后，先核对会话、实际文件和最后交接，再恢复。

### 0.2 每次恢复

1. 读取本节状态、任务锁、§3 逐章表和当前批次记录，检查 `git status` 与实际文件。
2. 先续接编写中、待复核或返修中的章节；已通过的同批章节不重复编写。
3. 若无未完成任务，选最早未验收批次；不要因中文文案已完成而跳过代码整理。
4. 主 agent 在每次派发、作者交接、复核、返修和验收后更新锁与逐章状态，写明文件范围、证据和下一动作。
5. 一批验收后，所有子任务完成交接，保存记录、清锁、写明下一批，然后结束本次任务。由用户或外部会话控制器清空上下文，再发送 §7 的同一提示词。
6. 不声称能靠提示词自行清空上下文；未交接任务、失败检查和阻塞项必须落盘。45/45 后停止，不重新启动已完成批次。

## 1. 范围与行为约束

- 整理 `chapters/chNN.html` 中的展示代码及其实际维护源码；可同步整理本章直接配套的测试代码，保留测试内容、顺序和断言。
- 有维护源码时先改源码，再按本章已有同步机制更新页面；只有内联代码的章节，精确修改对应 `<pre><code>` 内容。先盘点，不能假定所有章节都有 `sync.mjs`。
- 保留函数、变量、常量、接口和文件命名，保留字符串与注释原文、技术含义、条件判断顺序、短路行为、状态更新顺序、锁与事务边界、异常行为及时间采样位置。
- 允许安全添加语句块大括号、拆开同一行的多条语句、统一空格与缩进、换行、按逻辑阶段留空行。涉及作用域或语法歧义时先核对实际语义。
- 本轮不改中英文正文、图注、闪卡、图/SVG、图源、公共 CSS/JS、页面结构与交互，不整页格式化 HTML。源码区域标记、HTML 属性和代码块数量保持。
- 同步/验证工具默认原样使用；若工具错误地依赖旧空白或排版，记录阻塞和最小修复方案，不能删除、放宽断言来取得通过。
- 发现原有技术问题时记录位置与影响，另列后续返修；不能借排版改算法、拆函数、改命名、补功能或改变示例抽象层级。

## 2. 样板与排版标准

样板为 `examples/ch39/LoadBalancing.java`、直接配套的 `LoadBalancingTest.java` 和 `chapters/ch39.html` 的 pick/admit/drain 三段代码。正式验收证据记录在 `docs/reviews/code-format-ch39.md`；后续开始前必须实际阅读样板与记录。

1. **缩进遵循语言惯例。** Java/Python 用 4 空格；SQL、Lua、伪代码沿本章合理层级统一，不能把 Python、YAML 或有语义的字符串空白当作随意可改。
2. **一行一个独立语句。** 展开 `a(); b();`、单行条件体和 `try/finally` 等结构；`for` 头等语法结构不机械拆分。
3. **长表达式分层。** 多个条件、长参数列表、链式调用合理换行；约 100 列为参考，字符串、URL、协议样例和不可拆标记可例外，不为达标改内容。
4. **逻辑阶段之间留空行。** 例如获取状态、检查条件、更新状态、返回结果；同一小步骤不逐行插空行。
5. **让边界清晰可见。** 锁释放、事务提交、异常处理、重试出口等显式展开；不移动其执行位置。
6. **语言分别处理。** Java 的大括号示例不是 SQL/HTTP/伪代码的统一模板；公式、HTTP 载荷、输出和协议文本先确认空白是否有语义。
7. **不追求改动量。** 已清晰的代码可核验后原样保留，逐章说明；不设最少改行数、函数长度或强制重写比例。

## 3. 批次与逐章进度

状态：**待开始 → 编写中 → 待复核 → 返修中 / 已完成**。只有独立复核及相应检查通过后才计入已验收；没有必要改动的章节也要实际检查并留证。

2026-10-29 只读盘点覆盖所有 45 章。下表代码块数取当前 `<pre>`；“有源/总数”表示含 `data-source` 的块数，并不保证路径已核验。每章执行时再核对映射、语言、区域标记与运行命令。

| 批次 | 章节 | 有源/总数 | 状态 | 证据 |
|---|---|---|---|---|
| 样板 | Ch39 | 3/3 | 已完成 | [样板记录](./docs/reviews/code-format-ch39.md) |
| 1 | Ch01 | 0/1 | 已完成 | [第1批记录](./docs/reviews/code-format-batch-01.md) |
| 1 | Ch02 | 1/3 | 已完成 | 同上；独立操作拆行返修已由原A确认关闭 |
| 1 | Ch03 | 1/1 | 已完成 | 同上 |
| 1 | Ch04 | 0/4 | 已完成 | 同上 |
| 2 | Ch05 | 3/3 | 已完成 | [第2批记录](./docs/reviews/code-format-batch-02.md)；D最终独立PASS及主代理验收通过 |
| 2 | Ch06 | 4/4 | 已完成 | 同上；A最终独立PASS及主代理验收通过 |
| 2 | Ch07 | 3/3 | 已完成 | 同上；B最终独立PASS及主代理验收通过 |
| 2 | Ch08 | 7/7 | 已完成 | 同上；C最终独立PASS及主代理验收通过，release.lua核验原样保留 |
| 3 | Ch09 | 4/5 | 已完成 | [第3批记录](./docs/reviews/code-format-batch-03.md)；D最终6hash独立PASS及主代理验收通过，HTTP块原样 |
| 3 | Ch10 | 5/6 | 已完成 | 同上；A最终7hash独立PASS及主代理验收通过，HTTP块原样 |
| 3 | Ch11 | 5/5 | 已完成 | 同上；B最终8hash独立PASS及主代理验收通过，原sync区域标记保护 |
| 3 | Ch12 | 5/5 | 已完成 | 同上；C最终8hash独立PASS及主代理验收通过，既有探针亦通过 |
| 4 | Ch13 | 3/3 | 已完成 | [第4批记录](./docs/reviews/code-format-batch-04.md)；D最终6hash独立PASS及主验收通过，原PAGE标记保护 |
| 4 | Ch14 | 5/5 | 已完成 | 同上；A最终7hash独立PASS及主验收通过，原分号全部保留 |
| 4 | Ch15 | 5/5 | 已完成 | 同上；B最终8hash独立PASS及主验收通过，65＋27＋40既有检查保持 |
| 4 | Ch16 | 5/5 | 已完成 | 同上；C最终9hash独立PASS及主验收通过，原argv/真实隔离Redis67项保持 |
| 5 | Ch17 | 5/5 | 已完成 | [第5批记录](./docs/reviews/code-format-batch-05.md)；D最终7hash独立PASS及主代理验收通过 |
| 5 | Ch18 | 6/6 | 已完成 | 同上；A最终10hash独立PASS及主代理验收通过 |
| 5 | Ch19 | 5/5 | 已完成 | 同上；B最终8hash独立PASS及主代理验收通过 |
| 5 | Ch20 | 6/6 | 已完成 | 同上；C最终10hash独立PASS及主代理验收通过，三份清楚数据/SQL保持 |
| 6 | Ch21 | 7/7 | 已完成 | [第6批记录](./docs/reviews/code-format-batch-06.md)；D最终12hash独立PASS及主代理验收通过 |
| 6 | Ch22 | 4/4 | 已完成 | 同上；A最终9hash独立PASS及主代理验收通过，原run_java.py/sync保持 |
| 6 | Ch23 | 6/6 | 已完成 | 同上；B最终9hash独立PASS及主代理验收通过，原区域标记保持 |
| 6 | Ch24 | 8/8 | 已完成 | 同上；C最终12hash独立PASS及主代理验收通过，keys.sql原样，历史文案探针失败另列 |
| 7 | Ch25 | 6/6 | 已完成 | [第7批记录](./docs/reviews/code-format-batch-07.md)；D最终9hash独立PASS及主代理验收通过 |
| 7 | Ch26 | 6/6 | 已完成 | 同上；A最终12hash独立PASS及主代理验收通过，真实RedisLua已执行 |
| 7 | Ch27 | 7/7 | 已完成 | 同上；B最终11hash独立PASS及主代理验收通过，keys.sql原样，可选Redis跳过单列 |
| 7 | Ch28 | 7/7 | 已完成 | 同上；C最终10hash独立PASS及主代理验收通过，api.txt原样 |
| 8 | Ch29 | 7/7 | 已完成 | [第8批记录](./docs/reviews/code-format-batch-08.md)；D最终10hash独立PASS及主代理验收通过 |
| 8 | Ch30 | 6/6 | 已完成 | 同上；A最终8hash独立PASS及主代理验收通过；原会话恢复已交接，旧事务表述缺口另列 |
| 8 | Ch31 | 3/3 | 已完成 | 同上；B最终4hash独立PASS已正式接收，22命令全0、11class原字节及主代理验收通过；作者辅助器旧失败留证 |
| 8 | Ch32 | 4/4 | 已完成 | 同上；C最终5hash独立PASS已正式接收，12命令全0及主代理验收通过 |
| 9 | Ch33 | 3/3 | 已完成 | [第9批记录](./docs/reviews/code-format-batch-09.md)；D最终6hash独立PASS及主代理验收通过；旧墓碑表述缺口另列 |
| 9 | Ch34 | 4/4 | 已完成 | 同上；A最终7hash独立PASS及主代理验收通过；英文期限旧限定缺口另列 |
| 9 | Ch35 | 4/4 | 已完成 | 同上；B最终4hash独立PASS及主代理验收通过，原105项/既有72项与class原字节保持 |
| 9 | Ch36 | 4/4 | 已完成 | 同上；C最终5hash独立PASS及主代理验收通过；partition原样，历史hash包装器旧失败另列 |
| 10 | Ch37 | 3/3 | 已完成 | [第10批记录](./docs/reviews/code-format-batch-10.md)；D最终8hash独立PASS及主代理验收通过，publication原样 |
| 10 | Ch38 | 4/4 | 已完成 | 同上；A最终7hash独立PASS及主代理验收通过 |
| 10 | Ch40 | 3/3 | 已完成 | 同上；B最终4hash独立PASS及主代理验收通过；辅助器失败留证 |
| 10 | Ch41 | 4/4 | 已完成 | 同上；C最终9hash独立PASS及主代理验收通过；作者辅助器失败留证 |
| 11 | Ch42 | 5/5 | 已完成 | [第11批记录](./docs/reviews/code-format-batch-11.md)；D最终7hash独立PASS及主验收通过 |
| 11 | Ch43 | 3/3 | 已完成 | 同上；A最终4hash独立PASS及主验收通过 |
| 11 | Ch44 | 4/4 | 已完成 | 同上；B最终7hash独立PASS及主验收通过，原两空格标记/摘录机制保持 |
| 11 | Ch45 | 4/4 | 已完成 | 同上；C最终7hash独立PASS及主验收通过 |

总计：Ch39样板＋11批×4章＝45章。**45/45全部验收，剩余0章，所有子任务已交接并清锁；本轮停止，无下一批。** 不重新启动已完成排版或中文润色，不自动提交、推送或部署。

## 4. 1 个主 agent＋4 个子 agent

- 实施与独立复核沿用 **GPT-6.1-Sol（`gpt-6.1-sol`）＋Max（`max`）**。派发前查询实际模型及档位，明确指定；不可用时报告阻塞，不静默替换。后续主会话也按该模型与档位启动。
- 主 agent 负责基线、分工、共享记录、验收汇总和收口；4 个子 agent 各负责本批一章，独占本章列明的源码、配套测试和页面代码块。
- 作者交接后，仍由这 4 个子 agent 轮换只读复核：A 审 B、B 审 C、C 审 D、D 审 A，不自编自审、不在复核中直接改文件。返修由原作者处理，原复核者确认最终文件。
- 按真实并发上限派发；若只能并发 3 个子任务，按 3＋1 分段，不能宣称 4 个同时运行。复用作者会话或释放已完成任务，不额外开启第二套 4 人编写团队。
- 不足 4 章时按实际剩余数量安排，单章须有独立作者和复核者。当前 Ch39 样板仅安排一位作者和一位独立复核者。

## 5. 检查、证据与完成条件

每批先保存执行前 HEAD、状态、本批文件和受保护范围的哈希；保留此前尚未提交的批次与用户改动。先检查已有同步/测试入口，避免无意运行写入式脚本。

每章必须完成：

1. **源码与页面一致。** 执行已有同源检查；内联片段记录精确位置与前后范围。页面去除允许改动的代码内容后，与本批基线逐字节一致。
2. **行为保持。** 独立复核 diff，确认条件、短路、锁/事务、时间采样、更新与异常顺序；按语言使用合适的 AST、token 或编译产物对比辅助。不能只删除空白比较，因为字符串空格和 Python 缩进有语义。
3. **已有验证。** 运行与改动相关的既有编译、测试或契约检查，以及 `node tools/check.mjs`、`node tools/audit-chapter.mjs chNN`、`git diff --check`。不为低风险排版新增镜像测试，不重跑无关章节实验。
4. **页面阅读。** 用真实浏览器看改动代码块，至少桌面与真实 320px 手机视口、两主题；核验 zh/en/both 显示。检查缩进、截断、容器内横向滚动和整页溢出；截图临时保存、实际查看后清理。
5. **范围检查。** 核对源文件、测试、页面代码块及记录之外的文件未变；源文件中的字符串、注释和区域标记保留。已有问题及工具限制如实记载，不以未执行冒充通过。
6. **独立复核。** 作者交接、复核结论及返修关闭必须对应最终文件哈希；未确认最终版本不能标完成。

样板记录为 `docs/reviews/code-format-ch39.md`，后续每批为 `docs/reviews/code-format-batch-NN.md`。记录包括：范围、基线、作者和复核会话/模型、最终哈希、少量前后对照、实际命令与结果、页面证据、遗留事项、下一步。无需为每次排版生成庞大测试档案。

## 6. 收口与发布

逐章更新状态和计数；一批全部完成后，清锁、写明下一批，给用户简短报告并结束本次任务。中途阻塞则记录精确恢复动作，不伪造整批完成。

提交、推送与部署按用户另行明确授权执行。既有仓库为 <https://github.com/socoo123/system_design_web>，Pages 自动构建配置需在发布时核实；不能把推送成功当作上线已验证。

### 2026-11-03 GitHub推送记录

- 用户明确要求将代码push到GitHub；提交`ea4ec7189e47dd9536a442a8faa1ce729449cade`收录已验收的45章排版及计划/验收记录，共324文件，同时推送此前未发布的`fd61a12`。
- `git fetch origin`后确认无远端独有提交；`git diff --check`与`node tools/check.mjs`通过。`git push origin main`成功，`git ls-remote origin refs/heads/main`确认远端为上述排版提交。
- GitHub Pages配置为`legacy`、来源`main:/`，推送会触发自动构建；本次仅确认GitHub推送，未手动部署或将上线状态计为已验收。排版仍45/45完成，全部任务锁释放。

## 7. 清空上下文后重复使用的提示词

每次完成并交接一批后，由用户或外部会话控制器清空上下文/开启新主会话，再发送下面同一段。一次“任务”默认就是一批最多 4 章，不是每改完一个文件就清空。

```text
继续执行全站示例代码排版整理。先读取 AGENTS.md 和 PLAN.md，按 §0 核对实际工作区、逐章进度、任务锁和续接位置，再读 §2–§5 及当前批次记录。先恢复未完成批次；若没有，再从 §3 选择最早尚未验收的一批，最多 4 章。45/45 后直接报告完成并停止。

采用 1 个主 agent＋4 个子 agent，均使用 gpt-6.1-sol + max；模型或档位不可用时报告阻塞。主 agent 维护计划和共享记录，4 个子 agent 各负责一章，按真实并发上限分段派发；作者完成后轮换只读复核，不自编自审。

实际阅读 Ch39 样板及验收记录，按样板整理代码缩进、换行、语句块和逻辑分段。先改维护源码，再同步页面摘录；保留代码行为、命名、字符串、注释、条件顺序、锁与事务边界。遵守 PLAN.md 的范围，不扩大为正文、图或公共页面代码改造。

完成本批相关编译/既有测试、同源检查、结构检查、桌面与手机代码块查看和独立复核。每次交接及时把真实状态写入 PLAN.md；验收后记录最终文件哈希、证据、完成总数和下一批位置，确认全部子任务交接并清锁。

本次只执行这一批，完成后报告并停止，等待我清空上下文再发送同一提示词；不在当前上下文直接启动下一批，不自动提交、推送或部署。遇到阻塞先把恢复位置落盘，不把未通过章节标成完成。
```
