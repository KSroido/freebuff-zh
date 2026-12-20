// 设置面板：Shadow DOM 隔离，避免被站点样式影响，也避免被引擎自己再翻译一遍。
// 用 DOM API 构建（不用 innerHTML），避免 AMO 的 "Unsafe assignment to innerHTML" 警告。
// 通过 host 适配器操作存储/下载/剪贴板，WXT 版可以换成 popup + options 页面复用同一套逻辑。
const STYLE = `
:host { all: initial; }
* { box-sizing: border-box; font-family: "PingFang SC","Microsoft YaHei",system-ui,-apple-system,"Segoe UI",sans-serif; }
.fab { position: fixed; right: 16px; bottom: 16px; z-index: 2147483646; width: 34px; height: 34px; border-radius: 50%;
  border: 1px solid rgba(128,128,128,.35); background: #1f6feb; color: #fff; font-size: 15px; font-weight: 600; cursor: pointer;
  box-shadow: 0 2px 10px rgba(0,0,0,.25); display: flex; align-items: center; justify-content: center; opacity: .85; }
.fab:hover { opacity: 1; }
.panel { position: fixed; right: 16px; bottom: 60px; z-index: 2147483647; width: 330px; max-height: 78vh; overflow: auto;
  background: #fff; color: #1f2328; border: 1px solid rgba(128,128,128,.35); border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0,0,0,.25); padding: 14px 14px 10px; font-size: 13px; line-height: 1.55; }
@media (prefers-color-scheme: dark) {
  .panel { background: #17191d; color: #e6edf3; border-color: rgba(255,255,255,.16); }
  .row { border-color: rgba(255,255,255,.1) !important; }
  input[type=text] { background: #0f1114 !important; color: #e6edf3 !important; border-color: rgba(255,255,255,.2) !important; }
  .btn { background: #21262d !important; color: #e6edf3 !important; }
  .btn.primary { background: #1f6feb !important; color: #fff !important; }
}
h3 { margin: 0 0 2px; font-size: 14px; font-weight: 600; }
.sub { opacity: .6; font-size: 12px; margin-bottom: 10px; }
.row { display: flex; align-items: center; gap: 8px; padding: 7px 0; border-top: 1px solid rgba(128,128,128,.18); flex-wrap: wrap; }
label { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
.seg { display: flex; gap: 4px; flex-wrap: wrap; }
.seg label { border: 1px solid rgba(128,128,128,.3); border-radius: 6px; padding: 3px 9px; font-size: 12px; }
.seg input { display: none; }
.seg label:has(input:checked) { background: #1f6feb; color: #fff; border-color: #1f6feb; }
.btn { border: 1px solid rgba(128,128,128,.3); background: #f6f8fa; color: #1f2328; border-radius: 6px; padding: 4px 9px; font-size: 12px; cursor: pointer; }
.btn:hover { opacity: .85; }
.btn.primary { background: #1f6feb; color: #fff; border-color: #1f6feb; }
input[type=text] { width: 100%; padding: 4px 6px; border: 1px solid rgba(128,128,128,.35); border-radius: 6px; font-size: 12px; background: #fff; color: #1f2328; }
.stats { font-size: 12px; opacity: .8; }
.hint { font-size: 11px; opacity: .6; margin-top: 4px; }
code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; opacity: .85; }
.toast { position: fixed; right: 16px; bottom: 100px; z-index: 2147483647; background: #1f6feb; color: #fff; padding: 6px 12px;
  border-radius: 8px; font-size: 12px; box-shadow: 0 4px 16px rgba(0,0,0,.3); opacity: 0; transition: opacity .15s; pointer-events: none; }
`;

/** 小工具：创建元素（属性 / 文本 / 子节点） */
function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'style') node.style.cssText = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) {
    if (c == null || c === false) continue;
    node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return node;
}

export function createPanel({ host, engine, settings, version, save, createMergedDict }) {
  let open = false;
  let rootEl, shadow, panelEl, statsEl, subEl, toastEl, urlInput;
  let toastTimer = 0;

  function build() {
    if (rootEl) return;
    rootEl = document.createElement('div');
    rootEl.id = 'fb-zh-root';
    rootEl.setAttribute('data-fb-zh-skip', '');
    shadow = rootEl.attachShadow({ mode: 'open' });

    const style = document.createElement('style');
    style.textContent = STYLE;
    shadow.appendChild(style);

    const fab = el('button', { class: 'fab', title: 'Freebuff 中文设置', text: '中' });
    fab.addEventListener('click', () => toggle());

    subEl = el('div', { class: 'sub' });
    statsEl = el('div', { class: 'stats' });
    toastEl = el('div', { class: 'toast' });

    // 模式切换
    const modeInputs = [];
    const seg = el('div', { class: 'seg' });
    for (const [val, labelText] of [['zh', '仅中文'], ['bi', '中英对照'], ['off', '原文（关闭）']]) {
      const input = el('input', { type: 'radio', name: 'mode', value: val });
      if (settings.mode === val) input.checked = true;
      input.addEventListener('change', () => {
        if (!input.checked) return;
        settings.mode = val;
        engine.setMode(val);
        persist();
        refresh();
      });
      modeInputs.push(input);
      seg.appendChild(el('label', {}, [input, document.createTextNode(labelText)]));
    }

    // 模糊匹配
    const fuzzyInput = el('input', { type: 'checkbox', class: 'fuzzy' });
    fuzzyInput.checked = settings.fuzzy !== false;
    fuzzyInput.addEventListener('change', () => {
      settings.fuzzy = fuzzyInput.checked;
      engine.setMode(settings.mode);
      persist();
      refresh();
    });

    // 按钮
    const btn = (text, onClick, primary = false) =>
      el('button', { class: primary ? 'btn primary' : 'btn', text, onclick: onClick });

    const actions = el('div', { class: 'row' }, [
      btn('重新扫描', () => { engine.rescan(); refresh(); }, true),
      btn('导出漏译 JSON', () => { host.download('freebuff-zh-missing.json', engine.exportMissing()); toast('已导出漏译 JSON'); }),
      btn('复制漏译', async () => {
        const ok = await host.copy(JSON.stringify(engine.missingAsObject(), null, 1));
        toast(ok ? '已复制漏译列表到剪贴板' : '复制失败，请用导出');
      }),
      btn('清空漏译', () => { engine.clearMissing(); refresh(); toast('已清空漏译'); }),
    ]);

    // 词典热更新
    urlInput = el('input', { type: 'text', class: 'dicturl', placeholder: '可选：词典 JSON 的 CDN 地址（jsDelivr / 自己的 Worker）' });
    urlInput.value = settings.dictUrl || '';

    const fetchBtn = btn('拉取词典', async () => {
      const url = urlInput.value.trim();
      if (!url) { toast('请先填写词典地址'); return; }
      settings.dictUrl = url;
      persist();
      toast('正在拉取…');
      const res = await host.httpGet(url);
      if (!res || !res.ok) { toast('拉取失败：' + ((res && res.error) || '网络错误')); return; }
      try {
        const data = JSON.parse(res.text);
        const entries = data.entries || data;
        engine.setDict(createMergedDict(entries));
        host.storage.set('fbzh.remoteDict', JSON.stringify({ url, at: Date.now(), entries }));
        toast(`已载入远程词典：${Object.keys(entries).length} 条`);
        refresh();
      } catch { toast('词典 JSON 解析失败'); }
    });
    const clearCacheBtn = btn('清缓存', () => {
      host.storage.set('fbzh.remoteDict', '');
      settings.dictUrl = '';
      urlInput.value = '';
      persist();
      toast('已清空远程词典缓存，刷新页面后生效');
    });

    const dictRow = el('div', { class: 'row' }, [
      el('div', { style: 'flex:1' }, [
        el('div', { style: 'font-size:12px;margin-bottom:4px', text: '词典热更新（改词条不用重装脚本）' }),
        urlInput,
        el('div', { class: 'hint', text: '留空 = 只用脚本内置词典。填地址后点「拉取词典」。' }),
        el('div', { style: 'margin-top:6px;display:flex;gap:6px' }, [fetchBtn, clearCacheBtn]),
      ]),
    ]);

    const footer = el('div', { class: 'hint' }, [
      '匹配顺序：归一化整句 → 变量句正则 → 长句模糊。没翻译的句子会进「漏译」列表，导出后补进词典即可。',
      el('br'),
      '只在 ',
      el('code', { text: 'freebuff.com' }),
      ' 生效；',
      el('code', { text: '/app' }),
      ' 工作区不翻译。',
    ]);

    panelEl = el('div', { class: 'panel' }, [
      el('h3', { text: 'Freebuff 中文 · 设置' }),
      subEl,
      el('div', { class: 'row' }, [el('span', { text: '模式' }), seg]),
      el('div', { class: 'row' }, [el('label', {}, [fuzzyInput, document.createTextNode('长句模糊匹配（近似句也套用已有译文）')])]),
      el('div', { class: 'row' }, [statsEl]),
      actions,
      dictRow,
      footer,
    ]);
    panelEl.style.display = 'none';

    shadow.appendChild(fab);
    shadow.appendChild(panelEl);
    shadow.appendChild(toastEl);
    (document.body || document.documentElement).appendChild(rootEl);
    refresh();
  }

  function persist() { try { save(); } catch { /* ignore */ } }

  function refresh() {
    if (!statsEl) return;
    const s = engine.stats;
    statsEl.textContent = `已译文本 ${s.nodes} · 整句折叠 ${s.collapsed} · 属性 ${s.attrs} · 模糊命中 ${s.fuzzy} · 漏译 ${s.missing}`;
    subEl.textContent = `v${version} · 词典 ${engine.dict.size} 条 · 正则 ${engine.dict.ruleCount} 条`;
  }

  function toggle(force) {
    build();
    open = force === undefined ? !open : !!force;
    panelEl.style.display = open ? 'block' : 'none';
    if (open) refresh();
  }

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.style.opacity = '1';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.style.opacity = '0'; }, 2000);
  }

  setInterval(() => { if (open) refresh(); }, 1500);

  return { toggle, toast, refresh, build, persist };
}
