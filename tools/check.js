#!/usr/bin/env node
// Checks the built site: internal links and assets resolve, nothing private leaked.
// Public mailing-list archive URLs (mail-archive.com) contain a list address and are allowed as sources.
// Usage: node tools/check.js            (offline checks)
//        node tools/check.js --links    (also request every external link)
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'docs');
const pages = fs.readdirSync(OUT).filter(f => f.endsWith('.html'));
let bad = 0; const ext = new Map();
const FORBIDDEN = [/[A-Z]:[\\]/,/data\/sessions/i, /drive\.google\.com/i, /\b06\d[ \/-]?\d{2,3}[ \/-]?\d{2}[ \/-]?\d{2,3}\b/, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, /\+381/, /whatsapp/i, /localhost|127\.0\.0\.1/];
for (const f of pages) {
  const html = fs.readFileSync(path.join(OUT, f), 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  const dup = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]).filter((v, i, a) => a.indexOf(v) !== i);
  if (dup.length) { bad++; console.log('DUPLICATE ID', f, dup.join(',')); }
  for (const re of FORBIDDEN) { const m = html.replace(/<script[^>]*src=[^>]*><\/script>/g, '').replace(/https:\/\/www\.mail-archive\.com\/[^"]+/g, '').match(re); if (m) { bad++; console.log('PRIVATE?', f, JSON.stringify(m[0])); } }
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1].replace(/&amp;/g, '&');
    if (/^https?:/.test(u)) { if (!ext.has(u)) ext.set(u, new Set()); ext.get(u).add(f); continue; }
    if (/^(mailto:|data:)/.test(u)) continue;
    const [p, hash] = u.split('#');
    if (p) { if (!fs.existsSync(path.join(OUT, p))) { bad++; console.log('MISSING', f, '->', u); continue; } }
    if (hash) { const target = p ? fs.readFileSync(path.join(OUT, p), 'utf8') : html; if (!new RegExp('[ ]id="' + hash + '"').test(target)) { bad++; console.log('MISSING ANCHOR', f, '->', u); } }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(m[0])) { bad++; console.log('IMG WITHOUT ALT', f); }
}
console.log(`${pages.length} pages, ${ext.size} distinct external links, ${bad} problem(s) offline`);
if (!process.argv.includes('--links')) process.exit(bad ? 1 : 0);
(async () => {
  const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
  const urls = [...ext.keys()].filter(u => !/tile\.openstreetmap\.org/.test(u)); const res = [];
  async function one(u) {
    for (const method of ['HEAD', 'GET']) {
      try {
        const r = await fetch(u, { method, redirect: 'follow', headers: { 'User-Agent': UA, 'Accept': 'text/html,*/*', 'Accept-Language': 'en,sr;q=0.8' }, signal: AbortSignal.timeout(20000) });
        if (r.status < 400 || method === 'GET') return r.status; 
      } catch (e) { if (method === 'GET') return 'ERR ' + (e.cause && e.cause.code || e.name); }
    }
  }
  let i = 0; await Promise.all(Array.from({ length: 6 }, async () => { while (i < urls.length) { const u = urls[i++]; res.push([await one(u), u]); } }));
  res.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
  const ok = res.filter(r => r[0] === 200).length;
  for (const [s, u] of res) if (s !== 200) console.log(s, u, '  <-', [...ext.get(u)].join(','));
  console.log(`external: ${ok}/${res.length} returned 200`);
})();
