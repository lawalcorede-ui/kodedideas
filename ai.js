/* Koded Ideas AI front desk landing: survey -> Calendly (inline) -> thank-you redirect */
(function(){
'use strict';
var d=document.getElementById('demo');if(!d)return;
var CAL=d.getAttribute('data-cal'),TY=d.getAttribute('data-ty');
var s1=document.getElementById('s1'),cal=document.getElementById('cal'),bar=document.getElementById('bar'),fr=document.getElementById('calf');
function open(){if(typeof d.showModal==='function'){d.showModal()}else{d.setAttribute('open','')}s1.classList.remove('hide');cal.style.display='none';bar.style.width='50%'}
function close(){if(d.close)d.close();else d.removeAttribute('open')}
Array.prototype.forEach.call(document.querySelectorAll('[data-demo]'),function(b){b.addEventListener('click',function(e){e.preventDefault();open()})});
document.getElementById('dx').addEventListener('click',close);
d.addEventListener('click',function(e){if(e.target===d)close()});
var f=document.getElementById('sv');
f.addEventListener('submit',function(e){
  e.preventDefault();if(!f.checkValidity()){f.reportValidity();return}
  var g=function(i){return document.getElementById(i).value.trim()};
  var q=['name='+encodeURIComponent(g('q-name')),'email='+encodeURIComponent(g('q-email')),'a1='+encodeURIComponent(g('q-clinic')),'a2='+encodeURIComponent(g('q-site')),'a3='+encodeURIComponent(g('q-sw')),'a4='+encodeURIComponent(g('q-prob')),
    'embed_domain='+encodeURIComponent(location.hostname||'localhost'),'embed_type=Inline','hide_gdpr_banner=1','primary_color=38bdf8','text_color=0c1445'];
  fr.src=CAL+'?'+q.join('&');
  s1.classList.add('hide');cal.style.display='block';bar.style.width='100%';d.scrollTop=0;
});
window.addEventListener('message',function(e){
  if(e.origin!=='https://calendly.com')return;
  if(e.data&&e.data.event==='calendly.event_scheduled'){window.location.href=TY}
});
var up=document.getElementById('up');
})();
