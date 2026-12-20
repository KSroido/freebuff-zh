// 纯函数工具：无宿主依赖（不碰 chrome.* / GM_*），可直接复用到 WXT 扩展与油猴脚本。

const CJK = /[\u3400-\u9fff\uf900-\ufaff]/;

/**
 * 归一化：用于查表前的键比较。
 * 目标：吞掉排版级差异（弯直引号、省略号、连字符、NBSP、多空格、尾随标点、大小写），
 * 让「站点把 ’ 改成 ' 或改了个句号」这种改动不会导致失配。
 */
export function normalize(input) {
  if (!input) return '';
  let s = String(input);
  // 零宽字符 / 不间断空格 / 各类窄空格 → 普通空格
  s = s.replace(/[\u00A0\u2000-\u200B\u202F\u205F\u3000\uFEFF]/g, ' ');
  // 引号统一
  s = s.replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'");
  s = s.replace(/[\u201C\u201D\u201E\u2033]/g, '"');
  // 省略号、破折号
  s = s.replace(/\u2026/g, '...');
  s = s.replace(/[\u2010-\u2015\u2212]/g, '-');
  // 空白规整
  s = s.replace(/\s+/g, ' ');
  // 标点前的空格去掉、括号后的空格去掉
  s = s.replace(/\s+([,.;:!?)\]])/g, '$1');
  s = s.replace(/([(\[])\s+/g, '$1');
  s = s.trim();
  // 尾随的句末标点不参与比较（只去单个句号/问号/冒号；省略号 ... 保留，避免和带省略号的词条撞键）
  s = s.replace(/(?<!\.)[.!?:]+$/, '').trim();
  return s;
}

/** 查表用的键：小写化 + 归一化 */
export function lookupKey(input) {
  return normalize(input).toLowerCase();
}

/** 是否含有可翻译的自然语言（至少两个拉丁字母或含中文） */
export function hasWords(s) {
  return /[A-Za-z]{2,}/.test(s);
}

export function hasCJK(s) {
  return CJK.test(s);
}

/** 代码味 / 标识符 / 纯数字等不该进词典的串 */
const CODEISH = new RegExp(
  [
    '[{}<>=\\`$\\\\]',                      // 代码符号
    '=>',                                   // 箭头函数
    '\\b(const|let|var|await|async|import|export|function|return|class|void|true|false|null|undefined|npm|npx|bun|pnpm|yarn|cd|git|curl|brew|winget|sudo|chmod)\\b',
    '\\.(ts|tsx|js|jsx|mjs|cjs|json|css|scss|html|md|sh|yml|yaml|py|go|rs|rb|java|txt|env|lock)\\b',
    '@[\\w-]+\\.\\w+',                       // 邮箱/域名
    '://',                                  // URL
    '\\b[a-z]+[A-Z][A-Za-z]+\\b',           // camelCase
    '\\b[A-Z][a-z]+[A-Z][A-Za-z]+\\b',      // PascalCase
    '^\\s*[-/+#]{2,}',
    '^[\\d\\s.,:%$€£¥/+-]+$',               // 纯数字/金额/比例
  ].join('|')
);

export function isCodeish(s) {
  if (!s) return true;
  if (CODEISH.test(s)) return true;
  if (/^[A-Z0-9]{1,3}$/.test(s.trim())) return true;      // 缩写 / 首字母（AI 这类不进词典，保持原文）
  return false;
}

/** 是否值得收录进词典候选（漏译收集器用） */
export function looksTranslatable(raw) {
  const s = raw.trim();
  if (s.length < 3 || s.length > 400) return false;
  if (hasCJK(s)) return false;
  if (!hasWords(s)) return false;
  if (isCodeish(s)) return false;
  // 只有一两个单词且全大写的，多半是标签/缩写
  if (/^[A-Z][A-Z.\s/&-]+$/.test(s) && s.replace(/[^A-Z]/g, '').length < 6) return false;
  // 全小写单词（句子被拆词动画切开后的碎片，如 "clock"、"expiry"）不当作漏译，整句 key 另行处理
  if (/^[a-z]+[,.;:!?]?$/.test(s)) return false;
  return true;
}

/** 把一串文本切成小写词元，供模糊匹配用 */
export function tokenize(s) {
  return normalize(s).toLowerCase().split(/[^a-z0-9']+/).filter(Boolean);
}
