/* v27 hlavička: kontakt na zákaznickou péči (foto, telefon, hodiny) + plovoucí hlavička – při scrollu dolů zůstává řádek s logem, při scrollu nahoru se ukáže i menu */
(function(){
  var PHONE='+420 601 203 005',TEL='+420601203005',HOURS='Po–Pá 7:00–16:00',PHOTO='';
  var SVG_HEAD='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/></svg>';
  var SVG_TEL='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>';
  function isOpen(){try{var d=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Prague'}));var w=d.getDay(),m=d.getHours()*60+d.getMinutes();return w>=1&&w<=5&&m>=420&&m<960;}catch(e){return false;}}
  function contact(){
    var nb=document.querySelector('#header .navigation-buttons');if(!nb||nb.querySelector('.dt-hcall'))return;
    var a=document.createElement('a');a.className='dt-hcall'+(isOpen()?' is-open':'');a.href='tel:'+TEL;
    a.setAttribute('aria-label','Zavolat na '+PHONE+' ('+HOURS+')');
    a.innerHTML='<span class="dt-hcall-pic" aria-hidden="true">'+(PHOTO?'<img src="'+PHOTO+'" alt="" width="44" height="44">':SVG_HEAD)+'</span><span class="dt-hcall-ico" aria-hidden="true">'+SVG_TEL+'</span><span class="dt-hcall-txt"><b>'+PHONE+'</b><small>'+HOURS+'</small></span>';
    nb.insertBefore(a,nb.firstChild);
  }
  function floating(){
    var A=document.querySelector('#header .header-top');if(!A||A.getAttribute('data-dtf'))return;A.setAttribute('data-dtf','1');
    var sa=document.createElement('div');sa.className='dt-hsp';A.parentNode.insertBefore(sa,A);
    var B=null,sb=null,lastY=window.scrollY,dir=0,tick=false,de=document.documentElement;
    function pickB(){
      if(B){B.classList.remove('dt-hfix','dt-hshow');if(sb)sb.style.height='0';}
      var b=window.innerWidth>=1100?document.querySelector('#header .header-bottom'):document.querySelector('.dt-mbar .dt-chips');
      B=b&&b.offsetHeight?b:null;sb=null;
      if(B){sb=B.previousElementSibling&&B.previousElementSibling.classList.contains('dt-hsp')?B.previousElementSibling:null;if(!sb){sb=document.createElement('div');sb.className='dt-hsp';B.parentNode.insertBefore(sb,B);}}
    }
    function top(el){return el.getBoundingClientRect().top+window.scrollY;}
    function upd(){
      tick=false;var y=window.scrollY;
      if(y>lastY+4)dir=1;else if(y<lastY-4)dir=-1;
      if(Math.abs(y-lastY)>4)lastY=y;
      if(document.body.classList.contains('dt-fopen'))return;
      var H=document.getElementById('header'),nf=H&&getComputedStyle(H).position==='fixed',hA,fa;
      if(nf){A.classList.remove('dt-hfix');sa.style.height='0';hA=H.offsetHeight;fa=true;}
      else{hA=A.offsetHeight;fa=y>top(sa)+0.5;A.classList.toggle('dt-hfix',fa);sa.style.height=fa?hA+'px':'0';}
      de.style.setProperty('--dt-hoff',(fa?hA:0)+'px');
      if(B){
        var hB=B.offsetHeight||sb.offsetHeight,fb=fa&&(top(sb)-y<hA);
        if(fb&&!B.classList.contains('dt-hfix')){B.classList.add('dt-hfix');sb.style.height=hB+'px';B.style.top=hA+'px';de.style.setProperty('--dt-mtop',(hA+hB)+'px');}
        else if(!fb&&B.classList.contains('dt-hfix')){B.classList.remove('dt-hfix','dt-hshow');sb.style.height='0';B.style.top='';}
        if(fb){B.classList.toggle('dt-hshow',dir<0);if(B.style.top!==hA+'px')B.style.top=hA+'px';}
      }
    }
    pickB();upd();
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});
    var rw=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth===rw)return;rw=window.innerWidth;A.classList.remove('dt-hfix');sa.style.height='0';pickB();upd();});
  }
  function run(){contact();if(!document.body.classList.contains('ordering-process'))setTimeout(floating,50);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
