// 构建油猴单文件：esbuild 打包 core + dict -> dist/freebuff-zh.user.js（含 UserScript 头部）
import { build, context } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const header = fs.readFileSync(path.join(root, 'src/entry/header.txt'), 'utf8').replaceAll('__VERSION__', pkg.version);

const options = {
  absWorkingDir: root,
  entryPoints: ['src/entry/userscript.js'],
  bundle: true,
  format: 'iife',
  target: ['chrome100', 'firefox102', 'safari15'],
  outfile: process.env.FB_MIN ? 'dist/freebuff-zh.min.user.js' : 'dist/freebuff-zh.user.js',
  charset: 'utf8',
  minify: !!process.env.FB_MIN,
  legalComments: 'none',
  banner: { js: header },
  define: { __FB_VERSION__: JSON.stringify(pkg.version) },
  logLevel: 'info',
};

if (process.argv.includes('--watch')) {
  const ctx = await context(options);
  await ctx.watch();
  console.log('watching...');
} else {
  await build(options);
  const out = path.join(root, process.env.FB_MIN ? 'dist/freebuff-zh.min.user.js' : 'dist/freebuff-zh.user.js');
  const kb = (fs.statSync(out).size / 1024).toFixed(1);
  console.log(`built ${path.basename(out)} (${kb} KB)`);
}
