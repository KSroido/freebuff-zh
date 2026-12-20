// 设置面板：Shadow DOM 隔离，避免被站点样式影响，也避免被引擎自己再翻译一遍。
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

const HTML = `
<button class="fab" title="Freebuff 中文设置">中</button>
<div class="panel" style="display:none">
  <h3>Freebuff 中文 · 设置</h3>
  <div class="sub"></div>
  <div class="row"><span>模式</span>
    <div class="seg">
      <label><input type="radio" name="mode" value="zh">仅中文</label>
      <label><input type="radio" name="mode" value="bi">中英对照</label>
      <label><input type="radio" name="mode" value="off">原文（关闭）</label>
    </div>
  </div>
  <div class="row"><label><input type="checkbox" class="fuzzy">长句模糊匹配（近似句也套用已有译文）</label></div>
  <div class="row"><div class="stats"></div></div>
  <div class="row">
    <button class="btn primary" data-act="rescan">重新扫描</button>
    <button class="btn" data-act="export">导出漏译 JSON</button>
    <button class="btn" data-act="copy">复制漏译</button>
    <button class="btn" data-act="clear">清空漏译</button>
  </div>
  <div class="row">
    <div style="flex:1">
      <div style="font-size:12px;margin-bottom:4px">词典热更新（改词条不用重装脚本）</div>
      <input type="text" class="dicturl" placeholder="可选：词典 JSON 的 CDN 地址（jsDelivr / 自己的 Worker）">
      <div class="hint">留空 = 只用脚本内置词典。填地址后点「拉取词典」。</div>
      <div style="margin-top:6px;display:flex;gap:6px">
        <button class="btn" data-act="fetchdict">拉取词典</button>
        <button class="btn" data-act="clearcache">清缓存</button>
      </div>
    </div>
  </div>
  <div class="hint">匹配顺序：归一化整句 → 变量句正则 → 长句模糊。没翻译的句子会进「漏译」列表，导出后补进词典即可。<br>
  只在 <code>freebuff.com</code> 生效；<code>/app</code> 工作区不翻译。</div>
</div>
<div class="toast"></div>
`;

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
    const wrap = document.createElement('div');
    wrap.innerHTML = HTML;
    shadow.appendChild(wrap);

    panelEl = shadow.querySelector('.panel');
    statsEl = shadow.querySelector('.stats');
    subEl = shadow.querySelector('.sub');
    toastEl = shadow.querySelector('.toast');
    urlInput = shadow.querySelector('.dicturl');
    urlInput.value = settings.dictUrl || '';

    shadow.querySelector('.fab').addEventListener('click', () => toggle());
    shadow.querySelectorAll('input[name=mode]').forEach((r) => {
      if (r.value === settings.mode) r.checked = true;
      r.addEventListener('change', () => {
        if (!r.checked) return;
        settings.mode = r.value;
        engine.setMode(r.value);
        persist();
        refresh();
      });
    });
    const fz = shadow.querySelector('.fuzzy');
    fz.checked = settings.fuzzy !== false;
    fz.addEventListener('change', () => {
      settings.fuzzy = fz.checked;
      engine.setMode(settings.mode);
      persist();
      refresh();
    });

    shadow.querySelector('[data-act=rescan]').addEventListener('click', () => { engine.rescan(); refresh(); });
    shadow.querySelector('[data-act=export]').addEventListener('click', () => {
      host.download('freebuff-zh-missing.json', engine.exportMissing());
      toast('已导出漏译 JSON');
    });
    shadow.querySelector('[data-act=copy]').addEventListener('click', async () => {
      const ok = await host.copy(JSON.stringify(engine.missingAsObject(), null, 1));
      toast(ok ? '已复制漏译列表到剪贴板' : '复制失败，请用导出');
    });
    shadow.querySelector('[data-act=clear]').addEventListener('click', () => { engine.clearMissing(); refresh(); toast('已清空漏译'); });
    shadow.querySelector('[data-act=fetchdict]').addEventListener('click', async () => {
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
    shadow.querySelector('[data-act=clearcache]').addEventListener('click', () => {
      host.storage.set('fbzh.remoteDict', '');
      settings.dictUrl = '';
      urlInput.value = '';
      persist();
      toast('已清空远程词典缓存，刷新页面后生效');
    });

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
