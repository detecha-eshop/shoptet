// Infografiky v2: produkt v obraze, skutečné logo, bez osamocených slov
const { chromium } = require('playwright');
const fs = require('fs');
const F = 'file:///tmp/claude-0/-home-claude/bcca02a3-ae3b-5385-b5cd-07a33e2db23c/scratchpad/fnt/package/files/';
const D = 'file://' + __dirname + '/';
const I = {
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  palette: '<path d="M12 3a9 9 0 100 18c1 0 1.5-.7 1.5-1.5 0-.5-.3-.9-.5-1.2-.3-.4-.5-.8-.5-1.3 0-.8.7-1.5 1.5-1.5H16a5 5 0 005-5c0-4-4-7.5-9-7.5z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7.5" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
  zinc: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17.5l9 5 9-5"/>',
  car: '<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="16.5" r="1.5"/><circle cx="16.5" cy="16.5" r="1.5"/>',
  water: '<path d="M3 15c2 0 2-1.5 4.5-1.5S10 15 12 15s2-1.5 4.5-1.5S19 15 21 15"/><path d="M3 19c2 0 2-1.5 4.5-1.5S10 19 12 19s2-1.5 4.5-1.5S19 19 21 19"/><path d="M12 3v7"/>',
};
//   = pevná mezera, drží slova pohromadě
const nb = s => s.replace(/ (bez|na|a|i|v|z|s|o|u|k|do|od|pro|proti) /g, ' $1 ').replace(/ (\S+) (\S+)$/, ' $1 $2');
const P = [
  { f: 'detecha-karbolineum-extra-infografika-1', ps: 'ps-karbolineum-extra-c.png', name: 'Karbolineum extra', h: 'Lazura na dřevo<br>3 v 1',
    t: [['drop', 'Impregnuje', 'proniká hluboko do dřeva'], ['shield', 'Chrání', 'proti UV, mechům a plísním'], ['palette', 'Zdobí', '11 odstínů, zvýrazní kresbu']],
    s: [['6,7 m²', 'z 1 kg na 1 vrstvu'], ['2 vrstvy', 'na nové dřevo'], ['3 způsoby', 'štětec · váleček · stříkání']],
    foot: ['Neuzavírá dřevo, nepraská, neloupe se.', 'Obnova bez broušení.'] },
  { f: 'detecha-superkov-infografika-1', ps: 'ps-superkov-c.png', name: 'Superkov', h: 'Základ i vrch<br>v jednom',
    t: [['shield', 'Antikorozní', 'chrání kov před rzí'], ['zinc', 'I na pozink', 'a hliníkové podklady'], ['palette', 'Matný', '5 odstínů']],
    s: [['7–9 m²', 'z 1 kg na 1 vrstvu'], ['2–3 vrstvy', 'pro dlouhou ochranu'], ['Ředidlo', 'S 6005 nebo S 6006']],
    foot: ['Na ploty, plechové střechy, žlaby,', 'zárubně a konstrukce.'] },
  { f: 'detecha-ekoban-forte-plus-infografika-1', ps: 'ps-ekoban-forte-plus-c.png', name: 'Ekoban forte plus', h: 'Barva na beton<br>do garáže',
    t: [['car', 'Vyšší zátěž', 'pojezd osobních aut'], ['water', 'Vodou ředitelná', 'ředí se vodou'], ['palette', '4 odstíny', 'RAL 7035, 7045, 1001, 6021']],
    s: [['6–7,5 m²', 'z 1 kg na 1 vrstvu'], ['Penetrace', '+ 2 vrstvy'], ['Polomat', 'lesk povrchu']],
    foot: ['Tip: do poslední vrstvy přimíchejte', 'Protiskluzovou přísadu.'] },
];
const ic = k => `<svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="#006B2D" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
const html = p => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:U;src:url(${F}ubuntu-latin-ext-700-normal.woff2);font-weight:700}
@font-face{font-family:U;src:url(${F}ubuntu-latin-700-normal.woff2);font-weight:700;unicode-range:U+0000-00FF}
@font-face{font-family:U;src:url(${F}ubuntu-latin-ext-500-normal.woff2);font-weight:500}
@font-face{font-family:U;src:url(${F}ubuntu-latin-500-normal.woff2);font-weight:500;unicode-range:U+0000-00FF}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:1200px;background:#F5F4EF;font-family:'Source Sans 3','Source Sans Pro',sans-serif;color:#1D1D1B;padding:72px 72px 64px;display:flex;flex-direction:column;position:relative;overflow:hidden}
.top{display:grid;grid-template-columns:1fr 520px;gap:16px;align-items:center;height:520px}
.logo{height:46px;display:block}
.k{font:700 26px U;letter-spacing:.12em;color:#006B2D;text-transform:uppercase;margin-top:56px}
h1{font:700 62px/1.08 U;margin-top:16px}
.ps{height:520px;display:flex;align-items:center;justify-content:center}
.ps img{max-width:520px;max-height:510px;mix-blend-mode:multiply}
.t{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:20px}
.c{background:#fff;border-radius:24px;padding:30px 28px 32px;display:flex;flex-direction:column;gap:12px}
.c b{font:700 30px U;white-space:nowrap}.c span{font-size:25px;line-height:1.3;color:#454B43}
.s{display:grid;grid-template-columns:repeat(3,1fr);margin-top:20px;background:#006B2D;border-radius:24px;color:#fff}
.s div{padding:28px 28px;display:flex;flex-direction:column;gap:4px}.s div+div{border-left:2px solid rgba(255,255,255,.18)}
.s b{font:700 40px U;white-space:nowrap}.s span{font-size:23px;opacity:.92}
.f{margin-top:auto;font-size:27px;line-height:1.4;color:#454B43}.f span{display:block}
</style></head><body>
<div class="top"><div><img class="logo" src="${D}logo.png" alt=""><div class="k">${p.name}</div><h1>${p.h}</h1></div>
<div class="ps"><img src="${D}${p.ps}" alt=""></div></div>
<div class="t">${p.t.map(x => `<div class="c">${ic(x[0])}<b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>
<div class="s">${p.s.map(x => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
<div class="f">${p.foot.map(x => `<span>${x}</span>`).join('')}</div></body></html>`;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1200, height: 1200 } });
  for (const p of P) {
    const fn = __dirname + '/' + p.f + '.html'; fs.writeFileSync(fn, html(p));
    await pg.goto('file://' + fn, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
    await pg.screenshot({ path: __dirname + '/' + p.f + '.png' });
  }
  await b.close();
})();
