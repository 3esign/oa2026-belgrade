#!/usr/bin/env node
// Static site generator for "Heritage in Dispute: Reimagining Belgrade".
// No dependencies. Usage: node build.js  ->  writes ./docs
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'docs');
const CHECKED = '3 December 2026';

const photos = require('./content/photos.json');
const sites = ['topovske-supe', 'generalstab', 'hipodrom', 'stara-secerana', 'hala-1'].map(s => require('./content/sites/' + s));
const pages = require('./content/pages');

const esc = s => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attr = esc;
const text = s => String(s).replace(/<[^>]+>/g, '');

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}

function credit(key) {
  const p = photos[key];
  if (!p) throw new Error('Unknown photo: ' + key);
  return `Photo: ${esc(p.author)}, <a href="${attr(p.licenseUrl)}" rel="license noopener">${esc(p.license)}</a>, via <a href="${attr(p.source)}" rel="noopener">Wikimedia Commons</a>`;
}
function img(key, alt, extra = '') {
  const p = photos[key];
  return `<img src="assets/img/${p.file}" width="${p.w}" height="${p.h}" alt="${attr(alt)}" ${extra}>`;
}
function figure(f) {
  return `<figure>${img(f.photo, f.alt, 'loading="lazy" decoding="async"')}<figcaption>${f.caption} ${credit(f.photo)}.</figcaption></figure>`;
}

const NAV = [['index.html#sites', 'Sites'], ['index.html#map', 'Map'], ['context.html', 'Context'], ['workshop.html', 'Workshop'], ['about.html', 'Sources &amp; credits']];

function layout({ file, title, desc, body, accent, current, ogImage, scripts = '' }) {
  const nav = NAV.map(([href, label]) => `<a href="${href}"${current === href ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const siteLinks = sites.map(s => `<li><a href="${s.slug}.html">${s.n} ${esc(s.name)}</a></li>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${attr(desc)}">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:type" content="website">
<meta property="og:image" content="assets/img/${ogImage || 'og.jpg'}">
<meta name="theme-color" content="#1b1e21">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/fraunces-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/style.css">
${accent ? `<style>:root{--accent:${accent}}</style>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="mark" href="index.html">OA2026 <span>·</span> Belgrade</a>
<nav class="nav" aria-label="Main">${nav}</nav>
<a class="studio-link" href="https://3esign.github.io/oa2026-studio/studio/" title="Interactive studio: map, timeline and comparison, with a source for every claim">Studio <span aria-hidden="true">↗</span></a>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="wrap">
<div class="cols">
<div>
<h2>About this guide</h2>
<p>A field companion to the OA2026 International Workshop “Heritage Conservation and Modern Adaptations”, Belgrade, 2–7 December 2026. Compiled by Semir Poturak, Union Nikola Tesla University, for the workshop’s second layer, Technology and Materials.</p>
<p>The research was assembled with AI assistance from public sources and then checked against them. It is a starting point for your own work, not a citation. Facts were last checked on ${CHECKED}.</p>
</div>
<div>
<h2>Sites</h2>
<ul>${siteLinks}</ul>
</div>
<div>
<h2>More</h2>
<ul>
<li><a href="context.html">Context: Belgrade, December 2026</a></li>
<li><a href="workshop.html">The workshop and its method</a></li>
<li><a href="about.html">Sources, photo credits, licences</a></li>
</ul>
</div>
</div>
<p class="fine">Workshop framework (ASD and MsF): Hyun Soo Kim, Jeju National University. Photographs are credited on each page and keep their own licences. Map data © OpenStreetMap contributors. This guide takes no side in the disputes it describes.</p>
</div></footer>
${scripts}
</body>
</html>
`;
}

/* ------------------------------------------------------------------ site page */
function sitePage(s, i) {
  const prev = sites[(i + sites.length - 1) % sites.length], next = sites[(i + 1) % sites.length];
  const [lat, lon] = s.coords;
  const secs = [['today', 'Today']];
  secs.push(['history', 'History']);
  if (s.dispute && s.dispute.length) secs.push(['dispute', 'Dispute']);
  secs.push(['fabric', 'Fabric'], ['layers', 'Four layers'], ['precedents', 'Precedents'], ['care', 'Handle with care'], ['whatif', 'What if I am…?'], ['open', 'Not confirmed'], ['sources', 'Sources']);
  const tl = rows => `<ol class="tl">${rows.map(([w, t]) => `<li><span class="when">${w}</span><p>${t}</p></li>`).join('')}</ol>`;
  const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const L = [['l1', 'Layer 1', 'Regional context'], ['l2', 'Layer 2', 'Technology and materials'], ['l3', 'Layer 3', 'Community and trauma-informed design'], ['l4', 'Layer 4', 'Environmental restoration']];
  const figs = s.figures.length ? `<div class="figs ${s.figures.length > 1 ? 'two' : ''}">${s.figures.map(figure).join('')}</div>` : '';

  const body = `
<header class="shero">
${img(s.hero.photo, s.hero.alt, 'fetchpriority="high"')}
<div class="wrap">
<div class="num">${s.n} / 05</div>
<h1>${esc(s.name)}</h1>
<p class="en">${esc(s.en)}</p>
<div class="meta"><span class="chip theme">${esc(s.theme)}</span><span class="chip ${s.chip.tone}">${esc(s.chip.text)}</span></div>
</div>
<span class="credit">${credit(s.hero.photo)}</span>
</header>
<nav class="subnav" aria-label="On this page"><div class="wrap">${secs.map(([id, l]) => `<a href="#${id}">${l}</a>`).join('')}</div></nav>

<div class="wrap lede-band">
<p class="lede">${s.lede}</p>
<div class="qblock"><span class="kicker">The question</span><p>${s.question}</p><small>${s.questionSource}</small></div>
</div>

<div class="wrap layout">
<aside>
<div class="facts">
<h2>Key facts</h2>
<dl>${s.facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
<div class="links">
<a href="https://www.openstreetmap.org/?mlat=${lat}&amp;mlon=${lon}#map=17/${lat}/${lon}" rel="noopener">OpenStreetMap</a>
<a href="https://www.google.com/maps/search/?api=1&amp;query=${lat},${lon}" rel="noopener">Google Maps</a>
${s.contact ? `<a href="${attr(s.contact.url)}" rel="noopener">${s.contact.label}</a>` : ''}
</div>
</div>
<p class="checked">Checked against sources on ${CHECKED}. Hero image: ${s.hero.caption}</p>
</aside>

<article class="prose">
<section class="sec" id="today">
<span class="asof">As of ${CHECKED}</span>
<h2>Where things stand</h2>
${s.today.map(p => `<p>${p}</p>`).join('')}
</section>

<section class="sec" id="history">
<span class="kicker">History</span>
<h2>How it got here</h2>
${tl(s.history)}
</section>
${s.dispute && s.dispute.length ? `
<section class="sec" id="dispute">
<span class="kicker">Dispute</span>
<h2>${s.disputeTitle}</h2>
${tl(s.dispute)}
</section>` : ''}

<section class="sec" id="fabric">
<span class="kicker">Fabric</span>
<h2>${s.fabricTitle}</h2>
${s.fabric.map(p => `<p>${p}</p>`).join('')}
${figs}
</section>

<section class="sec" id="layers">
<span class="kicker">Multisystemic Framework</span>
<h2>The site in four layers</h2>
<p>Starting notes for each layer of the workshop’s framework. Your team decides where to place its emphasis.</p>
<div class="layers">
${L.map(([k, n, t]) => `<div class="layer ${k}"><span class="n">${n}</span><h3>${t}</h3>${ul(s.layers[k])}</div>`).join('')}
</div>
<div class="l2q"><span class="kicker">A question for Layer 2</span><p>${s.l2question}</p></div>
</section>

<section class="sec" id="precedents">
<span class="kicker">Precedents</span>
<h2>Places to look up</h2>
<p>Each link goes to a source you can check. Read them as questions put to this site, not as models to copy.</p>
<ul class="prec">${s.precedents.map(p => `<li><span class="tag">${p.tag}</span><b><a href="${attr(p.url)}" rel="noopener">${p.name}</a></b>${p.note}</li>`).join('')}</ul>
</section>

<section class="sec" id="care">
<span class="kicker">Handle with care</span>
<h2>Words, claims and conduct</h2>
<div class="care">
<div class="say"><h3>Say</h3>${ul(s.care.say)}</div>
<div class="avoid"><h3>Avoid</h3>${ul(s.care.avoid)}</div>
<div class="onsite"><h3>On site</h3>${ul(s.care.onsite)}</div>
</div>
</section>

<section class="sec" id="whatif">
<span class="kicker">Adaptive Speculative Design</span>
<h2>What if I am…?</h2>
<p>Prompts for designing from inside a position, not from above it.</p>
<ol class="whatif">${s.whatif.map(([q, t]) => `<li><p><b>${q}</b>${t}</p></li>`).join('')}</ol>
</section>

<section class="sec" id="open">
<span class="kicker">Limits of this page</span>
<h2>Not confirmed</h2>
<div class="open"><h3>Check before you cite</h3>${ul(s.open)}</div>
</section>

<section class="sec" id="sources">
<span class="kicker">Sources</span>
<h2>Where this comes from</h2>
<ul class="sources">${s.sources.map(x => `<li><a href="${attr(x.url)}" rel="noopener">${x.t}</a><span class="d">${x.d}</span></li>`).join('')}</ul>
<p class="note" style="margin-top:1rem">Most sources are in Serbian. Wikipedia entries are listed as overviews only; the statements above rest on the other sources wherever the two could be compared.</p>
</section>
</article>
</div>

<nav class="pager" aria-label="Other sites">
<a href="${prev.slug}.html" style="--accent:${prev.accent}"><small>← ${prev.n} Previous</small><b>${esc(prev.name)}</b></a>
<a href="${next.slug}.html" style="--accent:${next.accent}"><small>Next ${next.n} →</small><b>${esc(next.name)}</b></a>
</nav>`;

  return layout({
    file: s.slug + '.html',
    title: `${s.name} — Heritage in Dispute, Belgrade`,
    desc: text(s.lede),
    body, accent: s.accent, ogImage: photos[s.hero.photo].file
  });
}

/* ------------------------------------------------------------------ home */
function home() {
  const P = pages.home;
  const rows = sites.map(s => `
<a class="site-row" href="${s.slug}.html" style="--accent:${s.accent}">
<div class="num" aria-hidden="true">${s.n}</div>
<div>
<h3>${esc(s.name)}</h3>
<p class="en">${esc(s.en)}</p>
<p class="q">${s.question}</p>
<div class="meta"><span class="chip theme">${esc(s.theme)}</span><span class="chip ${s.chip.tone}">${esc(s.chip.text)}</span></div>
</div>
<div class="thumb">${img(s.hero.photo, '', 'loading="lazy" decoding="async"')}</div>
</a>`).join('');

  const maplist = sites.map(s => `<li><a href="${s.slug}.html"><span class="pin" style="--accent:${s.accent}">${Number(s.n)}</span><span><b>${esc(s.name)}</b><small>${esc(s.en.split(' · ')[1] || '')}</small></span></a></li>`).join('') +
    pages.venues.map(v => `<li><a href="https://www.openstreetmap.org/?mlat=${v.coords[0]}&amp;mlon=${v.coords[1]}#map=17/${v.coords[0]}/${v.coords[1]}" rel="noopener"><span class="pin venue">${v.mark}</span><span><b>${v.name}</b><small>${v.note}</small></span></a></li>`).join('');

  const glance = `<div class="tablewrap"><table class="glance">
<thead><tr><th>Site</th><th>Origin</th><th>Protection today</th><th>Owner</th><th>Open in December 2026</th></tr></thead>
<tbody>${sites.map(s => `<tr style="--accent:${s.accent}"><th scope="row"><small>${s.n}</small><a href="${s.slug}.html">${esc(s.name)}</a></th><td data-label="Origin">${s.glance.built}</td><td data-label="Protection today">${s.glance.protection}</td><td data-label="Owner">${s.glance.owner}</td><td data-label="Open in December 2026">${s.glance.open}</td></tr>`).join('')}</tbody>
</table></div>`;

  const mapData = JSON.stringify({
    sites: sites.map(s => ({ n: Number(s.n), name: s.name, sub: s.theme, href: s.slug + '.html', c: s.coords, color: s.accent })),
    venues: pages.venues.map(v => ({ n: v.mark, name: text(v.name), sub: text(v.note), c: v.coords }))
  });

  const body = `
<header class="hero">
${img('hipodrom-aerial', 'Aerial view of Belgrade: the oval of the Hippodrome in the foreground, the river Sava, the domes of the Fair and the city centre beyond.', 'fetchpriority="high"')}
<div class="wrap">
<span class="kicker">OA2026 International Workshop · Belgrade · 2–7 December 2026</span>
<h1>Heritage in <em>Dispute</em></h1>
<p class="sub">${P.sub}</p>
</div>
<span class="credit">${credit('hipodrom-aerial')}</span>
</header>

<section class="band" id="intro"><div class="wrap">
<div class="band-head"><div><span class="kicker">Reimagining Belgrade</span><h2>${P.introTitle}</h2></div><p>${P.intro}</p></div>
<div class="thread">${P.thread.map(([n, t, d]) => `<div><span>${n}</span><p>${t}<small>${d}</small></p></div>`).join('')}</div>
</div></section>

<section class="band" id="sites"><div class="wrap">
<div class="band-head"><div><span class="kicker">Five sites</span><h2>One site for each team</h2></div><p>${P.sitesIntro}</p></div>
<div class="sites">${rows}</div>
</div></section>

<section class="band alt" id="map"><div class="wrap">
<div class="band-head"><div><span class="kicker">Map</span><h2>Where they are</h2></div><p>${P.mapIntro}</p></div>
<div class="mapgrid">
<div><div id="sitemap" role="application" aria-label="Map of the five sites"></div><p class="mapnote">Positions are taken from OpenStreetMap. If the map does not load, use the list; every site page links to OpenStreetMap and Google Maps.</p></div>
<ul class="maplist">${maplist}</ul>
</div>
</div></section>

<section class="band" id="glance"><div class="wrap">
<div class="band-head"><div><span class="kicker">At a glance</span><h2>Five different kinds of dispute</h2></div><p>${P.glanceIntro}</p></div>
${glance}
<p class="note" style="margin-top:1.2rem">Status as of ${CHECKED}. Each site page lists what could not be confirmed.</p>
</div></section>

<section class="band dark" id="context"><div class="wrap">
<div class="band-head"><div><span class="kicker">Context</span><h2>Why this month matters</h2></div><p>${P.contextIntro}</p></div>
<div class="grid3">${P.contextCards.map(c => `<div class="card"><span class="kicker">${c.k}</span><h3>${c.t}</h3><p>${c.p}</p></div>`).join('')}</div>
<a class="big-link" href="context.html">Read the context page</a>
</div></section>

<section class="band" id="method"><div class="wrap">
<div class="band-head"><div><span class="kicker">Method</span><h2>Four layers, one question</h2></div><p>${P.methodIntro}</p></div>
<div class="grid4 wide">${pages.layers.map((l, i) => `<div class="card${i === 1 ? ' hl' : ''}"><span class="kicker">Layer ${i + 1}</span><h3>${l.t}</h3><p>${l.p}</p></div>`).join('')}</div>
<a class="big-link" href="workshop.html">The workshop, day by day</a>
</div></section>`;

  const scripts = `<link rel="stylesheet" href="assets/vendor/leaflet/leaflet.css">
<script src="assets/vendor/leaflet/leaflet.js" defer></script>
<script>window.OA_MAP=${mapData};</script>
<script src="assets/js/map.js" defer></script>`;

  return layout({ file: 'index.html', title: 'Heritage in Dispute — five sites in Belgrade · OA2026 workshop', desc: text(P.sub), body, scripts });
}

/* ------------------------------------------------------------------ simple pages */
function simple(file, P, current) {
  const body = `
<header class="phead"><div class="wrap"><span class="kicker">${P.kicker}</span><h1>${P.title}</h1><p>${P.lead}</p></div></header>
<div class="wrap page">${P.html({ sites, photos, credit, img, CHECKED })}</div>`;
  return layout({ file, title: `${text(P.title)} — Heritage in Dispute, Belgrade`, desc: text(P.lead), body, current });
}

/* ------------------------------------------------------------------ write */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
copyDir(path.join(ROOT, 'src', 'assets'), path.join(OUT, 'assets'));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
const out = { 'index.html': home(), 'context.html': simple('context.html', pages.context, 'context.html'), 'workshop.html': simple('workshop.html', pages.workshop, 'workshop.html'), 'about.html': simple('about.html', pages.about, 'about.html') };
sites.forEach((s, i) => { out[s.slug + '.html'] = sitePage(s, i); });
out['404.html'] = layout({ file: '404.html', title: 'Page not found — Heritage in Dispute, Belgrade', desc: 'Page not found.', body: `<header class="phead"><div class="wrap"><span class="kicker">404</span><h1>Nothing at this address</h1><p><a href="index.html">Back to the five sites</a></p></div></header>` });
for (const [f, html] of Object.entries(out)) fs.writeFileSync(path.join(OUT, f), html);
console.log('Built', Object.keys(out).length, 'pages ->', path.relative(ROOT, OUT));
