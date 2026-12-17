// Typografická kontrola zalomení (desktop 1440 + mobil 390):
//  A) osamocené slovo na posledním řádku (1 slovo)
//  B) začátek nové věty visí na konci řádku („… pozornost. Pečlivá / příprava …“)
//  C) krátký text (≤ 95 znaků) na 2+ řádcích, i když by se do dostupné šířky obsahu vešel na 1 řádek
// Použití: node qa/wrap-check.js [base] [cesty,odd,čárkou]
const {chromium}=require('playwright');const fs=require('fs');
const BASE=(process.argv[2]||fs.readFileSync(__dirname+'/../DOMAIN.txt','utf8')).trim().replace(/\/$/,'');
const PAGES=(process.argv[3]||'/,/vsechny-produkty/,/barvy-na-drevo/,/barvy-na-kov/,/barvy-na-strechy/,/natery-na-beton-a-podlahy/,/proti-plisnim/,/detecha-karbolineum-extra/,/detecha-epoxyban/,/detecha-superkov/,/detecha-izoban/,/detecha-aluna/,/kontakty/,/poradna/,/login/,/registrace/,/obchodni-podminky/').split(',');
(async()=>{const b=await chromium.launch();let total=0;
for(const [n,vp] of [['desktop',{width:1440,height:900}],['mobil',{width:390,height:844}]]){const c=await b.newContext({viewport:vp,isMobile:n==='mobil',hasTouch:n==='mobil'});await c.addCookies([{name:'dt_pass',value:'1',domain:new URL(BASE).hostname,path:'/'}]);const p=await c.newPage();await p.route(/twitter|facebook|google|ytimg|youtube|gopay|zasilkovna|unsplash/,r=>r.abort());
 for(const u of PAGES){try{await p.goto(BASE+u,{waitUntil:'load',timeout:45000});await p.waitForTimeout(4000);
  await p.evaluate(()=>{document.querySelectorAll('details').forEach(d=>d.open=true);document.querySelectorAll('.dt-faq-hid').forEach(d=>d.classList.remove('dt-faq-hid'));});await p.waitForTimeout(300);
  const res=await p.evaluate(()=>{const out=[];const SEL='p,li,label,h1,h2,h3,h4,small,summary,figcaption,td,th,dd,dt,.dt-cat-s,.dt-pref-t,.dt-pref-p,.dt-tipc strong';
   const cont=document.querySelector('#content .content-inner, #content, main')||document.body;
   document.querySelectorAll(SEL).forEach(e=>{if(e.closest('#footer .dt-legal,script,style,.sr-only,[aria-hidden=true],.siteCookies,svg,.dt-mega,#navigation,.dt-cmp-scroll,table.detail-parameters'))return;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return;
    if([...e.children].some(k=>/^(P|DIV|UL|OL|LI|H\d|TABLE|SECTION|FORM|FIELDSET|DETAILS)$/.test(k.tagName)))return;
    const t=e.textContent.replace(/\s+/g,' ').trim();if(t.length<10)return;const r=e.getBoundingClientRect();if(r.width<60||r.height<8)return;
    // slova a jejich řádky
    const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let nd;const words=[];
    while((nd=w.nextNode())){const s=nd.nodeValue;const re=/\S+/g;let m;while((m=re.exec(s))){const rg=document.createRange();rg.setStart(nd,m.index);rg.setEnd(nd,m.index+m[0].length);const rr=rg.getClientRects()[0];if(rr&&rr.width)words.push({w:m[0],top:Math.round(rr.top)});}}
    if(words.length<2)return;const lines=[];words.forEach(x=>{const L=lines[lines.length-1];if(!L||Math.abs(L.top-x.top)>4)lines.push({top:x.top,ws:[x.w]});else L.ws.push(x.w);});
    if(lines.length<2)return;const why=[];
    const last=lines[lines.length-1];if(last.ws.length===1&&last.ws[0].length<=12&&t.length>25)why.push('A osamocené slovo „'+last.ws[0]+'“');
    for(let i=0;i<lines.length-1;i++){const L=lines[i];if(L.ws.length>=2){const prev=L.ws[L.ws.length-2],lw=L.ws[L.ws.length-1];if(/[.!?]$/.test(prev)&&/^[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]/.test(lw)&&lw.length<12)why.push('B začátek věty „'+lw+'“ na konci řádku');}}
    if(t.length<=95&&lines.length>=2){const cl=e.cloneNode(true);cl.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;width:auto;max-width:none;font:'+cs.font;document.body.appendChild(cl);const need=cl.getBoundingClientRect().width;cl.remove();const avail=Math.min(cont.getBoundingClientRect().width,innerWidth-32);if(need<=avail*0.98&&need>r.width+4)why.push('C vešlo by se na 1 řádek ('+Math.round(need)+' px, box '+Math.round(r.width)+' px)');}
    if(why.length)out.push({t:t.slice(0,90),why:why.join('; '),sel:e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/)[0]:'')});});
   const seen=new Set();return out.filter(x=>!seen.has(x.t+x.why)&&seen.add(x.t+x.why));});
  total+=res.length;res.forEach(x=>console.log(`${n}\t${u}\t${x.sel}\t${x.why}\t„${x.t}“`));
 }catch(e){console.log(n,u,'ERR',e.message.slice(0,80));}}
 await c.close();}
console.log('CELKEM nálezů:',total);await b.close();})();
