// Infografiky v5: černobílá fotka použití; v4: fotka použití za produktem; v3: velká písma čitelná i na mobilu (galerie ~350 px => texty min. 34 px v 1200 px)
const { chromium } = require('playwright');
const fs = require('fs');
const F = 'file:///tmp/claude-0/-home-claude/bcca02a3-ae3b-5385-b5cd-07a33e2db23c/scratchpad/fnt/package/files/';
const D = 'file://' + __dirname + '/';
const N = ' ';
const I = {
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  palette: '<path d="M12 3a9 9 0 100 18c1 0 1.5-.7 1.5-1.5 0-.5-.3-.9-.5-1.2-.3-.4-.5-.8-.5-1.3 0-.8.7-1.5 1.5-1.5H16a5 5 0 005-5c0-4-4-7.5-9-7.5z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7.5" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
  zinc: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17.5l9 5 9-5"/>',
  car: '<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="16.5" r="1.5"/><circle cx="16.5" cy="16.5" r="1.5"/>',
  water: '<path d="M3 15c2 0 2-1.5 4.5-1.5S10 15 12 15s2-1.5 4.5-1.5S19 15 21 15"/><path d="M3 19c2 0 2-1.5 4.5-1.5S10 19 12 19s2-1.5 4.5-1.5S19 19 21 19"/><path d="M12 3v7"/>',
};
const P = [
  { f: 'detecha-karbolineum-extra-infografika-1', ps: 'cut-karbolineum-extra.png', bg: 'bgr-drevo.jpg', name: 'Karbolineum extra', h: `Lazura na dřevo<br>3v1`,
    t: [['drop', 'Impregnuje', 'proniká do dřeva'], ['shield', 'Chrání', 'UV, mech i' + N + 'plíseň'], ['palette', 'Zdobí', '11 odstínů']],
    s: [['6,7' + N + 'm²', 'z 1 kg'], ['2 vrstvy', 'na nové dřevo'], ['Obnova', 'bez broušení']] },
  { f: 'detecha-superkov-infografika-1', ps: 'cut-superkov.png', bg: 'bgr-kov.jpg', name: 'Superkov', h: `Základní i${N}vrchní<br>nátěr na${N}kov`,
    t: [['shield', 'Antikorozní', 'chrání kov před rzí'], ['zinc', 'I na pozink', 'i' + N + 'na hliník'], ['palette', 'Matný', '5 odstínů']],
    s: [['7–9' + N + 'm²', 'z 1 kg'], ['2–3 vrstvy', 'dlouhá ochrana'], ['S' + N + '6005', 'ředidlo']] },
  { f: 'detecha-ekoban-forte-plus-infografika-1', ps: 'cut-ekoban-forte-plus.png', bg: 'bg-beton.jpg', name: 'Ekoban forte plus', h: `Barva na beton<br>do${N}garáže`,
    t: [['car', 'Vyšší zátěž', 'pojezd aut'], ['water', 'Vodou ředitelná', 'interiér i' + N + 'exteriér'], ['palette', '4 odstíny', 'podle RAL']],
    s: [['6–7,5' + N + 'm²', 'z 1 kg'], ['Penetrace', '+ 2 vrstvy'], ['Polomat', 'lesk povrchu']] },
];
const ic = k => `<svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#006B2D" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
const html = p => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:U;src:url(${F}ubuntu-latin-ext-700-normal.woff2);font-weight:700}
@font-face{font-family:U;src:url(${F}ubuntu-latin-700-normal.woff2);font-weight:700;unicode-range:U+0000-00FF}
@font-face{font-family:U;src:url(${F}ubuntu-latin-ext-500-normal.woff2);font-weight:500}
@font-face{font-family:U;src:url(${F}ubuntu-latin-500-normal.woff2);font-weight:500;unicode-range:U+0000-00FF}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:1200px;background:#F5F4EF;font-family:U,sans-serif;color:#1D1D1B;padding:64px;display:flex;flex-direction:column;overflow:hidden}
.top{display:grid;grid-template-columns:minmax(0,1fr) 440px;gap:24px;flex:1;min-height:0}
.logo{height:54px;display:block}
.k{font:700 32px U;letter-spacing:.1em;color:#006B2D;text-transform:uppercase;margin-top:44px}
h1{font:700 82px/1.04 U;margin-top:14px;letter-spacing:-.015em;white-space:nowrap;overflow:hidden;padding-right:12px}
.t{display:flex;flex-direction:column;gap:40px;margin-top:56px}
.r{display:flex;align-items:center;gap:26px}
.r i{flex:none;width:104px;height:104px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}
.r b{display:block;font:700 54px/1.08 U}.r span{display:block;font:500 40px/1.2 U;color:#4A5047;margin-top:4px}
.ps{position:relative;border-radius:28px;overflow:hidden;min-height:0;background:#ddd center/cover no-repeat}
.bgi{position:absolute;inset:0;background:30% center/cover no-repeat;filter:grayscale(1) contrast(1.08) brightness(1.04)}
.ps::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(0,0,0,.22) 100%)}
.ps img{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);max-width:360px;max-height:460px;z-index:1;filter:drop-shadow(0 18px 22px rgba(0,0,0,.35))}
.s{display:grid;grid-template-columns:repeat(3,1fr);margin-top:36px;background:#006B2D;border-radius:28px;color:#fff}
.s div{padding:34px 30px 38px;display:flex;flex-direction:column;gap:6px}.s div+div{border-left:2px solid rgba(255,255,255,.2)}
.s b{font:700 56px/1.05 U;white-space:nowrap}.s span{font:500 36px/1.2 U;opacity:.92}
</style></head><body>
<div class="top"><div><img class="logo" src="${D}logo.png" alt=""><div class="k">${p.name}</div><h1>${p.h}</h1>
<div class="t">${p.t.map(x => `<div class="r"><i>${ic(x[0])}</i><div><b>${x[1]}</b><span>${x[2]}</span></div></div>`).join('')}</div></div>
<div class="ps"><div class="bgi" style="background-image:url(${D}${p.bg})"></div><img src="${D}${p.ps}" alt=""></div></div>
<div class="s">${p.s.map(x => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></body></html>`;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1200, height: 1200 } });
  for (const p of P) {
    if (/ekoban/.test(p.f)) continue; const fn = __dirname + '/' + p.f + '-b.html'; fs.writeFileSync(fn, html(p));
    await pg.goto('file://' + fn, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
    await pg.evaluate(() => { const h = document.querySelector('h1'); let f = 82; while (h.scrollWidth > h.clientWidth && f > 50) { f -= 2; h.style.fontSize = f + 'px'; } });
    const ov = await pg.evaluate(() => [...document.querySelectorAll('.s b,.r b,h1')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent));
    if (ov.length) console.log(p.f, 'PŘETEČENÍ:', ov);
    await pg.screenshot({ path: __dirname + '/' + p.f + '-b.png' });
  }
  await b.close();
})();
