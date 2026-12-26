/* Koded Ideas - shared behaviour. No dependencies. */
(function(){
'use strict';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var WA='2349031162545';

/* mobile menu */
var nv=$('#nv'),mb=$('#mb');
if(nv&&mb){
  mb.addEventListener('click',function(){var o=nv.classList.toggle('o');mb.setAttribute('aria-expanded',o?'true':'false')});
  $$('a',nv).forEach(function(a){a.addEventListener('click',function(){nv.classList.remove('o');mb.setAttribute('aria-expanded','false')})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){nv.classList.remove('o');mb.setAttribute('aria-expanded','false')}});
}

/* header shrink + back to top */
var hd=$('.hd'),up=$('#up');
function onScroll(){var y=window.pageYOffset;if(hd)hd.classList.toggle('sm',y>40);if(up)up.classList.toggle('on',y>520)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(up)up.addEventListener('click',function(){window.scrollTo({top:0,behavior:RM?'auto':'smooth'})});

/* IntersectionObserver helper */
function watch(els,cb,opt){
  if(!('IntersectionObserver' in window)){els.forEach(function(e){cb(e,true)});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){cb(e.target,true);io.unobserve(e.target)}})},opt||{threshold:.35});
  els.forEach(function(e){io.observe(e)});
}

/* skill bars */
watch($$('.tk i'),function(i){
  i.style.width=i.getAttribute('data-w')+'%';
  var n=i.closest('.bt');n=n&&$('div span:last-child',n);
  if(n&&!RM)count(n,+i.getAttribute('data-w'),'','%');
});

/* counters */
function count(el,to,pre,suf){
  if(RM){el.textContent=(pre||'')+to+(suf||'');return}
  var t0=null,d=1500;
  function step(t){if(t0===null)t0=t;var p=Math.min((t-t0)/d,1);el.textContent=(pre||'')+Math.round(to*(1-Math.pow(1-p,3)))+(suf||'');if(p<1)requestAnimationFrame(step)}
  requestAnimationFrame(step);
}
watch($$('.cn'),function(el){count(el,+el.getAttribute('data-to'),el.getAttribute('data-pre'),el.getAttribute('data-suf'))});

/* project filter */
var tabs=$$('.tb button'),items=$$('.pi[data-c]');
tabs.forEach(function(b){b.addEventListener('click',function(){
  tabs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');
  var f=b.getAttribute('data-f');
  items.forEach(function(p){
    var show=f==='all'||p.getAttribute('data-c')===f||p.getAttribute('data-c')==='all';
    if(show){p.classList.remove('h','out','pop');void p.offsetWidth;if(!RM)p.classList.add('pop')}
    else if(RM){p.classList.add('h')}else{p.classList.add('out');setTimeout(function(){p.classList.add('h')},300)}
  });
})});

/* home service cards: hover highlights */
var sc=$$('.sc'),def=$('.sc.act');
if(sc.length&&def){
  sc.forEach(function(c){function on(){sc.forEach(function(x){x.classList.remove('act')});c.classList.add('act')}c.addEventListener('mouseenter',on);c.addEventListener('focus',on)});
  var s4=$('.s4');if(s4)s4.addEventListener('mouseleave',function(){sc.forEach(function(x){x.classList.remove('act')});def.classList.add('act')});
}

/* hero parallax (desktop only) */
var hero=$('.hero'),hv=$('.hv');
if(hero&&hv&&!RM&&window.matchMedia('(hover:hover)').matches){
  hero.addEventListener('mousemove',function(e){var x=e.clientX/window.innerWidth-.5,y=e.clientY/window.innerHeight-.5;hv.style.translate=(x*-22)+'px '+(y*-16)+'px'});
}

/* videos: play only while visible */
var vids=$$('video[data-v]');
if(vids.length&&'IntersectionObserver' in window&&!RM){
  var vio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.25});
  vids.forEach(function(v){vio.observe(v)});
}

/* lightbox */
var lb=$('#lb');
if(lb){
  $$('.zm img').forEach(function(i){i.addEventListener('click',function(){$('img',lb).src=i.currentSrc||i.src;$('img',lb).alt=i.alt;lb.classList.add('on')})});
  lb.addEventListener('click',function(){lb.classList.remove('on')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
}

/* auto-sliding carousel */
var ct=$('#crt'),ck=$('#crk');
if(ct&&ck){
  $$('.cri',ck).forEach(function(c){var n=c.cloneNode(true);n.setAttribute('aria-hidden','true');n.tabIndex=-1;ck.appendChild(n)});
  var pos=0,last=0,hold=false,prev=performance.now(),rs,half=function(){return ck.scrollWidth/2},gap=18;
  function tick(n){var dt=Math.min((n-prev)/1000,.1);prev=n;
    if(!hold&&!RM&&!document.hidden){if(Math.abs(ct.scrollLeft-last)>1.5)pos=ct.scrollLeft;pos+=45*dt;if(pos>=half())pos-=half();ct.scrollLeft=pos;last=ct.scrollLeft}
    requestAnimationFrame(tick)}
  requestAnimationFrame(tick);
  var pause=function(){hold=true;clearTimeout(rs)},resume=function(d){clearTimeout(rs);rs=setTimeout(function(){pos=ct.scrollLeft;last=pos;hold=false},d)};
  ct.addEventListener('mouseenter',pause);ct.addEventListener('mouseleave',function(){resume(300)});
  ct.addEventListener('touchstart',pause,{passive:true});ct.addEventListener('touchend',function(){resume(2500)});
  ct.addEventListener('focusin',pause);ct.addEventListener('focusout',function(){resume(300)});
  ct.addEventListener('scroll',function(){if(ct.scrollLeft>=half())ct.scrollLeft-=half()},{passive:true});
  var go=function(d){pause();var w=ck.firstElementChild.offsetWidth+gap;if(d<0&&ct.scrollLeft<w)ct.scrollLeft+=half();ct.scrollBy({left:d*w,behavior:RM?'auto':'smooth'});resume(2500)};
  var cp=$('#cp'),cn=$('#cn');if(cp)cp.addEventListener('click',function(){go(-1)});if(cn)cn.addEventListener('click',function(){go(1)});
}

/* contact form -> WhatsApp (no server needed) */
var fm=$('#cf');
if(fm){
  function msg(){
    var g=function(id){var e=document.getElementById(id);return e?e.value.trim():''};
    var t='Hi Korede, my name is '+g('f-name')+'.';
    if(g('f-service'))t+='\nI am interested in: '+g('f-service')+'.';
    if(g('f-email'))t+='\nMy email: '+g('f-email');
    if(g('f-msg'))t+='\n\n'+g('f-msg');
    return t;
  }
  var status=$('#cf-s');
  fm.addEventListener('submit',function(e){
    e.preventDefault();
    if(fm.querySelector('.hp input')&&fm.querySelector('.hp input').value)return;
    if(!fm.checkValidity()){fm.reportValidity();return}
    var w=window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg()),'_blank','noopener');
    if(status)status.textContent=w?'Opening WhatsApp with your message. Just press send.':'If WhatsApp did not open, message me at +234 903 116 2545.';
  });
  var em=$('#cf-mail');
  if(em)em.addEventListener('click',function(){
    var g=function(id){var e=document.getElementById(id);return e?e.value.trim():''};
    em.href='mailto:kodedideas@gmail.com?subject='+encodeURIComponent('Project enquiry'+(g('f-service')?': '+g('f-service'):''))+'&body='+encodeURIComponent(msg());
  });
}

/* scroll reveal (added by script so content is visible without JS) */
if(!RM&&'IntersectionObserver' in window){
  var R=[['.fc','up',140],['.ap','left',0],['.ab>div:last-child','right',0],['.ck2 li','up',110],['.sv>div:first-child','left',0],['.sc','up',130],['.sk>div:first-child','left',0],['.bar','up',140],['.sp','right',0],['.sgs>div','up',160],['.ph2>*','up',120],['.pc','zoom',150],['.tb','up',0],['.pi','up',90],['.bh','up',0],['.bc','up',160],['.fg2>*','up',120],['.cd','up',130],['.sg4>div','up',120],['.row .ri','left',0],['.row>div:last-child','right',0],['.fq details','up',90],['.ic3','up',120],['.fm','right',0],['.shd','up',0],['.cta','zoom',0],['.rel .bc','up',120],['.rvx>*','up',130]];
  var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');ro.unobserve(t);setTimeout(function(){t.classList.remove('rv','in');t.style.transitionDelay='';t.removeAttribute('data-a')},1300+(parseInt(t.getAttribute('data-d'),10)||0))}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  R.forEach(function(r){$$(r[0]).forEach(function(el,i){if(el.closest('.hero'))return;el.classList.add('rv');el.setAttribute('data-a',r[1]);el.setAttribute('data-d',i*r[2]);el.style.transitionDelay=(i*r[2])+'ms';ro.observe(el)})});
}
/* december sale countdown: switches itself off after the end date */
(function(){
  var bars=$$('.sbar');if(!bars.length)return;
  var end=Date.parse(bars[0].getAttribute('data-end'));if(isNaN(end))return;
  function pad(n){return n<10?'0'+n:''+n}
  function upd(){
    var ms=end-Date.now();
    if(ms<=0){$$('.ended').forEach(function(e){e.hidden=false});$$('[data-xm],.sbar,.sale').forEach(function(e){e.parentNode&&e.parentNode.removeChild(e)});return false}
    var d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);
    var t=d+'d '+pad(h)+'h '+pad(m)+'m '+pad(s)+'s';
    $$('.cdn').forEach(function(e){e.textContent=(e.classList.contains('cdb')?'':'Ends in ')+t});
    return true;
  }
  var live=upd();if(live&&!RM)setInterval(upd,1000);
  if(live&&!RM){var sn=document.createElement('div');sn.id='snow';sn.setAttribute('aria-hidden','true');
    for(var i=0;i<26;i++){var f=document.createElement('i');f.textContent='\u2744';f.style.left=(Math.random()*100)+'%';f.style.fontSize=(10+Math.random()*16)+'px';f.style.animationDuration=(9+Math.random()*10)+'s';f.style.animationDelay=(-Math.random()*16)+'s';f.style.setProperty('--dx',(Math.random()*80-40)+'px');sn.appendChild(f)}
    document.body.appendChild(sn);}
})();
})();
