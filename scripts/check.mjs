// 词典体检：JSON 合法、空值、未含中文的译文、归一化撞键、重复 key、与候选清单的覆盖率
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lookupKey, normalize } from '../src/core/normalize.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));

const zh = read('src/dict/zh.json');
const docs = read('src/dict/docs.json');
const rules = read('src/dict/rules.json');
let fail = 0;

function audit(name, obj) {
  const seen = new Map();
  const noCJK = [];
  const empty = [];
  const dups = [];
  for (const [en, val] of Object.entries(obj)) {
    if (!val || !String(val).trim()) { empty.push(en); continue; }
    if (!/[\u3400-\u9fff\u3000-\u303f\uff00-\uffef]/.test(val)) noCJK.push(`${en} => ${val}`);
    const k = lookupKey(en);
    if (seen.has(k)) dups.push(`${k} | "${seen.get(k)}" vs "${val}"`);
    seen.set(k, val);
  }
  console.log(`\n[${name}] keys=${Object.keys(obj).length} 归一化后唯一=${seen.size}`);
  if (empty.length) { fail++; console.log('  空译文:', empty.slice(0, 10)); }
  if (noCJK.length) { fail++; console.log(`  不含中文的译文 (${noCJK.length}):`, noCJK.slice(0, 10)); }
  if (dups.length) { console.log(`  归一化后重复 (${dups.length}):`, dups.slice(0, 10)); }
}

audit('zh.json', zh);
audit('docs.json', docs);

// 规则编译检查
for (const r of rules) { try { new RegExp(r.re); } catch (e) { fail++; console.log('正则错误:', r.re, e.message); } }
console.log(`rules=${rules.length}`);

// 与候选清单对比（覆盖率）
const workDir = path.join(root, 'work');
if (fs.existsSync(workDir)) {
  const all = new Set([...Object.keys(zh), ...Object.keys(docs)]);
  const keys = new Set([...all].map(lookupKey));
  let total = 0, covered = 0;
  const cands = fs.readdirSync(workDir).filter((f) => f.startsWith('cand-') && f.endsWith('.json'));
  for (const f of cands) {
    const arr = read(`work/${f}`);
    let c = 0;
    for (const s of arr) { total++; if (keys.has(lookupKey(s))) { c++; covered++; } }
    console.log(`  ${f}: ${c}/${arr.length} 已覆盖 (${Math.round(c / arr.length * 100)}%)`);
  }
  console.log(`候选总覆盖率: ${covered}/${total} (${Math.round(covered / total * 100)}%)`);
}

if (fail) { console.error('\n检查未通过'); process.exit(1); }
console.log('\nOK');
