var DT_BASE=((document.currentScript&&document.currentScript.src)||'https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@main/detecha.js').replace(/detecha\.js.*$/,'');
/* v150 náhled na heslo: dokud e-shop nespustíme, web uvidí jen ten, kdo zná heslo (zámek proti náhodným návštěvníkům, ne zabezpečení). Vypnutí: DT_GATE=false */
(function(){
  var DT_GATE=true,H='f91cc3ed696b8fc78b9ea6e86bb9403f852e3ad154ddc7da5aaa1e032ba1e57d',R=document.documentElement;
  function ok(){R.classList.add('dt-pass');var g=document.getElementById('dt-gate');if(g)g.remove();}
  if(!DT_GATE||/(^|; )dt_pass=1/.test(document.cookie)){ok();return;}
  function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2);}).join('');}
  function show(){if(document.getElementById('dt-gate'))return;var g=document.createElement('div');g.id='dt-gate';
    g.innerHTML='<form class="dt-gate-box" autocomplete="off"><img src="https://cdn.myshoptet.com/usr/833470.myshoptet.com/user/logos/detecha-logo.png" alt="Detecha" width="180"><h1>E-shop Detecha připravujeme</h1><p>Pro náhled zadejte heslo.</p><label class="sr-only" for="dt-gate-pw">Heslo</label><input id="dt-gate-pw" type="password" placeholder="Heslo" autofocus><button type="submit">Vstoupit</button><p class="dt-gate-err" hidden>Heslo nesedí, zkuste to znovu.</p></form>';
    document.body.appendChild(g);var f=g.querySelector('form'),i=g.querySelector('input'),e=g.querySelector('.dt-gate-err');
    f.addEventListener('submit',function(ev){ev.preventDefault();if(!window.crypto||!crypto.subtle)return;crypto.subtle.digest('SHA-256',new TextEncoder().encode(i.value)).then(function(b){
      if(hex(b)===H){document.cookie='dt_pass=1; path=/; max-age=31536000; SameSite=Lax; Secure';ok();}else{e.hidden=false;i.value='';i.focus();}});});}
  if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
})();
/* DETECHA e-shop – vlastni skripty (Disco) */
(function(){
function ready(f){if(document.readyState!='loading')f();else document.addEventListener('DOMContentLoaded',f);}
function slug(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
var DT={
 artPh:[['betonovou-podlahu','1734477127040-c5845f5af500','Čistá garáž se světlou betonovou podlahou a zaparkovaným autem'],['plechovou-strechu','1527330726166-5f43cbf330a2','Červená plechová střecha s bílou věžičkou'],['na-horach','1773818069675-3e69a0a56c0c','Horská chata s plechovou střechou pod zasněženými vrcholy']],
 artPhoto:function(h,w){var m=DT.artPh;for(var i=0;i<m.length;i++){if((h||'').indexOf(m[i][0])>=0)return {src:'https://images.unsplash.com/photo-'+m[i][1]+'?w='+(w||800)+'&q=80&auto=format&fit=crop',alt:m[i][2]};}return null;},
 artImg:function(h){var p=DT.artPhoto(h);if(p)return p.src;var m=[['betonovou-podlahu','77_detecha-izoban-5-kg.jpg'],['plechovou-strechu','53_detecha-superkov-5-kg.jpg'],['na-horach','59_detecha-superfest-5-kg.jpg'],['plot','44_detecha-karbolineum-extra-8-kg.jpg'],['plisen','101_detecha-detakryl-protiplisnovy-5-kg.jpg'],['rez','47_detecha-fest-primer-3-kg.jpg']];for(var i=0;i<m.length;i++){if((h||'').indexOf(m[i][0])>=0)return '/user/shop/detail/'+m[i][1];}return '/user/shop/detail/44_detecha-karbolineum-extra-8-kg.jpg';},
 hp:'<div class="dt-hp"><section class="dt-hp-sec" id="dt-povrch"><div class="dt-hp-head"><div><h2>Co budete natírat?</h2><p>Vyberte povrch, ukážeme vám jen produkty, které se na něj hodí.</p></div><a class="dt-more" href="/vsechny-produkty/">Všechny produkty <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div><div class="dt-cats"><a class="dt-cat dt-cat-ph" href="/barvy-na-drevo/"><span class="dt-cat-img"><span class="dt-cat-bg" style="background-image:url(https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/povrch-drevo.webp)"></span><img src="https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/povrch-cut-drevo.webp" alt="" loading="lazy" width="180" height="240"></span><span class="dt-cat-b"><span class="dt-cat-t">Barvy na dřevo</span><span class="dt-cat-s">Lazury, oleje a ochrana dřeva</span></span></a><a class="dt-cat dt-cat-ph" href="/barvy-na-kov/"><span class="dt-cat-img"><span class="dt-cat-bg" style="background-image:url(https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/povrch-kov.webp)"></span><img src="https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/povrch-cut-kov.webp" alt="" loading="lazy" width="180" height="240"></span><span class="dt-cat-b"><span class="dt-cat-t">Barvy na kov</span><span class="dt-cat-s">Antikorozní základy i vrchní barvy</span></span></a><a class="dt-cat dt-cat-ph" href="/barvy-na-strechy/"><span class="dt-cat-img"><span class="dt-cat-bg" style="background-image:url(https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/povrch-strechy.webp)"></span><img src="https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/povrch-cut-strechy.webp" alt="" loading="lazy" width="180" height="240"></span><span class="dt-cat-b"><span class="dt-cat-t">Barvy na střechy</span><span class="dt-cat-s">Plechové i šindelové střechy, žlaby</span></span></a><a class="dt-cat dt-cat-ph" href="/natery-na-beton-a-podlahy/"><span class="dt-cat-img"><span class="dt-cat-bg" style="background-image:url(https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/povrch-beton.webp)"></span><img src="https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/povrch-cut-beton.webp" alt="" loading="lazy" width="180" height="240"></span><span class="dt-cat-b"><span class="dt-cat-t">Nátěry na beton</span><span class="dt-cat-s">Podlahy, garáže, sklepy, balkóny</span></span></a><a class="dt-cat dt-cat-ph" href="/proti-plisnim/"><span class="dt-cat-img"><span class="dt-cat-bg" style="background-image:url(https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/povrch-plisne.webp)"></span><img src="https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/povrch-cut-plisne.webp" alt="" loading="lazy" width="180" height="240"></span><span class="dt-cat-b"><span class="dt-cat-t">Proti plísním</span><span class="dt-cat-s">Odstranění plísní a prevence</span></span></a></div><div class="dt-tiles-w"><h2 class="dt-h2s">Nebo začněte tím, co řešíte</h2><div class="dt-tiles"><a class="dt-tile" href="#pruvodce"><span class="dt-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V7l2-3 2 3v14M10 21V7l2-3 2 3v14M16 21V7l2-3 2 3v14M3 11h18M3 17h18"/></svg></span>Plot a zábradlí</a><a class="dt-tile" href="/barvy-na-strechy/?pv32=110"><span class="dt-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12 12 4l10 8"/><path d="M5 10v10h14V10"/><path d="M8 14h8M8 17h8"/></svg></span>Plechová střecha</a><a class="dt-tile" href="/barvy-na-strechy/?pv32=98"><span class="dt-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12 12 4l10 8"/><path d="M6 13h4v3H6zM10 13h4v3h-4zM14 13h4v3h-4zM8 16h4v3H8zM12 16h4v3h-4z"/></svg></span>Šindelová střecha</a><a class="dt-tile" href="/natery-na-beton-a-podlahy/?pv32=119"><span class="dt-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-8h10v8"/><path d="M7 16h10"/></svg></span>Podlaha v garáži</a><a class="dt-tile" href="/natery-na-beton-a-podlahy/?pv32=122"><span class="dt-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h5v-4h4v-4h4V9h5"/><path d="M3 21V3"/></svg></span>Sklep a schody</a><a class="dt-tile" href="/natery-na-beton-a-podlahy/?pv32=128"><span class="dt-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v9H6z"/><path d="M3 14h18M4 14v7M9 14v7M14 14v7M20 14v7M3 21h18"/></svg></span>Balkón a lodžie</a><a class="dt-tile" href="/barvy-na-kov/?pv32=116"><span class="dt-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 16v-4l2-5h14l2 5v4"/><path d="M3 16h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg></span>Podvozek auta</a><a class="dt-tile" href="/proti-plisnim/"><span class="dt-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/><circle cx="10" cy="14" r="1"/><circle cx="14" cy="16" r="1"/><circle cx="13" cy="12" r="1"/></svg></span>Plíseň v bytě</a></div></div><div class="dt-cta dt-cta-hp"><div><h2>Nevíte si rady s výběrem?</h2><p>Řekněte nám, co natíráte a co vás trápí. Doporučíme konkrétní nátěr. Nebo nám rovnou napište, poradíme.</p></div><div class="dt-cta-btns"><a class="dt-btn" href="#pruvodce">Vybrat nátěr ve 2 krocích</a><a class="dt-ghost" href="/kontakty/#napiste-nam">Napsat dotaz</a></div></div></section></div>',
 footer:function(logo){return '<div class="container"><div class="dt-foot dt-foot2">'+
  '<div class="dt-f-brand"><a class="dt-foot-logo" href="/">'+(logo?'<img src="'+logo+'" alt="Detecha">':'DETECHA')+'</a><p>Oficiální e-shop značky Detecha. Prodej a dopravu zajišťuje KVADRANT ČÁSLAV, s.r.o.</p></div>'+
  '<div><h2>Sortiment</h2><ul><li><a href="/vsechny-produkty/">Všechny produkty</a></li><li><a href="/barvy-na-drevo/">Barvy na dřevo</a></li><li><a href="/barvy-na-kov/">Barvy na kov</a></li><li><a href="/barvy-na-strechy/">Barvy na střechy</a></li><li><a href="/natery-na-beton-a-podlahy/">Nátěry na beton a podlahy</a></li><li><a href="/proti-plisnim/">Proti plísním</a></li><li><a href="/poradna/">Poradna</a></li></ul></div>'+
  '<div><h2>Nákup a reklamace</h2><ul><li><a href="/obchodni-podminky/">Obchodní podmínky</a></li><li><a href="/doprava-a-platba/">Doprava a platba</a></li><li><a href="/reklamace/">Reklamace a záruka</a></li><li><a href="/odstoupeni-od-smlouvy/">Odstoupení od smlouvy do 14 dnů</a></li><li><a href="/odstoupeni-od-smlouvy/#formular">Formulář pro odstoupení</a></li><li><a href="/podminky-ochrany-osobnich-udaju/">Ochrana osobních údajů</a></li><li><a href="/podminky-ochrany-osobnich-udaju/#cookies">Zásady cookies</a></li></ul></div>'+
  '<div class="dt-f-kont"><h2>Kontakt</h2><div class="dt-f-card"><span class="dt-f-av"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13.5" width="4" height="6" rx="1.5"/><rect x="17" y="13.5" width="4" height="6" rx="1.5"/><path d="M19 19.5c0 1.4-1.6 2-3.5 2H13"/></svg><i class="dt-f-dot" aria-hidden="true"></i></span><div class="dt-f-cl"><a class="dt-f-big" href="tel:+420777777777">+420 777 777 777</a><small>(Po–Pá 8:00–16:00)</small><a class="dt-f-big dt-f-mail" href="mailto:eshop@detecha.cz">eshop@detecha.cz</a><small>odpovídáme v pracovní dny</small></div></div><p class="dt-f-ret"><b>Adresa pro vrácení zboží</b>KVADRANT ČÁSLAV, s.r.o.<br>Husova 215/37, 286 01 Čáslav</p><h2 class="dt-follow-h">Sledujte nás na sociálních sítích</h2><div class="dt-follow"><a href="https://www.facebook.com/detecha.cz" target="_blank" rel="noopener" aria-label="Detecha na Facebooku (otevře se v novém okně)" title="Facebook"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/></svg></a><a href="https://www.instagram.com/detecha.cz/" target="_blank" rel="noopener" aria-label="Detecha na Instagramu (otevře se v novém okně)" title="Instagram"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg></a></div></div>'+
  '</div><div class="dt-fbar"><div class="dt-fbar-g"><h2>Možnosti dopravy</h2><div class="dt-pay"><span class="dt-pay-l"><img src="'+DT_BASE+'loga/ppl.svg" class="dt-l-ppl" alt="PPL" height="14" loading="lazy"></span><span class="dt-pay-l dt-pay-z"><img class="dt-l-zs" src="https://www.zasilkovna.cz/favicon.svg" alt="" height="18" loading="lazy">Zásilkovna</span></div></div><div class="dt-fbar-g"><h2>Možnosti platby</h2><div class="dt-pay"><span class="dt-pay-l"><img src="https://static1.gopaycdn.com/images/gopay-logo/default.svg" class="dt-l-gp" alt="GoPay" height="16" loading="lazy"></span><span class="dt-pay-l"><img src="https://static1.gopaycdn.com/images/payment-method/default/VISA.svg" class="dt-l-vi" alt="Visa" height="13" loading="lazy"></span><span class="dt-pay-l"><img src="https://static1.gopaycdn.com/images/payment-method/default/MASTERCARD.svg" class="dt-l-mc" alt="Mastercard" height="24" loading="lazy"></span></div></div></div>'+
  '<div class="dt-legal"><p><strong>Prodávající a provozovatel obchodu:</strong> KVADRANT ČÁSLAV, s.r.o., se sídlem Husova 215/37, 286 01 Čáslav, IČO 26482967, DIČ CZ26482967, zapsaná v obchodním rejstříku vedeném Městským soudem v Praze, oddíl C, vložka 85103.</p><p><strong>Výrobce a vlastník značky Detecha:</strong> DETECHA, chemické výrobní družstvo, Husovo náměstí 1208, 549 01 Nové Město nad Metují, IČO 00029785.</p><p class="dt-gdpr">Osobní údaje z objednávek zpracovává prodávající. Měření návštěvnosti zpracovává Detecha. Podrobnosti v <a href="/podminky-ochrany-osobnich-udaju/">Ochraně osobních údajů</a>.</p></div></div>';}
};
ready(function(){
  /* Ladeni: ?dtdebug=<css selektor> vypise HTML prvku na zacatek stranky */
  function dtdbg(){var m=location.search.match(/[?&]dtdebug=([^&]+)/);if(!m)return;var q=decodeURIComponent(m[1]);var old=document.getElementById('dt-debug');if(old)old.remove();
    var pre=document.createElement('pre');pre.id='dt-debug';pre.style.cssText='white-space:pre-wrap;font-size:11px;padding:10px;background:#fff;border:2px solid red';
    var tree=/^~/.test(q);if(tree)q=q.slice(1);function outl(e,d){var r=e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'')+' ['+Math.round(e.getBoundingClientRect().left)+'-'+Math.round(e.getBoundingClientRect().right)+' w'+Math.round(e.getBoundingClientRect().width)+' y'+Math.round(e.getBoundingClientRect().top)+'-'+Math.round(e.getBoundingClientRect().bottom)+' lh:'+getComputedStyle(e).lineHeight+' pad:'+getComputedStyle(e).paddingLeft+'/'+getComputedStyle(e).paddingRight+']';if(d<3)[].slice.call(e.children,0,12).forEach(function(c){r+='\n'+'  '.repeat(d+1)+outl(c,d+1);});return r;}
    var out=[];document.querySelectorAll(q).forEach(function(e,i){if(i<3)out.push(tree?outl(e,0):e.outerHTML.replace(/\s+/g,' ').replace(/<svg.*?<\/svg>/g,'<svg/>').slice(0,6000));});
    pre.textContent='['+q+'] '+out.length+'\n'+out.join('\n----\n');document.body.insertBefore(pre,document.body.firstChild);}
  setTimeout(dtdbg,2500);if(/[?&]dtloop/.test(location.search))setInterval(dtdbg,2000);
});
ready(function(){
  var b=document.body;
  /* Kontakt v hlavicce */
  var nb=document.querySelector('.navigation-buttons');
  if(nb&&!document.querySelector('.dt-contact')){var a=document.createElement('a');a.className='dt-contact';a.href='/kontakty/';a.textContent='Kontakt';nb.insertBefore(a,nb.firstChild);}
  /* Znacky z menu pryc */
  document.querySelectorAll('#navigation .menu-level-1 > li').forEach(function(li){var x=li.querySelector('a');if(x&&/\/znack/.test(x.getAttribute('href')||''))li.style.display='none';});
  /* Poradi vyhod */
  var order=['Originální','Poradíme','Technické','Doprava'];
  document.querySelectorAll('.benefitBanner').forEach(function(bb){var it=[].slice.call(bb.querySelectorAll('.benefitBanner__item'));
    function k(e){var t=(e.textContent||'').trim();for(var i=0;i<order.length;i++){if(t.indexOf(order[i])===0)return i;}return 9;}
    it.sort(function(x,y){return k(x)-k(y);}).forEach(function(e){bb.appendChild(e);});});
  /* Bloky titulky */
  if(b.classList.contains('type-index')&&!document.querySelector('.dt-hp')){
    var anc=document.querySelector('.benefitBanner')||document.querySelector('.banners-row');
    var w=document.createElement('div');w.innerHTML=DT.hp; if(anc)anc.parentNode.insertBefore(w.firstChild,anc.nextSibling);}
  /* Paticka */
  var ft=document.getElementById('footer');
  if(ft&&!document.querySelector('.dt-foot')){var lg=document.querySelector('.site-name img');var d=document.createElement('div');d.innerHTML=DT.footer(lg?lg.getAttribute('src'):'');var ref=ft.querySelector('.footer-rows')||ft.querySelector('.footer-bottom')||ft.firstChild;ft.insertBefore(d.firstChild,ref);}
  /* Zalozka Ke stazeni */
  (function(){
    var files=document.querySelector('#description .dt-files'), tabs=document.getElementById('p-detail-tabs'), cont=document.getElementById('tab-content');
    if(!files||!tabs||!cont||document.getElementById('dt-tab-files'))return;
    var h=document.getElementById('ke-stazeni'); var n=files.querySelectorAll('li').length;
    var li=tabs.querySelector('li').cloneNode(true); li.classList.remove('active');
    var a=li.querySelector('a'); a.setAttribute('href','#dt-tab-files'); a.setAttribute('aria-controls','dt-tab-files'); a.removeAttribute('aria-selected'); a.textContent='Ke stažení ('+n+')';
    var rli=tabs.querySelector('a[href="#ratingTab"]');rli=rli&&rli.closest('li');if(rli)tabs.insertBefore(li,rli);else tabs.appendChild(li);
    var pane=document.createElement('div'); pane.id='dt-tab-files'; pane.className='tab-pane fade'; pane.setAttribute('role','tabpanel');
    var inner=document.createElement('div'); inner.className='description-inner dt-desc'; inner.appendChild(files); pane.appendChild(inner); cont.appendChild(pane);
    if(h)h.remove();
    a.addEventListener('click',function(e){ if(window.jQuery&&jQuery.fn.tab){return;} e.preventDefault();
      tabs.querySelectorAll('li').forEach(function(x){x.classList.remove('active');}); li.classList.add('active');
      cont.querySelectorAll('.tab-pane').forEach(function(x){x.classList.remove('active','in');}); pane.classList.add('active','in');});
    document.querySelectorAll('a[href="#ke-stazeni"]').forEach(function(x){x.addEventListener('click',function(e){e.preventDefault();a.click();tabs.scrollIntoView({behavior:'smooth'});});});
  })();
  /* Kategorie: blok Nejprodavanejsi pryc */
  if(b.classList.contains('type-category')){document.querySelectorAll('#content h2,#content h3,#content .h4').forEach(function(h){if(/^Nejprodávanější/.test(h.textContent.trim())){h.style.display='none';var n=h.nextElementSibling;if(n)n.style.display='none';}});}
  /* Poradna: uvod, caste otazky, kontakt + perex clanku */
  if(b.classList.contains('type-posts-listing')){
    document.querySelectorAll('#newsWrapper .news-item').forEach(function(it){var d=it.querySelector('.description');if(!d)return;var a=d.querySelector('.dt-answer p');var t=(a?a.textContent:d.textContent).trim().replace(/\s+/g,' ');if(t.length>220)t=t.slice(0,217).replace(/\s\S*$/,'')+'…';d.innerHTML='<p>'+t+'</p>';});
    if(/^\/poradna\/?$/.test(location.pathname)&&!document.querySelector('.dt-por-head')){
      var cw=document.getElementById('content-wrapper'),sd=document.querySelector('.sectionDescription'),h1=sd&&sd.querySelector('h1');
      if(cw&&h1){var bc=cw.querySelector(':scope > .breadcrumbs');var band=document.createElement('div');band.className='dt-phead dt-por-head';
        var L=document.createElement('div');L.className='dt-por-l';if(bc)L.appendChild(bc);L.appendChild(h1);
        var oou=document.querySelector('#footer a[href*="osobnich-udaju"]');var oh=oou?oou.getAttribute('href'):'/podminky-ochrany-osobnich-udaju/';
        L.insertAdjacentHTML('beforeend','<p class="dt-por-intro">Návody krok za krokem a odpovědi na časté otázky k nátěrům Detecha.</p><div class="dt-por-faq"><strong>Nejčastější otázky</strong><div class="dt-por-links"><a href="/poradna/jak-natrit-betonovou-podlahu-v-garazi/">Čím natřít podlahu v garáži?</a><a href="/poradna/cim-natrit-plechovou-strechu--aby-vydrzela/">Jakou barvu na plechovou střechu?</a><a href="/poradna/nater-strechy-na-horach--co-vydrzi-mraz-a-vitr/">Co vydrží na střeše na horách?</a><a href="#pruvodce">Nevíte, který nátěr vybrat?</a></div></div>');
        band.appendChild(L);band.insertAdjacentHTML('beforeend','<aside class="dt-ask"><h2>Zeptejte se nás</h2><p>Popište nám, co natíráte, a poradíme vám.</p><a class="dt-btn" href="/kontakty/#napiste-nam">Napsat dotaz</a><p class="dt-ask-photo">Fotku povrchu pošlete na <a href="mailto:eshop@detecha.cz">eshop@detecha.cz</a>.</p></aside>');
        cw.insertBefore(band,cw.firstChild);if(sd&&!sd.textContent.trim())sd.remove();}
    }
    document.querySelectorAll('#newsWrapper .news-item').forEach(function(it){if(it.querySelector('.dt-ni-img'))return;var a=it.querySelector('h2 a, h3 a');if(!a)return;var href=a.getAttribute('href');
      var im=it.querySelector('img');var ph=DT.artPhoto(href);var src=ph?ph.src:(im?(im.getAttribute('data-src')||im.getAttribute('src')):DT.artImg(href));
      var fig=document.createElement('a');fig.className='dt-ni-img'+(!/\/user\/shop\//.test(src)?'':' is-pk');fig.href=href;fig.setAttribute('tabindex','-1');fig.setAttribute('aria-hidden','true');fig.innerHTML='<img src="'+src+'" alt="" loading="lazy">';
      if(im)(im.closest('a')||im).remove();it.insertBefore(fig,it.firstChild);
      var t=it.querySelector('time'),h=a.closest('h2,h3');if(t&&h)it.insertBefore(t,h);
      var more=document.createElement('a');more.className='dt-ni-more';more.href=href;more.innerHTML='Číst dál<span class="sr-only">: '+a.textContent.trim()+'</span>';it.appendChild(more);});
  }
  var fm=document.getElementById('product-detail-form'); if(!fm) return;
  /* Odstiny jako dlazdice */
  var radios=[].slice.call(fm.querySelectorAll('input[type=radio]'));
  if(radios.length){
    var group=radios[0].closest('[role=radiogroup]')||radios[0].closest('.advanced-parameter')||radios[0].parentNode.parentNode;
    var prod=(location.pathname.split('/').filter(Boolean)[0]||'');
    var box=document.createElement('div');box.className='dt-shades';
    radios.forEach(function(inp){
      var lab=inp.closest('label')||(inp.id&&fm.querySelector('label[for="'+inp.id+'"]'));
      var name=inp.getAttribute('aria-label')||inp.getAttribute('title')||(lab&&(lab.getAttribute('title')||lab.textContent.trim()))||'';
      if(!name)return;
      var col='',h=lab||inp.parentNode;[h].concat([].slice.call(h.querySelectorAll('*'))).some(function(e){var c=getComputedStyle(e).backgroundColor;if(c&&c!='rgba(0, 0, 0, 0)'&&c!='transparent'){col=c;return true;}});
      var bt=document.createElement('button');bt.type='button';bt.className='dt-shade';bt.setAttribute('aria-label',name);
      var im=document.createElement('span');im.className='dt-shade-img';im.style.backgroundColor=col;
      var url=DT_BASE+'img/odstiny/'+prod+'-'+slug(name)+'.webp';
      if(prod==='detecha-karbolineum-extra'){var t=new Image();t.onload=function(){im.style.backgroundImage='url('+url+')';};t.src=url;} /* fotky odstínů jsou jen u Karbolinea extra, jinde by vznikaly chyby 404 */
      var n=document.createElement('span');n.className='dt-shade-n';var rm=name.match(/^(.*?)\s+(RAL\s*\d{4})$/);n.textContent=(rm?rm[1]:name).replace(/(červeno|zeleno|modro|šedo|žluto|oblázko)(?=\S{4,})/g,'$1\u00AD');if(rm){n.appendChild(document.createTextNode(' '));var sm=document.createElement('small');sm.textContent=rm[2];n.appendChild(sm);}
      bt.appendChild(im);bt.appendChild(n);bt.addEventListener('click',function(){(lab||inp).click();sync();});bt._inp=inp;box.appendChild(bt);});
    var sync=function(){box.querySelectorAll('.dt-shade').forEach(function(x){x.classList.toggle('is-on',!!x._inp.checked);});};
    radios.forEach(function(i){i.addEventListener('change',sync);});
    group.classList.add('dt-hidden-native');group.parentNode.insertBefore(box,group);sync();
  }
  /* Baleni jako tlacitka */
  fm.querySelectorAll('select').forEach(function(sel){
    var row=sel.closest('tr, .variant-list, div');if(((row&&row.textContent)||'').toLowerCase().indexOf('balen')<0||sel.dataset.dtDone)return;sel.dataset.dtDone=1;
    var bx=document.createElement('div');bx.className='dt-packs';
    [].forEach.call(sel.options,function(o){if(!o.value)return;var x=document.createElement('button');x.type='button';x.className='dt-pack';x.textContent=o.text.trim();x.dataset.v=o.value;
      x.addEventListener('click',function(){sel.value=o.value;sel.dispatchEvent(new Event('change',{bubbles:true}));if(window.jQuery)jQuery(sel).trigger('change');bx.querySelectorAll('.dt-pack').forEach(function(y){y.classList.remove('is-on');});x.classList.add('is-on');});bx.appendChild(x);});
    sel.style.display='none';sel.parentNode.insertBefore(bx,sel.nextSibling);});
  /* Kalkulacka spotreby: <div class="dt-calc" data-coverage="6.7" data-layers="2"></div> v popisu produktu */
  (function(){
    var c=document.querySelector('.dt-calc');if(!c||c.dataset.done)return;c.dataset.done=1;
    var cov=parseFloat((c.dataset.coverage||'').replace(',','.'));if(!cov)return;
    var packs=[];document.querySelectorAll('.dt-pack').forEach(function(x){var v=parseFloat(x.textContent.replace(',','.'));if(v&&packs.indexOf(v)<0)packs.push(v);});
    if(!packs.length)packs=(c.dataset.packs||'').split(/[;,]\s*/).map(function(v){return parseFloat(v);}).filter(Boolean);
    packs=packs.filter(function(v){return v<=30;}).sort(function(a,b){return a-b;});
    var L=parseInt(c.dataset.layers||'2',10);
    function pprice(kg){var b=[].filter.call(document.querySelectorAll('.dt-pack'),function(x){return parseFloat(x.textContent.replace(',','.'))===kg;})[0];var v=b&&b.dataset.v;if(!v)return 0;var re=new RegExp('(^|-)'+v.replace(/[^\w-]/g,'')+'$');var sr=document.querySelector('#product-detail-form .variant-list input[type=radio]:checked'),sv=sr&&sr.value?sr.value.replace(/[^\w-]/g,''):'',sre=sv?new RegExp('(^|-)'+sv+'(-|$)'):null;var best=0;document.querySelectorAll('#product-detail-form .price-final-holder.parameter-dependent').forEach(function(h){if(!h.className.split(/\s+/).some(function(t){return re.test(t)&&(!sre||sre.test(t));}))return;var m=(h.textContent||'').replace(/\s+/g,'').match(/(\d+)Kč/);var pr=m?parseInt(m[1],10):0;if(pr&&best&&pr!==best)vary=true;if(pr&&(!best||pr<best))best=pr;});return best;}
    var vary=false,PR,havePR;function prices(){vary=false;PR=packs.map(pprice);havePR=PR.length&&PR.every(function(x){return x>0;});}prices();
    c.innerHTML='<details class="dt-calc-box"><summary><span class="dt-calc-h">Kolik barvy potřebuji?</span><span class="dt-calc-t"><span class="dt-o">Spočítat</span><span class="dt-c">Zavřít</span></span></summary><div class="dt-calc-in">'+
      '<label>Plocha (m²)<input type="number" min="1" step="1" value="20" class="dt-calc-a"></label>'+
      '<label>Počet vrstev<select class="dt-calc-l"><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></label>'+
      '<div class="dt-calc-out"></div><p class="dt-calc-note">Vydatnost '+String(cov).replace('.',',')+' m² z 1 kg na jednu vrstvu. Skutečná spotřeba závisí na savosti podkladu.</p></div></details>';
    var aI=c.querySelector('.dt-calc-a'),lI=c.querySelector('.dt-calc-l'),out=c.querySelector('.dt-calc-out');lI.value=String(L);
    function best(need){var opts=packs.map(function(p,j){var n=Math.ceil(need/p-1e-9);var cnt=packs.map(function(){return 0;});cnt[j]=n;return {kg:n*p,n:n,pr:havePR?n*PR[j]:0,cnt:cnt,j:j};});
      var ok=opts.filter(function(o){return o.n<=3;});var pool=ok.length?ok:[opts[opts.length-1]];pool.sort(function(x,y){return havePR?(x.pr-y.pr)||(x.n-y.n):(x.kg-y.kg)||(x.n-y.n);});return pool[0];}
    function bestOld(need){var bestC=null,mx=packs[packs.length-1],N=packs.map(function(p){return Math.ceil(need/p)+1;});
      (function rec(i,cnt,kg){if(cnt.filter(function(v){return v>0;}).length>1)return;if(i===packs.length){if(kg>=need-1e-9){var n=cnt.reduce(function(s,v){return s+v;},0),pr=havePR?cnt.reduce(function(s,v,j){return s+v*PR[j];},0):0,sc=havePR?pr+n*0.01:kg+0.5*n;if(!bestC||sc<bestC.sc-1e-9)bestC={kg:kg,n:n,sc:sc,pr:pr,cnt:cnt.slice()};}return;}
        for(var k=0;k<=N[i];k++){cnt[i]=k;if(kg+k*packs[i]>need+2*mx)break;rec(i+1,cnt,kg+k*packs[i]);}cnt[i]=0;})(0,packs.map(function(){return 0;}),0);
      return bestC;}
    function fmt(v){return String(Math.round(v*10)/10).replace('.',',');}
    function calc(){var a=parseFloat(aI.value),l=parseInt(lI.value,10);if(!(a>0)){out.textContent='';return;}
      var need=a*l/cov;var r=packs.length?best(need):null;
      var txt='<div class="dt-calc-need"><span>Potřebujete přibližně</span><strong>'+fmt(need)+' kg</strong></div>';
      var big=null;
      if(r){var li='';for(var i=packs.length-1;i>=0;i--){if(r.cnt[i]){li+='<li><b>'+r.cnt[i]+'×</b> '+fmt(packs[i])+' kg</li>';if(!big)big={p:packs[i],n:r.cnt[i]};}}
        txt+='<div class="dt-calc-rec"><span>Doporučená balení</span><ul>'+li+'</ul><span class="dt-calc-tot">celkem '+fmt(r.kg)+' kg'+(havePR&&r.pr?' · '+(vary?'od ':'')+r.pr.toLocaleString('cs-CZ')+' Kč':'')+'</span></div>';
        if(havePR&&r.pr){for(var k=0;k<packs.length;k++){if(packs[k]>r.kg+1e-9&&PR[k]<=r.pr*1.1&&!(r.cnt[k]===1&&r.n===1)){var d=PR[k]-r.pr;txt+='<p class="dt-calc-tip">'+(d<=0?'Výhodnější je 1× '+fmt(packs[k])+' kg za '+PR[k].toLocaleString('cs-CZ')+' Kč.':'Za +'+d.toLocaleString('cs-CZ')+' Kč máte 1× '+fmt(packs[k])+' kg – o '+fmt(packs[k]-r.kg)+' kg víc.')+' <button type="button" class="dt-calc-alt" data-kg="'+packs[k]+'">Vybrat '+fmt(packs[k])+' kg</button></p>';break;}}}
        if(havePR&&r.pr&&packs.length>1){var bm=null;for(var i1=0;i1<packs.length;i1++)for(var j1=i1+1;j1<packs.length;j1++){var mx1=Math.ceil(need/packs[i1])+1;for(var a1=1;a1<=mx1;a1++){var rest=need-a1*packs[i1];var b1=rest>0?Math.ceil(rest/packs[j1]-1e-9):0;if(b1<1)continue;var pr1=a1*PR[i1]+b1*PR[j1];if(!bm||pr1<bm.pr)bm={pr:pr1,a:a1,i:i1,b:b1,j:j1,kg:a1*packs[i1]+b1*packs[j1]};}}
          if(bm&&bm.pr<r.pr*0.97)txt+='<p class="dt-calc-tip">Levnější kombinace: '+bm.b+'× '+fmt(packs[bm.j])+' kg + '+bm.a+'× '+fmt(packs[bm.i])+' kg = '+fmt(bm.kg)+' kg za '+bm.pr.toLocaleString('cs-CZ')+' Kč (ušetříte '+(r.pr-bm.pr).toLocaleString('cs-CZ')+' Kč).</p>';}
        if(big)txt+='<button type="button" class="dt-calc-pick">Vybrat '+big.n+'× '+fmt(big.p)+' kg</button>';}
      out.innerHTML=txt;
      var alt=out.querySelector('.dt-calc-alt');if(alt)alt.addEventListener('click',function(){var kg=parseFloat(alt.dataset.kg);var b=[].filter.call(document.querySelectorAll('.dt-pack'),function(x){return parseFloat(x.textContent.replace(',','.'))===kg;})[0];if(b)b.click();var q=document.querySelector('#product-detail-form .quantity input, #product-detail-form input[name=amount]');if(q){q.value=1;q.dispatchEvent(new Event('change',{bubbles:true}));}var d=c.querySelector('details');if(d)d.open=false;var cb=document.querySelector('#product-detail-form .p-to-cart-block');if(cb)cb.scrollIntoView({behavior:'smooth',block:'center'});});
      var pk=out.querySelector('.dt-calc-pick');
      if(pk&&big)pk.addEventListener('click',function(){var t=fmt(big.p)+' kg';var b=[].filter.call(document.querySelectorAll('.dt-pack'),function(x){return x.textContent.replace(/\s+/g,' ').trim().indexOf(t)===0;})[0];if(b)b.click();var q=document.querySelector('#product-detail-form .quantity input, #product-detail-form input[name=amount]');if(q){q.value=big.n;q.dispatchEvent(new Event('change',{bubbles:true}));}var d=c.querySelector('details');if(d)d.open=false;var cb=document.querySelector('#product-detail-form .p-to-cart-block');if(cb)cb.scrollIntoView({behavior:'smooth',block:'center'});});}
    aI.addEventListener('input',calc);lI.addEventListener('change',calc);calc();
    /* po výběru odstínu přepočítat podle jeho ceny */
    document.addEventListener('change',function(e){if(e.target.closest&&e.target.closest('#product-detail-form .variant-list'))setTimeout(function(){prices();calc();},60);});
    var anchorEl=document.querySelector('.dt-packs');if(anchorEl&&anchorEl.parentNode)anchorEl.parentNode.insertBefore(c,anchorEl.nextSibling);
  })();
});

/* ===== v5: titulka podle navrhu (hero, Doporucujeme, Z poradny), ikony vyhod ===== */
function step(f){try{f();}catch(e){if(window.console)console.warn('DT',e);}}
var ICO={
 'Originální':'<path d="M3 21V10l6 4V10l6 4V6h6v15z"/>',
 'Poradíme':'<path d="M4 5h16v11H9l-5 4z"/>',
 'Technické':'<path d="M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6"/>',
 'Doprava':'<path d="M2 6h12v10H2z M14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'
};
var ARR='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function head(title,href,label){var d=document.createElement('div');d.className='dt-sec-head';d.innerHTML='<h2>'+title+'</h2><a class="dt-ghost" href="'+href+'">'+label+ARR+'</a>';return d;}
ready(function(){
  var b=document.body;
  /* ikony vyhod v barve znacky */
  step(function(){document.querySelectorAll('.benefitBanner__item').forEach(function(it){
    var t=(it.textContent||'').trim(),k=null;for(var x in ICO){if(t.indexOf(x)===0)k=x;}if(!k)return;
    var pic=it.querySelector('.benefitBanner__picture')||it.querySelector('img');if(!pic||it.querySelector('.dt-ico'))return;
    var sp=document.createElement('span');sp.className='dt-ico';sp.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">'+ICO[k]+'</svg>';
    pic.parentNode.replaceChild(sp,pic);});});
  /* karty produktu: dostupnost pod cenu (jako v navrhu) */
  function cards(){document.querySelectorAll('.products-block .p').forEach(function(p){var fl=p.querySelector('.image .flags');var nm=p.querySelector('.p-in-in, .p-in');if(fl&&nm&&!p.querySelector('.dt-flags-m')&&fl.children.length){var c=fl.cloneNode(true);c.className='flags dt-flags-m';nm.insertBefore(c,nm.firstChild);}var av=p.querySelector('.p-in-in .availability'),pr=p.querySelector('.prices');if(av&&pr)pr.appendChild(av);});}
  step(cards);window.addEventListener('load',function(){step(cards);});setTimeout(function(){step(cards);},1500);
  if(!b.classList.contains('type-index'))return;
  /* hero (zastupna podoba, nahradi ho banner od grafika) */
  step(function(){
    if(document.querySelector('.dt-hero'))return;
    var anc=document.querySelector('.benefitBanner');if(!anc)return;
    var imgs=[];document.querySelectorAll('.products-block .p .image img, .products .product img').forEach(function(i){var u=i.getAttribute('data-src')||i.getAttribute('src');if(u&&imgs.indexOf(u)<0&&imgs.length<3)imgs.push(u);});
    var h=document.createElement('section');h.className='dt-hero dt-hero2';
    /* v85 nový hero: text + 3 dlaždice podle povrchu (černobílá fotka, barevný produkt; po najetí se fotka probarví) */
    var HB='https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@b48720d18e86c403f384345dbeba8c6953b1c2e2/img/';
    var T=[['/barvy-na-drevo/','Na dřevo','drevo','karbolineum-extra','Detecha Karbolineum extra'],['/barvy-na-kov/','Na kov','kov','superkov','Detecha Superkov'],['/natery-na-beton-a-podlahy/','Na beton','beton','epoxyban','Detecha Epoxyban']];
    h.innerHTML='<div class="dt-hero-in"><div class="dt-hero-txt"><span class="dt-hero-eye">Česká výroba od roku 1954</span>'+
      '<h1>Poctivé české barvy <br>a nátěry DETECHA®</h1><p>Barvy na dřevo, kov, střechy i beton přímo od výrobce z Nového Města nad Metují. Vysoká kvalita, příznivá cena a výborné užitné vlastnosti.</p>'+
      '<div class="dt-hero-btns"><a class="dt-btn" href="#dt-povrch">Vybrat podle povrchu</a><a class="dt-ghost" href="#pruvodce">Poradit s výběrem</a></div></div>'+
      '<div class="dt-hero-tiles">'+T.map(function(t){return '<a class="dt-ht" href="'+t[0]+'"><span class="dt-ht-bg" style="background-image:url('+HB+'hero-'+t[2]+'.webp)"></span><span class="dt-ht-l">'+t[1]+' <i aria-hidden="true">→</i></span><img src="'+HB+'hero-cut-'+t[3]+'.webp" alt="'+t[4]+'" width="300" height="400" fetchpriority="high"></a>';}).join('')+'</div></div>';
    anc.parentNode.insertBefore(h,anc);
    /* puvodni uvitaci nadpis skryt (H1 je v heru) */
    document.querySelectorAll('#content h1, .welcome h1, .welcome-wrapper h1').forEach(function(x){if(!x.closest('.dt-hero')){var w=x.closest('.welcome-wrapper,.welcome');if(w)w.classList.add('dt-hide');if(document.querySelector('.dt-hero h1')){var d=document.createElement('p');d.className=x.className;d.innerHTML=x.innerHTML;x.parentNode.replaceChild(d,x);}else if(!w)x.classList.add('dt-hide');}});
    var sec=document.querySelector('.dt-hp .dt-hp-sec');if(sec)sec.id='dt-povrch';
    document.querySelectorAll('.welcome-wrapper').forEach(function(w){w.classList.add('dt-hide');});
  });
  /* Doporucujeme: nadpis jako v navrhu + odkaz */
  step(function(){
    document.querySelectorAll('#content *').forEach(function(el){
      if(el.children.length||el.closest('.dt-hp,.dt-hero,.dt-sec-head'))return;
      if((el.textContent||'').trim()!=='Doporučujeme')return;
      var hd=head('Doporučujeme','/vsechny-produkty/','Všechny produkty');el.parentNode.insertBefore(hd,el);el.classList.add('dt-hide');
      var blk=document.querySelector('#content .products-block')||document.querySelector('#content .products');
      var wrap=document.createElement('section');wrap.className='dt-rec';
      if(blk){blk.parentNode.insertBefore(wrap,blk);wrap.appendChild(hd);wrap.appendChild(blk);}else{hd.parentNode.insertBefore(wrap,hd);wrap.appendChild(hd);}
    });
  });
  /* Z poradny: 3 nejnovejsi clanky */
  step(function(){
    if(document.querySelector('.dt-blog')||!window.fetch||!window.DOMParser)return;
    var box=document.createElement('section');box.className='dt-blog';
    var after=document.querySelector('.dt-rec')||document.querySelector('.dt-hp');if(!after)return;
    after.parentNode.insertBefore(box,after.nextSibling);
    fetch('/poradna/',{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(html){
      var d=new DOMParser().parseFromString(html,'text/html');var items=[].slice.call(d.querySelectorAll('#newsWrapper .news-item')).slice(0,3);
      if(!items.length){box.remove();return;}
      var cards=items.map(function(it){
        var a=it.querySelector('a[href*="/poradna/"]')||it.querySelector('a');var href=a?a.getAttribute('href'):'/poradna/';
        var t=it.querySelector('.title, h2, h3');var title=(t?t.textContent:(a?a.textContent:'')).trim();
        var im=it.querySelector('img');var ph=DT.artPhoto(href);var src=ph?ph.src:(im?(im.getAttribute('data-src')||im.getAttribute('src')):'');var pk=!src||/\/user\/shop\//.test(src);if(!src)src=DT.artImg(href);
        var dt=it.querySelector('time, .date, [class*="date"]');var date=dt?dt.textContent.trim():'';
        var ds=it.querySelector('.dt-answer p')||it.querySelector('.description');var txt=ds?ds.textContent.trim().replace(/\s+/g,' '):'';if(txt.length>140)txt=txt.slice(0,137).replace(/\s\S*$/,'')+'…';
        return '<a class="dt-card dt-post" href="'+href+'">'+(src?'<span class="dt-post-img'+(pk?' dt-post-pk':'')+'"><img src="'+src+'" alt="" loading="lazy"></span>':'')+
          '<span class="dt-post-b">'+(date?'<span class="dt-post-d">'+date+'</span>':'')+'<h3>'+title+'</h3>'+(txt?'<p>'+txt+'</p>':'')+'<span class="dt-post-more">Přečíst návod<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span></a>';});
      box.appendChild(head('Z poradny','/poradna/','Všechny návody'));
      var g=document.createElement('div');g.className='dt-blog-grid';g.innerHTML=cards.join('');box.appendChild(g);
    }).catch(function(){box.remove();});
  });
});
window.DT=DT;
})();
/* v8: výstražné symboly GHS v bloku Bezpečnostní informace (obrázky ze Správce souborů detecha/ghs/) */
(function(){
  function ghs(){
    document.querySelectorAll('.dt-clp p').forEach(function(p){
      if(p.getAttribute('data-ghs')||!/^Výstražné symboly/.test(p.textContent.trim()))return;
      p.setAttribute('data-ghs','1');
      var m=p.textContent.match(/GHS0\d\s*\([^)]*\)/g)||[];if(!m.length)return;
      var box=document.createElement('div');box.className='dt-ghs';
      m.forEach(function(s){var code=s.slice(0,5);var img=document.createElement('img');img.src='/user/documents/upload/detecha/ghs/'+code+'.svg';img.alt=s;img.title=s;img.width=64;img.height=64;img.loading='lazy';box.appendChild(img);});
      p.parentNode.insertBefore(box,p.nextSibling);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ghs);else ghs();
})();
/* v9: hlavička podle návrhu (desktop i mobil) */
(function(){
  var SVG_TRUCK='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h12v10H2z M14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>';
  var SVG_USER='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
  var SVG_SEARCH='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>';
  var PH='Hledejte produkt nebo povrch – např. Karbolineum, garáž';
  var SHIP='<span class="dt-ship">'+SVG_TRUCK+'Doprava zdarma od <strong>2 500 Kč</strong></span>';
  function cartLabel(){document.querySelectorAll('#header .cart-price').forEach(function(s){if(/Prázdný/i.test(s.textContent))s.textContent='Košík';});}
  function run(){
    var tb=document.querySelector('.top-navigation-bar .container');
    if(tb&&!tb.querySelector('.dt-ship'))tb.insertAdjacentHTML('beforeend',SHIP);
    var inp=document.querySelector('#header .search-input');if(inp)inp.placeholder=PH;
    var btn=document.querySelector('#header .search-button');if(btn&&!btn.querySelector('svg')){btn.innerHTML=SVG_SEARCH+'<span class="sr-only">Hledat</span>';}
    var nb=document.querySelector('.navigation-buttons');
    if(nb&&!nb.querySelector('.dt-user')){var u=document.createElement('a');u.className='dt-user';u.href='/login/';u.setAttribute('aria-label','Přihlásit');u.innerHTML=SVG_USER;var cart=nb.querySelector('.cart-count');nb.insertBefore(u,cart||null);}
    cartLabel();
    document.querySelectorAll('.benefitBanner__title,.benefitBanner__data,.dt-ship').forEach(function(e){e.innerHTML=e.innerHTML.replace(/(\d) (\d{3}) Kč/g,'$1\u00a0$2\u00a0Kč');});
    var hc=document.querySelector('#header .cart-count');if(hc&&window.MutationObserver){new MutationObserver(cartLabel).observe(hc,{childList:true,subtree:true,characterData:true});}
    /* mobil: doprava + vyhledávání + kategorie pod hlavičkou */
    var cw=document.getElementById('content-wrapper');
    if(cw&&!document.querySelector('.dt-mbar')){
      var links=[];document.querySelectorAll('#navigation .menu-level-1 > li').forEach(function(li){if(li.style.display==='none'||li.classList.contains('nav-manufacturers'))return;var a=li.querySelector(':scope > a');if(a)links.push([a.getAttribute('href'),a.textContent.trim()]);});
      links.push(['/kontakty/','Kontakt']);
      var path=location.pathname;
      var bc=[].map.call(document.querySelectorAll('.breadcrumbs a, [itemtype*=BreadcrumbList] a'),function(a){return a.getAttribute('href')||'';});var prim=(path==='/'||path.indexOf('/vsechny-produkty/')===0);var chips=links.map(function(l,i){var on=(l[0]!=='/'&&(path.indexOf(l[0])===0||(i>0&&bc.some(function(h){return h.replace(/^https?:\/\/[^/]+/,'')===l[0];}))))?' is-on':'';return '<a class="dt-chip'+(i===0?' dt-chip-all'+(prim?' dt-chip-prim':''):'')+on+'" href="'+l[0]+'">'+l[1]+'</a>';}).join('');
      var m=document.createElement('div');m.className='dt-mbar';
      m.innerHTML='<div class="dt-mship">'+SHIP+'</div><form class="dt-msearch" action="/action/ProductSearch/prepareString/" method="post" role="search"><input type="hidden" name="language" value="cs"><input type="search" name="string" placeholder="Hledejte produkt nebo povrch" aria-label="Hledat v obchodě" required><button type="submit" aria-label="Hledat">'+SVG_SEARCH+'</button></form><nav class="dt-chips" aria-label="Kategorie">'+chips+'</nav>';
      cw.parentNode.insertBefore(m,cw);
      var on=m.querySelector('.dt-chip.is-on');if(on){var cb=m.querySelector('.dt-chips');var fix=function(){var cr=cb.getBoundingClientRect(),r=on.getBoundingClientRect();if(r.right>cr.right-8)cb.scrollLeft+=r.right-cr.right+28;else if(r.left<cr.left)cb.scrollLeft-=cr.left-r.left+20;};fix();setTimeout(fix,300);}
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* v9.5: Doporučujeme na mobilu – slider duplikuje produkty, necháme každý jen jednou */
(function(){
  function dedupe(){document.querySelectorAll('.dt-rec .products-block').forEach(function(pb){var seen={};[].slice.call(pb.children).forEach(function(it){var a=it.querySelector('a[href]');var k=a?a.getAttribute('href'):it.textContent.trim().slice(0,40);if(seen[k])it.remove();else seen[k]=1;});});}
  function run(){dedupe();setTimeout(dedupe,800);setTimeout(dedupe,2500);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('resize',function(){setTimeout(dedupe,300);});
})();
/* v10: strukturovaná data (JSON-LD) – výrobce, prodávající, web; FAQ z bloků .dt-faq */
(function(){
  function add(o){var s=document.createElement('script');s.type='application/ld+json';s.text=JSON.stringify(o);document.head.appendChild(s);}
  function run(){
    var O=location.origin;
    if(document.body.classList.contains('type-index')){
      add({"@context":"https://schema.org","@graph":[
        {"@type":"Organization","@id":O+"/#vyrobce","name":"DETECHA, chemické výrobní družstvo","alternateName":"Detecha","foundingDate":"1954","taxID":"00029785","address":{"@type":"PostalAddress","streetAddress":"Husovo náměstí 1208","postalCode":"549 01","addressLocality":"Nové Město nad Metují","addressCountry":"CZ"},"brand":{"@type":"Brand","name":"Detecha"},"sameAs":["https://www.facebook.com/detecha.cz","https://www.instagram.com/detecha.cz/"]},
        {"@type":"OnlineStore","@id":O+"/#obchod","name":"Detecha – oficiální e-shop","url":O+"/","legalName":"KVADRANT ČÁSLAV, s.r.o.","taxID":"26482967","vatID":"CZ26482967","address":{"@type":"PostalAddress","streetAddress":"Husova 215/37","postalCode":"286 01","addressLocality":"Čáslav","addressCountry":"CZ"},"brand":{"@id":O+"/#vyrobce"},"hasMerchantReturnPolicy":{"@type":"MerchantReturnPolicy","applicableCountry":"CZ","returnPolicyCategory":"https://schema.org/MerchantReturnFiniteReturnWindow","merchantReturnDays":14,"merchantReturnLink":O+"/odstoupeni-od-smlouvy/"}},
        {"@type":"WebSite","@id":O+"/#web","url":O+"/","name":"Detecha","inLanguage":"cs","publisher":{"@id":O+"/#obchod"}}
      ]});
    }
    var qs=[];document.querySelectorAll('.dt-faq details').forEach(function(d){var q=d.querySelector('summary'),a=d.querySelector('p');if(q&&a)qs.push({"@type":"Question","name":q.textContent.trim(),"acceptedAnswer":{"@type":"Answer","text":a.textContent.trim()}});});
    if(qs.length)add({"@context":"https://schema.org","@type":"FAQPage","mainEntity":qs});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* v10.4: prázdný košík – místo tlačítka Hledat rovnou vyhledávací pole */
(function(){
  function run(){var b=document.querySelector('.js-try-search-button');if(!b||document.querySelector('.dt-trysearch'))return;
    var f=document.createElement('form');f.className='dt-trysearch';f.action='/action/ProductSearch/prepareString/';f.method='post';f.setAttribute('role','search');
    f.innerHTML='<input type="hidden" name="language" value="cs"><input type="search" name="string" placeholder="Hledejte produkt nebo povrch" aria-label="Hledat v obchodě" required><button type="submit">Hledat</button>';
    b.parentNode.replaceChild(f,b);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  ['ShoptetDOMPageContentLoaded','ShoptetDOMCartContentLoaded','ShoptetCartUpdated'].forEach(function(ev){document.addEventListener(ev,function(){setTimeout(run,50);});});
  if(window.MutationObserver&&document.body&&/\/kosik\//.test(location.pathname)){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,80);}).observe(document.getElementById('content')||document.body,{childList:true,subtree:true});}
})();

/* v11: detail produktu podle návrhu (mobil i desktop) + aktivní položka menu + videa */
(function(){
  var B=document.body;
  function txt(e){return e?e.textContent.replace(/\s+/g,' ').trim():'';}
  function menuOn(){
    var path=location.pathname,cat=null;
    if(B.classList.contains('type-detail')){var bl=document.querySelectorAll('.breadcrumbs a');if(bl.length>1)cat=bl[1].getAttribute('href');}
    document.querySelectorAll('#navigation .menu-level-1>li>a').forEach(function(a){var h=a.getAttribute('href');if(!h||h==='/')return;if(path.indexOf(h)===0||(cat&&cat.indexOf(h)>=0))a.parentNode.classList.add('dt-on');});
  }
  function videos(){
    document.querySelectorAll('.dt-videos').forEach(function(box){if(box.getAttribute('data-done'))return;box.setAttribute('data-done','1');
      box.querySelectorAll('a[data-yt]').forEach(function(a){var id=a.getAttribute('data-yt'),cap=txt(a).replace(/\s*\((DETECHA|Detecha)\)\s*$/,'');
        var f=document.createElement('figure');f.className='dt-vid';
        f.innerHTML='<button type="button" class="dt-vid-play" aria-label="Přehrát video: '+cap.replace(/"/g,'')+'"><img src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span class="dt-vid-ico" aria-hidden="true"></span></button><figcaption>'+cap+'</figcaption>';
        f.querySelector('button').addEventListener('click',function(){var w=document.createElement('div');w.className='dt-vid-frame';w.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="'+cap.replace(/"/g,'')+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';this.parentNode.replaceChild(w,this);});
        a.parentNode.replaceChild(f,a);});});
  }
  function pdp(){
    if(!B.classList.contains('type-detail')||document.querySelector('.dt-keys'))return;
    var head=document.querySelector('.p-detail-inner-header');if(!head)return;
    var fl=document.querySelector('.p-image .flags');
    if(fl){var c=fl.cloneNode(true);c.className='dt-pflags';head.insertBefore(c,head.firstChild);fl.classList.add('dt-hidden-flags');}
    var desc=document.querySelector('.dt-desc');
    var keys=document.createElement('div');keys.className='dt-keys';var h='';
    if(desc){
      var uses=[].map.call(desc.querySelectorAll('.dt-uses li'),txt);
      /* v71: použití je nahoře jako štítky (dt-usetop) */
      var rows='';
      desc.querySelectorAll('.dt-params tr').forEach(function(tr){var th=txt(tr.querySelector('th'));if(/^(Spotřeba|Ředidlo)$/.test(th))rows+='<tr><th>'+th+'</th><td>'+tr.querySelector('td').innerHTML+'</td></tr>';});
      desc.querySelectorAll('p').forEach(function(p){var st=p.querySelector('strong');if(st&&/^Obsah sušiny/.test(txt(st))){var t=txt(p).replace(/^Obsah sušiny:\s*/,'').split('. ')[0];rows+='<tr><th>Obsah sušiny</th><td>'+t+'</td></tr>';p.classList.add('dt-moved');}});
      var ap=desc.querySelector('.dt-apply');
      if(ap){var items=[].map.call(ap.querySelectorAll('.dt-apply-i'),function(i){return '<span class="dt-apply-i">'+i.innerHTML+'</span>';}).join('');rows+='<tr><th>Nanášení</th><td><div class="dt-apply dt-apply-top">'+items+'</div></td></tr>';ap.classList.add('dt-moved');}
      if(rows)h+='<table class="dt-keytab"><tbody>'+rows+'</tbody></table>';
    }
    keys.innerHTML=h;
    var sd=document.querySelector('.p-short-description');
    if(h){if(sd)sd.parentNode.insertBefore(keys,sd.nextSibling);else head.parentNode.insertBefore(keys,head.nextSibling);}
    var form=document.getElementById('product-detail-form');
    if(form){form.classList.add('dt-buy');
      var n=0;form.querySelectorAll('.variant-list .variant-label').forEach(function(l){var t=txt(l).replace(/[:*]/g,'').trim();n++;var lab=/Odstín/i.test(t)?'Vyberte odstín':(/Balení/i.test(t)?'Vyberte velikost balení':'Vyberte '+t.toLowerCase());l.innerHTML='<span class="dt-num">'+n+'</span>'+lab;l.classList.add('dt-step');});
      var tcb=form.querySelector('.p-to-cart-block'),tab=form.querySelector('table.detail-parameters'),pw=form.querySelector('.p-final-price-wrapper');
      if(tcb&&tab&&pw){pw.parentNode.insertBefore(tab,pw.nextSibling);}
      var btn=form.querySelector('.add-to-cart-button');if(btn&&/Do košíku/.test(txt(btn)))btn.textContent='Přidat do košíku';
      if(pw&&!pw.querySelector('.dt-vat')){var v=document.createElement('span');v.className='dt-vat';v.textContent='s DPH';pw.appendChild(v);}
      function perKg(){var v=pw&&pw.querySelector('.dt-vat');if(!v)return;var on=form.querySelector('.dt-pack.is-on');var pr=[].filter.call(pw.querySelectorAll('.price-final-holder'),function(e){return e.offsetParent!==null&&!/noDisplay|no-display/.test(e.className);})[0]||pw.querySelector('.price-final')||pw;var ptxt=txt(pr);var pm=ptxt.match(/^(?:od\s+)?([\d\s\u00a0]+(?:,\d+)?)\s*Kč/i);var price=pm?parseFloat(pm[1].replace(/[\s\u00a0]/g,'').replace(',','.')):0;var m=on?txt(on).match(/([\d,]+)\s*(kg|g|l)\b/i):null;
        var single=false;if(!m&&!form.querySelector('.dt-pack')){var bth=[].filter.call(document.querySelectorAll('th'),function(t){return /^Balení/i.test(txt(t));})[0];var bv=bth&&bth.nextElementSibling?txt(bth.nextElementSibling):'';var bm=bv.match(/^([\d,]+)\s*(kg|g|l|ml)\b[^\d]*$/i);if(bm){m=bm;single=true;}}
        if(m&&price&&!/^od/i.test(ptxt)){var q=parseFloat(m[1].replace(',','.'));var u=m[2].toLowerCase();if(u==='g'){q=q/1000;u='kg';}if(u==='ml'){q=q/1000;u='l';}var per=Math.round(price/q);var nt='s DPH · '+(single?m[1]+'\u00a0'+m[2]+' · ':'')+per.toLocaleString('cs-CZ')+' Kč/'+u;if(v.textContent!==nt)v.textContent=nt;}else if(v.textContent!=='s DPH')v.textContent='s DPH';}
      perKg();if(window.MutationObserver&&pw)new MutationObserver(function(){setTimeout(perKg,30);}).observe(pw,{subtree:true,childList:true,characterData:true});
      form.addEventListener('click',function(e){if(e.target.closest('.dt-pack,.dt-shade'))setTimeout(perKg,250);});
    }
    var tip=document.querySelector('.dt-tip');
    if(tip&&!tip.querySelector('.dt-tip-grid')){var g=document.createElement('div');g.className='dt-tip-grid';[].slice.call(tip.querySelectorAll(':scope > p')).forEach(function(p){var f=p.firstElementChild;if(f&&f.tagName==='STRONG'&&p.textContent.trim().indexOf(f.textContent.trim())===0){p.classList.add('dt-tip-i');g.appendChild(p);}else p.classList.add('dt-tip-lead');});if(g.children.length)tip.appendChild(g);}
    var rh=document.querySelector('.products-related-header'),rw=document.querySelector('.products-related-wrapper');
    if(rh&&rw&&!document.querySelector('.dt-relband')){var band=document.createElement('section');band.className='dt-relband';rh.parentNode.insertBefore(band,rh);rh.textContent='Hodí se k tomu';band.appendChild(rh);band.appendChild(rw);}
  }
  function run(){menuOn();videos();pdp();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',function(){videos();});
})();
/* v11.1: po AJAXu (řazení, filtry, stránkování) znovu upravit karty produktů */
(function(){
  function cards(){document.querySelectorAll('.products-block .p').forEach(function(p){var fl=p.querySelector('.image .flags');var nm=p.querySelector('.p-in-in, .p-in');if(fl&&nm&&!p.querySelector('.dt-flags-m')&&fl.children.length){var c=fl.cloneNode(true);c.className='flags dt-flags-m';nm.insertBefore(c,nm.firstChild);}var av=p.querySelector('.p-in-in .availability'),pr=p.querySelector('.prices');if(av&&pr&&!pr.contains(av))pr.appendChild(av);});}
  var t;function later(){clearTimeout(t);t=setTimeout(cards,60);}
  ['ShoptetDOMPageContentLoaded','ShoptetDOMPageMoreProductsLoaded','ShoptetDOMContentLoaded'].forEach(function(ev){document.addEventListener(ev,later);});
  function obs(){var c=document.getElementById('content');if(c&&window.MutationObserver)new MutationObserver(later).observe(c,{childList:true,subtree:true});cards();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',obs);else obs();
})();

/* v11.3: filtr v kategorii jede se scrollem jen když se vejde na výšku okna (plynulé, bez vnitřního posuvníku) */
(function(){
  function fit(){var s=document.querySelector('.type-category .sidebar-inner');if(!s)return;var ok=window.innerWidth>=992;s.classList.toggle('dt-stick',ok);var ht=document.querySelector('#header .header-top'),off=ok&&ht?ht.offsetHeight:0;s.style.top=ok?Math.min(16+off,window.innerHeight-s.offsetHeight-16)+'px':'';}
  var t;function later(){clearTimeout(t);t=setTimeout(fit,120);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fit);else fit();
  window.addEventListener('load',fit);window.addEventListener('resize',later);document.addEventListener('ShoptetDOMPageContentLoaded',later);
})();

/* v12: rozbalovací nabídky v menu – Všechny produkty (všechny kategorie) a každá kategorie (její produkty s krátkým popisem) */
(function(){
  var CATS=[['/barvy-na-drevo/','Na dřevo'],['/barvy-na-kov/','Na kov'],['/barvy-na-strechy/','Na střechy'],['/natery-na-beton-a-podlahy/','Na beton a podlahy'],['/proti-plisnim/','Proti plísním']];
  var KEY='dtMega6',data=null,loading=null;
  /* v83 pořadí v menu: nejdřív hlavní produkty kategorie, pak abecedně */
  var TOP={'/barvy-na-drevo/':['karbolineum-extra'],'/barvy-na-kov/':['superkov','aluna'],'/barvy-na-strechy/':['karbolineum-extra','aluna'],'/proti-plisnim/':['detakryl-protiplisnovy','karbolineum-extra']};
  function pri(u,h){var t=TOP[u]||[];for(var i=0;i<t.length;i++){if(h.replace(/\/$/,'')==='/detecha-'+t[i])return i;}return 99;}
  function load(){if(data)return Promise.resolve(data);if(loading)return loading;
    try{var c=sessionStorage.getItem(KEY);if(c){data=JSON.parse(c);return Promise.resolve(data);}}catch(e){}
    loading=Promise.all(CATS.map(function(c){return fetch(c[0],{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html');var seen={},out=[];
      d.querySelectorAll('.products-page .product a.name').forEach(function(a){var h=a.getAttribute('href');if(!h||seen[h])return;seen[h]=1;var sp=a.querySelector('[data-testid="productCardName"]')||a;var n=(sp.firstChild&&sp.firstChild.nodeType===3?sp.firstChild.nodeValue:sp.textContent).replace(/\s+/g,' ').trim();var ap=a.querySelector('.product-appendix');var card=a.closest('.p');var im=card&&card.querySelector('.image img');var src=im?(im.getAttribute('data-src')||im.getAttribute('src')||''):'';out.push([h,n.replace(/^Detecha\s+/,''),src,ap?ap.textContent.replace(/\s+/g,' ').trim():'']);});
      return out.sort(function(a,b){return (pri(c[0],a[0])-pri(c[0],b[0]))||a[1].localeCompare(b[1],'cs');});}).catch(function(){return [];});})).then(function(lists){data=CATS.map(function(c,i){return {u:c[0],n:c[1],p:lists[i]};});try{sessionStorage.setItem(KEY,JSON.stringify(data));}catch(e){}return data;});
    return loading;}
  window.DT=window.DT||{};window.DT.megaLoad=load;
  var REP={'/barvy-na-drevo/':'karbolineum-extra','/barvy-na-kov/':'superkov','/barvy-na-strechy/':'aluna','/natery-na-beton-a-podlahy/':'ekoban-forte-plus','/proti-plisnim/':'detakryl'};
  function rep(c){var k=REP[c.u],r=null;c.p.forEach(function(x){if(!r&&k&&x[0].indexOf('/detecha-'+k)===0&&x[2])r=x;});return r||c.p[0]||[];}
  function img(x,sz){var u=x[2]&&sz>=120?x[2].replace(/\/(category|related|thumb|big)\//,'/detail/'):x[2];return x[2]?'<img src="'+u+'" alt="" width="'+sz+'" height="'+sz+'" loading="lazy">':'<span class="dt-mega-noimg"></span>';}
  var XB='<button type="button" class="dt-mega-x" aria-label="Zavřít nabídku"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  function htmlAll(d){var seen={},L=[];d.forEach(function(c){c.p.forEach(function(x){if(!seen[x[0]]){seen[x[0]]=1;L.push(x);}});});var R=Math.ceil(L.length/5);
    return '<div class="dt-mega-top"><a class="dt-mega-h" href="/vsechny-produkty/">Všechny produkty</a><span class="dt-mega-tr"><a class="dt-mega-more" href="/vsechny-produkty/">Zobrazit všechny produkty <span aria-hidden="true">→</span></a>'+XB+'</span></div><ul class="dt-mega-in dt-mega-all dt-mega-all2 dt-mega-all3" style="--r:'+R+'">'+L.map(function(x){return '<li><a href="'+x[0]+'"><span class="dt-mega-ti">'+img(x,120)+'</span><span class="dt-mega-tx"><span class="dt-mega-tn">'+x[1]+'</span></span></a></li>';}).join('')+'</ul>';}
  function htmlCat(c){return '<div class="dt-mega-top"><a class="dt-mega-h" href="'+c.u+'">'+c.n+'</a><span class="dt-mega-tr"><a class="dt-mega-more" href="'+c.u+'">Zobrazit celou kategorii <span aria-hidden="true">→</span></a>'+XB+'</span></div><ul class="dt-mega-in dt-mega-cat dt-mega-tiles'+(c.p.length>6?' dt-mega-2r':'')+'" style="--n:'+(c.p.length>6?Math.ceil(c.p.length/2):Math.max(c.p.length,6))+'">'+c.p.map(function(x){return '<li><a href="'+x[0]+'"><span class="dt-mega-ci">'+img(x,120)+'</span><span class="dt-mega-t"><b>'+x[1]+'</b>'+(x[3]?'<small>'+x[3]+'</small>':'')+'</span></a></li>';}).join('')+'</ul>';}
  var panel=null,trig=[],cur=null,hb=null,sy0=0;
  function ensure(anchor){if(!panel){panel=document.createElement('div');panel.className='dt-mega';panel.id='dt-mega';panel.setAttribute('role','region');}
    if(panel.previousSibling!==anchor)anchor.parentNode.insertBefore(panel,anchor.nextSibling);}
  function render(key){panel.setAttribute('aria-label',key==='all'?'Všechny produkty':'Produkty v kategorii');
    if(!data)panel.innerHTML='<div class="dt-mega-load">Načítám produkty…</div>';
    load().then(function(d){if(cur!==key)return;if(key==='all')panel.innerHTML=htmlAll(d);else{var c=d.filter(function(x){return x.u===key;})[0];panel.innerHTML=c?htmlCat(c):'';}if(window.DT_tfix)try{window.DT_tfix(panel);}catch(e){}});}
  function close(){cur=null;if(panel)panel.classList.remove('is-open');trig.forEach(function(t){t.a.setAttribute('aria-expanded','false');t.a.classList.remove('is-open');});}
  function open(t,anchor){if(cur===t.key&&panel&&panel.classList.contains('is-open'))return;close();cur=t.key;ensure(anchor);render(t.key);panel.classList.add('is-open');t.a.classList.add('is-open');sy0=window.scrollY;t.a.setAttribute('aria-expanded','true');}
  function run(){
    hb=document.querySelector('.header-bottom');var hov=window.matchMedia&&window.matchMedia('(hover: hover)').matches,tIn,tOut;
    document.querySelectorAll('#navigation .menu-level-1>li>a').forEach(function(a){var h=a.getAttribute('href')||'';var key=/\/vsechny-produkty\/?$/.test(h)?'all':(CATS.some(function(c){return h.indexOf(c[0])>=0;})?CATS.filter(function(c){return h.indexOf(c[0])>=0;})[0][0]:null);if(!key||!hb)return;
      var t={a:a,key:key};trig.push(t);a.setAttribute('aria-expanded','false');a.setAttribute('aria-controls','dt-mega');
      if(hov){a.parentNode.addEventListener('mouseenter',function(){if(window.innerWidth<1100)return;clearTimeout(tOut);clearTimeout(tIn);tIn=setTimeout(function(){open(t,hb);},cur?0:140);});
        a.parentNode.addEventListener('mouseleave',function(){clearTimeout(tIn);tOut=setTimeout(close,240);});}
      a.addEventListener('focus',function(){if(window.innerWidth>=1100)open(t,hb);});});
    if(hov)document.addEventListener('mouseover',function(e){if(panel&&panel.contains(e.target))clearTimeout(tOut);});
    if(hov)document.addEventListener('mouseout',function(e){if(panel&&panel.contains(e.target)&&!panel.contains(e.relatedTarget)&&!trig.some(function(t){return t.a.parentNode.contains(e.relatedTarget);}))tOut=setTimeout(close,240);});
    var ch=document.querySelector('.dt-chips .dt-chip-all'),bar=document.querySelector('.dt-chips');
    if(ch&&bar){var tm={a:ch,key:'all'};trig.push(tm);ch.setAttribute('aria-expanded','false');ch.setAttribute('aria-controls','dt-mega');}
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
    document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.dt-mega-x')){e.preventDefault();close();}});
    var sy=0;window.addEventListener('scroll',function(){if(!panel||!panel.classList.contains('is-open')){sy=window.scrollY;return;}if(Math.abs(window.scrollY-sy0)>60&&window.innerWidth>=1100)close();},{passive:true});
    document.addEventListener('click',function(e){if(panel&&panel.classList.contains('is-open')&&!panel.contains(e.target)&&!trig.some(function(t){return t.a.contains(e.target);}))close();});
    if(trig.length)setTimeout(load,1200);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* v15: kategorie a výpis – záhlaví v pásu, řazení jako záložky, filtry (desktop panel, mobil šuplík), FAQ ve 2 sloupcích */
(function(){
  if(!document.body||!document.body.classList.contains('type-category'))return;
  var B=document.body;
  function ready(f){if(document.readyState!='loading')f();else document.addEventListener('DOMContentLoaded',f);}
  function step(f){try{f();}catch(e){if(window.console)console.warn('DT',e);}}
  function txt(e){return e?e.textContent.replace(/\s+/g,' ').trim():'';}
  function pl(n){return n==1?'produkt':(n>=2&&n<=4?'produkty':'produktů');}
  function total(){if(document.documentElement.getAttribute('data-dtbarva'))return document.querySelectorAll('#products .product:not(.dt-chide)').length;var s=document.querySelectorAll('.category-header-pagination strong');if(s.length)return parseInt(txt(s[s.length-1]).replace(/\D/g,''),10)||0;var c=document.querySelector('.filter-total-count strong');return c?parseInt(txt(c),10)||0:document.querySelectorAll('#products .product').length;}
  function active(){var f=document.getElementById('filters');if(!f)return 0;var n=f.querySelectorAll('input[type=checkbox]:checked').length;var cb=document.documentElement.getAttribute('data-dtbarva');if(cb)n+=cb.split(',').length;if(/[?&](priceMin|priceMax|pv\d|dd|stock)/.test(location.search))n=Math.max(n,1);return n;}
  function head(){
    var cw=document.getElementById('content-wrapper');if(!cw)return;
    var top=document.querySelector('#content .category-top');var h1=top&&top.querySelector('.category-title');
    var band=cw.querySelector('.dt-phead');
    if(!h1){return;}
    var all=/^\/vsechny-produkty\/?$/.test(location.pathname);
    if(!band){band=document.createElement('div');band.className='dt-phead';var bc=cw.querySelector(':scope > .breadcrumbs');
      if(bc&&all){band.appendChild(bc);band.classList.add('has-bc');cw.insertBefore(band,cw.firstChild);}
      else{if(bc)bc.classList.add('dt-bc-hide');cw.insertBefore(band,bc?bc.nextSibling:cw.firstChild);}}
    band.querySelectorAll('.category-title,.category-perex').forEach(function(e){e.remove();});
    band.appendChild(h1);var per=top.querySelector('.category-perex');if(per)band.appendChild(per);
  }
  var LAB={bestseller:'Nejprodávanější',price:'Nejlevnější','-price':'Nejdražší',name:'Abecedně'},ORD=['bestseller','price','-price','name'];
  var IC='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';
  function sortbar(){
    var ch=document.getElementById('category-header');if(!ch||ch.dataset.dt)return;ch.dataset.dt='1';
    document.querySelectorAll('.dt-sortbar').forEach(function(o){o.remove();});
    var ctr={};ch.querySelectorAll('.listSorting__control').forEach(function(b){ctr[b.getAttribute('data-sort')]=b;});
    var bar=document.createElement('div');bar.className='dt-sortbar';
    var g=document.createElement('div');g.className='dt-sorts';g.setAttribute('role','group');g.setAttribute('aria-label','Řazení produktů');
    ORD.forEach(function(k){var b=ctr[k];if(!b)return;var on=b.classList.contains('listSorting__control--current');var x=document.createElement('button');x.type='button';x.className='dt-sort'+(on?' is-on':'');x.textContent=LAB[k];x.setAttribute('aria-pressed',on?'true':'false');
      x.addEventListener('click',function(){if(on)return;g.querySelectorAll('.dt-sort').forEach(function(y){y.classList.remove('is-on');y.setAttribute('aria-pressed','false');});x.classList.add('is-on');x.setAttribute('aria-pressed','true');if(b.dataset.url&&!window.shoptet){location.href=b.dataset.url;return;}b.click();});g.appendChild(x);});
    var r=document.createElement('div');r.className='dt-sort-r';
    var n=total();var a=active();
    r.innerHTML='<button type="button" class="dt-fbtn" aria-controls="filters" aria-expanded="false">'+IC+'<span>Filtrovat</span>'+(a?'<b class="dt-fbadge">'+a+'</b>':'')+'</button><span class="dt-count">'+n+' '+pl(n)+'</span>';
    bar.appendChild(g);bar.appendChild(r);ch.parentNode.insertBefore(bar,ch);
    r.querySelector('.dt-fbtn').addEventListener('click',function(){fopen(true);});
  }
  /* filtry */
  var dh,df;
  function drawer(){if(dh)return;
    dh=document.createElement('div');dh.className='dt-fdh';dh.innerHTML='<strong>Filtrovat</strong><button type="button" class="dt-fx" aria-label="Zavřít filtry">'+'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
    df=document.createElement('div');df.className='dt-fdf';df.innerHTML='<a class="dt-fclear" href="'+location.pathname+'">Zrušit vše</a><button type="button" class="dt-fshow"></button>';
    B.appendChild(dh);B.appendChild(df);
    dh.querySelector('.dt-fx').addEventListener('click',function(){fopen(false);});df.querySelector('.dt-fshow').addEventListener('click',function(){fopen(false);var s=document.querySelector('.dt-sortbar');if(s)window.scrollTo({top:s.getBoundingClientRect().top+scrollY-90});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&B.classList.contains('dt-fopen'))fopen(false);});
  }
  function fopen(v){drawer();B.classList.toggle('dt-fopen',v);var b=document.querySelector('.dt-fbtn');if(b)b.setAttribute('aria-expanded',v?'true':'false');upd();if(v){var x=dh.querySelector('.dt-fx');if(x)x.focus();}}
  function upd(){if(!df)return;var n=total();df.querySelector('.dt-fshow').textContent='Zobrazit '+n+' '+pl(n);df.querySelector('.dt-fclear').style.display=active()?'':'none';}
  function fhead(){var f=document.getElementById('filters');if(!f)return;var w=f.parentNode;
    var h=w.querySelector('.dt-fh');if(!h){h=document.createElement('div');h.className='dt-fh';h.innerHTML='<h2>Filtrovat</h2><a class="dt-fclear" href="'+location.pathname+'">Zrušit vše</a>';w.insertBefore(h,f);}
    h.querySelector('.dt-fclear').hidden=!active();}
  /* FAQ */
  function faq(){document.querySelectorAll('#content .dt-faq').forEach(function(f){if(f.classList.contains('dt-faq2'))return;var h=f.querySelector('h2'),ds=f.querySelectorAll('details');if(!h||!ds.length)return;
    var l=document.createElement('div');l.className='dt-faq-l';l.appendChild(h);var m=f.querySelector('.dt-faq-more');
    if(m)l.appendChild(m);else{var p=document.createElement('p');p.className='dt-faq-more';p.innerHTML='Nenašli jste odpověď? <a href="/kontakty/#napiste-nam">Napište nám</a>, rádi poradíme.';l.appendChild(p);}
    var r=document.createElement('div');r.className='dt-faq-r';ds.forEach(function(d){r.appendChild(d);});ds[0].open=true;
    while(f.firstChild)f.removeChild(f.firstChild);f.appendChild(l);f.appendChild(r);f.classList.add('dt-faq2');
    var cw=document.getElementById('content-wrapper'),ins=cw&&cw.querySelector(':scope > .content-wrapper-in');
    if(ins){var o=cw.querySelector(':scope > .dt-faq2');if(o)o.remove();ins.parentNode.insertBefore(f,ins.nextSibling);}});}
  function run(){step(head);step(sortbar);step(fhead);step(faq);step(upd);}
  var t;function later(){clearTimeout(t);t=setTimeout(run,60);}
  ready(function(){run();var c=document.getElementById('content');if(c&&window.MutationObserver)new MutationObserver(later).observe(c,{childList:true,subtree:true});});
  ['ShoptetDOMPageContentLoaded','ShoptetDOMPageMoreProductsLoaded'].forEach(function(ev){document.addEventListener(ev,later);});
  window.addEventListener('resize',function(){if(window.innerWidth>=992&&B.classList.contains('dt-fopen'))fopen(false);});
})();

/* v16: detail produktu – stav kroků v nákupním boxu, validace, klíčové parametry z Parametrů, hodnocení */
(function(){
  var B=document.body;if(!B||!B.classList.contains('type-detail'))return;
  function txt(e){return e?e.textContent.replace(/\s+/g,' ').trim():'';}
  function step(f){try{f();}catch(e){if(window.console)console.warn('DT',e);}}
  function ready(f){if(document.readyState!='loading')f();else document.addEventListener('DOMContentLoaded',f);}
  var form,alertBox;
  function stepVal(vl){var sh=vl.querySelector('.dt-shade.is-on .dt-shade-n');if(sh)return txt(sh);
    var r=vl.querySelector('input[type=radio]:checked');if(r&&r.value){var lb=vl.querySelector('label[for="'+r.id+'"]');return lb?txt(lb):r.value;}
    var sel=vl.querySelector('select');if(sel&&sel.value){var pk=vl.querySelector('.dt-pack.is-on');return pk?((pk.firstChild&&pk.firstChild.nodeType===3)?pk.firstChild.nodeValue.trim():txt(pk)):txt(sel.selectedOptions[0]);}
    return '';}
  function state(){if(!form)return [];var out=[];form.querySelectorAll('.variant-list').forEach(function(vl){var l=vl.querySelector('.dt-step');if(!l)return;var v=stepVal(vl);out.push({vl:vl,l:l,v:v});});return out;}
  function paint(){var st=state();if(!st.length)return;var all=true;
    st.forEach(function(s,i){var n=s.l.querySelector('.dt-num');var done=!!s.v;if(!done)all=false;s.l.classList.toggle('is-done',done);if(done)s.vl.classList.remove('is-err');if(n&&n.textContent!==(done?'✓':String(i+1)))n.textContent=done?'✓':String(i+1);
      var sv=s.l.querySelector('.dt-stepv');if(!sv){sv=document.createElement('span');sv.className='dt-stepv';s.l.appendChild(sv);}var svt=done?'· '+s.v:'';if(sv.textContent!==svt)sv.textContent=svt;
      var em=s.vl.querySelector('.dt-steperr');if(!em){em=document.createElement('p');em.className='dt-steperr';em.textContent=/odstín/i.test(txt(s.l))?'Klikněte na odstín, který chcete.':'Vyberte velikost balení, kterou chcete.';s.l.parentNode.insertBefore(em,s.l.nextSibling);}});
    form.classList.toggle('is-ready',all);if(all){form.classList.remove('is-err');if(alertBox)alertBox.hidden=true;}
    form.querySelectorAll('.availability-label').forEach(function(al){if(/^Zvolte variantu$/.test(txt(al))){al.textContent=st.length>1?'Dostupnost uvidíte po výběru odstínu a balení':'Dostupnost uvidíte po výběru balení';al.classList.add('dt-av-wait');}else if(!/^Dostupnost uvidíte/.test(txt(al)))al.classList.remove('dt-av-wait');});}
  function guard(e){var b=e.target.closest('.add-to-cart-button');if(!b||!form||!form.contains(b))return;var st=state();var miss=st.filter(function(s){return !s.v;});if(!miss.length)return;
    e.preventDefault();e.stopImmediatePropagation();miss.forEach(function(s){s.vl.classList.add('is-err');});form.classList.add('is-err');
    if(!alertBox){alertBox=document.createElement('p');alertBox.className='dt-buyalert';alertBox.setAttribute('role','alert');var tc=form.querySelector('.p-to-cart-block');tc.parentNode.insertBefore(alertBox,tc.nextSibling);}
    alertBox.hidden=false;alertBox.textContent=miss.length>1?'Nejdřív vyberte odstín a balení (krok 1 a 2 nahoře).':(/odstín/i.test(txt(miss[0].l))?'Ještě vyberte odstín (krok 1).':'Ještě vyberte balení (krok '+(st.indexOf(miss[0])+1)+').');
    miss[0].vl.scrollIntoView({behavior:'smooth',block:'center'});}
  function keys(){var t=document.querySelector('.dt-keytab tbody');var ext=document.querySelector('#extendedDescription table.detail-parameters');if(!t||!ext||t.dataset.dt)return;t.dataset.dt='1';
    var P={};ext.querySelectorAll('tr').forEach(function(tr){var th=txt(tr.querySelector('th')).replace(/:$/,''),td=tr.querySelector('td');if(th&&td&&!P[th])P[th]=td.innerHTML.trim();});
    var have={};t.querySelectorAll('th').forEach(function(th){have[txt(th)]=1;});var first=t.firstElementChild;
    ['Spotřeba','Ředidlo'].forEach(function(k){if(P[k]&&!have[k]){var tr=document.createElement('tr');tr.innerHTML='<th>'+k+'</th><td>'+P[k]+'</td>';t.insertBefore(tr,first);}});
    /* duplicitní řádky v Parametrech (stejný název) – nechá delší */
    var seen={};ext.querySelectorAll('tr').forEach(function(tr){var th=txt(tr.querySelector('th'));if(!th)return;if(seen[th]){var a=seen[th],b=tr;var keep=txt(a.querySelector('td')).length>=txt(b.querySelector('td')).length?a:b;(keep===a?b:a).remove();seen[th]=keep;}else seen[th]=tr;});}
  function rating(){var rt=document.getElementById('ratingTab');var a=document.querySelector('#p-detail-tabs a[href="#ratingTab"]')||document.querySelector('a.shp-accordion-link[href="#ratingTab"]')||document.querySelector('a[href="#ratingTab"]');if(!rt||!a||rt.dataset.dt)return;rt.dataset.dt='1';
    var n=rt.querySelectorAll('.vote-wrap, .comment-wrap, [data-testid=ratingItem]').length;a.textContent='Hodnocení ('+n+')';
    var h1=document.querySelector('.p-detail-inner-header h1');var name=(h1&&h1.firstChild&&h1.firstChild.nodeType===3?h1.firstChild.textContent:txt(h1)).replace(/\s+/g,' ').trim().replace(/^Detecha\s+/,'');
    var h=rt.querySelector(':scope > h2'),p=rt.querySelector(':scope > p[data-testid=textCommentNotice]'),trg=rt.querySelector('.rate-form-trigger');
    var items=[].slice.call(rt.querySelectorAll('.vote-wrap, [data-testid=ratingItem]'));var dist=[0,0,0,0,0],sum=0;
    items.forEach(function(it){var k=it.querySelectorAll('.star-on, .star.star-on').length;if(k>=1&&k<=5){dist[k-1]++;sum+=k;}});
    var cnt=dist.reduce(function(x,y){return x+y;},0)||n;var avg=cnt&&sum?(sum/cnt):0;
    var STAR='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>';
    function stars(v){var o='';for(var i=1;i<=5;i++)o+='<span class="dt-st'+(v>=i-0.25?' on':'')+'">'+STAR+'</span>';return o;}
    var side=document.createElement('aside');side.className='dt-rsum';
    side.innerHTML='<div class="dt-rsum-top">'+(avg?'<span class="dt-rsum-n">'+avg.toFixed(1).replace('.',',')+'</span>':'')+'<span class="dt-rsum-r"><span class="dt-stars" aria-hidden="true">'+stars(avg)+'</span><span class="dt-rsum-c">'+(cnt?('Celkem '+cnt+' '+(cnt==1?'recenze':(cnt<5?'recenze':'recenzí'))):'Zatím bez recenzí')+'</span></span></div>'+
      '<button type="button" class="dt-btn dt-rsum-add">Přidat recenzi</button>'+
      '<ul class="dt-rsum-bars">'+[5,4,3,2,1].map(function(k){var c=dist[k-1],pc=cnt?Math.round(c/cnt*100):0;return '<li><span class="dt-stars dt-stars-s" aria-label="'+k+' z 5">'+stars(k)+'</span><span class="dt-bar"><span style="width:'+pc+'%"></span></span><span class="dt-bar-n">'+c+'×</span></li>';}).join('')+'</ul>';
    var main=document.createElement('div');main.className='dt-rmain';
    if(h){h.textContent='Recenze zákazníků';main.appendChild(h);}
    if(p){if(!n){p.innerHTML='<strong>Recenze na e-shopu teprve sbíráme.</strong> Barvy Detecha vyrábíme v Novém Městě nad Metují od roku 1954 a dosud jste je kupovali hlavně v obchodech s barvami. Nově je najdete i na našem oficiálním e-shopu. Natírali jste už barvami Detecha? Podělte se o zkušenost – pomůžete ostatním s výběrem.'+' <a class="dt-rv-ref" href="#reference">Podívejte se, kde už naše barvy slouží&nbsp;→</a>';p.classList.add('dt-rv-empty');setTimeout(function(){if(!document.getElementById('reference')){var l=p.querySelector('.dt-rv-ref');if(l)l.remove();}},6000);}main.appendChild(p);}
    var wr=rt.querySelector('#ratingWrapper');if(wr)main.appendChild(wr);
    if(trg)trg.classList.add('dt-hide');
    var lay=document.createElement('div');lay.className='dt-rlay';lay.appendChild(side);lay.appendChild(main);rt.insertBefore(lay,rt.firstChild);
    side.querySelector('.dt-rsum-add').addEventListener('click',function(){var f=rt.querySelector('#rate-form');if(f){f.classList.remove('js-hidden');f.style.display='block';var i=f.querySelector('input:not([type=hidden])');f.scrollIntoView({behavior:'smooth',block:'start'});if(i)setTimeout(function(){i.focus({preventScroll:true});},400);}});
    var mh=document.querySelector('.p-detail-inner-header-mobile');var fl=document.querySelector('.p-detail-inner-header .dt-pflags');
    if(mh&&!mh.querySelector('.dt-pflags')&&fl)mh.insertBefore(fl.cloneNode(true),mh.firstChild);
    [document.querySelector('.p-detail-inner-header'),mh].forEach(function(hd){if(hd&&!hd.querySelector('.dt-rlink')){var r=document.createElement('a');r.className='dt-rlink';r.href='#ratingTab';r.textContent=n?('Hodnocení ('+n+') · Napsat hodnocení'):'Napsat hodnocení';if(!n)r.classList.add('dt-rlink-0');
      var sub=hd.querySelector('.dt-appendix, .p-appendix, h1 + *');hd.appendChild(r);
      r.addEventListener('click',function(e){e.preventDefault();var acc=a.closest('.shp-accordion');if(!acc||!acc.classList.contains('active'))a.click();var tb=document.getElementById('p-detail-tabs')||acc;if(tb)setTimeout(function(){window.scrollTo({top:tb.getBoundingClientRect().top+scrollY-12,behavior:'smooth'});},acc?700:0);setTimeout(function(){var bb=rt.querySelector('.dt-rsum-add');if(bb)bb.click();},acc?900:500);});}});}
  function rel(){document.querySelectorAll('.dt-relband .products-block').forEach(function(pb){var seen={};[].slice.call(pb.children).forEach(function(it){var a=it.querySelector('a[href]');var k=a?a.getAttribute('href'):'';if(!k)return;if(seen[k])it.remove();else seen[k]=1;});});}
  function calcPos(){if(!form)return;var box=form.querySelector('.dt-calc-box');var cb=form.querySelector('.p-to-cart-block');if(!box||!cb)return;var host=box.closest('.dt-calc')||box;if(host.dataset.moved)return;host.dataset.moved='1';cb.parentNode.insertBefore(host,cb.nextSibling);host.classList.add('dt-calc-below');
    var steps=form.querySelectorAll('.dt-step');var l=[].filter.call(steps,function(x){return /balení/i.test(x.textContent);})[0];
    if(l&&!l.querySelector('.dt-calc-link')){var a=document.createElement('a');a.href='#';a.className='dt-calc-link';a.textContent='Nevíte kolik? Spočítat';l.appendChild(a);a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();box.open=true;box.scrollIntoView({behavior:'smooth',block:'center'});var i=box.querySelector('input');if(i)setTimeout(function(){i.focus({preventScroll:true});},400);});}}
  function run(){form=document.getElementById('product-detail-form');step(paint);step(keys);step(rating);step(rel);step(calcPos);setTimeout(rel,800);setTimeout(rel,2500);}
  ready(function(){run();document.addEventListener('click',guard,true);
    if(form){form.addEventListener('click',function(){setTimeout(paint,60);setTimeout(paint,400);});form.addEventListener('change',function(){setTimeout(paint,60);});
      if(window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(paint,80);}).observe(form,{subtree:true,childList:true,characterData:true});}}});
})();

/* v18: článek Poradny – úzký sloupec, perex v hlavičce, FAQ (první otevřená), diskuze skrytá, „Mohlo by vás zajímat“ */
(function(){
  var B=document.body;if(!B||!B.classList.contains('type-post'))return;
  function ready(f){if(document.readyState!='loading')f();else document.addEventListener('DOMContentLoaded',f);}
  var MAP=[['betonovou-podlahu','77_detecha-izoban-5-kg.jpg'],['plechovou-strechu','53_detecha-superkov-5-kg.jpg'],['na-horach','59_detecha-superfest-5-kg.jpg'],['plot','44_detecha-karbolineum-extra-8-kg.jpg'],['plisen','101_detecha-detakryl-protiplisnovy-5-kg.jpg'],['rez','47_detecha-fest-primer-3-kg.jpg']];
  function pk(h){for(var i=0;i<MAP.length;i++)if(h.indexOf(MAP[i][0])>-1)return '/user/shop/detail/'+MAP[i][1];return '/user/shop/detail/44_detecha-karbolineum-extra-8-kg.jpg';}
  ready(function(){
    var d=document.querySelector('.news-item-detail');if(!d)return;B.classList.add('dt-postpage');
    var per=d.querySelector('.dt-art-perex'),t=d.querySelector('time'),h1=d.querySelector('h1');
    if(per&&(t||h1)){var ref=t||h1;ref.parentNode.insertBefore(per,ref.nextSibling);}
    d.querySelectorAll('.dt-faq').forEach(function(f){var x=f.querySelector('details');if(x)x.open=true;});
    [].forEach.call(document.querySelectorAll('#content h2, #content h3'),function(h){if(/^Diskuze\b/.test(h.textContent.trim())){var p=h.parentElement;if(!p||p.querySelector('.dt-art')||p.id==='content'){h.classList.add('dt-hide');return;}if(p.querySelector('.next-prev')){[].forEach.call(p.children,function(c){if(!c.querySelector('.next-prev')&&!c.classList.contains('next-prev'))c.classList.add('dt-hide');});}else p.classList.add('dt-hide');}});
    var np=document.querySelector('.next-prev');if(np)np.classList.add('dt-np');
    if(!window.fetch||!window.DOMParser||document.querySelector('.dt-artmore'))return;
    var here=location.pathname;
    fetch('/poradna/',{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(html){
      var doc=new DOMParser().parseFromString(html,'text/html');
      var items=[].slice.call(doc.querySelectorAll('#newsWrapper .news-item')).map(function(it){var a=it.querySelector('h2 a, h3 a');if(!a)return null;var href=a.getAttribute('href');var ds=it.querySelector('.description');var tx=ds?ds.textContent.replace(/\s+/g,' ').trim():'';if(tx.length>110)tx=tx.slice(0,107).replace(/\s\S*$/,'').replace(/[.,;:–-]+$/,'')+'…';return {h:href,t:a.textContent.trim(),d:tx};}).filter(function(x){return x&&x.h.replace(/^https?:\/\/[^/]+/,'')!==here;}).slice(0,3);
      if(!items.length)return;
      var s=document.createElement('section');s.className='dt-artmore';
      s.innerHTML='<h2>Mohlo by vás zajímat</h2><div class="dt-artmore-g">'+items.map(function(x){return '<a class="dt-artmore-c" href="'+x.h+'">'+(function(){var ph=DT.artPhoto&&DT.artPhoto(x.h);return ph?'<span class="dt-artmore-i dt-artmore-ph"><img src="'+ph.src+'" alt="" loading="lazy"></span>':'<span class="dt-artmore-i"><img src="'+pk(x.h)+'" alt="" loading="lazy"></span>';})()+'<span class="dt-artmore-b"><span class="dt-artmore-t">'+x.t+'</span>'+(x.d?'<span class="dt-artmore-p">'+x.d+'</span>':'')+'</span></a>';}).join('')+'</div>';
      var cw=document.getElementById('content-wrapper'),ins=cw&&cw.querySelector(':scope > .content-wrapper-in');if(ins)ins.parentNode.insertBefore(s,ins.nextSibling);else d.parentNode.appendChild(s);
    }).catch(function(){});
  });
})();

/* v157 zboží se opravdu přidalo do košíku: po povedeném přidání Shoptet nejdřív přepočítá počet v košíku (#header .cart-count dostane třídu full)
   a pak ohlásí ShoptetCartAddCartItem. Totéž ohlásí i po nepovedeném přidání a po prázdné odpovědi serveru, jen je pak počet nula nebo beze změny.
   ShoptetCartUpdated chodí z jakékoli změny košíku, proto se na něj nevážeme. Okno i potvrzení pod tlačítkem čekají na naši událost dt:added. */
(function(){
  var ok=null;
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.add-to-cart-button,[data-testid=buttonAddToCart],button.btn-cart,.p-tools button[type=submit],.dt-sbar .dt-sb-b'))ok=null;},true);
  document.addEventListener('ShoptetDOMCartCountUpdated',function(){ok=!!document.querySelector('#header .cart-count.full');});
  document.addEventListener('ShoptetCartAddCartItem',function(){var r=ok;ok=null;
    if(r)document.dispatchEvent(new CustomEvent('dt:added'));
    else if(r===false){document.dispatchEvent(new CustomEvent('dt:addfail'));if(window.showMessage)setTimeout(function(){showMessage('Zboží se nepodařilo přidat do košíku. Zkuste to prosím znovu.','error');},50);}});
  document.addEventListener('ShoptetCartUpdated',function(){ok=null;});
})();

/* v20: opravy po nezávislé kontrole – košík (potvrzení, prodávající v pokladně), EAN, Doporučujeme bez karuselu */
(function(){
  var B=document.body;if(!B)return;
  function txt(e){return e?e.textContent.replace(/\s+/g,' ').trim():'';}
  function ready(f){if(document.readyState!='loading')f();else document.addEventListener('DOMContentLoaded',f);}
  ready(function(){
    /* detail: prázdný EAN v Parametrech pryč, aria-label tlačítka, potvrzení přidání */
    if(B.classList.contains('type-detail')){
      document.querySelectorAll('#extendedDescription tr').forEach(function(tr){var th=txt(tr.querySelector('th'));if(/^EAN/.test(th)){var v=txt(tr.querySelector('td'));if(!v||/^[—–-]$|Zvolte/.test(v))tr.classList.add('dt-hide');}});
      var form=document.getElementById('product-detail-form'),btn=form&&form.querySelector('.add-to-cart-button');
      if(btn){var nm=txt(document.querySelector('.p-detail-inner-header h1'));btn.setAttribute('aria-label','Přidat do košíku: '+nm);}
      var st=null,armed=false;
      if(form)form.addEventListener('click',function(e){if(e.target.closest('.add-to-cart-button'))armed=true;});
      function box(){if(!st){st=document.createElement('p');st.setAttribute('role','status');var tc=form.querySelector('.p-to-cart-block');tc.parentNode.insertBefore(st,tc.nextSibling);}st.className='dt-buystatus';}
      function done(){if(!armed||!form)return;armed=false;
        var vals=[].map.call(form.querySelectorAll('.dt-stepv'),function(x){return txt(x).replace(/^·\s*/,'');}).filter(Boolean);
        var q=form.querySelector('input[name=amount]');var n=q?q.value:'1';
        box();st.innerHTML='✓ Přidáno do košíku: '+n+'× '+(vals.length?vals.slice().reverse().join(', odstín '):'produkt')+'. <a href="/kosik/">Přejít do košíku</a>';}
      document.addEventListener('dt:added',function(){setTimeout(done,50);});
      document.addEventListener('dt:addfail',function(){if(!armed||!form)return;armed=false;box();st.className='dt-buystatus is-err';st.textContent='Zboží se nepodařilo přidat do košíku. Zkuste to prosím znovu.';});
    }
    /* pokladna: prodávající */
    if(/^\/(kosik|objednavka)\//.test(location.pathname)&&!document.querySelector('.dt-seller')){
      var anchor=document.querySelector('.cart-summary, #checkoutSidebar, .order-summary, .cart-content .summary, .price-wrapper')||document.querySelector('.next-step');
      var d=document.createElement('p');d.className='dt-seller';d.innerHTML='Prodávající: KVADRANT ČÁSLAV, s.r.o.';
      var nx=document.querySelector('.next-step-forward, .next-step-button, .btn-conversion');
      var host=nx?(nx.closest('.next-step')||nx.parentElement):anchor;if(host&&host.parentNode)host.parentNode.insertBefore(d,host.nextSibling);
    }
    /* titulka: Doporučujeme jako mřížka bez duplikátů */
    function rec(){document.querySelectorAll('.dt-rec .products-block').forEach(function(pb){var seen={};[].slice.call(pb.children).forEach(function(it){var a=it.querySelector('a[href]');var k=a?a.getAttribute('href'):'';if(!k)return;if(seen[k]||it.classList.contains('slick-cloned'))it.remove();else seen[k]=1;});});}
    if(document.querySelector('.dt-rec')){rec();if(window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(rec,60);}).observe(document.querySelector('.dt-rec'),{childList:true,subtree:true});}}
  });
})();

/* v22: externí odkazy (Shoptet v patičce apod.) v novém okně */
(function(){function run(){document.querySelectorAll('#footer a[href^="http"]').forEach(function(a){if(a.hostname&&a.hostname!==location.hostname){a.target='_blank';var r=(a.rel||'').split(' ');if(r.indexOf('noopener')<0)r.push('noopener');a.rel=r.join(' ').trim();}});}
if(document.readyState!='loading')run();else document.addEventListener('DOMContentLoaded',run);})();
/* v28 karty produktů: řádek s povrchem a počtem odstínů, v kategorii Beton navíc štítky použití a zátěž (podle návrhu) */
(function(){
  var I={
    'karbolineum-extra':['Dřevo · střechy · 11 odstínů'],
    'karbolineum-olej':['Dřevo · 4 odstíny'],
    'fest-primer':['Kov · základ na rez'],
    'superkov':['Kov · střechy · 5 odstínů'],
    'superkov-satin':['Kov · střechy · 8 odstínů'],
    'superfest':['Kov · střechy · 4 odstíny'],
    'aluna':['Kov · střechy · stříbřitý'],
    'tlumex-plast':['Kov · podvozky · černý'],
    'tlumex-plast-plus':['Kov · podvozky · černý'],
    'detakryl-protiplisnovy':['Plísně · sněhobílý'],
    'detastop':['Plísně · koupelny, sklepy'],
    'detastop-koncentrat':['Plísně · interiér i exteriér'],
    'ekoban':['Beton · 1 odstín','Zátěž: mírná · 1 odstín',['Svislé stěny','Spíže','Technické místnosti']],
    'ekoban-forte':['Beton · 1 odstín','Zátěž: střední · 1 odstín',['Kočárkárny','Kolárny','Schody','Sklepy']],
    'ekoban-forte-plus':['Beton · 4 odstíny','Zátěž: vyšší · 4 odstíny',['Balkóny','Dílny','Garáže','Lodžie']],
    'izoban':['Beton · 9 odstínů','Zátěž: vysoká · 9 odstínů',['Bazén','Balkón','Garáž']],
    'epoxyban':['Beton · 11 odstínů','Zátěž: extrémní · 11 odstínů',['Garáž','Dílna','Komerční prostory','Fitness','Sklep']],
    'estedien-ek-90':['Beton · bezbarvý','Bezbarvý',['Sklep','Zámková dlažba','Jímky','Zdivo','Umělý pískovec']],
    'ekoban-lak':['Beton · bezbarvý','Bezbarvý',['Korkové podlahy','Sokly']],
    'protiskluzova-prisada':['Beton · přísada do nátěrů','Přidává se do nátěrů podlah',['Garáže','Sklady','Schodiště','Dílny']]
  };
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function run(){
    var beton=/^\/natery-na-beton-a-podlahy\//.test(location.pathname);
    document.querySelectorAll('.product .p a.name').forEach(function(a){
      var box=a.parentNode;if(!box||box.querySelector('.dt-cinfo'))return;
      var m=(a.getAttribute('href')||'').match(/\/detecha-([a-z0-9-]+)\/?$/);if(!m||!I[m[1]])return;var d=I[m[1]],h='';
      if(beton&&d[2])h+='<div class="dt-utags" aria-label="Vhodné na">'+d[2].map(function(t){return '<span class="dt-utag">'+esc(t)+'</span>';}).join('')+'</div>';
      h+='<p class="dt-cinfo">'+(function(a){return a.map(function(x,i){return '<span'+(x.length>22?' class="dt-ci-l"':'')+'>'+x+(i<a.length-1?' ·':'')+'</span>';}).join(' ');})(esc(beton&&d[1]?d[1]:d[0]).split(' · '))+'</p>';
      a.insertAdjacentHTML('afterend',h);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  var t;if(window.MutationObserver)new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,120);}).observe(document.body,{childList:true,subtree:true});
})();

/* v27 hlavička: kontakt na zákaznickou péči (foto, telefon, hodiny) + plovoucí hlavička – při scrollu dolů zůstává řádek s logem, při scrollu nahoru se ukáže i menu */
(function(){
  var PHONE='+420 777 777 777',TEL='+420777777777',HOURS='Po–Pá 8:00–16:00',PHOTO='';
  var SVG_HEAD='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/></svg>';
  var SVG_TEL='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>';
  function isOpen(){try{var d=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Prague'}));var w=d.getDay(),m=d.getHours()*60+d.getMinutes();return w>=1&&w<=5&&m>=480&&m<960;}catch(e){return false;}}
  function contact(){
    var nb=document.querySelector('#header .navigation-buttons');if(!nb||nb.querySelector('.dt-hcall'))return;
    var a=document.createElement('a');a.className='dt-hcall'+(isOpen()?' is-open':'');a.href='tel:'+TEL;
    a.setAttribute('aria-label','Zavolat na '+PHONE+' ('+HOURS+')');
    a.innerHTML='<span class="dt-hcall-pic" aria-hidden="true">'+(PHOTO?'<img src="'+PHOTO+'" alt="" width="44" height="44">':SVG_HEAD)+'</span><span class="dt-hcall-ico" aria-hidden="true">'+SVG_TEL+'</span><span class="dt-hcall-txt"><b>'+PHONE+'</b><small>'+HOURS+'</small></span>';
    nb.insertBefore(a,nb.firstChild);
  }
  function floating(){
    if(document.documentElement.getAttribute('data-dtf'))return;document.documentElement.setAttribute('data-dtf','1');
    var A=null,sa=null,B=null,sb=null,lastY=window.scrollY,dir=0,tick=false,de=document.documentElement;
    function sp(el){var p=el.previousElementSibling;if(p&&p.classList.contains('dt-hsp'))return p;var d=document.createElement('div');d.className='dt-hsp';el.parentNode.insertBefore(d,el);return d;}
    function reset(){[A,B].forEach(function(e){if(e){e.classList.remove('dt-hfix','dt-hshow');e.style.top='';}});[sa,sb].forEach(function(e){if(e)e.style.height='0';});}
    function pick(){
      reset();var desk=window.innerWidth>=1100;
      /* desktop: při scrollu zůstává jen tmavý pruh „Doprava zdarma“, při scrollu nahoru pod ním vyjede menu; mobil/tablet: řádek s logem + čipy */
      var a=desk?document.querySelector('.top-navigation-bar'):document.querySelector('#header .header-top');
      A=a&&a.offsetHeight?a:null;sa=A?sp(A):null;
      var b=desk?document.querySelector('#header .header-bottom'):document.querySelector('.dt-mbar .dt-chips');
      B=b&&b.offsetHeight?b:null;sb=B?sp(B):null;
    }
    function top(el){return el.getBoundingClientRect().top+window.scrollY;}
    function upd(){
      tick=false;var y=window.scrollY;
      if(y>lastY+4)dir=1;else if(y<lastY-4)dir=-1;
      if(Math.abs(y-lastY)>4)lastY=y;
      if(document.body.classList.contains('dt-fopen'))return;
      var H=document.getElementById('header'),nf=window.innerWidth<1100&&H&&getComputedStyle(H).position==='fixed',hA=0,fa=false;
      if(nf){if(A){A.classList.remove('dt-hfix');sa.style.height='0';}hA=H.offsetHeight;fa=true;}
      else if(A){hA=A.offsetHeight;fa=y>top(sa)+0.5;A.classList.toggle('dt-hfix',fa);sa.style.height=fa?hA+'px':'0';}
      de.style.setProperty('--dt-hoff',(fa?hA:0)+'px');
      if(B){
        var hB=B.offsetHeight||sb.offsetHeight,fb=fa&&(top(sb)-y<hA);
        if(fb&&!B.classList.contains('dt-hfix')){B.classList.add('dt-hfix');sb.style.height=hB+'px';}
        else if(!fb&&B.classList.contains('dt-hfix')){B.classList.remove('dt-hfix','dt-hshow');sb.style.height='0';B.style.top='';}
        if(fb){B.classList.toggle('dt-hshow',dir<0);if(B.style.top!==hA+'px')B.style.top=hA+'px';de.style.setProperty('--dt-mtop',(hA+hB)+'px');}
      }
    }
    pick();upd();
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});
    var rw=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth===rw)return;rw=window.innerWidth;pick();upd();});
  }
  function run(){contact();if(!document.body.classList.contains('ordering-process'))setTimeout(floating,50);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* v30 fotky k článkům (Unsplash, licence umožňuje komerční použití zdarma) – úvodní fotka pod perexem */
(function(){
  function run(){var art=document.querySelector('.dt-art');if(!art||art.querySelector('.dt-art-hero')||!window.DT||!DT.artPhoto)return;
    var p=DT.artPhoto(location.pathname,1600);if(!p)return;
    var f=document.createElement('figure');f.className='dt-art-hero';f.innerHTML='<img src="'+p.src+'" alt="'+p.alt+'" width="1600" height="900">';
    var per=document.querySelector('.dt-art-perex');if(per&&per.parentNode)per.parentNode.insertBefore(f,per.nextSibling);else art.insertBefore(f,art.firstChild);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,60);});else setTimeout(run,60);
})();

/* v32 stránka Kontakty – lidská verze (podle Denatury): kontakt s fotkou, sociální sítě, formulář, časté dotazy, důležité odkazy, údaje firem */
(function(){
  if(!/^\/kontakty\/?$/.test(location.pathname))return;
  var PHONE='+420 777 777 777',TEL='+420777777777',HOURS='Po–Pá 8:00–16:00',MAIL='eshop@detecha.cz';
  var IMG='https://images.unsplash.com/photo-1560793385-81f522e9b4d8?w=1100&q=80&auto=format&fit=crop';
  var HEAD='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/></svg>';
  var FB='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/></svg>';
  var IG='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>';
  var ARR='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function open(){try{var d=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Prague'}));var w=d.getDay(),m=d.getHours()*60+d.getMinutes();return w>=1&&w<=5&&m>=480&&m<960;}catch(e){return false;}}
  var FAQ=[
    ['Jak rychle zboží odešlete?','Objednávky odesíláme do 3 pracovních dnů. Při nákupu od 2 500 Kč máte dopravu zdarma. Možnosti dopravy a ceny najdete na stránce <a href="/doprava-a-platba/">Doprava a platba</a>.'],
    ['Kolik barvy potřebuji?','Na stránce každé barvy je kalkulačka spotřeby. Zadáte plochu a počet vrstev a ukáže vám, jaké balení koupit. Na savém nebo starém podkladu počítejte s větší spotřebou.'],
    ['Jakou barvu zvolit na můj povrch?','Napište nám, co natíráte. Fotku povrchu můžete poslat na eshop@detecha.cz. Poradíme vám konkrétní nátěr i postup. Návody krok za krokem najdete také v <a href="/poradna/">Poradně</a>.'],
    ['Kde najdu technický a bezpečnostní list?','U každého produktu v záložce <strong>Ke stažení</strong>. Najdete tam technický list, bezpečnostní list a další dokumenty ke stažení v PDF.'],
    ['Jak můžu vrátit zboží?','Zboží můžete vrátit do 14 dnů od převzetí bez udání důvodu. Postup a formulář najdete na stránce <a href="/odstoupeni-od-smlouvy/">Odstoupení od smlouvy</a>.']
  ];
  var LINKS=[['/doprava-a-platba/','Doprava a platba','Možnosti dopravy a způsoby platby'],['/reklamace/','Reklamace a záruka','Jak postupovat, když něco nesedí'],['/odstoupeni-od-smlouvy/','Vrácení zboží','Do 14 dnů bez udání důvodu'],['/obchodni-podminky/','Obchodní podmínky','Pravidla nákupu na e-shopu'],['/poradna/','Poradna','Návody a odpovědi na časté otázky'],['/vsechny-produkty/','Všechny produkty','Barvy a nátěry Detecha']];
  function build(){
    var host=document.querySelector('#content .content-inner, #content [itemprop="about"], #content .pageArticleDetail, #content article')||document.querySelector('#content');
    if(!host||document.querySelector('.dt-kp'))return;
    var h1=document.querySelector('#content h1');
    var w=document.createElement('div');w.className='dt-kp';
    w.innerHTML=
    '<section class="dt-kp-hero"><div class="dt-kp-hero-t">'+
      '<h1>Kontakt</h1><p class="dt-kp-lead">Potřebujete poradit? Máte otázky k našim barvám a nátěrům?</p>'+
      '<p class="dt-kp-lab">Zákaznická péče</p>'+
      '<div class="dt-kp-row"><span class="dt-kp-pic'+(open()?' is-open':'')+'" aria-hidden="true">'+HEAD+'</span>'+
        '<div class="dt-kp-c"><a class="dt-kp-big" href="tel:'+TEL+'">'+PHONE+'</a><span>'+HOURS+'</span></div>'+
        '<div class="dt-kp-c"><a class="dt-kp-big" href="mailto:'+MAIL+'">'+MAIL+'</a><span>objednávky a reklamace, odpovídáme v pracovní dny</span></div></div>'+
      '<p class="dt-kp-lab dt-kp-lab2">Sledujte nás na sociálních sítích</p><div class="dt-kp-soc">'+
        '<a href="https://www.facebook.com/detecha.cz" target="_blank" rel="noopener" aria-label="Detecha na Facebooku (otevře se v novém okně)" class="dt-soc-fb" title="Facebook"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="#0866FF" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg></a>'+
        '<a href="https://www.instagram.com/detecha.cz/" target="_blank" rel="noopener" aria-label="Detecha na Instagramu (otevře se v novém okně)" class="dt-soc-ig" title="Instagram"><svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><defs><radialGradient id="dtIgG" cx="28%" cy="105%" r="130%"><stop offset="0" stop-color="#FFD776"/><stop offset=".1" stop-color="#F3A554"/><stop offset=".45" stop-color="#F15C3C"/><stop offset=".65" stop-color="#D2327E"/><stop offset=".9" stop-color="#7C3BD1"/></radialGradient></defs><path fill="url(#dtIgG)" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg></a></div>'+
    '</div><div class="dt-kp-hero-i"><img src="'+IMG+'" alt="Natírání dřevěného prvku štětcem" width="1100" height="733"></div></section>'+
    '<section class="dt-kp-two"><div class="dt-kp-form" id="napiste-nam"><h2>Napište nám zprávu</h2><p class="dt-kp-intro">Máte otázku k produktu nebo objednávce? Napište&nbsp;nám.<br class="dt-br-d"> Pokud řešíte konkrétní povrch, popište, co&nbsp;natíráte.</p><div class="dt-kp-formbox"><p class="dt-kp-load">Načítám formulář…</p></div></div>'+
    '<div class="dt-kp-faq dt-faq"><h2>Nejčastěji se ptáte</h2><p>Odpovědi na nejčastější dotazy najdete rovnou tady.</p><div class="dt-kp-faqlist">'+
      FAQ.map(function(q,i){return '<details'+(i===0&&!(window.matchMedia&&matchMedia('(max-width:767px)').matches)?' open':'')+'><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>';}).join('')+
      '<a class="dt-kp-more" href="/poradna/">Další odpovědi v Poradně '+ARR+'</a></div></div></section>'+
    '<div class="dt-kp-band"><section class="dt-kp-links"><h2>Důležité odkazy</h2><div class="dt-kp-lgrid">'+LINKS.map(function(l){return '<a href="'+l[0]+'"><strong>'+l[1]+'</strong><span>'+l[2]+'</span><i class="dt-kp-chev" aria-hidden="true"></i></a>';}).join('')+'</div></section>'+
    '<section class="dt-kp-co">'+
      '<div><h3>Prodávající a provozovatel e-shopu</h3><p>KVADRANT ČÁSLAV, s.r.o.<br>Husova 215/37<br>286 01 Čáslav<br>IČO 26482967, DIČ CZ26482967</p><p class="dt-kp-co-n">Vyřizuje objednávky, platby, dopravu, reklamace i vrácení zboží. Zapsaná u Městského soudu v Praze, oddíl C, vložka 85103.</p></div>'+
      '<div><h3>Adresa pro vrácení zboží</h3><p>KVADRANT ČÁSLAV, s.r.o.<br>Husova 215/37<br>286 01 Čáslav</p><p class="dt-kp-co-n">Než zboží pošlete, dejte nám prosím vědět – poradíme, jak hořlavé zboží bezpečně zabalit.</p></div>'+
      '<div><h3>Výrobce a vlastník značky</h3><p>DETECHA, chemické výrobní družstvo<br>Husovo náměstí 1208<br>549 01 Nové Město nad Metují<br>IČO 00029785</p><p class="dt-kp-co-n">Barvy a nátěry vyrábíme od roku 1954.</p></div></section></div>';
    host.innerHTML='';host.appendChild(w);
    if(location.hash==='#napiste-nam'){var go=function(){var t=document.getElementById('napiste-nam');if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--dt-hoff'))||72)-16});};setTimeout(go,80);setTimeout(go,700);}if(h1&&!w.contains(h1))h1.style.display='none';
    document.body.classList.add('dt-kontakty');
    fetch('/napiste-nam/',{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){
      var d=new DOMParser().parseFromString(t,'text/html');var f=d.querySelector('form[action*="MailForm"]');var box=w.querySelector('.dt-kp-formbox');
      if(!f){box.innerHTML='<p>Napište nám na <a href="mailto:'+MAIL+'">'+MAIL+'</a>.</p>';return;}
      f.classList.add('dt-kp-f');box.innerHTML='';box.appendChild(document.importNode(f,true));
      var b=box.querySelector('button[type="submit"]');if(b){b.className='dt-btn';b.textContent='Odeslat zprávu';}
      box.querySelectorAll('textarea').forEach(function(x){x.rows=5;});
    }).catch(function(){var box=w.querySelector('.dt-kp-formbox');if(box)box.innerHTML='<p>Napište nám na <a href="mailto:'+MAIL+'">'+MAIL+'</a>.</p>';});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

/* v33 Kontakt v hlavním menu vedle Poradny + výzvy „Napište nám / Zeptat se“ vedou rovnou na formulář */
(function(){
  function run(){
    var ul=document.querySelector('#navigation .menu-level-1');
    if(ul&&!ul.querySelector('.dt-menu-kontakt')){var li=document.createElement('li');li.className='dt-menu-kontakt';var on=/^\/kontakty\/?$/.test(location.pathname);li.innerHTML='<a href="/kontakty/"'+(on?' aria-current="page" class="active"':'')+'><b>Kontakt</b></a>';
      var po=ul.querySelector('a[href*="/poradna/"]');var pl=po?po.closest('li'):null;if(pl&&pl.parentNode===ul)ul.insertBefore(li,pl.nextSibling);else ul.appendChild(li);}
    document.querySelectorAll('a[href="/kontakty/"],a[href$="myshoptet.com/kontakty/"]').forEach(function(a){if(/zeptat|napsat|napište|napiste|poradit|dotaz/i.test(a.textContent))a.setAttribute('href','/kontakty/#napiste-nam');});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* v34 e-mail: když počítač nemá nastavený poštovní program, kliknutí na e-mail nic neudělá – proto adresu zároveň zkopírujeme a dáme vědět */
(function(){
  var t;function toast(msg){var el=document.querySelector('.dt-toast');if(!el){el=document.createElement('div');el.className='dt-toast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el);}
    el.textContent=msg;el.classList.add('is-on');clearTimeout(t);t=setTimeout(function(){el.classList.remove('is-on');},4500);}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="mailto:"]');if(!a)return;var mail=a.getAttribute('href').replace(/^mailto:/,'').split('?')[0];
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(mail).then(function(){toast('E-mail '+mail+' jsme zkopírovali. Pokud se neotevřela vaše pošta, stačí ho vložit do nové zprávy.');},function(){});}}catch(err){}
  });
})();

/* v38 karty produktů: barevné vzorky odstínů (jako v návrhu) – zákazník hned vidí, jaké barvy produkt má */
(function(){
  var D={"karbolineum-extra": [["jantar", "#D9822B", "jantar"], ["pinie", "#E0A042", "pinie"], ["dub", "#C88A2E", "dub"], ["ořech", "#8E6420", "orech"], ["mahagon", "#B8461E", "mahagon"], ["palisandr", "#2E1A10", "palisandr"], ["jedle", "#3D4A1C", "jedle"], ["třešeň", "#6E2A14", "tresen"], ["kaštan", "#7A3518", "kastan"], ["teak", "#3A2012", "teak"], ["bezbarvý", "#E8CFA0", "bezbarvy"]], "karbolineum-olej": [["bezbarvý", "#E8CFA0", "bezbarvy"], ["cedr", "#B5642E", "cedr"], ["javor", "#E2C28A", "javor"], ["zlatý dub", "#C99A4A", "zlaty-dub"]], "superkov": [["šedý", "#8A8D8F", "sedy"], ["černý", "#1E1E1E", "cerny"], ["hnědý", "#5B3A29", "hnedy"], ["červenohnědý", "#7A2E1F", "cervenohnedy"], ["zelený", "#2F5D3A", "zeleny"]], "superkov-satin": [["hnědý (čokoládový) RAL 8017", "#45322E", "hnedy-cokoladovy-ral-8017"], ["hnědý (ořechový) RAL 8011", "#5B3A29", "hnedy-orechovy-ral-8011"], ["šedý (antracitový) RAL 7016", "#383E42", "sedy-antracitovy-ral-7016"], ["zelený (mechový) RAL 6005", "#114232", "zeleny-mechovy-ral-6005"], ["červenohnědý", "#7A2E1F", "cervenohnedy"], ["bílý RAL 9003", "#F4F4F4", "bily-ral-9003"], ["šedý (oblázkový) RAL 7032", "#B8B799", "sedy-oblazkovy-ral-7032"], ["šedý (pastelový) RAL 7040", "#9DA1AA", "sedy-pastelovy-ral-7040"]], "superfest": [["červenohnědý", "#7A2E1F", "cervenohnedy"], ["hnědý", "#5B3A29", "hnedy"], ["světle šedý", "#B5B8B1", "svetle-sedy"], ["zelený", "#2F5D3A", "zeleny"]], "ekoban-forte-plus": [["světle šedý RAL 7035", "#CBD0CC", "svetle-sedy-ral-7035"], ["tmavě šedý RAL 7045", "#91969A", "tmave-sedy-ral-7045"], ["béžový RAL 1001", "#D0B084", "bezovy-ral-1001"], ["světle zelený RAL 6021", "#89AC76", "svetle-zeleny-ral-6021"]], "izoban": [["červenohnědý", "#7A2E1F", "cervenohnedy"], ["zelený", "#2F5D3A", "zeleny"], ["šedý", "#8A8D8F", "sedy"], ["modrý", "#2B5C8A", "modry"], ["béžový RAL 1001", "#D0B084", "bezovy-ral-1001"], ["světle zelený RAL 6021", "#89AC76", "svetle-zeleny-ral-6021"], ["bílý RAL 9003", "#F4F4F4", "bily-ral-9003"], ["žlutý RAL 1023", "#F7B500", "zluty-ral-1023"], ["černý RAL 9004", "#2A2A2C", "cerny-ral-9004"]], "epoxyban": [["šedý RAL 7045", "#91969A", "sedy-ral-7045"], ["žlutý RAL 1023", "#F7B500", "zluty-ral-1023"], ["červený RAL 3000", "#AF2B1E", "cerveny-ral-3000"], ["tyrkysový RAL 6034", "#7FB5B5", "tyrkysovy-ral-6034"], ["modrý RAL 5012", "#3B83BD", "modry-ral-5012"], ["tmavě šedý RAL 7011", "#434B4D", "tmave-sedy-ral-7011"], ["světle šedý RAL 7035", "#CBD0CC", "svetle-sedy-ral-7035"], ["bílý RAL 9003", "#F4F4F4", "bily-ral-9003"], ["slonová kost RAL 1015", "#E6D2B5", "slonova-kost-ral-1015"], ["červenohnědý", "#7A2E1F", "cervenohnedy"], ["oblázkový šedý RAL 7032", "#B8B799", "oblazkovy-sedy-ral-7032"]], "aluna": [["stříbřitý", "#C0C0C0", "stribrny"]], "tlumex-plast": [["černý", "#1E1E1E", "cerny"]], "tlumex-plast-plus": [["černý", "#1E1E1E", "cerny"]], "detakryl-protiplisnovy": [["sněhobílý", "#FFFFFF", "snehobily"]], "ekoban": [["šedý", "#8A8D8F", "sedy"]], "ekoban-forte": [["šedý (pastelový) RAL 7040", "#9DA1AA", "sedy-pastelovy-ral-7040"]], "ekoban-lak": [["bezbarvý", "#EDE9E0", "bezbarvy"]], "estedien-ek-90": [["bezbarvý", "#EDE9E0", "bezbarvy"]], "fest-primer": [["transparentní", "#EDE9E0", "transparentni"]]};
  window.DT=window.DT||{};window.DT.shades=D;
  function run(){
    document.querySelectorAll('.product .p a.name').forEach(function(a){
      var box=a.parentNode;if(!box||box.querySelector('.dt-cshades'))return;
      var m=(a.getAttribute('href')||'').match(/\/detecha-([a-z0-9-]+)\/?$/);if(!m||!D[m[1]])return;var L=D[m[1]],mob=window.innerWidth<768,st=mob?27:30,cw=box.clientWidth,cs=getComputedStyle(box);cw-=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0);var max=cw>80?Math.max(3,Math.floor((cw+(mob?5:6))/st)):(mob?6:9),h='';
      L.slice(0,L.length>max?max-1:max).forEach(function(s){var img=m[1]==='karbolineum-extra'?'url('+DT_BASE+'img/odstiny/detecha-'+m[1]+'-'+s[2]+'.webp) center/cover,':'';var bg=(!img&&/bezbarv|transparent/.test(s[0]))?'repeating-conic-gradient(#DCDCD4 0 25%,#fff 0 50%) 0 0/8px 8px':img+s[1];h+='<span class="dt-cshade" title="'+s[0]+'" style="background:'+bg+'"></span>';});
      if(L.length>max)h+='<span class="dt-cshade-more">+'+(L.length-max+1)+'</span>';
      var d=document.createElement('div');d.className='dt-cshades';d.setAttribute('aria-label','Odstíny: '+L.map(function(s){return s[0];}).join(', '));d.innerHTML=h;d.setAttribute('data-n',L.length);
      var info=box.querySelector('.dt-cinfo');(info||a).insertAdjacentElement('afterend',d);
    });
  }
  function fit(d){if(!d.clientWidth)return;var dots=[].slice.call(d.querySelectorAll('.dt-cshade')),n=+d.getAttribute('data-n')||dots.length,more=d.querySelector('.dt-cshade-more');
    dots.forEach(function(x){x.style.display='';});if(more)more.parentNode.removeChild(more);
    if(dots.length===n&&d.scrollWidth<=d.clientWidth+1)return;
    more=document.createElement('span');more.className='dt-cshade-more';d.appendChild(more);
    var shown=dots.length;if(shown===n){shown--;dots[shown].style.display='none';}
    while(shown>1){more.textContent='+'+(n-shown);if(d.scrollWidth<=d.clientWidth+1)break;shown--;dots[shown].style.display='none';}}
  function fitAll(){document.querySelectorAll('.dt-cshades').forEach(fit);}
  function go(){run();fitAll();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  window.addEventListener('load',fitAll);var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fitAll,150);});
  var t;if(window.MutationObserver)new MutationObserver(function(ms){for(var k=0;k<ms.length;k++){var g=ms[k].target;if(!(g.closest&&g.closest('.dt-cshades'))){clearTimeout(t);t=setTimeout(go,150);return;}}}).observe(document.body,{childList:true,subtree:true});
})();

/* v40 filtr podle barvy (odstíny z karet seskupené do barevných rodin) + kompaktní dlouhé filtry */
(function(){
  var FAM=[['bila','Bílá','#F4F4F4',/bíl|sněhobíl|slonov/],['seda','Šedá a stříbrná','#8A8D8F',/šed|stříbr|antracit/],['cerna','Černá','#1E1E1E',/čern/],
    ['hneda','Hnědá a dřevo','#8E6420',/hněd|ořech|palisandr|teak|kaštan|cedr|dub|jantar|pinie|javor/],['cervena','Červená','#9B3220',/červen|mahagon|třešeň/],
    ['zelena','Zelená','#2F5D3A',/zelen|jedle/],['modra','Modrá a tyrkysová','#2B5C8A',/modr|tyrkys/],['zluta','Žlutá a béžová','#E3B04B',/žlut|béž/],['bezbarva','Bezbarvá','',/bezbarv/]];
  var sel=[],H=document.documentElement;
  (location.hash.match(/barva=([a-z,]+)/)||[,''])[1].split(',').forEach(function(k){if(k&&FAM.some(function(f){return f[0]===k;}))sel.push(k);});
  function famOf(name){name=name.toLowerCase();if(/bezbarv|transparent/.test(name))return 'bezbarva';if(/červenohněd/.test(name))return 'cervena';for(var i=0;i<FAM.length;i++)if(FAM[i][3].test(name))return FAM[i][0];return null;}
  function slug(card){var a=card.querySelector('a.name')||card.querySelector('a[href*="/detecha-"]');var m=a&&(a.getAttribute('href')||'').match(/\/detecha-([a-z0-9-]+)\/?$/);return m?m[1]:null;}
  function fams(card){if(card.dtF)return card.dtF;var D=(window.DT&&window.DT.shades)||{},s=slug(card),o={};(D[s]||[]).forEach(function(x){var f=famOf(x[0]);if(f)o[f]=1;});card.dtF=o;return o;}
  function pl(n){return n==1?'produkt':(n>=2&&n<=4?'produkty':'produktů');}
  function apply(){var cards=[].slice.call(document.querySelectorAll('#products .product')),vis=0;
    cards.forEach(function(c){var f=fams(c),ok=!sel.length||sel.some(function(k){return f[k];});c.classList.toggle('dt-chide',!ok);if(ok)vis++;});
    if(sel.length)H.setAttribute('data-dtbarva',sel.join(','));else H.removeAttribute('data-dtbarva');
    var n=sel.length?vis:null;document.querySelectorAll('.dt-count').forEach(function(e){if(n!==null){if(!e.dataset.dtOrig)e.dataset.dtOrig=e.textContent;e.textContent=n+' '+pl(n);}else if(e.dataset.dtOrig){e.textContent=e.dataset.dtOrig;delete e.dataset.dtOrig;}});
    var fb=document.querySelector('.dt-fbtn');if(fb){var f0=document.getElementById('filters'),na=(f0?f0.querySelectorAll('input[type=checkbox]:checked').length:0)+sel.length,bd=fb.querySelector('.dt-fbadge');if(na){if(!bd){bd=document.createElement('b');bd.className='dt-fbadge';fb.appendChild(bd);}bd.textContent=na;}else if(bd&&!/[?&](priceMin|priceMax)/.test(location.search))bd.remove();}
    var fc=document.querySelector('.dt-fh .dt-fclear');if(fc&&sel.length)fc.hidden=false;
    var sh=document.querySelector('.dt-fdf .dt-fshow');if(sh&&n!==null)sh.textContent='Zobrazit '+n+' '+pl(n);
    try{tags();}catch(e){}
    var pr=document.getElementById('products'),em=document.querySelector('.dt-cempty');
    if(pr&&sel.length&&!vis){if(!em){em=document.createElement('div');em.className='dt-cempty';em.innerHTML='<p>V této kombinaci filtrů nemáme žádný nátěr.</p><button type="button">Zrušit výběr barvy</button>';em.querySelector('button').addEventListener('click',function(){sel=[];sync();});pr.parentNode.insertBefore(em,pr);}}else if(em)em.remove();
    if(location.hash&&!/^#barva=/.test(location.hash))return;var url=location.pathname+location.search+(sel.length?'#barva='+sel.join(','):'');if(location.hash!==(sel.length?'#barva='+sel.join(','):'')&&history.replaceState)history.replaceState(history.state,'',url);}
  function tags(){var pr=document.getElementById('products');if(!pr)return;var w=document.querySelector('.dt-ftags');var items=[];
    sel.forEach(function(k){var f=FAM.filter(function(x){return x[0]===k;})[0];if(f)items.push({t:f[1],c:f[2],k:k});});
    document.querySelectorAll('#filters input[type=checkbox]:checked').forEach(function(i){var l=document.querySelector('label[for="'+i.id+'"]')||i.parentNode.querySelector('label');if(!l)return;var t=(l.childNodes[0]&&l.childNodes[0].nodeType===3?l.childNodes[0].nodeValue:l.textContent).replace(/\s+/g,' ').replace(/\d+$/,'').trim();items.push({t:t,i:i});});
    if(!items.length){if(w)w.remove();return;}
    if(!w){w=document.createElement('div');w.className='dt-ftags';pr.parentNode.insertBefore(w,pr);w.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.k){var j=sel.indexOf(b.dataset.k);if(j>-1)sel.splice(j,1);sync();}else if(b._i){b._i.click();}else if(b.classList.contains('dt-ftag-all')){var a=document.querySelector('.dt-fclear');sel=[];if(a&&document.querySelector('#filters input:checked'))location.href=a.getAttribute('href');else sync();}});}
    w.innerHTML='';items.forEach(function(it){var b=document.createElement('button');b.type='button';b.className='dt-ftag';b.setAttribute('aria-label','Zrušit filtr '+it.t);b.innerHTML=(it.k?'<i style="background:'+(it.c||'repeating-conic-gradient(#DCDCD4 0 25%,#fff 0 50%) 0 0/8px 8px')+'"></i>':'')+'<span></span><b aria-hidden="true">×</b>';b.querySelector('span').textContent=it.t;if(it.k)b.dataset.k=it.k;else b._i=it.i;w.appendChild(b);});
    if(items.length>1){var a=document.createElement('button');a.type='button';a.className='dt-ftag-all';a.textContent='Zrušit vše';w.appendChild(a);}}
  function sync(){document.querySelectorAll('.dt-sw').forEach(function(b){var on=sel.indexOf(b.dataset.f)>-1;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on?'true':'false');});apply();}
  function build(){var f=document.getElementById('filters'),pr=document.getElementById('products');if(!f||!pr)return;
    var cards=document.querySelectorAll('#products .product');if(!cards.length)return;
    var cnt={};[].forEach.call(cards,function(c){var o=fams(c);for(var k in o)cnt[k]=(cnt[k]||0)+1;});
    var key=FAM.map(function(x){return cnt[x[0]]||0;}).join('.');var old=f.querySelector('.dt-fbarva');
    if(old&&old.dataset.k===key){apply();return;}if(old)old.remove();
    var fs=FAM.filter(function(x){return cnt[x[0]];});if(fs.length<2){sel=[];apply();return;}
    sel=sel.filter(function(k){return cnt[k];});
    var h='<h4>Barva</h4><div class="dt-sws" role="group" aria-label="Filtrovat podle barvy">';
    fs.forEach(function(x){h+='<button type="button" class="dt-sw" data-f="'+x[0]+'" aria-pressed="false"><i class="dt-swd'+(x[0]==='bezbarva'?' dt-swd-0':'')+'"'+(x[2]?' style="background:'+x[2]+'"':'')+'></i><span>'+x[1]+'</span><em>'+cnt[x[0]]+'</em></button>';});
    h+='</div>';var el=document.createElement('div');el.className='filter-section dt-fbarva';el.dataset.k=key;el.innerHTML=h;
    el.addEventListener('click',function(e){var b=e.target.closest('.dt-sw');if(!b)return;var k=b.dataset.f,i=sel.indexOf(k);if(i>-1)sel.splice(i,1);else sel.push(k);sync();});
    var pv=/^\/vsechny-produkty\//.test(location.pathname)?secByTitle(f,/^Povrch/):null;var sl=f.querySelector('.slider-wrapper');if(pv&&pv.parentNode)pv.parentNode.insertBefore(el,pv.nextSibling);else if(sl&&sl.parentNode)sl.parentNode.insertBefore(el,sl.nextSibling);else f.insertBefore(el,f.firstChild);
    sync();}
  /* dlouhé seznamy filtrů: prvních 6, zbytek pod „Zobrazit další“ */
  function secByTitle(f,re){var h=[].filter.call(f.querySelectorAll('.filter-section h4'),function(x){return re.test((x.textContent||'').trim());})[0];return h?h.closest('.filter-section'):null;}
  /* hodnoty filtrů seřadit podle počtu produktů v kategorii (pořadí se zapamatuje, aby položky při klikání neskákaly) */
  var ORDK='dtFord2:'+location.pathname,ORD=null;try{ORD=JSON.parse(sessionStorage.getItem(ORDK)||'null');}catch(e){}
  function lab(r){var l=r.querySelector('label');if(!l)return '';var t=l.childNodes[0]&&l.childNodes[0].nodeType===3?l.childNodes[0].nodeValue:l.textContent;return (t||'').replace(/\s+/g,' ').replace(/\d+$/,'').trim();}
  function sortRows(){var f=document.getElementById('filters');if(!f)return;var active=!!f.querySelector('input[type=checkbox]:checked')||sel.length;
    if(!ORD&&!active){ORD={};f.querySelectorAll('fieldset').forEach(function(fs){var h=fs.closest('.filter-section');var t=h&&h.querySelector('h4');if(!t||!/^Kde použít/.test(t.textContent.trim()))return;var rows=[].filter.call(fs.children,function(d){return d.tagName==='DIV'&&d.querySelector('input[type=checkbox]');});
      var arr=rows.map(function(r,i){var c=r.querySelector('.filter-count');return {n:lab(r),c:c?parseInt((c.textContent||'').replace(/\D/g,''),10)||0:0,i:i};});arr.sort(function(a,b){return (b.c-a.c)||(a.i-b.i);});ORD[t.textContent.trim()]=arr.map(function(a){return a.n;});});
      try{sessionStorage.setItem(ORDK,JSON.stringify(ORD));}catch(e){}}
    if(!ORD)return;f.querySelectorAll('fieldset').forEach(function(fs){if(fs.dataset.dtSorted)return;var h=fs.closest('.filter-section');var t=h&&h.querySelector('h4');var o=t&&ORD[t.textContent.trim()];if(!o)return;var rows=[].filter.call(fs.children,function(d){return d.tagName==='DIV'&&d.querySelector('input[type=checkbox]');});var anchor=rows.length?rows[rows.length-1].nextSibling:null;
      rows.slice().sort(function(a,b){var ia=o.indexOf(lab(a)),ib=o.indexOf(lab(b));return (ia<0?999:ia)-(ib<0?999:ib);}).forEach(function(r){fs.insertBefore(r,anchor);});fs.dataset.dtSorted='1';});}
  var OPEN=/^\/(barvy-na-strechy|barvy-na-kov)\//.test(location.pathname);
  function more(){document.querySelectorAll('#filters fieldset').forEach(function(fs){if(fs.querySelector('.dt-fmore'))return;if(OPEN){var hh=fs.closest('.filter-section');var tt=hh&&hh.querySelector('h4');if(tt&&/^Kde použít/.test(tt.textContent.trim()))return;}
    var rows=[].filter.call(fs.children,function(d){return d.tagName==='DIV'&&d.querySelector('input[type=checkbox]');});if(rows.length<=7)return;
    var hid=0;rows.forEach(function(r,i){if(i>=6&&!r.querySelector('input:checked')){r.classList.add('dt-fextra');hid++;}});if(!hid)return;
    var b=document.createElement('button');b.type='button';b.className='dt-fmore';b.setAttribute('aria-expanded','false');b.textContent='Zobrazit další ('+hid+')';
    b.addEventListener('click',function(){var o=fs.classList.toggle('dt-fopen-all');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Zobrazit méně':'Zobrazit další ('+hid+')';});fs.appendChild(b);});}
  function run(){try{build();}catch(e){}try{sortRows();}catch(e){}try{more();}catch(e){}}
  var t;function later(){clearTimeout(t);t=setTimeout(run,120);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  if(window.MutationObserver)new MutationObserver(function(m){for(var i=0;i<m.length;i++){var n=m[i].target;if(n.closest&&n.closest('.dt-fbarva,.dt-count,.dt-fdf,.dt-cempty,.dt-ftags,.dt-fbtn'))continue;if(n.classList&&(n.classList.contains('dt-ftags')))continue;later();return;}}).observe(document.body,{childList:true,subtree:true});
  ['ShoptetDOMPageContentLoaded','ShoptetDOMPageMoreProductsLoaded'].forEach(function(ev){document.addEventListener(ev,later);});
})();

/* v43/v56 srovnávací tabulky v kategoriích (beton, kov, střechy) */
(function(){
  var C={
    '/natery-na-beton-a-podlahy/':{h:'Který nátěr na beton vybrat?',p:'Rozhoduje hlavně zátěž: co po podlaze bude chodit nebo jezdit a jestli na ni poteče voda.',c:['Nátěr','Zátěž','Typicky na','Ředidlo','Vydatnost z 1 kg<br><small>(1 vrstva)</small>','Lesk','Odstíny'],r:[
      ['ekoban','Ekoban','Mírná – pěší provoz','Šatny, spíže, stěny','Voda','5,5–7 m²','Mat','1'],
      ['ekoban-forte','Ekoban forte','Střední, odolný olejům','Dílny, sklady, schody','Voda','6–7,5 m²','Polomat','1'],
      ['ekoban-forte-plus','Ekoban forte plus','Vyšší – auta','Garáže, vjezdy','Voda','6–7,5 m²','Polomat','4'],
      ['izoban','Izoban','Vysoká + trvale mokro','Garáže, bazény, jímky (atest SZÚ)','S 6005','6–8 m²','Hedvábný lesk','9'],
      ['epoxyban','Epoxyban','Extrémní','Provozy, sklady, litá podlaha','S 6300','3,5 m²','Lesk','11'],
      ['estedien-ek-90','Estedien EK 90','Impregnace, bez barvy','Beton, dlažba, zdivo (styk s potravinami)','S 6005','2–5 m²','–','Bezbarvý']]},
    '/barvy-na-kov/':{h:'Kterou barvu na kov vybrat?',p:'Na zdravý kov stačí barva 2 v 1 – základ i vrch v jednom. Rez a staré nedočištěné nátěry nejdřív ošetřete Fest primerem.',c:['Nátěr','K čemu','Vzhled','Vydatnost z 1 kg<br><small>(1 vrstva)</small>','Ředidlo','Odstíny'],r:[
      ['fest-primer','Fest primer','Základ na zbytkovou rez a staré nátěry','Transparentní','15–20 m²','Neředí se','–'],
      ['superkov','Superkov','Základ i vrch – ploty, střechy, konstrukce','Mat','7–9 m²','S 6005 / S 6006','5'],
      ['superkov-satin','Superkov satin','Základ i vrch, modernější vzhled','Pololesk','9–11 m²','S 6005','8'],
      ['superfest','Superfest','Základ i vrch do drsných podmínek','Polomat','6–8 m²','S 6006','4'],
      ['aluna','Aluna','Vrchní barva na pozink a hliník','Stříbřitý, hedvábný lesk','7–10 m²','S 6005','1'],
      ['tlumex-plast','Tlumex plast','Podvozky aut, kovové konstrukce','Asfaltový, černý','3–4 m²','S 6006','1'],
      ['tlumex-plast-plus','Tlumex plast plus','Podvozky, žlaby, nádrže (atest na pitnou vodu)','Asfaltový, černý','1–2 m²','S 6005 / S 6006','1']]},
    '/barvy-na-strechy/':{h:'Kterou barvu na střechu vybrat?',p:'Na plechovou střechu stačí barva 2 v 1 – základ i vrch v jednom. Na šindelové střechy je <a href="/detecha-karbolineum-extra/">Karbolineum extra</a>.',c:['Nátěr','Na jakou střechu','Vzhled','Vydatnost z 1 kg<br><small>(1 vrstva)</small>','Ředidlo','Odstíny'],r:[
      ['superkov','Superkov','Plechová střecha, běžné podmínky','Mat','7–9 m²','S 6005 / S 6006','5'],
      ['superkov-satin','Superkov satin','Plechová střecha, RAL odstíny','Pololesk','9–11 m²','S 6005','8'],
      ['superfest','Superfest','Plech na horách a v drsném počasí','Polomat','6–8 m²','S 6006','4'],
      ['aluna','Aluna','Pozinkovaný plech, stříbrný vzhled','Stříbřitý, hedvábný lesk','7–10 m²','S 6005','1'],
      ['fest-primer','Fest primer','Základ na rezavá místa před nátěrem','Transparentní','15–20 m²','Neředí se','–'],
      ['tlumex-plast-plus','Tlumex plast plus','Žlaby a svody','Asfaltový, černý','1–2 m²','S 6005 / S 6006','1']]}
  };
  var cfg=C[location.pathname];if(!cfg)return;
  function build(){var cw=document.getElementById('content-wrapper');if(!cw||document.getElementById('dt-srovnani'))return;var ins=cw.querySelector(':scope > .content-wrapper-in');if(!ins)return;
    var h='<section class="dt-cmp" id="dt-srovnani" aria-labelledby="dt-cmp-h"><div class="dt-cmp-head"><h2 id="dt-cmp-h">'+cfg.h+'</h2><p>'+cfg.p+'</p></div><div class="dt-cmp-scroll" tabindex="0" role="region" aria-label="Srovnání (posuňte do strany)"><table><thead><tr>'+cfg.c.map(function(c){return '<th scope="col">'+c+'</th>';}).join('')+'</tr></thead><tbody>';
    cfg.r.forEach(function(r){h+='<tr><th scope="row"><a href="/detecha-'+r[0]+'/">'+r[1]+'</a></th>'+r.slice(2).map(function(x){return '<td>'+x+'</td>';}).join('')+'</tr>';});
    h+='</tbody></table></div><p class="dt-cmp-note">Vydatnost je orientační, záleží na podkladu. Přesné údaje jsou v technickém listu u každého produktu. Nevíte si rady? <a href="#pruvodce">Pomůžeme s výběrem</a>.</p></section>';
    var w=document.createElement('div');w.innerHTML=h;var sec=w.firstChild;var faq=cw.querySelector(':scope > .dt-faq2');
    if(faq)cw.insertBefore(sec,faq);else ins.parentNode.insertBefore(sec,ins.nextSibling);}
  function run(){try{build();var s=document.getElementById('dt-srovnani'),cw=document.getElementById('content-wrapper'),faq=cw&&cw.querySelector(':scope > .dt-faq2');if(s&&faq&&s.nextElementSibling!==faq)cw.insertBefore(s,faq);}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  setTimeout(run,600);setTimeout(run,1500);
})();

/* v44 detail produktu: upozornění k odstínům + lepivý pruh „Do košíku“ na mobilu */
(function(){
  var form;function txt(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():'';}
  function note(){form=document.getElementById('product-detail-form');if(!form)return;var sh=form.querySelector('.dt-shades');if(!sh||form.querySelector('.dt-shnote'))return;
    var p=document.createElement('p');p.className='dt-shnote';p.textContent='Odstíny na obrazovce jsou orientační. Výsledný vzhled ovlivní podklad, jeho savost a počet vrstev.';sh.parentNode.insertBefore(p,sh.nextSibling);}
  var bar,blk,vis=false;
  function price(){var c=[].slice.call(document.querySelectorAll('.p-final-price-wrapper .price-final-holder, .p-final-price-wrapper .price-final, .price-final-holder'));
    var v=c.filter(function(e){return e.getClientRects().length&&!e.querySelector('.price-final-holder');})[0]||c[0];var t=txt(v);var m=t.match(/(od\s*)?\d[\d\s\u00a0]*Kč/i);return m?m[0].replace(/^od\s*/i,'od ').replace(/\s+/g,' '):t;}
  function upd(){if(!bar||!form)return;var ready=form.classList.contains('is-ready');var steps=[].slice.call(form.querySelectorAll('.variant-list .dt-step'));
    var vals=steps.map(function(l){var v=l.querySelector('.dt-stepv');return txt(v).replace(/^·\s*/,'');}).filter(Boolean);
    var miss=steps.filter(function(l){return !l.classList.contains('is-done');}).map(function(l){return /odstín/i.test(txt(l))?'odstín':'balení';});
    var v=ready||!steps.length?vals.join(' · '):(miss.length===steps.length?'Vyberte '+miss.join(' a '):'Ještě vyberte '+miss.join(' a '));
    bar.querySelector('.dt-sb-p').textContent=price();bar.querySelector('.dt-sb-v').textContent=v;bar.querySelector('.dt-sb-b').textContent=ready||!steps.length?'Do košíku':'Vybrat';}
  function show(v){if(!bar||v===vis)return;vis=v;bar.classList.toggle('is-on',v);bar.setAttribute('aria-hidden',v?'false':'true');document.documentElement.classList.toggle('dt-sb-on',v);if(v)upd();}
  function sticky(){if(bar||!form)return;blk=form.querySelector('.p-to-cart-block');var btn=form.querySelector('.add-to-cart-button');if(!blk||!btn)return;
    bar=document.createElement('div');bar.className='dt-sbar';bar.setAttribute('aria-hidden','true');
    var h1=document.querySelector('.p-detail-inner h1, h1');var im=document.querySelector('.p-image img');bar.innerHTML=(im?'<img class="dt-sb-i" src="'+(im.getAttribute('src')||'').replace('/big/','/detail/').split('?')[0]+'" alt="" width="56" height="42">':'')+'<span class="dt-sb-n">'+(h1?(function(){var c=h1.cloneNode(true);c.querySelectorAll('.product-appendix').forEach(function(x){x.remove();});return c.textContent.replace(/\s+/g,' ').trim();})():'')+'</span><div class="dt-sb-t"><b class="dt-sb-p"></b><span class="dt-sb-v"></span></div><button type="button" class="dt-sb-b">Do košíku</button>';
    document.body.appendChild(bar);
    bar.querySelector('.dt-sb-b').addEventListener('click',function(){var b=form.querySelector('.add-to-cart-button');if(!form.classList.contains('is-ready')){var miss=form.querySelector('.variant-list .dt-step:not(.is-done)');(miss||blk).scrollIntoView({behavior:'smooth',block:'center'});if(b)b.click();return;}if(b)b.click();});
    if('IntersectionObserver' in window){new IntersectionObserver(function(en){en.forEach(function(e){show(!e.isIntersecting&&(window.innerWidth<768||e.boundingClientRect.top<0));});}).observe(blk);}
    form.addEventListener('click',function(){setTimeout(upd,250);});form.addEventListener('change',function(){setTimeout(upd,250);});}
  function run(){try{note();}catch(e){}try{sticky();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  setTimeout(run,800);setTimeout(run,2000);
})();

/* v46 průvodce výběrem nátěru – 2 otázky → doporučený produkt (+ doplněk). Otevírá každý odkaz na #pruvodce */
(function(){
  var T={
    start:{q:'Co budete natírat?',o:[['drevo','Dřevo','Plot, pergola, terasa, zahradní nábytek'],['kov','Kov','Plot, zábradlí, konstrukce, podvozek'],['strecha','Střechu','Plech, pozink, šindel'],['beton','Beton a podlahu','Garáž, sklep, dílna, balkón'],['plisen','Plíseň','Koupelna, sklep, fasáda']]},
    drevo:{q:'Co přesně natíráte?',o:[['r:karb-extra','Plot, pergolu, dřevostavbu nebo šindel'],['r:karb-olej','Terasu, dřevěnou podlahu nebo zahradní nábytek']]},
    kov:{q:'V jakém stavu je kov?',o:[['r:superkov','Nový nebo dobře očištěný od rzi'],['r:fest','Se zbytky rzi nebo starého nátěru, které nejdou dočistit'],['r:aluna','Pozink nebo hliník – chci stříbrný vzhled'],['r:tlumex','Podvozek auta, žlaby nebo nádrže'],['r:superfest','Venku v drsných podmínkách (hory, mráz, vítr)']]},
    strecha:{q:'Jakou máte střechu?',o:[['r:str-plech','Plechovou'],['r:superfest','Plechovou na horách nebo v drsném počasí'],['r:aluna','Pozinkovanou – chci stříbrný vzhled'],['r:karb-extra','Šindelovou (dřevěnou)']]},
    beton:{q:'Co bude po podlaze chodit nebo jezdit?',o:[['r:ekoban','Jen lidé – šatna, spíž, technická místnost'],['r:ekoban-forte','Dílna nebo sklad, může ukápnout olej'],['r:ekoban-forte-plus','Auto – garáž, vjezd; nebo balkón'],['r:izoban','Bude trvale mokro – bazén, jímka'],['r:epoxyban','Extrémní zátěž – provoz, vozíky'],['r:estedien','Nechci barvu, jen impregnaci (beton, dlažba)']]},
    plisen:{q:'Co potřebujete?',o:[['r:detastop','Odstranit plíseň z menší plochy (koupelna, spáry)'],['r:detastop-k','Ošetřit velkou plochu (fasáda, střecha, sklep)'],['r:detakryl','Přemalovat stěnu, aby se plíseň nevracela']]}
  };
  var PROT=['protiskluzova-prisada','Do barvy přidejte Protiskluzovou přísadu – podlaha méně klouže a pneumatiky méně pískají.'];
  var DETA=['detakryl-protiplisnovy','V interiéru pak přemalujte protiplísňovou barvou Detakryl.'];
  var R={
    'karb-extra':['karbolineum-extra','Impregnační, ochranná a dekorativní lazura 3v1 v 11 odstínech. Na ploty, pergoly, dřevostavby i šindelové střechy.'],
    'karb-olej':['karbolineum-olej','Olej na dřevěné podlahy, terasy a zahradní nábytek. Bezbarvý nebo ve 3 odstínech.'],
    'superkov':['superkov','Antikorozní základ i vrchní barva v jednom, matná, v 5 odstínech.',['superkov-satin','Chcete pololesklý, modernější vzhled? Vyberte Superkov satin v 8 odstínech.']],
    'fest':['fest-primer','Základní nátěr na staré a nedočištěné nátěry se zbytkovou rzí.',['superkov','Potom natřete vrchní barvou Superkov v odstínu, který chcete.']],
    'aluna':['aluna','Vrchní hliníková barva se stříbřitým vzhledem, nejen na pozink.'],
    'tlumex':['tlumex-plast','Pružný asfaltový antikorozní nátěr na podvozky aut a kovové konstrukce. Černý.',['tlumex-plast-plus','Na žlaby a nádrže je odolnější verze plus s atestem na pitnou vodu.']],
    'superfest':['superfest','Základní i vrchní barva pro náročné podmínky. Zůstává pružná i při velkých výkyvech teplot.'],
    'str-plech':['superkov','Na plechovou střechu stačí jedna barva – základ i vrch zároveň. Matná, 5 odstínů.',['superkov-satin','Pro pololesklý vzhled vyberte Superkov satin v 8 odstínech.']],
    'ekoban':['ekoban','Vodou ředitelná barva na beton pro mírnou zátěž. Šedá.'],
    'ekoban-forte':['ekoban-forte','Vodou ředitelná barva na beton pro střední zátěž, odolná olejům.'],
    'ekoban-forte-plus':['ekoban-forte-plus','Barva na beton pro vyšší zátěž, ideální do garáží. 4 odstíny.',PROT],
    'izoban':['izoban','Mechanicky i voděodolná barva na beton s atestem SZÚ pro bazény. 9 odstínů.',PROT],
    'epoxyban':['epoxyban','Dvousložkový epoxidový nátěr pro extrémní zatížení, i jako litá podlaha. 11 odstínů.',PROT],
    'estedien':['estedien-ek-90','Bezbarvý impregnační lak na beton, dlažbu a zdivo s atestem na styk s potravinami.'],
    'detastop':['detastop','Přípravek k přímému použití proti plísním, řasám a mechům v interiéru i exteriéru.',DETA],
    'detastop-k':['detastop-koncentrat','Koncentrát se ředí vodou, 1 litr vystačí na 100–200 m².'],
    'detakryl':['detakryl-protiplisnovy','Sněhobílá malířská barva s preventivním účinkem proti plísním.',['detastop','Plíseň nejdřív odstraňte přípravkem Detastop.']]
  };
  var NAMES={'karbolineum-extra':'Karbolineum extra','karbolineum-olej':'Karbolineum olej','superkov':'Superkov','superkov-satin':'Superkov satin','fest-primer':'Fest primer','aluna':'Aluna','tlumex-plast':'Tlumex plast','tlumex-plast-plus':'Tlumex plast plus','superfest':'Superfest','ekoban':'Ekoban','ekoban-forte':'Ekoban forte','ekoban-forte-plus':'Ekoban forte plus','izoban':'Izoban','epoxyban':'Epoxyban','estedien-ek-90':'Estedien EK 90','detastop':'Detastop','detastop-koncentrat':'Detastop koncentrát','detakryl-protiplisnovy':'Detakryl protiplísňový','protiskluzova-prisada':'Protiskluzová přísada'};
  var IC={drevo:'<path d="M4 20V8l4-4 4 4v12M12 20V8l4-4 4 4v12M2 12h20M2 16h20"/>',kov:'<path d="M3 21V9h18v12M3 13h18M3 17h18M7 9V5M17 9V5"/>',strecha:'<path d="M2 12l10-8 10 8M5 10v10h14V10"/>',beton:'<path d="M3 20h18M5 20V9h14v11M9 20v-5h6v5"/>',plisen:'<circle cx="8" cy="9" r="2.5"/><circle cx="15.5" cy="7" r="1.6"/><circle cx="16" cy="14" r="3"/><circle cx="8.5" cy="16.5" r="1.5"/>'};
  var dlg,box,hist=[],ret=null,info={};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function prod(slug){var u='/detecha-'+slug+'/';var x=info[u];return {u:u,n:'Detecha '+(NAMES[slug]||slug),img:x&&x[2]};}
  function loadInfo(){if(window.DT&&window.DT.megaLoad)window.DT.megaLoad().then(function(d){d.forEach(function(c){c.p.forEach(function(x){info[x[0]]=x;});});if(dlg&&dlg.classList.contains('is-on')&&box.dataset.res)render(box.dataset.res);}).catch(function(){});}
  function build(){if(dlg)return;dlg=document.createElement('div');dlg.className='dt-wz';dlg.hidden=true;
    dlg.innerHTML='<div class="dt-wz-bg" data-x="1"></div><div class="dt-wz-p" role="dialog" aria-modal="true" aria-labelledby="dt-wz-h"><div class="dt-wz-top"><button type="button" class="dt-wz-back" hidden>← Zpět</button><span class="dt-wz-step"></span><button type="button" class="dt-wz-x" data-x="1" aria-label="Zavřít průvodce"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="dt-wz-b"></div></div>';
    document.body.appendChild(dlg);box=dlg.querySelector('.dt-wz-b');
    dlg.addEventListener('click',function(e){if(e.target.closest('[data-x]')){close();return;}var o=e.target.closest('.dt-wz-o');if(o){var k=o.dataset.k;if(k.indexOf('r:')===0){hist.push(box.dataset.node);render(k.slice(2));}else{hist.push(box.dataset.node);node(k);}return;}
      if(e.target.closest('.dt-wz-back')){var p=hist.pop();node(p||'start');}if(e.target.closest('.dt-wz-again')){hist=[];node('start');}});
    document.addEventListener('keydown',function(e){if(!dlg.classList.contains('is-on'))return;if(e.key==='Escape')close();if(e.key==='Tab'){var f=[].filter.call(dlg.querySelectorAll('button:not([hidden]),a[href]'),function(x){return x.offsetParent;});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});}
  function head(n,txt){dlg.querySelector('.dt-wz-step').textContent=txt;var b=dlg.querySelector('.dt-wz-back');b.hidden=!hist.length;}
  function node(k){var t=T[k];box.dataset.node=k;delete box.dataset.res;head(k,k==='start'?'Průvodce výběrem · krok 1 ze 2':'Průvodce výběrem · krok 2 ze 2');
    var h='<h2 id="dt-wz-h">'+esc(t.q)+'</h2><div class="dt-wz-os'+(k==='start'?' dt-wz-os-ic':'')+'">';
    t.o.forEach(function(o){h+='<button type="button" class="dt-wz-o" data-k="'+o[0]+'">'+(IC[o[0]]?'<span class="dt-wz-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[o[0]]+'</svg></span>':'')+'<span class="dt-wz-ot"><b>'+esc(o[1])+'</b>'+(o[2]?'<small>'+esc(o[2])+'</small>':'')+'</span><span class="dt-wz-ar" aria-hidden="true">→</span></button>';});
    box.innerHTML=h+'</div><p class="dt-wz-foot">Nevíte? <a href="/kontakty/#napiste-nam">Napište nám</a>, poradíme.</p>';var f=box.querySelector('.dt-wz-o');if(f)f.focus();}
  function card(slug,why,main){var p=prod(slug);return '<a class="dt-wz-r'+(main?' is-main':'')+'" href="'+p.u+'">'+(p.img?'<img src="'+esc(p.img)+'" alt="" width="80" height="80">':'<span class="dt-wz-noimg"></span>')+'<span class="dt-wz-rt"><b>'+esc(p.n)+'</b><span>'+esc(why)+'</span>'+(main?'<em>'+(/^(ekoban|aluna|tlumex-plast|tlumex-plast-plus|detakryl-protiplisnovy|ekoban-forte|ekoban-lak|estedien-ek-90|fest-primer)$/.test(slug)?'Vybrat balení →':'Vybrat odstín a balení →')+'</em>':'')+'</span></a>';}
  function render(k){var r=R[k];if(!r)return;box.dataset.res=k;head('', 'Průvodce výběrem · doporučení');
    var h='<h2 id="dt-wz-h">Doporučujeme</h2>'+card(r[0],r[1],true);if(r[2])h+='<p class="dt-wz-plus">Hodí se k tomu</p>'+card(r[2][0],r[2][1],false);
    h+='<div class="dt-wz-acts"><button type="button" class="dt-wz-again">Začít znovu</button><a href="/kontakty/#napiste-nam">Chci poradit od člověka</a></div>';box.innerHTML=h;var m=box.querySelector('.dt-wz-r');if(m)m.focus();}
  var pushed=false;function open(){build();loadInfo();try{var nc=document.querySelector('.navigation-close');var nv=document.getElementById('navigation');if(nc&&nv&&nv.getBoundingClientRect().width>100)nc.click();}catch(e){}if(!pushed&&history.pushState){history.pushState({dtwz:1},'');pushed=true;}ret=document.activeElement;hist=[];node('start');dlg.hidden=false;requestAnimationFrame(function(){dlg.classList.add('is-on');});document.documentElement.classList.add('dt-wz-open');var f=box.querySelector('.dt-wz-o');if(f)f.focus();}
  var lastClose=0;function close(fromPop){if(!dlg)return;lastClose=Date.now();if(pushed&&!fromPop){pushed=false;history.back();}pushed=false;dlg.classList.remove('is-on');dlg.hidden=true;document.documentElement.classList.remove('dt-wz-open');if(location.hash==='#pruvodce'&&history.replaceState)history.replaceState(history.state,'',location.pathname+location.search);if(ret&&ret.focus)ret.focus();}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href$="#pruvodce"]');if(!a)return;var u=a.getAttribute('href');if(u!=='#pruvodce'&&u.replace(/#pruvodce$/,'')!==location.pathname)return;e.preventDefault();open();});
  function boot(){if(location.hash==='#pruvodce')open();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
  window.addEventListener('hashchange',function(){if(location.hash==='#pruvodce'&&Date.now()-lastClose>1500)open();});
  window.addEventListener('popstate',function(){if(dlg&&dlg.classList.contains('is-on')){pushed=false;close(true);}});
  window.DT=window.DT||{};window.DT.wizard=open;
})();

/* v47 jistoty pod tlačítkem košíku, chytřejší prázdné vyhledávání, vlastní 404 */
(function(){
  function txt(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():'';}
  var CATS=[['/barvy-na-drevo/','Na dřevo'],['/barvy-na-kov/','Na kov'],['/barvy-na-strechy/','Na střechy'],['/natery-na-beton-a-podlahy/','Na beton a podlahy'],['/proti-plisnim/','Proti plísním']];
  var I={truck:'<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>',back:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'};
  function ic(k){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[k]+'</svg>';}
  function trust(){var f=document.getElementById('product-detail-form');if(!f||f.querySelector('.dt-trust'))return;var b=f.querySelector('.p-to-cart-block');if(!b)return;
    var u=document.createElement('ul');u.className='dt-trust';u.innerHTML='<li>'+ic('truck')+'<span><b>Doprava zdarma od 2 500 Kč</b>, jinak od 85 Kč</span></li><li>'+ic('back')+'<span>Vrácení do 14 dnů bez udání důvodu</span></li><li>'+ic('shield')+'<span>Originál přímo od výrobce Detecha</span></li>';
    var al=f.querySelector('.dt-buyalert');(al||b).parentNode.insertBefore(u,(al||b).nextSibling);}
  var SYN=[
    [/rez|rzi|rezav|koroz/i,'Na rez a korozi',[['/detecha-fest-primer/','Fest primer','základ na zbytkovou rez'],['/detecha-superkov/','Superkov','antikorozní základ i vrch'],['/detecha-superfest/','Superfest','do náročných podmínek']]],
    [/plot|zábradl|zabradl|branka|vrat/i,'Na ploty a zábradlí',[['/detecha-karbolineum-extra/','Karbolineum extra','dřevěný plot'],['/detecha-superkov/','Superkov','kovový plot'],['/detecha-superkov-satin/','Superkov satin','kov, pololesk']]],
    [/garáž|garaz|podlah|beton/i,'Na beton a podlahy',[['/detecha-ekoban-forte-plus/','Ekoban forte plus','garáže'],['/detecha-izoban/','Izoban','garáže, bazény'],['/detecha-epoxyban/','Epoxyban','extrémní zátěž']]],
    [/plís|plis|řas|ras|mech/i,'Proti plísním',[['/detecha-detastop/','Detastop','menší plochy'],['/detecha-detastop-koncentrat/','Detastop koncentrát','velké plochy'],['/detecha-detakryl-protiplisnovy/','Detakryl','protiplísňová barva']]],
    [/šindel|sindel|lazur|dřev|drev|pergol|altán|altan/i,'Na dřevo',[['/detecha-karbolineum-extra/','Karbolineum extra','lazura 3v1'],['/detecha-karbolineum-olej/','Karbolineum olej','terasy a nábytek']]],
    [/teras|nábyt|nabyt|olej/i,'Na terasy a nábytek',[['/detecha-karbolineum-olej/','Karbolineum olej','olej na dřevo']]],
    [/pozink|zinek|hliník|hlinik|stříbr|stribr/i,'Na pozink',[['/detecha-aluna/','Aluna','stříbřitá barva'],['/detecha-superkov/','Superkov','na pozinkované podklady']]],
    [/bazén|bazen|jímk|jimk/i,'Na bazény',[['/detecha-izoban/','Izoban','atest SZÚ']]],
    [/střech|strech|plech|okap|žlab|zlab/i,'Na střechy',[['/detecha-superkov/','Superkov','plechové střechy'],['/detecha-superfest/','Superfest','střechy na horách'],['/detecha-tlumex-plast-plus/','Tlumex plast plus','žlaby a svody']]],
    [/podvoz|auto|asfalt/i,'Na podvozky',[['/detecha-tlumex-plast/','Tlumex plast','podvozky aut'],['/detecha-tlumex-plast-plus/','Tlumex plast plus','vysoce odolný']]]
  ];
  function tiles(){return '<div class="dt-nf-cats">'+CATS.map(function(c){return '<a href="'+c[0]+'">'+c[1]+'</a>';}).join('')+'<a href="/vsechny-produkty/">Všechny produkty</a></div>';}
  function help(){return '<div class="dt-nf-help"><a class="dt-btn" href="#pruvodce">Vybrat nátěr ve 2 krocích</a><a class="dt-ghost" href="/kontakty/#napiste-nam">Napsat dotaz</a></div>';}
  function search(){if(!/^\/vyhledavani\//.test(location.pathname)||document.querySelector('.dt-nf'))return;var q=(location.search.match(/[?&]string=([^&]*)/)||[,''])[1];try{q=decodeURIComponent(q.replace(/\+/g,' '));}catch(e){}
    if(document.querySelector('#products .product, .products-page .product'))return;var c=document.getElementById('content');if(!c)return;
    var hit=SYN.filter(function(s){return s[0].test(q);});var h='<section class="dt-nf"><h2>'+(hit.length?'Možná hledáte':'Nenašli jste, co hledáte?')+'</h2>';
    hit.slice(0,2).forEach(function(s){h+='<p class="dt-nf-k">'+s[1]+'</p><div class="dt-nf-list">'+s[2].map(function(x){return '<a href="'+x[0]+'"><b>Detecha '+x[1]+'</b><span>'+x[2]+'</span></a>';}).join('')+'</div>';});
    h+='<p class="dt-nf-k">Projděte kategorie</p>'+tiles()+help()+'</section>';var w=document.createElement('div');w.innerHTML=h;var m=[].filter.call(c.querySelectorAll('p,div,h2,h3,span,strong'),function(e){return /^Produkty nebyly nalezeny/.test(txt(e))&&!e.children.length;})[0];if(m)m.parentNode.insertBefore(w.firstChild,m.nextSibling);else c.appendChild(w.firstChild);}
  function nf(){var h1=document.querySelector('#content h1, .content-inner h1, main h1');if(!h1||!/A safra|Něco se pokazilo|nenalezena/i.test(txt(h1))||document.querySelector('.dt-404'))return;
    var box=h1.parentNode;var w=document.createElement('section');w.className='dt-404';
    w.innerHTML='<h1>Tuhle stránku jsme nenašli</h1><p>Možná se změnila adresa nebo je v odkazu překlep. Vyberte, co natíráte, nebo použijte vyhledávání nahoře.</p>'+tiles()+help();
    box.parentNode.insertBefore(w,box);box.style.display='none';}
  function run(){try{trust();}catch(e){}try{search();}catch(e){}try{nf();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  setTimeout(run,700);setTimeout(run,2000);
})();

/* v48 hledání: vlastní vzhled, „“ uvozovky, předvyplněné pole; drobnosti z auditu */
(function(){
  function txt(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():'';}
  var H=document.documentElement;
  function srch(){if(!/^\/vyhledavani\//.test(location.pathname))return;H.classList.add('dt-search');
    var q=(location.search.match(/[?&]string=([^&]*)/)||[,''])[1];try{q=decodeURIComponent(q.replace(/\+/g,' '));}catch(e){}
    var h1=document.querySelector('#content h1');if(h1&&!h1.dataset.dt&&q){h1.dataset.dt='1';h1.textContent='Výsledky hledání „'+q+'“';}
    document.querySelectorAll('input[name="string"]').forEach(function(i){if(!i.value&&q)i.value=q;});}
  function steps(){document.querySelectorAll('.cart-header .step, .cart-header li, [class*="step"] strong, [class*="step"] span').forEach(function(e){if(!e.children.length&&/&/.test(e.textContent))e.textContent=e.textContent.replace(/\s*&\s*/,' a ');});}
  function run(){try{srch();}catch(e){}try{steps();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,800);
})();

/* v49b bez variant: skrýt prázdný blok variant; nulové hodnocení u nadpisu skrýt */
(function(){function run(){var f=document.getElementById('product-detail-form');if(f&&!f.querySelector('.variant-list'))f.classList.add('dt-novar');
  document.querySelectorAll('.p-detail-inner-header a, .p-detail-inner-header span').forEach(function(e){var t=(e.textContent||'').trim();if(!/^Zatím bez hodnocení/.test(t)||e.closest('.dt-norate'))return;var b=e;while(b.parentElement&&b.parentElement!==document.body&&!b.parentElement.matches('.p-detail-inner-header,h1')&&(b.parentElement.textContent||'').trim().length<70)b=b.parentElement;b.classList.add('dt-norate');});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,800);})();

/* v50 články: výzva k fotce podle reality formuláře */
(function(){function run(){document.querySelectorAll('.dt-art .dt-cta p').forEach(function(p){if(/^Pošlete nám fotku/.test(p.textContent.trim()))p.textContent='Napište nám, co natíráte. Fotku můžete poslat na eshop@detecha.cz.';});document.querySelectorAll('.dt-art .dt-cta a[href="/kontakty/"]').forEach(function(a){a.setAttribute('href','/kontakty/#napiste-nam');});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* v50b karty: název produktu do vlastního prvku, aby šel zarovnat (2 řádky) */
(function(){function run(){document.querySelectorAll('.products-page .p a.name > span, #products .p a.name > span').forEach(function(sp){if(sp.querySelector('.dt-cname'))return;var t=sp.firstChild;if(!t||t.nodeType!==3||!t.nodeValue.trim())return;var b=document.createElement('span');b.className='dt-cname';b.textContent=t.nodeValue.trim();sp.replaceChild(b,t);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();var t;if(window.MutationObserver)new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,120);}).observe(document.body,{childList:true,subtree:true});})();

/* v53 mobilní menu: kontakt a pomoc dole, lepivý pruh se při otevřeném menu schová */
(function(){
  function nav(){var n=document.getElementById('navigation');if(!n||n.querySelector('.dt-mnav-info'))return;var w=n.querySelector('.navigation-in')||n;
    var d=document.createElement('div');d.className='dt-mnav-info';
    d.innerHTML='<a class="dt-btn" href="#pruvodce">Vybrat nátěr ve 2 krocích</a><p class="dt-mnav-k"><b>Zákaznická péče</b><a href="tel:+420777777777">+420 777 777 777</a><span>Po–Pá 8:00–16:00</span><a href="mailto:eshop@detecha.cz">eshop@detecha.cz</a></p><p class="dt-mnav-ship">Doprava zdarma od 2 500 Kč</p>';
    w.appendChild(d);}
  function sb(){var b=document.querySelector('.dt-sbar');var n=document.getElementById('navigation');if(!b||!n)return;var open=n.getBoundingClientRect().width>100&&window.innerWidth<768;b.classList.toggle('dt-sb-hide',open);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nav);else nav();
  document.addEventListener('click',function(){setTimeout(sb,350);setTimeout(sb,800);});
})();

/* v58 výchozí pořadí ve výpisech: hlavní barvy dopředu, doplňky na konec (jen u výchozího řazení) */
(function(){
  var P=['karbolineum-extra','superkov','ekoban-forte-plus','izoban','superkov-satin','superfest','detastop','karbolineum-olej','epoxyban','ekoban-forte','ekoban','aluna','fest-primer','tlumex-plast','tlumex-plast-plus','detakryl-protiplisnovy','detastop-koncentrat','estedien-ek-90','ekoban-lak','protiskluzova-prisada'];
  var CP={'/proti-plisnim/':['karbolineum-extra','detakryl-protiplisnovy','detastop','detastop-koncentrat'],'/barvy-na-drevo/':['karbolineum-extra','karbolineum-olej']};var PP2=CP[location.pathname]||[];
  function rank(c){var a=c.querySelector('a.name')||c.querySelector('a[href*="/detecha-"]');var m=a&&(a.getAttribute('href')||'').match(/\/detecha-([a-z0-9-]+)\/?$/);if(m&&PP2.indexOf(m[1])>-1)return -50+PP2.indexOf(m[1]);var i=m?P.indexOf(m[1]):-1;return i<0?99:i;}
  function run(){var pr=document.querySelector('#products.products-page, .products-page#products');if(!pr)return;if(/[?&]order=/.test(location.search))return;
    var cur=document.querySelector('.listSorting__control--current');if(cur&&cur.getAttribute('data-sort')&&!/bestseller|default|most/i.test(cur.getAttribute('data-sort')))return;
    var cards=[].slice.call(pr.children).filter(function(e){return e.classList.contains('product');});var key=cards.map(rank).join(',');if(pr.dataset.dtOrd===key)return;
    var sorted=cards.slice().sort(function(a,b){return rank(a)-rank(b);});sorted.forEach(function(c){pr.appendChild(c);});pr.dataset.dtOrd=sorted.map(rank).join(',');}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  var t;if(window.MutationObserver)new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,150);}).observe(document.body,{childList:true,subtree:true});
})();

/* v59 ceny přímo na tlačítkách balení */
(function(){function run(){var f=document.getElementById('product-detail-form');if(!f)return;var hs=f.querySelectorAll('.price-final-holder.parameter-dependent');if(!hs.length)return;
  f.querySelectorAll('.dt-pack').forEach(function(b){if(b.querySelector('.dt-pack-p')||!b.dataset.v)return;if(/sud/i.test(b.textContent)){var q=document.createElement('span');q.className='dt-pack-p';q.textContent='na dotaz';b.appendChild(q);b.classList.add('dt-pack-req');return;}var re=new RegExp('(^|-)'+b.dataset.v.replace(/[^\w-]/g,'')+'$');var ps=[];hs.forEach(function(h){if(!h.className.split(/\s+/).some(function(t){return re.test(t);}))return;var m=(h.textContent||'').replace(/\s+/g,'').match(/(\d+)Kč/);if(m)ps.push(parseInt(m[1],10));});if(!ps.length)return;
    var mn=Math.min.apply(null,ps),mx=Math.max.apply(null,ps);var sp=document.createElement('span');sp.className='dt-pack-p';sp.textContent=(mn<mx?'od ':'')+mn.toLocaleString('cs-CZ')+'\u00a0Kč';b.appendChild(sp);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,600);setTimeout(run,1500);})();

/* v60 opravy z 2. kola QA: ceny balení podle odstínu, prázdné odznaky, jednohodnotové filtry, názvy dlaždic */
(function(){
  function packs(){var f=document.getElementById('product-detail-form');if(!f)return;var hs=f.querySelectorAll('.price-final-holder.parameter-dependent');if(!hs.length)return;
    var r=f.querySelector('.variant-list input[type=radio]:checked');var sv=r&&r.value?r.value.replace(/[^\w-]/g,''):'';var sre=sv?new RegExp('(^|-)'+sv+'(-|$)'):null;
    f.querySelectorAll('.dt-pack').forEach(function(b){var sp=b.querySelector('.dt-pack-p');if(!sp||!b.dataset.v||b.classList.contains('dt-pack-req'))return;var re=new RegExp('(^|-)'+b.dataset.v.replace(/[^\w-]/g,'')+'$');var ps=[];
      hs.forEach(function(h){var tk=h.className.split(/\s+/);if(!tk.some(function(t){return re.test(t)&&(!sre||sre.test(t));}))return;var m=(h.textContent||'').replace(/\s+/g,'').match(/(\d+)Kč/);if(m)ps.push(parseInt(m[1],10));});
      if(!ps.length)return;var mn=Math.min.apply(null,ps),mx=Math.max.apply(null,ps);var t=(mn<mx?'od ':'')+mn.toLocaleString('cs-CZ')+'\u00a0Kč';if(sp.textContent!==t)sp.textContent=t;});}
  function flags(){document.querySelectorAll('.products-block .p').forEach(function(p){if(p.querySelector('.dt-flags-m'))return;var fl=p.querySelector('.image .flags');if(fl&&fl.children.length)return;var nm=p.querySelector('.p-in-in, .p-in');if(!nm)return;var d=document.createElement('div');d.className='flags dt-flags-m dt-flags-0';d.setAttribute('aria-hidden','true');nm.insertBefore(d,nm.firstChild);});}
  function single(){document.querySelectorAll('#filters .filter-section').forEach(function(sec){if(sec.classList.contains('dt-fbarva'))return;var n=sec.querySelectorAll('input[type=checkbox]').length;if(n===1&&!sec.querySelector('input:checked'))sec.classList.add('dt-f1');else sec.classList.remove('dt-f1');});}
  function tiles(){document.querySelectorAll('a.dt-tile').forEach(function(a){if(!a.getAttribute('aria-label'))a.setAttribute('aria-label',(a.textContent||'').replace(/\s+/g,' ').trim());});}
  function run(){try{packs();}catch(e){}try{flags();}catch(e){}try{single();}catch(e){}try{tiles();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,900);
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#product-detail-form'))setTimeout(packs,300);});
  var t;if(window.MutationObserver)new MutationObserver(function(m){for(var i=0;i<m.length;i++){var n=m[i].target;if(n.closest&&n.closest('.dt-pack,.dt-flags-0'))continue;clearTimeout(t);t=setTimeout(run,200);return;}}).observe(document.body,{childList:true,subtree:true});
})();

/* v61 sud na dotaz: místo košíku poptávka */
(function(){function upd(){var f=document.getElementById('product-detail-form');if(!f)return;var on=f.querySelector('.dt-pack.is-on');var req=!!(on&&on.classList.contains('dt-pack-req'));f.classList.toggle('dt-onreq',req);
  var c=f.querySelector('.dt-onreq-cta');if(req&&!c){var tc=f.querySelector('.p-to-cart-block');if(!tc)return;c=document.createElement('div');c.className='dt-onreq-cta';c.innerHTML='<p><b>Sud 180 kg dodáváme na objednávku.</b> Cenu a dopravu paletou vám potvrdíme po poptávce.</p><a class="dt-btn" href="/kontakty/#napiste-nam">Poptat sud</a>';tc.parentNode.insertBefore(c,tc.nextSibling);}
  var sb=document.querySelector('.dt-sbar .dt-sb-b');if(sb&&req)sb.textContent='Poptat';}
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#product-detail-form, .dt-sbar'))setTimeout(upd,200);var b=e.target.closest&&e.target.closest('.dt-sbar .dt-sb-b');var f=document.getElementById('product-detail-form');if(b&&f&&f.classList.contains('dt-onreq')){e.stopImmediatePropagation();e.preventDefault();location.href='/kontakty/#napiste-nam';}},true);
})();

/* v65 detail produktu: kompaktnější horní část – klíčové parametry pod nákupní box, krátký popis na 3 řádky */
(function(){function run(){var f=document.getElementById('product-detail-form');var k=document.querySelector('.p-data-wrapper > .dt-keys');if(f&&k&&!k.dataset.dtMoved){k.dataset.dtMoved='1';f.parentNode.insertBefore(k,f.nextSibling);k.classList.add('dt-keys-below');}
  var sd=document.querySelector('.p-data-wrapper .p-short-description');if(sd&&!sd.querySelector('.dt-more-desc')){var a=document.createElement('a');a.className='dt-more-desc';a.href='#description';a.textContent='Více o produktu';a.addEventListener('click',function(e){var t=document.querySelector('#p-detail-tabs a[href="#description"]')||document.querySelector('a[href="#description"]');var d=document.getElementById('description');if(d){e.preventDefault();if(t&&t!==a)t.click();(document.querySelector('#p-detail-tabs')||d).scrollIntoView({behavior:'smooth',block:'start'});}});sd.appendChild(a);}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,700);})();

/* v66 karty produktů: při najetí myší druhá fotka produktu (jen zařízení s myší) */
(function(){
  if(!window.matchMedia||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  /* v81: nové obrázky 4:3 JPG; číslo za id se dohledá (n = 2,3,1,4…) */
  var ID={"karbolineum-extra":44,"fest-primer":47,"karbolineum-olej":50,"superkov":53,"superkov-satin":56,"superfest":59,"aluna":62,"ekoban-lak":65,"ekoban":68,"ekoban-forte":71,"ekoban-forte-plus":74,"izoban":77,"epoxyban":80,"estedien-ek-90":83,"protiskluzova-prisada":86,"tlumex-plast":89,"tlumex-plast-plus":92,"detastop":95,"detastop-koncentrat":98,"detakryl-protiplisnovy":101};
  var PP={"superkov":1,"superfest":1,"epoxyban":1};
  var M={};Object.keys(ID).forEach(function(k){M[k]=1;});
  var NUM={44:3,47:2,50:2,53:3,56:3,59:4,62:2,65:2,68:1,71:1,74:1,77:3,80:2,83:2,86:1,89:2,92:4,95:2,98:1,101:3};
  function cands(k){var suf=PP[k]?'---pred-a-po-natreni.jpg':'---prednosti--spotreba-a-pouziti.jpg';return [ID[k]+'-'+NUM[ID[k]]+'_detecha-'+k+suf];}
  var BASE='https://cdn.myshoptet.com/usr/833470.myshoptet.com/user/shop/detail/';
  function run(){document.querySelectorAll('.products-block .p a.image, .products-page .p a.image').forEach(function(a){if(a.dataset.dtAlt)return;var m=(a.getAttribute('href')||'').match(/\/detecha-([a-z0-9-]+)\/?$/);if(!m||!M[m[1]])return;var img=a.querySelector('img');if(!img)return;a.dataset.dtAlt='1';
    var b=document.createElement('img');b.className='dt-img2';b.alt='';b.loading='lazy';b.setAttribute('aria-hidden','true');b.dataset.k=m[1];a.classList.add('dt-has2');a.appendChild(b);
    a.closest('.p').addEventListener('mouseenter',function(){if(b.src)return;var c=cands(b.dataset.k),q=0;b.onerror=function(){q++;if(q<c.length)b.src=BASE+c[q];else b.remove();};b.src=BASE+c[0];},{once:true});});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  var t;if(window.MutationObserver)new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,200);}).observe(document.body,{childList:true,subtree:true});
})();
/* v70 NÁVRH: slib doručení (Objednejte do 12:00 – odešleme dnes; doručení u vás v …). Hodnoty potvrdí Kvadrant. Vypnout: DLV.on=false */
(function(){
  var DLV={on:true,cut:12,transit:1};
  if(!DLV.on)return;
  var HOL=['1-1','5-1','5-8','7-5','7-6','9-28','10-28','11-17','12-24','12-25','12-26','2026-4-3','2026-4-6','2027-3-26','2027-3-29','2028-4-14','2028-4-17'];
  function hol(d){var k=(d.getMonth()+1)+'-'+d.getDate();return HOL.indexOf(k)>=0||HOL.indexOf(d.getFullYear()+'-'+k)>=0;}
  function work(d){var w=d.getDay();return w>0&&w<6&&!hol(d);}
  function next(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);while(!work(x))x.setDate(x.getDate()+1);return x;}
  var DN=['neděle','pondělí','úterý','středa','čtvrtek','pátek','sobota'],DV=['v neděli','v pondělí','v úterý','ve středu','ve čtvrtek','v pátek','v sobotu'],DS=['ne','po','út','st','čt','pá','so'];
  function same(a,b){return a.toDateString()===b.toDateString();}
  function calc(){var n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());var today=work(t)&&n.getHours()<DLV.cut;var ship=today?t:next(t);var del=ship;for(var i=0;i<DLV.transit;i++)del=next(del);
    var left=today?(DLV.cut*60-(n.getHours()*60+n.getMinutes())):0;return {n:n,t:t,today:today,ship:ship,del:del,left:left};}
  function dstr(d,t){var tm=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);if(same(d,tm))return 'zítra';return DV[d.getDay()]+' '+d.getDate()+'. '+(d.getMonth()+1)+'.';}
  function sstr(d,t){if(same(d,t))return 'ještě dnes';var tm=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);if(same(d,tm))return 'zítra';return DV[d.getDay()]+' '+d.getDate()+'. '+(d.getMonth()+1)+'.';}
  function lft(m){var h=Math.floor(m/60),mm=m%60;return (h?h+' h ':'')+mm+' min';}
  var TR='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/></svg>';
  function pdp(){var f=document.getElementById('product-detail-form');if(!f||f.classList.contains('dt-onreq'))return;var c=calc();
    var box=f.querySelector('.dt-dlv');if(!box){var b=f.querySelector('.p-to-cart-block');if(!b)return;box=document.createElement('div');box.className='dt-dlv';box.setAttribute('aria-live','polite');b.parentNode.insertBefore(box,b.nextSibling);}
    var tr=f.querySelector('.dt-trust');if(tr&&box.nextElementSibling!==tr)tr.parentNode.insertBefore(box,tr);
    var top='Doručení u vás <em>'+dstr(c.del,c.t)+'</em>';
    var sub=c.today?'Objednejte do '+DLV.cut+':00 (zbývá '+lft(c.left)+') a odešleme ještě dnes.':'Objednáte-li teď, odešleme '+sstr(c.ship,c.t)+'.';
    box.innerHTML='<span class="dt-dlv-i">'+TR+'</span><span class="dt-dlv-t"><b>'+top+'</b><span>'+sub+' Doručujeme přes PPL a Zásilkovnu.</span></span>';
    var al=f.querySelector('.availability-label');if(al&&!al.dataset.dtOrig){al.dataset.dtOrig=al.textContent;}if(al&&/Odesíláme/.test(al.textContent))al.textContent='Skladem';}
  function cards(){var c=calc();var dd=(dstr(c.del,c.t)==='zítra'?'zítra':DV[c.del.getDay()]),s='Skladem · doručíme '+dd,hh='Skladem<span class="dt-av-sep"> · </span><span class="dt-av-d">doručíme\u00a0'+dd.replace(' ','\u00a0')+'</span>';
    document.querySelectorAll('.product .p .availability').forEach(function(a){if(!/Odesíláme|Skladem/.test(a.textContent))return;var sp=a.querySelector('span')||a;if(sp.textContent.replace(/\u00a0/g,' ')!==s){sp.innerHTML=hh;a.classList.add('dt-av-dlv');}});}
  function run(){try{pdp();cards();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  setTimeout(run,1200);setTimeout(run,3000);setInterval(run,60000);
  ['ShoptetDOMPageContentLoaded','ShoptetDOMPageMoreProductsLoaded'].forEach(function(ev){document.addEventListener(ev,function(){setTimeout(run,50);setTimeout(run,600);});});
  window.DT=window.DT||{};window.DT.dlv=calc;
})();

/* v71 použití nahoře nad výběrem odstínu jako štítky; v popisu se neopakuje */
(function(){
  function run(){var w=document.querySelector('.p-data-wrapper');if(!w||w.querySelector('.dt-usetop'))return;
    var L=[].map.call(document.querySelectorAll('.basic-description .dt-uses li, #description .dt-uses li'),function(li){return li.textContent.trim();}).filter(Boolean);
    var seen={};L=L.filter(function(x){if(seen[x])return false;seen[x]=1;return true;});if(!L.length)return;
    var d=document.createElement('div');d.className='dt-usetop';
    d.innerHTML='<span class="dt-usetop-l">Použití</span><ul>'+L.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>';
    var sd=w.querySelector('.p-short-description');var f=document.getElementById('product-detail-form');
    var ref=sd||f;if(!ref||ref.parentNode!==w&&!w.contains(ref))return;ref.parentNode.insertBefore(d,ref);
    document.documentElement.classList.add('dt-has-usetop');}
  /* v78 pod použití i spotřeba, ředidlo a nanášení (z tabulky klíčových parametrů) */
  function rows(){var d=document.querySelector('.dt-usetop');if(!d||d.dataset.rows)return;var tab=document.querySelector('.dt-keytab');if(!tab)return;d.dataset.rows='1';var h='';
    tab.querySelectorAll('tr').forEach(function(tr){var th=(tr.querySelector('th')||{}).textContent||'';th=th.trim();var td=tr.querySelector('td');if(!td)return;
      if(/^(Spotřeba|Ředidlo)$/.test(th)){h+='<span class="dt-usetop-l">'+th+'</span><div class="dt-ut-v">'+td.innerHTML+'</div>';tr.classList.add('dt-moved-top');}
      else if(th==='Nanášení'){var it=[].map.call(td.querySelectorAll('.dt-apply-i'),function(i){return '<li>'+i.innerHTML+'</li>';}).join('');if(it){h+='<span class="dt-usetop-l">Nanášení</span><ul class="dt-ut-ap">'+it+'</ul>';tr.classList.add('dt-moved-top');}}});
    if(h){d.insertAdjacentHTML('beforeend',h);var k=tab.closest('.dt-keys');if(k&&!tab.querySelector('tr:not(.dt-moved-top)'))k.classList.add('dt-keys-empty');}}
  /* v82 pořadí: název → krátký popis (+ Více o produktu · Napsat hodnocení) → Použití/Spotřeba/Ředidlo/Nanášení */
  function order(){var w=document.querySelector('.p-data-wrapper');if(!w)return;var d=w.querySelector('.dt-usetop'),sd=w.querySelector('.p-short-description');
    if(d&&sd&&sd.nextElementSibling!==d)sd.parentNode.insertBefore(d,sd.nextSibling);
    var more=sd&&sd.querySelector('.dt-more-desc'),r0=document.querySelector('.p-detail-inner-header .dt-rlink-0');
    if(more&&r0&&!more.parentNode.querySelector(':scope > .dt-rlink-0')){var row=more.parentNode.querySelector('.dt-more-row');if(!row){row=document.createElement('div');row.className='dt-more-row';more.parentNode.insertBefore(row,more);row.appendChild(more);}var sep=document.createElement('span');sep.className='dt-more-sep';sep.textContent='·';row.appendChild(sep);row.appendChild(r0);}}
  function go(){run();rows();order();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();setTimeout(go,800);setTimeout(go,1800);
})();

/* v74 česká typografie: jednopísmenné slovo ani krátká předložka nezůstane na konci řádku (nezlomitelná mezera) */
(function(){
  var RE=/(^|[\s („"])([aiouvkszAIOUVKSZ]|na|Na|do|Do|od|Od|po|Po|za|Za|ve|Ve|ke|Ke|ze|Ze|se|Se) +(?=\S)/g,SKIP=/^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE|NOSCRIPT|SVG|OPTION)$/i;
  function fix(root){if(!root||!document.createTreeWalker)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;if(!p||SKIP.test(p.nodeName)||(p.closest&&p.closest('[contenteditable],svg')))return NodeFilter.FILTER_REJECT;return / /.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP;}}),n,a=[];
    while((n=w.nextNode()))a.push(n);
    a.forEach(function(n){var v=n.nodeValue,r=v.replace(RE,'$1$2 ').replace(RE,'$1$2 ');if(r!==v)n.nodeValue=r;});}
  window.DT_tfix=fix;
  function go(){fix(document.body);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  window.addEventListener('load',go);
  var t;if(window.MutationObserver)new MutationObserver(function(ms){for(var k=0;k<ms.length;k++){if(ms[k].addedNodes.length){clearTimeout(t);t=setTimeout(go,200);return;}}}).observe(document.body,{childList:true,subtree:true});
})();

/* v81 galerie na detailu: 1. balení, 2. infografika, 3. před/po; staré čtvercové PNG pryč; náhledy 4:3 vyplní rámeček */
(function(){
  function run(){var inner=document.querySelector('.p-thumbnails-inner > div');if(!inner||inner.dataset.dtOrd)return;inner.dataset.dtOrd='1';
    var th=[].slice.call(inner.querySelectorAll('a.p-thumbnail'));if(th.length<2)return;
    function pair(a){var c=a.nextElementSibling;return (c&&c.classList.contains('cbox-gal'))?[a,c]:[a];}
    var info=null,pp=null;
    th.forEach(function(a){var h=a.getAttribute('href')||'';
      if(/prednosti-a-spotreba\.png|pred-a-po-nateru\.png/.test(h)){pair(a).forEach(function(e){e.remove();});return;}
      if(/prednosti--spotreba-a-pouziti\.jpg/.test(h))info=a;else if(/pred-a-po-natreni\.jpg/.test(h)&&!/---realizace-/.test(h))pp=a;});
    var first=inner.querySelector('a.p-thumbnail');if(!first)return;var after=pair(first);after=after[after.length-1];
    var rz=th.filter(function(a){return /---realizace-/.test(a.getAttribute('href')||'')&&a.isConnected;});
    [info,pp].concat(rz).forEach(function(a){if(!a)return;var pr=pair(a);pr.forEach(function(e){after.parentNode.insertBefore(e,after.nextSibling);after=e;});});
    inner.querySelectorAll('a.p-thumbnail').forEach(function(a){var im=a.querySelector('img');if(!im)return;var u=(a.getAttribute('href')||'').replace('/big/','/detail/').split('?')[0];if(!/\/detail\//.test(u))return;im.setAttribute('src',u);im.setAttribute('data-src',u);im.removeAttribute('width');im.removeAttribute('height');});
    document.documentElement.classList.add('dt-gal43');}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,600);
})();

/* v84 formuláře: kontrola e-mailu (musí mít doménu s koncovkou, upozorní na častý překlep) + srozumitelná věta o osobních údajích */
(function(){
  var RE=/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i,TYPO={'gmial.com':'gmail.com','gmai.com':'gmail.com','gmail.cz':'gmail.com','gmail.con':'gmail.com','gnail.com':'gmail.com','seznam.com':'seznam.cz','seznam.cy':'seznam.cz','sezanm.cz':'seznam.cz','email.com':'email.cz','centrum.com':'centrum.cz','post.com':'post.cz'};
  function msg(i,t){var m=i.parentNode.querySelector('.dt-emsg');if(!t){if(m)m.remove();i.removeAttribute('aria-invalid');return;}if(!m){m=document.createElement('p');m.className='dt-emsg';m.setAttribute('role','alert');i.parentNode.appendChild(m);}m.innerHTML=t;i.setAttribute('aria-invalid','true');}
  function check(i){var v=(i.value||'').trim();if(!v){msg(i,'');return true;}var why='';if(/\s/.test(v))why='E-mail nesmí obsahovat mezeru.';else if(v.indexOf('@')<0)why='V e-mailu chybí zavináč (@).';else if((v.match(/@/g)||[]).length>1)why='E-mail může obsahovat jen jeden zavináč.';else if(/@$/.test(v)||/^@/.test(v))why='E-mail není celý – chybí část před nebo za zavináčem.';else if(!/@[^@]+\.[a-z]{2,}$/i.test(v))why='Za zavináčem chybí doména s koncovkou, např. @seznam.cz.';
    if(why){var fx=v.replace(/\s+/g,'');if(/\s/.test(v)&&RE.test(fx)){msg(i,why+' Myslíte <button type="button" class="dt-esug">'+fx+'</button>?');var bb=i.parentNode.querySelector('.dt-esug');if(bb)bb.onclick=function(){i.value=fx;msg(i,'');};}else msg(i,why);return false;}var d=v.split('@')[1].toLowerCase();if(TYPO[d]){var s=v.split('@')[0]+'@'+TYPO[d];msg(i,'Nemysleli jste <button type="button" class="dt-esug">'+s+'</button>?');var b=i.parentNode.querySelector('.dt-esug');if(b)b.onclick=function(){i.value=s;msg(i,'');};return true;}msg(i,'');return true;}
  function run(){document.querySelectorAll('form input[type=email], form input[name=email]').forEach(function(i){if(i.dataset.dtE)return;i.dataset.dtE='1';i.addEventListener('blur',function(){check(i);});
      var f=i.form;if(f)f.addEventListener('submit',function(e){if(!check(i)){e.preventDefault();e.stopImmediatePropagation();i.focus();}},true);});
    document.querySelectorAll('form p, form .consents, form label, form div').forEach(function(p){if(p.children.length>2)return;var t=p.textContent.replace(/\s+/g,' ').trim();if(/^Vložením zprávy souhlasíte s/.test(t)){var a=p.querySelector('a');var href=a?a.getAttribute('href'):'/podminky-ochrany-osobnich-udaju/';p.classList.add('dt-consent');p.innerHTML='Vaše údaje použijeme jen k vyřízení dotazu. Více&nbsp;v&nbsp;<a href="'+href+'">zásadách ochrany osobních údajů</a>.';p.classList.add('dt-consent');}});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,1200);
})();

/* ladění: ?dtfont=1 vypíše viditelné texty menší než 13 px */
(function(){var M=location.search.match(/[?&]dtfont=(\d+)/);if(!M)return;var TH=+M[1]>1?+M[1]:13;setTimeout(function(){var out={},w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){var t=n.nodeValue.trim();if(t.length<2)continue;var e=n.parentNode;if(!e||!e.getClientRects||!e.getClientRects().length)continue;var cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity===0)continue;var f=parseFloat(cs.fontSize);if(f<TH){var k=e.tagName.toLowerCase()+'.'+(typeof e.className==='string'?e.className.trim().split(/\s+/).slice(0,2).join('.'):'')+' '+f+'px';(out[k]=out[k]||[]).push(t.slice(0,40));}}
  var pre=document.createElement('pre');pre.id='dt-debug';pre.style.cssText='white-space:pre-wrap;font-size:13px;padding:10px;background:#fff;border:2px solid red';pre.textContent='[dtfont] '+Object.keys(out).length+'\n'+Object.keys(out).map(function(k){return k+' :: '+out[k].slice(0,3).join(' | ');}).join('\n');document.body.insertBefore(pre,document.body.firstChild);},3000);})();

/* v86 poděkování po odeslání formuláře: místo „zpráva byla odeslána“ jasný další krok */
(function(){
  var T='<strong>Děkujeme za zprávu, máme ji.</strong> Odpovíme vám nejpozději do 2 pracovních dnů na e-mail, který jste uvedli.';
  function run(){document.querySelectorAll('.messages .msg, .msg-success, .message, [role=alert]').forEach(function(m){if(m.dataset.dtTy)return;var t=(m.textContent||'').replace(/\s+/g,' ').trim();if(/(zpráva|dotaz|vzkaz|formulář)[^.]{0,40}(byl[ao]? )?odeslán|úspěšně odeslán/i.test(t)&&t.length<160){m.dataset.dtTy='1';var tgt=m.querySelector('.msg-text, p, span')||m;if(tgt.children.length>3)tgt=m;tgt.innerHTML=T;m.classList.add('dt-thanks');}});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,600);setTimeout(run,1800);
})();

/* ladění: ?dtwide=1 vypíše prvky přečnívající doprava (vodorovný posun stránky) */
(function(){if(!/[?&]dtwide=1/.test(location.search))return;setTimeout(function(){var W=document.documentElement.clientWidth,out=[];
  document.querySelectorAll('body *').forEach(function(e){var r=e.getBoundingClientRect();if(r.width&&r.right>W+1){var p=e.parentElement,pr=p?p.getBoundingClientRect():null;if(pr&&pr.right>W+1)return;out.push(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'.'+(typeof e.className==='string'?e.className.trim().split(/\s+/).slice(0,3).join('.'):'')+' ['+Math.round(r.left)+'-'+Math.round(r.right)+'] parent:'+(p?p.tagName.toLowerCase()+'.'+(typeof p.className==='string'?p.className.trim().split(/\s+/).slice(0,2).join('.'):''):''));}});
  var pre=document.createElement('pre');pre.id='dt-debug';pre.style.cssText='white-space:pre-wrap;font-size:11px;padding:8px;background:#fff;border:2px solid red;max-width:100vw;overflow:hidden';pre.textContent='[dtwide] W='+W+' scrollW='+document.documentElement.scrollWidth+' '+out.length+'\n'+out.slice(0,25).join('\n');document.body.insertBefore(pre,document.body.firstChild);},3500);})();

/* v90 mobilní hlavička podle Denatury: vlevo „Menu“, logo, vpravo telefon · lupa · účet · košík; pole hledání se otevře až po klepnutí na lupu */
(function(){
  if(!window.matchMedia||!matchMedia('(max-width:767px)').matches)return;
  var SV='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.6-4.6"/></svg>';
  function run(){var w=document.querySelector('#header .header-top-wrapper'),nb=w&&w.querySelector('.navigation-buttons');if(!w||!nb||w.dataset.dtMh)return;
    var burger=nb.querySelector('a.toggle-window[data-target="navigation"]');if(!burger){var bs=[].filter.call(nb.querySelectorAll('a.toggle-window'),function(a){return !a.classList.contains('cart-count')&&a.offsetWidth;});burger=bs[bs.length-1];}if(!burger)return;w.dataset.dtMh='1';
    burger.classList.add('dt-burger-orig');var px=document.createElement('a');px.href='#';px.className='dt-burger';px.setAttribute('aria-label','Menu');px.innerHTML='<span class="dt-burger-i"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></span><span class="dt-burger-l">Menu</span>';
    px.addEventListener('click',function(e){e.preventDefault();document.documentElement.classList.remove('dt-sopen');burger.click();});w.insertBefore(px,w.firstChild);
    var f=document.querySelector('form.dt-msearch');if(f){var s=document.createElement('a');s.href='#';s.className='dt-msico';s.setAttribute('aria-label','Hledat');s.setAttribute('aria-expanded','false');s.innerHTML=SV;var u=nb.querySelector('.dt-user');nb.insertBefore(s,u||nb.firstChild);
      s.addEventListener('click',function(e){e.preventDefault();var on=!document.documentElement.classList.contains('dt-sopen');document.documentElement.classList.toggle('dt-sopen',on);s.setAttribute('aria-expanded',on?'true':'false');if(on){var i=f.querySelector('input[type=search],input[name=string],input:not([type=hidden])');if(i)setTimeout(function(){i.focus();},50);}});
      document.addEventListener('click',function(e){if(!document.documentElement.classList.contains('dt-sopen'))return;if(e.target.closest('form.dt-msearch')||e.target.closest('.dt-msico'))return;document.documentElement.classList.remove('dt-sopen');s.setAttribute('aria-expanded','false');});}
    document.documentElement.classList.add('dt-mh');}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,800);
})();

/* v91 mobilní hlavička a menu přesně podle Denatury: nahoře pruh Doprava zdarma, pod ním Menu | logo | ikony; menu = levý panel 270 px se ztmavením, zavírá se křížkem nebo klepnutím mimo */
(function(){
  if(!window.matchMedia||!matchMedia('(max-width:767px)').matches)return;
  var de=document.documentElement;
  function hdr(){var H=document.getElementById('header');if(!H)return;var mb=document.querySelector('.dt-mbar');var h=H.offsetHeight;de.style.setProperty('--dt-mh',h+'px');
    if(mb){mb.style.height='0px';var top=mb.getBoundingClientRect().top+window.scrollY;mb.style.height=Math.max(0,h-top)+'px';}}
  function run(){var H=document.getElementById('header'),ms=document.querySelector('.dt-mship');if(H&&ms&&ms.parentNode!==H){H.insertBefore(ms,H.firstChild);de.classList.add('dt-mh2');setTimeout(function(){de.classList.add('dt-navready');},450);}
    var px=document.querySelector('#header .dt-burger');if(px&&!px.querySelector('.dt-burger-x')){var x=document.createElement('span');x.className='dt-burger-x';x.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';px.insertBefore(x,px.firstChild);}
    if(!document.querySelector('.dt-nav-ov')){var ov=document.createElement('div');ov.className='dt-nav-ov';ov.addEventListener('click',function(){var b=document.querySelector('#header .dt-burger-orig');if(b)b.click();});document.body.appendChild(ov);}
    var all=document.querySelector('#navigation .menu-level-1>li.menu-item-707>a');if(all&&!all.querySelector('.dt-mchev')){var c=document.createElement('span');c.className='dt-mchev';c.setAttribute('aria-hidden','true');c.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';all.appendChild(c);}
    var inf=document.querySelector('#navigation .dt-mnav-info');if(inf&&!inf.querySelector('.dt-mcall')){var hc=document.querySelector('#header .dt-hcall');var pic=hc&&hc.querySelector('.dt-hcall-pic');var tel=hc?hc.getAttribute('href'):'tel:+420777777777';var num=hc&&hc.querySelector('.dt-hcall-txt b')?hc.querySelector('.dt-hcall-txt b').textContent:'';var hrs=hc&&hc.querySelector('.dt-hcall-txt small')?hc.querySelector('.dt-hcall-txt small').textContent:'';
      var a=document.createElement('a');a.className='dt-mcall';a.href=tel;a.innerHTML='<span class="dt-mcall-pic">'+(pic?pic.innerHTML:'')+'</span><span class="dt-mcall-t"><b>'+num+'</b><small>('+hrs+')</small></span>';inf.insertBefore(a,inf.firstChild);}
    hdr();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,900);window.addEventListener('load',hdr);window.addEventListener('resize',hdr);
  /* stránka Všechny produkty: nahoře dlaždice kategorií jako Denatura (obrázek + název) */
  function tiles(){if(!document.body.classList.contains('type-category')||!/\/vsechny-produkty\/?$/.test(location.pathname)||document.querySelector('.dt-ctiles')||!window.DT||!window.DT.megaLoad)return;
    window.DT.megaLoad().then(function(d){if(document.querySelector('.dt-ctiles'))return;var ref=document.querySelector('.dt-sortbar, .category-header, #products, .products-page');if(!ref)return;
      var g=document.createElement('nav');g.className='dt-ctiles';g.setAttribute('aria-label','Kategorie');
      var TP={'/barvy-na-drevo/':'karbolineum-extra','/barvy-na-kov/':'superkov','/barvy-na-strechy/':'aluna','/natery-na-beton-a-podlahy/':'ekoban-forte-plus','/proti-plisnim/':'detakryl'};g.innerHTML=d.map(function(c){var pk=c.p.filter(function(x){return TP[c.u]&&x[0].indexOf('/detecha-'+TP[c.u])===0;})[0]||c.p[0];var im=(pk&&pk[2])||'';im=im.replace(/\/(category|related|thumb|big)\//,'/detail/');return '<a href="'+c.u+'"><span class="dt-ct-i">'+(im?'<img src="'+im+'" alt="" loading="lazy">':'')+'</span><span class="dt-ct-n">'+c.n+'</span></a>';}).join('');
      ref.parentNode.insertBefore(g,ref);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tiles);else tiles();setTimeout(tiles,1200);
})();

/* v99 packshoty: produkt podle naměřeného ohraničení zvětšen a vycentrován, aby vyplnil asi 84 procent výšky rámečku (detail, náhledy, karty) */
(function(){
  var BB={"44":[2048,1640,0.243,0.125,0.833,0.971],"47":[2048,1640,0.26,0.113,0.883,0.95],"50":[2048,1640,0.26,0.446,0.743,0.946],"53":[2048,1640,0.237,0.121,0.767,0.946],"56":[2048,1640,0.237,0.121,0.767,0.946],"59":[2048,1640,0.237,0.121,0.767,0.946],"62":[2048,1640,0.233,0.117,0.763,0.942],"65":[2048,1640,0.123,0.188,0.87,0.938],"68":[2048,1640,0.12,0.188,0.87,0.938],"71":[2048,1640,0.12,0.188,0.87,0.938],"74":[2048,1640,0.12,0.188,0.87,0.938],"77":[2048,1640,0.233,0.058,0.937,0.946],"80":[2048,1640,0.147,0.129,0.813,0.963],"83":[2048,1640,0.243,0.058,0.937,0.946],"86":[2048,1640,0.283,0.404,0.717,0.942],"89":[2048,1640,0.24,0.146,0.753,0.942],"92":[2048,1640,0.237,0.058,0.937,0.946],"95":[2048,1640,0.367,0.192,0.61,0.942],"98":[2048,1640,0.287,0.171,0.707,0.946],"101":[2048,1640,0.143,0.188,0.847,0.938],"44-1":[2048,1640,0.227,0.412,0.88,0.967],"44-2":[2048,1640,0.34,0.371,0.663,0.946],"47-1":[2048,1640,0.3,0.254,0.693,0.946],"50-1":[2048,1640,0.31,0.433,0.69,0.946],"53-1":[2048,1640,0.253,0.362,0.747,0.946],"56-1":[2048,1640,0.25,0.358,0.747,0.938],"56-2":[2048,1640,0.27,0.321,0.73,0.946],"59-1":[2048,1640,0.253,0.358,0.747,0.942],"59-2":[2048,1640,0.27,0.325,0.73,0.946],"62-1":[2048,1640,0.253,0.362,0.75,0.946],"65-1":[2048,1640,0.293,0.396,0.703,0.946],"77-1":[2048,1640,0.253,0.058,0.937,0.946],"77-2":[2048,1640,0.27,0.058,0.937,0.946],"83-1":[2048,1640,0.263,0.058,0.937,0.942],"89-1":[2048,1640,0.253,0.362,0.747,0.946],"92-1":[2048,1640,0.253,0.058,0.937,0.946],"92-2":[2048,1640,0.393,0.058,0.937,0.942],"92-3":[2048,1640,0.313,0.058,0.937,0.946],"95-1":[2048,1640,0.287,0.167,0.707,0.946],"101-1":[2048,1640,0.147,0.321,0.84,0.938],"101-2":[2048,1640,0.283,0.404,0.717,0.942]};
  function fit(im){if(!im||!im.naturalWidth)return;var m=(im.currentSrc||im.src||'').match(/\/(\d+(?:-\d+)?)_[^\/?]+\.(?:jpe?g|png)/);var b=m&&BB[m[1]];if(!b){im.style.transform='';return;}
    var nw=im.naturalWidth,nh=im.naturalHeight,oW=b[0],oH=b[1],f=Math.min(nw/oW,nh/oH),cw=oW*f,ch=oH*f,ox=(nw-cw)/2,oy=(nh-ch)/2;
    var ew=im.clientWidth,eh=im.clientHeight;if(!ew||!eh)return;var r=Math.min(ew/nw,eh/nh),dx=(ew-nw*r)/2,dy=(eh-nh*r)/2;
    var X0=dx+(ox+b[2]*cw)*r,X1=dx+(ox+b[4]*cw)*r,Y0=dy+(oy+b[3]*ch)*r,Y1=dy+(oy+b[5]*ch)*r;
    var s=Math.min(.84*eh/(Y1-Y0),.9*ew/(X1-X0),2.6);if(s<1.04){im.style.transform='';return;}
    var tx=-((X0+X1)/2-ew/2)*s,ty=-((Y0+Y1)/2-eh/2)*s;im.style.transformOrigin='50% 50%';im.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+s.toFixed(3)+')';im.classList.add('dt-fit');}
  var SEL='.type-detail .p-image img, .type-detail .p-thumbnail img, .products-block .p a.image>img:not(.dt-img2), .products-page .p a.image>img:not(.dt-img2)';
  function all(){document.querySelectorAll(SEL).forEach(function(im){if(!im.dataset.dtFit){im.dataset.dtFit='1';im.addEventListener('load',function(){fit(im);});}if(im.complete)fit(im);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();window.addEventListener('load',all);setTimeout(all,1500);
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){document.querySelectorAll(SEL).forEach(fit);},150);});
  var t;if(window.MutationObserver)new MutationObserver(function(){clearTimeout(t);t=setTimeout(all,250);}).observe(document.body,{childList:true,subtree:true});
  /* v108c: při přepnutí hlavní fotky nejdřív schovat, pak srovnat a ukázat (žádné probliknutí s cizím zvětšením) */
  function watch(){var pi=document.querySelector('.type-detail .p-image');if(!pi||!window.MutationObserver||pi.dataset.dtW)return;pi.dataset.dtW='1';
    new MutationObserver(function(ms){ms.forEach(function(m){var im=m.target;if(!im||im.tagName!=='IMG')return;im.style.transition='opacity .12s';im.style.opacity='.35';im.style.transform='';
      var done=function(){fit(im);im.style.opacity='1';};if(im.complete&&im.naturalWidth)setTimeout(done,0);else{im.addEventListener('load',done,{once:true});setTimeout(function(){im.style.opacity='1';},2500);}});}).observe(pi,{attributes:true,attributeFilter:['src','srcset'],subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();

/* v107 pojistka MOBIL: cokoli viditelného pod 14 px (mimo štítky a „Menu“) dostane 15 px */
(function(){if(!window.matchMedia||!matchMedia('(max-width:767px)').matches)return;
  var SKIP='.flag,.dt-burger-l,.sr-only,#dt-debug,.dt-cart-n,.cart-count,[class*="badge"],sup,sub';
  function fix(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,seen=[];while((n=w.nextNode())){if(n.nodeValue.trim().length<2)continue;var e=n.parentNode;if(!e||e.dataset&&e.dataset.dtFs)continue;if(e.closest&&e.closest(SKIP))continue;if(!e.getClientRects||!e.getClientRects().length)continue;var f=parseFloat(getComputedStyle(e).fontSize);if(f<14)seen.push(e);}
    seen.forEach(function(e){e.style.setProperty('font-size','15px','important');e.dataset.dtFs='1';});}
  function go(){try{fix();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  window.addEventListener('load',function(){go();setTimeout(go,1500);});
  var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(go,400);}).observe(document.documentElement,{childList:true,subtree:true});
})();

/* v108 detail: po výběru balení se ukáže fotka právě toho balení (podle "-2-5-kg" v názvu obrázku); když fotka balení není, ukáže se hlavní */
(function(){
  if(!document.body||!document.body.classList.contains('type-detail'))return;
  function slug(t){var m=(t||'').replace(/\s+/g,' ').match(/(\d+(?:[.,]\d+)?)\s*(kg|ml|g|l)(?![a-zá-ž])/i);return m?('-'+m[1].replace(/[.,]/,'-')+'-'+m[2].toLowerCase()):null;}
  function thumbs(){return [].slice.call(document.querySelectorAll('.p-thumbnails-inner a.p-thumbnail'));}
  function show(a){if(!a)return;var m=document.querySelector('.p-image a.p-main-image'),img=m&&m.querySelector('img');if(!img){try{a.click();}catch(e){}return;}
    var big=a.getAttribute('href')||'';if(!big)return;img.removeAttribute('srcset');img.src=big;var ti=a.querySelector('img');if(ti&&ti.alt)img.alt=ti.alt;m.href=big;m.setAttribute('data-href',big.replace('/big/','/orig/').split('?')[0]);if(ti&&ti.alt)m.setAttribute('data-alt',ti.alt);
    thumbs().forEach(function(x){x.classList.toggle('highlighted',x===a);});}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.dt-pack');if(!b)return;var s=slug(b.textContent);if(!s)return;
    function go(){var th=thumbs();if(!th.length)return;var re=new RegExp('[^0-9]'+s.replace(/[-]/g,'\\-')+'(-[a-z0-9-]+)?\\.(jpe?g|png|webp)(\\?|$)','i');
      var re2=new RegExp(s.replace(/[-]/g,'\\-')+'(-[a-z0-9-]+)?\\.(jpe?g|png|webp)(\\?|$)','i');var hit=th.filter(function(a){return re.test(a.getAttribute('href')||'');})[0]||th.filter(function(a){return re2.test(a.getAttribute('href')||'');})[0]||th[0];var nm=(hit.getAttribute('href')||'').split('?')[0].split('/').pop();
      var main=document.querySelector('.p-image img');if(main&&nm&&((main.getAttribute('src')||'').indexOf(nm)>=0))return;show(hit);}
    window.__dtPackGo=go;[80,700,1600,2600].forEach(function(d){setTimeout(go,d);});},true);
  ['ShoptetVariantAvailable','ShoptetVariantUnavailable','ShoptetDOMContentLoaded'].forEach(function(ev){document.addEventListener(ev,function(){if(window.__dtPackGo){setTimeout(window.__dtPackGo,80);setTimeout(window.__dtPackGo,600);}});});
})();


/* v111 souhlas pod tlačítkem Odeslat; žádné osamocené krátké slovo na konci odstavce/nadpisu */
(function(){
  function cons(){document.querySelectorAll('form .dt-consent').forEach(function(c){var f=c.closest('form');if(!f||c.dataset.dtMv)return;var b=f.querySelector('[type=submit],button.btn,input.btn');if(!b)return;var w=b.closest('.submit-wrapper,.form-group,p,div')||b;if(w===f||w.contains(c))w=b;c.dataset.dtMv='1';w.parentNode.insertBefore(c,w.nextSibling);c.classList.add('dt-consent-below');});}
  function lastText(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),n,last=null;while((n=w.nextNode())){if(n.nodeValue.trim())last=n;}return last;}
  function widows(){document.querySelectorAll('#content p, #content h1, #content h2, #content h3, #content li, #content figcaption, .dt-hp p, .dt-hp h2, .dt-hp h3').forEach(function(el){if(el.dataset.dtWd)return;el.dataset.dtWd='1';if(el.closest('nav,button,.dt-pack,.dt-shade,table'))return;var t=el.textContent.replace(/\s+/g,' ').trim();if(t.length<28)return;var n=lastText(el);if(!n)return;var v=n.nodeValue.replace(/\s+$/,''),i=v.lastIndexOf(' ');if(i<1)return;var lw=v.slice(i+1);if(lw.length>8)return;n.nodeValue=v.slice(0,i)+'\u00A0'+lw+n.nodeValue.slice(v.length);});}
  function run(){try{cons();widows();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',run);setTimeout(run,1500);setTimeout(run,3500);
  var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,400);}).observe(document.documentElement,{childList:true,subtree:true});
})();

/* v113 detail: Časté dotazy k produktu (odpovědi Detechy z FB „Vy se ptáte, my odpovídáme“) */
(function(){
  if(!document.body||!document.body.classList.contains('type-detail'))return;
  var Q={
  'karbolineum-extra':[
   ['Můžu Karbolineum extra natřít na starý nátěr?','Ano, pokud se původní nátěr neloupe. Problém dělají laky a silnovrstvé lazury, které tvoří odlupující se film. Povrch lehce přebruste. Karbolineum extra je tenkovrstvá lazura, takže podklad úplně nepřekryje – výsledný vzhled ovlivní předchozí nátěr, savost i zešednutí dřeva. Lépe sjednocují tmavší odstíny.'],
   ['Musím ho ředit, třeba na šindelovou střechu?','Ne. Karbolineum extra je připravené k použití a neředí se – vyjetým olejem už vůbec ne. Plně odpovídá požadavkům na nátěr dřevěných šindelů.'],
   ['Proč zůstala po druhé vrstvě lesklá místa?','Kde je dřevo méně savé, zůstane na povrchu víc nátěru. Dřevo před natíráním přebruste (sjednotíte savost) a druhou vrstvu nanášejte jen tam, kde dřevo nátěr ještě přijímá. Dokud nátěr nezaschne, přebytek zlehka setřete štětcem nebo látkou, která nepouští vlákna.'],
   ['Proč je Karbolineum extra tak výrazně cítit?','Vůni dávají organická rozpouštědla, která dopraví ochranné látky hluboko do dřeva. Při natírání dobře větrejte. Jakmile nátěr zcela zaschne, vůně odezní.'],
   ['Můžu s ním natírat uvnitř, například parkety?','Můžete, ale počítejte s tím, že jde o syntetický nátěr. Dokud se neodpaří rozpouštědla, je cítit – uvnitř i několik dní. Po druhé vrstvě déle dosychá, takže se po podlaze nějakou dobu nebude chodit.'],
   ['Hodí se na nová dřevěná okna?','Ano. Na nové, neošetřené dřevo naneste 2 vrstvy. Vlhkost dřeva by neměla přesáhnout 15 %.'],
   ['Můžu ho použít na OSB desky?','Ano. Počítejte ale s tím, že jde o tenkovrstvou lazuru, ne o krycí barvu.'],
   ['Můžu natřít dětský domeček na zahradě?','Venkovní domeček nebo prolézačku ano. Nátěr ale není atestovaný na hračky a nábytek – vynechte místa, která děti dávají do pusy, nanášejte spíš tenčí vrstvy a nechte nátěr pořádně proschnout.'],
   ['Můžu přetřít mahagon palisandrem?','Ano, palisandr je tmavý, takže změna nebude výrazná. Nový odstín ale částečně ovlivní původní mahagon – vyzkoušejte ho nejdřív na malé ploše. Nedávejte příliš mnoho vrstev, nátěr by šel do lesku.'],
   ['Ztmavne odstín po několika obnovách?','Ne výrazně. Nátěr se obnovuje zhruba po 5 letech, takže vrstev nebude mnoho. Odstín i samotné dřevo se ale vlivem počasí postupně mění – to platí u všech nátěrů.'],
   ['Stihnu natírat ještě na podzim?','Ano, září a začátek podzimu bývají pro nátěr dřeva ideální. Důležité je suché a čisté dřevo a počasí, které nátěr nechá zaschnout – nenatírejte před deštěm, na vlhké dřevo ani ve velkém chladu. Karbolineum extra schne déle, proto natírání neodkládejte na poslední chvíli.'],
   ['Jak skladovat zbytek barvy?','Obal pečlivě uzavřete a skladujte v suchu při 5–25 °C, chraňte před mrazem a přímým sluncem. Skladovatelnost je až 48 měsíců od data výroby.']],
  'izoban':[
   ['Můžu do Izobanu přidat protiskluzovou přísadu?','Ano. Protiskluzová přísada se přidává do poslední vrstvy nátěru a zvýší protiskluznost povrchu.'],
   ['Hodí se Izoban do garáže, kam se dostane posypová sůl?','Na podlahu vystavenou posypovým solím doporučujeme spíš Epoxyban – je vůči solím odolnější. Před natíráním opravte výtluky a zkontrolujte stav podkladu.'],
   ['Izoban se pod koly auta loupe. Musím natírat celou garáž znovu?','Nemusíte. Na dostatečně vyzrálý a soudržný Izoban můžete nanést Epoxyban. Poškozená místa odstraňte, povrch lehce zdrsněte, důkladně očistěte a odmastěte. Epoxyban v tomto případě nanášejte neředěný.']],
  'epoxyban':[
   ['Izoban, nebo Epoxyban do garáže s posypovou solí?','Epoxyban. Má vyšší odolnost vůči solím i dalším látkám, se kterými se podlaha v garáži běžně setká. Před natíráním opravte výtluky a zkontrolujte stav podkladu.'],
   ['Můžu Epoxyban natřít na starý Izoban?','Ano, pokud je Izoban dostatečně vyzrálý a soudržný. Poškozená místa odstraňte, povrch lehce zdrsněte, důkladně očistěte a odmastěte. Epoxyban nanášejte neředěný.']],
  'protiskluzova-prisada':[
   ['Můžu přísadu použít i do Izobanu?','Ano. Přidává se do poslední vrstvy nátěru a zvýší protiskluznost povrchu – hodí se při renovaci podlahy v dílně nebo garáži.']],
  'detastop':[
   ['Proč se plíseň kolem oken pořád vrací?','Nejčastěji za tím je vlhkost. V zimě se teplý vzduch setkává s chladným povrchem kolem oken a voda kondenzuje. Větrejte krátce a intenzivně několikrát denně, udržujte relativní vlhkost zhruba 40–60 %, z oken odstraňujte zkondenzovanou vodu a napadená místa ošetřete Detastopem. Biocidy používejte bezpečně. Před použitím si vždy přečtěte označení a informace o přípravku.']]
  };
  function run(){var m=location.pathname.match(/\/detecha-([a-z0-9-]+)\/?$/);if(!m||!Q[m[1]]||document.querySelector('.dt-pfaq'))return;
    var anchor=document.querySelector('.dt-relband')||null;var tabs=document.getElementById('p-detail-tabs');var host=tabs&&tabs.closest('.shp-tabs-wrapper,.p-detail-tabs-wrapper')||null;
    var s=document.createElement('section');s.className='dt-faq dt-faq2 dt-pfaq';s.id='caste-dotazy';
    var l='<div class="dt-faq-l"><h2>Časté dotazy</h2><p class="dt-faq-more">Odpovídají specialisté Detechy. Nenašli jste odpověď? <a href="/kontakty/#napiste-nam">Napište nám</a>.</p></div>';
    var r='<div class="dt-faq-r">'+Q[m[1]].map(function(q){return '<details><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>';}).join('')+'</div>';
    s.innerHTML=l+r;
    if(anchor)anchor.parentNode.insertBefore(s,anchor);else if(host&&host.parentNode)host.parentNode.insertBefore(s,host.nextSibling);else{var c=document.getElementById('content');if(c)c.appendChild(s);else return;}
    try{var ld={"@context":"https://schema.org","@type":"FAQPage","mainEntity":Q[m[1]].map(function(q){return {"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}};})};var sc=document.createElement('script');sc.type='application/ld+json';sc.setAttribute('data-dt-faq','1');sc.textContent=JSON.stringify(ld);document.head.appendChild(sc);}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,300);});else setTimeout(run,300);setTimeout(run,1500);
})();


/* v115 QA: čísla s jednotkami a PSČ se nedělí, SK příloha srozumitelně, loga plateb hned, prázdné hodnocení pryč */
(function(){
  var RE=/(\d)\s(m²|m2|Kč|kg|g|l|ml|%|°C|mm|µm|odstín(?:ů|y|u)?|vrstv(?:y|a|ách)?|let|dnů|dny|dní|dnech|ks|pracovních|kalendářních|měsíců|týdnů|hodin|minut)(?=[\s.,;:)!?]|$)/g, RP=/\b(\d{3})\s(\d{2})\b/g;
  function glue(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.nodeName))return 2;return /\d\s/.test(n.nodeValue)?1:2;}}),n,a=[];while((n=w.nextNode()))a.push(n);
    a.forEach(function(n){var v=n.nodeValue.replace(RE,'$1 $2').replace(RP,'$1 $2').replace(/\b(IČO|DIČ|IČ|oddíl|vložka|složky)\s(\S)/g,'$1 $2').replace(/KVADRANT\sČÁSLAV/g,'KVADRANT ČÁSLAV').replace(/(\d)\s(–|-)\s(\d)/g,'$1 $2 $3').replace(/·\s(\d+)\s/g,'· $1 ');if(v!==n.nodeValue)n.nodeValue=v;});}
  function misc(){document.querySelectorAll('a').forEach(function(a){if(/\(SK\)\s*\(PDF\)/.test(a.textContent))a.textContent=a.textContent.replace(/\s*\(SK\)\s*\(PDF\)/,' – slovensky (PDF)');});
    document.querySelectorAll('.dt-pay img,#footer img').forEach(function(i){if(i.loading==='lazy')i.loading='eager';});}
  function run(){try{glue(document.body);misc();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,2000);
})();

/* v116 jednotná dostupnost („Skladem“ všude místo „Odesíláme do 3 pracovních dnů“ – termín řeší box s doručením) + osiřelé parametry do Technických údajů */
(function(){
  function av(){document.querySelectorAll('.availability-label,.cart-table .availability,.cart-table .availability *').forEach(function(e){if(e.children.length)return;if(/Odesíláme do\s*3\s*pracovních dnů/.test(e.textContent)){if(!e.dataset.dtOrig)e.dataset.dtOrig=e.textContent;e.textContent='Skladem';}});}
  function params(){if(!document.body.classList.contains('type-detail'))return;var dp=document.querySelector('#description .dt-params tbody,.dt-params tbody');
    document.querySelectorAll('table.detail-parameters tr').forEach(function(tr){var th=tr.querySelector('th');if(!th)return;var t=th.textContent.replace(/\s+/g,' ').trim();if(/^(Dostupnost|Kategorie|Značka|Kód|EAN|Hmotnost|Odstín|Balení|Velikost)/i.test(t))return;if(tr.dataset.dtMv)return;
      if(dp){var td=tr.querySelector('td');var n=document.createElement('tr');n.innerHTML='<th>'+t+'</th><td>'+(td?td.textContent.replace(/\s+/g,' ').trim():'')+'</td>';dp.appendChild(n);}tr.dataset.dtMv='1';if(!tr.closest('#extendedDescription'))tr.style.display='none';});
    document.querySelectorAll('table.detail-parameters').forEach(function(tb){if(tb.closest('#extendedDescription'))return;var vis=[].some.call(tb.querySelectorAll('tr'),function(r){return r.style.display!=='none'&&r.offsetParent!==null;});if(!vis&&!tb.closest('form'))tb.style.display='none';});}
  function run(){try{av();params();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,1500);
  document.addEventListener('ShoptetVariantAvailable',function(){setTimeout(av,50);});
  var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(av,200);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();

/* v117 kategorie s max. 3 produkty: bez filtrů (nemají co filtrovat) */
(function(){if(!document.body||!document.body.classList.contains('type-category'))return;
  function run(){var n=document.querySelectorAll('.products-page .product, #products .product').length;if(n&&n<=3)document.body.classList.add('dt-fewp');}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,800);})();

/* v119 detail: reference z detecha.cz (fotky realizací), tipy specialistů a další odpovědi z poradny (data/pdp.json) */
(function(){
  if(!document.body||!document.body.classList.contains('type-detail'))return;
  var m=location.pathname.match(/\/detecha-([a-z0-9-]+)\/?$/);if(!m)return;var slug=m[1];
  var base=(typeof DT_BASE==='string'&&DT_BASE)?DT_BASE:'https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@main';
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function tabsHost(){var t=document.getElementById('p-detail-tabs');return t?(t.closest('.shp-tabs-wrapper,.p-detail-tabs-wrapper')||t.parentNode):null;}
  function modal(r,L,I){var opener=document.activeElement;var d=document.createElement('div');d.className='dt-refm';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
    var AL='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',AR='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var multi=L&&L.length>1;
    function body(r,i){return '<button type="button" class="dt-refm-x" aria-label="Zavřít">×</button><h3>'+esc(r.t)+'</h3>'+(r.p?'<p class="dt-refm-p">'+esc(r.p)+'</p>':'')+'<p>'+esc(r.x)+'</p><div class="dt-refm-g">'+r.i.map(function(u){return '<img src="'+esc(u)+'" alt="'+esc(r.t)+'" loading="eager">';}).join('')+'</div><p class="dt-refm-s">'+(multi?'<span class="dt-refm-n">'+(i+1)+' / '+L.length+'</span>':'')+'Foto: reference zákazníků Detecha</p>';}
    d.innerHTML='<div class="dt-refm-in">'+body(r,I||0)+'</div>'+(multi?'<button type="button" class="dt-refm-nav dt-refm-pv" aria-label="Předchozí realizace">'+AL+'</button><button type="button" class="dt-refm-nav dt-refm-nx" aria-label="Další realizace">'+AR+'</button>':'');
    var cur=I||0,inn=d.querySelector('.dt-refm-in');
    function go(k){if(!multi)return;cur=(cur+k+L.length)%L.length;inn.innerHTML=body(L[cur],cur);inn.scrollTop=0;var g=inn.querySelector('.dt-refm-g');if(g&&window.DT_gal)window.DT_gal(g);}
    function close(){d.remove();document.documentElement.classList.remove('dt-noscroll');document.removeEventListener('keydown',k);if(opener&&opener.focus)opener.focus({preventScroll:true});}
    function k(e){if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1);
      else if(e.key==='Tab'){var fs=[].filter.call(d.querySelectorAll('button,a[href]'),function(x){return x.getClientRects().length;});if(!fs.length)return;var a=fs[0],z=fs[fs.length-1];if(!d.contains(document.activeElement)){e.preventDefault();a.focus();}else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}}
    d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.dt-refm-x'))close();else if(e.target.closest('.dt-refm-nx'))go(1);else if(e.target.closest('.dt-refm-pv'))go(-1);});document.addEventListener('keydown',k);
    var tx=null;inn.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;},{passive:true});inn.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>60)go(dx<0?1:-1);tx=null;},{passive:true});
    document.body.appendChild(d);document.documentElement.classList.add('dt-noscroll');d.querySelector('.dt-refm-x').focus();}
  function refs(list){if(!list||!list.length||document.querySelector('.dt-prefs'))return;var pdi=document.querySelector('.p-detail-inner');var host=pdi?{parentNode:pdi.parentNode}:null;if(!host)return;
    var s=document.createElement('section');s.className='dt-prefs';s.id='reference';
    s.innerHTML='<div class="dt-prefs-h"><h2>Kde už naše barva slouží</h2><p>Skutečné realizace zákazníků a aplikačních firem.</p></div><div class="dt-prefs-row">'+list.map(function(r,i){return '<button type="button" class="dt-pref" data-i="'+i+'"><span class="dt-pref-img"><img src="'+esc(r.m)+'" alt="'+esc(r.t)+'" loading="lazy" width="610" height="488" onerror="this.onerror=null;this.src=\''+esc(r.i[0])+'\'">'+(r.ba?'<em>Před a po</em>':'')+(r.i.length>1?'<i>'+r.i.length+(r.i.length<5?' fotky':' fotek')+'</i>':'')+'</span><span class="dt-pref-t">'+esc(r.t)+'</span>'+(r.p&&r.t.indexOf(r.p)<0?'<span class="dt-pref-p">'+esc(r.p)+'</span>':'')+'</button>';}).join('')+'</div>';
    pdi.parentNode.insertBefore(s,pdi.nextSibling);document.querySelectorAll('#description ul.dt-refs').forEach(function(u){var h=u.previousElementSibling;u.style.display='none';if(h&&/^H[23]$/.test(h.tagName)&&/Reference/i.test(h.textContent))h.style.display='none';});
    s.addEventListener('click',function(e){var b=e.target.closest('.dt-pref');if(b)modal(list[+b.dataset.i],list,+b.dataset.i);});setTimeout(function(){try{document.dispatchEvent(new Event('dt:prefs'));}catch(e){}},0);}
  function tips(list){if(!list||!list.length||document.querySelector('.dt-tips'))return;var dtip=(document.querySelector('.dt-tip')||{}).textContent||'';list=list.filter(function(t){return dtip.indexOf(t[0].slice(0,30))<0&&dtip.indexOf(t[1].slice(0,40))<0;});if(!list.length)return;var anchor=document.querySelector('.dt-pfaq')||document.querySelector('.dt-relband');var host=tabsHost();
    var s=document.createElement('section');s.className='dt-tips';s.innerHTML='<h2>Tipy od specialistů Detechy</h2><div class="dt-tips-g">'+list.map(function(t){return '<div class="dt-tipc"><strong>'+esc(t[0])+'</strong><p>'+esc(t[1])+'</p></div>';}).join('')+'</div>';
    (function(){var g=s.querySelector('.dt-tips-g'),cards=[].slice.call(g.children),c=(list.length%3===0||list.length>4)?3:Math.min(2,list.length),cols=[],w=[];
      for(var i=0;i<c;i++){var d=document.createElement('div');d.className='dt-tips-col';cols.push(d);w.push(0);}
      cards.forEach(function(el,i){var k=w.indexOf(Math.min.apply(null,w));cols[k].appendChild(el);w[k]+=90+list[i][0].length+list[i][1].length;});
      g.style.setProperty('--dt-tc',c);cols.forEach(function(d){g.appendChild(d);});})();
    if(anchor)anchor.parentNode.insertBefore(s,anchor);else if(host)host.parentNode.insertBefore(s,host.nextSibling);}
  function faq(list,cur){if(!list||!list.length)return;var sec=document.querySelector('.dt-pfaq');
    if(!sec){var anchor=document.querySelector('.dt-relband');var host=tabsHost();sec=document.createElement('section');sec.className='dt-faq dt-faq2 dt-pfaq';sec.id='caste-dotazy';
      sec.innerHTML='<div class="dt-faq-l"><h2>Časté dotazy</h2><p class="dt-faq-more">Odpovídají specialisté Detechy. Nenašli jste odpověď? <a href="/kontakty/#napiste-nam">Napište nám</a>.</p></div><div class="dt-faq-r"></div>';
      if(anchor)anchor.parentNode.insertBefore(sec,anchor);else if(host)host.parentNode.insertBefore(sec,host.nextSibling);else return;}
    var r=sec.querySelector('.dt-faq-r');if(!r||r.dataset.dtMore)return;r.dataset.dtMore='1';if(cur)r.innerHTML='';
    function tk(x){return x.toLowerCase().replace(/[^a-zá-ž0-9 ]/g,' ').split(/\s+/).filter(function(w){return w.length>3;});}
    var seen=[].map.call(r.querySelectorAll('summary'),function(s){return tk(s.textContent);});
    function dup(t){return seen.some(function(o){var c=t.filter(function(w){return o.indexOf(w)>=0;}).length;return c/Math.max(1,Math.min(t.length,o.length))>=0.6;});}
    list.forEach(function(q){var t=tk(q[0]);if(dup(t))return;seen.push(t);var d=document.createElement('details');d.innerHTML='<summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p>';r.appendChild(d);});
    var all=r.querySelectorAll('details');if(all.length>8){[].slice.call(all,8).forEach(function(d){d.classList.add('dt-faq-hid');});var b=document.createElement('button');b.type='button';b.className='dt-faq-all';b.textContent='Zobrazit další dotazy ('+(all.length-8)+')';var hid=[].slice.call(all,8),open=false;b.addEventListener('click',function(){open=!open;hid.forEach(function(d){d.classList.toggle('dt-faq-hid',!open);});b.textContent=open?'Zobrazit méně':'Zobrazit další dotazy ('+hid.length+')';if(!open)sec.scrollIntoView({behavior:'smooth',block:'start'});});r.appendChild(b);}
    try{var ld={"@context":"https://schema.org","@type":"FAQPage","mainEntity":[].map.call(r.querySelectorAll('details'),function(d){return {"@type":"Question","name":d.querySelector('summary').textContent,"acceptedAnswer":{"@type":"Answer","text":d.querySelector('p').textContent}};})};document.querySelectorAll('script[data-dt-faq]').forEach(function(x){x.remove();});var sc=document.createElement('script');sc.type='application/ld+json';sc.setAttribute('data-dt-faq','1');sc.textContent=JSON.stringify(ld);document.head.appendChild(sc);}catch(e){}}
  function go(){var B=base.replace(/\/$/,'');Promise.all([fetch(B+'/data/pdp.json').then(function(r){return r.json();}),fetch(B+'/data/faq.json').then(function(r){return r.json();}).catch(function(){return {};})]).then(function(a){var d=a[0],F=a[1]||{};var p=d[slug];if(!p)return;try{refs(p.refs);}catch(e){}try{if(F[slug]&&F[slug].length)faq(F[slug],true);else faq(p.faq);}catch(e){}try{tips(p.tips);}catch(e){}}).catch(function(){});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,900);});else setTimeout(go,900);
})();


/* v120 textové opravy na webu (do doby, než se opraví ve zdrojových textech v administraci) + poradna@ pro odborné dotazy */
(function(){
  var FIX=[[/kotvící/g,'kotvicí'],[/tlumícími/g,'tlumicími'],[/\bchlór/g,'chlor'],[/na vlhký poklad/g,'na vlhký podklad'],
    [/Non-Slip efekt eliminuje hluk z pneumatik[^.]*\./g,'Zdrsněný povrch snižuje hluk pneumatik při parkování.'],
    [/Vsyp je možné použít do epoxidových, syntetických polyuretanových/g,'Přísadu lze použít do epoxidových, syntetických, polyuretanových'],
    [/Plechová střešní krytiny/g,'Plechová střešní krytina'],
    [/Kam auto zanáší vodu a sníh, je vhodnější Izoban/g,'Kam auto zanáší vodu, sníh a posypovou sůl, je vhodnější Epoxyban'],
    [/předáme Detechu\b/g,'předáme výrobci Detecha'],[/(\d{1,2})\.(\d{1,2})\.(\d{4})/g,'$1. $2. $3']];
  function txt(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,a=[];while((n=w.nextNode()))a.push(n);a.forEach(function(n){var v=n.nodeValue,o=v;FIX.forEach(function(f){v=v.replace(f[0],f[1]);});if(v!==o)n.nodeValue=v;});}
  function mails(){var b=document.body;var art=b.classList.contains('type-post')||b.classList.contains('type-blog')||/\/poradna\//.test(location.pathname);
    var root=document.getElementById('content')||document.body;if(art){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;while((n=w.nextNode())){if(/eshop@detecha\.cz/.test(n.nodeValue)&&!(n.parentNode.closest&&n.parentNode.closest('a')))n.nodeValue=n.nodeValue.replace(/eshop@detecha\.cz/g,'eshop@detecha.cz');}}
    root.querySelectorAll('a[href^="mailto:eshop@detecha.cz"]').forEach(function(a){var ctx=(a.closest('p,li,div')||a).textContent;if(art||/fotk|odborn|poradí|natíráte|dotaz k nátěr/i.test(ctx)){a.href='mailto:eshop@detecha.cz';if(/eshop@detecha\.cz/.test(a.textContent))a.textContent='eshop@detecha.cz';}});}
  function honey(){document.querySelectorAll('form .sr-only').forEach(function(s){s.setAttribute('aria-hidden','true');});}
  function tips(){var seen={};document.querySelectorAll('.dt-tipc strong').forEach(function(s){var t=s.textContent.trim();if(seen[t]&&/vlhký podklad|vlhký poklad/.test(s.parentNode.textContent))s.textContent='Aplikujte na vlhký podklad';seen[t]=1;});}
  function run(){try{var c=document.getElementById('content')||document.body;txt(c);honey();tips();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,2500);setTimeout(run,5000);
})();


/* v121 názvy odstínů: složená slova se dělí jen v místě spojení (červeno-hnědý); stříkání do Nanášení, když ho uvádí ředidlo; cena pod názvem na mobilu */
(function(){
  function shades(){document.querySelectorAll('.dt-shade-n').forEach(function(e){if(e.dataset.dtSh)return;e.dataset.dtSh='1';var w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null),n;while((n=w.nextNode())){n.nodeValue=n.nodeValue.replace(/(červeno|šedo|zeleno|modro|žluto|hnědo|černo|tmavo|světlo)(?=[a-zá-ž]{4,})/gi,'$1­');}});}
  function spray(){var ap=document.querySelector('ul.dt-ut-ap');if(!ap||ap.dataset.dtSp)return;ap.dataset.dtSp='1';if(/stříkán/i.test(ap.textContent))return;
    var red=[].filter.call(document.querySelectorAll('.dt-usetop .dt-ut-v, .dt-params td'),function(t){return /pro stříkání/i.test(t.textContent);})[0];if(!red)return;
    var li=document.createElement('li');li.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 21h8V11H7z"/><path d="M9 11V8h4v3"/><path d="M13 8h3l2-2"/><path d="M19 3v.01M21 5v.01M21 1v.01"/></svg>Stříkání';ap.appendChild(li);}
  function mprice(){if(!window.matchMedia||!matchMedia('(max-width:767px)').matches)return;if(document.querySelector('.dt-mprice'))return;var h=document.querySelector('.p-detail-inner-header-mobile')||document.querySelector('.p-detail-inner-header');var h1=h;if(!h)return;var ps=[].map.call(document.querySelectorAll('.dt-pack-p'),function(e){return parseInt(e.textContent.replace(/[^0-9]/g,''),10);}).filter(function(x){return x>0;});
    var t='';if(ps.length){var mn=Math.min.apply(null,ps);t=(ps.length>1?'od ':'')+mn.toLocaleString('cs-CZ').replace(/\s/g,'\u00A0')+'\u00A0Kč';}else{var pf=document.querySelector('.p-final-price-wrapper .price-final, .price-final-holder');if(pf)t=pf.textContent.replace(/\s+/g,' ').trim();}
    if(!t)return;var d=document.createElement('p');d.className='dt-mprice';d.innerHTML='<b>'+t+'</b> s\u00A0DPH';h.appendChild(d);}
  function run(){try{shades();spray();mprice();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,1200);setTimeout(run,3000);
})();

/* v123 cena pod názvem na mobilu podle varianty; popisky parametrů bez dvojtečky a hodnot s velkými písmeny; kratší placeholder hledání; ikona u chipů bez ikony */
(function(){
  function up(){var m=document.querySelector('.dt-mprice b');var p=document.querySelector('.dt-sbar .dt-sb-p');if(m&&p&&p.textContent.trim())m.textContent=p.textContent.trim();}
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.dt-pack,.dt-shade'))[300,900].forEach(function(d){setTimeout(up,d);});},true);
  function params(){document.querySelectorAll('.dt-params th').forEach(function(th){if(th.dataset.dtC)return;th.dataset.dtC='1';th.textContent=th.textContent.replace(/:\s*$/,'');var td=th.nextElementSibling;if(td&&/^(Kde použít|Povrch|Typ nátěru)$/.test(th.textContent.trim())){var v=td.textContent.trim();td.textContent=v.split(/,\s*/).map(function(x,i){return i?x.charAt(0).toLowerCase()+x.slice(1):x;}).join(', ');}});}
  function ph(){document.querySelectorAll('input[type=search], #header .search input[type=text], form.dt-msearch input').forEach(function(i){if(/Karbolineum, garáž/.test(i.placeholder||''))i.placeholder='Hledat barvu nebo povrch';});}
  var IC='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l7-7"/><path d="M11 13l6-6 3 3-6 6z"/></svg>';
  function chips(){document.querySelectorAll('ul.dt-ut-ap li').forEach(function(li){if(li.querySelector('img,svg'))return;li.insertAdjacentHTML('afterbegin',IC);});}
  function run(){try{params();ph();chips();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,1500);setTimeout(run,3500);
})();

/* v124 Karbolineum: starý nadpis referencí pryč (nahradila je sekce s realizacemi); osiřelé tabulky parametrů v nákupní části skrýt */
(function(){if(!document.body||!document.body.classList.contains('type-detail'))return;
  function run(){if(document.querySelector('.dt-prefs')){document.querySelectorAll('#content h2, #content h3').forEach(function(h){if(/^Reference\s+od\s+našich\s+zákazníků/i.test(h.textContent.trim())){h.style.display='none';var n=h.nextElementSibling;if(n&&n.tagName==='P'&&n.textContent.length<200)n.style.display='none';}});}
    document.querySelectorAll('.p-detail-inner table, .p-detail > table, .p-info-wrapper table, .p-detail-info table').forEach(function(t){if(t.closest('#description,.dt-prefs,form .dt-calc,.dt-keys,.shp-tabs-wrapper,.p-detail-tabs-wrapper,#ratingTab')||/(^| )dt-/.test(t.className))return;var rows=t.querySelectorAll('tr');if(!rows.length)return;var allOrph=[].every.call(rows,function(r){var th=r.querySelector('th');return th&&!/^(Dostupnost|Kód|EAN)/i.test(th.textContent.trim());});
      if(allOrph&&t.classList.contains('detail-parameters')===false){var dp=document.querySelector('.dt-params tbody');[].forEach.call(rows,function(r){if(dp&&!r.dataset.dtMv){var c=r.cloneNode(true);dp.appendChild(c);}r.dataset.dtMv='1';});t.style.display='none';}});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,1500);setTimeout(run,4000);})();

/* v125 registrace jen koncový zákazník; výchozí záložka Popis; počet hodnocení až od 10; reference – šipky, průběh, náznak posunu; galerie se stejně vysokými fotkami */
(function(){
  function retail(){var r=document.getElementById('retail');if(r&&document.getElementById('wholesale'))r.checked=true;}
  function cnt(){document.querySelectorAll('#p-detail-tabs a[href="#ratingTab"], a.shp-accordion-link[href="#ratingTab"]').forEach(function(a){var m=a.textContent.match(/\((\d+)\)/);if(m&&+m[1]<10)a.textContent=a.textContent.replace(/\s*\(\d+\)/,'');});
    document.querySelectorAll('.dt-rlink').forEach(function(a){var m=a.textContent.match(/^Hodnocení \((\d+)\) · /);if(m&&+m[1]<10)a.textContent='Napsat hodnocení';});}
  var touched=false;document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#p-detail-tabs, .shp-accordion-link, .dt-rlink, .stars-link, a[href="#ratingTab"], .dt-tab-link'))touched=true;},true);
  function deftab(){if(touched||/^#(ratingTab|rate|dt-tab)/.test(location.hash))return;var d=document.querySelector('#p-detail-tabs a[href="#description"]');if(!d)return;var li=d.closest('li');if(li&&!li.classList.contains('active'))d.click();}
  function sl(){var s=document.querySelector('.dt-prefs');if(!s||s.dataset.nav)return;var row=s.querySelector('.dt-prefs-row');if(!row)return;s.dataset.nav='1';
    var L='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',R='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var nav=document.createElement('div');nav.className='dt-prefs-nav';nav.innerHTML='<button type="button" class="dt-pv" aria-label="Předchozí realizace">'+L+'</button><button type="button" class="dt-nx" aria-label="Další realizace">'+R+'</button>';s.querySelector('.dt-prefs-h').appendChild(nav);
    var w=document.createElement('div');w.className='dt-prefs-wrap';row.parentNode.insertBefore(w,row);w.appendChild(row);
    var arr=document.createElement('button');arr.type='button';arr.className='dt-prefs-arr';arr.setAttribute('aria-label','Další realizace');arr.innerHTML=R;w.appendChild(arr);
    var bar=document.createElement('div');bar.className='dt-prefs-bar';bar.innerHTML='<span></span>';w.parentNode.insertBefore(bar,w.nextSibling);
    function step(){var c=row.querySelector('.dt-pref');return c?(c.getBoundingClientRect().width+parseFloat(getComputedStyle(row).columnGap||16)):row.clientWidth*.8;}
    function go(d){row.scrollBy({left:d*step()*(innerWidth<768?1:2),behavior:'smooth'});}
    function upd(){var max=row.scrollWidth-row.clientWidth;var x=row.scrollLeft;var end=x>=max-4;w.classList.toggle('dt-end',end||max<=4);nav.querySelector('.dt-pv').disabled=x<=4;nav.querySelector('.dt-nx').disabled=end;nav.style.display=max<=4?'none':'';bar.style.display=max<=4?'none':'';
      var vis=row.clientWidth/row.scrollWidth;var sp=bar.firstChild;sp.style.width=(vis*100)+'%';sp.style.transform='translateX('+(max>0?(x/max)*(1/vis-1)*100:0)+'%)';
      var im=row.querySelector('.dt-pref-img');if(im)arr.style.top=(im.offsetTop+im.offsetHeight/2-arr.offsetHeight/2)+'px';}
    nav.querySelector('.dt-pv').addEventListener('click',function(){go(-1);});nav.querySelector('.dt-nx').addEventListener('click',function(){go(1);});arr.addEventListener('click',function(){go(1);});
    row.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);row.querySelectorAll('img').forEach(function(i){i.addEventListener('load',upd);});upd();setTimeout(upd,600);
    if('IntersectionObserver' in window&&!(matchMedia('(prefers-reduced-motion: reduce)').matches)){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&e.intersectionRatio>.6){io.disconnect();if(row.scrollLeft>4)return;setTimeout(function(){row.scrollTo({left:70,behavior:'smooth'});setTimeout(function(){row.scrollTo({left:0,behavior:'smooth'});},650);},300);}});},{threshold:[.6]});io.observe(row);}}
  function gal(g){var ims=[].slice.call(g.querySelectorAll('img'));if(!ims.length)return;
    function lay(){if(innerWidth<768){ims.forEach(function(i){i.style.removeProperty('--h');});return;}
      var W=g.clientWidth,gap=12,MAX=Math.min(520,Math.round(innerHeight*.55));var ar=ims.map(function(i){return i.naturalWidth&&i.naturalHeight?i.naturalWidth/i.naturalHeight:1.33;});
      var per=ims.length<=3?ims.length:(ims.length===4?2:3);var H=MAX;
      for(var k=0;k<ims.length;k+=per){var a=ar.slice(k,k+per);if(a.length<per&&k>0)break;var s=a.reduce(function(x,y){return x+y;},0);H=Math.min(H,(W-gap*(a.length-1))/s);}
      var rows=Math.ceil(ims.length/per);var box=g.closest('.dt-refm-in');if(box){var gTop=g.getBoundingClientRect().top-box.getBoundingClientRect().top+box.scrollTop;var avail=innerHeight*0.9-gTop-76-gap*(rows-1);H=Math.min(H,avail/rows);}
      H=Math.max(140,Math.floor(H));ims.forEach(function(i){i.style.setProperty('--h',H+'px');});}
    ims.forEach(function(i){if(!i.complete)i.addEventListener('load',lay);});lay();addEventListener('resize',lay);}
  window.DT_gal=function(g){g.querySelectorAll('img').forEach(function(i){i.loading='eager';function st(){if(i.naturalWidth)i.style.setProperty('--ar',(i.naturalWidth/i.naturalHeight).toFixed(4));}st();i.addEventListener('load',st);});gal(g);};
  var mo=new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&n.classList.contains('dt-refm')){var g=n.querySelector('.dt-refm-g');if(g){g.querySelectorAll('img').forEach(function(i){i.loading='eager';});gal(g);}}});});});
  function run(){try{retail();cnt();deftab();sl();}catch(e){}}
  document.addEventListener('dt:prefs',function(){try{sl();}catch(e){}});
  if(document.body)mo.observe(document.body,{childList:true});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,1200);setTimeout(run,2500);
})();

/* v126 příběh rozbalený jako časová osa; bezpečnostní informace jako samostatná sekce na konci stránky (2 sloupce); poměr stran fotek v galerii */
(function(){
  if(!document.body||!document.body.classList.contains('type-detail'))return;
  function story(){document.querySelectorAll('details.dt-story').forEach(function(d){d.open=true;d.classList.add('dt-story-open');var s=d.querySelector('summary');if(s&&!s.dataset.dt){s.dataset.dt='1';s.setAttribute('tabindex','-1');s.addEventListener('click',function(e){e.preventDefault();});}});}
  function clp(){var c=document.querySelector('#description .dt-clp');if(!c||document.querySelector('.dt-clpsec'))return;var h=c.previousElementSibling;
    var sec=document.createElement('section');sec.className='dt-clpsec';sec.id='bezpecnost';var h2=document.createElement('h2');h2.textContent='Bezpečnostní informace';sec.appendChild(h2);sec.appendChild(c);if(h&&/^H[23]$/.test(h.tagName)&&/Bezpečnost/i.test(h.textContent))h.remove();
    if(!c.querySelector('.dt-clp-ca')){var A=document.createElement('div'),B=document.createElement('div'),C=document.createElement('div');A.className='dt-clp-ca';B.className='dt-clp-cb';C.className='dt-clp-cc';var inC=false;
      [].slice.call(c.children).forEach(function(el){var t=(el.textContent||'').trim();if(/^(P\d{3}|Podrobnosti)/.test(t))inC=true;if(inC)C.appendChild(el);else if(/^(H\d{3}|EUH)/.test(t))B.appendChild(el);else A.appendChild(el);});
      c.appendChild(A);if(B.children.length)c.appendChild(B);if(C.children.length)c.appendChild(C);}
    var anchor=document.querySelector('.dt-relband')||document.querySelector('.dt-pfaq');var pd=document.querySelector('.p-detail');
    if(anchor&&anchor.classList.contains('dt-relband'))anchor.parentNode.insertBefore(sec,anchor.nextSibling);else if(anchor)anchor.parentNode.insertBefore(sec,anchor.nextSibling);else if(pd)pd.appendChild(sec);}
  var mo=new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&n.classList.contains('dt-refm'))n.querySelectorAll('.dt-refm-g img').forEach(function(i){function s(){if(i.naturalWidth)i.style.setProperty('--ar',(i.naturalWidth/i.naturalHeight).toFixed(4));}s();i.addEventListener('load',s);});});});});
  mo.observe(document.body,{childList:true});
  function run(){try{story();clp();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,1500);setTimeout(run,3000);
})();

/* v127 přihlášení: nejdřív „Zapomněli jste heslo?“, pod tím „Nemáte u nás účet? Zaregistrujte se“ */
(function(){
  function run(){document.querySelectorAll('form.login-form p.alternative-links').forEach(function(p){if(p.dataset.dtAlt)return;var r=p.querySelector('a[href*="/registrace/"]'),f=p.querySelector('a[href*="zapomenute-heslo"]');if(!r||!f)return;p.dataset.dtAlt='1';p.classList.add('dt-alt');
    f.textContent='Zapomněli jste heslo?';f.className='dt-alt-fp';r.textContent='Zaregistrujte se';r.className='dt-alt-rl';var sp=document.createElement('span');sp.className='dt-alt-reg';sp.appendChild(document.createTextNode('Nemáte u nás účet? '));sp.appendChild(r);p.innerHTML='';p.appendChild(f);p.appendChild(sp);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,1500);
})();

/* v127c odkaz na poradna@ v článcích; sud bez ceny pod názvem */
(function(){
  function run(){var c=document.getElementById('content');if(!c||!document.createTreeWalker)return;var w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT,null),n,a=[];while((n=w.nextNode())){if(/(poradna|eshop)@detecha\.cz/.test(n.nodeValue)&&!(n.parentNode.closest&&n.parentNode.closest('a,script,style,textarea')))a.push(n);}
    a.forEach(function(n){var f=document.createDocumentFragment();n.nodeValue.split(/((?:poradna|eshop)@detecha\.cz)/).forEach(function(part){if(/^(poradna|eshop)@detecha\.cz$/.test(part)){var l=document.createElement('a');l.href='mailto:'+part;l.textContent=part;f.appendChild(l);}else if(part)f.appendChild(document.createTextNode(part));});n.parentNode.replaceChild(f,n);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,2000);
})();

/* v128 registrace: hesla vedle sebe, kontrolní kód v jednom řádku, skryté mezinadpisy */
(function(){
  function run(){var f=document.getElementById('register-form');if(!f||f.dataset.dtReg)return;f.dataset.dtReg='1';
    var pw=f.querySelector('#password'),pa=f.querySelector('#passwordAgain');
    if(pw&&pa){var g1=pw.closest('.form-group'),g2=pa.closest('.form-group');if(g1&&g2&&g1.parentNode===g2.parentNode){var row=document.createElement('div');row.className='dt-pw-row';g1.parentNode.insertBefore(row,g1);row.appendChild(g1);row.appendChild(g2);}}
    var ci=f.querySelector('.captcha-image');if(ci){var fs=ci.closest('fieldset');var inp=ci.parentNode.querySelector('.form-group:not(.captcha-image)');if(inp){var w=document.createElement('div');w.className='dt-cap';ci.parentNode.insertBefore(w,ci);w.appendChild(ci);w.appendChild(inp);}if(fs){var h=fs.querySelector('h2');if(h)h.classList.add('dt-reg-hide');}}
    f.querySelectorAll('h2').forEach(function(h){if(/^(Odebírat newsletter|Potvrzení|Bezpečnostní kontrola)$/i.test(h.textContent.trim()))h.classList.add('dt-reg-hide');});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,1200);
})();

/* v128b odkazy na podmínky ve formulářích a v pokladně vždy do nového okna (zákazník neztratí vyplněný formulář) */
(function(){
  var RE=/\/(obchodni-podminky|podminky-ochrany-osobnich-udaju|reklamace|odstoupeni-od-smlouvy|doprava-a-platba|reklamacni-rad)/;
  function run(){var inCheckout=/^\/(kosik|objednavka)/.test(location.pathname)||document.body.classList.contains('ordering-process');
    document.querySelectorAll('a[href]').forEach(function(a){if(a.dataset.dtNw)return;var h=a.getAttribute('href')||'';if(!RE.test(h))return;if(!(inCheckout||a.closest('form,.consents,.co-box,.dt-kp-form,.dt-kp-formbox,.newsletter,.dt-consent,.dt-alt,.login-widget')))return;
      a.dataset.dtNw='1';a.target='_blank';a.rel='noopener';});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,1500);
  if(window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,150);}).observe(document.documentElement,{childList:true,subtree:true});}
})();

/* v131 filtry: hodnoty seřazené podle počtu (nejvíc nahoře) – Barva i parametry */
(function(){
  function num(e){var m=(e&&e.textContent||'').match(/\d+/);return m?+m[0]:0;}
  function sortKids(par,items,cnt){if(!par||items.length<2)return;var o=items.map(function(e,i){return {e:e,i:i,c:cnt(e)};});var s=o.slice().sort(function(a,b){return (b.c-a.c)||(a.i-b.i);});
    if(s.every(function(x,k){return x.e===o[k].e;}))return;s.forEach(function(x){par.appendChild(x.e);});}
  function run(){document.querySelectorAll('.dt-fbarva .dt-sws').forEach(function(w){var bs=[].slice.call(w.querySelectorAll(':scope > .dt-sw'));var more=w.querySelector(':scope > :not(.dt-sw)');sortKids(w,bs,function(b){return num(b.querySelector('em'));});if(more)w.appendChild(more);});
    document.querySelectorAll('.filter-section-parametric fieldset').forEach(function(fs){var ds=[].slice.call(fs.children).filter(function(d){return d.tagName==='DIV'&&d.querySelector('input[type=checkbox]')&&d.querySelector('.filter-count');});if(ds.length<2)return;var rest=[].slice.call(fs.children).filter(function(d){return ds.indexOf(d)<0&&!d.classList.contains('advanced-filters-wrapper');});
      sortKids(fs,ds,function(d){return num(d.querySelector('.filter-count'));});rest.forEach(function(r){fs.appendChild(r);});});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,1200);
  if(window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,150);}).observe(document.documentElement,{childList:true,subtree:true});}
})();

/* v131b mezera nad patičkou = mezera nahoře v patičce (od kraje patičky po logo), na všech stránkách */
(function(){
  var busy=false;
  function vis(e){var c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity!==0;}
  function boxy(c){return (c.backgroundColor&&c.backgroundColor!=='rgba(0, 0, 0, 0)'&&c.backgroundColor!=='rgb(255, 255, 255)')||parseFloat(c.borderBottomWidth)>0||(c.boxShadow&&c.boxShadow!=='none')||c.backgroundImage!=='none';}
  function fit(){if(busy)return;var f=document.getElementById('footer');if(!f)return;var ft=f.querySelector('.dt-foot');if(!ft)return;
    busy=true;try{
    var fr=f.getBoundingClientRect();var tops=[].map.call(ft.querySelectorAll('h2,a,p,img,span'),function(x){var q=x.getBoundingClientRect();return q.height?q.top:1e9;});var want=Math.round(Math.min.apply(null,tops)-fr.top);if(want<16||want>120){busy=false;return;}
    var mx=-1e9,lastEl=null,lastW=0;var all=document.body.querySelectorAll('*');
    for(var i=0;i<all.length;i++){var e=all[i];if(f.contains(e)||e===f)continue;var tn=e.tagName;if(/^(SCRIPT|STYLE|LINK|META|NOSCRIPT|BR|TEMPLATE)$/.test(tn))continue;
      var r=e.getBoundingClientRect();if(r.height<3||r.width<3||r.top>=fr.top+1)continue;if(r.bottom<=mx)continue;
      var c=getComputedStyle(e);if(c.position==='fixed'||c.position==='sticky')continue;if(e.closest('.dt-sbar,#cookies,.cookies,.siteCookies,.dt-mega,[class*=cookie],[class*=Cookie],.dt-refm,.sr-only'))continue;var cd=e.closest('details:not([open])');if(cd&&!e.closest('summary'))continue;if(!vis(e))continue;
      var leaf=!e.children.length||/^(IMG|SVG|INPUT|BUTTON|SELECT|TEXTAREA|IFRAME|VIDEO|CANVAS|HR)$/i.test(tn);
      if(!leaf&&!boxy(c))continue;if(leaf&&!/^(IMG|SVG|INPUT|BUTTON|SELECT|TEXTAREA|IFRAME|VIDEO|CANVAS|HR)$/i.test(tn)&&!e.textContent.trim()&&!boxy(c))continue;
      mx=r.bottom;lastEl=e;lastW=r.width;}
    if(lastEl&&(lastW>=document.documentElement.clientWidth-4||/ (\d{3,})px\s*$/.test(getComputedStyle(lastEl).boxShadow.replace(/^rgba?\([^)]*\)\s*/,'')))){var bg=getComputedStyle(lastEl).backgroundColor;if(bg&&bg!=='rgba(0, 0, 0, 0)'&&bg!=='rgb(255, 255, 255)')want=0;}
    if(mx>-1e9){var gap=fr.top-mx;var cur=parseFloat(f.style.marginTop)||0;var d=Math.round(want-gap);if(Math.abs(d)>1){f.style.marginTop=(cur+d)+'px';}}
    }catch(e){}busy=false;}
  var t;function later(){clearTimeout(t);t=setTimeout(fit,250);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();
  window.addEventListener('load',function(){fit();setTimeout(fit,1500);setTimeout(fit,4000);});window.addEventListener('resize',later);
  if(window.ResizeObserver){new ResizeObserver(later).observe(document.body);}
})();

/* v132 přihlášení a registrace: přepínač Přihlášení | Registrace, srozumitelné nadpisy a přínos účtu */
(function(){
  var P=location.pathname;var isL=/^\/login\/?$/.test(P),isR=/^\/registrace\/?$/.test(P);if(!isL&&!isR)return;
  function run(){var c=document.querySelector('#content .content-inner')||document.getElementById('content');if(!c||c.querySelector('.dt-acc-tabs'))return;var h1=c.querySelector('h1');if(!h1)return;
    var t=document.createElement('nav');t.className='dt-acc-tabs';t.setAttribute('aria-label','Účet');
    t.innerHTML='<a href="/login/"'+(isL?' aria-current="page"':'')+'>Přihlášení</a><a href="/registrace/"'+(isR?' aria-current="page"':'')+'>Registrace</a>';
    h1.parentNode.insertBefore(t,h1);
    h1.textContent=isL?'Přihlášení do účtu':'Nový zákaznický účet';
    var lead=document.createElement('p');lead.className='dt-acc-lead';lead.textContent=isL?'Máte u nás účet? Přihlaste se e-mailem a heslem.':'Založení zabere minutu a příští nákup zvládnete na pár kliknutí.';h1.parentNode.insertBefore(lead,h1.nextSibling);
    if(isR){var f=document.getElementById('register-form');if(f&&!f.querySelector('.dt-acc-alt')){var p=document.createElement('p');p.className='dt-acc-alt';p.innerHTML='Už máte účet? <a href="/login/">Přihlaste se</a>';f.appendChild(p);}}
    if(isL){var fm=c.querySelector('form.login-form');var alt=fm&&fm.querySelector('.dt-alt-reg');if(alt&&!fm.querySelector('.dt-acc-new')){var box=document.createElement('div');box.className='dt-acc-new';box.innerHTML='<h2>Nemáte u nás účet? Zaregistrujte se</h2><ul class="dt-acc-ben"><li>Příští nákup zvládnete na pár kliknutí</li><li>Všechny objednávky a faktury na jednom místě</li><li>Snadno zjistíte, jakou barvu jste minule kupovali</li></ul><a class="dt-btn dt-btn-o" href="/registrace/">Zaregistrovat se</a>';alt.style.display='none';var gr=document.createElement('div');gr.className='dt-acc-grid';fm.parentNode.insertBefore(gr,fm);var lc=document.createElement('div');lc.className='dt-acc-col';gr.appendChild(lc);lc.appendChild(fm);gr.appendChild(box);}}
    if(isR){var rf=document.getElementById('register-form');var row=rf&&rf.querySelector('.dt-pw-row');if(row&&!rf.querySelector('.dt-pw-hint')){var h=document.createElement('p');h.className='dt-pw-hint';h.textContent='Heslo musí mít alespoň 4 znaky.';row.parentNode.insertBefore(h,row.nextSibling);}}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,1600);
})();

/* v133 reference: jen šipky po stranách fotek (vlevo/vpravo), bez šipek v nadpisu a bez ukazatele */
(function(){
  function run(){var w=document.querySelector('.dt-prefs-wrap');if(!w||w.dataset.lr)return;var row=w.querySelector('.dt-prefs-row'),ar=w.querySelector('.dt-prefs-arr');if(!row||!ar)return;w.dataset.lr='1';
    var l=document.createElement('button');l.type='button';l.className='dt-prefs-arr dt-prefs-arr-l';l.setAttribute('aria-label','Předchozí realizace');l.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';w.appendChild(l);
    function step(){var c=row.querySelector('.dt-pref');return c?(c.getBoundingClientRect().width+parseFloat(getComputedStyle(row).columnGap||16)):row.clientWidth*.8;}
    l.addEventListener('click',function(){row.scrollBy({left:-step()*(innerWidth<768?1:2),behavior:'smooth'});});
    function upd(){var x=row.scrollLeft;w.classList.toggle('dt-start',x<=4);l.style.top=ar.style.top;}
    row.addEventListener('scroll',upd,{passive:true});addEventListener('resize',function(){setTimeout(upd,50);});setTimeout(upd,700);upd();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,1500);});else setTimeout(run,1500);window.addEventListener('load',function(){setTimeout(run,800);setTimeout(run,3000);});
  document.addEventListener('dt:prefs',function(){setTimeout(run,50);});
})();

/* v134 mobilní menu: pod telefonem i e-mail (proklik), fotka/ikona na středu obou; FAQ první otázka otevřená */
(function(){
  function menu(){var a=document.querySelector('#navigation a.dt-mcall');if(!a||a.dataset.dtM)return;a.dataset.dtM='1';
    var w=document.createElement('div');w.className='dt-mcall dt-mcall2';var pic=a.querySelector('.dt-mcall-pic');var b=a.querySelector('b'),sm=a.querySelector('small');
    w.innerHTML='<span class="dt-mcall-pic">'+(pic?pic.innerHTML:'')+'</span><span class="dt-mcall-t"><a href="'+a.getAttribute('href')+'"><b>'+(b?b.textContent:'')+'</b></a><small>'+(sm?sm.textContent:'')+'</small><a class="dt-mcall-m" href="mailto:eshop@detecha.cz"><b>eshop@detecha.cz</b></a><small>odpovídáme v pracovní dny</small></span>';
    a.parentNode.replaceChild(w,a);}
  function faq1(){document.querySelectorAll('.dt-pfaq .dt-faq-r').forEach(function(r){if(r.dataset.dtF1)return;var d=r.querySelector('details');if(!d)return;r.dataset.dtF1='1';d.open=true;});}
  function run(){try{menu();faq1();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,1500);setTimeout(run,3500);setTimeout(run,6000);
})();

/* v135c výška štítku Nanášení pro zarovnání popisku na mobilu */
(function(){function run(){var li=document.querySelector('.dt-usetop ul.dt-ut-ap li');if(!li)return;var h=Math.round(li.getBoundingClientRect().height);if(h)document.documentElement.style.setProperty('--dt-chip-h',h+'px');}
  window.addEventListener('load',function(){run();setTimeout(run,1500);});window.addEventListener('resize',run);})();

/* v136 Poradna: Časté dotazy napříč sortimentem pod výpisem návodů (odpovědi Detechy, odkaz na produkt) */
(function(){
  if(!/^\/poradna\/?$/.test(location.pathname))return;
  var Q=[
   ['Můžu natřít dřevo přes starý nátěr nebo lazuru?','Ano, pokud se původní nátěr neloupe – potíže dělají hlavně laky a silnovrstvé lazury, které tvoří odlupující se film. Přes tenkovrstvou lazuru stačí odstranit prach, nečistoty, mech a lišejníky a povrch lehce přebrousit. Počítejte se 2 vrstvami.','/detecha-karbolineum-extra/','Karbolineum extra'],
   ['Kolik vrstev dát na nové dřevo?','Na nové, neošetřené dřevo dejte 2 vrstvy. Vlhkost dřeva by neměla přesáhnout 15 % – čerstvé trámy proto nechte nejdřív co nejdéle vyschnout.','/detecha-karbolineum-extra/','Karbolineum extra'],
   ['Za jakého počasí natírat dřevo?','Pevný teplotní limit není – barva musí mít dobrý rozliv a dřevo nemá být rozpálené ani vlhké. Nenatírejte před deštěm ani ve velkém chladu. Září a začátek podzimu bývají ideální.','/detecha-karbolineum-extra/','Karbolineum extra'],
   ['Čím natřít podlahu v garáži nebo dílně?','Doporučujeme Epoxyban. Je odolnější vůči posypovým solím, otěru i běžným rozpouštědlům, jako je benzín, nafta nebo brzdová kapalina.','/detecha-epoxyban/','Epoxyban'],
   ['Kolik barvy budu potřebovat na podlahu?','Orientačně: na garáž o ploše necelých 22 m² cca 7–10 kg Izobanu (penetrace a 2 vrstvy), na podlahu o ploše 31 m² zhruba 12 kg Epoxybanu. Hodně záleží na savosti podkladu. Přesněji spočítáte v kalkulačce u každé barvy.','/natery-na-beton-a-podlahy/','Nátěry na beton a podlahy'],
   ['Jak dlouho po dešti můžu natírat beton?','Maximální vlhkost podkladu je cca 15 %. Bez vlhkoměru počkejte na slunečné počasí a natírejte alespoň 3 dny po dešti. Po natření by mělo minimálně 24 hodin nepršet.','/detecha-izoban/','Izoban'],
   ['Jak natřít pozinkovanou plechovou střechu?','Plech bez rzi můžete natírat přímo – nejdřív ho očistěte a odmastěte vodou se saponátem a opláchněte čistou vodou. Doporučujeme 2 neředěné vrstvy, ideální teplota je cca 20 °C.','/detecha-superfest/','Superfest'],
   ['Jak dlouho vydrží nátěr plechové střechy?','Náš specialista viděl střechy natřené Superkovem i po 14 letech zcela bez poškození. Životnost ale vždy závisí na přípravě podkladu a provedení nátěru.','/detecha-superkov/','Superkov'],
   ['Můžu natírat přes zbytky asfaltového nátěru?','Ne. Rozpouštědla v Superkovu, Aluně i Superfestu asfalt narušují. Asfalt buď úplně odstraňte, nebo pokračujte nátěrem na bázi asfaltu.','/barvy-na-strechy/','Barvy na střechy'],
   ['Proč se plíseň kolem oken pořád vrací?','Nejčastěji za tím je vlhkost – v zimě se teplý vzduch setkává s chladným povrchem a voda kondenzuje. Větrejte krátce a intenzivně několikrát denně, udržujte vlhkost zhruba 40–60 % a napadená místa ošetřete.','/detecha-detastop/','Detastop']];
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function run(){if(document.querySelector('.dt-porfaq'))return;var nw=document.getElementById('newsWrapper');var host=nw?(nw.closest('.content-inner')||nw.parentNode):document.querySelector('#content .content-inner');if(!host)return;
    var s=document.createElement('section');s.className='dt-faq dt-faq2 dt-porfaq';s.id='caste-dotazy';
    s.innerHTML='<div class="dt-faq-l"><h2>Časté dotazy</h2><p class="dt-faq-more">Odpovídají specialisté Detechy. Nenašli jste odpověď? <a href="/kontakty/#napiste-nam">Napište nám</a>.</p></div><div class="dt-faq-r">'+Q.map(function(q,i){return '<details'+(i===0?' open':'')+'><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+' <a class="dt-porfaq-a" href="'+q[2]+'">'+esc(q[3])+' →</a></p></details>';}).join('')+'</div>';
    host.appendChild(s);
    try{var ld={"@context":"https://schema.org","@type":"FAQPage","mainEntity":Q.map(function(q){return {"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}};})};var sc=document.createElement('script');sc.type='application/ld+json';sc.textContent=JSON.stringify(ld);document.head.appendChild(sc);}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);
})();

/* v139 typografie: začátek věty nevisí na konci řádku a poslední slovo odstavce nezůstane samo (nezlomitelné mezery) */
(function(){
  var SEL='#content p,#content li,#content td,#content figcaption,#content summary,#content small,#content h2,#content h3,#content strong,.dt-hp p,.dt-hp h2,.dt-hp h3,.dt-tipc,.dt-tip p,.dt-cinfo,.dt-pref-t,.dt-pref-p,.dt-cat-s,.dt-post p,.dt-post h3,.dt-acc-new li,.dt-kp p,#footer p,.dt-clpsec p,.dt-cmp-note,.p-short-description p';
  var SENT=/([.!?]) ([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][a-záčďéěíňóřšťúůýž]{0,10}[,;:]?|[A-Z]{1,3}\d[\dA-Z+]*) /g;
  function fixEl(el){if(el.dataset.dtTy||el.closest('#navigation,.dt-mega,#footer .dt-legal,script,style,textarea'))return;el.dataset.dtTy='1';var num=/^H\d$/.test(el.tagName)&&/^\s*\d+\./.test(el.textContent);
    var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),n,arr=[];while((n=w.nextNode()))arr.push(n);
    arr.forEach(function(t){var v=t.nodeValue,o=(num?v:v.replace(SENT,'$1 $2 ')).replace(/(\d)–(\d)/g,'$1–\u2060$2');if(o!==v)t.nodeValue=o;});
    var full=el.textContent.replace(/\s+/g,' ').trim();if(full.length<20)return;
    for(var i=arr.length-1;i>=0;i--){var t=arr[i],v=t.nodeValue;if(!v.trim())continue;var m=v.match(/^([\s\S]*\S) (\S{1,12})\s*$/);if(m){t.nodeValue=m[1]+' '+m[2]+v.slice(m[0].length);}else if(/^ \S{1,12}\s*$/.test(v)){t.nodeValue=' '+v.slice(1);}break;}}
  function run(){document.querySelectorAll(SEL).forEach(function(e){if(e.children.length&&[].some.call(e.children,function(k){return /^(P|DIV|UL|OL|LI|TABLE|SECTION|DETAILS)$/.test(k.tagName);}))return;try{fixEl(e);}catch(x){}});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run);setTimeout(run,2000);setTimeout(run,5000);
  if(window.MutationObserver){var tm;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(run,300);}).observe(document.body,{childList:true,subtree:true});}
})();

/* v143 po přidání do košíku: okno s potvrzením, dopravou zdarma a tím, co k produktu technicky patří (jen z vlastní nabídky) */
(function(){
  var FREE=2500;
  var REC={
    'superkov':[['fest-primer','Na rezavý nebo nedočištěný kov dejte nejdřív základ Fest primer.']],
    'superkov-satin':[['fest-primer','Na rezavý nebo nedočištěný kov dejte nejdřív základ Fest primer.']],
    'fest-primer':[['superkov-satin','Vrchní barvu naneste 2–24 hodin po základu.'],['superkov','Vrchní barvu naneste 2–24 hodin po základu.']],
    'tlumex-plast':[['fest-primer','Na zkorodovaný povrch dejte jako základ Fest primer.']],
    'tlumex-plast-plus':[['fest-primer','Na zkorodovaný povrch dejte jako základ Fest primer.']],
    'karbolineum-extra':[['detastop-koncentrat','Mech a lišejníky před natíráním odstraňte Detastopem koncentrátem.']],
    'epoxyban':[['protiskluzova-prisada','Přidejte do poslední vrstvy a podlaha bude méně klouzat.']],
    'izoban':[['protiskluzova-prisada','Přidejte do poslední vrstvy a podlaha bude méně klouzat.']],
    'protiskluzova-prisada':[['epoxyban','Přísada se přidává do poslední vrstvy Epoxybanu nebo Izobanu.']],
    'detakryl-protiplisnovy':[['detastop','Plíseň nejdřív odstraňte Detastopem, pak vymalujte.']],
    'detastop':[['detakryl-protiplisnovy','Po ošetření vymalujte barvou s preventivní ochranou proti plísním.']],
    'detastop-koncentrat':[['detakryl-protiplisnovy','Po ošetření vymalujte barvou s preventivní ochranou proti plísním.']]};
  var pend=null;
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function kc(n){return Math.round(n).toLocaleString('cs-CZ').replace(/\s/g,' ')+' Kč';}
  function slugOf(h){var m=(h||'').match(/\/detecha-([a-z0-9-]+)\/?(\?|#|$)/);return m?m[1]:null;}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.add-to-cart-button,[data-testid=buttonAddToCart],button.btn-cart,.p-tools button[type=submit],.dt-sbar .dt-sb-b');if(!b)return;
    var card=b.closest('.product,.p');var info={};
    if(card&&!b.closest('#product-detail-form')&&!b.closest('.dt-sbar')){var a=card.querySelector('a.name,a[href*="/detecha-"]');info.slug=slugOf(a&&a.getAttribute('href'));info.name=(card.querySelector('.dt-cname,[data-testid=productCardName]')||a||{}).textContent;var im=card.querySelector('img');info.img=im&&(im.currentSrc||im.src);}
    else{info.slug=slugOf(location.pathname);var h=document.querySelector('.p-detail-inner-header h1');info.name=h?(h.firstChild&&h.firstChild.nodeType===3?h.firstChild.textContent:h.textContent):'';var on=document.querySelector('#product-detail-form .dt-pack.is-on');var sh=document.querySelector('#product-detail-form .dt-shade.is-on, #product-detail-form .dt-shade[aria-pressed=true], #product-detail-form .dt-shade[aria-checked=true]');
      var pk=on?(on.textContent.match(/\d+(?:[.,]\d+)?\s*(?:kg|g|l|ml)/i)||[''])[0]:'';var shn=sh?(sh.getAttribute('aria-label')||sh.getAttribute('data-name')||sh.getAttribute('title')||sh.textContent||'').replace(/\s+/g,' ').replace(/\u00ad/g,'').trim():'';if(shn.length>30)shn='';info.variant=[shn,pk].filter(Boolean).join(' · ');var mi=document.querySelector('.p-image img');info.img=mi&&(mi.currentSrc||mi.src);}
    info.name=String(info.name||'').replace(/\s+/g,' ').trim().replace(/^Detecha\s+/,'');pend={info:info,t:Date.now()};},true);
  function total(){var e=document.querySelector('#header a.cart-count .cart-price, [data-testid=headerCartPrice]');var m=e&&e.textContent.replace(/\s| /g,'').match(/(\d+)Kč/);return m?+m[1]:0;}
  function close(d){d.classList.remove('is-on');document.documentElement.classList.remove('dt-noscroll');setTimeout(function(){d.remove();},200);}
  function hideToast(){[].forEach.call(document.querySelectorAll('body *'),function(e){if(e.children.length>2)return;if(/Produkt byl přidán do nákupního košíku/.test(e.textContent||'')&&e.getBoundingClientRect().height){var w=e,hit=null;for(var i=0;i<6&&w&&w!==document.body;i++){var ps=getComputedStyle(w).position;if(ps==='fixed'||ps==='sticky'){hit=w;break;}w=w.parentElement;}(hit||e).style.display='none';}});}
  function show(info){var old=document.querySelector('.dt-atc');if(old)old.remove();hideToast();setTimeout(hideToast,300);var t=total();var left=Math.max(0,FREE-t),pc=Math.min(100,Math.round(t/FREE*100));
    var TR='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>';
    var OK='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var d=document.createElement('div');d.className='dt-atc';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','dt-atc-h');
    d.innerHTML='<div class="dt-atc-in"><button type="button" class="dt-atc-x" aria-label="Zavřít">×</button>'+
      '<div class="dt-atc-head"><span class="dt-atc-ok">'+OK+'</span><h2 id="dt-atc-h">Přidáno do košíku</h2></div>'+
      '<div class="dt-atc-prod">'+(info.img?'<span class="dt-atc-pi"><img src="'+esc(info.img)+'" alt=""></span>':'')+'<span class="dt-atc-pt"><b>'+esc(info.name)+'</b>'+(info.variant?'<small>'+esc(info.variant)+'</small>':'')+'</span></div>'+
      '<div class="dt-atc-ship'+(left?'':' is-free')+'"><div class="dt-atc-st"><span class="dt-atc-truck">'+TR+'</span><span>'+(left?'Do dopravy zdarma vám chybí <b>'+kc(left)+'</b>':'Máte <b>dopravu zdarma</b>')+'</span></div><div class="dt-atc-bar"><span style="width:'+pc+'%"></span></div></div>'+
      '<div class="dt-atc-btns"><a class="dt-btn dt-atc-go" href="/kosik/">Přejít do košíku</a><button type="button" class="dt-atc-cont">Pokračovat v nákupu</button></div>'+
      '<div class="dt-atc-rec" hidden></div></div>';
    document.body.appendChild(d);requestAnimationFrame(function(){d.classList.add('is-on');});document.documentElement.classList.add('dt-noscroll');
    d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.dt-atc-x,.dt-atc-cont'))close(d);});
    var kd=function(e){if(e.key==='Escape'){close(d);document.removeEventListener('keydown',kd);}};document.addEventListener('keydown',kd);
    var bar=d.querySelector('.dt-atc-bar span');bar.style.width='0';setTimeout(function(){bar.style.width=pc+'%';},120);
    d.querySelector('.dt-atc-go').focus({preventScroll:true});
    var r=REC[info.slug];if(r&&window.DT&&DT.megaLoad){DT.megaLoad().then(function(data){var all={};data.forEach(function(c){c.p.forEach(function(x){all[x[0]]=x;});});
      var cards=r.map(function(it){var x=all['/detecha-'+it[0]+'/'];if(!x)return '';var u=x[2]?x[2].replace(/\/(category|related|thumb|big)\//,'/detail/'):'';return '<a class="dt-atc-card" href="'+x[0]+'">'+(u?'<span class="dt-atc-ci"><img src="'+esc(u)+'" alt=""></span>':'')+'<span class="dt-atc-ct"><b>'+esc(x[1])+'</b><small>'+esc(it[1])+'</small></span><span class="dt-atc-cg">Zobrazit</span></a>';}).filter(Boolean);
      if(cards.length){var box=d.querySelector('.dt-atc-rec');box.innerHTML='<p class="dt-atc-rh">Hodí se k tomu</p>'+cards.slice(0,2).join('');box.hidden=false;}}).catch(function(){});}}
  document.addEventListener('dt:added',function(){if(!pend||Date.now()-pend.t>60000)return;var i=pend.info;pend=null;setTimeout(function(){show(i);},150);});
})();

/* v144 registrace: na desktopu dva sloupce (údaje | ověření + souhlas + tlačítko), tlačítko bez scrollování; „Heslo znovu“ */
(function(){
  function run(){var f=document.getElementById('register-form');if(!f||f.querySelector('.dt-reg-grid'))return;
    var lab=f.querySelector('label[for=passwordAgain] .required-asterisk, label[for=passwordAgain]');if(lab&&/kontrola/i.test(lab.textContent))lab.textContent=lab.textContent.replace(/Heslo \(kontrola\)/,'Heslo znovu');
    var pers=f.querySelector('#email');pers=pers&&pers.closest('div.co-box');var cap=f.querySelector('.dt-cap, .captcha-image');cap=cap&&cap.closest('fieldset');var nl=f.querySelector('fieldset.stay-in-touch');var btn=f.querySelector('.submit-wrapper');var cons=btn&&btn.closest('fieldset');var alt=f.querySelector('.dt-acc-alt');
    if(!pers||!cons)return;var g=document.createElement('div');g.className='dt-reg-grid';
    pers.parentNode.insertBefore(g,pers);[pers,cap,nl,cons,alt].forEach(function(x){if(x)g.appendChild(x);});
    var cs=cons.querySelector('.consents');if(cs&&btn&&btn.parentNode===cs.parentNode)cs.parentNode.insertBefore(btn,cs);
    var h=pers.querySelector('h2');if(h&&/Osobní údaje/.test(h.textContent))h.classList.add('dt-reg-hide');}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,50);});else setTimeout(run,50);window.addEventListener('load',run);setTimeout(run,1500);
})();

/* v147 akční ceny u variant: Shoptet u varianty ukáže jen novou cenu. Když má varianta vyplněnou Standardní cenu vyšší než prodejní,
   doplníme přeškrtnutou cenu a štítek −X % k ceně, k tlačítkům balení, do spodní lišty a k mobilní ceně. */
(function(){
  function num(s){var m=String(s||'').replace(/\s| /g,'').match(/\d+(?:[.,]\d+)?/);return m?parseFloat(m[0].replace(',','.')):0;}
  function fmt(n){return Math.round(n).toLocaleString('cs-CZ').replace(/\s/g,' ')+' Kč';}
  function data(){var d=window.shoptet&&shoptet.variantsSplit&&shoptet.variantsSplit.necessaryVariantData;if(!d)return null;var o={},any=0;
    Object.keys(d).forEach(function(k){var v=d[k];var p=+v.priceUnformatted||num(v.price),s=num(v.standardPrice);if(p&&s>p){o[k]={p:p,s:s,off:Math.round((1-p/s)*100)};any=1;}});return any?o:null;}
  function run(){var D=data();if(!D)return;var f=document.getElementById('product-detail-form')||document;
    Object.keys(D).forEach(function(k){var x=D[k];f.querySelectorAll('.price-final-holder.parameter-dependent').forEach(function(h){if(!h.classList.contains(k)||h.querySelector('.dt-was'))return;
      h.insertAdjacentHTML('beforeend','<span class="dt-was">'+fmt(x.s)+'</span><span class="dt-off">−'+x.off+' %</span>');});});
    var offs=Object.keys(D).map(function(k){return D[k].off;}),max=Math.max.apply(null,offs),lab='Akce '+(Math.min.apply(null,offs)<max?'až ':'')+'−'+max+'\u00a0%';
    f.querySelectorAll('.price-final-holder.default-variant').forEach(function(h){if(h.querySelector('.dt-off'))return;h.insertAdjacentHTML('beforeend','<span class="dt-off">'+lab+'</span>');});
    f.querySelectorAll('.dt-pack').forEach(function(b){if(!b.dataset.v||b.classList.contains('dt-pack-sale'))return;var re=new RegExp('(^|-)'+b.dataset.v.replace(/[^\w-]/g,'')+'$');var ks=Object.keys(D).filter(function(k){return re.test(k);});if(!ks.length)return;
      b.classList.add('dt-pack-sale');var sp=b.querySelector('.dt-pack-p');if(sp&&!b.querySelector('.dt-pack-was')){var mx=Math.max.apply(null,ks.map(function(k){return D[k].off;}));sp.insertAdjacentHTML('afterend','<span class="dt-pack-was">−'+mx+' %</span>');}});
    var mp=document.querySelector('.dt-mprice');if(mp&&!mp.querySelector('.dt-off'))mp.insertAdjacentHTML('beforeend','<span class="dt-off">'+lab+'</span>');
    var sb=document.querySelector('.dt-sbar');if(sb)sb.classList.add('dt-sb-sale');
    document.documentElement.classList.add('dt-has-sale');}
  var t;function later(){clearTimeout(t);t=setTimeout(run,80);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,300);});else setTimeout(run,300);
  window.addEventListener('load',function(){run();setTimeout(run,1200);});document.addEventListener('ShoptetVariantChanged',later);
  if(window.MutationObserver)document.addEventListener('DOMContentLoaded',function(){var f=document.getElementById('product-detail-form');if(f)new MutationObserver(later).observe(f,{childList:true,subtree:true});});
})();

/* v151 karty produktů se slevou: štítek „−X %“ na fotku, Shoptetí text „(až –X %)“ pod cenou pryč */
(function(){
  function run(){document.querySelectorAll('.product .price-save').forEach(function(s){var p=s.closest('.product');if(!p||p.querySelector('.dt-cflag'))return;
    var t=s.textContent.replace(/[()]/g,'').replace(/\s+/g,' ').trim().replace(/–|-/,'−');if(!/\d/.test(t))return;
    var im=p.querySelector('a.image, .image');if(!im)return;var f=document.createElement('span');f.className='dt-cflag';f.textContent=t;im.appendChild(f);p.classList.add('dt-sale');var ps=p.querySelector('.prices>.price-standard'),pf=p.querySelector('.price-final');if(ps&&pf&&!pf.querySelector('.dt-cwas')){var w=document.createElement('span');w.className='dt-cwas';w.textContent=ps.textContent.replace(/\s+/g,' ').trim();pf.appendChild(w);}});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',run);document.addEventListener('ShoptetDOMPageContentLoaded',run);
  if(window.MutationObserver)new MutationObserver(function(){clearTimeout(run.t);run.t=setTimeout(run,120);}).observe(document.documentElement,{childList:true,subtree:true});
})();

/* v150 záložky produktu na mobilu: všechny čtyři vidět (bez šedého tlačítka ☰); tečka u kontaktu v patičce svítí zeleně jen v pracovní době */
(function(){
  function tabs(){var row=document.querySelector('.shp-tabs-row.responsive-nav');if(!row)return;var ul=row.querySelector('#p-detail-tabs'),h=row.querySelector('.hidden-links');if(!ul||!h)return;while(h.firstElementChild)ul.appendChild(h.firstElementChild);}
  function dot(){var d=document.querySelector('.dt-f-dot');if(!d)return;try{var n=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Prague'})),w=n.getDay(),m=n.getHours()*60+n.getMinutes();d.classList.toggle('is-open',w>=1&&w<=5&&m>=480&&m<960);}catch(e){}}
  function run(){tabs();dot();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',run);setTimeout(run,1500);setTimeout(run,4000);window.addEventListener('resize',function(){setTimeout(tabs,300);});
  if(window.MutationObserver)document.addEventListener('DOMContentLoaded',function(){var r=document.querySelector('.shp-tabs-row');if(r)new MutationObserver(tabs).observe(r,{childList:true,subtree:true});});
})();
