// Společný základ kontrol: projde stránky na desktopu (1440) i mobilu (390), vypíše nálezy a skončí chybou, když nějaké jsou.
// Přepínače: --web=<adresa> --cesty=/,/kosik/ --kod=<složka s místním detecha.css a detecha.js>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const arg=n=>(process.argv.find(a=>a.startsWith('--'+n+'='))||'').slice(n.length+3);
const WEB=(arg('web')||fs.readFileSync(path.join(__dirname,'../DOMAIN.txt'),'utf8')).trim().replace(/\/$/,''),KOD=arg('kod');
const CESTY=(arg('cesty')||'/,/vsechny-produkty/,/barvy-na-drevo/,/barvy-na-kov/,/barvy-na-strechy/,/natery-na-beton-a-podlahy/,/proti-plisnim/,/detecha-karbolineum-extra/,/detecha-epoxyban/,/detecha-superkov/,/detecha-izoban/,/detecha-aluna/,/kontakty/,/poradna/,/login/,/registrace/,/obchodni-podminky/,/kosik/').split(',');
const SIRKY={desktop:{viewport:{width:1440,height:900}},mobil:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}};
// kontrola(stránka, jeMobil) vrátí pole nálezů jako texty
module.exports=async kontrola=>{
  const b=await chromium.launch();let nalezu=0;
  await Promise.all(Object.entries(SIRKY).map(async([nazev,sirka])=>{
    const c=await b.newContext(sirka),fronta=CESTY.slice();
    await c.addCookies([{name:'dt_pass',value:'1',domain:new URL(WEB).hostname,path:'/'}]);
    await c.route(/twitter|facebook|google|ytimg|youtube|gopay|zasilkovna|unsplash/,r=>r.abort());
    if(KOD)await c.route(/shoptet@[0-9a-f]{40}\/detecha\.(css|js)/,r=>r.fulfill({path:path.join(KOD,path.basename(new URL(r.request().url()).pathname))}));
    await Promise.all([1,2,3].map(async()=>{const p=await c.newPage();let u;
      while((u=fronta.shift())){let n;
        try{await p.goto(WEB+u,{waitUntil:'load',timeout:45000});await p.waitForTimeout(4000);n=await kontrola(p,nazev==='mobil');}catch(e){n=['stránka se nezkontrolovala: '+e.message.split('\n')[0]];}
        nalezu+=n.length;n.forEach(x=>console.log(`${nazev}\t${u}\t${x}`));}}));}));
  await b.close();console.log('Nálezů: '+nalezu);process.exitCode=nalezu?1:0;};
