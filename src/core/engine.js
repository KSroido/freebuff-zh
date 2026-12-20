// DOM 翻译引擎：文本节点替换 + 行内拆分句折叠 + 属性翻译 + MutationObserver + 漏译收集
// 只依赖 host 适配器（存储/样式/菜单/下载），不直接使用 chrome.* 或 GM_*，WXT 扩展可直接复用。
import { normalize, lookupKey, hasWords, hasCJK, looksTranslatable } from './normalize.js';

export const EXCLUDE_SELECTOR = [
  'script', 'style', 'noscript', 'template', 'textarea', 'code', 'pre', 'kbd', 'samp',
  '[contenteditable=""]', '[contenteditable="true"]', '[contenteditable="plaintext-only"]',
  '.notranslate', '[translate="no"]', '[data-fb-zh-skip]', '#fb-zh-root', '#fb-zh-toast',
].join(',');

const INTERACTIVE = 'button, input, select, textarea, option, label, summary, [role="button"], [role="link"], [onclick]';
const INLINE_DISPLAY = new Set(['inline', 'inline-block', 'inline-flex', 'inline-grid', 'contents', 'inline-table']);
const MAX_JOIN_LEN = 260;
const MAX_SLOTS = 30;
const MAX_MISSING = 800;

export function createEngine({ host, dict, settings, version = '0.0.0', storageKey = 'fbzh' }) {
  const state = {
    running: false,
    observer: null,
    missing: new Map(),        // key -> {s, n, p}
    missingDirty: false,
    missingTimer: 0,
    stats: { nodes: 0, collapsed: 0, attrs: 0, fuzzy: 0 },
    origLang: document.documentElement.getAttribute('lang') || 'en',
    origTitle: document.title,
  };

  /** @type {WeakMap<Text, {orig: string, out: string}>} */
  const textState = new WeakMap();
  /** @type {WeakMap<Element, {items: Array<[Node, string]>, out: string}>} */
  const wrapState = new WeakMap();
  /** @type {WeakMap<Element, Map<string, {orig: string, out: string}>>} */
  const attrState = new WeakMap();

  let queue = new Set();
  let scheduled = false;
  const recheck = new Map();     // Text -> tries
  const recheckTimers = [];

  // ---------- 路径排除（工作区等用户内容） ----------
  function isExcludedPath() {
    const p = location.pathname;
    const list = settings.excludedPaths || ['/app', '/app-builder'];
    return list.some((x) => p === x || p.startsWith(x + '/'));
  }

  function excludedElement(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id === 'fb-zh-root') return true;
    return el.matches(EXCLUDE_SELECTOR);
  }

  // ---------- 文本节点遍历 ----------
  function eachText(root, cb) {
    if (!root) return;
    const stack = [root];
    while (stack.length) {
      const n = stack.pop();
      if (!n) continue;
      if (n.nodeType === 3) { cb(n); continue; }
      if (n.nodeType !== 1 && n.nodeType !== 11 && n.nodeType !== 9) continue;
      if (n.nodeType === 1 && excludedElement(n)) continue;
      for (let c = n.lastChild; c; c = c.previousSibling) stack.push(c);
    }
  }

  function enqueue(root) {
    if (!root) return;
    queue.add(root);
    schedule();
  }

  function schedule() {
    if (scheduled || !state.running) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      flush();
    });
  }

  function flush() {
    if (!state.running) return;
    if (settings.mode === 'off' || isExcludedPath()) { queue.clear(); return; }
    const roots = [...queue];
    queue = new Set();
    for (const root of roots) {
      if (root.isConnected === false) continue;
      eachText(root, (t) => handleText(t));
      collectAttributes(root);
    }
    if (state.missingDirty) persistMissingSoon();
  }

  // ---------- 文本节点 ----------
  function handleText(node) {
    const raw = node.nodeValue;
    if (!raw) return;
    const trimmed = raw.trim();
    if (!trimmed) return;

    const st = textState.get(node);
    if (st && raw === st.out) return;           // 已经是我们写的中文
    if (hasCJK(trimmed)) return;                // 本身就是中文（或已被别的扩展翻译）
    if (!hasWords(trimmed)) return;
    // 所在元素已被整句折叠过（例如切到中文后剩下的品牌名），不再逐节点处理
    for (let el = node.parentElement, i = 0; el && i < 4; el = el.parentElement, i++) {
      if (isCollapsed(el)) return;
    }

    // 拆词动画的单词碎片（<span>word</span> × N）：不要逐词翻，交给整句折叠
    const splitWord = isSplitWordNode(node);
    if (splitWord) {
      if (tryCollapse(node, { allowKeep: true })) return;
      return;
    }

    const hit = dict.lookup(trimmed, { fuzzy: settings.fuzzy !== false });
    if (hit) {
      // 若整句被拆在相邻的行内元素里（如 "Worked" + <span>for 24s</span>），优先整句折叠，避免只翻片段
      if (tryCollapse(node, { recordMissing: false, force: true }) === true) return;
      applyText(node, raw, trimmed, hit);
      return;
    }

    // 精确没命中：可能是被内联标签/span 拆成片段的整句 → 尝试按元素整体折叠
    const collapsed = tryCollapse(node);
    if (collapsed === true) return;
    if (collapsed === 'pending' && bumpPending(node) <= 1) return;

    // 短串可能是流式渲染还没写完，稍后再试
    if (trimmed.length <= 90 && (recheck.get(node) || 0) < 3) {
      recheck.set(node, (recheck.get(node) || 0) + 1);
      recheckTimers.push(setTimeout(() => {
        if (node.isConnected) handleText(node);
      }, 380));
    }
    recordMissing(trimmed);
  }

  function fitPunct(zh, src) {
    const s = (src || '').trim();
    if (/[.!?…]$/.test(s)) return zh;
    return zh.replace(/[。.]+$/, '');
  }

  function applyText(node, raw, trimmed, hit) {
    const lead = raw.slice(0, raw.indexOf(trimmed));
    const trail = raw.slice(raw.indexOf(trimmed) + trimmed.length);
    const zh = fitPunct(hit.zh, trimmed);
    const out = settings.mode === 'bi'
      ? `${lead}${trimmed}（${zh}）${trail}`
      : `${lead}${zh}${trail}`;
    textState.set(node, { orig: raw, out });
    node.nodeValue = out;
    state.stats.nodes++;
    if (hit.kind === 'fuzzy') state.stats.fuzzy++;
  }

  const SPLIT_TAGS = new Set(['SPAN', 'EM', 'STRONG', 'B', 'I', 'MARK', 'SMALL']);
  /** 是否是被拆成单词的动画句子里的一片（<span class="hd-word">expiry </span> × N） */
  function isSplitWordNode(node) {
    const t = node.nodeValue.trim();
    if (!t || /\s/.test(t)) return false;
    const p = node.parentElement;
    if (!p || !SPLIT_TAGS.has(p.tagName) || p.childElementCount > 0) return false;
    const gp = p.parentElement;
    if (!gp) return false;
    let same = 0, withSpace = 0;
    for (const c of gp.children) {
      if (c.tagName !== p.tagName) continue;
      same++;
      if (/\s$/.test(c.textContent || '')) withSpace++;
    }
    if (same < 2) return false;
    // 必须像「一句话被拆成单词」：整句够长，且多数片段带词尾空格（或整句以句末标点结束）
    const gpText = normalize(gp.textContent || '');
    if (gpText.length < 20) return false;
    return withSpace / same >= 0.5 || /[.!?]$/.test(gpText);
  }

  // ---------- 行内拆分句折叠（h1 里 One <span>free</span> AI 这类） ----------
  function isInlineOnly(el) {
    if (el.querySelector(INTERACTIVE)) return false;
    if (el.querySelector('pre, video, canvas, iframe, input, textarea')) return false;
    const desc = [...el.querySelectorAll('*')].filter((d) => d.tagName !== 'SVG' && !d.ownerSVGElement);
    if (desc.length > MAX_SLOTS) return false;
    for (const d of desc) {
      if (d.tagName === 'BR' || d.tagName === 'IMG') continue;
      const disp = getComputedStyle(d).display;
      if (!INLINE_DISPLAY.has(disp)) return false;
    }
    return true;
  }

  function collectSlots(el) {
    /** @type {Array<{node: Text, orig: string, keep?: boolean}>} */
    const slots = [];
    const brs = [];
    let hasAnchor = false;
    const walk = (parent, keep) => {
      for (let c = parent.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) {
          if (c.nodeValue.trim() || c.nodeValue.includes(' ')) {
            const slot = { node: c, orig: origOf(c) };
            if (keep) slot.keep = true;
            slots.push(slot);
          }
        } else if (c.nodeType === 1) {
          if (c.tagName === 'BR') { brs.push(slots.length); continue; }
          if (c.tagName === 'IMG' || c.tagName === 'SVG') continue;
          if (c.tagName === 'BUTTON') { hasAnchor = true; continue; }
          if (c.tagName === 'SCRIPT' || c.tagName === 'STYLE') { hasAnchor = true; continue; }
          const keepChild = keep || c.tagName === 'CODE' || c.tagName === 'KBD' || c.tagName === 'A';
          walk(c, keepChild);
        }
      }
    };
    walk(el, false);
    return { slots, brs, hasAnchor };
  }

  /** @type {WeakMap<Text, string>} 折叠时记录每个 slot 的原始文本（未折叠的 keep slot 无需记） */
  const slotOrig = new WeakMap();
  /** @type {WeakMap<Element, {joined: string, at: number}>} 流式渲染稳定性检查 */
  const seenJoin = new WeakMap();

  function origOf(node) {
    const st = textState.get(node);
    if (st) return st.orig;
    const so = slotOrig.get(node);
    if (so !== undefined) return so;
    return node.nodeValue;
  }

  function joinedFromSlots(el) {
    // 文本节点优先用「原文」（可能已被单节点翻译或折叠过），元素边界补空格（span 拆词的情况）
    let out = '';
    const walk = (parent, isRoot) => {
      for (let c = parent.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) {
          const v = origOf(c);
          if (!v) continue;
          const needSpace = out && !/\s$/.test(out) && !/^\s/.test(v) && !isRoot && out.slice(-1) !== '-';
          out += needSpace ? ' ' + v : v;
        } else if (c.nodeType === 1) {
          if (c.tagName === 'BR') { out += ' '; continue; }
          walk(c, false);
        }
      }
    };
    walk(el, true);
    return out;
  }

  /** 统计某文本节点因「等待渲染稳定」被推迟的次数；超过上限就强制按当前状态处理 */
  const pendingCount = new WeakMap();
  function bumpPending(node) {
    const n = (pendingCount.get(node) || 0) + 1;
    pendingCount.set(node, n);
    return n;
  }

  function tryCollapse(textNode, opts = {}) {
    const shouldRecord = opts.recordMissing !== false;
    const force = opts.force === true || (pendingCount.get(textNode) || 0) >= 1;
    let el = textNode.parentElement;
    if (!el) return false;
    if (excludedElement(el)) return false;
    // 快速剪枝：父元素只有这一段文本时不可能构成拆句
    if (el.childNodes.length === 1 && el.children.length === 0) {
      const p = el.parentElement;
      if (!p) return false;
      let chunks = 0;
      for (const c of p.childNodes) {
        if (c.nodeType === 3 && c.nodeValue.trim()) chunks++;
        else if (c.nodeType === 1) chunks++;
      }
      if (chunks <= 1) return false;
    }
    // 向上找到第一个「纯行内子节点 + 多段文本」的元素，最多爬 4 层
    let target = null;
    let cur = el;
    for (let i = 0; i < 5 && cur && cur !== document.body; i++, cur = cur.parentElement) {
      if (excludedElement(cur)) break;
      if (cur.children.length === 0 && cur.childNodes.length < 2) continue;
      if (!isInlineOnly(cur)) continue;
      const { slots, brs, hasAnchor } = collectSlots(cur);
      if (hasAnchor) continue;
      if (slots.length < 2) continue;
      // 只允许「可写且含英文」的 slot 至少一个
      if (!slots.some((s) => !s.keep && /[A-Za-z]{2,}/.test(s.node.nodeValue))) continue;
      // 带链接/行内代码的分组（keep slot）默认不折叠，除非是拆词动画句（allowKeep）
      if (!opts.allowKeep && slots.some((s) => s.keep)) continue;
      const rawJoined = joinedFromSlots(cur);
      const joined = normalize(rawJoined);
      if (joined.length < 3 || joined.length > MAX_JOIN_LEN) continue;
      // 流式渲染：句子的 span 是逐个到达的，等它 150ms 不再变化再折叠，避免先用半句命中短片段的词条
      const now = Date.now();
      const prev = seenJoin.get(cur);
      if (!force && (!prev || prev.joined !== joined)) {
        seenJoin.set(cur, { joined, at: now });
        recheckTimers.push(setTimeout(() => { if (textNode.isConnected) handleText(textNode); }, 220));
        return 'pending';
      }
      if (!force && now - prev.at < 120) {
        recheckTimers.push(setTimeout(() => { if (textNode.isConnected) handleText(textNode); }, 180));
        return 'pending';
      }
      target = { el: cur, slots, brs, joined, rawJoined };
      // 找到最贴近的（最小的）候选就停
      const hit = dict.lookup(joined, { fuzzy: settings.fuzzy !== false });
      if (hit) { applyCollapse(target, hit); return true; }
    }
    if (target && shouldRecord) {
      // 能折叠但词典没命中：记录整句漏译，便于补充词条
      recordMissing(target.joined);
    }
    return false;
  }

  function splitByBr(zh, brCount) {
    if (brCount < 1) return [zh];
    if (brCount === 1) {
      const mid = zh.length / 2;
      let best = -1;
      let bestDist = 1e9;
      // 优先在中文标点处断行（中文语感）
      for (let i = 1; i < zh.length - 1; i++) {
        if ('，。；：、'.includes(zh[i])) {
          const d = Math.abs(i - mid);
          if (d < bestDist) { bestDist = d; best = i; }
        }
      }
      if (best > 0) return [zh.slice(0, best + 1).trim(), zh.slice(best + 1).trim()];
      // 退而求其次：空格
      for (let i = 0; i < zh.length; i++) {
        if (zh[i] === ' ' && Math.abs(i - mid) < bestDist) { bestDist = Math.abs(i - mid); best = i; }
      }
      if (best > 0) return [zh.slice(0, best).trim(), zh.slice(best + 1).trim()];
      return [zh, ''];
    }
    return [zh];
  }

  /** 元素是否处于「已折叠且内容未被替换」状态；被 React 重建后自动作废旧记录 */
  function isCollapsed(el) {
    const w = wrapState.get(el);
    if (!w) return false;
    if (w.items.length && !w.items[0][0].isConnected) {
      wrapState.delete(el);
      wrapStates.delete(el);
      return false;
    }
    return true;
  }

  function applyCollapse({ el, slots, brs, joined, rawJoined }, hit) {
    const prev = wrapState.get(el);
    const zh = fitPunct(hit.zh, rawJoined || joined);
    if (prev && prev.out === zh) return;
    let pieces;
    if (settings.mode === 'bi') {
      pieces = [joined.trim() + '（' + zh + '）'];
    } else {
      pieces = splitByBr(zh, brs.length);
    }
    const items = [];
    // 只往「非 keep」的 slot 里写（code/kbd 里的原文保留，当作行内代码标签）
    const writable = slots.map((s, i) => (s.keep ? -1 : i)).filter((i) => i >= 0);
    const firstSlot = writable.length ? writable[0] : -1;
    const afterBrSlot = brs.length ? (writable.find((i) => i >= brs[0]) ?? -1) : -1;
    for (let i = 0; i < slots.length; i++) {
      if (slots[i].keep) continue;
      let val = '';
      if (i === firstSlot) val = pieces[0];
      else if (afterBrSlot >= 0 && i === afterBrSlot) val = pieces[1] ?? '';
      items.push([slots[i].node, slots[i].orig]);
      slots[i].node.nodeValue = val;
    }
    for (const s of slots) if (slotOrig.get(s.node) === undefined) slotOrig.set(s.node, s.orig);
    const out = zh;
    wrapState.set(el, { items, out });
    wrapStates.add(el);
    state.stats.collapsed++;
    if (hit.kind === 'fuzzy') state.stats.fuzzy++;
  }

  // ---------- 属性 ----------
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  function collectAttributes(root) {
    const scope = root.nodeType === 1 ? root : (root.documentElement || root);
    if (!scope.querySelectorAll) return;
    const els = [];
    if (scope.nodeType === 1 && scope.matches('[placeholder],[title],[aria-label],[alt]')) els.push(scope);
    for (const el of scope.querySelectorAll('[placeholder],[title],[aria-label],[alt]')) els.push(el);
    for (const el of els) {
      if (el.id === 'fb-zh-root') continue;
      if (el.matches && el.matches('[data-fb-zh-skip], .notranslate, [translate="no"]')) continue;
      // 元素本身是 textarea / code 之类（被排除翻译文本）时，仍要翻它的 placeholder/title/aria-label；
      // 只有祖先被排除才跳过
      const anc = el.closest ? el.closest(EXCLUDE_SELECTOR) : null;
      if (anc && anc !== el) continue;
      for (const a of ATTRS) {
        const v = el.getAttribute(a);
        if (!v) continue;
        const trimmed = v.trim();
        if (!trimmed || hasCJK(trimmed) || !hasWords(trimmed)) continue;
        const hit = dict.lookup(trimmed, { fuzzy: settings.fuzzy !== false });
        if (!hit) { recordMissing(trimmed); continue; }
        let map = attrState.get(el);
        if (!map) attrState.set(el, (map = new Map()));
        const cur = map.get(a);
        if (cur && cur.out === v) continue;
        const zh = fitPunct(hit.zh, trimmed);
        const out = settings.mode === 'bi' ? `${trimmed}（${zh}）` : zh;
        el.setAttribute(a, out);
        map.set(a, { orig: v, out });
        state.stats.attrs++;
      }
    }
  }

  // ---------- 漏译收集 ----------
  function recordMissing(s) {
    if (!looksTranslatable(s)) return;
    if (state.missing.size >= MAX_MISSING) return;
    const k = s.toLowerCase();
    const cur = state.missing.get(k);
    if (cur) { cur.n++; return; }
    state.missing.set(k, { s, n: 1, p: location.pathname });
    state.missingDirty = true;
  }

  function persistMissingSoon() {
    state.missingDirty = false;
    if (state.missingTimer) return;
    state.missingTimer = setTimeout(() => {
      state.missingTimer = 0;
      saveMissing();
    }, 1500);
  }

  function saveMissing() {
    try {
      const arr = [...state.missing.values()].sort((a, b) => b.n - a.n);
      host.storage.set(storageKey + '.missing', JSON.stringify(arr));
    } catch { /* 忽略存储配额错误 */ }
  }

  function loadMissing() {
    try {
      const raw = host.storage.get(storageKey + '.missing', '');
      const arr = typeof raw === 'string' && raw ? JSON.parse(raw) : raw;
      if (Array.isArray(arr)) for (const it of arr) if (it && it.s) state.missing.set(it.s.toLowerCase(), it);
    } catch { /* ignore */ }
  }

  // ---------- 还原 / 模式 ----------
  function restoreAll() {
    state.stats.nodes = 0; state.stats.collapsed = 0; state.stats.attrs = 0; state.stats.fuzzy = 0;
    eachText(document.body, (t) => {
      const st = textState.get(t);
      if (st) { t.nodeValue = st.orig; textState.delete(t); }
    });
    for (const el of [...wrapStates]) {
      const w = wrapState.get(el);
      if (!w) continue;
      for (const [node, orig] of w.items) node.nodeValue = orig;
      wrapState.delete(el);
    }
    wrapStates.clear();
    for (const el of document.querySelectorAll('[placeholder],[title],[aria-label],[alt]')) {
      const map = attrState.get(el);
      if (!map) continue;
      for (const [a, { orig }] of map) el.setAttribute(a, orig);
      attrState.delete(el);
    }
    if (document.title !== state.origTitle) document.title = state.origTitle;
  }
  // 记录 wrap 的元素（WeakMap 不能遍历）
  const wrapStates = new Set();

  function applyMode() {
    if (settings.mode === 'off') {
      restoreAll();
      document.documentElement.lang = state.origLang;
      return;
    }
    document.documentElement.lang = 'zh-CN';
    // 标题
    const t = document.title;
    if (t && !hasCJK(t)) {
      const hit = dict.lookup(t, { fuzzy: false });
      if (hit) document.title = hit.zh;
    }
    enqueue(document.body);
  }

  // ---------- 观察 ----------
  function onMutations(records) {
    if (!state.running || settings.mode === 'off' || isExcludedPath()) return;
    let dirty = false;
    for (const r of records) {
      if (r.type === 'childList') {
        for (const n of r.addedNodes) {
          if (n.nodeType === 3) { queue.add(n); dirty = true; }
          else if (n.nodeType === 1) {
            if (!excludedElement(n) && n.id !== 'fb-zh-root') { queue.add(n); dirty = true; }
          }
        }
        // 折叠块被 React 重渲染：旧节点可能已被替换，重新处理父元素
        if (r.target && r.target.nodeType === 1 && !excludedElement(r.target) && !hasCJK(r.target.textContent || '')) {
          queue.add(r.target); dirty = true;
        }
      } else if (r.type === 'characterData') {
        if (!hasCJK(r.target.nodeValue || '')) { queue.add(r.target); dirty = true; }
      } else if (r.type === 'attributes') {
        if (r.target && r.target.nodeType === 1) { queue.add(r.target); dirty = true; }
      }
    }
    if (dirty) schedule();
  }

  function start() {
    if (state.running) return;
    state.running = true;
    loadMissing();
    state.origLang = document.documentElement.getAttribute('lang') || 'en';
    state.origTitle = document.title;
    if (!state.observer) {
      state.observer = new MutationObserver(onMutations);
    }
    state.observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS,
    });
    applyMode();
  }

  function stop() {
    state.running = false;
    if (state.observer) state.observer.disconnect();
    for (const id of recheckTimers) clearTimeout(id);
    recheckTimers.length = 0;
    restoreAll();
    document.documentElement.lang = state.origLang;
  }

  function setMode(mode) {
    settings.mode = mode;
    if (mode === 'off') {
      if (state.observer) state.observer.disconnect();
      restoreAll();
      document.documentElement.lang = state.origLang;
      return;
    }
    if (!state.running) { start(); return; }
    restoreAll();
    state.observer.disconnect();
    state.observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS,
    });
    applyMode();
  }

  function rescan() {
    if (settings.mode === 'off') return;
    restoreAll();
    enqueue(document.body);
  }

  function exportMissing() {
    const arr = [...state.missing.values()].sort((a, b) => b.n - a.n);
    return JSON.stringify(arr, null, 1);
  }

  function missingAsObject() {
    const obj = {};
    for (const { s } of [...state.missing.values()].sort((a, b) => b.n - a.n)) obj[s] = '';
    return obj;
  }

  function clearMissing() {
    state.missing.clear();
    host.storage.set(storageKey + '.missing', '[]');
  }

  return {
    start, stop, setMode, rescan, exportMissing, missingAsObject, clearMissing, saveMissing,
    get stats() { return { ...state.stats, missing: state.missing.size, dict: dict.size }; },
    setDict(next) { dict = next; rescan(); },
    get dict() { return dict; },
    _applyCollapse: applyCollapse,
    _wrapStates: wrapStates,
    _debug: { tryCollapse, isInlineOnly, collectSlots, joinedFromSlots, handleText },
    version,
    host,
  };
}
