// Kontrola pravidel webu (desktop 1440 + mobil 390):
//  G) mezera nad patičkou = horní mezera v patičce (tolerance 4 px); barevný pás přes celou šířku navazuje bez mezery
//  F) velikost písma: mobil min. 15 px, desktop min. 14 px (výjimky: štítek na fotce a číslo v košíku 13 px, „Menu“ a verzálky 14 px)
//  M) jediný povolený e-mail je eshop@detecha.cz
//  L) odkazy na podmínky / ochranu údajů ve formulářích a v košíku mají target=_blank
// Použití: node qa/rules-check.js [base] [css] [js]   (css/js = cesty k místním souborům, které nahradí nasazené)
const {chromium}=require('playwright');const fs=require('fs');
const BASE=(process.argv[2]||fs.readFileSync(__dirname+'/../DOMAIN.txt','utf8')).trim().replace(/\/$/,'');
const CSS=process.argv[3],JS=process.argv[4];
const PAGES='/,/vsechny-produkty/,/barvy-na-drevo/,/barvy-na-kov/,/barvy-na-strechy/,/natery-na-beton-a-podlahy/,/proti-plisnim/,/detecha-karbolineum-extra/,/detecha-epoxyban/,/detecha-izoban/,/kontakty/,/poradna/,/login/,/registrace/,/obchodni-podminky/,/kosik/'.split(',');
(async()=>{const b=await chromium.launch();
for(const [n,vp] of [['desktop',{width:1440,height:900}],['mobil',{width:390,height:844}]]){
 const c=await b.newContext({viewport:vp,isMobile:n==='mobil',hasTouch:n==='mobil'});await c.addCookies([{name:'dt_pass',value:'1',domain:new URL(BASE).hostname,path:'/'}]);const p=await c.newPage();
 await p.route(/twitter|facebook|google|ytimg|youtube|unsplash/,r=>r.abort());
 if(CSS)await p.route(/shoptet@[0-9a-f]{40}\/detecha\.css/,r=>r.fulfill({path:CSS,contentType:'text/css'}));
 if(JS)await p.route(/shoptet@[0-9a-f]{40}\/detecha\.js/,r=>r.fulfill({path:JS,contentType:'application/javascript'}));
 for(const u of PAGES){try{await p.goto(BASE+u,{waitUntil:'load',timeout:45000});await p.waitForTimeout(4000);
  const r=await p.evaluate((mob)=>{const vis=e=>{if(e.checkVisibility&&!e.checkVisibility())return false;const dt=e.parentElement&&e.parentElement.closest('details:not([open])');if(dt&&!e.closest('summary'))return false;const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0&&r.width>1&&r.height>1;};
   const f=document.querySelector('#footer');if(!f)return {nofoot:1,small:{},mails:[],links:[...document.querySelectorAll('a[href]')].filter(a=>/podmink|osobnich/.test(a.getAttribute('href'))&&a.target!=='_blank').map(a=>a.getAttribute('href'))};const ft=f.getBoundingClientRect().top+scrollY;
   let inner=1e9,bot=0,be=null;
   const tw=(root,cb)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT);let e;while((e=w.nextNode()))cb(e);};
   const solid=e=>{const s=getComputedStyle(e);return /^(IMG|INPUT|BUTTON|SVG|TEXTAREA|SELECT)$/i.test(e.tagName)||(s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.backgroundColor!=='rgb(255, 255, 255)')||parseFloat(s.borderBottomWidth)>0||[...e.childNodes].some(k=>k.nodeType===3&&k.nodeValue.trim());};
   tw(f,e=>{if(vis(e)&&solid(e)){const r=e.getBoundingClientRect();if(r.width<innerWidth-4)inner=Math.min(inner,r.top+scrollY);}});
   tw(document.body,e=>{if(f.contains(e)||!vis(e)||!solid(e))return;let q=e;while(q&&q!==document.body){const s=getComputedStyle(q);if(s.position==='fixed'||(s.position==='absolute'&&q.closest('header,#header,.popup-widget,.dt-mega')))return;q=q.parentElement;}
    const r=e.getBoundingClientRect(),y=r.bottom+scrollY;if(y<=ft+2&&y>bot){bot=y;be=e;}});
   const band=be&&be.getBoundingClientRect().width>=document.documentElement.clientWidth-2||(be&&be.matches('.dt-kp-band'));
   const small={};tw(document.body,e=>{if(!vis(e)||e.closest('.siteCookies,script,style,.sr-only,svg'))return;const t=[...e.childNodes].filter(k=>k.nodeType===3).map(k=>k.nodeValue.trim()).join(' ').trim();if(!t)return;const s=getComputedStyle(e),z=parseFloat(s.fontSize);const lim=mob?15:14;if(z>=lim-0.01)return;
     const key=z+'px '+e.tagName.toLowerCase()+'.'+String(e.className.baseVal||e.className).trim().split(/\s+/).join('.')+(s.textTransform==='uppercase'?' [verzálky]':'');small[key]=small[key]||t.slice(0,40);});
   const mails=[...new Set((document.documentElement.outerHTML.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}(?:\.[a-z]{2,})?/gi)||[]))].filter(x=>x!=='eshop@detecha.cz');
   const links=[...document.querySelectorAll('form a[href],#content.cart a[href],.cart-wrapper a[href],.ordering-process a[href]')].filter(a=>/podmink|osobnich/.test(a.getAttribute('href'))&&!a.closest('#footer')&&a.target!=='_blank').map(a=>a.getAttribute('href'));
   return {gap:Math.round(ft-bot),foot:Math.round(inner-ft),band,be:be&&(be.tagName+'.'+be.className).slice(0,50),small,mails,links};},n==='mobil');
  if(r.nofoot){console.log(`${n}\t${u}\tbez patičky`);if(r.links.length)console.log('   L',r.links.join(', '));continue;}
  const ok=r.band?r.gap<=1:Math.abs(r.gap-r.foot)<=4;
  console.log(`${n}\t${u}\tG ${ok?'OK':'CHYBA'} mezera ${r.gap} / patička ${r.foot}${r.band?' (pás)':''} [${r.be}]`);
  for(const k in r.small)console.log(`   F ${k} „${r.small[k]}“`);
  if(r.mails.length)console.log('   M',r.mails.join(', '));if(r.links.length)console.log('   L',r.links.join(', '));
 }catch(e){console.log(n,u,'ERR',e.message.slice(0,100));}}await c.close();}
await b.close();})();
