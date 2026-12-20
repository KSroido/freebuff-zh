import { browser } from 'wxt/browser';
import uiEntries from '../src/dict/zh.json';
import docEntries from '../src/dict/docs.json';
import rules from '../src/dict/rules.json';
import { createDict } from '../src/core/dict.js';
import { createEngine } from '../src/core/engine.js';
import { createPanel } from '../src/core/panel.js';
import { createWxtHost } from '../src/host/wxt.js';

const STORAGE_KEY = 'fbzh';
const DEFAULT_SETTINGS = {
  mode: 'zh', // zh | bi | off
  fuzzy: true,
  dictUrl: '',
  excludedPaths: ['/app'],
};

function loadSettings(host) {
  try {
    const raw = host.storage.get(STORAGE_KEY + '.settings', '');
    if (raw) return { ...DEFAULT_SETTINGS, ...(typeof raw === 'string' ? JSON.parse(raw) : raw) };
  } catch { /* ignore */ }
  return { ...DEFAULT_SETTINGS };
}

export default defineContentScript({
  matches: ['https://freebuff.com/*', 'https://www.freebuff.com/*'],
  runAt: 'document_start',

  async main() {
    const version = browser.runtime.getManifest().version;
    const host = await createWxtHost({ storageKey: STORAGE_KEY, api: browser });
    const settings = loadSettings(host);

    const buildEntries = (remote) => {
      const base = { ...docEntries, ...uiEntries };
      return remote ? { ...base, ...remote } : base;
    };

    let cachedRemote = null;
    try {
      const raw = host.storage.get(STORAGE_KEY + '.remoteDict', '');
      const data = typeof raw === 'string' && raw ? JSON.parse(raw) : raw;
      if (data && data.entries && (!settings.dictUrl || data.url === settings.dictUrl)) cachedRemote = data.entries;
    } catch { /* ignore */ }

    const mkDict = (remote) => createDict({ entries: buildEntries(remote), rules });
    const engine = createEngine({
      host,
      dict: mkDict(cachedRemote),
      settings,
      version,
      storageKey: STORAGE_KEY,
    });

    const saveSettings = () => {
      try { host.storage.set(STORAGE_KEY + '.settings', JSON.stringify(settings)); } catch { /* ignore */ }
    };

    const panel = createPanel({
      host, engine, settings, version,
      save: saveSettings,
      createMergedDict: mkDict,
    });

    panel.build();
    engine.start();

    // 调试句柄（F12 里 __fbzh.engine.stats 可看统计）
    try { (window as any).__fbzh = { engine, panel, settings, version }; } catch { /* ignore */ }

    // popup → content 的消息
    browser.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'fbzh:getState') {
        sendResponse({ ok: true, stats: engine.stats, mode: settings.mode, fuzzy: settings.fuzzy !== false });
        return;
      }
      if (msg.type === 'fbzh:setMode' && ['zh', 'bi', 'off'].includes(msg.mode)) {
        settings.mode = msg.mode;
        engine.setMode(msg.mode);
        saveSettings();
        sendResponse({ ok: true, stats: engine.stats, mode: settings.mode });
      }
    });

    // 配置了词典 CDN 地址时，启动后异步刷新一次
    if (settings.dictUrl) {
      host.httpGet(settings.dictUrl).then((res) => {
        if (!res || !res.ok) return;
        try {
          const data = JSON.parse(res.text);
          const entries = data.entries || data;
          engine.setDict(mkDict(entries));
          host.storage.set(STORAGE_KEY + '.remoteDict', JSON.stringify({ url: settings.dictUrl, at: Date.now(), entries }));
        } catch { /* ignore */ }
      });
    }
  },
});
