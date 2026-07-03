/* ===========================================
   第三篇：核心功能
   7 节完整内容
   =========================================== */

window.PART3 = [
  {
    id: 'p3-l1',
    title: '自动化：让 Codex 跑重复任务',
    subtitle: '把"重复劳动"交给 Codex，你只做"判断"',
    learn: `
## 自动化的本质

Codex 的自动化 = **让 Codex 按规则定时或事件触发执行任务**。

适合自动化的场景：
- 每天早上跑一遍测试
- 每次 push 代码后自动 review
- 定时生成项目状态报告
- 自动给 issue 打标签

## Codex 自动化的 3 个层次

### 1. 命令级自动化
\`\`\`bash
# 用 codex exec 做一次性任务
codex exec "请检查这个项目有没有 TODO 注释并列出"
\`\`\`

### 2. 脚本级自动化
把多个 \`codex exec\` 串成 shell 脚本，配合 cron / 任务计划程序定时跑。

### 3. 工作流自动化（高级）
用 Codex 的 hooks、自动化规则，配合 GitHub Actions 实现 PR 流程自动化。

## 自动化的安全边界

自动化 ≠ 不加约束。**危险操作必须设审批**：
- 改生产数据库：永远不自动化
- 推送代码：必须 review 后才能自动
- 删除文件：必须手动确认

## 一句话总结

> 自动化的目的是让你从重复劳动里解放出来，**不是让你放弃判断**。
`,

    feynman: `
### 💡 自动化 = 雇一个永远不下班的实习生

但这个实习生：
- 不会主动告诉你"老板，这个命令好像有点危险"
- 不会主动停下问"我理解对了吗"
- **所以你必须提前设好围栏**

**3 个原则**：
1. **可逆**的事情才自动化（不可逆的永远手动）
2. **可验证**的事情才自动化（黑盒操作的不要）
3. **小范围**的事情才自动化（动整个项目的不要）
`,

    quiz: [
      {
        q: '下面哪个场景最适合 Codex 自动化？',
        options: [
          '每天跑一遍测试',
          '修改生产数据库',
          '删 C 盘文件',
          '关闭服务器'
        ],
        answer: 0,
        explain: '每天跑测试是可逆、可验证、小范围的——完美匹配自动化。'
      },
      {
        q: '"codex exec" 和 "codex" 的区别？',
        options: [
          'exec 更快',
          'exec 是一次性执行任务，不进长对话',
          'exec 用更强的模型',
          'exec 收费更贵'
        ],
        answer: 1,
        explain: '原书原话：codex exec "任务" 一次性执行任务，不进入长对话，跑完就结束。'
      },
      {
        q: '自动化的核心原则是什么？',
        options: ['越自动越好', '可逆可验证小范围才自动', '完全交给 Codex', '用最强模型'],
        answer: 1,
        explain: '不可逆的永远手动，黑盒操作不要，动整个项目的不要——这三个原则决定自动化边界。'
      }
    ],

    prompt: {
      scenario: `**场景**：你团队每周一都要开会，需要一份"上周代码改动总结"——包括新增/修改/删除的文件数、最多的贡献者、未解决的 issue 数。

请你写 prompt 让 Codex 帮你生成这份周报（Git 数据）。`,
      requirements: [
        '用 git log / git diff 统计上周改动',
        '列出文件增减数、贡献者排行、未解决 issue',
        '输出 markdown 表格，能直接贴到会议纪要',
        '要求 Codex 给出命令而不是执行',
        '限制 Codex 不要 push / 不要修改代码'
      ],
      tips: [
        '"给出命令不执行"是安全关键',
        '"直接贴会议纪要"决定了输出格式',
        '"未解决 issue 数"要 Codex 给 gh 命令'
      ],
      example: `请帮我生成一份"上周代码改动周报"，要求：

数据维度：
1. 上周新增 / 修改 / 删除的文件数
2. Top 5 贡献者（按 commit 数）
3. 未解决的 issue 数（用 gh issue list）
4. 上周最重要的 3 个 commit

要求：
- **只生成命令，不要直接执行**（我会自己跑）
- 给我完整的命令清单，按顺序排好
- 输出 markdown 表格（周报格式）
- 不要 push 任何东西
- 不要修改任何文件`
    }
  },
  {
    id: 'p3-l2',
    title: '插件：扩展 Codex 能力',
    subtitle: 'Codex 装上插件 = 你的 AI 实习生学会了新技能',
    learn: `
## 插件是什么

插件（Plugin）是 Codex 的扩展机制，可以：
- 接入外部服务（Figma、Slack、Notion、Jira）
- 添加新的命令和工具
- 定制 Codex 的工作流

## 安装插件

\`\`\`bash
# Codex CLI
codex plugin list            # 查看可用插件
codex plugin add <插件名>    # 安装插件
codex plugin remove <插件名> # 卸载插件
\`\`\`

## 新手推荐

暂时不装任何插件，先把核心功能用熟。
等你开始用：
- Codex Cloud
- 外部工具
- 数据库
- Figma
- 项目管理工具
- MCP

再学习这一类命令。

## 插件 vs Skill vs MCP

| 概念 | 作用 |
|---|---|
| **插件** | 扩展 Codex 能力，连接外部服务 |
| **Skill** | 让 Codex 学会做某类专项任务 |
| **MCP** | Model Context Protocol，连接外部工具的标准协议 |

三者经常被混用，但核心区别：
- **Skill** = 给 Codex 加"经验"（怎么做某类任务）
- **插件/MCP** = 给 Codex 加"工具"（能调用什么外部服务）
`,

    feynman: `
### 💡 想象三个东西

- **Skill** = 培训手册（教 Codex "怎么做某类任务"）
- **插件** = 工具箱（给 Codex "新工具"）
- **MCP** = USB 接口标准（让任何工具都能接进来）

**新人顺序**：
1. 先用好默认 Codex
2. 再加 Skill（学专项技能）
3. 再装插件（接外部工具）
4. 最后 MCP（深度集成）

不要一上来就装一堆插件——会让 Codex 变慢、变乱。
`,

    quiz: [
      {
        q: '插件的主要作用是？',
        options: [
          '让 Codex 跑得更快',
          '扩展 Codex 能力，连接外部服务',
          '减少 token 消耗',
          '换个 GPT 模型'
        ],
        answer: 1,
        explain: '插件 = 扩展能力、连接外部服务（Figma、Slack 等）。'
      },
      {
        q: 'Skill 和插件的核心区别？',
        options: [
          'Skill 更贵',
          'Skill 是"经验"，插件是"工具"',
          'Skill 只能用一次',
          '没有区别'
        ],
        answer: 1,
        explain: 'Skill = 经验（怎么做），插件 = 工具（用什么）。'
      },
      {
        q: '新人推荐什么时候开始装插件？',
        options: [
          '第一天',
          '熟悉核心功能后',
          '永远不装',
          '看心情'
        ],
        answer: 1,
        explain: '原书原话：小白阶段先不用管这些，等你开始用 Codex Cloud、外部工具等再学习。'
      }
    ],

    prompt: {
      scenario: `**场景**：你想让 Codex 帮你做竞品分析——每周自动去 3 个竞品网站抓取新品、对比价格、生成对比表。

请写 prompt 让 Codex 帮你设计一个**接入竞品网站的插件方案**（不实际开发，给方案）。`,
      requirements: [
        '列出需要的插件能力（HTTP 请求、HTML 解析、定时任务）',
        '说明每个能力用哪个插件实现',
        '给一个"开始 - 抓取 - 解析 - 输出"的完整流程',
        '标注"必须手动确认"的步骤',
        '提示安全风险'
      ],
      tips: [
        '"不实际开发，给方案"——这是设计而不是实施',
        '"必须手动确认"是关键安全设计',
        '安全风险包括：频率限制、版权、IP 封禁'
      ],
      example: `请帮我设计一个"竞品分析自动化插件"的**方案**（不用真开发）。

需求：
- 每周一早上 9 点自动抓取 3 个竞品网站的新品
- 对比价格、规格、库存
- 输出 markdown 对比表

请输出：
1. 需要的插件能力清单（每个能力对应哪个 Codex 插件或 MCP）
2. 完整流程：开始 → 抓取 → 解析 → 输出
3. 每步标明"自动" vs "手动确认"
4. 列出 3 个潜在风险（频率限制、版权、IP 封禁）和应对方案

格式：表格 + 流程图（用 mermaid）。`
    }
  },
  {
    id: 'p3-l3',
    title: 'Skill：让 Codex 学会做专项任务',
    subtitle: 'Skill = 给 Codex 的"专业培训手册"',
    learn: `
## Skill 是什么

Skill 是 Codex 的"专业培训手册"——
让 Codex 学会做某类**专项任务**。

## 常见 Skill 示例

- **写 PR 描述的 Skill**：让 Codex 写 PR 时按固定格式
- **代码 Review 的 Skill**：让 Codex 按团队规范 review
- **前端开发的 Skill**：让 Codex 写前端时按团队的设计规范
- **写测试的 Skill**：让 Codex 按团队的测试规范补测试

## Skill 文件长什么样

Skill 通常是一个 Markdown 文件（AGENTS.md 或专门的 skill.md），里面写：
- 这个 Skill 做什么
- 适用场景
- 具体规则 / 模板 / 检查清单

示例（写 PR 的 Skill）：
\`\`\`markdown
# 写 PR 描述的 Skill

## 适用场景
每次 Codex 帮你写 PR 描述时使用。

## PR 描述模板
- 改动概述（1-2 句话）
- 改动文件清单
- 测试情况
- 风险评估
- 截图（如果涉及 UI）

## 检查清单
- [ ] 是否包含改动文件清单？
- [ ] 是否说明了测试方法？
- [ ] 是否标注了潜在风险？
\`\`\`

## 怎么让 Codex 用 Skill

在 Codex CLI 里：
\`\`\`bash
/skills           # 浏览所有 Skill
/mention skill.md  # 引用某个 Skill
\`\`\`

或者在项目目录里放 AGENTS.md，Codex 会自动读取。

## 新手推荐

先掌握 \`/init\` 和 \`/skills\`。
\`/init\` 会自动生成项目的 AGENTS.md（项目规则文件）。
\`/skills\` 可以浏览和使用现成的 Skill。

## Skill vs Prompt 的区别

| 对比 | Skill | Prompt |
|---|---|---|
| 复用性 | 高（一次写多次用） | 低（每次任务写一次） |
| 复杂度 | 可以包含多个规则和模板 | 通常是 1-2 句话 |
| 适用场景 | 重复性高的任务 | 单次任务 |
`,

    feynman: `
### 💡 Skill = 给 Codex 的 SOP

新员工入职要给他**员工手册**——告诉他公司的规矩、流程、模板。

Skill 就是 Codex 的员工手册：
- 怎么写 PR
- 怎么写测试
- 怎么写 commit message
- 怎么写代码 review

**一次写好，全公司（Codex）都用**。
`,

    quiz: [
      {
        q: 'Skill 的核心价值是？',
        options: [
          '让 Codex 跑得更快',
          '复用规则，让 Codex 按团队规范做事',
          '减少 token',
          '换模型'
        ],
        answer: 1,
        explain: 'Skill = 一次性写好规则，多次使用——保证 Codex 输出符合团队规范。'
      },
      {
        q: '生成项目规则文件的命令是？',
        options: ['/init', '/skills', '/diff', '/plan'],
        answer: 0,
        explain: '原书原话：/init 生成 AGENTS.md（项目规则文件），新项目第一次用 Codex 时。'
      },
      {
        q: 'Skill 和 Prompt 的核心区别？',
        options: [
          'Skill 更快',
          'Skill 可复用，Prompt 是单次任务',
          'Skill 免费',
          'Skill 用更强的模型'
        ],
        answer: 1,
        explain: 'Skill 一次写多次用（高复用），Prompt 每次任务写一次（低复用）。'
      }
    ],

    prompt: {
      scenario: `**场景**：你的团队想给 Codex 写一个"PR 描述 Skill"，让 Codex 每次写 PR 都按固定模板来。

请你写 prompt 让 Codex 帮你**生成这个 Skill 文件的内容**（markdown 格式）。`,
      requirements: [
        '适用场景：每次 Codex 写 PR 描述',
        '包含 PR 描述模板（标题、概述、文件清单、测试、风险）',
        '包含检查清单（至少 5 项）',
        '包含 1 个示例',
        '限制 Codex 不要超过 200 行'
      ],
      tips: [
        'Skill 文件要"可读、可执行、可复用"',
        '检查清单是 Skill 的核心——让 Codex 自检',
        '示例帮助 Codex 理解模板怎么填'
      ],
      example: `请帮我生成一份"Codex PR 描述 Skill"的 markdown 文件内容。

要求：
1. 顶部说明【适用场景】
2. 给出 PR 描述模板（含 5 个字段）
3. 给出 8 项自检清单
4. 给出 1 个完整的示例（虚构项目）
5. 末尾说明怎么在 Codex 里使用

输出：
- markdown 格式
- 不超过 200 行
- 每行不超过 100 字
- 不需要 emoji，保持专业`
    }
  },
  {
    id: 'p3-l4',
    title: 'MCP：连接外部工具',
    subtitle: 'MCP = Codex 接外部工具的"USB 接口"',
    learn: `
## MCP 是什么

MCP（Model Context Protocol）是一个**标准协议**，让 Codex 能连接任何外部工具。

类比：
- USB 让任何设备都能接电脑
- MCP 让任何工具都能接 Codex

## MCP 能接什么

- 数据库（PostgreSQL、MySQL、MongoDB）
- 项目管理工具（Jira、Linear、Notion）
- 设计工具（Figma、Sketch）
- 通讯工具（Slack、Discord）
- 文件系统、云存储
- 任何支持 MCP 协议的外部服务

## MCP vs 插件

| 对比 | MCP | 插件 |
|---|---|---|
| 标准 | 通用协议（任何工具都能接） | Codex 专用 |
| 灵活性 | 高（按 MCP 协议开发即可） | 受 Codex 插件机制限制 |
| 上手难度 | 中（需要懂 MCP 协议） | 低（一键安装） |

简单说：**MCP 是更通用的扩展方式**。

## 新手路径

\`\`\`bash
# 1. 看 Codex 支持哪些 MCP
codex mcp list

# 2. 添加 MCP server
codex mcp add <server-name>

# 3. 移除
codex mcp remove <server-name>
\`\`\`

**进阶路径**：等你想接入外部工具时再学 MCP，先用好 Skill 和默认 Codex。
`,

    feynman: `
### 💡 MCP = Codex 的 USB 接口

USB 之前：每个设备要写一套不同的驱动
USB 之后：插上就用

MCP 之前：每个外部工具要写一套 Codex 插件
MCP 之后：按 MCP 协议开发，Codex 就能用

**实操**：
- 新人先不学 MCP
- 等要接数据库 / Figma / Slack 时再学
- MCP 命令：`codex mcp add/list/remove`
`,

    quiz: [
      {
        q: 'MCP 的核心价值是？',
        options: [
          '让 Codex 跑得更快',
          '标准协议，让任何工具都能接 Codex',
          '换模型',
          '减少 token'
        ],
        answer: 1,
        explain: 'MCP = 标准协议，类似 USB，让任何外部工具都能接 Codex。'
      },
      {
        q: '查看 Codex 当前 MCP 工具的命令？',
        options: ['/mcp', 'codex mcp list', 'codex plugin list', '/skills'],
        answer: 1,
        explain: '原书原话：codex mcp list 查看 MCP 工具。'
      },
      {
        q: 'MCP 和 Skill 的区别？',
        options: [
          'MCP 更快',
          'MCP 是"工具"，Skill 是"经验"',
          'MCP 免费',
          '没区别'
        ],
        answer: 1,
        explain: 'MCP 给 Codex 加"工具"（连接外部服务），Skill 给 Codex 加"经验"（怎么做任务）。'
      }
    ],

    prompt: {
      scenario: `**场景**：你的团队想用 Codex 接入 Figma，让 Codex 直接读 Figma 设计稿生成代码。

请你写 prompt 让 Codex 帮你**列出接入步骤和风险评估**（不是实际接入）。`,
      requirements: [
        '列出接入 Figma 需要的 MCP 能力',
        '给完整的接入步骤（5 步以内）',
        '列出 3 个安全风险和应对方案',
        '建议"什么时候手动确认"',
        '不要 Codex 实际去连 Figma'
      ],
      tips: [
        '"不要 Codex 实际去连"——安全关键',
        '"风险评估"是设计阶段最重要的事',
        '"手动确认"步骤能避免 Figma 误操作'
      ],
      example: `请帮我设计"Codex 接入 Figma"的方案（不要实际连接）。

要求输出：
1. 接入 Figma 需要的 MCP 能力（HTTP 鉴权、文件读取、设计稿解析）
2. 完整接入步骤（≤ 5 步）
3. 3 个安全风险（设计稿修改权限、API 频率限制、敏感设计泄露）和应对
4. 必须手动确认的 3 个操作
5. 给"什么时候不要接入"的建议

格式：表格 + 列表，不超过 300 字。`
    }
  },
  {
    id: 'p3-l5',
    title: '代码管理：Git 与 GitHub 工作流',
    subtitle: 'Codex + Git = 任何改动都可回滚',
    learn: `
## 为什么 Codex 必须配 Git

Codex 改文件、改配置、跑命令——**任何一步都可能改错**。

Git = 你的"后悔药"。改坏了？\`git checkout .\` 一秒回滚。

## Codex 与 Git 的标准协作流程

\`\`\`bash
# 1. 初始化项目
git init
git add .
git commit -m "initial commit"

# 2. Codex 改文件前
git status            # 看当前状态
git diff              # 看上次改动

# 3. 让 Codex 改文件
codex
> 请帮我...

# 4. Codex 改完后
git status            # 看 Codex 改了哪些
git diff              # 看具体改动
# 不满意：git checkout .   撤销所有
# 满意：git add . && git commit -m "说明"

# 5. 推到 GitHub
git push origin main
\`\`\`

## Codex 与 GitHub 联动

- Codex 可以帮你写 PR 描述
- Codex Cloud 可以直接处理 GitHub issue
- Codex IDE Extension 能读 GitHub 上下文

## 危险 Git 命令

| 命令 | 危险 | 建议 |
|---|---|---|
| \`git reset --hard\` | 丢失未保存改动 | 先确认 |
| \`git clean -fd\` | 删除未跟踪文件 | 先确认 |
| \`git push --force\` | 覆盖远程历史 | 永远不要在 main 上用 |
| \`git push -f origin main\` | 强制覆盖主分支 | ❌ 永远不要 |

## 推荐的分支策略

\`\`\`
main (主分支，永远能跑)
├── feature/xxx (功能分支)
├── fix/xxx (修复分支)
└── experiment/xxx (实验分支)
\`\`\`

Codex 改代码 → 在 feature 分支改 → 测试 OK → 合并到 main
`,

    feynman: `
### 💡 Git = 你的"后悔药"

想象你去爬山，每走 10 分钟就插一面小旗子（commit）。

走到一半发现走错路了？回到上一面旗子重新走。

Git 就是这种"小旗子"系统：
- **commit** = 插旗子
- **checkout** = 回到上一面旗子
- **branch** = 开辟新路线，不影响主路

**Codex 改文件就像个热心但偶尔犯傻的同事**——没有 Git，你就等着哭吧。
`,

    quiz: [
      {
        q: 'Codex 改完文件后发现不对，怎么撤销？',
        options: ['rm -rf', 'git checkout .', '重启', '什么都不做'],
        answer: 1,
        explain: 'git checkout . 可以撤销所有未提交的改动。'
      },
      {
        q: '应该在哪个分支上让 Codex 改代码？',
        options: ['main', 'feature/xxx', '随便', '看心情'],
        answer: 1,
        explain: '原书推荐分支策略：在 feature 分支改，测试 OK 再合并到 main。'
      },
      {
        q: '"git push --force origin main" 危险在哪？',
        options: [
          '慢',
          '强制覆盖主分支，可能丢失他人提交',
          '要花钱',
          '没事'
        ],
        answer: 1,
        explain: '强制覆盖主分支会丢失他人的提交——这是 git 里最危险的命令之一。'
      }
    ],

    prompt: {
      scenario: `**场景**：你团队新人第一次用 Codex + Git 工作流，不知道该怎么管理分支。

请写 prompt 让 Codex 帮你生成一份**团队 Git 工作流规范**（markdown）。`,
      requirements: [
        '分支命名规范（feature/xxx、fix/xxx 等）',
        'commit message 规范',
        'Codex 改动后的 review 流程',
        '禁止的危险 Git 命令清单',
        'PR 流程'
      ],
      tips: [
        '规范要"可执行"——新人看完就知道该怎么做',
        '"禁止命令"必须具体到命令名',
        'PR 流程要给"自动检查"+"人工 review"两步'
      ],
      example: `请帮我团队生成一份"Codex + Git 工作流规范"（markdown）。

内容：
1. 分支命名规范（含 5 种典型场景示例）
2. commit message 规范（含格式模板）
3. Codex 改动后的 review 流程（5 步）
4. 禁止的危险 Git 命令清单（含原因）
5. PR 流程（自动检查 + 人工 review）

约束：
- 不超过 500 字
- 每条规则配 1 个例子
- 不要"具体情况具体分析"这种话`
    }
  },
  {
    id: 'p3-l6',
    title: '云端运行：Codex Cloud',
    subtitle: '让 Codex 在云端帮你改 GitHub 项目',
    learn: `
## Codex Cloud 是什么

Codex 的云端版本，**不需要本地环境**，直接处理 GitHub 项目。

## 适合场景

- 你不在电脑前，但想让 Codex 改个 bug
- 本地环境配置太复杂，让 Codex 在云端跑
- 临时处理一个 GitHub issue
- 自动化任务（CI/CD 集成）

## 不适合场景

- 本地调试（云端看不到你的本地状态）
- 涉及本地数据库的操作
- 实时交互（云端 round-trip 慢）

## 怎么用

1. 登录 Codex Web（chatgpt.com/codex）
2. 连接 GitHub 仓库
3. 描述任务
4. Codex 在云端运行
5. 改完后生成 PR

## 核心命令

\`\`\`bash
codex cloud          # 在终端里浏览/执行 Codex Cloud 任务
codex apply          # 把 Codex Cloud 生成的 diff 应用到本地
\`\`\`

## 安全考虑

- Cloud 任务可能自动 push
- Cloud 任务可能执行命令
- **建议：先用 sandbox 模式 + 关键操作 review**

## 新手建议

暂时不用 Cloud，等你熟悉本地 Codex 后再扩展。
`,

    feynman: `
### 💡 Codex Cloud = 远程的 Codex 实习生

你不在办公室，但公司有个紧急 bug 要修？
→ 让 Codex Cloud 帮你修，改完 PR 自动发给你 review

| 场景 | 用本地 | 用 Cloud |
|---|---|---|
| 日常写代码 | ✅ |  |
| 紧急修 bug（不在电脑前） |  | ✅ |
| 跑一次性脚本 |  | ✅ |
| 涉及本地数据库 | ✅ |  |
`,

    quiz: [
      {
        q: '下面哪个场景最适合 Codex Cloud？',
        options: [
          '本地调复杂 bug',
          '不在电脑前，但 GitHub 上有 issue 要处理',
          '实时交互调试',
          '本地数据库操作'
        ],
        answer: 1,
        explain: '不在电脑前但需要处理 GitHub issue——Cloud 完美匹配。'
      },
      {
        q: '"codex apply" 是什么命令？',
        options: [
          '应用 Codex Cloud 生成的 diff 到本地',
          '应用 patch',
          '提交 commit',
          '切换模型'
        ],
        answer: 0,
        explain: '原书原话：codex apply 把 Codex Cloud 生成的 diff 应用到本地。'
      },
      {
        q: 'Codex Cloud 的核心风险是？',
        options: [
          '慢',
          '可能自动 push / 执行命令',
          '收费贵',
          '不支持中文'
        ],
        answer: 1,
        explain: 'Cloud 任务可能自动 push 和执行命令——需要 sandbox + review。'
      }
    ],

    prompt: {
      scenario: `**场景**：你想用 Codex Cloud 帮你做一个"自动给 GitHub issue 打标签"的工具。

请写 prompt 让 Codex 帮你**列出实现方案和风险点**（不实际部署）。`,
      requirements: [
        '列出 Codex Cloud + GitHub Action 的集成步骤',
        '说明怎么触发（定时 / issue 创建）',
        '列出 3 个安全风险（误打标签、Token 泄露、频率限制）',
        '给"必须人工确认"的操作清单',
        '不要 Codex 实际去跑'
      ],
      tips: [
        'GitHub Action 是 Cloud 自动化的常见搭配',
        '"Token 泄露"风险必须强调',
        '"不要 Codex 实际跑"——安全红线'
      ],
      example: `请帮我设计"Codex Cloud + GitHub Action 自动给 issue 打标签"方案（不实际部署）。

输出：
1. 集成步骤（≤ 6 步）
2. 触发方式（定时 vs issue 创建）
3. 3 个安全风险（误打标签、Token 泄露、频率限制）+ 应对
4. 必须人工确认的 4 个操作
5. 给"什么时候不要用这个方案"的 3 个建议

格式：表格，不超过 400 字。`
    }
  },
  {
    id: 'p3-l7',
    title: '记忆系统：让 Codex 记住你的偏好',
    subtitle: '让 Codex 越用越像你专属的 AI 助手',
    learn: `
## Codex 记忆系统

Codex 可以记住你的偏好、习惯、项目规则——
下次再用时不用重新告诉它。

## 3 层记忆

### 1. 全局记忆
跨项目生效。比如：
- "我习惯用中文回答"
- "我讨厌 emoji"
- "代码注释用英文"

### 2. 项目记忆
只在某个项目生效。在 AGENTS.md 或专门的 memory 文件里。

### 3. 对话记忆
只在当前对话里有效。对话结束就丢。

## 怎么用

\`\`\`bash
/memories            # 配置记忆
\`\`\`

Codex 会：
- 读取你之前设置的偏好
- 在合适的时机自动用
- 也会主动把"看起来该记住的事"写入记忆

## 典型记忆内容

\`\`\`markdown
# 用户的偏好

- 回答用中文，技术术语保留英文
- 代码注释用英文，正文用中文
- 不要堆砌 emoji，最多 1-2 个
- 喜欢具体的例子，不喜欢抽象描述
- 项目习惯：每个项目先 git init
- 危险命令必须先解释再问
\`\`\`

## 记忆什么时候会"坏事"

- 记忆太多 → 上下文爆掉
- 记忆过时 → Codex 还在用旧规则
- 记忆冲突 → 不同项目规则不同但用错了

**建议**：每 3 个月清理一次记忆。
`,

    feynman: `
### 💡 记忆 = 给 Codex 的"便签本"

想象新员工入职时：
- 公司告诉他"我们的代码风格"（全局记忆）
- 项目负责人告诉他"这个项目的特殊规则"（项目记忆）
- 今天告诉他"这个会议 3 点开始"（对话记忆）

记忆就是 Codex 的"便签本"——把每次都要重复说的话写下来。
`,

    quiz: [
      {
        q: '"回答用中文，代码注释用英文" 应该放在哪层记忆？',
        options: ['全局记忆', '项目记忆', '对话记忆', '不能记忆'],
        answer: 0,
        explain: '这种跨项目通用的偏好应该放在全局记忆。'
      },
      {
        q: '记忆系统可能"坏事"的原因？',
        options: [
          '记忆太多、记忆过时、记忆冲突',
          '记忆太短',
          '记忆用英文',
          '记忆免费'
        ],
        answer: 0,
        explain: '原书隐含：记忆需要定期清理，不然会过期、冲突、占上下文。'
      },
      {
        q: '配置记忆的命令？',
        options: ['/memory', '/memories', '/init', '/skills'],
        answer: 1,
        explain: '原书原话：/memories 配置记忆。'
      }
    ],

    prompt: {
      scenario: `**场景**：你想给 Codex 配置一份"个人偏好记忆"，让它以后回答都更符合你的风格。

请写 prompt 让 Codex 帮你**生成这份偏好清单**（markdown）。`,
      requirements: [
        '语言偏好（中文 + 英文术语）',
        '格式偏好（不堆 emoji / 喜欢表格 / 喜欢具体例子）',
        '代码偏好（注释用英文 / 函数命名 / 错误处理）',
        '风险偏好（危险命令必须先解释）',
        '不超过 10 条'
      ],
      tips: [
        '每条偏好要"可执行"——Codex 看完知道怎么做',
        '不要写"我喜欢简洁"这种废话，要写"单段不超过 100 字"',
        '"风险偏好"是记忆里最重要的部分'
      ],
      example: `请帮我生成一份"Codex 个人偏好记忆清单"（markdown）。

要求：
1. 5-10 条偏好
2. 每条具体到"可执行"（Codex 看完知道怎么做）
3. 覆盖：语言、格式、代码、风险 4 个维度
4. 结尾给"如何让 Codex 自动用这些偏好"的说明

格式：表格 + 列表，总字数不超过 400 字。`
    }
  }
];