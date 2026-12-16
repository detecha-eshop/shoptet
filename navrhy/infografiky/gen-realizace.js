// Realizace z FB Detechy (vlastní fotky klienta): 4:3, štítek Realizace, popisek místa, produkt
const { chromium } = require('playwright'); const fs = require('fs');
const F = 'file:///tmp/claude-0/-home-claude/bcca02a3-ae3b-5385-b5cd-07a33e2db23c/scratchpad/fnt/package/files/';
const D = 'file://' + __dirname + '/'; const R = 'file://' + __dirname + '/../fb-realizace/';
const P = [
  { f: 'detecha-karbolineum-extra-realizace-libusin', name: 'Karbolineum extra', img: 'karbolineum-extra-libusin-pustevny-1.jpg', pos: '50% 45%', cap: 'Chata Libušín, Pustevny' },
  { f: 'detecha-karbolineum-extra-realizace-sindel', name: 'Karbolineum extra', img: 'karbolineum-extra-libusin-pustevny-strecha.jpg', pos: '50% 50%', cap: 'Šindelová střecha chaty Libušín' },
  { f: 'detecha-karbolineum-extra-realizace-domek', name: 'Karbolineum extra', img: 'karbolineum-extra-slovensko-domek-palisandr-jantar.jpg', pos: '50% 60%', cap: 'Zahradní domek · palisandr + jantar' },
  { f: 'detecha-izoban-realizace-bazen', name: 'Izoban', img: 'izoban-bazen-machuv-mlyn-3.jpg', pos: '50% 50%', cap: 'Bazén 33 × 25 m, Machův mlýn' },
  { f: 'detecha-superkov-satin-realizace-jicin', name: 'Superkov satin', img: 'superkov-satin-jicin-strecha-cervenohnedy.jpg', pos: '50% 45%', cap: 'Plechová střecha, Jičín · červenohnědý' },
  { f: 'detecha-epoxyban-realizace-garaz', name: 'Epoxyban', img: 'epoxyban-garaz-1.jpg', pos: '50% 60%', cap: 'Podlaha v garáži' },
];
const html = p => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:U;src:url(${F}ubuntu-latin-ext-700-normal.woff2);font-weight:700}
@font-face{font-family:U;src:url(${F}ubuntu-latin-700-normal.woff2);font-weight:700;unicode-range:U+0000-00FF}
@font-face{font-family:U;src:url(${F}ubuntu-latin-ext-500-normal.woff2);font-weight:500}
@font-face{font-family:U;src:url(${F}ubuntu-latin-500-normal.woff2);font-weight:500;unicode-range:U+0000-00FF}
*{box-sizing:border-box;margin:0}body{width:1600px;height:1200px;font-family:U,sans-serif;overflow:hidden;position:relative;background:url(${R}${p.img}) ${p.pos}/cover no-repeat}
body::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 62%,rgba(0,0,0,.38) 100%)}
.l{position:absolute;z-index:1;left:48px;top:44px;padding:14px 32px 16px;border-radius:40px;background:#006B2D;color:#fff;font:700 50px/1 U;box-shadow:0 4px 18px rgba(0,0,0,.2)}
.c{position:absolute;z-index:1;left:48px;bottom:52px;padding:12px 24px 14px;border-radius:28px;background:rgba(0,0,0,.55);font:500 40px/1.1 U;color:#fff;max-width:900px}
.n{position:absolute;z-index:1;right:48px;bottom:48px;display:flex;align-items:center;gap:16px;padding:14px 30px 14px 22px;border-radius:44px;background:#fff;font:700 46px/1 U;color:#1D1D1B;box-shadow:0 4px 18px rgba(0,0,0,.2)}
.n img{height:46px}
</style></head><body><span class="l">Realizace</span><span class="c">${p.cap}</span><span class="n"><img src="${D}logo.png" alt="">${p.name}</span></body></html>`;
(async () => { const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1600, height: 1200 } });
  for (const p of P) { const fn = __dirname + '/' + p.f + '.html'; fs.writeFileSync(fn, html(p));
    await pg.goto('file://' + fn, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
    await pg.screenshot({ path: __dirname + '/out43/' + p.f + '.jpg', type: 'jpeg', quality: 86 }); }
  await b.close(); })();
