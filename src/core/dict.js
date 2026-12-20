// 词典：精确匹配 → 变量句正则 → 长句模糊兜底
import { normalize, lookupKey, tokenize } from './normalize.js';

export function createDict({ entries = {}, rules = [] } = {}) {
  /** @type {Map<string, {zh: string, en: string}>} */
  const exact = new Map();
  for (const [en, zh] of Object.entries(entries)) {
    if (!en || !zh) continue;
    const k = lookupKey(en);
    if (!k || exact.has(k)) continue;       // 归一化后撞键的保留第一条
    exact.set(k, { zh, en });
  }

  const compiledRules = rules
    .filter((r) => r && r.re && r.to)
    .map((r) => ({ re: new RegExp(r.re, r.flags || ''), to: r.to }));

  // 长句模糊索引（只在启用 fuzzy 且精确/规则都未命中时使用）
  const FUZZY_MIN_LEN = 24;
  const fuzzyRows = [];            // {key, tokens:Set, en, zh}
  const inverted = new Map();      // token -> number[]
  for (const [k, v] of exact) {
    if (k.length < FUZZY_MIN_LEN) continue;
    const toks = tokenize(v.en);
    if (toks.length < 4) continue;
    const set = new Set(toks);
    const id = fuzzyRows.length;
    fuzzyRows.push({ key: k, toks: set, en: v.en, zh: v.zh });
    for (const t of set) {
      if (t.length < 3) continue;
      let arr = inverted.get(t);
      if (!arr) inverted.set(t, (arr = []));
      arr.push(id);
    }
  }

  function fuzzyLookup(raw) {
    if (!fuzzyRows.length) return null;
    const s = normalize(raw);
    if (s.length < FUZZY_MIN_LEN) return null;
    const toks = tokenize(s);
    if (toks.length < 4) return null;
    const uniq = new Set(toks);
    const hits = new Map();
    for (const t of uniq) {
      const arr = inverted.get(t);
      if (!arr) continue;
      for (const id of arr) hits.set(id, (hits.get(id) || 0) + 1);
    }
    let best = null;
    for (const [id, inter] of hits) {
      if (inter < 4) continue;
      const row = fuzzyRows[id];
      const union = uniq.size + row.toks.size - inter;
      const score = inter / union;
      if (score < 0.72) continue;
      const ratio = s.length / Math.max(1, row.key.length);
      if (ratio < 0.6 || ratio > 1.7) continue;
      if (!best || score > best.score) best = { row, score };
    }
    if (!best) return null;
    return { zh: best.row.zh, en: best.row.en, kind: 'fuzzy', score: +best.score.toFixed(2) };
  }

  /**
   * @param {string} raw 页面上的原文
   * @param {{fuzzy?: boolean}} opts
   */
  function lookup(raw, opts = {}) {
    if (!raw) return null;
    const key = lookupKey(raw);
    if (!key) return null;
    const hit = exact.get(key);
    if (hit) return { zh: hit.zh, en: hit.en, kind: 'exact' };
    if (compiledRules.length) {
      const n = normalize(raw);
      const rawTrim = String(raw).replace(/\s+/g, ' ').trim();
      for (const r of compiledRules) {
        const cand = r.re.test(n) ? n : (r.re.test(rawTrim) ? rawTrim : null);
        if (cand !== null) return { zh: cand.replace(r.re, r.to), en: raw, kind: 'rule' };
      }
    }
    if (opts.fuzzy !== false) return fuzzyLookup(raw);
    return null;
  }

  return { lookup, size: exact.size, ruleCount: compiledRules.length, fuzzyCount: fuzzyRows.length };
}
