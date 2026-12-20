# Freebuff 中文化词典翻译规范（github-chinese 风格）

你在为油猴汉化脚本编译「英文原文 → 简体中文」词典。词典按**整句归一化匹配**，所以 key 必须与候选列表里的字符串**逐字符一致**（不要改大小写、标点、空格）。

## 风格

- github-chinese 风格：界面词意译成自然中文；营销短句也译成通顺的普通话，不要直译腔、不要机翻腔。
- 人称：用「你」，不用「您」。谈到 Buffy 时用「他」（站点原文就是 he）。
- 简洁：按钮/标签用最短的中文（2–4 字）；标题短句尽量短。
- 中文标点：句内用中文标点（，。：、；），译文末尾不加句号（原文没句号时）；原文带 `…` 就保留 `…`；原文带 `$1` 这类占位符原样保留。
- 保留前后空格？不用，key 是 trim 过的，译文也不带首尾空格。

## 术语表（统一用词）

| 英文 | 中文 |
|---|---|
| agent / coding agent | 智能体 / 编程智能体 |
| subagent | 子智能体 |
| workspace | 工作区 |
| cloud VM | 云虚拟机 |
| CLI | CLI |
| repo / repository | 仓库 |
| pull request / PR | PR |
| deployment / deploy | 部署 |
| dashboard | 仪表板 |
| doc / docs（名词） | 文档 |
| sheet | 表格 |
| slides / deck | 幻灯片 |
| chat（名词，指对话） | 对话 |
| chat（产品名 Chat） | 聊天 |
| Code（产品名） | 代码 |
| Code mode | 代码模式 |
| Chat mode | 聊天模式 |
| Website Builder | 网站构建器 |
| Cowork | Cowork（产品名保留） |
| sandbox | 沙箱 |
| preview | 预览 |
| publish | 发布 |
| template | 模板 |
| skill(s) | 技能 |
| artifact(s) | 产物 |
| integration(s) | 集成 |
| run（一次运行） | 运行 |
| session | 会话 |
| composer | 输入框 |
| hooks | 钩子 |
| MCP servers | MCP 服务器 |
| sign in / log in | 登录 |
| sign up | 注册 |
| fork（对话） | 创建分支 |
| incognito | 无痕 |
| quests | 任务 |
| streaks | 连续天数 |
| rewards | 奖励 |
| credits | 额度 |
| free / Free | 免费 |
| unlimited | 不限量 |
| ads / Ad | 广告 |
| sponsored | 赞助 |
| billing | 账单 |
| settings | 设置 |
| appearance | 外观 |
| theme | 主题 |
| mobile | 手机版（下载语境）/ 移动端 |
| desktop | 桌面端 |
| terminal | 终端 |
| browser | 浏览器 |
| Try Freebuff | 试用 Freebuff |
| Get started | 开始使用 |
| Learn more | 了解更多 |
| Start building | 开始构建 |
| Continue on web | 或直接在网页端继续 |
| Download for Windows | 下载 Windows 版 |
| Download for mobile | 下载手机版 |
| Other downloads | 其他下载 |
| Skip to content | 跳到正文 |
| Back to top | 回到顶部 |
| Is it free? | 真的免费吗？ |

## 什么不要翻（直接不写进 JSON）

- 代码、变量名、文件名、shell 命令、URL、邮箱、$ 金额、数字、时间（9:41、24 min）
- 模型名：DeepSeek V4.1 Flash、Solar Pro 4、Claude Code、Codex、GPT 5.6 Luna、Gemini、Opus 5 等
- 公司/产品/品牌/服务名：Freebuff、Buffy、Codebuff、GitHub、Gmail、Slack、Notion、Linear、Stripe、Supabase、Vercel、PostHog、Sentry、Resend、Cloudflare、Apple、Google、Microsoft、Discord 等（可保留英文）
- 人名、地名、城市、国家、餐厅名、游戏名、工具名、模板名、作品标题（如 Casa Verde、Lisbon、Buffycraft、Chess、Aether OS、Archil…）
- 单个人名缩写/首字母（AC、MK、DO）、演示用邮箱（alex@acme.dev）、演示用仓库名（acme-web、marketing-site）
- 被拆成单词的句子碎片（单个词且脱离上下文没意义，如 "The"、"read"、"on"、"and"），**整句的 key 会另外出现，只翻整句**
- 用户生成内容（社区里的游戏标题、工具标题、作品名）
- 已经是中文的字符串

## 必须翻的

- 导航、页脚、按钮、菜单、表单标签/占位符、空状态、提示语、设置项、错误提示、快捷键说明
- 各产品页/营销页的标题、副标题、正文段落、卡片标题+说明、FAQ 问答、对比表格里的文字
- 演示/模拟界面里的对话文本（用户说的话、Buffy/智能体的回复），即使在截图式 mockup 里也要翻；但保留代码、餐厅名、机场名等专名
- 变量句里带数字的，例如 "Used by 1,173,426 developers" 这类具体数字串可以跳过（脚本另有正则规则处理）；但 "Used by over a million developers" 请翻

## 输出

- 写**一个 JSON 对象**到指定文件：`{"英文原文": "中文译文", ...}`，UTF-8，不转义中文。
- 只包含你翻的条目；跳过的不写。不要注释、不要 markdown。
- 写完后用 `python -c "import json;d=json.load(open(r'文件路径',encoding='utf-8'));print(len(d))"` 验证 JSON 合法。
- 最终回复只需要：输出文件路径 + 条目数 + 你跳过的典型例子（各 3 个即可）。

## 例句参考

- "An assistant that gets things done" → "一个能把事办成的助手"
- "A coding agent on every device" → "每个设备上的编程智能体"
- "Answers, docs, sheets and slides" → "答疑、文档、表格和幻灯片"
- "Describe a site and publish it" → "描述一个网站，直接发布"
- "How every part works" → "各部分如何运作"
- "One free AI for everything" → "一个免费的 AI，搞定一切"
- "Unlimited AI for all your life." → "陪你一生的不限量 AI。"
- "Automate your life, ship code, ask questions." → "把生活自动化，写代码，问问题。"
- "Free and unlimited." → "免费、不限量。"
- "On every device you own." → "覆盖你手头的每一台设备。"
- "How is this completely free?" → "怎么做到完全免费的？"
- "Ship from anywhere." → "随时随地写代码上线。"
- "Explore Code" → "了解代码"
- "Meet Buffy" → "认识 Buffy"
- "Freebuff gets it done." → "Freebuff 帮你办妥。"
- "New chat" → "新对话"
- "New project" → "新项目"
- "Dark mode toggle" → "深色模式开关"
- "Worked" → "已运行"（演示里的 Worked 标签；"Worked for 24s" 用正则规则，不用写）
- "Delivered" → "已送达"
- "Try it" → "试试看"
- "Read the post" → "阅读文章"
- "Products" → "产品"
- "Community" → "社区"
- "Advertise" → "广告合作"
- "Store" → "商店"
- "Terms" → "服务条款"
- "Privacy" → "隐私政策"
- "Docs" → "文档"
- "Blog" → "博客"
- "FAQ" → 保留
- "Copy" → "复制"
- "Send" → "发送"
