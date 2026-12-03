# zoxide.org 小额付费资料设计方案

日期：2026-12-03  
状态：草案（待确认后实施）  
定位依据：[PRODUCT.md](../PRODUCT.md) · [DESIGN.md](../DESIGN.md) · [第三次 AdSense 拒审调查](adsense-third-rejection-2026-11-26.md)

---

## 1. 产品定位与核心原则

### 不做什么
- **不做「zoxide 速查表 PDF」或「付费版教程」**：zoxide 核心命令少，免费 README 和 AI 几秒能查到，开发者不会为免费文档付费。
- **不锁免费内容**：现有教程、生成器、Doctor、排名模拟器继续 100% 免费，不截断正文，不放弹窗，避免伤害搜索停留和后续 AdSense 审核。
- **不冒充官方**：严禁使用 `Official`、`zoxide Pro` 等暗示官方授权的命名。

### 做什么
**产品名称**：**Terminal Navigation Starter Kit**  
**副标题**：*Tested modular dotfiles & workflows for `zoxide` + `fzf` + `eza` + `bat` across macOS, Ubuntu/WSL, and Windows PowerShell 7.*  
**独立声明**：*Independent configuration kit by Jacky Jian (zoxide.org). Not affiliated with `ajeetdsouza/zoxide`. All upstream CLI tools remain free and open source.*

**解决的真实痛点**：  
访客搜 `zoxide install` / `zoxide fzf` 时，正处在「顺手升级终端效率环境」的时间窗口。单工具文档都很全，但把 `zoxide`、`fzf`、`eza`、`bat`、`fd`、`ripgrep` 接在一起，同时做到**不覆盖原有配置文件、不和 Oh My Zsh / Starship / `compinit` 冲突、不拖慢 Shell 冷启动、跨 macOS / Ubuntu(WSL) / PowerShell 7 行为一致**，自己折腾往往要 2–4 小时。本产品卖的是**已通过干净环境 CI 实测的模块化成品配置、安全安装/回滚脚本和实战工作流**。

---

## 2. 无退货策略与「买前全透明」信任机制

因为数字源码/脚本一经下载即可完整获取，**本产品不提供退款（All sales are final）**。

在无退款前提下，消除开发者「怕买到水货」顾虑的唯一方式，是**把买前不确定性降到零**：

1. **公开完整目录树**：购买页直接展示 `.zip` 里的每一个文件名和作用，不搞神秘感。
2. **公开 2 个完整免费样本**：直接在 `/kit` 页面贴出 2 个未删减的真实模块源码（例如 `10-zoxide.zsh` 和 `20-fzf-preview.zsh`），读者可以当场复制跑通，亲眼判断代码质量。
3. **公开实测范围与限制**：沿用本站 `TestReceipt` 规则，明确写出实测过的系统、Shell、工具版本号和实测日期；没测过的环境明确标 `Not tested yet`，绝不夸大。
4. **明确「包含 / 不包含」边界**：写清不负责替代上游软件客服，也不承诺自动兼容用户高度魔改的私有 dotfiles。
5. **用「实测环境 Bug 修复承诺」替代退款**：如果脚本在标明「Tested」的环境里跑不通，买家发来 `verify` 脚本输出，站长免费修好并推送更新包。

**结算按钮上方固定文案（英文）**：
> **Digital download — all sales are final (no refunds).**  
> You get immediate access to all unencrypted config files and scripts. Please inspect the full file list, supported environments, and free sample scripts above before buying. If anything fails on a listed tested environment, email me with your verification log and I will fix it.

*(注：使用 Stripe Checkout / Payment Link 时，开启「收集账单地址 / Terms of Service 勾选」并在结账页展示明确的数字商品即时交付不退款说明，合规处理欧盟/英国数字商品撤销权与拒付风险。)*

---

## 3. 交付物清单（v1.0 MVP 范围）

交付格式：一个干净的压缩包 `terminal-nav-kit-v1.0.0.zip`（纯文本配置 + Shell/PS1 脚本 + Markdown 文档，不做锁死排版的花哨 PDF）。

### 3.1 v1.0 实测覆盖矩阵（只写跑通的）

复用仓库现有的 `.ci/evidence/` 和 `.ci/windows/` 测试脚手架，先打透 3 个最高流量环境：

| 平台 | Shell | 包管理 | v1.0 状态要求 |
|---|---|---|---|
| macOS (Apple Silicon / Intel) | `zsh` | Homebrew | 必须 CI 实测通过后才发货 |
| Ubuntu 24.04 / WSL | `bash`、`zsh` | `apt` + 官方脚本 | 必须容器实测通过；WSL 单独标明实测范围 |
| Windows 11 | `PowerShell 7` | `winget` / `scoop` | 必须本机实测通过（区分基本初始化与 fzf 交互） |
| `fish` / Arch / NixOS | — | — | v1.0 暂不标 Tested，作为后续迭代或明确标注 `Experimental / Not in v1.0` |

### 3.2 压缩包目录结构

```text
terminal-nav-kit-v1.0.0/
├── README.md                        # 5 分钟上手、模块化接入说明、安全回滚说明
├── VERIFIED.md                      # CI 实测环境清单、工具版本、冷启动耗时复现命令
├── shells/
│   ├── zsh/
│   │   ├── loader.zsh               # 单行 source 入口（不覆盖用户现有 .zshrc）
│   │   ├── 00-path.zsh              # PATH 条件补齐（避免 ~/.local/bin 缺失）
│   │   ├── 10-zoxide.zsh            # 初始化、compinit 顺序保护、环境变量
│   │   ├── 20-fzf-preview.zsh       # zi 集成 fzf + eza/tree 目录预览 + 键位绑定
│   │   └── 30-workflows.zsh         # 实用跳转函数集合
│   ├── bash/
│   │   ├── loader.sh
│   │   ├── 00-path.sh
│   │   ├── 10-zoxide.sh
│   │   ├── 20-fzf-preview.sh
│   │   └── 30-workflows.sh
│   └── powershell/
│       ├── loader.ps1               # 单行 dot-source 入口（不覆盖原 $PROFILE）
│       ├── 10-zoxide.ps1            # 正确处理 Alias/Function 差异与初始化顺序
│       ├── 20-fzf-preview.ps1       # PSFzf / fzf + eza 预览配置
│       └── 30-workflows.ps1
├── workflows/                       # 10–12 个单场景实战配方（每篇含代码 + 原理 + 边界）
│   ├── 01-zi-eza-bat-preview.md     # zi 右侧彩色目录树与文件预览
│   ├── 02-jump-and-open-editor.md   # z 跳转后一键打开 VS Code / Cursor / Neovim
│   ├── 03-tmux-project-switcher.md  # zoxide + fzf + tmux 一键切换项目 session
│   ├── 04-git-root-jump.md          # 结合 git 仓库根目录快速跳转
│   ├── 05-isolated-databases.md     # 用 _ZO_DATA_DIR 隔离工作/个人目录权重
│   ├── 06-safe-cd-replacement.md    # 安全启用 --cmd cd 且不破坏脚本的方法
│   ├── 07-sync-db-across-machines.md# 跨电脑导出、导入、合并 zoxide 数据库
│   └── 08-startup-speed-tuning.md   # 避免 Shell 启动变慢的延迟加载与测量方法
├── scripts/
│   ├── install-deps-macos.sh        # 检查并安装缺失依赖（支持 --dry-run）
│   ├── install-deps-ubuntu.sh       # Ubuntu/WSL 依赖安装（支持 --dry-run）
│   ├── install-deps-windows.ps1     # Windows 依赖安装（支持 -WhatIf）
│   ├── apply-safe.sh / .ps1         # 自动带时间戳备份原配置文件，只追加单行 loader
│   ├── rollback.sh / .ps1           # 一键还原到接入前状态
│   ├── verify-kit.sh / .ps1         # 真实验证（非同名子目录假阳性），检查命令与 fzf
│   └── bench-startup.sh / .ps1      # 连续测量 10 次 Shell 冷启动耗时
└── troubleshooting/
    ├── init-order-conflicts.md      # Oh My Zsh / Starship / Powerlevel10k / compinit 顺序坑
    ├── wsl-and-path-pitfalls.md     # WSL 跨盘符慢、PATH 未继承修复
    └── windows-powershell-alias.md  # PowerShell 5 vs 7、Alias 冲突排查
```

**最关键的工程卖点**：`apply-safe` 脚本**绝不覆盖用户的 `.zshrc` / `.bashrc` / `$PROFILE`**，只先备份原文件，再在末尾加 1 行带标记注释的 `source` 入口；不想用了执行 `rollback` 立刻干干净净复原。

---

## 4. 定价、收款与语言策略

| 维度 | 决策 | 理由 |
|---|---|---|
| **语言** | **v1.0 仅做英文版** | 英文页流量占大头，且美/德/日/英开发者对英文技术工具包接受度高；2,000 月访问下维护三语 ROI 太低 |
| **定价** | **\$9 首发价（v1.0）→ \$12 常规价** | 一次性买断（包含 v1.x 小版本更新）。\$9 处于欧美/日本开发者冲动消费线内，且不被手续费吃掉太多 |
| **退款政策** | **不提供退款（Digital product, all sales final）** | 通过免费样本、完整文件列表、CI 实测表和实测环境 Bug 修复承诺建立信任 |
| **收款平台** | **Stripe（Payment Link + Checkout Session 验单交付）** | 开发者信任度极高、手续费更低（约 2.9% + \$0.30）、支持信用卡 / Apple Pay / Google Pay / Link；由 Stripe 新建独立的 `zoxide` 项目/沙箱与线上商品收款，支付成功后回跳 `https://zoxide.org/kit/success/?session_id={CHECKOUT_SESSION_ID}`，由站内 `/api/kit/download` 实时调 Stripe API 校验 `payment_status === 'paid'` 后下发私有压缩包（不暴露在 `public/` 目录，无需额外数据库） |

---

## 5. 站内入口布局与视觉规范

严格遵守 [DESIGN.md](../DESIGN.md) 的「线路图」设计系统：
- **配色与质感**：浅色底（`--background` `#f7f8fa`）、白色纸卡片（`--paper` `#ffffff`）、海军蓝文字（`--ink` `#14213d`）、`--rule` `#dfe3ea` 边框；**禁止渐变、禁止发光、禁止玻璃拟态、禁止营销大红按钮、禁止虚假倒计时**。
- **线路色克制使用**：只在 Shell 标签/切换栏使用 `--line-zsh`、`--line-bash`、`--line-powershell`。
- **与 RackNerd 严格隔离**：Linux 安装页文末若保留 RackNerd，就不叠放付费包卡片；避免同一页面出现两套变现导流。

### 5.1 站内导流入口（仅放 4 个高意图英文页文末）

绝不放在工具控件旁边，绝不放在首屏，全部放在**读者拿到免费命令之后**的文末位置：

1. `/`（英文首页，28 天 424 点击）—— 放在配置生成器与验证完成之后的 `Next step` 区块
2. `/tutorials/fzf-integration`（65 点击）—— **最高意图匹配页**
3. `/tutorials/install-macos`（67 点击）—— macOS 开发者付费意愿最高
4. `/blog/zoxide-commands`（67 点击）或 `/tutorials/advanced-config`

*(中、日文页在验证期先不挂入口，保持界面干净。)*

### 5.2 文末导流卡片文案草稿（`KitCallout` 组件）

- **标题**：`Want the full zoxide + fzf + eza + bat setup without spending an afternoon wiring it?`
- **正文**：`I packaged my CI-tested modular configs, fzf preview workflows, and safe backup/rollback scripts for macOS (zsh), Ubuntu/WSL (bash & zsh), and Windows PowerShell 7.`
- **轻量元数据行**：`One-time $9 · Plain text configs & scripts · Inspect free samples before buying`
- **主按钮**：`Inspect the Kit & Free Samples →`（跳转到站内 `/kit`，而不是直接甩给外部收银台）

---

## 6. 落地页 `/kit` 结构设计（英文）

`/kit` 是独立、干净、工程师风格的详情页，核心目标不是「忽悠下单」，而是让有需要的开发者在 60 秒内确认「值不值 \$9、适不适合自己」。

1. **首屏（Hero）**
   - 明确身份：`Independent kit by Jacky Jian · Built for zoxide.org readers`
   - 标题：`Terminal Navigation Starter Kit`
   - 副标题：一句话讲清跨平台模块化配置 + 安全接入/回滚 + 实测无冲突
   - 价格与主按钮：`Get v1.0 — $9 (one-time)` + 次按钮：`Read free sample configs ↓`
   - 1 张真实终端效果截图/短 GIF（展示 `zi` 模糊搜索 + 右侧目录预览）
2. **免费样本区（Free Samples — 买前验货核心）**
   - 用站点现有的深色 `CommandBlock`（JetBrains Mono，关闭连字，常驻复制按钮）展示 2 个真实文件：
     - Tab 1：`10-zoxide.zsh`（完整可运行代码）
     - Tab 2：`20-fzf-preview.zsh`（完整的 `zi` + `eza`/`bat` 预览片段）
   - 说明：`Copy and test these right now. The kit includes all modules, bash/PowerShell equivalents, 8 workflow guides, and safe install/rollback scripts.`
3. **完整目录树（What's Inside）**
   - 展示第 3.2 节的完整文件树 + 每个目录一句话说明。
4. **实测回执表（Tested Environments）**
   - 复用本站 `TestReceipt` 视觉语言，列出每个平台的实测 OS 版本、Shell 版本、zoxide/fzf 版本和实测日期；明确标出哪些环境不在 v1.0 实测范围内。
5. **边界说明（Who this is for / Not for）**
   - **Good fit**：刚装完 zoxide，想一次配齐 fzf 预览、现代 CLI 组合和跨设备配置，不想花几小时排 `compinit`/PATH/Alias 冲突的人。
   - **Skip this if**：只需要基础 `z` 命令（本站免费教程已全部覆盖）、已经维护着成熟的私有 dotfiles 仓库、或主要使用 v1.0 未测试的冷门 Shell。
6. **购买卡片 + 无退款说明（Pricing & Terms）**
   - `$9 one-time`（v1.0 首发价，含 v1.x 维护更新）
   - 醒目但不刺眼的无退款透明声明（见第 2 节）
   - `Buy with Stripe ($9)` 按钮（跳转至 Stripe Payment Link，支付完成回跳 `/kit/success/?session_id={CHECKOUT_SESSION_ID}` 自动解锁下载）
7. **精简 FAQ（4 条）**
   - 会覆盖我现有的 `.zshrc` / `$PROFILE` 吗？（不会，备份 + 单行 `source` + 一键回滚）
   - 和官方 zoxide 是什么关系？（独立个人配置包，上游工具完全免费开源）
   - 可以退款吗？（数字源码即时交付，不退款；买前请看完整目录和免费样本；实测环境遇 Bug 免费修复）
   - 后续更新和重下怎么拿？（支付成功页的下载链接可收藏重复下载；如丢失链接，凭 Stripe 收据邮件里的邮箱或会话号发邮件补发）

---

## 7. 执行顺序与低成本验证计划

### 前置与落地顺序
1. **代码与产品包落地（本次完成）**：
   - 生成完整的 `kit/terminal-nav-kit/` 源码包及打包脚本（编译为私有服务端模块，绝不放入 `public/`）。
   - 上线 `/kit` 落地页、`/kit/success` 验单下载页、`/api/kit/download` Stripe 实时验单接口，以及 4 个英文高点击页文末的 `KitCallout` 卡片。
2. **Stripe 收款接入（本次通过 ego-browser 完成）**：
   - 登录 Stripe 控制台，新建/切换到 `zoxide` 项目。
   - 创建商品 `Terminal Navigation Starter Kit (v1.0)`（\$9 USD 一次性付款）与 Payment Link，配置支付后重定向至 `https://zoxide.org/kit/success/?session_id={CHECKOUT_SESSION_ID}`。
   - 将 Payment Link 写入环境变量/站点配置，并将只读校验所需的 `STRIPE_SECRET_KEY`（推荐使用最小权限 Restricted Key：仅授予 `Checkout Sessions: Read`）配置到 Cloudflare Worker Secret。
3. **持续维护提醒**：[adsense-third-rejection-2026-11-26.md](adsense-third-rejection-2026-11-26.md) 中排查出的首页 3 处实测偏差仍应尽早修复，确保免费页信任底座稳固。

### 观测指标（只看 3 个硬数字）
1. **文末卡片点击率（4 个页面 → `/kit`）**：如果 1,500+ 访问下点击率 `< 0.8%`（不足 12 人点进去），说明当前流量几乎只装完就走，需要换钩子或调整展示位置。
2. **去结算点击率（`/kit` → Stripe Checkout）**：看详情页和免费样本能否打动人。
3. **真实成单数**：在月访问 2,000 体量下，只要每月稳定出 **2–4 单（\$18–\$36）**，就已跑赢当前阶段的其他变现方式，值得继续补齐 `fish` 支持和更多工作流配方。
