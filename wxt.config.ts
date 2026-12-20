import { defineConfig } from 'wxt';

// 扩展清单最小权限：只在 freebuff.com 注入 content script，只申请 storage。
// 版本号取自 package.json；打包/提交用 `npm run zip`、`npm run zip:firefox`、`npx wxt submit`
// （商店发布由 .github/workflows/release-extension.yml 负责）。
export default defineConfig({
  manifest: ({ browser }) => ({
    name: 'Freebuff 中文化插件',
    description: 'Freebuff 网站中文化：词典整句替换 + 归一化容错 + 漏译收集。非机器翻译。',
    permissions: ['storage'],
    host_permissions: ['https://freebuff.com/*', 'https://www.freebuff.com/*'],
    icons: {
      16: 'icon/16.png',
      32: 'icon/32.png',
      48: 'icon/48.png',
      96: 'icon/96.png',
      128: 'icon/128.png',
    },
    // gecko id 只给 Firefox 用，避免 Chrome 商店报 "Unrecognized manifest key" 警告
    ...(browser === 'firefox'
      ? {
          browser_specific_settings: {
            gecko: {
              id: 'freebuff-zh@ksroido.github.io',
              strict_min_version: '140.0',
              // AMO 自 2025-11-03 起强制要求声明；本扩展不收集、不传输任何用户数据
              data_collection_permissions: {
                required: ['none'],
              },
            },
          },
        }
      : {}),
  }),
  // Firefox 审核要求提供可重建的源码包：把共享核心与词典一起打进去（node_modules 默认排除）
  zip: {
    excludeSources: ['work/**', 'dist/**', 'docs/**', '.github/**', 'scripts/**', 'test/**'],
  },
});
