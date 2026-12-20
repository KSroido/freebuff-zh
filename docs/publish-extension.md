# 发布扩展到 Chrome Web Store 与 Firefox AMO（GitHub Actions）

对应 workflow：`.github/workflows/release-extension.yml`

- 触发 1（手动）：Actions → **Release extension (Chrome + Firefox)** → Run workflow，`dry_run` 默认勾选（只打包 + `wxt submit --dry-run` 校验凭证，不真正提交）
- 触发 2（发版）：`git tag ext-v1.0.1 && git push --tags` → 打包、提交两个商店、创建 GitHub Release（附 chrome/firefox/sources zip 与油猴脚本）
- 产物：`.output/freebuff-zh-<version>-chrome.zip`、`-firefox.zip`、`-sources.zip`

## 需要加到仓库的 Secrets

路径：GitHub 仓库 → Settings → Secrets and variables → Actions → New repository secret
（或本地 `gh secret set 名称` 粘贴值；值贴进去就行，别写进任何文件。）

| Secret | 作用 | 去哪里拿 |
|---|---|---|
| `CHROME_EXTENSION_ID` | Chrome 商店的扩展 ID（32 位小写字母） | Chrome Web Store 开发者后台上传 zip 后，详情页 URL `.../detail/<你的扩展名>/<32位ID>`；或开发者后台列表里的 Item ID |
| `CHROME_CLIENT_ID` | OAuth 客户端 ID | Google Cloud Console → 项目 → API 和服务 → 凭据 → 创建 OAuth 客户端 ID，应用类型选「桌面应用」 |
| `CHROME_CLIENT_SECRET` | OAuth 客户端密钥 | 同上弹窗里给的「客户端密钥」 |
| `CHROME_REFRESH_TOKEN` | 刷新令牌（用来换 access token） | 本地跑 `npx wxt submit init` 按提示走一遍会生成 `.env.submit`，里面的 `CHROME_REFRESH_TOKEN` 就是；或 OAuth Playground（见下） |
| `FIREFOX_EXTENSION_ID` | Firefox 插件 ID | 值就是仓库里固定的 gecko id：`freebuff-zh@ksroido.github.io`（首次在 AMO 手动上传后，AMO 详情页的 Add-on ID 也是它） |
| `FIREFOX_JWT_ISSUER` | AMO API 密钥的 issuer | https://addons.mozilla.org/developers/addon/api/key/ 生成后显示 |
| `FIREFOX_JWT_SECRET` | AMO API 密钥的 secret | 同上页面 |

### Chrome OAuth 的具体步骤（容易卡的地方）

1. Google Cloud Console 新建项目 → 启用 **Chrome Web Store API**：  
   https://console.cloud.google.com/apis/library/chromewebstore.googleapis.com
2. **OAuth 同意屏幕**：用户类型选「外部」，填应用名/邮箱；测试阶段把自己的 Gmail 加进「测试用户」。
3. **凭据 → 创建凭据 → OAuth 客户端 ID**：应用类型「桌面应用」→ 拿到 Client ID / Client Secret（就是上面两个 secret）。
4. 拿 **Refresh Token**（两种方式任选）：
   - 本地 `npx wxt submit init`（在仓库目录执行，需要 Node 22），按提示选择 Chrome，浏览器授权后会写出 `.env.submit`，把里面的 `CHROME_REFRESH_TOKEN` 复制出来 → 这个文件别提交（已在 `.gitignore`）。
   - 或 https://developers.google.com/oauthplayground ：右上齿轮勾 `Use your own OAuth credentials` 填入 Client ID/Secret；左侧选 **Chrome Web Store API** 的 `https://www.googleapis.com/auth/chromewebstore` 授权；再用 `https://oauth2.googleapis.com/token` 拿 refresh token（注意 Playground 需要把 `redirect_uri` 设为 `https://developers.google.com/oauthplayground`）。
5. **坑**：OAuth 同意屏幕停留在「测试」状态时，refresh token **7 天就会过期**，workflow 会开始报 `invalid_grant`。把同意屏幕的「发布状态」改成「已发布 / In production」即可长期有效；或者过期后重新生成一次。

## 首次上架只能手动做一次（API 不能创建 listing）

### Chrome Web Store

1. 打开 https://chrome.google.com/webstore/devconsole （$5 一次性注册费，Google 账号要开 2FA）
2. 「Add new item」上传 `.output/freebuff-zh-<ver>-chrome.zip`（本地 `npm run zip` 生成，或从 Actions 运行的 Artifacts 下载）
3. 填写 listing：
   - 名称、摘要、详细描述（可用 README 的“它做了什么”）
   - 至少 1 张 **1280×800** 截图（最多 5 张）；128×128 图标已在包里
   - 类别建议「工具 / Productivity」，语言选中文
   - 隐私权政策：说明**不收集用户数据**（插件只在本地改 DOM；唯一的联网是用户在设置里自行填写的词典 URL）
   - 权限理由：`storage`（保存模式设置与漏译列表）；主机权限 `freebuff.com`（只为该站点做中文化）
   - 单一用途说明：「把 freebuff.com 的界面中文化」
4. 提交审核；通过后记住 Item ID → 填进 `CHROME_EXTENSION_ID`。
5. **注意**：商店审核通过并不会自动发布，需要控制台里设置为自动发布或手动点 Publish；`wxt submit` 默认是「提交审核」。

### Firefox AMO

1. 登录 https://addons.mozilla.org/developers/ → 「Submit a New Add-on」
2. 上传 `.output/freebuff-zh-<ver>-firefox.zip`
3. 审核会要求「源代码」：上传 `.output/freebuff-zh-<ver>-sources.zip`（里面有 `SOURCE_CODE_REVIEW.md` 和构建命令）；选「Yes, source code is required」（用打包工具构建的都该勾）
4. 填 listing：摘要、描述、至少 1 张 1280×800 截图；权限说明同 Chrome
5. **AMO 首次提交必须走人工审核**，之后才能用 API。首次通过后，在 https://addons.mozilla.org/developers/addon/api/key/ 生成 JWT issuer/secret → 填 `FIREFOX_JWT_ISSUER` / `FIREFOX_JWT_SECRET`；`FIREFOX_EXTENSION_ID` 用仓库里已固定的 `freebuff-zh@ksroido.github.io`。
6. AMO 设置里可把「自动批准」保持默认（不勾需要人工审核新版本），这样后续 API 提交通常几分钟内自动过审。

## 用 `gh` 一条条写 secrets（可选）

```bash
gh secret set CHROME_EXTENSION_ID
gh secret set CHROME_CLIENT_ID
gh secret set CHROME_CLIENT_SECRET
gh secret set CHROME_REFRESH_TOKEN
gh secret set FIREFOX_EXTENSION_ID --body "freebuff-zh@ksroido.github.io"
gh secret set FIREFOX_JWT_ISSUER
gh secret set FIREFOX_JWT_SECRET
gh secret list   # 确认 7 个都在
```

## 本地验证 zip / 提交（与 CI 同命令）

```bash
npm ci
npm run build && npm run zip && npm run zip:firefox
npx wxt submit --dry-run \
  --chrome-zip .output/*-chrome.zip \
  --firefox-zip .output/*-firefox.zip --firefox-sources-zip .output/*-sources.zip
```

本地跑 `wxt submit` 时凭证来自环境变量或 `.env.submit`（`wxt submit init` 生成，勿提交）。
