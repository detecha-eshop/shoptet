// Před a po: skutečné fotky z referencí Detechy (detecha.cz/reference)
const { chromium } = require('playwright'); const fs = require('fs');
const F = 'file:///tmp/claude-0/-home-claude/bcca02a3-ae3b-5385-b5cd-07a33e2db23c/scratchpad/fnt/package/files/';
const D = 'file://' + __dirname + '/';
const P = [
  { f: 'detecha-superfest-pred-po', name: 'Superfest', a: 'pp-superfest-pred.jpg', ap: '50% 82%', b: 'pp-superfest-po.jpg', bp: '50% 80%', cap: 'Plechová střecha, Dobruška' },
  { f: 'detecha-epoxyban-pred-po', name: 'Epoxyban', a: 'pp-epoxyban-pred.jpg', ap: '50% 60%', b: 'pp-epoxyban-po.jpg', bp: '50% 22%', cap: 'Betonová podlaha haly, Praha-Dubeč' },
  { f: 'detecha-superkov-pred-po', name: 'Superkov', a: 'pp-superkov-pred.jpg', ap: '50% 40%', b: 'pp-superkov-po.jpg', bp: '50% 55%', cap: 'Střechy chatek v kempu' },
  { f: 'detecha-superkov-pred-po-chalupa', name: 'Superkov', a: '../fb-realizace/superkov-strecha-pred-mt-hardy.jpg', ap: '50% 45%', b: '../fb-realizace/superkov-strecha-po-mt-hardy.jpg', bp: '50% 45%', cap: 'Plechová střecha chalupy', stack: true },
];
const html = p => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:U;src:url(${F}ubuntu-latin-ext-700-normal.woff2);font-weight:700}
@font-face{font-family:U;src:url(${F}ubuntu-latin-700-normal.woff2);font-weight:700;unicode-range:U+0000-00FF}
@font-face{font-family:U;src:url(${F}ubuntu-latin-ext-500-normal.woff2);font-weight:500}
@font-face{font-family:U;src:url(${F}ubuntu-latin-500-normal.woff2);font-weight:500;unicode-range:U+0000-00FF}
*{box-sizing:border-box;margin:0}body{width:1600px;height:1200px;background:#fff;font-family:U,sans-serif;display:flex;flex-direction:row;gap:10px;overflow:hidden}
.h{position:relative;flex:1;background:center/cover no-repeat}
.l{position:absolute;left:40px;top:36px;padding:12px 30px 14px;border-radius:40px;background:#fff;font:700 52px/1 U;color:#1D1D1B;box-shadow:0 4px 18px rgba(0,0,0,.18)}
.po .l{background:#006B2D;color:#fff}
.n{position:absolute;right:40px;bottom:36px;display:flex;align-items:center;gap:14px;padding:12px 26px 12px 18px;border-radius:40px;background:#fff;font:700 40px/1 U;color:#1D1D1B;box-shadow:0 4px 18px rgba(0,0,0,.18)}
.n img{height:40px}
.c{position:absolute;left:40px;bottom:44px;padding:8px 18px;border-radius:24px;background:rgba(0,0,0,.55);font:500 30px/1.1 U;color:#fff}
</style></head><body${p.stack?' style="flex-direction:column"':''}>
<div class="h" style="background-image:url(${D}${p.a});background-position:${p.ap}"><span class="l">Před</span><span class="c">${p.cap}</span></div>
<div class="h po" style="background-image:url(${D}${p.b});background-position:${p.bp}"><span class="l">Po</span><span class="n"><img src="${D}logo.png" alt="">${p.name}</span></div>
</body></html>`;
(async () => { const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1600, height: 1200 } });
  for (const p of P.filter(x=>!process.argv[2]||x.f.includes(process.argv[2]))) { const fn = __dirname + '/' + p.f + '.html'; fs.writeFileSync(fn, html(p));
    await pg.goto('file://' + fn, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
    await pg.screenshot({ path: __dirname + '/out43/' + p.f + '-4x3.jpg', type:'jpeg', quality:88 }); }
  await b.close(); })();
