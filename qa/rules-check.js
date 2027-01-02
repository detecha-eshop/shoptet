// Pravidla webu:
//  G) mezera nad patičkou = horní mezera v patičce (tolerance 4 px); barevný pás přes celou šířku navazuje bez mezery
//  F) velikost písma: mobil min. 15 px, desktop min. 14 px (výjimky: štítky na fotce a čísla v kolečkách 13 px, „Menu“ a verzálky 14 px)
//  M) jediný povolený e-mail je eshop@detecha.cz (mimo ukázku @example.com, kterou má ve formulářích Shoptet)
//  L) odkazy na podmínky a ochranu údajů ve formulářích a v košíku mají target=_blank
const zmer=(mob)=>{const vis=e=>{if(e.checkVisibility&&!e.checkVisibility())return false;const dt=e.parentElement&&e.parentElement.closest('details:not([open])');if(dt&&!e.closest('summary'))return false;const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0&&r.width>1&&r.height>1;};
   const f=document.querySelector('#footer');if(!f)return {nofoot:1,small:{},mails:[],links:[...document.querySelectorAll('a[href]')].filter(a=>/podmink|osobnich/.test(a.getAttribute('href'))&&a.target!=='_blank').map(a=>a.getAttribute('href'))};const ft=f.getBoundingClientRect().top+scrollY;
   let inner=1e9,bot=0,be=null;
   const tw=(root,cb)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT);let e;while((e=w.nextNode()))cb(e);};
   const solid=e=>{const s=getComputedStyle(e);return /^(IMG|INPUT|BUTTON|SVG|TEXTAREA|SELECT)$/i.test(e.tagName)||(s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.backgroundColor!=='rgb(255, 255, 255)')||parseFloat(s.borderBottomWidth)>0||[...e.childNodes].some(k=>k.nodeType===3&&k.nodeValue.trim());};
   tw(f,e=>{if(vis(e)&&solid(e)){const r=e.getBoundingClientRect();if(r.width<innerWidth-4)inner=Math.min(inner,r.top+scrollY);}});
   tw(document.body,e=>{if(f.contains(e)||!vis(e)||!solid(e))return;let q=e;while(q&&q!==document.body){const s=getComputedStyle(q);if(s.position==='fixed'||(s.position==='absolute'&&q.closest('header,#header,.popup-widget,.dt-mega')))return;q=q.parentElement;}
    const r=e.getBoundingClientRect(),y=r.bottom+scrollY;if(y<=ft+2&&y>bot){bot=y;be=e;}});
   const band=be&&be.getBoundingClientRect().width>=document.documentElement.clientWidth-2||(be&&be.matches('.dt-kp-band,.dt-artmore'));
   const small={};tw(document.body,e=>{if(!vis(e)||e.closest('.siteCookies,script,style,.sr-only,svg'))return;const t=[...e.childNodes].filter(k=>k.nodeType===3).map(k=>k.nodeValue.trim()).join(' ').trim();if(!t)return;const s=getComputedStyle(e),z=parseFloat(s.fontSize);const lim=e.closest('.flag,.dt-num,.dt-pref-img,.dt-pref-ba')?13:e.matches('.dt-burger-l')||s.textTransform==='uppercase'?14:mob?15:14;if(z>=lim-0.01)return;
     const key=z+'px '+e.tagName.toLowerCase()+'.'+String(e.className.baseVal||e.className).trim().split(/\s+/).join('.');small[key]=small[key]||t.slice(0,40);});
   const mails=[...new Set((document.documentElement.outerHTML.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}(?:\.[a-z]{2,})?/gi)||[]))].filter(x=>x!=='eshop@detecha.cz'&&!/@example\.com$/.test(x));
   const links=[...document.querySelectorAll('form a[href],#content.cart a[href],.cart-wrapper a[href],.ordering-process a[href]')].filter(a=>/podmink|osobnich/.test(a.getAttribute('href'))&&!a.closest('#footer')&&a.target!=='_blank').map(a=>a.getAttribute('href'));
   return {gap:Math.round(ft-bot),foot:Math.round(inner-ft),band,be:be&&(be.tagName+'.'+be.className).slice(0,50),small,mails,links};};
require('./prohlizec')(async(p,mob)=>{const r=await p.evaluate(zmer,mob),n=[];
  if(!r.nofoot&&!(r.band?r.gap<=1:Math.abs(r.gap-r.foot)<=4))n.push(`G mezera ${r.gap} / patička ${r.foot}${r.band?' (pás)':''} [${r.be}]`);
  for(const k in r.small)n.push(`F ${k} „${r.small[k]}“`);
  if(r.mails.length)n.push('M '+r.mails.join(', '));
  if(r.links.length)n.push('L '+r.links.join(', '));
  return n;});
