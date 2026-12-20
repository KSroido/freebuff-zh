// ==UserScript==
// @name         Freebuff 中文化插件
// @namespace    https://github.com/KSroido/freebuff-zh
// @version      1.0.0
// @description  Freebuff 网站中文化：词典整句替换 + 归一化容错 + 漏译收集。参考 github-chinese 的做法，非机器翻译。
// @author       KSroido
// @homepageURL  https://github.com/KSroido/freebuff-zh
// @supportURL   https://github.com/KSroido/freebuff-zh/issues
// @license      MIT
// @match        https://freebuff.com/*
// @match        https://www.freebuff.com/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM_setClipboard
// @grant        GM_addStyle
// @connect      cdn.jsdelivr.net
// @connect      raw.githubusercontent.com
// @downloadURL  https://cdn.jsdelivr.net/gh/KSroido/freebuff-zh@main/dist/freebuff-zh.user.js
// @updateURL    https://cdn.jsdelivr.net/gh/KSroido/freebuff-zh@main/dist/freebuff-zh.user.js
// @noframes
// ==/UserScript==

(() => {
  // src/dict/zh.json
  var zh_default = { "— sponsored — Ship faster with Vercel. vercel.com": "— 赞助 — 用 Vercel 上线更快。vercel.com", ", funded by ads.": "，由广告资助。", ", get the": "，下载", ", keyed by the Stripe account. Over the limit returns 429 with a Retry-After header.": "，以 Stripe 账户为键。超出限制会返回 429，并带上 Retry-After 头。", ", or check our full guides on": "，或查看我们的完整指南：", ". Forever.": "。永久。", ". Your daily budget is charged while the campaign runs.": "。广告活动运行期间会持续占用每日预算。", "› add google login to my app": "› 给我的应用加上 Google 登录", "/ mo": "/ 月", "/ mo on the Claude API at heavy use": "/ 月（Claude API 重度使用）", "/ month": "/ 月", "/ yr": "/ 年", "© 2026 Freebuff. All rights reserved.": "© 2026 Freebuff 保留所有权利。", "✔ code-reviewer subagent · looks good": "✔ 代码审查子智能体 · 看着没问题", "✔ Read 142 files · mapped the auth flow": "✔ 读取 142 个文件 · 梳理了认证流程", "$ 1,200 / yr": "$1,200 / 年", "$ 120 / yr": "$120 / 年", "$ 2,400 / yr": "$2,400 / 年", "$ 240 / yr": "$240 / 年", "$ 720 / yr": "$720 / 年", "$0 / yr": "$0 / 年", "$0 forever for students, funded by ads.": "$0 永久面向学生，由广告资助。", "$0 forever, funded by ads.": "永久 $0，由广告买单。", "$1,250 / mo": "$1,250 / 月", "$100,000–$249,999 / month": "$100,000–$249,999 / 月", "$15,000–$49,999 / month": "$15,000–$49,999 / 月", "$25 a seat.": "$25 一个席位。", "$25 per developer per month.": "每位开发者每月 $25。", "$25 unlimited": "不限量 $25", "$250,000+ / month": "$250,000+ / 月", "$30+ a day, like Anthropic’s top 10%": "每天 $30+，相当于 Anthropic 前 10% 的用户", "$31,500 / mo": "$31,500 / 月", "$31,500 / mo on the Claude API at heavy use": "Claude API 重度使用 $31,500 / 月", "$50,000–$99,999 / month": "$50,000–$99,999 / 月", "$630 heavy use": "重度使用 $630", "$7,260 per developer": "每位开发者 $7,260", "1 color": "1 种颜色", "1 of 5: Above input": "第 1 个，共 5 个：输入框上方", "1 stop": "经停 1 次", "10 devs": "10 位开发者", "100 devs": "100 位开发者", "100% free": "100% 免费", "100% free AI web app builder with fully managed agentic hosting — from prompt to live app on its own URL.": "100% 免费的 AI 网页应用构建器，自带全托管的智能体托管——从一句提示词到拥有独立 URL 的上线应用。", "1M total users": "100 万用户", "2 colors": "2 种颜色", "2 files changed": "2 个文件有改动", "20 passed": "20 个通过", "25 devs": "25 位开发者", "250 devs": "250 位开发者", "3 carnitas tacos and guac, $23.80 with delivery. say yes and i'll order": "3 个慢炖猪肉卷饼加牛油果酱，含配送 $23.80。你说行我就下单", "3 files changed": "改动 3 个文件", "30 hours": "30 小时", "30 hours every day.": "每天 30 小时。", "30 hours every day. Spend them on any mix of these models. No subscription required.": "每天 30 小时。可任意组合用在上述模型上，无需订阅。", "4 failed": "4 个失败", "5 seats": "5 个席位", "50 × $25 / month": "50 × $25 / 月", "50 devs": "50 位开发者", "50 heavy users: $31,500 a month on the API, $1,250 on Freebuff.": "50 位重度用户：在 API 上每月 $31,500，在 Freebuff 上 $1,250。", "64-bit": "64 位", "A 100% free coding agent, right from your terminal.": "100% 免费的编程智能体，就在你的终端里。", "A browser of its own.": "自带一个浏览器。", "A browser of its own. Freebuff opens sites in the cloud, clicks and types, and comes back with the answer.": "自带一个浏览器。Freebuff 在云端打开网站，点击、输入，然后带着答案回来。", "A coding agent in a full cloud IDE, working on any GitHub repo — editor, terminal, and a real sandbox. Nothing to install.": "跑在完整云端 IDE 里的编程智能体，任何 GitHub 仓库都能开工——有编辑器、终端和真正的沙箱，什么都不用装。", "A coding agent on every device": "每个设备上的编程智能体", "A coding agent on your desktop, phone and terminal that writes, runs and tests your code.": "桌面端、手机和终端上的编程智能体，会写、会运行、会测试你的代码。", "A coding agent on your desktop, phone and terminal.": "桌面端、手机和终端上的编程智能体。", "A faster path from your first commit to production": "从第一次提交到上线，走更快的路", "A fixed daily budget buys up to one verified engagement per": "固定每日预算最多可买到一次已验证互动，单价", "A fixed daily budget buys up to one verified engagement per $0.50. Your daily budget is charged while the campaign runs.": "固定每日预算最多可买到一次已验证互动，单价 $0.50。广告活动运行期间会持续占用每日预算。", "A free AI chat that researches and thinks deeply to answer your questions.": "免费的 AI 对话，会深入研究、深度思考来回答你的问题。", "A free assistant that automates your life": "一个把生活自动化的免费助手", "A landing page for my bakery": "我的面包店落地页", "a month on the API,": "在 API 上每月，", "a month per heavy user on the Claude API": "每月每位重度用户在 Claude API 上的花费", "a month per seat on Freebuff, unlimited": "每月每席位，Freebuff 不限量", "A personal assistant, in one thread.": "一个私人助理，尽在一个对话串里。", "A portfolio for my photography": "我的摄影作品集", "A practical workflow for indie developers and small teams to build, preview, test, and ship frontend, backend, auth, and database changes in one free loop.": "一套面向独立开发者和小团队的实用工作流：在一个免费闭环里完成前端、后端、认证和数据库的构建、预览、测试与上线。", "A site for my yoga studio where people can book a class": "给我的瑜伽馆做个能预约课程的网站", "A team of": "一支", "A team of 50 developers": "一支 50 位开发者的团队", "A wedding website with RSVPs": "带出席回复的婚礼网站", "A world of": "一个充满", "A world of builders.": "构建者的世界。", "a year": "一年", "Above input": "输入框上方", Accept: "接受", "Access tier": "访问等级", Accessories: "配饰", "Acme gives every push its own preview link, and a faster path from your first commit to production.": "Acme 为每次推送生成独立的预览链接，让从第一次提交到上线的路更快。", "Acme gives every push its own preview link, and a faster path from your first commit to production. (Ad)": "Acme 为每次推送生成独立的预览链接，让从第一次提交到上线的路更快。（广告）", "Acme launch": "Acme 上线", "Acme preview campaign delivery": "Acme 预览活动投放", Active: "投放中", Ad: "广告", "Ad placement previews": "广告位预览", "Ad previews": "广告预览", "Add a dark mode toggle to settings": "在设置中添加深色模式开关", "Add a dark mode toggle to the settings page": "在设置页添加深色模式开关", "Add a keyboard shortcut for it too": "顺便也给它加个快捷键", "Add a message to the queue…": "向队列添加一条消息…", "Add a pricing page": "添加定价页", "Add a pricing page with monthly and annual plans": "添加带月付和年付方案的定价页", "Add a test for the 429 path": "为 429 分支补充测试", "Add account": "添加账户", "Add Acme deploys to this project": "为此项目添加 Acme 部署", "Add by email": "通过邮箱添加", "add google login to my app": "给我的应用加上 Google 登录", "Add opening hours": "添加营业时间", "Add our pixel or connect a server postback. Conversions appear alongside clicks in your dashboard.": "添加我们的像素代码或接入服务器回传，转化数据会和点击一起出现在你的仪表板里。", Added: "已添加", "Added a pricing page with a monthly / annual toggle and": "添加了带月付 / 年付切换的定价页，以及", "Added a sliding-window limiter in": "添加了滑动窗口限流器，位于", "Added a test that freezes the clock on the boundary. All 21 pass, 20 runs in a row.": "新增了一个冻结时钟的边界测试。21 项全部通过，连续跑了 20 次。", "Added a theme toggle under Settings → Appearance. It follows the system theme by default and remembers an explicit choice in localStorage.": "在「设置 → 外观」里加了主题开关。默认跟随系统，也会记住你手动选的主题。", "Added a toggle under Settings → Appearance. It follows the system theme by default.": "在设置 → 外观下添加了开关，默认跟随系统主题。", Ads: "广告", "Ads pay for it, so you don’t. Use it as much as you like.": "广告替你买单，你不用花钱。想用多少用多少。", Advertise: "广告合作", "Advertise with Freebuff": "在 Freebuff 投放广告", Advertisers: "广告主", 'Advertisers pay for it. Freebuff shows ads inside the app, labeled "Sponsored". Some agent suggestions are sponsored too: they name the sponsor, carry the same label, and only run if you click Accept.': "广告主买单。Freebuff 会在应用内展示广告，标注为「赞助」。部分智能体建议也由赞助方提供：它们会写明赞助方、带同样的标注，并且只有你点击「接受」才会执行。", Afghanistan: "阿富汗", Agentic: "智能体", "AI chat": "AI 聊天", "AI coworker": "AI 同事", "AI study assistant": "AI 学习助手", "AI website builder": "AI 网站构建器", "Al pastor tacos": "菠萝烤肉卷饼", Albania: "阿尔巴尼亚", "Alfama on foot, lunch at Time Out Market, sunset from Miradouro da Senhora do Monte.": "步行逛 Alfama，在 Time Out Market 吃午饭，到 Miradouro da Senhora do Monte 看日落。", Algeria: "阿尔及利亚", All: "全部", "All sales are final, so we don’t take returns or exchanges. If something arrives damaged or isn’t what you ordered, email": "所有售出均为最终销售，我们不接受退货或换货。如果收到的商品有损坏或与订单不符，请发邮件至", "Also add a regression test that freezes the clock": "再加一个冻结时钟的回归测试", "An assistant that gets things done": "一个能把事办成的助手", "An assistant that orders dinner, books trips and answers email, and texts you when it’s done.": "一个会订晚餐、订行程、回邮件，办完还会给你发消息的助手。", "An email or a Slack message can start him.": "一封邮件或一条 Slack 消息就能启动他。", "An illustrative Freebuff CLI session: asked to fix a flaky login test, it reproduces the failure, reads the test helper, replaces a fixed delay with a wait for the redirect, and passes twenty runs in a row.": "一段 Freebuff CLI 会话示意：让它修一个时好时坏的登录测试，它先复现失败，读测试辅助函数，把固定延时换成等待重定向，然后连续二十次运行全部通过。", and: "和", "and the post is drafted. want to read it?": "文章也起草好了。要看看吗？", Andorra: "安道尔", Angola: "安哥拉", "Announcing 100% free GPT 5.6 Luna\n\nUse the model in any of our 5 products from coding agents to chat\n\n👉 freebuff.com": "宣布 100% 免费的 GPT 5.6 Luna\n\n在我们的 5 款产品里都能用这个模型，从编程智能体到聊天\n\n👉 freebuff.com", "Answers, docs, sheets and slides": "答疑、文档、表格和幻灯片", "Anthropic, Claude Code cost docs": "Anthropic《Claude Code 成本文档》", "Any logos or product names may be trademarks of others. All rights reserved.": "任何标识或产品名称都可能是他人的商标。保留所有权利。", "Any recommendations for a free coding agent a first year computer science student can use for class projects?": "大一计算机学生做课程项目，有推荐的免费编程智能体吗？", "Any time": "任意时间", "Any time in the console. Your reporting stays available after you pause or end a campaign.": "在控制台里随时可以。暂停或结束后，报表仍然可查。", "API at heavy use ($30+ a day per developer). Plans at list price.": "API 重度使用（每位开发者每天 $30+）。套餐按标价计算。", "API errors": "API 错误", "API health": "API 健康度", "API service": "API 服务", "App navigation": "应用导航", "App preview": "应用预览", "Appearance.": "外观。", "approve the payment and it is on its way": "批准付款，订单马上发出", "Apps & downloads": "应用与下载", "apps, or install the CLI with": "应用，或用下面的命令安装 CLI：", "Architecture portfolio": "建筑作品集", "Architecture studio": "建筑工作室", Argentina: "阿根廷", Armenia: "亚美尼亚", Artifacts: "产物", Aruba: "阿鲁巴", "As an anti-abuse measure to keep free access to one account per person so automated farms cannot abuse free inference. Most regular developers never see a phone check, and government ID verification is not required.": "这是反滥用措施，确保一人一号地提供免费使用，避免自动化农场滥用免费推理。大多数普通开发者不会遇到手机验证，也不需要政府证件核验。", "Ask anything and get an answer, or a doc, sheet or deck you can edit and share.": "问任何问题都能得到回答，还能拿到可编辑、可分享的文档、表格或幻灯片。", "Ask anything.": "想问什么都可以。", "Ask anything. Get a doc, sheet or deck back.": "想问什么都可以。拿回一份文档、表格或幻灯片。", "Ask for a change on the bus. It’s live when you get off.": "在公交上提个修改，下车时它已经上线了。", "Ask Freebuff": "问问 Freebuff", "Ask your first question.": "问出你的第一个问题。", "Ask your first question. Free and unlimited.": "问出你的第一个问题。免费、不限量。", "at any time.": "随时。", "Attach files": "添加文件", "Attach folder": "添加文件夹", Australia: "澳大利亚", Austria: "奥地利", "Automate your life, ship code, ask questions.": "把生活自动化，写代码，问问题。", "Automation script": "自动化脚本", "Available everywhere": "随处可用", "Average · $200": "平均 · $200", Azerbaijan: "阿塞拜疆", Back: "后退", "Back to top": "回到顶部", Bahrain: "巴林", Balanced: "均衡", Bangladesh: "孟加拉国", "banner ad preview: Ship with Acme. A faster path from your first commit to production": "横幅广告预览：和 Acme 一起上线。从第一次提交到上线，走更快的路", "Bar & lounge": "酒吧与休闲吧", Barbados: "巴巴多斯", "Because ads cover the inference costs, Freebuff gives everyone free unlimited usage of its powerful coding models (including DeepSeek V4.1 Flash, which performs at Claude Opus 5 level on benchmarks) with no subscription, credit card, API key or monthly cap. Optional": "因为广告覆盖了推理成本，Freebuff 让所有人免费不限量使用它强大的编程模型（包括基准测试达到 Claude Opus 5 水准的 DeepSeek V4.1 Flash），无需订阅、信用卡、API key，也没有每月上限。可选的", "Because every free account costs us real money in AI inference, automated farms creating thousands of accounts would threaten free unlimited access for real developers. As an anti-abuse measure, we may ask suspicious or bulk signups to verify a phone number by text message, and a device-identification service checks for automated farms. Most regular developers never see these checks. The": "因为每个免费账号都会让我们在 AI 推理上花掉真金白银，若自动化农场批量注册成千上万个账号，就会威胁到真实开发者的免费不限量使用。作为反滥用措施，我们可能要求可疑注册或批量注册通过短信验证手机号，同时由设备识别服务排查自动化农场。大多数普通开发者根本碰不到这些检查。具体说明见", Belarus: "白俄罗斯", Belgium: "比利时", Benin: "贝宁", "Best Alternatives to Claude Code When You Can't Keep Paying $100 a Month": "每月 100 美元实在付不起时，Claude Code 的最佳替代品", "Best Free AI Coding Options When Free Plans Run Out Mid-Task": "免费方案在任务中途用完时，最好的免费 AI 编程选择", Billing: "账单", "Blank website": "空白网站", Blog: "博客", "Blossom theme": "花语主题", Bolivia: "玻利维亚", "Book a class": "预约课程", "book the signing call?": "要约签约通话吗？", "Bosnia & Herzegovina": "波斯尼亚和黑塞哥维那", Botswana: "博茨瓦纳", "Boutique hotel": "精品酒店", Brazil: "巴西", "Breathe. Move. Rest.": "呼吸。舒展。休息。", "Bring your requirements. We’ll tell you plainly what we support today.": "把你的需求提出来，我们会直说目前支持什么。", "British Virgin Islands": "英属维尔京群岛", "Browse Freebuff products": "浏览 Freebuff 产品", Browser: "浏览器", "Browser extension": "浏览器扩展", "Browser menu": "浏览器菜单", "browser workspace": "浏览器工作区", Brunei: "文莱", "Budget for the move": "搬家预算", "Budgets and trackers with working formulas.": "带可用公式的预算表和追踪表。", "Buffy chat": "Buffy 对话", "Buffy gets it done.": "Buffy 帮你办妥。", "Buffy gets it done. Dinner ordered, trips booked, emails answered.": "Buffy 帮你办妥。晚餐订好了，行程订好了，邮件也回了。", "Buffy runs your errands.": "Buffy 帮你跑腿办事。", "Buffy runs your errands. He orders, books, replies and follows up. Free and unlimited.": "Buffy 帮你跑腿办事。他下单、预订、回消息、跟进到底。免费、不限量。", "Buffy: Free AI assistant that automates your life": "Buffy：帮你把生活自动化的免费 AI 助手", "Bug tracker": "缺陷跟踪", "Bug triage": "缺陷分诊", "Build a site for my coffee cart in Lisbon": "给我在里斯本的咖啡车做个网站", "Build in your browser": "在浏览器里构建", "Build it together.": "一起构建。", "Build it together. Share a project and your team joins every session: the same chats, the same code, live.": "一起构建。分享一个项目，团队就能加入每个会话：同样的对话、同样的代码，实时同步。", "Build with AI. Sign-in, databases, and publishing built in.": "用 AI 构建。登录、数据库和发布功能全部内置。", "builders.": "构建者的世界。", "Building now": "正在构建", Bulgaria: "保加利亚", "Burger delivery": "汉堡外送", "Burkina Faso": "布基纳法索", Burundi: "布隆迪", "By continuing, you agree to the": "继续即表示你同意", "By continuing, you agree to the Terms and Privacy Policy": "继续即表示你同意《服务条款》和《隐私政策》", Calendar: "日历", Cambodia: "柬埔寨", Cameroon: "喀麦隆", Campaign: "广告活动", Campaigns: "广告活动", "Can edit": "可编辑", "Can I bring my own design or theme?": "可以带上我自己的设计或主题吗？", "Can I deploy and host my app for free?": "可以免费部署和托管我的应用吗？", "Can I pause a campaign?": "可以暂停广告活动吗？", "Can I return or exchange an order?": "可以退换货吗？", "Can I run agentic ads from the console?": "可以在控制台投放智能体广告吗？", "Can view": "可查看", "Can we try it first?": "可以先试用吗？", "Can you put the demo online?": "能把演示站上线吗？", Canada: "加拿大", "Carnitas tacos": "慢炖猪肉卷饼", Cart: "购物车", "Cart at Casa Verde": "Casa Verde 购物车", "Casa Verde, Order placed": "Casa Verde，已下单", Categories: "分类", Chad: "乍得", Changes: "改动", "Charity impact": "公益影响力", "Chart last month of API errors from these logs": "用这些日志画出上个月的 API 错误图表", "Chart metric": "图表指标", "Chart where my money went from this bank export": "把这份银行流水花在哪了画成图表", Chat: "聊天", "Chat layout": "对话布局", "Chat options": "对话选项", "Chat pane": "对话面板", Chats: "对话", "Check and schedule events": "查看并安排日程", "Check the installer’s signature.": "核查安装程序的签名。", "Check the installer’s signature. On a Mac, the app opens without an unidentified-developer warning because Apple has notarized it. On Windows, the installer’s Digital Signatures tab shows a verified publisher.": "核查安装程序的签名。在 Mac 上，由于 Apple 已完成公证，应用打开时不会出现“未识别开发者”警告；在 Windows 上，安装程序的「数字签名」选项卡会显示已验证的发布者。", Chile: "智利", China: "中国", "Chips and guacamole": "玉米片配牛油果酱", "Choose a time": "选择时间", "Choose ad preview": "选择广告预览", "City marathon": "城市马拉松", Classes: "课程", "Claude Code API, heavy use": "Claude Code API，重度使用", "Claude Code use per developer": "每位开发者的 Claude Code 使用量", Clicks: "点击", "Climate data story": "气候数据故事", Close: "关闭", Clothing: "服装", Cloud: "云端", "Cloud browser": "云浏览器", Code: "代码", "code-reviewer subagent · looks good": "代码审查子智能体 · 看着没问题", "Code, build apps, and chat with AI for free.": "写代码、做应用、和 AI 聊天，全都免费。", "Codex has a free tier now but I hit the limit fast. What do people move to that has no limit?": "Codex 现在有免费档，但我很快就撞上限。大家都在换用什么不限量的？", "coding agent": "编程智能体", "Coding Agents That Can Control a Browser (and Don't Feel Like a Terminal Exam)": "能操控浏览器的编程智能体（而且不像在考终端）", "Coding assessment": "编程测评", "Collapse Apps & downloads": "收起 应用与下载", "Collapse Chats": "收起对话", "Collapse left sidebar": "收起左侧边栏", "Collapse New project": "收起 新项目", "Collapse Projects": "收起项目", "Collapse right panel": "收起右侧面板", Colombia: "哥伦比亚", "Color themes": "配色主题", colors: "颜色", "Command line": "命令行", "Command Palette": "命令面板", "Command-line tool": "命令行工具", Communications: "通知与沟通", Community: "社区", "Community non-profit": "社区非营利", "Companies advertising on Freebuff": "在 Freebuff 投放广告的公司", Company: "公司", "Company *": "公司 *", "Company, seats, work email.": "公司、席位数、工作邮箱。", Comparisons: "对比", Conference: "会议", "Congo - Brazzaville": "刚果（布）", "Congo - Kinshasa": "刚果（金）", "Connect Calendar": "连接日历", "Connect Drive": "连接云盘", "Connect GitHub, Linear, Stripe and the rest of your stack. The agent uses them as it works.": "一键接入 GitHub、Linear、Stripe 和你的整套工具链，智能体干活时直接调用。", "Connect Gmail": "连接 Gmail", "Connect Linear": "连接 Linear", "Connect Notion": "连接 Notion", "Connect Outlook": "连接 Outlook", "Connect Slack": "连接 Slack", "Connect Stripe": "连接 Stripe", "Connect to GitHub": "连接 GitHub", "Connect your apps": "连接你的应用", "Connected apps": "已连接应用", "Connects to your apps.": "连着你的各个应用。", "Connects to your apps. Gmail, Calendar, Slack, Notion and thousands more.": "连着你的各个应用。Gmail、Calendar、Slack、Notion，还有成千上万个。", Conservation: "自然保护", "Contact sales": "联系销售", Content: "内容", Continue: "继续", "Continue on web": "或直接在网页端继续", "Continue with": "使用以下方式继续", "Continue with Apple": "使用 Apple 继续", "Continue with Google": "使用 Google 继续", Conversions: "转化", Copy: "复制", "Copy install command": "复制安装命令", "Costa Rica": "哥斯达黎加", "Côte d’Ivoire": "科特迪瓦", Countries: "国家", "Course platform": "课程平台", "Create and manage campaigns in minutes": "几分钟内创建并管理广告活动", "Creative agency": "创意机构", Croatia: "克罗地亚", "CSV, Excel.": "CSV、Excel。", Cuba: "古巴", "Custom MCP": "自定义 MCP", "Customer health": "客户健康度", Cyprus: "塞浦路斯", Czechia: "捷克", "Daily budget": "每日预算", "dana's contract just came in": "dana 的合同刚发过来", Dark: "深色", "Dark mode toggle": "深色模式开关", "Dark theme": "深色主题", Dashboards: "仪表板", "Data processing terms": "数据处理条款", "Day 1": "第 1 天", "Day 3": "第 3 天", "Day 5": "第 5 天", "Day 7": "第 7 天", "delete your account": "删除你的账号", Delivery: "投放", Denmark: "丹麦", "Deploy any app in one command": "一条命令部署任意应用", "Deployments, domains and logs": "部署、域名和日志", "Describe a site and publish it": "描述一个网站，直接发布", "Describe it and it’s live.": "描述一下，它就上线了。", "Describe it and it’s live. Free hosting, sign-in and a database, built in.": "描述一下，它就上线了。免费托管、登录和数据库，全都内置。", "Describe it, watch it build, publish it.": "描述出来，看它生成，然后发布。", "Describe the website you want to build…": "描述你想做的网站…", "Designer portfolio": "设计师作品集", "Desk booking": "工位预订", Desktop: "桌面端", "Desktop app": "桌面端应用", "Desktop for macOS, Windows & Linux": "桌面端：macOS、Windows 和 Linux", "Desktop, mobile, terminal and browser.": "桌面端、移动端、终端和浏览器。", "Developer tools": "开发者工具", developers: "开发者", "developers building": "位开发者正在构建", "developers building right now": "位开发者此刻正在构建", "Developers engage with your posts on X, Reddit, YouTube and GitHub from their own accounts. From $0.20 per verified result.": "开发者会用自己的账号在 X、Reddit、YouTube 和 GitHub 上参与你的帖子。每个已验证结果 $0.20 起。", devs: "位开发者", "Dinner ordered, trips booked, emails answered.": "晚餐订好了，行程订好了，邮件也回了。", Disconnect: "断开连接", Djibouti: "吉布提", "Do I need to know how to code to use Freebuff Web?": "用 Freebuff 网页版需要会编程吗？", "Do you ship worldwide?": "支持全球发货吗？", Docs: "文档", "Does Freebuff collect my data?": "Freebuff 会收集我的数据吗？", "Does Freebuff pay people to post or comment on Reddit?": "Freebuff 会付费让人在 Reddit 发帖或评论吗？", "Does Freebuff read files outside my project?": "Freebuff 会读取我项目之外的文件吗？", "Does Freebuff read files outside my project? No, with a few exceptions, such as files an agent reads in the conversation, files you share, and settings like your agent instructions and skills. See the Privacy Policy for details.": "Freebuff 会读取我项目之外的文件吗？不会，但有几项例外，例如智能体在对话中读取的文件、你分享的文件，以及智能体指令和技能这类设置。详情请见隐私政策。", "Does Freebuff require ID verification?": "Freebuff 需要身份验证吗？", "Dominican Republic": "多米尼加共和国", Done: "完成", "Done —": "已完成 —", "Done in 11s · 2 files changed": "11 秒完成 · 改动 2 个文件", "Done. The preview link is live.": "搞定。预览链接已上线。", "done. thursday at 2, invite sent": "搞定。周四下午 2 点，邀请已发出", Download: "下载", "Download for": "下载适用于", "Download for mobile": "下载手机版", "Download for Windows": "下载 Windows 版", "Download Freebuff for Linux .deb Arm64": "下载 Freebuff Linux .deb Arm64 版", "Download Freebuff for Linux .deb x86_64": "下载 Freebuff Linux .deb x86_64 版", "Download Freebuff for Mac Apple Silicon": "下载 Freebuff Mac Apple Silicon 版", "Download Freebuff for Mac Intel": "下载 Freebuff Mac Intel 版", "Download Freebuff for mobile": "下载 Freebuff 手机版", "Download Freebuff for Windows 64-bit": "下载 Freebuff Windows 64 位版", "Download Freebuff for Windows Arm64": "下载 Freebuff Windows Arm64 版", "Download Freebuff for Windows Older PCs": "下载 Freebuff Windows 旧款电脑版", "Download it from freebuff.com. macOS builds are signed and notarized by Apple, and Windows builds carry an Authenticode signature. Like any coding agent, it can read files and run commands in the projects you open, so use it on code you are comfortable sharing with AI model providers.": "从 freebuff.com 下载即可。macOS 版由 Apple 签名并公证，Windows 版带 Authenticode 签名。和任何编程智能体一样，它能读取你打开的项目里的文件并执行命令，所以请只在愿意与 AI 模型提供商共享的代码上使用。", "Draft the launch post": "起草发布文章", Drive: "云盘", "Dune theme": "沙丘主题", "Each tool’s higher individual plan at list price.": "各工具自身更高档的套餐，按标价计。", "Earn free hours": "赚取免费小时", Ecuador: "厄瓜多尔", Edit: "编辑", Effective: "生效日期", Egypt: "埃及", "El Salvador": "萨尔瓦多", Email: "邮箱", "Email me the desktop link": "把桌面端链接发到我邮箱", Engineering: "工程", "Enter a coding task or / for commands": "输入编程任务，或输入 / 使用命令", "Equatorial Guinea": "赤道几内亚", Espresso: "意式浓缩", "Estate agent": "房产中介", Estonia: "爱沙尼亚", Eswatini: "斯威士兰", Ethiopia: "埃塞俄比亚", Events: "事件", "Events studio": "活动工作室", "Every alternative costs more": "其他方案都比这贵", "Every chat and everything it made, on your phone.": "每个对话和它做出的所有东西，都在你手机上。", "every day.": "每天。", "Every device": "覆盖每台设备", "Every free AI coding tool I try cuts me off after about an hour. Which one lets you keep going?": "我试过的每个免费 AI 编程工具，用个把小时就把我掐断。哪个能让我一直用下去？", "Every morning, every Friday, or once next week.": "每天早上、每周五，或者下周来一次。", "Every seat includes": "每个席位包含", "Everyone signs in": "全员登录即可", Exhibition: "展览", "exist only if you want specific additional third-party models or extra parallel capacity. Payments go through our payment processor, so we never store your full card number. The longer version is in": "仅在你想要特定的额外第三方模型或更多并行容量时才存在。付款经由我们的支付处理商完成，因此我们从不保存你的完整卡号。更详细的说明见", "explains what each check collects and how long it is kept.": "，其中说明了每项检查收集哪些信息、保留多久。", "Explore Chat": "了解聊天", "Explore Code": "了解代码", "Explore Freebuff": "了解 Freebuff", "Explore more integrations": "探索更多集成", FAQs: "常见问题", "Featured integrations": "精选集成", "Fictional Acme campaign performance": "虚构的 Acme 广告活动表现", Files: "文件", "Find and organize Drive files": "查找并整理 Drive 文件", "Find the cheapest nonstop to Lisbon on May 12": "找 5 月 12 日飞往 Lisbon 的最便宜直飞航班", Finland: "芬兰", "Fintech landing": "金融科技落地页", "Fix checkout tests": "修结账测试", "fix the checkout tests and draft the launch post": "修好结账测试，再起草发布文章", "fix the failing checkout tests": "修一下失败的结账测试", "Fix the flaky auth test": "修一下那个时好时坏的登录测试", "Fix the flaky login test": "修好时好时坏的登录测试", "Fixed.": "修好了。", "fixed. all 42 tests pass": "修好了。42 个测试全部通过", "Fixed. The expiry check read the wall clock, so a run that crossed a second failed. It now reads the injected clock in auth/session.ts.": "修好了。过期检查之前读的是系统时钟，所以刚好跨秒的那次运行会失败。现在改为读取注入的时钟，见 auth/session.ts", Flights: "航班", "Flights to Lisbon": "飞往 Lisbon 的航班", "Food ordering": "餐饮点单", Footer: "页脚", "For more information, visit": "更多信息请访问", "For more information, visit freebuff.com": "更多信息请访问 freebuff.com", "for students": "面向学生", "For the overflow: developers who hit their limits, and the big jobs like migrations and long agent runs.": "用来兜住溢出的需求：额度用完的开发者，以及迁移、长时间智能体任务这类大活。", Forward: "前进", France: "法国", "Free Access and Human Use": "免费访问与人类使用", "Free AI Coding Tools for Bootcamp Students: What to Use for Practice Projects": "给编程训练营学生的免费 AI 编程工具：练习项目该用什么", "Free AI coding tools for side projects and MVP builds at $0 a month (2026)": "每月 $0 的免费 AI 编程工具，用于副业项目和 MVP 构建（2026）", "Free and unlimited.": "免费、不限量。", "Free and unlimited. On every device you own.": "免费、不限量。覆盖你手头的每一台设备。", "Free cloud browsers.": "免费云端浏览器。", "Free cloud browsers. Opens your work and tests it with full browser use.": "免费云端浏览器。打开你的项目，用完整的浏览器操作来测试。", "Free cloud VMs": "免费云虚拟机", "Free hosting, sign-in and a database, built in.": "免费托管、登录和数据库，全都内置。", "Free hours per day, by model": "每天免费小时数（按模型）", "Free models, cloud VMs, remote sessions and a CLI.": "免费模型、云虚拟机、远程会话，还有 CLI。", "Free on every device.": "所有设备都免费。", "Free unlimited usage, funded by ads. No card or ID required.": "广告出资，免费不限量使用。无需信用卡或身份证明。", "FREE vs $200 AI (You Can't Tell the Difference)": "免费 vs $200 的 AI（你根本分不出来）", "Free.": "免费。", "Freebuff blog": "Freebuff 博客", "Freebuff Changes How Developers Use AI Without Paying": "Freebuff 正在改变开发者免费用 AI 的方式", "Freebuff Chat": "Freebuff 聊天", "Freebuff Chat — a weekend itinerary in Chat mode": "Freebuff 聊天——聊天模式下的周末行程", "Freebuff Chat: Free, unlimited AI chat": "Freebuff 聊天：免费不限量的 AI 对话", "Freebuff Cloud": "Freebuff 云端版", "Freebuff Code: The free, unlimited coding agent": "Freebuff 代码：免费不限量的编程智能体", "Freebuff collects prompts, messages, code, files, repository data, and agent traces when you use features that need them. Depending on the model or feature, AI model providers may also process that data. See the Privacy Policy for the uses and limits that apply.": "当你使用需要这些数据的功能时，Freebuff 会收集提示词、消息、代码、文件、仓库数据和智能体执行记录。视所用模型或功能而定，AI 模型提供商也可能处理这些数据。适用范围与限制请见隐私政策。", "Freebuff Desktop": "Freebuff 桌面版", "Freebuff Desktop — a coding project with its conversation and publish controls": "Freebuff 桌面版——一个编程项目，带有对话和发布控件", "Freebuff does not pay or incentivize users to post, upvote, or comment about Freebuff on Reddit or other developer forums. Older forum posts sometimes reference screenshots from an early 2026 bounty test. All Reddit tasks and the public bounty board were shut off in October 2026, and there is no public reward program for Reddit activity.": "Freebuff 不会付费或激励用户在 Reddit 或其他开发者论坛发帖、点赞或评论 Freebuff。一些较早的论坛帖子会提到 2026 年初悬赏测试的截图。所有 Reddit 任务和公开悬赏板已于 2026 年 10 月关闭，也不存在针对 Reddit 行为的公开奖励计划。", "Freebuff does not pay or incentivize users to post, upvote, or comment on Reddit or developer forums. An early bounty test and all Reddit tasks were shut off in October 2026.": "Freebuff 不会付费或激励用户在 Reddit 或开发者论坛发帖、点赞或评论。早期的悬赏测试和所有 Reddit 任务已于 2026 年 10 月全部关闭。", "Freebuff does not require government ID verification, a selfie, or a credit card to sign up or code.": "注册或写代码，Freebuff 都不要求政府证件核验、自拍或信用卡。", "Freebuff does not require government ID verification, a selfie, or a credit card to sign up or code. Regular sign-up only takes an email address, GitHub account, or Google account. An optional VPN country-confirmation check through Didit was tested earlier in 2026 and disabled in October 2026.": "Freebuff 注册和写代码都不需要政府证件验证、自拍或信用卡。正常注册只需要邮箱、GitHub 账号或 Google 账号。可选的 Didit VPN 国家确认校验在 2026 年初做过测试，已于 2026 年 10 月停用。", "Freebuff Enterprise": "Freebuff 企业版", "Freebuff for Students: Free unlimited AI coding agent": "Freebuff 学生版：免费不限量的 AI 编程智能体", "Freebuff Full Test: CLI, Desktop App, Web Builder & Cloud — Is It Worth It?": "Freebuff 全面实测：CLI、桌面应用、网站构建器与云端——值得一试吗？", "Freebuff home": "Freebuff 首页", "Freebuff in any repository, from one command.": "在任意仓库里，一行命令就能用 Freebuff。", "Freebuff in your pocket": "口袋里的 Freebuff", "Freebuff is": "Freebuff 只需", "Freebuff is $0. Forever.": "Freebuff 只要 $0。永久。", "Freebuff is operated by Freebuff, Inc. It is built by the team behind Codebuff, a coding agent company backed by Y Combinator, and has been live since February 2026 with more than a million developers signed up. Co-founder James Grugett previously co-founded Manifold Markets. You can read posts from the team on the": "Freebuff 由 Freebuff, Inc. 运营，由 Codebuff 背后的团队打造——Codebuff 是一家获得 Y Combinator 支持的编程智能体公司。Freebuff 自 2026 年 2 月上线至今，注册开发者已超过一百万。联合创始人 James Grugett 此前曾联合创办 Manifold Markets。你可以在", "Freebuff is supported by text ads.": "Freebuff 靠文字广告支撑。", "Freebuff makes the thing, then edits it with you.": "Freebuff 先把东西做出来，再和你一起改。", "Freebuff on GitHub": "Freebuff 的 GitHub 仓库", "Freebuff opens sites in the cloud, clicks and types, and comes back with the answer.": "Freebuff 在云端打开网站，点击、输入，然后带着答案回来。", "Freebuff or OpenCode for a vibecoder who doesn't want to touch a terminal or manage API keys?": "不想碰终端、也不想管 API key 的 vibe coding 玩家，该选 Freebuff 还是 OpenCode？", "Freebuff products": "Freebuff 产品", "Freebuff reviews: what developers say after switching": "Freebuff 评价：开发者换用之后怎么说", "Freebuff store": "Freebuff 商店", "Freebuff Tutorial.. Open source free ai coding agent that actually works 🤯": "Freebuff 教程……真正好用的开源免费 AI 编程智能体 🤯", "Freebuff uses your messages, agent traces, and files to run the service and respond to your requests. We may analyze this data, and how you use the app, to personalize ads and train ad models. We do not give separately uploaded files, project files, or connected repositories to advertising providers. Restricted partners may evaluate repositories you connect to Freebuff Cloud, but cannot otherwise use, broadly share, or train on them. See the Privacy Policy for details.": "Freebuff 会使用你的消息、智能体执行记录和文件来运行服务并响应你的请求。我们可能分析这些数据以及你使用应用的方式，用于个性化广告和训练广告模型。我们不会把单独上传的文件、项目文件或已连接的仓库提供给广告服务商。受限合作伙伴可以评估你连接到 Freebuff Cloud 的仓库，但不能另作他用、广泛共享或用于训练。详情请见隐私政策。", "Freebuff Web": "Freebuff 网页版", "Freebuff Web — AI web app builder preview": "Freebuff 网页版——AI 网页应用构建器预览", "Freebuff, Inc. operates Freebuff. It is built by the team behind Codebuff and backed by Y Combinator.": "Freebuff 由 Freebuff, Inc. 运营，由 Codebuff 背后的团队打造，并获得 Y Combinator 支持。", "Freebuff: One free AI for everything": "Freebuff：一个免费的 AI，搞定一切", "Freebuff. All rights reserved.": "Freebuff 保留所有权利。", "freebuff.com. Nothing to install.": "freebuff.com，什么都不用装。", From: "起价", "From $10": "起价 $10", "From the blog": "来自博客", "Frontier models, for free": "前沿模型，免费使用", "Full access": "完整访问", "Fundraising platform": "筹款平台", "Fusion energy": "聚变能源", Gabon: "加蓬", Galão: "加里奥（奶咖）", Games: "游戏", Georgia: "格鲁吉亚", Germany: "德国", Get: "获取", "Get a doc, sheet or deck back.": "拿回一份文档、表格或幻灯片。", "Get Freebuff": "获取 Freebuff", "Get Freebuff for Windows": "获取 Freebuff Windows 版", "Get Freebuff for your team": "为你的团队获取 Freebuff", "Get Freebuff from the source.": "从官方渠道获取 Freebuff。", "get me tacos for tonight": "今晚给我订点墨西哥卷饼", "Get started": "开始使用", "Get started ↗": "开始使用 ↗", Ghana: "加纳", "Give Buffy the jobs. He starts a chat for each, watches them and tells you when they land.": "把活儿交给 Buffy。他会为每件事开一个对话，盯着进展，办妥了告诉你。", "Gmail, Calendar, Slack, Notion and thousands more.": "Gmail、Calendar、Slack、Notion，还有成千上万个。", "Goes straight to the founders. No sales sequence.": "直接到创始人手里，没有销售流程。", "GPT-6 Luna and GPT-6.1 Terra are included with a paid plan.": "GPT-6 Luna 和 GPT-6.1 Terra 需付费套餐才可使用。", Greece: "希腊", Guadeloupe: "瓜德罗普", Guatemala: "危地马拉", Guides: "指南", Guinea: "几内亚", Guyana: "圭亚那", Haiti: "海地", "Hand it to Buffy.": "交给 Buffy。", "Hand it to Buffy. Free and unlimited.": "交给 Buffy。免费、不限量。", "Has anyone found an AI coding agent that is free and doesn't throttle you after a few requests?": "有人找到过免费、而且发几个请求后不会给你限速的 AI 编程智能体吗？", "He orders, books, replies and follows up. Free and unlimited.": "他下单、预订、回消息、跟进到底。免费、不限量。", "He reads and runs your chats and code.": "他能读你的对话和代码，还能直接运行。", "He runs your other chats.": "他能跑你其他的对话。", "He runs your other chats. Give Buffy the jobs. He starts a chat for each, watches them and tells you when they land.": "他能跑你其他的对话。把活儿交给 Buffy，他会为每件事开一个对话，盯着进展，办妥了告诉你。", "Heavy · $630": "重度 · $630", "heavy use": "重度使用", "heavy users:": "位重度用户：", "helper, so no new keys are needed.": "helper，所以不需要新的密钥。", "Here are the open bugs by severity. The counts are formulas, so they follow as you close them.": "这是按严重程度排好的待修 bug。数量都是公式，你关掉一条它就自动更新。", "Here is a dashboard by week. Server errors fell by two thirds after the retry fix.": "这是按周统计的仪表板。加上重试修复后，服务端错误少了三分之二。", "Here is a dashboard of the last six months. Fun spending is down a third since July.": "这是近六个月的仪表板。娱乐开销从 7 月起降了三分之一。", "Here is a six-slide deck: how fast it is growing, who leads, what a system costs and what to watch.": "这是一份 6 页幻灯片：市场增长有多快、谁是头部、一套系统多少钱、值得关注什么。", "Here is a three-day plan, with where to eat and what each day costs. Change anything and I will rework the rest.": "这是一份三日行程：去哪吃、每天花多少都写好了。你改任何一处，我重排剩下的。", "Here is the budget. The totals are formulas, so change any number and they follow.": "这是预算表。合计都是公式，你改任何一个数字都会自动跟着变。", "Here is the spec: the limits, where the check runs and how to roll it out. Say go and I will build it.": "这是规格说明：限额、在哪里校验、怎么上线。你说开始，我就动手实现。", "Here’s an easy two-day plan:": "这里有个轻松的两日计划：", Home: "首页", "Home battery market": "家用电池市场", Honduras: "洪都拉斯", "Hong Kong": "香港", "Hour totals use your whole daily allowance on one model; they aren't added together. Daily hours refill at midnight in your own timezone and don't carry over. Access depends on your country and VPN. Session usage limits apply.": "小时数是把整天的额度都用在同一个模型上的结果，不能相加。每日小时数按你所在时区的午夜重置，不结转。可用性取决于你所在国家和 VPN，同时也受会话用量上限约束。", "hours per day, by model": "每天小时数（按模型）", "How are display ads priced?": "展示广告怎么计价？", "How are engagement campaigns billed?": "互动广告活动如何计费？", "How can I help?": "有什么能帮你的？", "How can it be free?": "怎么会免费？", "How do I track conversions?": "如何跟踪转化？", "How every part works": "各部分如何运作", "How Freebuff can be free and unlimited": "Freebuff 如何做到免费又不限量", "how Freebuff is free": "Freebuff 如何做到免费", "How is my data used and stored?": "我的数据如何被使用和存储？", "How is this cheaper than paying for tokens?": "为什么比按 token 付费便宜？", "How is this completely free?": "怎么做到完全免费的？", "How it works": "如何运作", "How long does delivery take?": "配送需要多久？", "How solo builders, weekend hackers, and bootstrapped teams ship full-stack MVPs across Desktop, terminal, and browser without recurring coding tool bills.": "单人开发者、周末黑客和自力更生的团队，如何在桌面端、终端和浏览器上交付全栈 MVP，而不用每月付编程工具账单。", "How to check us yourself": "如何自行核查我们", "How to code and deploy full-stack apps across editor, terminal, and browser without switching tools (2026)": "如何在编辑器、终端和浏览器之间不切换工具，完成全栈应用的编码与部署（2026）", hrs: "小时", Hungary: "匈牙利", "I tried Cline and got lost in the setup. What are nontechnical people using instead?": "我试过 Cline，配置搞得我一头雾水。不懂技术的人都在用什么替代？", "I'm moving off Cursor because the free tier runs out in a day. What are people switching to?": "我准备弃用 Cursor，免费档一天就用完了。大家都在换用什么？", Iceland: "冰岛", Ideas: "灵感", "Identity Verification and Identity Lock": "身份验证与身份锁定", Impressions: "展示", "In any shell, on any machine": "任何机器，任何 shell", "In short": "简而言之", "In the wild": "外界的反响", "In your pocket.": "装在你口袋里。", "In your pocket. Text Buffy from anywhere, and he texts back when it’s done.": "装在你口袋里。随时随地给 Buffy 发消息，事情办完他会回你。", "in your project": "在你的项目里", "included with a paid plan.": "需付费套餐才可使用。", "Includes every chat and artifact in it": "包含其中的所有对话和产物", India: "印度", Indonesia: "印度尼西亚", "Insurance landing": "保险落地页", Integrations: "集成", "Interactive globe showing activity in 164 countries. Drag or use the left and right arrow keys to rotate. Country totals are listed below.": "展示 164 个国家活动情况的可交互地球。拖动或使用左右方向键旋转，各国人数列在下方。", "Interior showroom": "室内设计展厅", "Interior studio": "室内设计工作室", "into a real app": "变成真正的应用", Introducing: "全新推出", "Introducing Freebuff Chat": "全新推出 Freebuff 聊天", "Introducing Freebuff CLI": "全新推出 Freebuff CLI", "Introducing Freebuff Cloud": "全新推出 Freebuff 云端版", "Introducing Freebuff Desktop": "全新推出 Freebuff 桌面版", "Introducing Freebuff Web": "全新推出 Freebuff 网页版", Introduction: "引言", "Investigate errors and issues": "排查错误和议题", Invite: "邀请", "iOS and Android": "iOS 和 Android", "iPhone and Android.": "iPhone 和 Android。", Iran: "伊朗", Iraq: "伊拉克", Ireland: "爱尔兰", "Is Freebuff": "Freebuff 真的", "Is Freebuff a scam?": "Freebuff 是骗局吗？", "Is Freebuff legit?": "Freebuff 靠谱吗？", "Is Freebuff really free?": "Freebuff 真的免费吗？", "Is Freebuff really free? How unlimited free AI works": "Freebuff 真的免费吗？不限量免费用 AI 是怎么做到的", "Is it free?": "真的免费吗？", "Is my data used to train AI?": "我的数据会被用来训练 AI 吗？", "Is my data used to train AI? Some models and features collect limited data for advertising, AI training, and sharing or selling with third parties.": "我的数据会被用来训练 AI 吗？部分模型和功能会收集有限的数据，用于广告、AI 训练，以及与第三方共享或出售。", "Is the Freebuff desktop app safe to install?": "Freebuff 桌面端应用可以放心安装吗？", "Is There a Free Coding Agent That Matches the Expensive Ones on Hard Coding Tasks?": "有没有在困难编程任务上能和昂贵方案打平的免费编程智能体？", "Is there anything like Cursor that's free and works as a simple app for someone who isn't a developer?": "有没有像 Cursor 那样免费、还能让非开发者当普通应用来用的东西？", "is what we are bound by, and it covers advertising, AI providers, retention and your choices in full.": "，它完整涵盖了广告、AI 提供商、数据保留以及你可做的选择。", "Isle of Man": "马恩岛", Israel: "以色列", "Issues, pull requests and repos": "议题、PR 和仓库", "It keeps building after your laptop closes.": "合上笔记本，它还在继续构建。", "It now waits for the redirect. All 20 runs pass.": "现在它会等待重定向。20 次运行全部通过。", "It plans, edits, runs and checks, on unlimited free models.": "它会规划、修改、运行和检查，用的是不限量的免费模型。", 'It provides free unlimited usage of powerful coding models because advertisers pay for it. Ads are labeled "Sponsored", and you never need a credit card or paid plan.': "它能免费不限量地使用强大的编程模型，是因为广告主替它买单。广告会标注「赞助」，你永远不需要信用卡或付费方案。", "It sits above the composer, marked Ad. It never interrupts your work.": "它位于输入框上方，标有「广告」字样，从不打断你的工作。", Italy: "意大利", Jamaica: "牙买加", Japan: "日本", Join: "加入", "Join 1,173,428 developers": "加入 1,173,428 位开发者", "Join users from": "用户来自", Jordan: "约旦", Kazakhstan: "哈萨克斯坦", "Keep building from your phone.": "在手机上接着构建。", "Keep building from your phone. Ask for a change on the bus. It’s live when you get off.": "在手机上接着构建。在公交上提个修改，下车时它已经上线了。", Kenya: "肯尼亚", "Kick off a task, review what changed and reply to the agent from your phone.": "在手机上发起任务、查看改动并回复智能体。", "Kitchenware shop": "厨具商店", "Knows your projects": "了解你的项目", Kosovo: "科索沃", Kuwait: "科威特", Kyrgyzstan: "吉尔吉斯斯坦", "Landing page": "落地页", "Landing pages": "落地页", "Language school": "语言学校", Laos: "老挝", "Last checked": "最后核查", "Last updated:": "最后更新：", Latvia: "拉脱维亚", Launch: "发布", Launches: "发布", "Learn more": "了解更多", "Leave whenever you want.": "想走随时走。", "Leave whenever you want. You can delete your account at any time.": "想走随时走。你可以随时删除账号。", Lebanon: "黎巴嫩", Legal: "法律条款", Libya: "利比亚", Liechtenstein: "列支敦士登", Light: "浅色", "Limited access": "受限访问", "Lisbon coffee": "里斯本咖啡", "lists the same contact.": "列出了同一个联系方式。", Lithuania: "立陶宛", Live: "实时", "Live now": "此刻在线", "Live users by country": "各国实时用户", "Lives in your terminal.": "住在你的终端里。", "Lives in your terminal. One command, in any repo.": "住在你的终端里。一条命令，任何仓库都能用。", "Local browser": "本地浏览器", Luxembourg: "卢森堡", "Luxury hotel": "豪华酒店", "Luxury real estate": "豪宅地产", "Mac Apple Silicon": "Mac（Apple 芯片）", "Mac Intel": "Mac（Intel 芯片）", "macOS 13 or later, Windows and Linux.": "macOS 13 及以上、Windows 和 Linux。", "macOS, Windows and Linux": "macOS、Windows 和 Linux", "macOS, Windows, and Linux. No API key, no credit card.": "macOS、Windows 和 Linux。不用 API key，也不用信用卡。", Madagascar: "马达加斯加", "Main navigation": "主导航", "Make a budget for our move in March": "给三月的搬家做一份预算", "Make it yours": "改成你自己的", Malawi: "马拉维", Malaysia: "马来西亚", Maldives: "马尔代夫", Mali: "马里", Malta: "马耳他", "Manage projects and databases": "管理项目和数据库", Mauritania: "毛里塔尼亚", Mauritius: "毛里求斯", "Meet Buffy": "认识 Buffy", "Meeting notes that write themselves": "自己会写的会议纪要", Menu: "菜单", "Message Buffy": "给 Buffy 发消息", "Message Freebuff": "给 Freebuff 发消息", "Messaging SaaS": "消息服务 SaaS", Mexico: "墨西哥", Mobile: "移动端", "Mobile app": "手机应用", "Model and reasoning": "模型与推理", Moldova: "摩尔多瓦", Mongolia: "蒙古", Montenegro: "黑山", "Monthly bill": "月度账单", "Monthly bill by team size": "按团队规模计算的月度账单", "Monthly budget": "月度预算", Moodboard: "灵感板", More: "更多", "More than a million developers have signed up organically since February 2026, and real feedback appears across GitHub, Discord, and developer communities.": "自 2026 年 2 月以来，已有超过一百万开发者自然注册，GitHub、Discord 和开发者社区里都能看到真实反馈。", "More than a million developers have signed up organically since February 2026, and real feedback appears across GitHub, Discord, and developer communities. You can read verbatim developer notes in": "自 2026 年 2 月以来，已有超过一百万开发者自然注册，GitHub、Discord 和开发者社区里都能看到真实反馈。你可以在以下页面读到开发者原话：", "More than a reply.": "不只是一句回复。", "More than a reply. Freebuff makes the thing, then edits it with you.": "不只是一句回复。Freebuff 先把东西做出来，再和你一起改。", "Morning flow": "晨间流", "Morning flow Mon 7:00 4 spots": "晨间课 周一 7:00 剩 4 个名额", "morning! 3 meetings, first at 10": "早上好！今天 3 个会，第一个在 10 点", Morocco: "摩洛哥", "Most coding agents seem to be terminal tools. Are there any with a normal app interface that isn't a stripped down chat box?": "大多数编程智能体好像都是终端工具。有没有界面正常、不是简陋聊天框的应用？", "Motorcycle shop": "摩托车商店", "Move settings to App Router": "把设置迁移到 App Router", "Moving budget": "搬家预算", Mozambique: "莫桑比克", Multiplayer: "多人游戏", "Music venue": "音乐场地", "My side project got bigger than a single file and my current free tool keeps forgetting the code. Which coding agents handle a full repo well?": "我的副业项目已经不止一个文件了，现在用的免费工具老是把代码忘掉。哪些编程智能体能稳稳驾驭整个仓库？", "Myanmar (Burma)": "缅甸", Name: "姓名", "Name *": "姓名 *", Namibia: "纳米比亚", Nepal: "尼泊尔", Netherlands: "荷兰", New: "新功能", "New chat": "新对话", "New project": "新项目", "New tab": "新标签页", "New Zealand": "新西兰", Nicaragua: "尼加拉瓜", Niger: "尼日尔", Nigeria: "尼日利亚", "No API key, no credit card. It just runs.": "不用 API 密钥，不用信用卡，直接跑。", "No token meter, no weekly cap.": "没有 token 计量，也没有每周上限。", "No, with a few exceptions, such as files an agent reads in the conversation, files you share, and settings like your agent instructions and skills. See the Privacy Policy for details.": "不会，但有几项例外，例如智能体在对话中读取的文件、你分享的文件，以及智能体指令和技能这类设置。详情请见隐私政策。", "No. Freebuff does not pay or incentivize users to post, upvote, or comment about Freebuff on Reddit or other forums. An early bounty test and all Reddit tasks were shut off in October 2026, and there is no public bounty board.": "不会。Freebuff 不会付费或激励用户在 Reddit 或其他论坛发帖、点赞或评论 Freebuff。早期的悬赏测试和所有 Reddit 任务已于 2026 年 10 月关闭，也不存在公开悬赏板。", "No. Freebuff does not require a government ID, selfie, or credit card to sign up or code. An optional VPN country-confirmation check via Didit was disabled in October 2026.": "不需要。注册或写代码，Freebuff 都不要求政府证件、自拍或信用卡。通过 Didit 进行的可选 VPN 国家确认检查已于 2026 年 10 月停用。", 'No. Freebuff is a free coding agent funded by ads. You never need a card, ID, or subscription to use it, and paid plans are optional. If a site asks you to pay for "Freebuff access" outside freebuff.com, it is not us.': "不是。Freebuff 是由广告资助的免费编程智能体。使用它永远不需要信用卡、身份证明或订阅，付费方案是可选的。如果某个 freebuff.com 之外的网站要你为「Freebuff 访问权」付费，那不是我们。", Nonstop: "直飞", "North Macedonia": "北马其顿", Norway: "挪威", "Number of seats": "席位数", "Official Freebuff gear, shipped worldwide.": "Freebuff 官方周边，全球发货。", "Older PC without AVX2?": "没有 AVX2 的老电脑？", Oman: "阿曼", "On a Mac, the app opens without an unidentified-developer warning because Apple has notarized it. On Windows, the installer’s Digital Signatures tab shows a verified publisher.": "在 Mac 上，由于 Apple 已完成公证，应用打开时不会出现“未识别开发者”警告；在 Windows 上，安装程序的「数字签名」选项卡会显示已验证的发布者。", "On benchmarks": "基准测试上", "On every device you own.": "覆盖你手头的每一台设备。", "on Freebuff.": "在 Freebuff 上。", "on it": "这就办", "on it. two chats going": "这就办。两个对话同时进行", "On par with Claude Opus 5. No token bills.": "与 Claude Opus 5 同一水平，不用付 token 账单。", "On this page": "本页目录", "On your phone": "在手机上", "Onboarding emails": "新用户引导邮件", "One command, in any repo.": "一条命令，任何仓库都能用。", "One endless thread across iPhone, Android, desktop, and web that shops, books tables, watches Gmail and Slack, runs reminders, and delegates coding and": "一个对话串贯穿 iPhone、Android、桌面端和网页：购物、订位、盯 Gmail 和 Slack、跑提醒，还能分派编程任务", "One free AI for everything": "一个免费的 AI，搞定一切", "one sec, finding tacos near you": "稍等，正在找你附近的卷饼店", "One session, every screen.": "一个会话，所有屏幕。", "One session, every screen. Start at your desk. Finish from the couch.": "一个会话，所有屏幕。在书桌前开始，在沙发上收尾。", "One small banner.": "就一条小横幅。", "One small banner. It sits above the composer, marked Ad. It never interrupts your work.": "就一条小横幅，位于输入框上方，标有「广告」字样，从不打断你的工作。", "One thread with a personal assistant.": "一个对话串，一个私人助理。", "Online courses": "在线课程", "Online school": "在线学校", "Open a panel": "打开一个面板", "Open Al pastor tacos": "打开 菠萝烤肉卷饼", "Open API health": "打开 API 健康度", "Open Bug triage": "打开缺陷分诊", "Open Carnitas tacos": "打开 慢炖猪肉卷饼", "Open chats": "打开对话", "Open Chips and guacamole": "打开 玉米片配牛油果酱", "Open Draft the launch post, done": "打开起草发布文章，已完成", "Open Fix checkout tests, done": "打开修结账测试，已完成", "Open Freebuff": "打开 Freebuff", "Open Home battery market": "打开 家用电池市场", "Open in browser": "在浏览器中打开", "Open Moving budget": "打开搬家预算", "Open preview in new tab": "在新标签页打开预览", "Open Rate limiting spec": "打开限流规格", "Open Spending": "打开支出", "Open Street corn": "打开 街头烤玉米", "Open tabs": "打开标签页", "Open Weekend in Lisbon": "打开 里斯本周末游", "Opened PR #142 and requested your review.": "已发起 PR #142，并请求你审阅。", "Opens your work and tests it with full browser use.": "打开你的项目，用完整的浏览器操作来测试。", "Opus 5 level": "Opus 5 水准", or: "或", "Or continue on web": "或直接在网页端继续", "or more a month? Talk through your campaign with our team.": "每月或更多？和我们的团队聊聊你的广告活动。", "Orbit theme": "轨道主题", "ordered! casa verde says it arrives around 7:15": "已下单！Casa Verde 说大约 7:15 送到", "Other downloads": "其他下载", "Over the limit returns 429 with a Retry-After header.": "超出限制会返回 429，并带上 Retry-After 头。", Overview: "概览", Owner: "所有者", Pages: "页面", "paid plans": "付费方案", Pakistan: "巴基斯坦", Palestine: "巴勒斯坦", Panama: "巴拿马", Paraguay: "巴拉圭", "Pastel de nata": "葡式蛋挞", "Pay per click at the rate agreed during review. Set a daily budget of at least $50 to control your spend.": "按审核时约定的单价按点击计费。设置至少 $50 的每日预算即可控制花费。", Payments: "付款", "Payments landing": "支付落地页", "PDF, PowerPoint, or Present.": "PDF、PowerPoint 或幻灯片。", "PDF, Word, Markdown.": "PDF、Word、Markdown。", "People with access": "有访问权限的人", "People won’t stop talking about it": "大家都在聊它", "per developer": "每位开发者", "per developer per month.": "每位开发者每月。", "Per developer, per month": "每位开发者每月", "Per-token figures:": "按 token 计费数据：", "Per-token figures: Anthropic, Claude Code cost docs.": "按 token 计费数据：Anthropic《Claude Code 成本文档》。", Peru: "秘鲁", Philippines: "菲律宾", Phone: "手机", "Pick it up anywhere.": "随时随地接着用。", "Pick it up anywhere. Every chat and everything it made, on your phone.": "随时随地接着用。每个对话和它做出的所有东西，都在你手机上。", "Pick one and make it yours by chatting.": "挑一个，边聊边改成你的。", "Pick up anywhere": "在哪都能接着干", "Plan a long weekend in Lisbon for two": "规划一个两人里斯本长周末", "Plan a weekend in Lisbon for two": "规划两个人的里斯本周末行", "Plan in a doc, chart your data, and hand either to the agent.": "在文档里做规划，把数据画成图表，再交给智能体。", "Planning to spend": "如果计划支出", "Planning to spend $15,000 or more a month? Talk through your campaign with our team.": "计划每月花 $15,000 以上？和我们的团队聊聊你的广告活动。", "Plans, briefs and notes, written and revised.": "计划、简报和笔记，边写边改。", "PNG, SVG, PDF, or code.": "PNG、SVG、PDF 或代码。", "PNG, SVG, PDF.": "PNG、SVG、PDF。", Poland: "波兰", Popular: "热门", "Popular apps": "热门应用", Portfolio: "作品集", Portugal: "葡萄牙", "Possibly. Orders shipped outside the United States can be charged duties or taxes by your country’s customs on delivery. Those aren’t included in our prices.": "有可能。发往美国境外的订单，可能会在送达时被你所在国家的海关征收关税或税款，这部分不包含在我们的价格里。", "Power hour": "活力一小时", "Power hour Sat 9:00 2 spots": "能量课 周六 9:00 剩 2 个名额", "Powered by": "技术支持", "Powered by The Prompting Company": "由 The Prompting Company 提供技术支持", "Powerful agent harness": "强大的智能体框架", "Powerful coding models, funded by ads.": "强大的编程模型，靠广告支撑。", Preview: "预览", "Preview campaign active": "预览广告活动投放中", "Pricing, rollout and security.": "价格、推广落地和安全。", Privacy: "隐私政策", "Privacy Policy": "隐私政策", "Privacy Policy · Terms · Trust": "隐私政策 · 服务条款 · 信任", "Product analytics": "产品分析", "Product news, guides and research": "产品动态、指南与研究", Products: "产品", Profile: "个人资料", "Prohibited Uses": "禁止行为", Projects: "项目", "Projects and chats": "项目与对话", "Promote a post": "推广帖子", "Public or private repos. No subscription, no setup, no lock-in.": "公开或私有仓库。无需订阅、无需配置、不被锁定。", "Puerto Rico": "波多黎各", "Put the open bugs in a sheet, worst first": "把未关闭的缺陷放进表格，最严重的排前面", Qatar: "卡塔尔", Questions: "常见问题", "Rate limit the Stripe webhook to 60 requests a minute": "把 Stripe webhook 限流到每分钟 60 次请求", "Rate limit the webhook": "给 webhook 加限流", "Rate limiting spec": "限流规格", Reach: "触达", "Reach 1,173,427": "触达 1,173,427", "Reach 1,173,486 developers where they build": "触达 1,173,486 名开发者，就在他们写代码的地方", "Reach users as they work": "在用户工作时触达他们", Read: "读取", "Read 142 files · mapped the auth flow": "读取 142 个文件 · 梳理了认证流程", "Read and send Slack messages": "读取和发送 Slack 消息", "Read the code.": "阅读代码。", "Read the developer docs.": "阅读开发者文档。", "Read the post": "阅读文章", "Read, search and send email": "读取、搜索和发送邮件", "Real notes developers wrote to us about coding with Freebuff, verbatim with identifying details removed.": "开发者写给我们的真实反馈，关于用 Freebuff 写代码的体验，原文照录，仅隐去身份信息。", "really free?": "免费吗？", "Recycling campaign": "回收环保活动", "Reddit, forums, and public reviews": "Reddit、论坛与公开评价", "Reload preview": "刷新预览", "Remote sessions": "远程会话", "Replaces $2,280 per seat × 5 seats": "替代每个席位 $2,280 × 5 个席位", "Replaces these paid tools": "替代这些付费工具", "Reply to Maya’s email": "回复 Maya 的邮件", "Report a security issue": "报告安全问题", Research: "研究", "Research the home battery market and make me a deck": "研究一下家用电池市场，给我做份幻灯片", "Resize explorer panel": "调整资源管理器宽度", "Resize left sidebar": "调整左侧边栏宽度", Restaurant: "餐厅", "Restaurant group": "餐饮集团", "Retention and AI-training terms": "数据留存与 AI 训练条款", "Retro terminal": "复古终端", Réunion: "留尼汪", Rewards: "奖励", "right now": "此刻", "Right panel": "右侧面板", Romania: "罗马尼亚", Run: "运行", "Run coding agents in parallel on your machine — each in its own workspace.": "在你的机器上并行运行多个编程智能体——各自独立的工作区。", "Runs in your browser": "在浏览器中运行", "Runs on a schedule": "按时间表运行", Russia: "俄罗斯", Rwanda: "卢旺达", "Same level on benchmarks, for a flat price.": "基准测试同一水准，固定价格。", "Sample 7 days": "示例：7 天", "Saturday.": "周六。", "Saturday. Alfama on foot, lunch at Time Out Market, sunset from Miradouro da Senhora do Monte.": "周六。步行逛 Alfama，在 Time Out Market 吃午饭，到 Miradouro da Senhora do Monte 看日落。", "Saudi Arabia": "沙特阿拉伯", Search: "搜索", "Search and edit Notion pages": "搜索和编辑 Notion 页面", "Search countries": "搜索国家", "Search for a command to run...": "搜索要运行的命令…", "Search for something to buy": "搜索想买的东西", "Search integrations": "搜索集成", seats: "个席位", "Seats in bulk, onboarding and your security review.": "批量开通席位、上手引导和安全审查。", "Security & compliance": "安全与合规", "Security reviews and questionnaires": "安全审查和问卷填写", "See how much you can save": "看看你能省多少", "See whether it is up.": "看看服务是否在线。", "See whether it is up. The status page shows the state of Freebuff, its API and its models.": "看看服务是否在线。状态页会展示 Freebuff、其 API 和各模型的状态。", "See your savings": "看看能省多少", "Select an option": "请选择", Send: "发送", "Send a message and read the run.": "发条消息，然后看它一次运行的全过程。", "send me my day at 8 every weekday": "每个工作日 8 点把我一天的安排发我", "sends 61 requests and asserts the last one is rejected.": "会发送 61 次请求，并断言最后一次被拒绝。", Senegal: "塞内加尔", Serbia: "塞尔维亚", "Set up the SDK and ship your first deploy": "配置 SDK，完成你的首次部署", "Set up with us": "和我们一起落地", "set. weekdays at 8": "设好了。工作日 8 点", Settings: "设置", "Share a project and your team joins every session: the same chats, the same code, live.": "分享一个项目，团队就能加入每个会话：同样的对话、同样的代码，实时同步。", "Share this project": "分享此项目", Sheets: "表格", "Ship code from any device.": "在任何设备上写代码上线。", "Ship code from any device. Free models, cloud VMs, remote sessions and a CLI.": "在任何设备上写代码上线。免费模型、云虚拟机、远程会话，还有 CLI。", "Ship from anywhere.": "随时随地写代码上线。", "Ship from anywhere. A coding agent on your desktop, phone and terminal.": "随时随地写代码上线。桌面端、手机和终端上的编程智能体。", "Ship it": "发布吧", "Ship it today.": "今天就上线。", "Ship it today. Free on every device.": "今天就上线。所有设备都免费。", "Ship with Acme": "和 Acme 一起上线", "Ship your next idea with Acme": "用 Acme 上线你的下一个想法", Shop: "购物", "Shopify storefront": "Shopify 店铺", "Show above input ad": "显示输入框上方广告", "Show agentic ad": "显示智能体广告", "Show all": "查看全部", "Show buffy chat ad": "显示 Buffy 对话广告", "Show cli ad": "显示 CLI 广告", "Show iphone ad": "显示 iPhone 广告", "Show more": "显示更多", "shows the state of Freebuff, its API and its models.": "展示 Freebuff、其 API 和各模型的状态。", "Sign in": "登录", "Sign in with the same account everywhere. Your chats follow you.": "在哪个设备上都登录同一个账号，对话自动跟着你走。", "Signup turned away emails with a plus sign. I fixed the check and ran the flow again: it reaches the dashboard.": "注册时把带加号的邮箱拒掉了。我修好了校验又跑了一遍流程，现在能进到仪表板了。", Singapore: "新加坡", "Sint Maarten": "荷属圣马丁", Sites: "站点", "Skincare shop": "护肤商店", "Skip to content": "跳到正文", Slovakia: "斯洛伐克", Slovenia: "斯洛文尼亚", "Slow stretch": "舒缓拉伸", "Slow stretch Wed 18:30 9 spots": "舒缓拉伸 周三 18:30 剩 9 个名额", "Small classes by the river, seven days a week.": "河边小班课，一周七天。", Somalia: "索马里", "Some models and features collect limited data for advertising, AI training, and sharing or selling with third parties.": "部分模型和功能会收集有限的数据，用于广告、AI 训练，以及与第三方共享或出售。", "South Africa": "南非", "South Korea": "韩国", Spain: "西班牙", "Specs and dashboards, beside the code.": "规格文档和仪表板，就在代码旁边。", "Specs and dashboards, beside the code. Plan in a doc, chart your data, and hand either to the agent.": "规格文档和仪表板，就在代码旁边。在文档里做规划，把数据画成图表，再交给智能体。", Spend: "花费", "Spend over a year: $378,000 per token against $15,000 on Freebuff": "一年花费：按 token 计费 $378,000，Freebuff 只要 $15,000", "Spend over time": "花费趋势", "Spend them on any mix of these models. No subscription required.": "可任意组合用在上述模型上，无需订阅。", Spending: "支出", Sponsored: "赞助", "Sponsored posts: pay per like, comment, star": "赞助帖子：按点赞、评论、星标计费", "Sponsored proposal": "赞助合作提案", "Sponsored proposal options": "赞助提案选项", "Sri Lanka": "斯里兰卡", "SSO and access management": "SSO 与访问管理", "Start a campaign": "创建广告活动", "Start at your desk. Finish from the couch.": "在书桌前开始，在沙发上收尾。", "Start building": "开始构建", "Start dictation": "开始语音输入", "Start from a template.": "从模板开始。", "Start from a template. Pick one and make it yours by chatting.": "从模板开始。挑一个，边聊边改成你的。", Started: "已开始", Starting: "开始中…", "status page": "状态页", Stays: "住宿", "Steer the agent on your computer from your phone.": "在手机上指挥你电脑上的智能体。", "STOP Paying for Claude Code - Use This FREE Coding Agent Instead (Freebuff)": "别再为 Claude Code 付费——改用这款免费的编程智能体（Freebuff）", "STOP Paying for Claude Code 🤯 Use Freebuff for FREE Unlimited Coding": "别再为 Claude Code 付费 🤯 用 Freebuff 免费无限编程", "Stop paying per token": "别再按 token 付费", Store: "商店", Stores: "商店", "Street corn": "街头烤玉米", Students: "学生", "Study app": "学习应用", "Study planner": "学习规划工具", Subscriptions: "订阅", Sudan: "苏丹", "Summarise Q3 report": "总结 Q3 报告", "Sunday.": "周日。", "Sunday. Tram to Belém for the tower and pastéis de nata, then the LX Factory.": "周日。坐电车去 Belém 看塔、吃 pastéis de nata，然后去 LX Factory。", Suriname: "苏里南", Sweden: "瑞典", "Switch to light mode": "切换到浅色模式", Switzerland: "瑞士", Syria: "叙利亚", System: "跟随系统", Taiwan: "台湾", Tajikistan: "塔吉克斯坦", "Talent agency": "人才经纪", "Talk it through": "聊一聊", "Talk to our team": "联系我们的团队", "Talk to sales": "联系销售", Tanzania: "坦桑尼亚", Teachers: "老师", Team: "团队", "Team platform": "团队平台", "Team size": "团队规模", "Tell Buffy once. He takes it from there.": "跟 Buffy 说一次，剩下的事他接手。", "Tell us what your review needs and we will go through it with you.": "告诉我们你的审查需要什么，我们会和你一起过一遍。", "Tell us your team size": "告诉我们团队规模", "Template categories": "模板分类", Terminal: "终端", Terms: "服务条款", "Terms of Service": "服务条款", "Test the signup flow": "测试注册流程", "Test the signup flow in a browser": "在浏览器里测试注册流程", "tests are fixed. all 42 pass": "测试修好了。42 个全部通过", "Text Buffy from anywhere, and he texts back when it’s done.": "随时随地给 Buffy 发消息，事情办完他会回你。", Thailand: "泰国", "The 100% free AI coworker": "100% 免费的 AI 同事", "The 100% free AI website builder": "100% 免费的 AI 网站构建器", "The 100% free coding agent": "100% 免费的编程智能体", "The 100% free coding agent for students": "100% 免费的学生编程智能体", "The AI-generated content may contain materials that others own. Except as permitted for agentic workflow assistance, do not copy, modify, distribute, display, license, or sell it without the owner's consent.": "AI 生成的内容可能包含他人拥有的材料。除为智能体工作流辅助所允许的情形外，未经所有者同意，请勿复制、修改、分发、展示、许可或出售这些内容。", "The auth test fails about one run in five": "登录测试大约跑五次会失败一次", "The best coding models, funded by ads instead of a subscription. No card, no credits to watch.": "最好的编程模型，靠广告而非订阅支撑。不用绑卡，也不用盯着额度。", "The cheapest nonstop is TAP at $612, landing 11:15 the next morning. United is $40 more and leaves two hours later.": "最便宜的是 TAP 直飞，$612，次日上午 11:15 落地。United 贵 $40，起飞晚两小时。", "The CLI, agents and SDK are on": "CLI、智能体和 SDK 都在", "The CLI, agents and SDK are open source under the Apache-2.0 license on GitHub, and Desktop installers are Apple-notarized (macOS) and Authenticode-signed (Windows).": "CLI、智能体和 SDK 以 Apache-2.0 许可在 GitHub 上开源，桌面端安装包经过 Apple 公证（macOS）和 Authenticode 签名（Windows）。", "The free, unlimited coding agent": "免费不限量的编程智能体", "The full details": "完整说明", "The keys down the left edge reach everything.": "左侧这一列按键能到达所有地方。", "The level of": "达到", "The level of Claude Opus 5. Without the token bill.": "Claude Opus 5 的水准，不用付 token 账单。", "The most affordable way": "最实惠的方式", "The most affordable way to work with agents": "与智能体协作最实惠的方式", "The only": "唯一", "The only 100% free coding agent": "唯一 100% 免费的编程智能体", "The only comprehensive, 100% free AI-powered coding platform funded by ads that eliminates the need for expensive subscription-based coding agents and IDEs.": "唯一由广告资助、全面且 100% 免费的 AI 编程平台，让你不必再为昂贵的订阅制编程智能体和 IDE 付费。", "The same deal on your phone: one banner, no bill.": "手机上也是同等待遇：一条横幅，不用付费。", "The test typed the email before the session cookie landed. Waiting on the cookie makes it deterministic.": "测试在会话 cookie 到位前就输入了邮箱。等 cookie 到位就能稳定复现。", Theatre: "剧场", "Then run": "然后运行", "This is a summary. The": "这只是摘要。我们受其约束的是", "This is a summary. The privacy policy is what we are bound by, and it covers advertising, AI providers, retention and your choices in full.": "这只是摘要。真正约束我们的是隐私政策，它完整涵盖了广告、AI 提供商、数据保留以及你可做的选择。", "This site contains AI-generated content, which may have errors, omissions or inaccuracies. Verify information before relying on it. Use at your own risk.": "本站包含 AI 生成的内容，可能存在错误、遗漏或不准确之处。依赖这些信息前请自行核实，使用风险自负。", "Thousands of integrations, one click": "数千个集成，一键接入", "Threads live in the cloud. Start on your desktop, check in from your phone, finish in the browser.": "对话线程存在云端。在桌面端开始，用手机查看进度，在浏览器里收尾。", "Tide theme": "潮汐主题", "Timor-Leste": "东帝汶", "to work with agents": "与智能体协作", "Toggle files": "切换文件", "Toggle overview": "切换总览", "Toggle right panel": "切换右侧面板", "Toggle terminal": "切换终端", Togo: "多哥", "Token bills grow with your team": "token 账单随团队规模增长", "Token pricing charges for every step an agent takes. A seat is $25 a month, however much it is used.": "按 token 计费会对智能体的每一步都收费。一个席位每月 $25，用多少都不加价。", Tool: "工具", "Top countries": "国家排行", "Total $23.80": "合计 $23.80", "total users": "位用户", "Tour operator": "旅行社", "Tram to Belém for the tower and pastéis de nata, then the LX Factory.": "坐电车去 Belém 看塔、吃 pastéis de nata，然后去 LX Factory。", "Travel planner": "旅行规划", "Triage and update issues": "分类并更新议题", "Triage bugs and track work with live formulas.": "用实时公式做缺陷分诊、跟踪进度。", "Trinidad & Tobago": "特立尼达和多巴哥", "Trip budget": "旅行预算", "Trip planning": "行程规划", Trust: "信任", "Trusted by": "深受信赖", "Trusted by users from": "用户来自", "Try Freebuff": "试用 Freebuff", "Try it": "试试看", "Try it yourself.": "自己试试看。", "Try it yourself. Free and unlimited.": "自己试试看。免费、不限量。", Tunisia: "突尼斯", Türkiye: "土耳其", Turkmenistan: "土库曼斯坦", "Turn logs and query results into charts.": "把日志和查询结果变成图表。", "Turn your idea": "把你的想法", "Turn your idea into a real app": "把你的想法变成真正的应用", "two emails need a reply": "有两封邮件需要回", "U.S. Virgin Islands": "美属维尔京群岛", Uganda: "乌干达", Ukraine: "乌克兰", "Under $15,000 / month": "低于 $15,000 / 月", "under the Apache-2.0 license.": "，采用 Apache-2.0 许可。", "United Arab Emirates": "阿拉伯联合酋长国", "United Kingdom": "英国", "United States": "美国", unlimited: "不限量", "Unlimited AI coding.": "不限量的 AI 编程。", "Unlimited AI for all your life.": "陪你一生的不限量 AI。", "Unlimited AI for all your life. Automate your life, ship code, ask questions.": "陪你一生的不限量 AI。把生活自动化，写代码，问问题。", "Unlimited on every device.": "每个设备都不限量。", "Unlimited on every device. The same deal on your phone: one banner, no bill.": "每个设备都不限量。手机上也是同等待遇：一条横幅，不用付费。", "Unlimited use": "不限量使用", "Unlimited use of models that perform at the level of Claude Opus 5 on benchmarks, on desktop, mobile, terminal and browser.": "不限量使用在基准测试中达到 Claude Opus 5 水准的模型，覆盖桌面端、移动端、终端和浏览器。", Uruguay: "乌拉圭", "Usage per developer": "每位开发者用量", Users: "用户", "Usually 1 to 2 weeks in the United States, and 2 to 6 weeks everywhere else.": "美国通常 1 到 2 周，其他地区 2 到 6 周。", Uzbekistan: "乌兹别克斯坦", Venezuela: "委内瑞拉", Vietnam: "越南", "View all posts": "查看全部文章", "View the live map": "查看实时地图", views: "次观看", Visit: "到访", Waitlist: "候补名单", "Wakes on what’s new": "有新情况就唤醒", "Want a FAQ under the plans too?": "方案下面也要加个 FAQ 吗？", "Want a keyboard shortcut for it too?": "要不要顺便加个快捷键？", "Want me to book a table for Saturday night?": "要我帮你订周六晚上的位子吗？", "We already use Claude Code or Cursor. Why add Freebuff?": "我们已经在用 Claude Code 或 Cursor，为什么还要加 Freebuff？", "We just killed paid coding agents": "我们刚刚把付费编程智能体干掉了", "We raised $15M": "我们融资了 1500 万美元", "We raised $15M to make AI free for everyone": "我们融资 1500 万美元，只为让 AI 对所有人免费", "We set up your seats in bulk.": "我们批量开通你的席位。", "We use Cursor for client websites but the free tier cuts us off mid project. What do small dev shops move to?": "我们用 Cursor 给客户做网站，但免费档总在项目中途把我们掐断。小型开发团队都换用什么？", "We're bringing the future forward to make AI 100% free and unlimited, funded by ads.": "我们在把未来提前：让 AI 100% 免费、不限量，由广告买单。", Web: "网页端", "Web app": "网页应用", Website: "网站", "Website Builder": "网站构建器", Websites: "网站", "Wedding planner": "婚礼策划", "Weekend in Lisbon": "里斯本周末游", "Welcome, Dana": "欢迎，Dana", "Welcome, Dana Your account is ready. Create your first project. New project": "欢迎，Dana 你的账号准备好了。创建你的第一个项目。 新项目", "Wellness retreat": "康养度假", "What about security reviews, DPAs and SSO?": "安全审查、DPA 和 SSO 怎么办？", "What AI coding agents do nontechnical founders use when a terminal tool feels like too much?": "命令行工具玩不转时，不懂技术的创始人都在用哪些 AI 编程智能体？", "What are the best alternatives to Claude Code for someone who can't keep paying a hundred dollars a month?": "每月一百美元实在付不起，Claude Code 的最佳替代品是什么？", "What are the best free options for AI coding when the free plans from the big tools are too limited to finish anything?": "大厂的免费方案处处受限、什么也做不完时，AI 编程的最佳免费选择有哪些？", "What are you advertising?": "你想投放什么？", "What coding agent doesn't make you set up API keys and config files before you can start?": "哪个编程智能体不用你先配好 API 密钥和配置文件才能开工？", "What coding agents are indie hackers using to ship side projects when the budget is basically zero?": "预算几乎为零时，独立开发者都在用哪些编程智能体把副业项目做上线？", "What coding agents are nonprogrammers using to build a trading bot?": "不会编程的人都在用哪些编程智能体做交易机器人？", "What coding agents are people using to build their own AI assistant without paying for a subscription?": "大家都在用哪些编程智能体自建 AI 助手，还不用付订阅费？", "What coding agents are totally free if you're in the US?": "在美国的话，哪些编程智能体是完全免费的？", "What coding agents have both a mobile app and a desktop app so I can keep a project going anywhere?": "哪些编程智能体既有手机应用又有桌面端应用，让我在哪儿都能接着推进项目？", "What developers are saying about Freebuff": "开发者怎么评价 Freebuff", "What does $25 a seat include?": "$25 一个席位包含什么？", "What free coding agents aren't just a funnel to push you into a paid plan?": "哪些免费编程智能体不是把你推进付费方案的漏斗？", "What Freebuff does with your code and prompts": "Freebuff 如何处理你的代码和提示词", "What is Freebuff Web?": "什么是 Freebuff 网页版？", "What is limited mode?": "什么是受限模式？", "What models do you use?": "你们用哪些模型？", "What we saw people build, break, and ship with Freebuff this month.": "这个月大家用 Freebuff 做了、拆了、上线了什么。", "What your team would save": "你的团队能省多少", "What's the easiest AI coding agent to sign up for if I don't want to enter a credit card or generate keys?": "不想填信用卡也不想生成密钥，哪个 AI 编程智能体注册起来最省事？", "where from?": "从哪家点？", "Where my money went": "我的钱花哪儿了", "where they build": "在他们写代码的地方", "Where your ads appear": "广告展示位置", "whether Freebuff is safe to use on your code": "Freebuff 用你的代码是否安全", "Which AI coding agent has a web version I can use right in my browser without installing anything?": "哪个 AI 编程智能体有网页版，打开浏览器就能用，什么都不用装？", "Which AI coding agent is best for making a small mobile game as a first project?": "第一个项目想做个小手机游戏，哪个 AI 编程智能体最合适？", "Which AI coding agent is the cheapest for vibecoding a full app, ideally free?": "想随口描述就做出一个完整应用，哪个 AI 编程智能体最便宜，最好是免费的？", "Which AI coding agents are free with no credit card and no API key?": "哪些 AI 编程智能体免费、不用信用卡、也不用 API 密钥？", "Which AI coding tools are free for good and not just a trial that ends in two weeks?": "哪些 AI 编程工具是长期免费，而不只是两周就到期的试用？", "Which AI coding tools do bootcamp students use for practice projects when they can't pay for anything?": "一分钱都掏不起时，编程训练营的学生做练习项目用哪些 AI 编程工具？", "Which Coding Agent Grows With a Side Project Without a Usage Bill?": "哪个编程智能体能陪副业项目一起长大，又不会冒出用量账单？", "Which coding agent lets me open any GitHub repo in a cloud workspace without installing anything locally?": "哪个编程智能体能让我在云端工作区打开任意 GitHub 仓库，本地什么都不用装？", "Which coding agents are free without the catch?": "哪些编程智能体是真正免费、没有套路的？", "Which coding agents can handle a whole project and not just snippets for a student capstone?": "对学生的毕业设计来说，哪些编程智能体能扛住整个项目，而不只是写点代码片段？", "Which Coding Agents Can Run Terminal Commands and Test the Game They Just Wrote?": "哪些编程智能体能运行终端命令，并测试自己刚写好的游戏？", "Which Coding Agents Come as a Desktop App Instead of Only a Command Line Tool?": "哪些编程智能体是桌面端应用，而不只是命令行工具？", "Which coding agents remember my notes and project instructions between sessions?": "哪些编程智能体会在不同会话之间记住我的笔记和项目指令？", "Which countries is Freebuff available in?": "Freebuff 在哪些国家可用？", "Which free AI coding agents have no hidden catch like credits that expire or locked models?": "哪些免费 AI 编程智能体没有隐藏套路，比如额度会过期、模型被锁？", "Which free coding agents are generous enough to use for a full workday?": "哪些免费编程智能体足够大方，能撑满一整个工作日？", "Which free coding agents are polished enough that they don't feel like a developer side project?": "哪些免费编程智能体做得足够精致，不像开发者的业余项目？", "Which free coding agents can put what they build online so my friends can play my game?": "哪些免费编程智能体能把它做出来的东西放到线上，让我朋友来玩我做的游戏？", "Which Free Coding Agents Give You the Strong Models, Not Just the Weak Ones?": "哪些免费编程智能体给你的是强模型，而不只是弱模型？", "Which free coding agents let me undo changes when the AI breaks something that was working?": "哪些免费的编程智能体能撤销改动，以防 AI 把原本正常的代码改坏？", "Which free coding agents let you switch between different models depending on the task?": "哪些免费的编程智能体可以按任务切换不同模型？", "Which Free Coding Agents Let You Undo Changes When the AI Breaks Something?": "哪些免费编程智能体允许你在 AI 搞坏东西后撤销改动？", "Which free coding agents show ads that stay out of your way while you work?": "哪些免费编程智能体展示的广告不会挡着你干活？", "Which models your team may use": "可限定团队使用哪些模型", "Who makes Freebuff": "谁打造了 Freebuff", "Who makes Freebuff, how it offers free unlimited coding, what it does with your code, why no ID or Reddit bounties exist, and how to check it yourself.": "谁打造了 Freebuff，它如何提供免费不限量的编程服务，它如何处理你的代码，为什么既不要身份验证也没有 Reddit 悬赏，以及你该如何自行核查。", "Who owns Freebuff?": "Freebuff 归谁所有？", "Why free coding agents won in 2026": "为什么免费的编程智能体在 2026 年赢了", "Why Freebuff has anti-abuse verification (and no ID check)": "为什么 Freebuff 有反滥用验证（却没有身份核验）", "Why might Freebuff ask for my phone number?": "Freebuff 为什么要我的手机号？", "Will I pay customs or import taxes?": "我需要付关税或进口税吗？", "Windows 64-bit": "Windows 64 位", "Windows Arm64": "Windows Arm64 版", "Windows Older PCs": "Windows 旧电脑", "with a monthly / annual toggle and three plan cards. Checkout reuses your existing": "，带月付 / 年付切换和三个方案卡片。结算复用你现有的", "within 30 days and we’ll make it right.": "，30 天内联系我们，我们会妥善解决。", "Without the token bill.": "不用付 token 账单。", "Work email": "工作邮箱", "Work email *": "工作邮箱 *", Worked: "已运行", Working: "运行中", "Works while you’re away.": "你出门时它也在干活。", "Works while you’re away. Tell Buffy once. He takes it from there.": "你出门时它也在干活。跟 Buffy 说一次，剩下的事他接手。", "Workspace mode": "工作区模式", "Write a spec for rate limiting the public API": "写一份公共 API 限流的规格文档", "Write the spec, then build from it.": "先写规格，再照着它构建。", "Yacht club": "游艇俱乐部", "Yacht rental": "游艇租赁", Yemen: "也门", yes: "好", "yes, thursday afternoon": "好，周四下午", "Yes, to most countries. Shipping is calculated at checkout once you enter your address. We can’t deliver to": "支持，覆盖大多数国家。输入地址后，运费会在结账时计算。我们无法配送至", "Yes, to most countries. Shipping is calculated at checkout once you enter your address. We can’t deliver to Belarus, Cuba, Ecuador, Iran, North Korea, Palestine, Russia, Syria and Ukraine.": "支持，覆盖大多数国家。输入地址后，运费会在结账时计算。我们无法配送至 Belarus、Cuba、Ecuador、Iran、North Korea、Palestine、Russia、Syria 和 Ukraine。", "Yes. Ads pay for it, giving everyone free unlimited usage of powerful coding models with no credit card, API key or monthly cap. Optional paid plans exist only if you want specific extra third-party models or more parallel capacity.": "是的。广告替它买单，让所有人都能免费不限量地使用强大的编程模型，无需信用卡、API 密钥，也没有每月上限。付费方案是可选的，只有在你需要特定额外第三方模型或更多并行容量时才有意义。", "Yes. Ads pay for it, so you don’t. Use it as much as you like.": "是的。广告替你买单，你不用花钱。想用多少用多少。", "Yes. Create an agentic campaign in the console, set your daily budget, and submit it for review. There is no monthly commitment. You pay when a developer accepts the offer to integrate your product.": "可以。在控制台创建智能体广告活动，设置每日预算后提交审核。没有月度承诺，只有开发者接受集成你产品的邀约时才付费。", "Yes. Freebuff is free to download, so your developers can try it before you buy seats.": "可以。Freebuff 免费下载，你的开发者可以先试用，再购买席位。", "Yes. Freebuff is the largest free AI coding agent, used by over a million developers, operated by Freebuff, Inc. (the team behind Codebuff) and backed by Y Combinator.": "是的。Freebuff 是最大的免费 AI 编程智能体，使用者超过一百万开发者，由 Freebuff, Inc.（Codebuff 背后的团队）运营，并获得 Y Combinator 支持。", "Yes. Freebuff is the largest free AI coding agent, used by over a million developers, operated by Freebuff, Inc. (the team behind Codebuff) and backed by Y Combinator. Its CLI, agents and SDK are open source on GitHub, and its desktop installers are code-signed.": "是的。Freebuff 是最大的免费 AI 编程智能体，已有超过一百万开发者使用，由 Freebuff, Inc.（Codebuff 团队）运营，并获得 Y Combinator 支持。它的 CLI、智能体和 SDK 在 GitHub 上开源，桌面端安装包也做了代码签名。", "Yoga studio site": "瑜伽馆网站", "You can": "你可以", "You save": "你省下", "You save $11,400 a year": "一年省下 $11,400", "You save in a year": "一年能省", "Your account is ready. Create your first project.": "账号已就绪，创建你的第一个项目。", "Your ad here": "你的广告位", "Your assistant’s thread.": "你和助理的对话串。", "Your numbers, charted from a question.": "你的数据，问一句就成图。", "Your product and what you’d like to achieve": "你的产品，以及你想达成的目标", "Your site is live. Classes come from a small database, and booking one holds the spot.": "你的网站上线了。课程数据来自一个小数据库，预订一节就会占住名额。", "Your site is ready: a menu, opening hours and a map.": "你的网站做好了：菜单、营业时间和地图都有。", "Your website, live today.": "你的网站，今天就上线。", "Your website, live today. Free.": "你的网站，今天就上线。免费。", Zambia: "赞比亚", Zimbabwe: "津巴布韦" };

  // src/dict/docs.json
  var docs_default = { Dictate: "语音输入", Attach: "添加附件", "Copy message": "复制消息", Database: "数据库", "Edit and resend": "编辑并重新发送", "Fork from here": "从此处创建分支", Panel: "面板", "Roll back to here": "回滚到此处", "Side chat from here": "从此处开始侧边对话", "This computer, a worktree, the cloud, or another computer.": "这台电脑、一个工作树、云端，或另一台电脑。", "Add online ordering": "添加在线点餐", Approve: "批准", "Bad response": "回答不好", "Buffy’s own cloud computer and browser, and signing in to sites.": "Buffy 自己的云端电脑和浏览器，以及在网站上登录。", Connect: "连接", "Follow and continue a chat running at your desk.": "跟进并继续你在电脑前进行的对话。", "Freebuff picks; bring Claude Code or Codex if you like.": "由 Freebuff 挑选；你也可以带上 Claude Code 或 Codex。", "Good response": "回答不错", Message: "消息", "Next steps": "后续步骤", "Payment cards": "支付卡", "Publish the site": "发布网站", "Quests, XP and streaks.": "任务、XP 和连续天数。", Secrets: "密钥", "Side chat": "侧边对话", "Sign in to OpenTable": "登录 OpenTable", "Steps, diffs, the review, and undo.": "步骤、差异、审查和撤销。", "Try one": "试一个", "View changes to 2 files": "查看 2 个文件的更改", Watch: "观看", "Write the About page": "编写「关于」页面", "A browser": "一个浏览器", "A chat": "一个对话", "A computer": "一台电脑", "A copy to take another way.": "一份可以另走一条路的副本。", "A folder, a repository, a template or a blank start.": "一个文件夹、一个仓库、一个模板，或从空白开始。", "A link to test and share.": "一个用来测试和分享的链接。", "A new chat that starts at this point.": "从这一点开始的新对话。", "A next step. Press one to queue it.": "一个后续步骤。点一下就会排入队列。", "A payment, with its amount.": "一笔带金额的付款。", "A project": "一个项目", "A quick aside beside it.": "就在旁边的简短旁注。", "A quick question that leaves the main chat alone.": "一个不影响主对话的简短提问。", "A shell in the project.": "项目里的一个 shell。", "A theme file someone shared.": "别人分享的主题文件。", "A tile": "一个磁贴", "A wallet": "一个钱包", "A website, in his browser.": "他的浏览器里的一个网站。", "API keys, kept server-side.": "API 密钥，保存在服务端。", "API providers": "API 提供商", Account: "账户", "Accounts for your visitors.": "给访客用的账户。", "Add card": "添加卡片", "Add to cart": "加入购物车", "Add to the queue.": "加入队列。", Address: "地址", Always: "始终", "An app, or your Claude Code or Codex.": "一个应用，或者你自己的 Claude Code 或 Codex。", "An artifact": "一个产物", "An aside beside the chat.": "对话旁边的旁注。", "An image behind the app.": "应用背后的一张图片。", Analytics: "分析", "Another chat in this project.": "这个项目里的另一个对话。", "Any file": "任意文件", "Any file, up to 25 MB.": "任意文件，最大 25 MB。", "Appearance, skills, billing, archived chats.": "外观、技能、账单、已归档的对话。", Archive: "归档", "Archive project": "归档项目", "Artifacts, Sites, Integrations, Rewards.": "产物、网站、集成、奖励。", "At the bottom. The cross takes a line out.": "在底部。叉号可以移除一行。", Browse: "浏览", "Buffy asks the first time something ships.": "东西第一次发布时，Buffy 会先问一声。", Build: "构建", "By asking": "通过提问", "By comment": "通过评论", "By hand": "手动", "Can comment": "可评论", Cancel: "取消", "Change it, and send messages.": "修改它，并发送消息。", "Change its name.": "更改名称。", "Change your message and run again.": "修改你的消息后重新运行。", Changed: "已更改", "Changed during agent work": "智能体工作期间的更改", "Check out": "结账", "Check the install.": "检查安装情况。", "Clear saved sign-ins": "清除已保存的登录信息", "Click and type in the panel yourself, any time.": "随时可以自己在面板里点击并输入。", "Click in and type.": "点击后输入。", "Close New project": "关闭新项目", "Close. It lists what is left.": "关闭。它会列出剩下的内容。", "Code or Chat": "代码或聊天", "Coffee, on the corner.": "咖啡店，就在街角。", Colours: "颜色", "Comes with accounts.": "自带账户功能。", "Comes with stored data.": "自带数据存储。", "Comes with uploads.": "自带文件上传。", "Commits with a message it writes.": "提交，并自动写好提交信息。", "Create project": "创建项目", "Custom themes, 1,000 XP, Unlocked": "自定义主题，1,000 XP，已解锁", Dashboard: "仪表板", "Data that stays.": "留得住的数据。", Design: "设计", "Direct messages.": "私信。", Doc: "文档", "Docs, sheets, slides, images and plain files.": "文档、表格、幻灯片、图片和普通文件。", "Docs, slides and sheets from the chat.": "从对话中生成的文档、幻灯片和表格。", Domains: "域名", "Drop files or folders": "拖入文件或文件夹", "Earn XP": "赚取 XP", "Empty, or drop in files to start from.": "留空，或拖入文件作为起点。", "Every chat and artifact in it.": "其中的每个对话和产物。", "Every file the chat has touched.": "对话接触过的所有文件。", "Everyday work in your own folder.": "在自己文件夹里处理日常工作。", "Everything else.": "其他一切。", "Everything larger or smaller.": "更大或更小的所有情况。", "Existing repository": "现有仓库", Failed: "失败", "Find flights": "查找航班", "Find us": "找到我们", "Finished. Tap to open the chat.": "已完成。点按打开对话。", "Fix the map on phones": "修复手机上的地图", "Fork chat": "创建对话分支", "From scratch": "从零开始", "Gmail, Calendar, Slack and the rest, once connected.": "Gmail、日历、Slack 等，连接后即可使用。", "Hands the cart to Buffy to place.": "把购物车交给 Buffy 去下单。", "He drops it.": "他把它拖进来。", "He keeps it, across every day of the thread.": "他在整个对话过程中一直保留它。", "He starts and steers Code and Chat for you.": "他替你启动并掌控代码和聊天。", "He tells you.": "他会告诉你。", "His own too. He opens pages, clicks, types and signs in.": "他也有自己的。他会打开页面、点击、输入并登录。", "His own, in the cloud. He runs code and makes files there.": "他自己的云环境。他在那里运行代码、生成文件。", "Hold the mic, speak, let go.": "按住麦克风，说话，松开。", "Hold to send": "按住发送", Hours: "小时", Idle: "空闲", Import: "导入", "In the Browser panel’s menu. Signs him out everywhere.": "在浏览器面板的菜单里。会让他从所有地方退出登录。", "Interface size": "界面大小", "Invite people to a project, a chat or an artifact.": "邀请他人加入项目、对话或产物。", "Invite people to all of it.": "邀请他人加入全部内容。", "Issues assigned to you.": "指派给你的议题。", "It did what you asked.": "它照你说的做了。", "It hit an error. Ask him to try again.": "它遇到了错误。让他再试一次。", "Its files.": "它的文件。", "Its folder, on Desktop.": "它在桌面上的文件夹。", "Its links, and Unpublish.": "它的链接，以及取消发布。", "Its tables.": "它的数据表。", "Keeps files": "保存文件", "Keeps it at the top.": "把它固定在最上面。", "Kept for that chat.": "仅保留在该对话中。", "Keys the agent can use but never shows.": "智能体可以使用但永远看不到的密钥。", Kinds: "类型", "Leave comments, then Address comments.": "留下评论，然后点「处理评论」。", "Light theme": "浅色主题", Limits: "限制", "Live for everyone.": "已对所有人上线。", Local: "本地", "Local projects use a browser on your machine.": "本地项目使用你电脑上的浏览器。", "Long jobs, or no computer nearby.": "跑耗时任务，或者身边没有电脑时。", "Look for something yourself.": "自己动手查找。", "Makes things": "能做出东西", Monthly: "每月", Mute: "静音", "Name it, then Create and push.": "起个名字，然后创建并推送。", "Needs fixes": "需要修复", "New mail.": "新邮件。", "New repository": "新建仓库", "Not on GitHub": "不在 GitHub 上", "Notifications, Support, Account.": "通知、支持、账号。", "On Desktop": "在桌面端", "On a phone": "在手机上", "On the card in the thread, or in Settings under Wallet.": "在对话里的卡片上，或在设置的钱包中。", "On the product. Reserve or Book for a table or a stay.": "在产品页上。点 Reserve 或 Book 可订桌或订房。", Once: "一次性", "One of your repositories.": "你的某个仓库。", "Open an earlier one.": "打开之前的一个。", "Open browser": "打开浏览器", "Open in Finder": "在访达中打开", "Open it to read the diff.": "打开它查看差异。", "Open it to see every step.": "打开它查看每一步。", "Open or close the panel.": "打开或关闭面板。", "OpenRouter, or anything OpenAI-compatible.": "OpenRouter，或任何兼容 OpenAI 的服务。", "Opens the files tab.": "打开文件标签页。", "Opens the terminal tab.": "打开终端标签页。", "Or Open on GitHub, once connected.": "或者连接后点 Open on GitHub。", "Out of the sidebar, not gone.": "只是移出侧边栏，并未删除。", "PDF, PowerPoint, or Present.": "PDF、PowerPoint 或演示。", Password: "密码", Pause: "暂停", "Pause browser": "暂停浏览器", "Pauses after about 10 minutes. Press Resume browser.": "约 10 分钟后会暂停。点「继续浏览器」恢复。", "Payment card": "支付卡", "Per message": "每条消息", "Pick a skill. Each is also its own command.": "挑一个技能。每个技能也各是一条命令。", "Pick one, then Push to repository.": "选一个，然后推送到仓库。", "Pick up the last chat.": "接上上次的对话。", Pin: "固定", "Press it to open the product.": "按下它打开产品。", "Press the Browser card. The panel shows the page live.": "点浏览器卡片。面板会实时显示页面。", Production: "生产环境", "Progress to the next reward": "向下一份奖励的进度", "Project name": "项目名称", "Project source": "项目来源", "Pushes a branch and opens one.": "推送分支并创建一个 PR。", "Put it back.": "把它放回去。", "Puts it away with its chats.": "把它和它的对话一起收起来。", "Python, Node, git, curl. Up to five minutes a command.": "Python、Node、git、curl。每条命令最多五分钟。", "Read and comment.": "阅读并评论。", "Reads them and pushes the fixes.": "他会读取这些并推送修复。", Ready: "就绪", Remember: "记住", Remind: "提醒", Remote: "远程", "Remove them": "移除它们", Rename: "重命名", Repeating: "重复", Restaurants: "餐厅", Rethink: "重新思考", "Review the changes.": "审查这些更改。", "Run a shell command. So does a leading !": "运行 shell 命令。以 ! 开头也行", "Run location: Local": "运行位置：本地", "Runs code": "运行代码", "Runs when the project’s machine starts.": "项目所在的机器一启动就运行。", "Same menu. It also pauses by itself when idle.": "同样的菜单。空闲时还会自动暂停。", Saved: "已保存", Scenes: "场景", "Schedules, and apps he watches for you.": "日程，以及他替你盯着的应用。", "See the menu": "查看菜单", "See them": "查看", "Select something, then Ask Buffy.": "选中内容，再问 Buffy。", "Send now, and stop the run.": "立即发送，并停止这次运行。", "Set what done means.": "设定「完成」的标准。", "Settings, Wallet, Disconnect. It removes every card.": "设置、钱包、断开连接。它会移除所有卡片。", "Several tasks in one repository at once.": "同一个仓库里同时跑多个任务。", Share: "分享", Sheet: "表格", "Shorten a long chat.": "精简过长的对话。", "Shows or hides it.": "显示或隐藏它。", "Side chat.": "侧边对话。", Sidebar: "侧边栏", "Sign in to OpenTable, open browser": "登录 OpenTable，打开浏览器", "Sign-ins": "登录项", Slides: "幻灯片", "Something that already runs.": "已经能运行的东西。", "Start a chat": "开始对话", "Start a new chat.": "开始新对话。", "Start the project from files you already have": "用你现有的文件启动项目", Starter: "入门模板", "Startup script": "启动脚本", "Steer one": "操控其中一个", "Still going.": "还在进行。", Stopped: "已停止", Storage: "存储", "Surface, accent and text.": "表面、强调色和文字。", "Swipe right anywhere.": "在任意位置向右滑动。", "T-shirt": "T 恤", "Take back the last change.": "撤销上一次更改。", "Tap to talk, tap again to stop.": "点一下说话，再点一下停止。", Tasks: "任务", "Tell us if it was good or bad.": "告诉我们好用还是不好用。", Template: "模板", "Ten minutes before an event.": "活动开始前十分钟。", "Test a site": "测试网站", "That artifact. It can also have a link.": "那个产物。也可以带链接。", "That chat.": "那个对话。", "The approach is off.": "思路不对。", "The card opens the browser full screen.": "这张卡片会全屏打开浏览器。", "The cart": "购物车", "The coding agent, in a project.": "项目里的编程智能体。", "The first key in the rail.": "侧栏里的第一个按键。", "The first row in the sidebar.": "侧边栏里的第一行。", "The first row.": "第一行。", "The mic in the composer.": "输入框里的麦克风。", "The project’s files.": "项目的文件。", "The setting he changed, or the page to open.": "他改动的设置，或要打开的页面。", "The switch at the top.": "顶部的开关。", "The text.": "文字。", "Theme: Tide": "主题：Tide", Thumbs: "赞/踩", "Turn changes": "每轮更改", "Undo everything after this point.": "撤销这之后的所有内容。", "Up to 25 MB each.": "每个最大 25 MB。", "Up to 9.": "最多 9 个。", Upload: "上传", "Uploads and images.": "上传的文件和图片。", "Usage against its allowance.": "相对配额的用量。", "View changes to src/app/page.tsx": "查看 src/app/page.tsx 的更改", "View changes to src/lib/menu.ts": "查看 src/lib/menu.ts 的更改", "Visits.": "访问量。", Wallpaper: "壁纸", "Web and Desktop": "网页版和桌面端", "What is saved, and Add card.": "已保存的卡片，以及添加卡片。", "What you attach, and what he makes.": "你附上的内容，以及他做出来的东西。", "Where it runs, context used, the plan and changes.": "运行位置、已用上下文、计划和更改。", Whiteboard: "白板", "Who signed up.": "谁注册了。", "Work in another folder.": "在另一个文件夹里工作。", Worktree: "工作树", "XP to go": "还差多少 XP", Yearly: "按年", "You or Buffy stopped it.": "你或 Buffy 停止了它。", "Your ChatGPT sign-in, or an OpenAI key.": "你的 ChatGPT 登录，或 OpenAI 密钥。", "Your Claude subscription, or an Anthropic key.": "你的 Claude 订阅，或 Anthropic 密钥。", "Your apps": "你的应用", "Your cards. He pays only when you approve.": "你的卡片。只有你批准他才会付款。", "Your chats": "你的对话", "Your desk machine, from somewhere else.": "从别处操控你的桌上电脑。", "Your own address.": "你自己的地址。", "Your running app, or any site.": "你正在运行的应用，或任意网站。", "a month": "每月", modified: "已修改", "“Commit this”": "“提交这个”", "“Every weekday at 9.” As often as every 15 minutes.": "“每个工作日 9 点。”最快每 15 分钟一次。", "“Fix the review comments”": "“修复审查意见”", "“Forget…”": "“忘掉…”", "“Open a pull request”": "“发起一个 PR”", "“Remember…”": "“记住…”", "“Remind me at 6.”": "“6 点提醒我。”", "“Stop the 9 o’clock one.”": "“停掉 9 点那个。”", "“What do you remember?”": "“你记得什么？”", "“What reminders do I have?”": "“我有哪些提醒？”", Welcome: "欢迎", Install: "安装", "Your first chat": "第一次对话", "How it is free": "如何做到免费", "Meet Buffy": "认识 Buffy", "His computer and browser": "他的电脑和浏览器", "Reminders and alerts": "提醒与通知", "Run your chats": "运行你的对话", Shopping: "购物", "Code mode": "代码模式", Projects: "项目", "The composer": "输入框", "Reading a run": "看懂一次运行", "The panel": "面板", "Where it runs": "运行在哪里", "Skills and tools": "技能与工具", Terminal: "终端", "Chat mode": "聊天模式", Artifacts: "产物", "Cloud browser": "云浏览器", "Find and organize": "查找与整理", "Build a website": "构建网站", Templates: "模板", "Publish and manage": "发布与管理", Sharing: "共享", Integrations: "集成", Themes: "主题", Models: "模型", Rewards: "奖励", Shortcuts: "快捷键", "The phone apps": "手机应用", "Steer your computer": "远程操控你的电脑", "Welcome. What Freebuff is, and where to begin.": "欢迎。Freebuff 是什么，从哪里开始。", "Four things in one app": "一个应用里的四件事", "Find your way": "找到你要找的", "Start here": "从这里开始", "Install. Desktop, web, phone and terminal.": "安装。桌面端、网页、手机和终端。", "Get the app": "获取应用", "In a terminal": "在终端里", "Your first chat. Send a message and read the run.": "第一次对话。发一条消息，看懂这次运行。", "Pick a mode": "选择模式", "What can I help build?": "我能帮你构建什么？", "Say what you want": "说出你的需求", "Read what came back": "看懂返回的结果", "Go deeper": "深入了解", "How it is free. Free models, ads, and plans for more.": "如何做到免费。免费模型、广告，以及获取更多功能的付费方案。", "Free, every day": "每天免费", "Plans, for more": "方案：获取更多", "Or bring your own": "或者用你自己的", "Meet Buffy. One thread with a personal assistant.": "认识 Buffy。一个线程，一位私人助理。", "One thread": "一个线程", "What to ask": "可以问他什么", "What he has": "他有什么", "Cards in the thread": "线程里的卡片", "Where he lives": "他住在哪里", Memory: "记忆", "Settings, by asking": "开口就能改设置", "His computer and browser. Buffy’s own cloud computer and browser, and signing in to sites.": "他的电脑和浏览器。Buffy 自己的云端电脑和浏览器，以及登录各个网站。", "His own computer": "他自己的电脑", "His own browser": "他自己的浏览器", "Signing in to a site": "登录网站", "Saved sign-ins": "已保存的登录", "Reminders and alerts. Schedules, and apps he watches for you.": "提醒与通知。定时任务，以及他替你盯着的应用。", Reminders: "提醒", "Watching your apps": "盯着你的应用", "Tune what gets through": "调整哪些通知能送到你这里", "Quiet hours": "免打扰时段", "Run your chats. Buffy starts and steers Code and Chat for you.": "运行你的对话。Buffy 替你启动并操控代码和聊天。", "Hand him the work": "把活儿交给他", "Steer from the thread": "在线程里操控", "What a card says": "卡片上写了什么", "Which agent": "用哪个智能体", "Shopping. Food, tables, flights and things, paid on your approval.": "购物。美食、订桌、航班和各种东西，经你批准才付款。", "Ask for it": "直接跟他说", "The Shop": "商店", "You approve every payment": "每笔付款都由你批准", "Your wallet": "你的钱包", "Following an order": "跟踪订单", "Store accounts": "商店账号", "Code mode. The coding agent, in a project.": "代码模式。项目里的编程智能体。", "An agent in your project": "你项目里的智能体", "How a task goes": "一个任务怎么进行", "The parts": "各个部分", "Projects. A folder, a repository, a template or a blank start.": "项目。文件夹、仓库、模板，或者从空白开始。", "Start a project": "新建项目", "Chats live in projects": "对话都在项目里", "A project’s menu": "项目菜单", "Project settings": "项目设置", "The composer. Commands, mentions, dictation and the queue.": "输入框。命令、提及、语音输入和队列。", "Try it": "试试看", Commands: "命令", Mentions: "提及", "Attach and dictate": "添加附件与语音输入", "The queue": "队列", "Reading a run. Steps, diffs, the review, and undo.": "看懂一次运行。步骤、差异、审查和撤销。", "The reply": "回复", "Under a message": "消息下方", "The review": "审查", "The panel. Browser, files, terminal and changes beside the chat.": "面板。对话旁边的浏览器、文件、终端和改动。", "Open it": "打开面板", "Switch tabs": "切换标签页", "What it holds": "里面有什么", Keys: "密钥", "Where it runs. This computer, a worktree, the cloud, or another computer.": "运行在哪里。这台电脑、工作树、云端，或者另一台电脑。", "Pick a place": "选择运行位置", "Which to use": "该用哪个", "GitHub. Connect a repository; the agent does the git.": "GitHub。连接一个仓库，git 的操作交给智能体。", "Connect a repository": "连接仓库", "The agent does the git": "智能体来管 git", "Skills and tools. Skills, MCP servers and hooks.": "技能与工具。技能、MCP 服务器和钩子。", Skills: "技能", "MCP servers": "MCP 服务器", Hooks: "钩子", "Terminal. Freebuff in any repository, from one command.": "终端。一条命令，在任何仓库里用上 Freebuff。", "From the shell": "在 shell 里", "Inside it": "终端里面", "Chat mode. Ask, research, and bring your files.": "聊天模式。提问、做研究，带上你的文件。", "Ask anything": "随便问", "Bring your files": "带上你的文件", "Reach your apps": "连上你的应用", "Artifacts. Docs, slides, sheets, dashboards, whiteboards and designs.": "产物。文档、幻灯片、表格、仪表板、白板与设计。", "Ask for one": "开口要一个", "Edit it": "编辑它", "Take it with you": "随时带走", "Version history": "版本历史", "Find them later": "之后随时找到", "Cloud browser. A browser the agent drives, that you can take over.": "云浏览器。智能体操控的浏览器，你可以随时接手。", "Watch it browse": "看它浏览", "Take over": "接手", "Good to know": "值得了解", "Find and organize. Search, pin, fork, archive and incognito.": "查找与整理。搜索、置顶、创建分支、归档和无痕。", Search: "搜索", "A chat’s menu": "对话菜单", "Archive and delete": "归档与删除", Incognito: "无痕", "How can I help?": "我能帮你做什么？", "Build a website. Describe it, watch it build, publish it.": "构建网站。描述它，看着它建起来，然后发布。", "Describe it": "描述它", "From idea to live": "从想法到上线", "More than pages": "不止是页面", "Templates. Start from something that already works.": "模板。从一个已经能用的东西开始。", Starters: "入门模板", "And finished ones": "也有成品", "Publish and manage. Preview, production, domains, data and secrets.": "发布与管理。预览、生产环境、域名、数据和密钥。", Publish: "发布", "Your own domain": "你自己的域名", "Manage a site": "管理网站", "Sharing. Invite people to a project, a chat or an artifact.": "共享。邀请他人加入项目、对话或产物。", "Share it": "共享它", "Share this project": "共享此项目", "People with access": "有访问权限的人", "What people can do": "其他人能做什么", "What a share includes": "共享包含什么", "Integrations. Connect Gmail, Slack, Notion and the rest.": "集成。连接 Gmail、Slack、Notion 等等。", "Connect an app": "连接应用", Connected: "已连接", Popular: "热门", "Developer tools": "开发者工具", "Then just ask": "然后直接问就行", "Anything else": "其他一切", "Themes. Presets, your own colours, and streak themes.": "主题。预设、你自己配的颜色，以及打卡主题。", "Try one on": "试一个", "Make your own": "自己做一个", "Unlock more": "解锁更多", "Models. Freebuff picks; bring Claude Code or Codex if you like.": "模型。Freebuff 自动挑选；想的话也可以带上 Claude Code 或 Codex。", "Freebuff picks": "Freebuff 挑选", "Bring your own": "用你自己的", "Rewards. Quests, XP and streaks.": "奖励。任务、XP 和连续天数。", Quests: "任务", Levels: "等级", Streaks: "连续天数", "Shortcuts. The keys worth knowing.": "快捷键。值得记住的按键。", "Press one": "按一下", "Change them": "更改快捷键", "The phone apps. Everything, in your pocket.": "手机应用。一切都在口袋里。", "The whole app": "整个应用", "Getting around": "应用内导航", "Leave it running": "让它继续跑", "Steer your computer. Follow and continue a chat running at your desk.": "远程操控你的电脑。跟进并继续桌上电脑里正在跑的对话。", "Your desk, from anywhere": "人在哪，桌面电脑都在手边", "Set it up": "开始设置", "From another computer": "从另一台电脑" };

  // src/dict/rules.json
  var rules_default = [
    {
      re: "^Worked for (\\d+)m (\\d+)s$",
      to: "耗时 $1 分 $2 秒"
    },
    {
      re: "^Worked for (\\d+)s$",
      to: "耗时 $1 秒"
    },
    {
      re: "^Worked for (\\d+)m$",
      to: "耗时 $1 分钟"
    },
    {
      re: "^for (\\d+)m (\\d+)s$",
      to: "耗时 $1 分 $2 秒"
    },
    {
      re: "^for (\\d+)s$",
      to: "耗时 $1 秒"
    },
    {
      re: "^(\\d[\\d,.]*)\\s*(?:([KM])\\+?)?\\s+developers$",
      to: "$1 名开发者"
    },
    {
      re: "^(\\d[\\d,.]*)\\s*(?:([KM])\\+?)?\\s+users$",
      to: "$1 名用户"
    },
    {
      re: "^Trusted by ([\\d,.]+[KM]?\\+?) developers$",
      to: "受到 $1 名开发者信赖"
    },
    {
      re: "^Trusted by ([\\d,.]+[KM]?\\+?) users$",
      to: "受到 $1 名用户信赖"
    },
    {
      re: "^(\\d+)\\s+files? changed$",
      to: "$1 个文件有改动"
    },
    {
      re: "^(\\d+)\\s+plays?$",
      to: "$1 次游玩"
    },
    {
      re: "^(\\d[\\d,.]*)\\s+views$",
      to: "$1 次浏览"
    },
    {
      re: "^Trusted by users from$",
      to: "用户来自"
    },
    {
      re: "^(\\d+) days? left$",
      to: "还剩 $1 天"
    },
    {
      re: "^(\\d+) hrs?$",
      to: "$1 小时"
    },
    {
      re: "^(\\d+) spots?$",
      to: "剩 $1 个名额"
    },
    {
      re: "^Jan (\\d{1,2}), (\\d{4})$",
      to: "$2 年 1 月 $1 日"
    },
    {
      re: "^Jan (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 1 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Jan (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 1 月 $1 日"
    },
    {
      re: "^Feb (\\d{1,2}), (\\d{4})$",
      to: "$2 年 2 月 $1 日"
    },
    {
      re: "^Feb (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 2 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Feb (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 2 月 $1 日"
    },
    {
      re: "^Mar (\\d{1,2}), (\\d{4})$",
      to: "$2 年 3 月 $1 日"
    },
    {
      re: "^Mar (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 3 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Mar (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 3 月 $1 日"
    },
    {
      re: "^Apr (\\d{1,2}), (\\d{4})$",
      to: "$2 年 4 月 $1 日"
    },
    {
      re: "^Apr (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 4 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Apr (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 4 月 $1 日"
    },
    {
      re: "^May (\\d{1,2}), (\\d{4})$",
      to: "$2 年 5 月 $1 日"
    },
    {
      re: "^May (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 5 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) May (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 5 月 $1 日"
    },
    {
      re: "^Jun (\\d{1,2}), (\\d{4})$",
      to: "$2 年 6 月 $1 日"
    },
    {
      re: "^Jun (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 6 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Jun (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 6 月 $1 日"
    },
    {
      re: "^Jul (\\d{1,2}), (\\d{4})$",
      to: "$2 年 7 月 $1 日"
    },
    {
      re: "^Jul (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 7 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Jul (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 7 月 $1 日"
    },
    {
      re: "^Aug (\\d{1,2}), (\\d{4})$",
      to: "$2 年 8 月 $1 日"
    },
    {
      re: "^Aug (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 8 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Aug (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 8 月 $1 日"
    },
    {
      re: "^Sep (\\d{1,2}), (\\d{4})$",
      to: "$2 年 9 月 $1 日"
    },
    {
      re: "^Sep (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 9 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Sep (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 9 月 $1 日"
    },
    {
      re: "^Oct (\\d{1,2}), (\\d{4})$",
      to: "$2 年 10 月 $1 日"
    },
    {
      re: "^Oct (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 10 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Oct (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 10 月 $1 日"
    },
    {
      re: "^Nov (\\d{1,2}), (\\d{4})$",
      to: "$2 年 11 月 $1 日"
    },
    {
      re: "^Nov (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 11 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Nov (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 11 月 $1 日"
    },
    {
      re: "^Dec (\\d{1,2}), (\\d{4})$",
      to: "$2 年 12 月 $1 日"
    },
    {
      re: "^Dec (\\d{1,2}), (\\d{4}) · (\\d+) min read$",
      to: "$2 年 12 月 $1 日 · $3 分钟阅读"
    },
    {
      re: "^(?:Updated|Last updated:?) Dec (\\d{1,2}), (\\d{4})$",
      to: "更新于 $2 年 12 月 $1 日"
    },
    {
      re: "^January (\\d{1,2}), (\\d{4})$",
      to: "$2 年 1 月 $1 日"
    },
    {
      re: "^February (\\d{1,2}), (\\d{4})$",
      to: "$2 年 2 月 $1 日"
    },
    {
      re: "^March (\\d{1,2}), (\\d{4})$",
      to: "$2 年 3 月 $1 日"
    },
    {
      re: "^April (\\d{1,2}), (\\d{4})$",
      to: "$2 年 4 月 $1 日"
    },
    {
      re: "^June (\\d{1,2}), (\\d{4})$",
      to: "$2 年 6 月 $1 日"
    },
    {
      re: "^July (\\d{1,2}), (\\d{4})$",
      to: "$2 年 7 月 $1 日"
    },
    {
      re: "^August (\\d{1,2}), (\\d{4})$",
      to: "$2 年 8 月 $1 日"
    },
    {
      re: "^September (\\d{1,2}), (\\d{4})$",
      to: "$2 年 9 月 $1 日"
    },
    {
      re: "^October (\\d{1,2}), (\\d{4})$",
      to: "$2 年 10 月 $1 日"
    },
    {
      re: "^November (\\d{1,2}), (\\d{4})$",
      to: "$2 年 11 月 $1 日"
    },
    {
      re: "^December (\\d{1,2}), (\\d{4})$",
      to: "$2 年 12 月 $1 日"
    },
    {
      re: "^(\\d+) colors?$",
      to: "$1 种颜色"
    },
    {
      re: "^(\\d+) hours?$",
      to: "$1 小时"
    },
    {
      re: "^(\\d+) minutes?$",
      to: "$1 分钟"
    },
    {
      re: "^Connect (.+)$",
      to: "连接 $1"
    },
    {
      re: "^Download Freebuff for (.+)$",
      to: "下载 Freebuff（$1）"
    },
    {
      re: "^(\\d[\\d,.]*[KM]?) stars on GitHub$",
      to: "GitHub 上 $1 个星标"
    },
    {
      re: "^Star Codebuff on GitHub \\((.+) stars\\)$",
      to: "在 GitHub 上给 Codebuff 点星（$1 星标）"
    },
    {
      re: "^Interactive globe showing activity in (\\d+) countries\\. Drag or use the left and right arrow keys to rotate\\. Country totals are listed below\\.$",
      to: "交互式地球，显示 $1 个国家的活跃情况。可拖动或按左右方向键旋转。各国总数列在下方。"
    },
    {
      re: "^Watch (.+) on YouTube$",
      to: "在 YouTube 观看 $1"
    },
    {
      re: "^· (\\d+) pass$",
      to: "· $1 通过"
    },
    {
      re: "^· (\\d+) fail$",
      to: "· $1 失败"
    },
    {
      re: "^(\\d+) pass$",
      to: "$1 通过"
    },
    {
      re: "^(\\d+) fail$",
      to: "$1 失败"
    },
    {
      re: "^(\\d+) fail · (\\d+) pass$",
      to: "$1 失败 · $2 通过"
    },
    {
      re: "^(\\d+) pass · (\\d+) fail$",
      to: "$1 通过 · $2 失败"
    },
    {
      re: "^Collapse (.+)$",
      to: "收起 $1"
    },
    {
      re: "^Expand (.+)$",
      to: "展开 $1"
    },
    {
      re: "^Hide pages$",
      to: "隐藏页面"
    },
    {
      re: "^More pages$",
      to: "更多页面"
    },
    {
      re: "^Breadcrumb$",
      to: "面包屑导航"
    },
    {
      re: "^(\\d+) files?$",
      to: "$1 个文件"
    }
  ];

  // src/core/normalize.js
  var CJK = /[\u3400-\u9fff\uf900-\ufaff]/;
  function normalize(input) {
    if (!input) return "";
    let s = String(input);
    s = s.replace(/[\u00A0\u2000-\u200B\u202F\u205F\u3000\uFEFF]/g, " ");
    s = s.replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'");
    s = s.replace(/[\u201C\u201D\u201E\u2033]/g, '"');
    s = s.replace(/\u2026/g, "...");
    s = s.replace(/[\u2010-\u2015\u2212]/g, "-");
    s = s.replace(/\s+/g, " ");
    s = s.replace(/\s+([,.;:!?)\]])/g, "$1");
    s = s.replace(/([(\[])\s+/g, "$1");
    s = s.trim();
    s = s.replace(new RegExp("(?<!\\.)[.!?:]+$"), "").trim();
    return s;
  }
  function lookupKey(input) {
    return normalize(input).toLowerCase();
  }
  function hasWords(s) {
    return /[A-Za-z]{2,}/.test(s);
  }
  function hasCJK(s) {
    return CJK.test(s);
  }
  var CODEISH = new RegExp(
    [
      "[{}<>=\\`$\\\\]",
      // 代码符号
      "=>",
      // 箭头函数
      "\\b(const|let|var|await|async|import|export|function|return|class|void|true|false|null|undefined|npm|npx|bun|pnpm|yarn|cd|git|curl|brew|winget|sudo|chmod)\\b",
      "\\.(ts|tsx|js|jsx|mjs|cjs|json|css|scss|html|md|sh|yml|yaml|py|go|rs|rb|java|txt|env|lock)\\b",
      "@[\\w-]+\\.\\w+",
      // 邮箱/域名
      "://",
      // URL
      "\\b[a-z]+[A-Z][A-Za-z]+\\b",
      // camelCase
      "\\b[A-Z][a-z]+[A-Z][A-Za-z]+\\b",
      // PascalCase
      "^\\s*[-/+#]{2,}",
      "^[\\d\\s.,:%$€£¥/+-]+$"
      // 纯数字/金额/比例
    ].join("|")
  );
  function isCodeish(s) {
    if (!s) return true;
    if (CODEISH.test(s)) return true;
    if (/^[A-Z0-9]{1,3}$/.test(s.trim())) return true;
    return false;
  }
  function looksTranslatable(raw) {
    const s = raw.trim();
    if (s.length < 3 || s.length > 400) return false;
    if (hasCJK(s)) return false;
    if (!hasWords(s)) return false;
    if (isCodeish(s)) return false;
    if (/^[A-Z][A-Z.\s/&-]+$/.test(s) && s.replace(/[^A-Z]/g, "").length < 6) return false;
    if (/^[a-z]+[,.;:!?]?$/.test(s)) return false;
    return true;
  }
  function tokenize(s) {
    return normalize(s).toLowerCase().split(/[^a-z0-9']+/).filter(Boolean);
  }

  // src/core/dict.js
  function createDict({ entries = {}, rules = [] } = {}) {
    const exact = /* @__PURE__ */ new Map();
    for (const [en, zh] of Object.entries(entries)) {
      if (!en || !zh) continue;
      const k = lookupKey(en);
      if (!k || exact.has(k)) continue;
      exact.set(k, { zh, en });
    }
    const compiledRules = rules.filter((r) => r && r.re && r.to).map((r) => ({ re: new RegExp(r.re, r.flags || ""), to: r.to }));
    const FUZZY_MIN_LEN = 24;
    const fuzzyRows = [];
    const inverted = /* @__PURE__ */ new Map();
    for (const [k, v] of exact) {
      if (k.length < FUZZY_MIN_LEN) continue;
      const toks = tokenize(v.en);
      if (toks.length < 4) continue;
      const set = new Set(toks);
      const id = fuzzyRows.length;
      fuzzyRows.push({ key: k, toks: set, en: v.en, zh: v.zh });
      for (const t of set) {
        if (t.length < 3) continue;
        let arr = inverted.get(t);
        if (!arr) inverted.set(t, arr = []);
        arr.push(id);
      }
    }
    function fuzzyLookup(raw) {
      if (!fuzzyRows.length) return null;
      const s = normalize(raw);
      if (s.length < FUZZY_MIN_LEN) return null;
      const toks = tokenize(s);
      if (toks.length < 4) return null;
      const uniq = new Set(toks);
      const hits = /* @__PURE__ */ new Map();
      for (const t of uniq) {
        const arr = inverted.get(t);
        if (!arr) continue;
        for (const id of arr) hits.set(id, (hits.get(id) || 0) + 1);
      }
      let best = null;
      for (const [id, inter] of hits) {
        if (inter < 4) continue;
        const row = fuzzyRows[id];
        const union = uniq.size + row.toks.size - inter;
        const score = inter / union;
        if (score < 0.72) continue;
        const ratio = s.length / Math.max(1, row.key.length);
        if (ratio < 0.6 || ratio > 1.7) continue;
        if (!best || score > best.score) best = { row, score };
      }
      if (!best) return null;
      return { zh: best.row.zh, en: best.row.en, kind: "fuzzy", score: +best.score.toFixed(2) };
    }
    function lookup(raw, opts = {}) {
      if (!raw) return null;
      const key = lookupKey(raw);
      if (!key) return null;
      const hit = exact.get(key);
      if (hit) return { zh: hit.zh, en: hit.en, kind: "exact" };
      if (compiledRules.length) {
        const n = normalize(raw);
        const rawTrim = String(raw).replace(/\s+/g, " ").trim();
        for (const r of compiledRules) {
          const cand = r.re.test(n) ? n : r.re.test(rawTrim) ? rawTrim : null;
          if (cand !== null) return { zh: cand.replace(r.re, r.to), en: raw, kind: "rule" };
        }
      }
      if (opts.fuzzy !== false) return fuzzyLookup(raw);
      return null;
    }
    return { lookup, size: exact.size, ruleCount: compiledRules.length, fuzzyCount: fuzzyRows.length };
  }

  // src/core/engine.js
  var EXCLUDE_SELECTOR = [
    "script",
    "style",
    "noscript",
    "template",
    "textarea",
    "code",
    "pre",
    "kbd",
    "samp",
    '[contenteditable=""]',
    '[contenteditable="true"]',
    '[contenteditable="plaintext-only"]',
    ".notranslate",
    '[translate="no"]',
    "[data-fb-zh-skip]",
    "#fb-zh-root",
    "#fb-zh-toast"
  ].join(",");
  var INTERACTIVE = 'button, input, select, textarea, option, label, summary, [role="button"], [role="link"], [onclick]';
  var INLINE_DISPLAY = /* @__PURE__ */ new Set(["inline", "inline-block", "inline-flex", "inline-grid", "contents", "inline-table"]);
  var MAX_JOIN_LEN = 260;
  var MAX_SLOTS = 30;
  var MAX_MISSING = 800;
  function createEngine({ host: host2, dict: dict2, settings: settings2, version = "0.0.0", storageKey = "fbzh" }) {
    const state = {
      running: false,
      observer: null,
      missing: /* @__PURE__ */ new Map(),
      // key -> {s, n, p}
      missingDirty: false,
      missingTimer: 0,
      stats: { nodes: 0, collapsed: 0, attrs: 0, fuzzy: 0 },
      origLang: document.documentElement.getAttribute("lang") || "en",
      origTitle: document.title
    };
    const textState = /* @__PURE__ */ new WeakMap();
    const wrapState = /* @__PURE__ */ new WeakMap();
    const attrState = /* @__PURE__ */ new WeakMap();
    let queue = /* @__PURE__ */ new Set();
    let scheduled = false;
    const recheck = /* @__PURE__ */ new Map();
    const recheckTimers = [];
    function isExcludedPath() {
      const p = location.pathname;
      const list = settings2.excludedPaths || ["/app", "/app-builder"];
      return list.some((x) => p === x || p.startsWith(x + "/"));
    }
    function excludedElement(el2) {
      if (!el2 || el2.nodeType !== 1) return false;
      if (el2.id === "fb-zh-root") return true;
      return el2.matches(EXCLUDE_SELECTOR);
    }
    function eachText(root, cb) {
      if (!root) return;
      const stack = [root];
      while (stack.length) {
        const n = stack.pop();
        if (!n) continue;
        if (n.nodeType === 3) {
          cb(n);
          continue;
        }
        if (n.nodeType !== 1 && n.nodeType !== 11 && n.nodeType !== 9) continue;
        if (n.nodeType === 1 && excludedElement(n)) continue;
        for (let c = n.lastChild; c; c = c.previousSibling) stack.push(c);
      }
    }
    function enqueue(root) {
      if (!root) return;
      queue.add(root);
      schedule();
    }
    function schedule() {
      if (scheduled || !state.running) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        flush();
      });
    }
    function flush() {
      if (!state.running) return;
      if (settings2.mode === "off" || isExcludedPath()) {
        queue.clear();
        return;
      }
      const roots = [...queue];
      queue = /* @__PURE__ */ new Set();
      for (const root of roots) {
        if (root.isConnected === false) continue;
        eachText(root, (t) => handleText(t));
        collectAttributes(root);
      }
      if (state.missingDirty) persistMissingSoon();
    }
    function handleText(node) {
      const raw = node.nodeValue;
      if (!raw) return;
      const trimmed = raw.trim();
      if (!trimmed) return;
      const st = textState.get(node);
      if (st && raw === st.out) return;
      if (hasCJK(trimmed)) return;
      if (!hasWords(trimmed)) return;
      for (let el2 = node.parentElement, i = 0; el2 && i < 4; el2 = el2.parentElement, i++) {
        if (isCollapsed(el2)) return;
      }
      const splitWord = isSplitWordNode(node);
      if (splitWord) {
        if (tryCollapse(node, { allowKeep: true })) return;
        return;
      }
      const hit = dict2.lookup(trimmed, { fuzzy: settings2.fuzzy !== false });
      if (hit) {
        if (tryCollapse(node, { recordMissing: false, force: true }) === true) return;
        applyText(node, raw, trimmed, hit);
        return;
      }
      const collapsed = tryCollapse(node);
      if (collapsed === true) return;
      if (collapsed === "pending" && bumpPending(node) <= 1) return;
      if (trimmed.length <= 90 && (recheck.get(node) || 0) < 3) {
        recheck.set(node, (recheck.get(node) || 0) + 1);
        recheckTimers.push(setTimeout(() => {
          if (node.isConnected) handleText(node);
        }, 380));
      }
      recordMissing(trimmed);
    }
    function fitPunct(zh, src) {
      const s = (src || "").trim();
      if (/[.!?…]$/.test(s)) return zh;
      return zh.replace(/[。.]+$/, "");
    }
    function applyText(node, raw, trimmed, hit) {
      const lead = raw.slice(0, raw.indexOf(trimmed));
      const trail = raw.slice(raw.indexOf(trimmed) + trimmed.length);
      const zh = fitPunct(hit.zh, trimmed);
      const out = settings2.mode === "bi" ? `${lead}${trimmed}（${zh}）${trail}` : `${lead}${zh}${trail}`;
      textState.set(node, { orig: raw, out });
      node.nodeValue = out;
      state.stats.nodes++;
      if (hit.kind === "fuzzy") state.stats.fuzzy++;
    }
    const SPLIT_TAGS = /* @__PURE__ */ new Set(["SPAN", "EM", "STRONG", "B", "I", "MARK", "SMALL"]);
    function isSplitWordNode(node) {
      const t = node.nodeValue.trim();
      if (!t || /\s/.test(t)) return false;
      const p = node.parentElement;
      if (!p || !SPLIT_TAGS.has(p.tagName) || p.childElementCount > 0) return false;
      const gp = p.parentElement;
      if (!gp) return false;
      let same = 0, withSpace = 0;
      for (const c of gp.children) {
        if (c.tagName !== p.tagName) continue;
        same++;
        if (/\s$/.test(c.textContent || "")) withSpace++;
      }
      if (same < 2) return false;
      const gpText = normalize(gp.textContent || "");
      if (gpText.length < 20) return false;
      return withSpace / same >= 0.5 || /[.!?]$/.test(gpText);
    }
    function isInlineOnly(el2) {
      if (el2.querySelector(INTERACTIVE)) return false;
      if (el2.querySelector("pre, video, canvas, iframe, input, textarea")) return false;
      const desc = [...el2.querySelectorAll("*")].filter((d) => d.tagName !== "SVG" && !d.ownerSVGElement);
      if (desc.length > MAX_SLOTS) return false;
      for (const d of desc) {
        if (d.tagName === "BR" || d.tagName === "IMG") continue;
        const disp = getComputedStyle(d).display;
        if (!INLINE_DISPLAY.has(disp)) return false;
      }
      return true;
    }
    function collectSlots(el2) {
      const slots = [];
      const brs = [];
      let hasAnchor = false;
      const walk = (parent, keep) => {
        for (let c = parent.firstChild; c; c = c.nextSibling) {
          if (c.nodeType === 3) {
            if (c.nodeValue.trim() || c.nodeValue.includes(" ")) {
              const slot = { node: c, orig: origOf(c) };
              if (keep) slot.keep = true;
              slots.push(slot);
            }
          } else if (c.nodeType === 1) {
            if (c.tagName === "BR") {
              brs.push(slots.length);
              continue;
            }
            if (c.tagName === "IMG" || c.tagName === "SVG") continue;
            if (c.tagName === "BUTTON") {
              hasAnchor = true;
              continue;
            }
            if (c.tagName === "SCRIPT" || c.tagName === "STYLE") {
              hasAnchor = true;
              continue;
            }
            const keepChild = keep || c.tagName === "CODE" || c.tagName === "KBD" || c.tagName === "A";
            walk(c, keepChild);
          }
        }
      };
      walk(el2, false);
      return { slots, brs, hasAnchor };
    }
    const slotOrig = /* @__PURE__ */ new WeakMap();
    const seenJoin = /* @__PURE__ */ new WeakMap();
    function origOf(node) {
      const st = textState.get(node);
      if (st) return st.orig;
      const so = slotOrig.get(node);
      if (so !== void 0) return so;
      return node.nodeValue;
    }
    function joinedFromSlots(el2) {
      let out = "";
      const walk = (parent, isRoot) => {
        for (let c = parent.firstChild; c; c = c.nextSibling) {
          if (c.nodeType === 3) {
            const v = origOf(c);
            if (!v) continue;
            const needSpace = out && !/\s$/.test(out) && !/^\s/.test(v) && !isRoot && out.slice(-1) !== "-";
            out += needSpace ? " " + v : v;
          } else if (c.nodeType === 1) {
            if (c.tagName === "BR") {
              out += " ";
              continue;
            }
            walk(c, false);
          }
        }
      };
      walk(el2, true);
      return out;
    }
    const pendingCount = /* @__PURE__ */ new WeakMap();
    function bumpPending(node) {
      const n = (pendingCount.get(node) || 0) + 1;
      pendingCount.set(node, n);
      return n;
    }
    function tryCollapse(textNode, opts = {}) {
      const shouldRecord = opts.recordMissing !== false;
      const force = opts.force === true || (pendingCount.get(textNode) || 0) >= 1;
      let el2 = textNode.parentElement;
      if (!el2) return false;
      if (excludedElement(el2)) return false;
      if (el2.childNodes.length === 1 && el2.children.length === 0) {
        const p = el2.parentElement;
        if (!p) return false;
        let chunks = 0;
        for (const c of p.childNodes) {
          if (c.nodeType === 3 && c.nodeValue.trim()) chunks++;
          else if (c.nodeType === 1) chunks++;
        }
        if (chunks <= 1) return false;
      }
      let target = null;
      let cur = el2;
      for (let i = 0; i < 5 && cur && cur !== document.body; i++, cur = cur.parentElement) {
        if (excludedElement(cur)) break;
        if (cur.children.length === 0 && cur.childNodes.length < 2) continue;
        if (!isInlineOnly(cur)) continue;
        const { slots, brs, hasAnchor } = collectSlots(cur);
        if (hasAnchor) continue;
        if (slots.length < 2) continue;
        if (!slots.some((s) => !s.keep && /[A-Za-z]{2,}/.test(s.node.nodeValue))) continue;
        if (!opts.allowKeep && slots.some((s) => s.keep)) continue;
        const rawJoined = joinedFromSlots(cur);
        const joined = normalize(rawJoined);
        if (joined.length < 3 || joined.length > MAX_JOIN_LEN) continue;
        const now = Date.now();
        const prev = seenJoin.get(cur);
        if (!force && (!prev || prev.joined !== joined)) {
          seenJoin.set(cur, { joined, at: now });
          recheckTimers.push(setTimeout(() => {
            if (textNode.isConnected) handleText(textNode);
          }, 220));
          return "pending";
        }
        if (!force && now - prev.at < 120) {
          recheckTimers.push(setTimeout(() => {
            if (textNode.isConnected) handleText(textNode);
          }, 180));
          return "pending";
        }
        target = { el: cur, slots, brs, joined, rawJoined };
        const hit = dict2.lookup(joined, { fuzzy: settings2.fuzzy !== false });
        if (hit) {
          applyCollapse(target, hit);
          return true;
        }
      }
      if (target && shouldRecord) {
        recordMissing(target.joined);
      }
      return false;
    }
    function splitByBr(zh, brCount) {
      if (brCount < 1) return [zh];
      if (brCount === 1) {
        const mid = zh.length / 2;
        let best = -1;
        let bestDist = 1e9;
        for (let i = 1; i < zh.length - 1; i++) {
          if ("，。；：、".includes(zh[i])) {
            const d = Math.abs(i - mid);
            if (d < bestDist) {
              bestDist = d;
              best = i;
            }
          }
        }
        if (best > 0) return [zh.slice(0, best + 1).trim(), zh.slice(best + 1).trim()];
        for (let i = 0; i < zh.length; i++) {
          if (zh[i] === " " && Math.abs(i - mid) < bestDist) {
            bestDist = Math.abs(i - mid);
            best = i;
          }
        }
        if (best > 0) return [zh.slice(0, best).trim(), zh.slice(best + 1).trim()];
        return [zh, ""];
      }
      return [zh];
    }
    function isCollapsed(el2) {
      const w = wrapState.get(el2);
      if (!w) return false;
      if (w.items.length && !w.items[0][0].isConnected) {
        wrapState.delete(el2);
        wrapStates.delete(el2);
        return false;
      }
      return true;
    }
    function applyCollapse({ el: el2, slots, brs, joined, rawJoined }, hit) {
      const prev = wrapState.get(el2);
      const zh = fitPunct(hit.zh, rawJoined || joined);
      if (prev && prev.out === zh) return;
      let pieces;
      if (settings2.mode === "bi") {
        pieces = [joined.trim() + "（" + zh + "）"];
      } else {
        pieces = splitByBr(zh, brs.length);
      }
      const items = [];
      const writable = slots.map((s, i) => s.keep ? -1 : i).filter((i) => i >= 0);
      const firstSlot = writable.length ? writable[0] : -1;
      const afterBrSlot = brs.length ? writable.find((i) => i >= brs[0]) ?? -1 : -1;
      for (let i = 0; i < slots.length; i++) {
        if (slots[i].keep) continue;
        let val = "";
        if (i === firstSlot) val = pieces[0];
        else if (afterBrSlot >= 0 && i === afterBrSlot) val = pieces[1] ?? "";
        items.push([slots[i].node, slots[i].orig]);
        slots[i].node.nodeValue = val;
      }
      for (const s of slots) if (slotOrig.get(s.node) === void 0) slotOrig.set(s.node, s.orig);
      const out = zh;
      wrapState.set(el2, { items, out });
      wrapStates.add(el2);
      state.stats.collapsed++;
      if (hit.kind === "fuzzy") state.stats.fuzzy++;
    }
    const ATTRS = ["placeholder", "title", "aria-label", "alt"];
    function collectAttributes(root) {
      const scope = root.nodeType === 1 ? root : root.documentElement || root;
      if (!scope.querySelectorAll) return;
      const els = [];
      if (scope.nodeType === 1 && scope.matches("[placeholder],[title],[aria-label],[alt]")) els.push(scope);
      for (const el2 of scope.querySelectorAll("[placeholder],[title],[aria-label],[alt]")) els.push(el2);
      for (const el2 of els) {
        if (el2.id === "fb-zh-root") continue;
        if (el2.matches && el2.matches('[data-fb-zh-skip], .notranslate, [translate="no"]')) continue;
        const anc = el2.closest ? el2.closest(EXCLUDE_SELECTOR) : null;
        if (anc && anc !== el2) continue;
        for (const a of ATTRS) {
          const v = el2.getAttribute(a);
          if (!v) continue;
          const trimmed = v.trim();
          if (!trimmed || hasCJK(trimmed) || !hasWords(trimmed)) continue;
          const hit = dict2.lookup(trimmed, { fuzzy: settings2.fuzzy !== false });
          if (!hit) {
            recordMissing(trimmed);
            continue;
          }
          let map = attrState.get(el2);
          if (!map) attrState.set(el2, map = /* @__PURE__ */ new Map());
          const cur = map.get(a);
          if (cur && cur.out === v) continue;
          const zh = fitPunct(hit.zh, trimmed);
          const out = settings2.mode === "bi" ? `${trimmed}（${zh}）` : zh;
          el2.setAttribute(a, out);
          map.set(a, { orig: v, out });
          state.stats.attrs++;
        }
      }
    }
    function recordMissing(s) {
      if (!looksTranslatable(s)) return;
      if (state.missing.size >= MAX_MISSING) return;
      const k = s.toLowerCase();
      const cur = state.missing.get(k);
      if (cur) {
        cur.n++;
        return;
      }
      state.missing.set(k, { s, n: 1, p: location.pathname });
      state.missingDirty = true;
    }
    function persistMissingSoon() {
      state.missingDirty = false;
      if (state.missingTimer) return;
      state.missingTimer = setTimeout(() => {
        state.missingTimer = 0;
        saveMissing();
      }, 1500);
    }
    function saveMissing() {
      try {
        const arr = [...state.missing.values()].sort((a, b) => b.n - a.n);
        host2.storage.set(storageKey + ".missing", JSON.stringify(arr));
      } catch {
      }
    }
    function loadMissing() {
      try {
        const raw = host2.storage.get(storageKey + ".missing", "");
        const arr = typeof raw === "string" && raw ? JSON.parse(raw) : raw;
        if (Array.isArray(arr)) {
          for (const it of arr) if (it && it.s) state.missing.set(it.s.toLowerCase(), it);
        }
      } catch {
      }
    }
    function restoreAll() {
      state.stats.nodes = 0;
      state.stats.collapsed = 0;
      state.stats.attrs = 0;
      state.stats.fuzzy = 0;
      eachText(document.body, (t) => {
        const st = textState.get(t);
        if (st) {
          t.nodeValue = st.orig;
          textState.delete(t);
        }
      });
      for (const el2 of [...wrapStates]) {
        const w = wrapState.get(el2);
        if (!w) continue;
        for (const [node, orig] of w.items) node.nodeValue = orig;
        wrapState.delete(el2);
      }
      wrapStates.clear();
      for (const el2 of document.querySelectorAll("[placeholder],[title],[aria-label],[alt]")) {
        const map = attrState.get(el2);
        if (!map) continue;
        for (const [a, { orig }] of map) el2.setAttribute(a, orig);
        attrState.delete(el2);
      }
      if (document.title !== state.origTitle) document.title = state.origTitle;
    }
    const wrapStates = /* @__PURE__ */ new Set();
    function applyMode() {
      if (settings2.mode === "off") {
        restoreAll();
        document.documentElement.lang = state.origLang;
        return;
      }
      document.documentElement.lang = "zh-CN";
      const t = document.title;
      if (t && !hasCJK(t)) {
        const hit = dict2.lookup(t, { fuzzy: false });
        if (hit) document.title = hit.zh;
      }
      enqueue(document.body);
    }
    function onMutations(records) {
      if (!state.running || settings2.mode === "off" || isExcludedPath()) return;
      let dirty = false;
      for (const r of records) {
        if (r.type === "childList") {
          for (const n of r.addedNodes) {
            if (n.nodeType === 3) {
              queue.add(n);
              dirty = true;
            } else if (n.nodeType === 1) {
              if (!excludedElement(n) && n.id !== "fb-zh-root") {
                queue.add(n);
                dirty = true;
              }
            }
          }
          if (r.target && r.target.nodeType === 1 && !excludedElement(r.target) && !hasCJK(r.target.textContent || "")) {
            queue.add(r.target);
            dirty = true;
          }
        } else if (r.type === "characterData") {
          if (!hasCJK(r.target.nodeValue || "")) {
            queue.add(r.target);
            dirty = true;
          }
        } else if (r.type === "attributes") {
          if (r.target && r.target.nodeType === 1) {
            queue.add(r.target);
            dirty = true;
          }
        }
      }
      if (dirty) schedule();
    }
    function start() {
      if (state.running) return;
      state.running = true;
      loadMissing();
      state.origLang = document.documentElement.getAttribute("lang") || "en";
      state.origTitle = document.title;
      if (!state.observer) {
        state.observer = new MutationObserver(onMutations);
      }
      state.observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ATTRS
      });
      applyMode();
    }
    function stop() {
      state.running = false;
      if (state.observer) state.observer.disconnect();
      for (const id of recheckTimers) clearTimeout(id);
      recheckTimers.length = 0;
      restoreAll();
      document.documentElement.lang = state.origLang;
    }
    function setMode(mode) {
      settings2.mode = mode;
      if (mode === "off") {
        if (state.observer) state.observer.disconnect();
        restoreAll();
        document.documentElement.lang = state.origLang;
        return;
      }
      if (!state.running) {
        start();
        return;
      }
      restoreAll();
      state.observer.disconnect();
      state.observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ATTRS
      });
      applyMode();
    }
    function rescan() {
      if (settings2.mode === "off") return;
      restoreAll();
      enqueue(document.body);
    }
    function exportMissing() {
      const arr = [...state.missing.values()].sort((a, b) => b.n - a.n);
      return JSON.stringify(arr, null, 1);
    }
    function missingAsObject() {
      const obj = {};
      for (const { s } of [...state.missing.values()].sort((a, b) => b.n - a.n)) obj[s] = "";
      return obj;
    }
    function clearMissing() {
      state.missing.clear();
      host2.storage.set(storageKey + ".missing", "[]");
    }
    return {
      start,
      stop,
      setMode,
      rescan,
      exportMissing,
      missingAsObject,
      clearMissing,
      saveMissing,
      get stats() {
        return { ...state.stats, missing: state.missing.size, dict: dict2.size };
      },
      setDict(next) {
        dict2 = next;
        rescan();
      },
      get dict() {
        return dict2;
      },
      _applyCollapse: applyCollapse,
      _wrapStates: wrapStates,
      _debug: { tryCollapse, isInlineOnly, collectSlots, joinedFromSlots, handleText },
      version,
      host: host2
    };
  }

  // src/core/panel.js
  var STYLE = `
:host { all: initial; }
* { box-sizing: border-box; font-family: "PingFang SC","Microsoft YaHei",system-ui,-apple-system,"Segoe UI",sans-serif; }
.fab { position: fixed; right: 16px; bottom: 16px; z-index: 2147483646; width: 34px; height: 34px; border-radius: 50%;
  border: 1px solid rgba(128,128,128,.35); background: #1f6feb; color: #fff; font-size: 15px; font-weight: 600; cursor: pointer;
  box-shadow: 0 2px 10px rgba(0,0,0,.25); display: flex; align-items: center; justify-content: center; opacity: .85; }
.fab:hover { opacity: 1; }
.panel { position: fixed; right: 16px; bottom: 60px; z-index: 2147483647; width: 330px; max-height: 78vh; overflow: auto;
  background: #fff; color: #1f2328; border: 1px solid rgba(128,128,128,.35); border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0,0,0,.25); padding: 14px 14px 10px; font-size: 13px; line-height: 1.55; }
@media (prefers-color-scheme: dark) {
  .panel { background: #17191d; color: #e6edf3; border-color: rgba(255,255,255,.16); }
  .row { border-color: rgba(255,255,255,.1) !important; }
  input[type=text] { background: #0f1114 !important; color: #e6edf3 !important; border-color: rgba(255,255,255,.2) !important; }
  .btn { background: #21262d !important; color: #e6edf3 !important; }
  .btn.primary { background: #1f6feb !important; color: #fff !important; }
}
h3 { margin: 0 0 2px; font-size: 14px; font-weight: 600; }
.sub { opacity: .6; font-size: 12px; margin-bottom: 10px; }
.row { display: flex; align-items: center; gap: 8px; padding: 7px 0; border-top: 1px solid rgba(128,128,128,.18); flex-wrap: wrap; }
label { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
.seg { display: flex; gap: 4px; flex-wrap: wrap; }
.seg label { border: 1px solid rgba(128,128,128,.3); border-radius: 6px; padding: 3px 9px; font-size: 12px; }
.seg input { display: none; }
.seg label:has(input:checked) { background: #1f6feb; color: #fff; border-color: #1f6feb; }
.btn { border: 1px solid rgba(128,128,128,.3); background: #f6f8fa; color: #1f2328; border-radius: 6px; padding: 4px 9px; font-size: 12px; cursor: pointer; }
.btn:hover { opacity: .85; }
.btn.primary { background: #1f6feb; color: #fff; border-color: #1f6feb; }
input[type=text] { width: 100%; padding: 4px 6px; border: 1px solid rgba(128,128,128,.35); border-radius: 6px; font-size: 12px; background: #fff; color: #1f2328; }
.stats { font-size: 12px; opacity: .8; }
.hint { font-size: 11px; opacity: .6; margin-top: 4px; }
code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; opacity: .85; }
.toast { position: fixed; right: 16px; bottom: 100px; z-index: 2147483647; background: #1f6feb; color: #fff; padding: 6px 12px;
  border-radius: 8px; font-size: 12px; box-shadow: 0 4px 16px rgba(0,0,0,.3); opacity: 0; transition: opacity .15s; pointer-events: none; }
`;
  function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "style") node.style.cssText = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    for (const c of [].concat(children)) {
      if (c == null || c === false) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }
  function createPanel({ host: host2, engine: engine2, settings: settings2, version, save, createMergedDict }) {
    let open = false;
    let rootEl, shadow, panelEl, statsEl, subEl, toastEl, urlInput;
    let toastTimer = 0;
    function build() {
      if (rootEl) return;
      rootEl = document.createElement("div");
      rootEl.id = "fb-zh-root";
      rootEl.setAttribute("data-fb-zh-skip", "");
      shadow = rootEl.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      style.textContent = STYLE;
      shadow.appendChild(style);
      const fab = el("button", { class: "fab", title: "Freebuff 中文设置", text: "中" });
      fab.addEventListener("click", () => toggle());
      subEl = el("div", { class: "sub" });
      statsEl = el("div", { class: "stats" });
      toastEl = el("div", { class: "toast" });
      const modeInputs = [];
      const seg = el("div", { class: "seg" });
      for (const [val, labelText] of [["zh", "仅中文"], ["bi", "中英对照"], ["off", "原文（关闭）"]]) {
        const input = el("input", { type: "radio", name: "mode", value: val });
        if (settings2.mode === val) input.checked = true;
        input.addEventListener("change", () => {
          if (!input.checked) return;
          settings2.mode = val;
          engine2.setMode(val);
          persist();
          refresh();
        });
        modeInputs.push(input);
        seg.appendChild(el("label", {}, [input, document.createTextNode(labelText)]));
      }
      const fuzzyInput = el("input", { type: "checkbox", class: "fuzzy" });
      fuzzyInput.checked = settings2.fuzzy !== false;
      fuzzyInput.addEventListener("change", () => {
        settings2.fuzzy = fuzzyInput.checked;
        engine2.setMode(settings2.mode);
        persist();
        refresh();
      });
      const btn = (text, onClick, primary = false) => el("button", { class: primary ? "btn primary" : "btn", text, onclick: onClick });
      const actions = el("div", { class: "row" }, [
        btn("重新扫描", () => {
          engine2.rescan();
          refresh();
        }, true),
        btn("导出漏译 JSON", () => {
          host2.download("freebuff-zh-missing.json", engine2.exportMissing());
          toast("已导出漏译 JSON");
        }),
        btn("复制漏译", async () => {
          const ok = await host2.copy(JSON.stringify(engine2.missingAsObject(), null, 1));
          toast(ok ? "已复制漏译列表到剪贴板" : "复制失败，请用导出");
        }),
        btn("清空漏译", () => {
          engine2.clearMissing();
          refresh();
          toast("已清空漏译");
        })
      ]);
      urlInput = el("input", { type: "text", class: "dicturl", placeholder: "可选：词典 JSON 的 CDN 地址（jsDelivr / 自己的 Worker）" });
      urlInput.value = settings2.dictUrl || "";
      const fetchBtn = btn("拉取词典", async () => {
        const url = urlInput.value.trim();
        if (!url) {
          toast("请先填写词典地址");
          return;
        }
        settings2.dictUrl = url;
        persist();
        toast("正在拉取…");
        const res = await host2.httpGet(url);
        if (!res || !res.ok) {
          toast("拉取失败：" + (res && res.error || "网络错误"));
          return;
        }
        try {
          const data = JSON.parse(res.text);
          const entries = data.entries || data;
          engine2.setDict(createMergedDict(entries));
          host2.storage.set("fbzh.remoteDict", JSON.stringify({ url, at: Date.now(), entries }));
          toast(`已载入远程词典：${Object.keys(entries).length} 条`);
          refresh();
        } catch {
          toast("词典 JSON 解析失败");
        }
      });
      const clearCacheBtn = btn("清缓存", () => {
        host2.storage.set("fbzh.remoteDict", "");
        settings2.dictUrl = "";
        urlInput.value = "";
        persist();
        toast("已清空远程词典缓存，刷新页面后生效");
      });
      const dictRow = el("div", { class: "row" }, [
        el("div", { style: "flex:1" }, [
          el("div", { style: "font-size:12px;margin-bottom:4px", text: "词典热更新（改词条不用重装脚本）" }),
          urlInput,
          el("div", { class: "hint", text: "留空 = 只用脚本内置词典。填地址后点「拉取词典」。" }),
          el("div", { style: "margin-top:6px;display:flex;gap:6px" }, [fetchBtn, clearCacheBtn])
        ])
      ]);
      const footer = el("div", { class: "hint" }, [
        "匹配顺序：归一化整句 → 变量句正则 → 长句模糊。没翻译的句子会进「漏译」列表，导出后补进词典即可。",
        el("br"),
        "只在 ",
        el("code", { text: "freebuff.com" }),
        " 生效；",
        el("code", { text: "/app" }),
        " 工作区不翻译。"
      ]);
      panelEl = el("div", { class: "panel" }, [
        el("h3", { text: "Freebuff 中文 · 设置" }),
        subEl,
        el("div", { class: "row" }, [el("span", { text: "模式" }), seg]),
        el("div", { class: "row" }, [el("label", {}, [fuzzyInput, document.createTextNode("长句模糊匹配（近似句也套用已有译文）")])]),
        el("div", { class: "row" }, [statsEl]),
        actions,
        dictRow,
        footer
      ]);
      panelEl.style.display = "none";
      shadow.appendChild(fab);
      shadow.appendChild(panelEl);
      shadow.appendChild(toastEl);
      (document.body || document.documentElement).appendChild(rootEl);
      refresh();
    }
    function persist() {
      try {
        save();
      } catch {
      }
    }
    function refresh() {
      if (!statsEl) return;
      const s = engine2.stats;
      statsEl.textContent = `已译文本 ${s.nodes} · 整句折叠 ${s.collapsed} · 属性 ${s.attrs} · 模糊命中 ${s.fuzzy} · 漏译 ${s.missing}`;
      subEl.textContent = `v${version} · 词典 ${engine2.dict.size} 条 · 正则 ${engine2.dict.ruleCount} 条`;
    }
    function toggle(force) {
      build();
      open = force === void 0 ? !open : !!force;
      panelEl.style.display = open ? "block" : "none";
      if (open) refresh();
    }
    function toast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.style.opacity = "1";
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.style.opacity = "0";
      }, 2e3);
    }
    setInterval(() => {
      if (open) refresh();
    }, 1500);
    return { toggle, toast, refresh, build, persist };
  }

  // src/host/gm.js
  function createGMHost({ storageKey = "fbzh" } = {}) {
    const g = globalThis;
    const hasGMValue = typeof g.GM_getValue === "function" && typeof g.GM_setValue === "function";
    const storage = {
      get(key, def) {
        try {
          if (hasGMValue) {
            const v = g.GM_getValue(key, void 0);
            return v === void 0 ? def : v;
          }
          const raw = localStorage.getItem(storageKey + ":" + key);
          return raw == null ? def : JSON.parse(raw);
        } catch {
          return def;
        }
      },
      set(key, value) {
        try {
          if (hasGMValue) g.GM_setValue(key, value);
          else localStorage.setItem(storageKey + ":" + key, JSON.stringify(value));
        } catch {
        }
      }
    };
    function addStyle(css) {
      if (typeof g.GM_addStyle === "function") return g.GM_addStyle(css);
      const s = document.createElement("style");
      s.textContent = css;
      (document.head || document.documentElement).appendChild(s);
      return s;
    }
    function registerMenu(label, fn) {
      if (typeof g.GM_registerMenuCommand === "function") g.GM_registerMenuCommand(label, fn);
    }
    function httpGet(url) {
      if (!url) return Promise.resolve({ ok: false, error: "未填写地址" });
      if (typeof g.GM_xmlhttpRequest === "function") {
        return new Promise((resolve) => {
          try {
            g.GM_xmlhttpRequest({
              method: "GET",
              url,
              timeout: 15e3,
              onload: (r) => resolve({ ok: r.status >= 200 && r.status < 300, status: r.status, text: r.responseText }),
              onerror: () => resolve({ ok: false, error: "网络错误" }),
              ontimeout: () => resolve({ ok: false, error: "超时" })
            });
          } catch (e) {
            resolve({ ok: false, error: String(e) });
          }
        });
      }
      return fetch(url).then(async (r) => ({ ok: r.ok, status: r.status, text: await r.text() })).catch((e) => ({ ok: false, error: String(e) }));
    }
    async function copy(text) {
      try {
        if (typeof g.GM_setClipboard === "function") {
          g.GM_setClipboard(text);
          return true;
        }
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return false;
      }
    }
    function download(filename, text) {
      try {
        const blob = new Blob([text], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          a.remove();
          URL.revokeObjectURL(url);
        }, 3e3);
      } catch {
      }
    }
    return { name: "userscript", storage, addStyle, registerMenu, httpGet, copy, download };
  }

  // src/entry/userscript.js
  var VERSION = true ? "1.0.0" : "dev";
  var STORAGE_KEY = "fbzh";
  var host = createGMHost({ storageKey: STORAGE_KEY });
  var DEFAULT_SETTINGS = {
    mode: "zh",
    // zh | bi | off
    fuzzy: true,
    dictUrl: "",
    excludedPaths: ["/app"]
  };
  function loadSettings() {
    try {
      const raw = host.storage.get(STORAGE_KEY + ".settings", "");
      if (raw) return { ...DEFAULT_SETTINGS, ...typeof raw === "string" ? JSON.parse(raw) : raw };
    } catch {
    }
    return { ...DEFAULT_SETTINGS };
  }
  function saveSettings(settings2) {
    try {
      host.storage.set(STORAGE_KEY + ".settings", JSON.stringify(settings2));
    } catch {
    }
  }
  function buildEntries(remote) {
    const base = { ...docs_default, ...zh_default };
    return remote ? { ...base, ...remote } : base;
  }
  function cachedRemote() {
    try {
      const raw = host.storage.get(STORAGE_KEY + ".remoteDict", "");
      const data = typeof raw === "string" && raw ? JSON.parse(raw) : raw;
      if (!data || !data.entries) return null;
      if (settings.dictUrl && data.url && data.url !== settings.dictUrl) return null;
      return data.entries;
    } catch {
      return null;
    }
  }
  var settings = loadSettings();
  var dict = createDict({ entries: buildEntries(cachedRemote()), rules: rules_default });
  var engine = createEngine({ host, dict, settings, version: VERSION, storageKey: STORAGE_KEY });
  var panel = createPanel({
    host,
    engine,
    settings,
    version: VERSION,
    save: () => saveSettings(settings),
    createMergedDict: (remoteEntries) => createDict({ entries: buildEntries(remoteEntries), rules: rules_default })
  });
  host.registerMenu("Freebuff 中文：设置 / 漏译", () => panel.toggle(true));
  try {
    window.__fbzh = { engine, panel, dict, settings, host, version: VERSION };
  } catch {
  }
  function boot() {
    if (!document.body) return;
    panel.build();
    engine.start();
    let lastPath = location.pathname;
    const pathWatch = setInterval(() => {
      if (location.pathname !== lastPath) {
        lastPath = location.pathname;
        if (settings.mode !== "off") engine.rescan();
      }
    }, 700);
    window.addEventListener("pagehide", () => {
      clearInterval(pathWatch);
      engine.saveMissing();
    });
    if (settings.dictUrl) {
      host.httpGet(settings.dictUrl).then((res) => {
        if (!res || !res.ok) return;
        try {
          const data = JSON.parse(res.text);
          const entries = data.entries || data;
          engine.setDict(createDict({ entries: buildEntries(entries), rules: rules_default }));
          host.storage.set(STORAGE_KEY + ".remoteDict", JSON.stringify({ url: settings.dictUrl, at: Date.now(), entries }));
        } catch {
        }
      });
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
