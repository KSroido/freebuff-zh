// WXT / MV3 扩展宿主适配器：与 gm.js 暴露同一套接口（storage / addStyle / registerMenu / httpGet / copy / download），
// 这样 src/core/ 下的引擎和面板不用改一行就能在扩展里用。
// 用法（WXT content script）：
//   import { createWxtHost } from '@/host/wxt';
//   const host = await createWxtHost();          // 内部 await chrome.storage.local.get 预热缓存
//   const engine = createEngine({ host, dict, settings });
export async function createWxtHost({ storageKey = 'fbzh', api: apiIn } = {}) {
  const store = new Map();   // 同步读缓存，写时异步落盘到 storage.local
  const api = apiIn || globalThis.browser || globalThis.chrome;

  try {
    const all = await api.storage.local.get(null);
    for (const [k, v] of Object.entries(all || {})) store.set(k, v);
  } catch { /* ignore */ }

  function flush() {
    try { api.storage.local.set(Object.fromEntries(store)); } catch { /* ignore */ }
  }

  const storage = {
    get(key, def) { return store.has(key) ? store.get(key) : def; },
    set(key, value) { store.set(key, value); flush(); },
  };

  return {
    name: 'wxt-extension',
    storage,
    addStyle(css) {
      const s = document.createElement('style');
      s.textContent = css;
      (document.head || document.documentElement).appendChild(s);
      return s;
    },
    // 扩展里没有 GM_registerMenuCommand：改由 popup/action 调 panel.toggle(true)
    registerMenu() {},
    async httpGet(url) {
      try {
        const r = await fetch(url, { credentials: 'omit' });
        return { ok: r.ok, status: r.status, text: await r.text() };
      } catch (e) { return { ok: false, error: String(e) }; }
    },
    async copy(text) {
      try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
    },
    download(filename, text) {
      const blob = new Blob([text], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename; a.style.display = 'none';
      document.body.appendChild(a); a.click();
      setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 3000);
    },
  };
}
