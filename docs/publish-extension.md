# 发布扩展到应用商店（GitHub Actions）

对应 workflow：`.github/workflows/release-extension.yml`

- **当前启用**：Firefox AMO（免费）+ Microsoft Edge Add-ons（免费，复用 Chrome 的 zip）
- **Chrome Web Store 暂未启用**（一次性 $5 开发者注册费）：zip 照常打包，提交步骤在 workflow 里注释保留，步骤见文末附录
- 触发 1（手动）：Actions → **Release extension (Firefox + Edge)** → Run workflow，`dry_run` 默认勾选（只打包 + `wxt submit --dry-run` 校验凭证，不真正提交）
- 触发 2（发版）：`git tag ext-v1.0.1 && git push --tags` → 打包、提交两个商店、创建 GitHub Release（附 firefox/sources/chrome zip 与油猴脚本）
- 产物：`.output/freebuff-zh-<version>-chrome.zip`（Edge 用）、`-firefox.zip`、`-sources.zip`（AMO 源码包）

## 需要加到仓库的 Secrets

路径：GitHub 仓库 → Settings → Secrets and variables → Actions → New repository secret
（或本地 `gh secret set 名称` 后粘贴值；值别写进任何文件。）

### Firefox AMO（3 个，其中 1 个已固定）

| Secret | 作用 | 去哪里拿 |
|---|---|---|
| `FIREFOX_EXTENSION_ID` | Firefox 插件 ID | 固定值：`freebuff-zh@ksroido.github.io`（仓库 manifest 里已写死；首次手动上传后 AMO 显示的 Add-on ID 也是它） |
| `FIREFOX_JWT_ISSUER` | AMO API 密钥的 issuer | https://addons.mozilla.org/developers/addon/api/key/ →「Generate new key」后显示 |
| `FIREFOX_JWT_SECRET` | AMO API 密钥的 secret | 同上页面（生成时只显示一次） |

### Microsoft Edge Add-ons（3 个）

| Secret | 作用 | 去哪里拿 |
|---|---|---|
| `EDGE_PRODUCT_ID` | Edge 商店的 Product ID（GUID） | Partner Center → Microsoft Edge 应用列表 → 点进你的扩展，详情页/URL 里的 **Product ID**（首次手动上传 zip 创建后才有） |
| `EDGE_CLIENT_ID` | Edge Publish API 的 Client ID（GUID） | https://partner.microsoft.com/dashboard/microsoftedge/publishapi → 启用新版 API 体验 → 生成，拿到 **Client ID** |
| `EDGE_API_KEY` | Edge Publish API 的 API key | 同一页面自动生成的那串（只显示一次，马上保存） |

> Chrome 的 4 个 `CHROME_*` secret 当前不用配；启用 Chrome 时见文末附录。

## 首次上架只能手动做一次（API 不能创建 listing）

### Firefox AMO

1. 登录 https://addons.mozilla.org/developers/ → 「Submit a New Add-on」
2. 上传 `.output/freebuff-zh-<ver>-firefox.zip`（本地 `npm run zip:firefox` 生成，或从 Actions 运行的 Artifacts 下载）
3. 审核会要求「源代码」：上传 `.output/freebuff-zh-<ver>-sources.zip`（里面带 `SOURCE_CODE_REVIEW.md` 和构建命令）；选「Yes, source code is required」（用打包工具构建的都该勾）
4. 填 listing：摘要、描述、至少 1 张 1280×800 截图（`docs/screenshots/` 里有三张可直接用）；权限说明：只申请 `storage` + `freebuff.com` 站点权限
5. AMO 首次提交走人工审核。通过后在 https://addons.mozilla.org/developers/addon/api/key/ 生成 JWT issuer/secret 填进 secrets
6. 「自动批准」保持默认（不额外勾选人工审核新版本），之后 API 提交通常几分钟内自动过审

### Microsoft Edge Add-ons

1. 用 Microsoft 账号登录 https://partner.microsoft.com/dashboard/microsoftedge/overview （注册 Partner Center 免费）
2. 「Create new extension」上传 `.output/freebuff-zh-<ver>-chrome.zip`（和 Chrome 用的是同一个包；Edge 也收 MV3）
3. 填 listing：名称、描述、至少 1 张 1280×800 截图、类别、语言；隐私「不收集用户数据」；权限理由同上
4. 提交后进入认证（官方说最多约 7 个工作日）；通过后在扩展详情里复制 **Product ID**
5. 打开 https://partner.microsoft.com/dashboard/microsoftedge/publishapi ，点「启用新版 API 体验」，生成 **Client ID + API key**（API key 只显示一次）
6. 三个值填进 `EDGE_PRODUCT_ID` / `EDGE_CLIENT_ID` / `EDGE_API_KEY`

## 用 `gh` 写 secrets（可选）

```bash
gh secret set FIREFOX_EXTENSION_ID --body "freebuff-zh@ksroido.github.io"
gh secret set FIREFOX_JWT_ISSUER
gh secret set FIREFOX_JWT_SECRET
gh secret set EDGE_PRODUCT_ID
gh secret set EDGE_CLIENT_ID
gh secret set EDGE_API_KEY
gh secret list   # 确认都在
```

## 运行 / 发版

- 先手动跑一次 dry_run：Actions → **Release extension (Firefox + Edge)** → Run workflow（`dry_run` 保持勾选）→ 看日志里 `wxt submit --dry-run` 是否通过
- 校验通过后，两种方式正式提交：取消勾选再跑一次；或 `git tag ext-v1.0.1 && git push --tags`
- 注意 `wxt submit` 默认是「提交审核」，不是立即发布；AMO/Edge 审核通过后商店自动上架（Edge 若在 Partner Center 设了「审核通过后自动发布」则无需再点）

## 本地验证 zip / 提交（与 CI 同命令）

```bash
npm ci
npm run build && npm run zip && npm run zip:firefox
npx wxt submit --dry-run \
  --firefox-zip .output/*-firefox.zip --firefox-sources-zip .output/*-sources.zip \
  --edge-zip .output/*-chrome.zip
```

本地跑 `wxt submit` 时凭证来自环境变量或 `.env.submit`（`npx wxt submit init` 生成，勿提交）。

---

## 附录：Chrome Web Store（当前停用，保留备查）

启用步骤：配好 4 个 secret，把 `.github/workflows/release-extension.yml` 里注释掉的「Chrome Web Store dry run / Submit」两段取消注释，并给现有 `wxt submit` 命令加回 `--chrome-zip .output/*-chrome.zip`。

| Secret | 去哪里拿 |
|---|---|
| `CHROME_EXTENSION_ID` | 在 https://chrome.google.com/webstore/devconsole （$5 一次性注册费，Google 账号开 2FA）新建条目上传 `-chrome.zip` 后，详情页 URL 里的 32 位小写 ID |
| `CHROME_CLIENT_ID` / `CHROME_CLIENT_SECRET` | Google Cloud Console 新建项目 → 启用 **Chrome Web Store API**（https://console.cloud.google.com/apis/library/chromewebstore.googleapis.com）→ OAuth 同意屏幕（外部，测试用户加自己）→ 凭据 → 创建 OAuth 客户端 ID → 类型选「桌面应用」 |
| `CHROME_REFRESH_TOKEN` | 本地 `npx wxt submit init` 选 Chrome 走一遍授权，读 `.env.submit` 里的 `CHROME_REFRESH_TOKEN`；或用 https://developers.google.com/oauthplayground （齿轮里填自己的 client id/secret，scope `https://www.googleapis.com/auth/chromewebstore`） |

注意事项：

- OAuth 同意屏幕停留在「测试」状态时 refresh token **7 天过期**（报 `invalid_grant`）；把「发布状态」改成「已发布 / In production」可长期有效，或过期后重新生成
- 审核通过不会自动发布，需要在开发者后台设自动发布或手点 Publish
- 商店 listing 必填：128×128 图标（包里已有）+ 至少 1 张 1280×800 截图
