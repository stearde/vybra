// Builds the published site into site/: the same pages with their script wrapped and minified (every name shortened)
// and their CSS and markup compacted, so the source isn't served readable. The repo itself stays the source; nothing here is edited.
// Usage: node scripts/build-site.mjs   (then: npx wrangler pages deploy site --project-name vybra)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), out = join(root, 'site');
const esbuild = (code, args) => {
  const r = spawnSync('npx', ['--yes', 'esbuild@0.25.12', '--log-level=error', ...args], { input: code, encoding: 'utf8', maxBuffer: 64 << 20 });
  if (r.status !== 0) throw new Error(r.stderr || 'esbuild failed');
  return r.stdout.trim();
};
const page = file => {
  let html = readFileSync(join(root, file), 'utf8');
  const one = (re, what) => { const m = html.match(re); if (!m || html.match(new RegExp(re, 'g')).length !== 1) throw new Error(`${file}: expected one ${what}`); return m; };
  const [s0, css] = one(/<style>([\s\S]*?)<\/style>/, '<style>'), [j0, js] = one(/<script>([\s\S]*?)<\/script>/, '<script>');
  // the page's script runs inside a function: every top-level name can be shortened too
  const min = esbuild(js, ['--loader=js', '--format=iife', '--minify', '--target=es2022', '--legal-comments=none']);
  // the markup is compacted first, then the code goes back in untouched (a shader's line breaks matter)
  html = html.replace(s0, '\u0001').replace(j0, '\u0002').replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '> <').replace(/\n\s*/g, ' ');
  html = html.replace('\u0001', () => `<style>${esbuild(css, ['--loader=css', '--minify'])}</style>`).replace('\u0002', () => `<script>${min}</script>`);
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), html);
  return [file, html.length];
};

rmSync(out, { recursive: true, force: true });
const sizes = ['index.html', 'stage/index.html'].map(page);
cpSync(join(root, 'fonts'), join(out, 'fonts'), { recursive: true });
// Cloudflare Pages: no sniffing, no referrer to other sites; the microphone for this site only, never inside other sites' frames
writeFileSync(join(out, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: microphone=(self), camera=()
  X-Frame-Options: SAMEORIGIN
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`);
console.log(sizes.map(([f, n]) => `${f} ${(n / 1024).toFixed(0)} KB`).join(', '));
