// 合并 work/tr-*.json 翻译分片 → src/dict/zh.json（界面+营销）与 src/dict/docs.json（文档目录/标题）
// 归一化后撞键时保留先出现的译文，并列出冲突。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lookupKey } from '../src/core/normalize.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workDir = path.join(root, 'work');

const parts = fs.readdirSync(workDir).filter((f) => /^tr-.*\.json$/.test(f));
// 优先级：a1(公共导航/首页) > split(拆词整句) > 其余按文件名
const order = (f) => (f === 'tr-a1.json' ? 0 : f === 'tr-split.json' ? 1 : f === 'tr-fix.json' ? 2 : f === 'tr-docs.json' ? 9 : 5);
parts.sort((a, b) => order(a) - order(b) || a.localeCompare(b));

const merged = new Map();       // normalizedKey -> {en, zh, from}
const conflicts = [];
let docsCount = 0;
const docs = {};

for (const f of parts) {
  const data = JSON.parse(fs.readFileSync(path.join(workDir, f), 'utf8'));
  let n = 0;
  for (const [en, zh0] of Object.entries(data)) {
    const zh = String(zh0).trim();
    if (!en.trim() || !zh) continue;
    if (/^tr-docs/.test(f) || f === 'tr-docs.json') {
      docs[en] = zh; docsCount++; n++; continue;
    }
    const k = lookupKey(en);
    if (!k) continue;
    const prev = merged.get(k);
    if (prev) {
      if (prev.zh !== zh) conflicts.push({ key: k, keep: prev.zh, from: prev.from, drop: zh, dropFrom: f });
      continue;
    }
    merged.set(k, { en, zh, from: f });
    n++;
  }
  console.log(`${f}: ${n} entries`);
}

const out = {};
for (const { en, zh } of [...merged.values()].sort((a, b) => a.en.localeCompare(b.en))) out[en] = zh;
fs.writeFileSync(path.join(root, 'src/dict/zh.json'), JSON.stringify(out) + '\n', 'utf8');
fs.writeFileSync(path.join(root, 'src/dict/docs.json'), JSON.stringify(docs) + '\n', 'utf8');
console.log(`merged zh.json: ${Object.keys(out).length} entries; docs.json: ${docsCount} entries`);
if (conflicts.length) {
  console.log(`\n${conflicts.length} normalized-key conflicts (kept first):`);
  for (const c of conflicts.slice(0, 40)) console.log(`  [${c.key}] keep "${c.keep}" (${c.from}) / drop "${c.drop}" (${c.dropFrom})`);
}
