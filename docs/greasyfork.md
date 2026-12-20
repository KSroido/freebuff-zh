# 发布到 Greasy Fork（含 GitHub 自动同步）

Greasy Fork 的 API 是**只读**的（`/api/v1/...` 只能查询），没有“拿 token 调用发布/更新”的写接口。自动化的官方路线是 **外部代码同步 + GitHub Webhook**：脚本页面配置一个 raw 地址，GF 定期拉取；仓库配好 webhook 后，push 一次就立即同步。

## 一次性步骤（需要 Greasy Fork 登录，只能在浏览器里做）

1. 登录 https://greasyfork.org ，打开 https://greasyfork.org/zh-CN/scripts/new
2. 把 **`dist/freebuff-zh.user.js`（非压缩版）全文**粘贴进去（GF 规则禁止 minified/obfuscated 代码），语言选「中文」，协议选 MIT，提交。
3. 进入该脚本的「管理」页 → 找到「代码同步 / 外部代码」→ 选择「自动 - 将定期检查更新并进行同步」→ 填入：
   ```
   https://raw.githubusercontent.com/KSroido/freebuff-zh/main/dist/freebuff-zh.user.js
   ```
   （必须是 GitHub 的 raw 地址；jsDelivr 地址 GF 不接受。）
4. 打开 https://greasyfork.org/zh-CN/users/webhook-info 拿到 **webhook URL** 和 **secret**，把它们发给我（或者自己按下面「仓库 webhook」配置）。

## 仓库 webhook（可以用 `gh` 配，我已用 `KSroido` 的 token 验证过权限）

拿到 GF 的 webhook URL 与 secret 后，下面这条命令即可（或我代跑）：

```bash
gh api -X POST repos/KSroido/freebuff-zh/hooks \
  -f name=web -F active=true \
  -f 'events[]=push' -f 'events[]=release' \
  -F "config[url]=<GF_WEBHOOK_URL>" -F "config[content_type]=json" -F "config[secret]=<GF_SECRET>"
```

配好后：`push` 到 `main`（或发 release）→ GF 立刻拉新的 `dist/freebuff-zh.user.js` → 已装用户下次检查更新时拿到新版。
查看 / 删除：

```bash
gh api repos/KSroido/freebuff-zh/hooks            # 看
gh api -X DELETE repos/KSroido/freebuff-zh/hooks/<id>
```

## 发新版的固定流程

```bash
npm version patch --no-git-tag-version   # 或手动改 package.json 的 version
npm run build                             # merge → check → build（含 dist/freebuff-zh.user.js）
git add -A && git commit -m "release: vX.Y.Z" && git push
```

- 已装用户：油猴跟 `@downloadURL`/`@updateURL`（GitHub 直装版走 jsDelivr；GF 版由 GF 改写为 GF 自己的地址）检查更新。
- 注意 Greasy Fork 同步时读的是 raw 地址，所以每次发版必须把 `dist/` 一起提交（`npm run build` 默认就写 `dist/`）。
