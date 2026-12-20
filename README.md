# Freebuff 中文化插件（油猴脚本）

给 [freebuff.com](https://freebuff.com) 加一层中文界面。做法参考 [github-chinese](https://github.com/maboloshi/github-chinese)：**人工词典 + 整句归一化匹配 + MutationObserver**，不是机器翻译，不联网、不外发页面文本。

- 安装文件：`dist/freebuff-zh.user.js`（可读版，171 KB） / `dist/freebuff-zh.min.user.js`（压缩版，148 KB，功能相同）
- 核心代码在 `src/core/`，**不含任何 `GM_*` / `chrome.*`**，可原样复用到 WXT 扩展（见下文）

## 安装（手动验证）

方式 A（推荐）：Tampermonkey / Violentmonkey 面板 → 新建脚本 → 清空模板 → 粘贴 `dist/freebuff-zh.user.js` 全文 → Ctrl+S 保存 → 打开 https://freebuff.com

方式 B：把 `dist/freebuff-zh.user.js` 拖进浏览器窗口，油猴会弹出安装页。

安装后右下角会出现蓝色「中」字按钮，点开就是设置面板；油猴菜单里也有「Freebuff 中文：设置 / 漏译」。

## 它做了什么

| 能力 | 说明 |
|---|---|
| 词典整句替换 | 按归一化后的英文整句查表（`src/dict/zh.json` 1,309 条 + `src/dict/docs.json` 503 条，共 1,812 条），只改文本节点的值，不动 React 的节点结构 |
| 归一化容错 | 弯直引号、省略号、连字符、NBSP、多余空格、大小写、句末标点差异都会归一；站点改标点不改语义 → 依然命中 |
| 变量句正则 | 84 条规则：`Worked for 24s` → `耗时 24 秒`、`Dec 18, 2026 · 8 min read` → `2026 年 12 月 18 日 · 8 分钟阅读`、`Trusted by 1,173,235 developers` 等 |
| 长句模糊兜底 | 归一化后 token 重合度 ≥ 0.72 且长度 ≥ 24 字符的近似句套用已有译文（面板可关）；短句不走模糊（避免 `Save`/`Saved` 误配） |
| 行内拆分句折叠 | `One <span>free</span> AI<br>for <span>everything</span>`、拆词动画段落（`<span class="hd-word">` × N）、带 `<code>` 的句子，整句查表后按原节点折叠，保留 `<code>` 标签和图标 |
| 属性翻译 | `placeholder`、`title`、`aria-label`、`alt`，以及 `document.title` |
| 三种模式 | 仅中文（默认）/ 中英对照（`English（中文）`）/ 原文（完全还原，退出时不留痕迹） |
| 漏译收集 | 没命中的英文（过滤掉代码、碎片、全小写单词）自动进「漏译」列表，面板里一键复制/导出 JSON，补进词典即可 |
| 词典热更新 | 面板里填词典 JSON 的 CDN 地址（如 jsDelivr），点「拉取词典」即热替换，改词条不用重装脚本；留空则只用内置词典 |
| 范围控制 | 只在 `freebuff.com` 生效；`/app` 工作区（用户自己的代码/对话）整段跳过；`code/pre/textarea/contenteditable` 不翻 |
| 抗 React 重渲染 | MutationObserver 监听 `childList/characterData/attributes`，RSC 流式渲染和客户端重渲染覆盖后自动补译；流式拆句 380ms 后重试 |

实测（注入最终构建后统计）：`/` 100 节点 + 20 处折叠 + 34 属性；`/code` 126 + 34 + 33；`/trust` 99 + 3 + 10（残留仅 Cowork/Buffy/GitHub/Discord）；`/live` 179 + 2 + 10（165 个国家名全部中文）；`/docs/themes` 66 + 2 + 24（残留仅 Buffy/GitHub）；`/store` 64 + 16 + 10（残留仅 Cowork/Buffy）；`/docs/*` 33 页壳层残留 135 条，全部是专名、文件路径、命令与时点。

## 刻意不翻的部分（与 github-chinese 一致的边界）

- **法律正文**（`/terms-of-service`、`/privacy-policy`）与 **blog 文章正文**：属于内容而非界面，只翻了标题/导航（法律页的 `h1`、小标题、日期已翻）
- **专名**：产品名（Freebuff、Buffy、Codebuff、Cowork）、模型名（DeepSeek V4.1 Flash、Solar Pro 4、Claude Code、Codex…）、集成服务名（GitHub、Stripe、Vercel…）、人名/地名/餐厅名/游戏名/模板名/周边商品名
- **代码与标识符**：命令、文件名、邮箱、URL、`$` 金额、时间
- **用户内容**：`/app` 工作区整段排除

## 目录结构

```
src/core/          与宿主无关的纯逻辑（WXT 可直接 import）
  normalize.js     归一化、代码味/可译性判定、分词
  dict.js          精确 → 正则 → 模糊 三层查表
  engine.js        DOM 翻译引擎（文本节点 / 整句折叠 / 属性 / observer / 漏译收集）
  panel.js         Shadow DOM 设置面板
src/host/gm.js     油猴适配器（GM_getValue/GM_setValue/GM_xmlhttpRequest…）
src/host/wxt.js    扩展适配器（chrome.storage.local 等，同一套接口）
src/entry/         userscript.js 入口 + header.txt 元数据头
src/dict/          zh.json（界面/营销）、docs.json（文档目录与标题）、rules.json（变量句规则）
work/              翻译分片 tr-*.json、候选清单 cand-*.json、翻译规范 glossary.md
scripts/           merge.mjs（合并分片）→ check.mjs（体检）→ build.mjs（esbuild 打包）
dist/              freebuff-zh.user.js / freebuff-zh.min.user.js
```

## 改词典 / 加词条

1. 在页面上翻到没翻的英文 → 面板「复制漏译」或「导出漏译 JSON」，得到 `{ "English": "" }` 清单
2. 把译文填进去，追加到 `work/tr-fix.json`（或新建 `work/tr-xxx.json`，键名 `tr-` 开头即会被合并）
3. 重新构建：

```bash
npm install        # 只需一次（esbuild）
npm run build      # merge → check → build
```

`merge.mjs` 会对归一化后撞键的条目报冲突并保留优先级高的（`tr-a1` > `tr-split` > `tr-fix` > 其余 > `tr-docs`）；`check.mjs` 会校验 JSON、空值、不含中文的译文、归一化重复以及候选覆盖率。

## 发布 / 安装

- 仓库：https://github.com/KSroido/freebuff-zh
- 直接安装（jsDelivr CDN）：https://cdn.jsdelivr.net/gh/KSroido/freebuff-zh@main/dist/freebuff-zh.user.js
- `@downloadURL` / `@updateURL` 已指向上面的 jsDelivr 地址（国内可访问，不用 `raw.githubusercontent.com`）；油猴会自动跟 `main` 分支的 `dist/freebuff-zh.user.js` 检查更新，所以**发新版只需 `npm version patch && npm run build && git push`**。
- Greasy Fork 发布时用**非压缩版** `dist/freebuff-zh.user.js`（Greasy Fork 规则禁止 obfuscated/minified 代码），发布后 Greasy Fork 会改写 `@downloadURL`/`@updateURL` 指向自己。
- 词典热更新：面板里填 `https://cdn.jsdelivr.net/gh/KSroido/freebuff-zh@main/src/dict/zh.json` 即可，改词条 push 后用户下次打开页面自动拉新词典。

## 浏览器扩展（Chrome / Firefox）

同一份核心代码也打成扩展（WXT，清单权限只有 `storage` + `freebuff.com` 站点）：

```bash
npm ci
npm run zip            # → .output/freebuff-zh-<ver>-chrome.zip（MV3）
npm run zip:firefox    # → .output/freebuff-zh-<ver>-firefox.zip（MV2）+ -sources.zip（AMO 源码包）
npx wxt                 # 开发模式（启动浏览器加载扩展，热重载）
```

- 入口：`entrypoints/content.ts`、`entrypoints/popup/*`；清单配置 `wxt.config.ts`；图标在 `public/icon/`
- 商店自动发布：`.github/workflows/release-extension.yml`（手动触发或打 `ext-v*` tag）→ **Firefox AMO + Microsoft Edge**；Chrome 暂未启用（$5 注册费），打包保留、提交步骤注释在 workflow 里。所需 Secret 及首次上架步骤见 [`docs/publish-extension.md`](docs/publish-extension.md)
- 店铺截图已放在 `docs/screenshots/`（1280×800）
- Firefox 审核需要的源码说明：`SOURCE_CODE_REVIEW.md`

## 复用核心做 WXT 扩展

```ts
// entrypoints/freebuff-zh.content.ts
import { createDict } from '@/core/dict';
import { createEngine } from '@/core/engine';
import { createPanel } from '@/core/panel';
import { createWxtHost } from '@/host/wxt';
import ui from '@/dict/zh.json';
import docs from '@/dict/docs.json';
import rules from '@/dict/rules.json';

export default defineContentScript({
  matches: ['https://freebuff.com/*'],
  runAt: 'document_start',
  async main() {
    const host = await createWxtHost({ storageKey: 'fbzh' });
    const settings = { mode: 'zh', fuzzy: true, dictUrl: '', excludedPaths: ['/app'] };
    const engine = createEngine({ host, dict: createDict({ entries: { ...docs, ...ui }, rules }), settings, version: '1.0.0' });
    const panel = createPanel({ host, engine, settings, version: '1.0.0', save: () => {}, createMergedDict: (e) => createDict({ entries: { ...docs, ...ui, ...e }, rules }) });
    panel.build();
    engine.start();
  },
});
```

扩展里没有 `GM_registerMenuCommand`，改成 popup/action 调 `panel.toggle(true)`；其余代码不用动。宿主适配器接口只有 6 个方法：`storage.get/set`、`addStyle`、`registerMenu`、`httpGet`、`copy`、`download`。

## 已知限制

- `/terms-of-service`、`/privacy-policy` 正文和 blog 文章正文保持英文（有意为之）
- 少数被样式拆成单词且带链接的句子（内部含 `<a>`）不会被折叠，会保持英文原样 —— 这类句子在「漏译」里也看不到
- 面板「已译文本」统计按当前页累计，切换模式会重置
- 没有内置机翻兜底（有意不做：页面文本不外发）
