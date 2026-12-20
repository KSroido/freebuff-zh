
const en = new Intl.DisplayNames(['en'], {type:'region'});
const zh = new Intl.DisplayNames(['zh-Hans'], {type:'region'});
const out = {};
for (let a=65; a<=90; a++) for (let b=65; b<=90; b++) {
  const code = String.fromCharCode(a)+String.fromCharCode(b);
  try {
    const e = en.of(code), z = zh.of(code);
    if (!e || e === code || !z || z === code) continue;
    out[e] = z;
  } catch {}
}
console.log(JSON.stringify(out));
