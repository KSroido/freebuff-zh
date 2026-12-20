# 源代码说明（Firefox AMO 审核用）

这是「Freebuff 中文化插件」的源代码包。扩展复用仓库里的共享核心与词典，构建完全可复现。

## 如何构建

```bash
npm ci                    # 安装依赖（esbuild + wxt）
npx wxt build -b firefox  # 构建 Firefox 扩展 → .output/firefox-mv2/
npm run zip:firefox       # 同上的 zip + sources.zip
```

- 构建工具：WXT 0.21.5（基于 Vite），Node 22
- 入口：`entrypoints/content.ts`（content script）、`entrypoints/popup/*`（弹窗），清单配置在 `wxt.config.ts`
- 共享核心：`src/core/*.js`（词典匹配、DOM 渲染、设置面板），词典：`src/dict/*.json`
- 没有压缩/混淆代码，也没有加载任何远程代码或远程可执行脚本

## 运行时行为

- 只在 `https://freebuff.com/*` 与 `https://www.freebuff.com/*` 注入 content script，`run-at: document_start`
- 只申请 `storage` 权限（保存用户设置与漏译列表）
- `browser_specific_settings.gecko.data_collection_permissions.required = ["none"]`：扩展不收集、不传输任何用户数据
- 不发起任何网络请求，除非用户在设置面板里自己填了「词典热更新地址」（默认留空）
- `/app` 工作区、`code/pre/textarea/contenteditable` 不翻译
