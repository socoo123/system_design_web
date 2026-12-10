# 图解视觉改版计划（v2 · 试点）

> 执行者照本文逐条实施。本文是规范，不是建议；有冲突以本文为准，本文未写的保持原样。
> 状态：**待用户下达执行指令**。只做 §6 的试点，用户看过实页认可后才按 §9 推广。不提交、不推送、不部署。

## 0. 目标

现状问题（Ch05/09/21 实测，1440px 桌面）：

| 问题 | 实测 |
|---|---|
| 图被压到最小比例 | 图解区宽 714px，图只画 418–607px；缩放卡在下限 0.66，节点字约 14px、连线字约 12px |
| 帧间跳动 | Ch09 第 1 组 5 帧画布宽 494–980、高 543–1351；每帧比例与位置都不同 |
| 大面积空白 | 所有帧按最高一帧占位，Ch09 第 1 组首帧约 60% 空白 |
| 配色写死且两主题相同 | 877/931 个 `.d2` 用同一米色半透明渐变；铁锈红/藏蓝实心块配白字；深色主题发浑 |
| 新步骤无强调 | 新增箭头与旧箭头同色同粗 |
| 文字过密 | 每个节点"中文\nEnglish"两行，连线标签"读 / Read · ep7" |
| 两套视觉语言 | 同章内联 SVG（`.board`/章内 `<style>`）与 D2 图片的字号、线宽、配色不一致 |

改版后：同组图画布固定、桌面 1:1 显示、每帧只有 1–2 处强调色、两主题各有配色、节点单行短标签。

## 1. 不变量（禁止改）

- 技术含义、数字、公式、帧数、帧顺序、帧 ID（`d1s1t` 等）、`.json` 的 `title`/`description`、`figcaption` 与 `frame-title` 文案。
- 消息/连线的**存在与方向**：原图有的边都要有，不新增技术上不存在的边。只改样式、标签措辞（缩短、去双语）和布局。
- 生成的 SVG 不手改；只改 `.d2` 后用 `tools/diagrams/build.mjs` 重建。
- 未迁移（无 `# style: v2` 首行）的 `.d2` 构建产物必须逐字节不变：`node tools/diagrams/build.mjs --check` 对它们仍通过。
- HTML 只做精确编辑，不整页格式化；不改 JS。

## 2. 机制总览

```mermaid
flowchart LR
  A["diagrams/chNN/*.d2<br/>首行 # style: v2<br/>只写结构 + class"] --> B["build.mjs<br/>按主题前置 style.&lt;theme&gt;.d2"]
  P["tools/diagrams/style.parchment.d2<br/>style.dracula.d2<br/>theme-overrides + classes"] --> B
  B --> C["assets/diagrams/*.parchment.svg<br/>*.dracula.svg"]
  C --> D["章节 HTML<br/>figure.deck.d2-deck.dg-v2<br/>同组统一 viewBox"]
  T["field-guide.css<br/>--dg-* 令牌 + .dg-v2 缩放"] --> D
```

## 3. 视觉规范

### 3.1 调色板（单一来源：本表）

D2 样式文件与 CSS `--dg-*` 令牌必须逐值一致。CSS 令牌用 `R G B` 三元组写法（与现有令牌一致），下表给十六进制。

| 角色 | 令牌 | 浅色 parchment | 深色 dracula | 用途 |
|---|---|---|---|---|
| 画布 | `--dg-canvas` | `#FFFEFB` | `#201C2A` | 图底；浅色为点阵纸面，深色等于 `--bg-inset` |
| 点阵 | `--dg-grid` | `#E9E1D6` | — | 浅色画布 20px 点阵 |
| 画框 | `--dg-frame` | `#EAE2D7` | — | 浅色画布 1px 边框 |
| 主文字 | `--dg-text` | `#26221F` | `#F5F1FA` | 节点名 |
| 次文字 | `--dg-muted` | `#6F665D` | `#B9B3C7` | 连线标签、分区标题 |
| 节点底 | `--dg-node` | `#FFFFFF` | `#1C1A24` | 普通服务 |
| 节点边 | `--dg-node-line` | `#CDBFAF` | `#5E536B` | 普通服务描边 |
| 外部底 | `--dg-ext` | `#F7F3EE` | `#26222E` | 客户端、第三方 |
| 墨线 | `--dg-ink` | `#8A7F74` | `#B9B3C7` | 普通请求/响应线 |
| 强调 | `--dg-hot` | `#EA580C` | `#EB72DE` | 本帧要讲的边、焦点描边 |
| 强调字 | `--dg-hot-text` | `#C2410C` | `#F3A4E9` | 强调边标签 |
| 强调底 | `--dg-hot-soft` | `#FFF4EC` | `#3A1F3D` | 焦点节点底 |
| 存储线 | `--dg-store` | `#2C8C88` | `#80EBEF` | 数据库、缓存描边 |
| 存储底 | `--dg-store-soft` | `#EDF7F6` | `#14303A` | 数据库、缓存底 |
| 异步线 | `--dg-async` | `#7C5CC4` | `#F5D76E` | 消息队列、异步边 |
| 异步底 | `--dg-async-soft` | `#F4F0FC` | `#322C1A` | 队列底 |
| 失败 | `--dg-fail` | `#BE123C` | `#FF5C5C` | 拒绝、超时、冲突 |
| 弱化 | `--dg-past` | `#E0D7CC` | `#4A4258` | 旧步骤的边 |
| 幽灵字 | `--dg-ghost-text` | `#BDB3A8` | `#5E536B` | 尚未出场的节点文字 |

规则：

- 禁止渐变、半透明叠色、实心深色块配白字。焦点用"浅底 + 强调色描边 + 深色字"。
- 浅色：白色节点带 D2 自带的轻阴影，放在点阵纸面上；幽灵、候选、拒绝节点不带阴影。深色不加阴影。
- 一帧里强调色（`hot`）只出现在 1–2 条边和最多 1 个焦点节点上。
- 失败只用 `fail` 色 + 虚线，不用强调色。

### 3.2 形状与尺寸（D2 单位，显示比例 1:1）

| 元素 | 形状 | 尺寸 | 圆角 | 描边 |
|---|---|---|---|---|
| 服务 | `rectangle` | 136×52 | 8 | 1 |
| 焦点服务 | `rectangle` | 136×52 | 8 | 2 |
| 数据库 | `cylinder` | 136×72 | — | 1 |
| 缓存 | `rectangle` | 136×52 | 8 | 1 |
| 队列 | `queue` | 136×52 | — | 1 |
| 客户端/外部 | `rectangle` | 136×52 | 8 | 1 |
| 分区/边界 | 容器 | 自适应 | 12 | 1，虚线 4 |

- 同层级节点同宽高（沿用 README 规则），不放大节点表示强调。
- 字号：节点 16 粗体；连线标签 14 常规；强调边标签 14 粗体；分区标题 13。
- `stroke-width` 只能是整数（D2 限制）。

### 3.3 连线语义

| class | 线型 | 颜色 | 粗细 | 含义 |
|---|---|---|---|---|
| `req` | 实线 | ink | 2 | 请求、调用 |
| `res` | 虚线 4 | ink | 2 | 响应、确认 |
| `async` | 虚线 6 | async | 2 | 异步投递、事件 |
| `opt` | 虚线 2 | muted | 2 | 偶发、旁路、可选 |
| `fail` | 虚线 3 | fail | 2 | 拒绝、超时、冲突 |
| `hot` | 叠加 | hot / hot-text | 3 | 本帧主角；与上面任一组合：`class: [req; hot]` |
| `past` | 叠加 | past | 2 | 累积帧里的旧步骤；`class: [req; past]` |

- 连线保持正交、`border-radius: 0`（README 现有规则）。
- `hot` 与 `past` 互斥；`fail` 不叠 `hot`（自带强调）。

### 3.4 文字

- 节点：**只用英文**（用户已确认），单行技术名，≤ 16 字符。例：`Client`、`Edge + LB`、`Shorten`、`Mapping Store`、`S1 · ep7`、`Hold API`、`Primary DB`。中文含义由帧标题和图注承担（它们本来就是双语）。
- 连线标签：单行，≤ 18 字符，英文动词/协议/状态码。例：`POST /v1/links`、`400 malformed`、`Commit`、`201 HELD`、`Read · ep7`、`Snapshot (10,25]`。
- 禁止 `中文 / English` 并列、禁止 `\n` 两行标签。
- 标签缩短不得丢掉技术要素（键、epoch、状态码、条件）；丢不下就把细节移到图注，并在交接说明里列出。

### 3.5 帧内强调

- 每帧先回答"这一帧新增了什么"：新增的边加 `hot`，新出场的节点用 `focus`（若它是本帧主角）。
- 累积帧（后一帧包含前一帧内容）：前面帧已讲过的边加 `past`。
- 尚未出场但后续会出现的节点：本帧就放上，用 `ghost`，保证位置不跳。

## 4. 图型选择

按"这一帧要讲的问题"选型，不按习惯。

| 要讲的问题 | 图型 | D2 写法 | 禁忌 |
|---|---|---|---|
| 先后、确认时机、超时、重试、幂等、并发竞争 | 时序图 | `shape: sequence_diagram`；≤4 参与方、≤6 条消息 | 用时序图画架构总览 |
| 职责划分、请求路径、架构总览、组件演进 | 组件图 | `grid-columns`/`grid-rows` 固定格位，左→右主路径 | ELK 自由布局导致帧间重排 |
| 读写路径对比、正常/降级对比 | 双泳道组件图 | 两行 grid：上行写路径、下行读路径 | 两条路径混在一团 |
| 状态流转（订单、hold、选主、迁移阶段） | 状态图 | `direction: right`，状态用圆角 `rectangle`，边标签写触发条件 | 用时序图表达状态 |
| 流水线、事件流 | 流水线图 | 一行 grid：Producer → `queue` → Consumer → Store | 箭头回绕 |
| 数据归属、分片、哈希、副本放置、库存格子 | 格子图 | 内联 SVG（`hash-chart`、`stock-board`），改用 `--dg-*` 令牌 | 硬编码十六进制 |
| 容量估算、延迟、数量对比 | 表格或条形 | 内联 SVG 或 HTML 表格 | 塞进 D2 |
| 故障、分区 | 与正常帧同一张图叠加 | 同布局，故障边 `fail`，失效节点加 `ghost` | 换一张新布局 |

一组图（一个 `figure.deck`）优先只用一种图型；教学上确需换型时，画布尺寸仍须统一（§5）。

## 5. 帧间稳定

1. **同组固定参与方**：同组时序帧都声明同一组参与方、同一顺序；本帧不参与的用 `ghost`。组件帧都声明全组所有节点、同一格位；未出场的用 `ghost`。
2. **同组统一画布**：生成后取本组各帧产物根 `viewBox` 的最大宽 `W`、最大高 `H`。本组每帧外层 `<svg class="board">` 写 `viewBox="0 0 W H"`、`style="--drawing-width:W"`；内部两个 `<image>` 写各自产物的真实 `width`/`height`（不再写 `100%`），`x = (W − w) / 2`、`y = 0`。
3. **尺寸目标**：`W ≤ 760`，`H ≤ 560`。超了先缩标签、减节点间距，再考虑拆行；仍超则在交接说明里报出原因。
4. **时序帧对齐**：同组时序帧的产物宽度必须相等（参与方 x 坐标一致）。不等通常是某条标签过长撑开了间距，缩短它。

## 6. 实施步骤

### 6.1 构建：`tools/diagrams/build.mjs`

- 源文件首行为 `# style: v2` 时：
  - 先对**原始源码**做现有禁用项检查（保持不变）。
  - 再额外拒绝：任何 `#RRGGBB`/`#RRGGBBAA` 色值、`linear-gradient`、`classes:` 块、`font-size`、`stroke-width`。v2 源只写结构、标签、`class`、`shape`、`width`/`height`、grid 参数。
  - 编译前把 `tools/diagrams/style.<theme>.d2` 的内容前置到源码，写入临时文件再编译。
- 无该首行的源文件：行为完全不变。
- `config.json` 不改；主题 ID 仍为 104/200（被 `theme-overrides` 覆盖）。
- `--check` 同样走前置逻辑。

### 6.2 样式文件：`tools/diagrams/style.parchment.d2`、`style.dracula.d2`

两份结构相同、只换色值（取 §3.1），实际取值以这两个文件为准。下面是首版浅色骨架，用来说明结构；浅色第二版另给普通节点加了 `shadow: true`：

```d2
vars: {
  d2-config: {
    theme-overrides: {
      N1: "#28282B"
      N2: "#66615C"
      N3: "#66615C"
      N4: "#C4B7A9"
      N5: "#CFC5B9"
      N6: "#E6DED3"
      N7: "#FBF5EC"
      B1: "#4A4540"
      B2: "#C4B7A9"
      B3: "#CFC5B9"
      B4: "#F4EEE4"
      B5: "#FFFDFA"
      B6: "#FFFDFA"
      AA2: "#4A4540"
      AA4: "#F4EEE4"
      AA5: "#FFFDFA"
      AB4: "#F4EEE4"
      AB5: "#FFFDFA"
    }
  }
}
style.fill: transparent
classes: {
  node: {width: 136; height: 52; style: {fill: "#FFFDFA"; stroke: "#C4B7A9"; stroke-width: 1; border-radius: 8; font-color: "#28282B"; font-size: 16; bold: true}}
  focus: {style: {fill: "#F9EEE2"; stroke: "#ED6635"; stroke-width: 2}}
  ext: {style: {fill: "#F4EEE4"}}
  store: {height: 72; shape: cylinder; style: {fill: "#EAF0F3"; stroke: "#466B85"}}
  cache: {style: {fill: "#EAF0F3"; stroke: "#466B85"}}
  queue: {shape: queue; style: {fill: "#EFEBF7"; stroke: "#6D5BA8"}}
  candidate: {style: {fill: "#FBF5EC"; stroke: "#ED6635"; stroke-dash: 4}}
  ghost: {style: {fill: "#FBF5EC"; stroke: "#CFC5B9"; stroke-dash: 4; font-color: "#B4ACA3"; bold: false}}
  gate: {style: {fill: "#EAF0F3"; stroke: "#466B85"; stroke-width: 2}}
  deny: {style: {fill: "#FBF5EC"; stroke: "#9F1239"; stroke-dash: 4; font-color: "#9F1239"}}
  zone: {style: {fill: "transparent"; stroke: "#C4B7A9"; stroke-dash: 4; border-radius: 12; font-color: "#66615C"; font-size: 13; bold: false}}
  span: {style: {fill: "#FFFDFA"; stroke: "#C4B7A9"}}
  span-focus: {style: {fill: "#F9EEE2"; stroke: "#ED6635"}}
  req: {style: {stroke: "#4A4540"; stroke-width: 2; border-radius: 0; font-size: 14; font-color: "#66615C"; italic: false}}
  res: {style: {stroke: "#4A4540"; stroke-width: 2; stroke-dash: 4; border-radius: 0; font-size: 14; font-color: "#66615C"; italic: false}}
  async: {style: {stroke: "#6D5BA8"; stroke-width: 2; stroke-dash: 6; border-radius: 0; font-size: 14; font-color: "#66615C"; italic: false}}
  opt: {style: {stroke: "#66615C"; stroke-width: 2; stroke-dash: 2; border-radius: 0; font-size: 14; font-color: "#66615C"; italic: false}}
  fail: {style: {stroke: "#9F1239"; stroke-width: 2; stroke-dash: 3; border-radius: 0; font-size: 14; font-color: "#9F1239"; bold: true; italic: false}}
  hot: {style: {stroke: "#ED6635"; stroke-width: 3; font-color: "#A53C15"; bold: true}}
  past: {style: {stroke: "#CFC5B9"; font-color: "#B4ACA3"}}
}
```

- 用法：节点 `class: [node; focus]`、`class: [node; store]`、`class: [node; ghost]`；决策流程的判断点 `class: [node; gate]`、拒绝结果 `class: [node; deny]`；边 `class: [req; hot]`、`class: [res; past]`。
- `theme-overrides` 各键对应的实际部位（生命线、连线标签底、默认文字）由执行者用一张测试图核对，必要时调整 N/B 映射，但最终颜色只能取自 §3.1。
- 已验证：D2 0.7.1 接受前置的 `vars.d2-config.theme-overrides`，双引号字符串内的 `${var}` 可替换；`stroke-width` 必须为整数。

### 6.3 CSS：`assets/css/field-guide.css`

- `:root` 与 `[data-theme="dracula"]` 各加 §3.1 全部 `--dg-*` 令牌（`R G B` 写法）。
- 新增仅对试点生效的缩放规则（不改现有 `.d2-deck .plot .board` 规则，避免影响未迁移章节）：

```css
.d2-deck.dg-v2 .plot .board {
  width: max(calc(var(--drawing-width) * .9px), min(100%, calc(var(--drawing-width) * 1px)));
}
```

  含义：桌面放得下就 1:1；放不下按容器缩，最小 0.9，再小则图框内横滚。

### 6.4 章内样式：`chapters/ch05.html`、`chapters/ch21.html` 的 `<style>`

- `.hash-chart .hc-*`、`#ch21 .stock-board .*` 中所有十六进制色值替换为 `rgb(var(--dg-*))`。映射：
  - 米色格（`hc-owner`、`free-unit`）→ 底 `--dg-node`、边 `--dg-node-line`
  - 灰紫格（`hc-index`、`side-unit`）→ 底 `--dg-ext`、边 `--dg-node-line`
  - 藏蓝实心（`hc-mark`、`hc-dot`、`booked-unit`）→ 底 `--dg-store-soft`、边 `--dg-store`
  - 铁锈红实心（`held-unit`）→ 底 `--dg-hot-soft`、边 `--dg-hot`
  - 指针/强调线（`hc-pointer`、`hc-open` 描边）→ `--dg-hot`
  - 连线（`hc-line`、`guide`）→ `--dg-ink` / `--dg-past`
  - 错误（`error-unit`）→ `--dg-fail`
  - 白字 `.hc-inverse`、`.inverse` → `--dg-text`（底已改浅，不再用白字）
- 字号：`hc-text`/`key` 22→18，`hc-meta`/`kicker` 18→14，`number` 28→22；描边 ≥3 的改为 2。
- 只改色值、字号、描边；不动 SVG 几何和元素。

### 6.5 试点图组

每组：把相关 `.d2` 首行改为 `# style: v2`（原注释行下移为第二行）、删 `classes:` 块与所有色值、按 §3–§5 改写；`figure.deck.d2-deck` 加 class `dg-v2`；重建；按 §5.2 改外层 `viewBox` 与 `<image>` 尺寸。

**A. Ch09 第 1 组**（`d1s1`–`d1s5`，创建/跳转架构）

- `d1s1`、`d1s2` 时序图，参与方固定为 `Client`(ext)、`Edge + LB`、`Shorten`(focus)、`Mapping Store`(store)。`d1s1` 中 Mapping Store 为 `ghost`。
  - `d1s1`：两条 400 返回为 `fail`；请求边 `req`。
  - `d1s2`：`Commit` 与 `Committed` 加 `hot`；其余 `req`/`res`。
- `d1s3`–`d1s5` 组件图，全部 10 个节点从 `d1s3` 起就放在固定 grid 格位，未出场为 `ghost`。建议格位（3 行 × 4 列，空格用透明占位，沿用 Ch21 `gap_*` 写法）：
  - 行 1：`Client` · `Edge + LB` · `Shorten` · `ID Allocator`
  - 行 2：空 · 空 · `Redirect` · `Mapping Store`
  - 行 3：空 · `Click Stream` · `Analytics` · `Click Store`
  - `Redis` 放行 2 第 2 列或按实际走线调整，但三帧必须同一格位。
  - `d1s3`：分流两条边 + Commit + 查 Redis/回源为 `hot`；Allocator 与点击流链路为 `ghost`。
  - `d1s4`：`Refill only` 为 `[opt; hot]`，其余旧边 `past`。
  - `d1s5`：点击流三条边 `[async; hot]`/`[req; hot]`，其余旧边 `past`。

**B. Ch21 第 1 组**（`d1s1`、`d1s2`、内联 `d1s3`、`d1s4`、`d1s5`，预占与幂等）

- 时序帧 `d1s1`/`d1s2`/`d1s5` 参与方固定：`Guest`(ext)、`Hold API`(focus)、`Primary DB`(store)。
  - `d1s1`：`Allocate in one TX` 与 `COMMIT` 为 `hot`。
  - `d1s2`：前半（同键重试→原回执）`req`/`res`，后半冲突两条为 `fail`，`Check digest` 为 `hot`。8 条消息，标签全部单行以压低高度。
  - `d1s5`：`Allocate if free ≥ 1` 为 `hot`，`0 rows`、`Sold out` 为 `fail`。
- `d1s3` 内联 `stock-board`：只按 §6.4 换令牌；外层 `viewBox` 与本组统一尺寸一致（内容居中，不改几何）。
- `d1s4` grid 组件图：`Hold API → Primary DB` 为 `[req; hot]`，`Hold API → Read cache` 为 `opt`，`Read cache` 用 `cache`。

**C. Ch05 第 5 组**（`d5s1`–`d5s5`，区间迁移）

- 5 帧时序图，参与方固定：`Client`(ext)、`Router`(focus)、`S1 · ep7`(store)、`S3`。`S3` 在 `d5s1`–`d5s4` 为 `candidate`，`d5s5` 为 `store`，节点名在 `d5s5` 改 `S3 · ep8`。
- `d5s1`：读路径正常 `req`/`res`。
- `d5s2`–`d5s4`：本帧新增的迁移消息（`Snapshot (10,25]`、`Fence + drain`、`Final delta`、`READY` 等）为 `hot` 或 `[transfer→async; hot]`；原 `transfer` 类改用 `async`。
- `d5s5`：`ep7 → ep8` 自调用为 `hot`；ep7 读路径 `past`，ep8 读路径 `req`/`res`。
- 帧宽现为 858–922：缩短标签，目标五帧同宽且 ≤ 760。

### 6.6 文档

`tools/diagrams/README.md` 增加"v2 样式"一节：首行标记、禁止项、class 清单、§3.1 色表链接到本文、§5 画布规则。不写过程记录。

## 7. 验收（全部满足才交接）

| 项 | 标准 |
|---|---|
| 画布统一 | 每个试点组内所有帧外层 `viewBox` 相同 |
| 时序对齐 | 同组时序帧产物宽度相等 |
| 桌面字号 | 1440px 下 `dg-v2` 图显示比例 ≥ 0.94（节点字 ≥ 15px、连线字 ≥ 13px） |
| 空白 | 1440px 下每帧图身占图解区面积 ≥ 60% |
| 强调 | 每帧 `hot` 边 1–2 条（纯失败帧可为 0） |
| 色值 | v2 源无十六进制、无渐变；试点章内 `<style>` 无十六进制 |
| 不变量 | 帧 ID、帧数、标题、图注、`.json` 不变；未迁移 `.d2` 的 `build.mjs --check` 通过 |
| 校验命令 | `node tools/diagrams/build.mjs --check`、`node tools/check.mjs`、`node tools/audit-chapter.mjs ch05 ch09 ch21` 通过 |
| 实页截图 | 每个试点组：1440px 浅色中文、1440px 深色中文、390px 深色英文，逐帧截图；390px 必须用 Playwright `setViewportSize`（Chrome CLI 不可用于手机宽度） |

交接时给出：改动文件清单、每组每帧的 `W×H`、截图路径、所有缩短标签时被移入图注或删掉的技术要素（应为空，若不为空逐条列出）。

## 8. 禁止

- 不扩大到其他章节、其他图组、首页、播放器 JS。
- 不改技术内容、不新增边/节点（`ghost` 占位的节点必须是本组其他帧里真实存在的节点）。
- 不用渐变、发光、动画、图标、图片；阴影只用 §3.1 规定的浅色节点轻阴影。
- 不改现有全局 `.board` / `.d2-deck .plot .board` 规则（推广阶段再议）。
- 不整文件重排 HTML/JSON；不重新生成 `tools/validation-baseline.json`。
- 不提交、不推送、不部署。

## 9. 推广（用户认可试点后另行授权）

全站规模：45 章、276 组图、930 个 D2 帧、481 个内联 SVG 帧、28 章的章内 `<style>` 含硬编码色值。逐帧改写是主要工作量，必须先上工具、再分批。试点中用户提出的修改先回写本文 §3–§5，再推广。

1. **先做工具**（一次性，单人完成并经非作者复核）：
   - `tools/diagrams/sync-deck.mjs`：读取 `dg-v2` 图组各帧产物尺寸，自动写外层 `viewBox`、`--drawing-width`、`<image>` 宽高与 `x`，只改这些属性；带 `--check`。
   - `build.mjs` v2 检查扩展：节点/连线标签长度、禁止 `\n` 与 ` / ` 双语、同组时序帧宽度相等、每帧 `hot` 边数 ≤ 2。
2. **全局令牌**（纯 CSS，一次完成）：`.board` 内联图的 `.box/.store/.cache/.queue/.wire/.head/.label/.sub` 等改用 `--dg-*`；28 章章内 `<style>` 按 §6.4 映射换色值。之后整站内联图与 D2 同色。
3. **样板批**：选 3 章、覆盖时序/组件/状态/格子四种图型，迁完给用户看实页，确认规范无需再改。
4. **分批迁移**：每批 6–8 章，一章一位作者，非作者只读复核，返修回原作者（沿用 `AGENTS.md` 分工）。每章交接：每组 `W×H`、超出 760×560 的组及原因、被移入图注的技术要素（应为空）。
5. **收尾**：全部迁完后，把 `.dg-v2` 缩放并入 `.d2-deck .plot .board`，删除 `.dg-v2`、非 v2 构建分支与旧色值；`build.mjs --check` 全量通过。
6. **不在推广范围**：旧版 JSON `body`/`bodyEn` 内的 D2 代码块（另一条渲染路径），需要时单独立项。
