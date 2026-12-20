// 油猴入口：只做「组装 + 启动」，翻译逻辑全部在 src/core/ 里，WXT 扩展入口照抄下面这段即可。
import uiEntries from '../dict/zh.json';
import docEntries from '../dict/docs.json';
import rules from '../dict/rules.json';

import { createDict } from '../core/dict.js';
import { createEngine } from '../core/engine.js';
import { createPanel } from '../core/panel.js';
import { createGMHost } from '../host/gm.js';

const VERSION = typeof __FB_VERSION__ !== 'undefined' ? __FB_VERSION__ : 'dev';
const STORAGE_KEY = 'fbzh';

const host = createGMHost({ storageKey: STORAGE_KEY });

const DEFAULT_SETTINGS = {
  mode: 'zh',          // zh | bi | off
  fuzzy: true,
  dictUrl: '',
  excludedPaths: ['/app'],
};

function loadSettings() {
  try {
    const raw = host.storage.get(STORAGE_KEY + '.settings', '');
    if (raw) return { ...DEFAULT_SETTINGS, ...(typeof raw === 'string' ? JSON.parse(raw) : raw) };
  } catch { /* ignore */ }
  return { ...DEFAULT_SETTINGS };
}

function saveSettings(settings) {
  try { host.storage.set(STORAGE_KEY + '.settings', JSON.stringify(settings)); } catch { /* ignore */ }
}

// 内置词典 + 可选远程词典（缓存 / 由面板触发更新）
function buildEntries(remote) {
  const base = { ...docEntries, ...uiEntries };
  return remote ? { ...base, ...remote } : base;
}

function cachedRemote() {
  try {
    const raw = host.storage.get(STORAGE_KEY + '.remoteDict', '');
    const data = typeof raw === 'string' && raw ? JSON.parse(raw) : raw;
    if (!data || !data.entries) return null;
    if (settings.dictUrl && data.url && data.url !== settings.dictUrl) return null;
    return data.entries;
  } catch { return null; }
}

const settings = loadSettings();

const dict = createDict({ entries: buildEntries(cachedRemote()), rules });

const engine = createEngine({ host, dict, settings, version: VERSION, storageKey: STORAGE_KEY });

const panel = createPanel({
  host, engine, settings, version: VERSION,
  save: () => saveSettings(settings),
  createMergedDict: (remoteEntries) => createDict({ entries: buildEntries(remoteEntries), rules }),
});

// 油猴菜单：即使在 /app 排除路径也能打开设置
host.registerMenu('Freebuff 中文：设置 / 漏译', () => panel.toggle(true));

// 调试句柄（F12 里 __fbzh.engine.stats 可看统计；不影响功能）
try { window.__fbzh = { engine, panel, dict, settings, host, version: VERSION }; } catch { /* ignore */ }

function boot() {
  if (!document.body) return;
  panel.build();
  engine.start();
  // SPA 路由切换后（排除路径 <-> 正常路径）重新评估
  let lastPath = location.pathname;
  const pathWatch = setInterval(() => {
    if (location.pathname !== lastPath) {
      lastPath = location.pathname;
      if (settings.mode !== 'off') engine.rescan();
    }
  }, 700);
  window.addEventListener('pagehide', () => {
    clearInterval(pathWatch);
    engine.saveMissing();
  });
  // 词典热更新的自动同步：配置了 dictUrl 时，启动后异步拉一次（失败不影响内置词典）
  if (settings.dictUrl) {
    host.httpGet(settings.dictUrl).then((res) => {
      if (!res || !res.ok) return;
      try {
        const data = JSON.parse(res.text);
        const entries = data.entries || data;
        engine.setDict(createDict({ entries: buildEntries(entries), rules }));
        host.storage.set(STORAGE_KEY + '.remoteDict', JSON.stringify({ url: settings.dictUrl, at: Date.now(), entries }));
      } catch { /* ignore */ }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
