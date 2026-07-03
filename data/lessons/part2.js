/* ===========================================
   第二篇：安装与配置
   8 节完整内容 - 模板：参考 part1.js
   =========================================== */

window.PART2 = [
  // ========== L1: 安装前要准备什么 ==========
  {
    id: 'p2-l1',
    title: '安装前要准备什么',
    subtitle: '账号 / 系统 / 软件 / 项目目录 / 安全意识，5 件事一样都不能少',
    learn: `
## 安装前要准备的 5 件事

### 1. 账号准备
- ChatGPT 账号（能正常访问 ChatGPT / OpenAI 服务）
- 选择当前包含 Codex 的 ChatGPT 套餐（套餐名称、额度会变，以官方为准）

### 2. 系统准备

| 形态 | 适合谁 | 需要准备 |
|---|---|---|
| Codex App（桌面） | 小白、要图形界面 | Windows 或 macOS |
| Codex CLI | 懂终端的人 | 终端、Git、项目环境 |
| Codex IDE Extension | VS Code / Cursor / Windsurf 用户 | 编辑器 + 插件 |
| Codex Web / Cloud | 想让 Codex 远程处理 GitHub | GitHub 仓库 |

### 3. 软件工具准备

| 工具 | 作用 |
|---|---|
| **Git** | 让 Codex 看代码变更、生成 diff、回滚修改 |
| **VS Code / Cursor** | 方便查看和编辑代码 |
| **终端** | Windows 用 PowerShell；Mac 用 Terminal |
| **浏览器** | 登录 ChatGPT / OpenAI / GitHub |
| **Node.js** | 做网页、前端、Next.js、Vite 项目常用 |
| **Python** | 做脚本、自动化、数据处理常用 |
| **GitHub 账号** | 用 Codex Cloud 或推送代码时需要 |
| **Codex App** | 桌面版 |
| **Codex CLI** | 命令行版 |

### 4. 项目目录准备

Codex 不是聊天工具，它需要进入一个**具体项目目录**工作。

建议提前建一个专门的练习目录，比如：
\`\`\`
D:\AI-Codex-Projects
├── hello-web
├── ai-tools-page
├── xiaohongshu-cover-tool
└── landing-page-demo
\`\`\`

不要一开始就让 Codex 操作你最真实的项目，先用练习项目熟悉它。

### 5. 权限与安全准备

| 注意点 | 建议 |
|---|---|
| 不要直接放重要文件 | 先用测试项目 |
| 不要把密码/API Key 写在代码里 | 用 .env 文件，避免上传 |
| 操作前先 Git 提交 | 方便回滚 |
| 看清 Codex 要执行的命令 | 不懂的命令先问它解释 |
| 不要给它整个 C 盘权限 | 只选择具体项目文件夹 |

**强烈推荐**：每个项目先初始化 Git
\`\`\`bash
git init
git add .
git commit -m "initial commit"
\`\`\`

这样 Codex 改坏了也能回退。
`,

    feynman: `
### 💡 想象一下：装 Codex 之前你要做 5 件事

| 准备 | 类比 | 没准备会怎样 |
|---|---|---|
| 账号 | 入职前要身份证 | 没法"刷卡进公司" |
| 系统 | 看看工位够不够大 | 装不上或装完跑不动 |
| 软件工具 | 准备好电脑、桌椅、Wi-Fi | 用起来各种报错 |
| 项目目录 | 找到自己负责的工地 | 进错地方乱改文件 |
| 权限安全 | 戴好安全帽、划好作业区 | 改错文件回不去 |

**5 件事的共同特点**：装 Codex 之前先做准备，而不是装完再说。
`,

    quiz: [
      {
        q: '为什么每个项目要先初始化 Git？',
        options: [
          'Git 速度更快',
          'Codex 必须有 Git 才能跑',
          'Codex 改坏了可以回退',
          'Git 比 Codex 强'
        ],
        answer: 2,
        explain: '原书原话：这样 Codex 改坏了也可以回退。'
      },
      {
        q: '下面哪个工具在橙皮书中被建议"先准备"？',
        options: ['Photoshop', 'Git', 'Premiere', 'Figma'],
        answer: 1,
        explain: 'Git 让 Codex 能看代码变更、生成 diff、回滚修改——是核心必备。'
      },
      {
        q: 'API Key 应该写在哪里？',
        options: ['代码里', '.env 文件', 'README 里', '截图发群里'],
        answer: 1,
        explain: '原书原话：用 .env 文件，并避免上传。代码、README、截图都不安全。'
      }
    ],

    prompt: {
      scenario: `**场景**：你朋友是个产品经理，想装 Codex 但完全没装过任何开发工具。

请你写一段 prompt 让 Codex 帮他列一份"Windows 电脑装 Codex 前要做的准备清单"。

要求：
1. 按优先级排序（最重要的先做）
2. 每项标明"为什么需要"和"具体做什么"
3. 给个总预计时间（让朋友心里有底）
4. 标注"必须做"和"可选"`,
      requirements: [
        '按优先级排序',
        '每项含"为什么"和"做什么"',
        '预计总时间',
        '必须 vs 可选的标注'
      ],
      tips: [
        '产品经理不会用 Git，所以"为什么需要 Git"要写人话',
        '"预计时间"必须给具体数字——不能"看情况"',
        '"可选"项不要超过 3 个，否则朋友会乱'
      ],
      example: `请帮我列一份"Windows 电脑装 Codex 前要做的准备清单"，给完全没用过开发工具的产品经理看。

要求：
1. 按优先级排序（最重要先做）
2. 每项标明【为什么需要】【具体做什么】
3. 标注【必须】vs【可选】
4. 最后给个总预计时间

输出格式：
- 表格
- 每项 1 行说明
- 别说"看情况"，给具体数字`
    }
  },

  // ========== L2: Codex App 安装与上手 ==========
  {
    id: 'p2-l2',
    title: 'Codex App 安装与上手（新手首选）',
    subtitle: '5 分钟装好，第一次跑通 Hello Codex',
    learn: `
## Codex App 安装

### macOS 安装

1. 点击电脑左上角的 Apple 图标 → 选择「关于本机」
2. 看芯片：
   - Apple M1/M2/M3/M4 → Apple Silicon 版本
   - Intel Core i5/i7/i9 → Intel 版本
3. 进入 Codex App 官方页面，根据芯片下载对应版本
4. 把 Codex 拖进「应用程序」文件夹
5. 第一次打开：选「打开」

### Windows 安装

1. 打开 Codex App 官方页面
2. 点击 Windows 下载入口
3. 跳转到 Microsoft Store
4. 点击「获取」或「安装」
5. 打开 Codex App

### 第一次打开后的操作流程

1. 登录 ChatGPT
2. 选择一个练习项目目录
3. 新建或选择一个 thread
4. 在任务窗口输入一个简单任务
5. 等 Codex 修改文件
6. 打开 review pane
7. 查看 diff
8. 确认没有问题后再继续修改

### 推荐第一个任务

\`\`\`
请帮我做一个简单网页，要求：
1. 黑色背景
2. 页面中间显示大字 Hello, Codex
3. 字体白色
4. 页面整体水平和垂直居中
5. 只使用 HTML 和 CSS
\`\`\`

这个任务足够简单，适合用来熟悉 Codex App 的基本流程。

### 小白要记住的 6 个概念

| 概念 | 简单理解 |
|---|---|
| **项目目录** | 你公司的地址 |
| **项目列表** | 你公司的项目部门 |
| **thread** | 一个项目部门的员工 |
| **任务窗口** | 给员工下指令的地方 |
| **review pane** | 检查改动的地方 |
| **diff** | 新增和删除的代码对比 |
`,

    feynman: `
### 💡 想象一个公司

- **项目目录 = 公司的地址**（Codex 要去哪个公司干活）
- **项目列表 = 公司里的项目部门**（每个部门对应一个文件夹）
- **thread = 一个员工**（每个员工负责一个任务）
- **任务窗口 = 给他下指令的地方**
- **review pane = 检查作业的地方**（看他改了什么）
- **diff = 改动的红绿对比**（绿=新增，红=删除）

**核心动作**：
1. 选公司（项目目录）
2. 选员工（thread）
3. 下指令（任务窗口）
4. 检查作业（review pane → diff）
`,

    quiz: [
      {
        q: 'Intel Mac 应该下载哪个版本？',
        options: ['Apple Silicon 版本', 'Intel 版本', '任意一个都行', 'Windows 版本'],
        answer: 1,
        explain: '原书原话：Intel Mac 选择 Intel 版本，选错可能导致无法安装或运行不稳定。'
      },
      {
        q: '为什么第一次用 Codex 推荐简单的 Hello Codex 任务？',
        options: [
          'Codex 只能做简单任务',
          '熟悉 Codex App 的基本流程',
          '复杂任务会收费',
          '简单任务模型才支持'
        ],
        answer: 1,
        explain: '原书原话：这个任务足够简单，适合用来熟悉 Codex App 的基本流程。'
      },
      {
        q: '"thread" 在 Codex App 里相当于？',
        options: [
          '一个代码仓库',
          '一个项目部门',
          '一个具体任务对话',
          '一个用户'
        ],
        answer: 2,
        explain: 'thread = 一个项目里的具体任务对话。'
      }
    ],

    prompt: {
      scenario: `**场景**：你想让 Codex 帮你做你的第一个项目——一个个人介绍页。

要求：黑色背景，居中显示你的名字（"马哥"）+ 一句话自我介绍 + 一个简单的"联系我"按钮（不用真的能点）。

请写 prompt，让 Codex 一次性把页面做出来。`,
      requirements: [
        '明确技术栈（HTML + CSS 就够）',
        '列出具体的视觉要求（背景、文字、布局）',
        '限制 Codex 不要引入复杂依赖（React/Vue 不要）',
        '要求完成后告诉你改了哪些文件'
      ],
      tips: [
        '越具体越稳："黑色背景 #000"比"深色背景"清楚',
        '约束很关键——"不要用 React"比"用最简单的"有效',
        '最后要求"列改动文件"能帮你快速 review'
      ],
      example: `请帮我在当前项目目录做一个个人介绍页（只用一个 index.html 就够）。

要求：
1. 黑色背景（#000）
2. 页面水平垂直居中
3. 主标题："马哥"（白色，48px）
4. 副标题："AI 提效实战派，做了 3 年 AI 帮电商提效"（灰色，16px）
5. 一个按钮"联系我"（白底黑字，不需真的能点）
6. 只用 HTML 和 CSS，不要引入任何依赖

完成后告诉我改了哪些文件、几行代码。`
    }
  },

  // ========== L3-L8 占位（继续往下填） ==========
  {
    id: 'p2-l3',
    title: '理解 thread、review pane、diff',
    subtitle: '小白搞懂 3 个核心概念，能避免 80% 的 Codex 使用误区',
    learn: `
## 三个最容易混淆的概念

### Thread（对话）
- 同一个项目里的一个任务对话
- 项目 hello-codex 里可以开多个 thread：
  - Thread 1：做一个首页
  - Thread 2：修复按钮点击无反应
  - Thread 3：优化移动端样式
  - Thread 4：帮我写 README

**核心**：每个 thread 都有自己的上下文。

**最佳实践**：
- 一个清楚的任务，开一个 thread
- 不要把所有事都塞进同一个 thread
- 项目 = 公司，thread = 公司里的员工

### Review pane（检查区）
- 检查 Codex 改了什么的地方
- 不要只看 Codex 的文字总结
- 要打开 review pane 看实际改动

review pane 会告诉你：
- 哪些文件被修改了
- 哪些地方新增了代码
- 哪些地方删除了代码
- 哪些改动可以接受
- 哪些改动可以退回

### Diff（代码对比）
- 绿色 = 新增内容
- 红色 = 删除内容

**为什么一定要看 diff？**
因为 Codex 有时候会：
- 顺手改了你没要求改的地方
- 删除了某些你还需要的代码
- 把简单代码改复杂
- 修改了多个文件但没说清楚

**习惯**：每次 Codex 完成任务后，先看 diff，再决定要不要接受。
`,

    feynman: `
### 💡 三者的关系

thread = 你和 Codex 的聊天窗口
review pane = 它的"作业检查区"
diff = 改动的"红绿对比表"

**完整流程**：
1. 在 thread 里下指令
2. Codex 改文件
3. **打开 review pane 看 diff**（最关键）
4. 不满意就在 review pane 留评论，让它继续改
5. 满意再接受

**易错点**：跳过 review pane，直接相信 Codex 的总结。
`,

    quiz: [
      {
        q: '为什么一个项目要开多个 thread，而不是把任务都塞进一个 thread？',
        options: [
          '节省资源',
          '避免上下文混乱，便于 review',
          'Codex 强制要求',
          'ChatGPT 限制'
        ],
        answer: 1,
        explain: '不同任务分开做，Codex 上下文不乱，你也方便检查它到底改了什么。'
      },
      {
        q: 'diff 里绿色代表什么？',
        options: ['删除', '新增', '修改', '报错'],
        answer: 1,
        explain: '绿色 = 新增内容，红色 = 删除内容。'
      },
      {
        q: '什么时候一定要看 diff？',
        options: [
          'Codex 报错时',
          '每次 Codex 完成任务后',
          '每隔 1 小时',
          '提交 Git 之前'
        ],
        answer: 1,
        explain: '原书原话：每次 Codex 完成任务后，先看 diff，再决定要不要接受。'
      }
    ],

    prompt: {
      scenario: `**场景**：你刚让 Codex 改了一个登录页的样式，但你看不到它改了哪些地方。

请写一段 prompt 让 Codex **主动告诉你改了什么**，并给出最容易 review 的格式。`,
      requirements: [
        '让 Codex 列改动文件清单',
        '说明每个文件改了什么',
        '如果改了多个文件，要分别说明',
        '如果有"顺手改的不该改的"，要主动指出'
      ],
      tips: [
        '"主动指出"是关键——让 Codex 自己诚实',
        '格式要结构化（列表/表格），不要散文',
        '如果 Codex 隐藏改动，可以追问："diff 里有什么我没要求改的？"'
      ],
      example: `请帮我完成这个任务，但**完成后必须主动报告**：

任务：把首页的"立即开始"按钮改成圆角、阴影、加 hover 效果

完成后告诉我：
1. 改了哪几个文件
2. 每个文件具体改了什么（分点列出）
3. 如果你顺手改了其他文件，**必须明确指出**并解释为什么改
4. 如果你引入新依赖（CSS 库、字体等），必须列出

格式：markdown 列表，不要用"做了一些修改"这种模糊说法。`
    }
  },
  {
    id: 'p2-l4',
    title: '沙盒权限与安全设置',
    subtitle: '3 种权限模式 + Sandbox 概念，新手别开完全访问',
    learn: `
## 沙盒（Sandbox）是什么

Codex 不是普通聊天工具，它可以**读文件、改文件、运行命令**，所以必须有一个"围栏"限制它能碰哪里、能不能联网、能不能改项目外的文件。

官方 sandbox 模式：
- **read-only**：只读，不能改
- **workspace-write**：当前项目可读写
- **danger-full-access**：完全放开限制

## 三种权限

| 选项 | 含义 | 风险 |
|---|---|---|
| **请求批准** | 有沙盒限制，越界操作先问你 | 低（推荐新手） |
| **替我审批** | 让系统帮你自动判断一部分审批 | 中 |
| **完全访问权限** | 放开沙盒，可以在电脑上执行任何操作 | 高（不要开） |

## Sandbox = 给 Codex 设置工作边界

Codex 在沙盒里可以做：
- 看 index.html
- 改 style.css
- 运行 npm run dev

但想做这些事需要批准：
- 访问桌面文件
- 读取下载文件夹
- 修改项目外的文件
- 联网下载东西
- 运行高风险命令

## 新手推荐设置

\`\`\`bash
codex --sandbox workspace-write --ask-for-approval on-request
\`\`\`

意思是：Codex 可以在当前项目里工作，但敏感操作要先问我。

## ⚠️ 危险命令清单

| 命令 | 为什么危险 |
|---|---|
| \`--sandbox danger-full-access\` | 放开文件和限制 |
| \`--dangerously-bypass-approvals-and-sandbox\` | 跳过审批和沙盒 |
| \`--yolo\` | 上面那个的别名 |
| \`--ask-for-approval never\` | 操作时不再问你 |
| \`sudo\` | 可能修改系统级内容 |
| \`rm -rf\` | 可能删除大量文件 |
| \`git reset --hard\` | 可能丢失未保存改动 |
| \`curl xxx | sh\` | 下载脚本并直接执行 |

看到这些，先问 Codex：请解释这条命令的作用、风险、以及有没有更安全的替代方案。
`,

    feynman: `
### 💡 想象围栏

Sandbox = 给 Codex 划一个**工作围栏**：
- 围栏里：可以读文件、改文件、跑命令
- 围栏外：访问桌面、联网下载、改项目外的文件——都要先问你

**3 种围栏**：
- 矮围栏（read-only）：只能看不能碰
- 标准围栏（workspace-write）：当前项目里随便改
- 没围栏（danger-full-access）：整个电脑随便动

**新手**：永远用标准围栏 + 请求批准。
`,

    quiz: [
      {
        q: '新手推荐用哪种 sandbox 模式？',
        options: ['read-only', 'workspace-write + on-request', 'danger-full-access', '没有任何沙盒'],
        answer: 1,
        explain: 'workspace-write + on-request 是橙皮书推荐的新手组合。'
      },
      {
        q: 'Codex 在 sandbox 里能做什么？',
        options: [
          '修改整个 C 盘',
          '访问任意网站',
          '看 index.html / 改 style.css / 跑 npm run dev',
          '删除系统文件'
        ],
        answer: 2,
        explain: '沙盒内只能看项目文件、改项目文件、跑项目命令——其他都要批准。'
      },
      {
        q: '看到 \`rm -rf\` 命令，新手应该？',
        options: ['直接允许', '问 Codex 解释作用和风险', '先备份再允许', '看 Codex 自己判断'],
        answer: 1,
        explain: '原书原话：看到这些内容，先问 Codex：请解释这条命令的作用、风险、以及有没有更安全的替代方案。'
      }
    ],

    prompt: {
      scenario: `**场景**：你刚装好 Codex CLI，准备跑第一个任务，但你不知道该怎么配置权限才能"既能干活又不至于出事"。

请你写一段 prompt 让 Codex 帮你生成一份**最适合新手的 Codex CLI 权限配置方案**。`,
      requirements: [
        '推荐 sandbox 模式（说明为什么）',
        '推荐 ask-for-approval 模式（说明为什么）',
        '给出具体的命令行参数',
        '列出"绝对不能开的危险配置"',
        '说明"危险命令出现时应该怎么应对"'
      ],
      tips: [
        '新手最怕的不是"功能少"，而是"权限太大"',
        '要给具体命令，不要说"适当配置"',
        '危险清单要列具体命令名'
      ],
      example: `请帮我设计一份"Codex CLI 新手权限配置方案"，要求"既能干活、又不至于出事"。

输出：
1. 推荐的 sandbox 模式（说明理由）
2. 推荐的 ask-for-approval 模式（说明理由）
3. 完整命令行示例（可以直接复制粘贴）
4. "绝对不要开的危险配置"清单（含命令名）
5. 当 Codex 想执行危险命令（如 rm -rf、sudo、curl | sh）时，我应该怎么应对

格式：markdown，越具体越好，不要"适当配置"这种模糊说法。`
    }
  },
  {
    id: 'p2-l5',
    title: 'Codex CLI 安装与登录',
    subtitle: 'macOS / Windows 全平台安装 + 两种登录方式',
    learn: `
## Codex CLI 是什么

Codex CLI 是 Codex 的命令行版本，适合愿意打开终端的人使用。

支持平台：macOS、Windows、Linux

## 安装

### macOS / Linux

**方式一：npm**
\`\`\`bash
# 先确认 Node.js 已安装
node -v
npm -v

# 安装
npm install -g @openai/codex

# 验证
codex --version
\`\`\`

**方式二：Homebrew**
\`\`\`bash
brew install --cask codex
\`\`\`

### Windows

\`\`\`powershell
# 先确认 Node.js
node -v
npm -v

# 安装
npm install -g @openai/codex

# 验证
codex --version
\`\`\`

⚠️ Windows 用户第一次使用时，不要在系统目录里运行 Codex：
- C:\
- 桌面
- 下载文件夹
- 系统目录

## 登录

### 方式一：ChatGPT 账号登录（小白首选）

\`\`\`bash
codex
# 或
codex login

# 选择 Sign in with ChatGPT
\`\`\`

流程：终端输入 codex → 浏览器自动打开登录页 → 输入 ChatGPT 账号 → 浏览器把登录结果传回终端 → 完成

### 方式二：API Key 登录（开发者、自动化、CI/CD）

**macOS / Linux：**
\`\`\`bash
export OPENAI_API_KEY="你的_API_Key"
printenv OPENAI_API_KEY | codex login --with-api-key
\`\`\`

**Windows PowerShell：**
\`\`\`powershell
$env:OPENAI_API_KEY="你的_API_Key"
$env:OPENAI_API_KEY | codex login --with-api-key
\`\`\`

### 两种登录对比

| 对比 | ChatGPT 登录 | API Key 登录 |
|---|---|---|
| 适合人群 | 普通用户、小白 | 开发者、自动化、CI/CD |
| 使用额度 | 跟 ChatGPT 套餐有关 | 按 OpenAI Platform API 计费 |
| 上手难度 | 更简单 | 稍复杂 |
| 小白推荐 | ✅ | ❌ |

### ⚠️ API Key 注意事项

- 不要把 API Key 写进代码里
- 不要发给任何人
- 不要截图公开
- 不要上传到 GitHub
- 不要放进 README
- 不要放进前端网页
- 不要提交到 Git 仓库

如果不慎泄露，立刻去 OpenAI Platform 删除或重新生成。

### 查看登录状态 / 退出登录

\`\`\`bash
codex login status    # 查看当前是否已登录
codex logout          # 退出登录
\`\`\`
`,

    feynman: `
### 💡 两种登录方式的本质区别

**ChatGPT 登录** = 走 ChatGPT 账号和套餐额度
**API Key 登录** = 走 OpenAI Platform API 计费

| 你属于 | 用哪种 |
|---|---|
| 小白、本地练习 | ChatGPT 登录 |
| 自动化脚本、CI/CD | API Key 登录 |

**关键**：API Key 是钱，不要随便泄露。
`,

    quiz: [
      {
        q: 'Codex CLI 在哪个平台不能用？',
        options: ['macOS', 'Windows', 'Linux', '都可以'],
        answer: 3,
        explain: 'Codex CLI 支持 macOS、Windows、Linux。'
      },
      {
        q: '新手推荐哪种登录方式？',
        options: ['API Key 登录', 'ChatGPT 账号登录', '两种都行', '随便'],
        answer: 1,
        explain: '原书原话：小白优先推荐第一种：ChatGPT 账号登录。'
      },
      {
        q: 'API Key 应该怎么处理？',
        options: [
          '写在代码里方便用',
          '放进 README 给同事看',
          '用 .env 文件，避免上传',
          '截图发群里'
        ],
        answer: 2,
        explain: '原书原话：不要把 API Key 写进代码里、发给任何人、截图公开、上传到 GitHub、放进 README。'
      }
    ],

    prompt: {
      scenario: `**场景**：你的同事第一次用 Codex CLI，不知道该选 ChatGPT 登录还是 API Key 登录。

请写一段 prompt 让 Codex 帮他**根据具体情况推荐登录方式**，并给出完整步骤。`,
      requirements: [
        '根据用户情况推荐（不是"看情况"）',
        '如果推荐 API Key，给完整的环境变量配置步骤',
        '如果推荐 ChatGPT，给浏览器登录流程',
        '提醒 API Key 安全注意事项'
      ],
      tips: [
        '要让 Codex 先问用户情况（是否写代码 / 是否跑自动化）',
        'API Key 步骤要给两个平台（macOS/Linux + Windows）',
        '安全提醒要具体——"不要写进代码"是废话，要说"放 .env 并加 .gitignore"'
      ],
      example: `请帮我同事决定 Codex CLI 用哪种登录方式。

他的情况：
- 不写代码，只想做 AI 提效
- 主要在 Windows 上用
- 没有 OpenAI Platform 账号
- 偶尔需要脚本自动化（每周 1 次）

请你：
1. 推荐具体的登录方式（要敢拍板）
2. 如果推荐 ChatGPT：给完整的浏览器登录步骤
3. 如果推荐 API Key：给 Windows PowerShell 的环境变量配置步骤
4. API Key 必须的安全设置（.env + .gitignore 等）

不要写"看你的需求"，给具体推荐。`
    }
  },
  {
    id: 'p2-l6',
    title: 'CLI 基础命令大全',
    subtitle: '10 个新手必背命令 + 推荐工作流',
    learn: `
## CLI 命令分两类

| 类型 | 使用位置 | 作用 |
|---|---|---|
| **终端命令** | PowerShell / Terminal 里输入 | 启动、登录、更新、诊断 |
| **斜杠命令** | 进入 Codex 后输入框输入 | 切模型、调权限、看 diff |

## 小白最常用终端命令

| 命令 | 作用 |
|---|---|
| \`codex\` | 启动 Codex CLI |
| \`codex --version\` | 查看版本 |
| \`codex --help\` | 查看帮助 |
| \`codex login\` | 登录 Codex |
| \`codex login status\` | 查看登录状态 |
| \`codex logout\` | 退出登录 |
| \`codex doctor\` | 检查环境问题 |
| \`codex update\` | 更新 Codex |
| \`codex app\` | 打开 Codex App |
| \`codex exec "任务"\` | 一次性执行任务 |
| \`codex resume --last\` | 接着上次任务继续 |
| \`codex archive\` | 归档不用的任务 |

## 进入项目相关

\`\`\`bash
cd 项目目录              # 先走到项目里
codex                    # 在当前目录启动 Codex
codex --cd 项目路径      # 指定目录启动
codex -C ./项目路径      # -C 是 --cd 简写
\`\`\`

## 模型 / 权限 / 沙盒相关

\`\`\`bash
codex --model 模型名              # 指定模型
codex --sandbox read-only         # 只读模式
codex --sandbox workspace-write   # 当前项目可读写（推荐）
codex --sandbox danger-full-access # 完全放开（不要）
codex --ask-for-approval on-request # 敏感操作先问你（推荐）
codex -a on-request                # 简写
\`\`\`

## ⚠️ 危险命令（永远不要用）

| 命令 | 为什么危险 |
|---|---|
| \`--sandbox danger-full-access\` | 放开限制 |
| \`--dangerously-bypass-approvals-and-sandbox\` | 跳过审批和沙盒 |
| \`--yolo\` | 上面那个的别名 |
| \`--ask-for-approval never\` | 操作时不再问你 |
| \`sudo\` | 修改系统级内容 |
| \`rm -rf\` | 删除大量文件 |
| \`git reset --hard\` | 丢失未保存改动 |
| \`curl xxx | sh\` | 下载脚本并直接执行 |

## 推荐新手工作流

\`\`\`bash
# 1. 进入项目
cd 项目目录

# 2. 启动 Codex
codex

# 3. 在 Codex 里输入任务
> 请帮我...

# 4. 查看 diff（在 Codex 内用 /diff）

# 5. 在 Git 里再检查一次
git diff

# 6. 暂存
git add .

# 7. 提交
git commit -m "说明"

# 8. 归档或退出
codex archive
# 或在 Codex 内
/quit
\`\`\`
`,

    feynman: `
### 💡 命令分两类：外面用的 vs 里面用的

**外面（终端）用的**：\`codex\`、\`codex login\`、\`codex doctor\`
- 类比：出门带钥匙、进门换鞋

**里面（Codex 内）用的**：\`/diff\`、\`/plan\`、\`/model\`
- 类比：在公司里用内部工具

**易错点**：把斜杠命令打到外面，把终端命令打到里面。
`,

    quiz: [
      {
        q: 'Codex 启动时报错，怎么排查？',
        options: ['重启电脑', 'codex doctor', '卸载重装', '什么都不做'],
        answer: 1,
        explain: 'codex doctor 会自动生成诊断报告，专门用于启动异常、登录异常、环境异常。'
      },
      {
        q: '想"接着上次任务继续"应该用什么命令？',
        options: ['codex new', 'codex resume --last', 'codex continue', 'codex replay'],
        answer: 1,
        explain: '原书原话：codex resume --last 接着最近任务继续。'
      },
      {
        q: '"--yolo" 参数是什么意思？',
        options: [
          '搞笑模式',
          '跳过审批和沙盒的危险参数',
          '加速模式',
          '启用 GPU'
        ],
        answer: 1,
        explain: '原书原话：--yolo 是 --dangerously-bypass-approvals-and-sandbox 的别名，永远不要用。'
      }
    ],

    prompt: {
      scenario: `**场景**：你老板让你写一份"团队 Codex CLI 入门手册"，给完全没用过 CLI 的同事看。

请写一段 prompt 让 Codex 帮你生成这份手册的**目录和前 3 节**。

要求：命令要少而精（不超过 10 个），每个命令配 1 句话说明。`,
      requirements: [
        '列出最常用的 10 个命令',
        '每个命令配 1 句话说明',
        '标注"危险命令绝对不要用"',
        '给一个"新手第 1 天"的标准流程',
        '配 markdown 表格'
      ],
      tips: [
        '"少而精"是关键——手册没人看 200 页的',
        '"危险命令"必须明确标红或加粗',
        '"标准流程"要给具体步骤，不是"看情况"'
      ],
      example: `请帮我生成一份"Codex CLI 新手入门手册"的目录和前 3 节。

目标读者：完全没用过 CLI 的团队同事

要求：
1. 列出最常用的 10 个命令（用 markdown 表格）
2. 每个命令配 1 句话说明用途
3. 单独一节列出"**绝对不要用的危险命令**"（加粗警告）
4. 最后一节给"**新手第 1 天**"的 8 步标准流程

约束：
- 全文不超过 1500 字
- 不要"具体看官方文档"这种话
- 每节结尾给 1 个具体例子`
    }
  },
  {
    id: 'p2-l7',
    title: '斜杠命令（/diff /plan /model 等）',
    subtitle: 'Codex 内 8 个必背斜杠命令',
    learn: `
## 斜杠命令是什么

不是在外面 PowerShell/Terminal 输入，而是**进入 Codex 后**，在 Codex 输入框里输入 \`/\` 使用。

## 新手最常用的 8 个

| 命令 | 作用 | 什么时候用 |
|---|---|---|
| \`/diff\` | 查看代码改动 | Codex 修改文件后必看 |
| \`/plan\` | 进入计划模式 | 复杂任务、修 bug、重构前 |
| \`/permissions\` | 调整权限 | 想收紧或放宽权限时 |
| \`/model\` | 切换模型和推理强度 | 任务太难、太慢或想省额度时 |
| \`/status\` | 查看当前状态 | 不确定当前配置时 |
| \`/init\` | 生成 AGENTS.md | 新项目第一次用 Codex |
| \`/compact\` | 压缩长对话 | 对话很长、上下文快满时 |
| \`/quit\` | 退出 Codex CLI | 任务完成后退出 |

## 模型与速度相关

| 命令 | 作用 |
|---|---|
| \`/model\` | 选择模型和推理强度 |
| \`/fast\` | 开启或关闭 Fast 模式 |
| \`/personality\` | 调整回答风格 |
| \`/status\` | 查看当前模型和上下文状态 |

**新手建议**：
- 普通任务：默认模型 + 中推理
- 复杂 bug：高推理
- 简单改文案：低推理
- 不要所有任务都开最高推理

## 权限与安全相关

| 命令 | 作用 |
|---|---|
| \`/permissions\` | 修改权限策略 |
| \`/approve\` | 批准一次被自动拒绝的操作 |
| \`/sandbox-add-read-dir\` | 额外允许读取某个目录 |
| \`/status\` | 查看权限和可写目录 |

**新手建议**：
- 默认用 \`/permissions\` 保持"请求批准"
- 不要随便放开完全访问权限
- 看不懂的操作不要用 \`/approve\`

## 代码检查与 Review

\`\`\`
Codex 修改完成
→ /diff 查看改动
→ /review 检查问题
→ 没问题再 git commit
\`\`\`

| 命令 | 作用 |
|---|---|
| \`/diff\` | 查看当前 Git diff |
| \`/review\` | 让 Codex review 当前改动 |
| \`/copy\` | 复制最近一次 Codex 输出 |
| \`/raw\` | 切换原始输出模式 |

## 会话管理

| 命令 | 作用 |
|---|---|
| \`/new\` | 开始新对话 |
| \`/clear\` | 清空终端并开始新聊天 |
| \`/resume\` | 恢复之前的会话 |
| \`/archive\` | 归档当前会话并退出 |
| \`/fork\` | 复制当前会话成新 thread |
| \`/side\` | 开一个临时侧边对话 |
| \`/quit\` | 退出 CLI |

**小白区别**：
- \`/new\` = 开新任务
- \`/clear\` = 清理并重新开始
- \`/archive\` = 收起当前任务
- \`/fork\` = 复制当前任务去试新方案
- \`/side\` = 临时问个小问题

## 项目规则相关

| 命令 | 作用 |
|---|---|
| \`/init\` | 生成 AGENTS.md（项目规则文件） |
| \`/skills\` | 浏览和使用 Skills |
| \`/memories\` | 配置记忆 |
| \`/goal\` | 设置任务目标 |

**新手优先掌握**：\`/init\`、\`/skills\`
`,

    feynman: `
### 💡 斜杠命令 = Codex 内部的快捷控制

**普通命令**：在外面（终端）
**斜杠命令**：在 Codex 输入框内（以 \`/\` 开头）

**最常用的 8 个**（新手必背）：
1. \`/diff\` - 看改动
2. \`/plan\` - 先规划
3. \`/permissions\` - 控权限
4. \`/model\` - 换模型
5. \`/status\` - 看状态
6. \`/init\` - 建规则
7. \`/compact\` - 压缩长对话
8. \`/quit\` - 退出

**口诀**：差评模看紧退（diff/plan/permissions/model/status/init/compact/quit）
`,

    quiz: [
      {
        q: '复杂任务应该先用哪个斜杠命令？',
        options: ['/diff', '/plan', '/quit', '/clear'],
        answer: 1,
        explain: '原书原话：/plan 复杂任务先让它给计划。'
      },
      {
        q: '想让 Codex 不再问权限直接操作，用什么命令？',
        options: [
          '/permissions never',
          '/ask-for-approval never（危险）',
          '/quit',
          '/clear'
        ],
        answer: 1,
        explain: '原书原话：--ask-for-approval never Codex 操作时不再问你，新手不要用。'
      },
      {
        q: '对话很长、上下文快满时用什么命令？',
        options: ['/clear', '/compact', '/new', '/fork'],
        answer: 1,
        explain: '/compact 把长对话总结成重点，专门用于上下文快满。'
      }
    ],

    prompt: {
      scenario: `**场景**：你在做团队培训，需要给新人演示 Codex CLI 的斜杠命令。

请写一段 prompt 让 Codex 帮你生成一份**演示脚本**——按"打开 → 演示 → 关闭"的顺序，包含每一步用什么斜杠命令、给同事看什么效果。`,
      requirements: [
        '完整演示流程（10 步以内）',
        '每步标明用的斜杠命令 + 预期看到的效果',
        '演示 8 个必背斜杠命令',
        '结尾标注"最常用的 3 个"'
      ],
      tips: [
        '"预期效果"是关键——演示要让人看到反馈',
        '8 个命令不要堆在一起，按"先查后改"逻辑分组',
        '"最常用 3 个"单独标，方便新人记忆'
      ],
      example: `请帮我生成一份"Codex CLI 斜杠命令演示脚本"，给新人培训用。

要求：
1. 演示 8 个必背斜杠命令
2. 每步标明【命令】【预期看到的效果】
3. 按"打开 → 配置 → 执行 → 检查 → 关闭"的逻辑分组
4. 结尾标"**最常用的 3 个**"，方便新人先记住这 3 个

格式：表格，演示总时长不超过 15 分钟。`
    }
  },
  {
    id: 'p2-l8',
    title: '本章综合练习：装好你的第一个 Codex',
    subtitle: '动手装环境 + 跑通第一个 Hello Codex',
    learn: `
## 本章总结：装好 Codex 的 8 步流程

1. **账号准备**：ChatGPT 账号、能访问 OpenAI 服务
2. **系统准备**：Windows / macOS，确认 Node.js
3. **软件准备**：Git、VS Code、终端、浏览器
4. **项目目录**：\`D:\AI-Codex-Projects\hello-codex\`
5. **Git 初始化**：\`git init && git add . && git commit -m "initial"\`
6. **安装 Codex**：
   - App：下载安装包、拖到应用程序
   - CLI：\`npm install -g @openai/codex\`
7. **登录**：
   - App：登录 ChatGPT
   - CLI：\`codex\` → 选择 "Sign in with ChatGPT"
8. **第一个任务**：Hello Codex 网页

## 第一个任务完整 prompt

\`\`\`
请帮我做一个简单网页，要求：
1. 黑色背景
2. 页面中间显示大字 Hello, Codex
3. 字体白色
4. 页面整体水平和垂直居中
5. 只使用 HTML 和 CSS
\`\`\`

## 完成后你拥有的东西

- 一个可用的 Codex 环境（App 或 CLI）
- 一个干净的练习项目（hello-codex）
- 一个 Hello Codex 网页（你的第一个 Codex 成果）
- Git 历史（initial commit + Codex 修改）

## 进入下一章前自检

- [ ] 能成功启动 Codex（App 或 CLI）
- [ ] 能登录 ChatGPT 账号
- [ ] 能在项目目录里让 Codex 修改文件
- [ ] 能看懂 diff
- [ ] 知道危险命令不能随便允许
- [ ] 知道 8 个必背斜杠命令

**全部勾选** → 你已经是一个 Codex 小白入门者了，可以进入第三篇学核心功能。
`,

    quiz: [
      {
        q: '安装 Codex CLI 后，第一次启动应该在哪里运行？',
        options: ['C:\\', '桌面', '练习项目目录', '下载文件夹'],
        answer: 2,
        explain: '原书原话：Windows 用户第一次使用时，建议不要在系统目录里运行 Codex。'
      },
      {
        q: '为什么要在项目目录先 git init？',
        options: [
          'Git 速度更快',
          'Codex 强制要求',
          'Codex 改坏了可以回滚',
          'Git 必须'
        ],
        answer: 2,
        explain: '原书原话：这样 Codex 改坏了也可以回退。'
      },
      {
        q: '下面哪个不属于"装好 Codex 的 8 步流程"？',
        options: ['账号准备', '系统准备', '购买 ChatGPT Pro', '项目目录'],
        answer: 2,
        explain: 'ChatGPT 账号是必须的，但"购买 Pro"不是装 Codex 流程的一部分。'
      }
    ],

    prompt: {
      scenario: `**场景**：综合练习。假设你已经装好 Codex CLI，进入了 hello-codex 项目。

请你写一段 prompt 让 Codex 完成"你的第一个 Codex 任务"——做一个个人主页，能体现你做了 3 年 AI 帮电商提效 + 1 年 AI 编程的身份。

要求：单 HTML 文件 + 简单的 CSS，不要引入任何依赖。`,
      requirements: [
        '明确说明个人背景（做了 3 年 AI 帮电商、1 年 AI 编程、昆明人）',
        '单 HTML 文件 + 内联 CSS（不要外部依赖）',
        '页面要简洁专业，不要花里胡哨',
        '要求 Codex 完成后告诉我改了哪些文件、几行代码',
        '限制 Codex 不要改其他文件'
      ],
      tips: [
        '"做了 3 年 AI 帮电商、1 年 AI 编程"是关键身份信息',
        '"不要引入任何依赖"能让 Codex 不擅自加 React/Vue',
        '"限制改文件范围"能防止 Codex 顺手乱改'
      ],
      example: `请帮我在当前项目目录做一个我的个人主页。要求：

1. 个人背景：昆明人，做了 3 年 AI 帮电商提效，1 年 AI 编程
2. 主标题："马哥 · AI 提效实战派"
3. 副标题：3 年 AI 帮电商、1 年 AI 编程
4. 简单列出 3 个我能帮你什么（AI 提效 / 编程教学 / 知识库搭建）
5. 一个"联系我"按钮（不用真的能点）

技术要求：
- 单 HTML 文件，内联 CSS
- 不要引入任何依赖（React/Vue/外部 CSS 库都不要）
- 不要修改其他文件
- 完成后告诉我改了哪个文件、几行代码`
    }
  }
];