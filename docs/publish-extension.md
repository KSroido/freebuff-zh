# 发布扩展（GitHub Actions）

对应 workflow：`.github/workflows/release-extension.yml`

- **当前启用：Firefox AMO**（免费）。油猴脚本仍走 GitHub + jsDelivr 自动更新（与商店互不影响）。
- **Edge Add-ons / Chrome Web Store 暂未启用**：zip 照常打包并上传到 Actions artifact 与 GitHub Release，提交步骤在 workflow 里注释保留，步骤见文末附录。

## 需要的 Secrets（全部来自仓库 Settings → Secrets and variables → Actions）

| Secret | 值 | 状态 |
|---|---|---|
| `FIREFOX_EXTENSION_ID` | `freebuff-zh@ksroido.github.io` | ✅ 已设置 |
| `FIREFOX_JWT_ISSUER` | https://addons.mozilla.org/zh-CN/developers/addon/api/key/ 生成 | ✅ 已设置 |
| `FIREFOX_JWT_SECRET` | 同上页面（只显示一次） | ✅ 已设置 |

生成步骤：登录 → 「Generate new key」→ 去邮箱点确认链接 → 页面显示 **JWT issuer** / **JWT secret**。
（验证：`npx wxt submit --dry-run --firefox-zip .output/*-firefox.zip --firefox-sources-zip .output/*-sources.zip` 应输出 `✓ Firefox Addon Store`）

## 首次上架（已手动做过）

1. https://addons.mozilla.org/developers/ → Submit a New Add-on → 上传 `-firefox.zip`
2. 源码选「Yes, source code is required」并上传 `-sources.zip`（内含 `SOURCE_CODE_REVIEW.md` 与构建命令）
3. listing 用 `docs/screenshots/` 里的 1280×800 截图；「数据收集」选 none（manifest 里已声明 `data_collection_permissions.required = ["none"]`）
4. **AMO 首次提交必须人工审核**；通过后后续版本才能走 API 提交（`wxt submit` 默认「提交审核」，AMO 通常几分钟到几天自动过审）

## 发版

```bash
git tag ext-v1.0.1 && git push --tags
```

→ 打包（油猴 dist + firefox/chrome/sources zip）→ 提交 Firefox AMO → 创建 GitHub Release（附 zip 与 `freebuff-zh.user.js`）。

只想校验不提交：Actions → **Release extension (Firefox)** → Run workflow，保持 `dry_run` 勾选。

> 注意：提交前记得先 bump 版本号——`npm version patch --no-git-tag-version` 会同时更新 `package.json`、`package-lock.json`，然后 `npm run build && npm run zip:firefox` 再提交 tag；或者直接在 tag 前改 `package.json` 的 version 并跑一次 `npm run build`（workflow 里会自动重跑 build/zip）。

## 产物

- `.output/freebuff-zh-<version>-firefox.zip`（MV2，AMO）
- `.output/freebuff-zh-<version>-sources.zip`（AMO 源码包）
- `.output/freebuff-zh-<version>-chrome.zip`（MV3；Edge/Chrome 备用）
- `dist/freebuff-zh.user.js`（油猴）

---

## 附录 A：Edge Add-ons（停用，保留备查）

启用：配 3 个 secret，并在 workflow 的 `wxt submit` 命令加 `--edge-zip .output/*-chrome.zip` + 对应 env。

| Secret | 去哪里拿 |
|---|---|
| `EDGE_PRODUCT_ID` | https://partner.microsoft.com/dashboard/microsoftedge/overview → Create new extension 上传 `-chrome.zip` 后，扩展详情页/URL 里的 **Product ID**（GUID） |
| `EDGE_CLIENT_ID` | https://partner.microsoft.com/dashboard/microsoftedge/publishapi → 启用新版 API → Client ID |
| `EDGE_API_KEY` | 同页面生成的 API key（只显示一次） |

首次上架需在 Partner Center 手动建 listing；认证最长约 7 个工作日。

## 附录 B：Chrome Web Store（停用，保留备查）

启用：配 4 个 `CHROME_*` secret，取消 workflow 里注释的两段并给 `wxt submit` 加回 `--chrome-zip`。

| Secret | 去哪里拿 |
|---|---|
| `CHROME_EXTENSION_ID` | https://chrome.google.com/webstore/devconsole （一次性 $5，Google 账号 2FA）上传 `-chrome.zip` 建条目后，详情页 URL 里的 32 位 ID |
| `CHROME_CLIENT_ID` / `CHROME_CLIENT_SECRET` | Google Cloud Console → 启用 Chrome Web Store API → OAuth 同意屏幕（外部）→ 创建 OAuth 客户端 ID（桌面应用） |
| `CHROME_REFRESH_TOKEN` | `npx wxt submit init` 选 Chrome 走一遍授权读 `.env.submit`；或 OAuth Playground（scope `https://www.googleapis.com/auth/chromewebstore`） |

注意：OAuth 同意屏幕停在「测试」状态时 refresh token 7 天过期；审核通过后需在后台设自动发布或手点 Publish。
