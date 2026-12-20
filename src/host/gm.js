// 油猴宿主适配器：封装 GM_* API。WXT 扩展里换成 chrome.storage / chrome.runtime 等等价实现即可。
export function createGMHost({ storageKey = 'fbzh' } = {}) {
  const g = globalThis;

  const hasGMValue = typeof g.GM_getValue === 'function' && typeof g.GM_setValue === 'function';

  const storage = {
    get(key, def) {
      try {
        if (hasGMValue) {
          const v = g.GM_getValue(key, undefined);
          return v === undefined ? def : v;
        }
        const raw = localStorage.getItem(storageKey + ':' + key);
        return raw == null ? def : JSON.parse(raw);
      } catch { return def; }
    },
    set(key, value) {
      try {
        if (hasGMValue) g.GM_setValue(key, value);
        else localStorage.setItem(storageKey + ':' + key, JSON.stringify(value));
      } catch { /* 忽略配额 / 隐私模式错误 */ }
    },
  };

  function addStyle(css) {
    if (typeof g.GM_addStyle === 'function') return g.GM_addStyle(css);
    const s = document.createElement('style');
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
    return s;
  }

  function registerMenu(label, fn) {
    if (typeof g.GM_registerMenuCommand === 'function') g.GM_registerMenuCommand(label, fn);
  }

  function httpGet(url) {
    if (!url) return Promise.resolve({ ok: false, error: '未填写地址' });
    if (typeof g.GM_xmlhttpRequest === 'function') {
      return new Promise((resolve) => {
        try {
          g.GM_xmlhttpRequest({
            method: 'GET',
            url,
            timeout: 15000,
            onload: (r) => resolve({ ok: r.status >= 200 && r.status < 300, status: r.status, text: r.responseText }),
            onerror: () => resolve({ ok: false, error: '网络错误' }),
            ontimeout: () => resolve({ ok: false, error: '超时' }),
          });
        } catch (e) { resolve({ ok: false, error: String(e) }); }
      });
    }
    return fetch(url)
      .then(async (r) => ({ ok: r.ok, status: r.status, text: await r.text() }))
      .catch((e) => ({ ok: false, error: String(e) }));
  }

  async function copy(text) {
    try {
      if (typeof g.GM_setClipboard === 'function') { g.GM_setClipboard(text); return true; }
      await navigator.clipboard.writeText(text);
      return true;
    } catch { return false; }
  }

  function download(filename, text) {
    try {
      const blob = new Blob([text], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 3000);
    } catch { /* ignore */ }
  }

  return { name: 'userscript', storage, addStyle, registerMenu, httpGet, copy, download };
}
