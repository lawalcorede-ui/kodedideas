/* Koded Ideas AI front desk landing: step survey -> Calendly (inline) -> thank-you redirect */
(function(){
'use strict';
var d=document.getElementById('demo');if(!d)return;
var CAL=d.getAttribute('data-cal'),TY=d.getAttribute('data-ty');
var s1=document.getElementById('s1'),cal=document.getElementById('cal'),bar=document.getElementById('bar'),cnt=document.getElementById('cnt'),fr=document.getElementById('calf'),back=document.getElementById('back');
var steps=d.querySelectorAll('.qs'),N=steps.length,cur=0,ans={};
function show(i){cur=i;Array.prototype.forEach.call(steps,function(s,k){s.classList.toggle('on',k===i)});
  bar.style.width=Math.round((i+1)/N*100)+'%';cnt.textContent=(i+1)+' of '+N;back.hidden=i===0;d.scrollTop=0}
function open(){if(typeof d.showModal==='function'){d.showModal()}else{d.setAttribute('open','')}s1.style.display='block';cal.style.display='none';show(0)}
function close(){if(d.close)d.close();else d.removeAttribute('open')}
Array.prototype.forEach.call(document.querySelectorAll('[data-demo]'),function(b){b.addEventListener('click',function(e){e.preventDefault();open()})});
document.getElementById('dx').addEventListener('click',close);
d.addEventListener('click',function(e){if(e.target===d)close()});
back.addEventListener('click',function(){if(cur>0)show(cur-1)});
Array.prototype.forEach.call(d.querySelectorAll('.opt'),function(b){b.addEventListener('click',function(){
  var g=b.parentNode;Array.prototype.forEach.call(g.children,function(x){x.classList.remove('sel')});b.classList.add('sel');
  ans[g.getAttribute('data-q')]=b.getAttribute('data-v');setTimeout(function(){show(cur+1)},220)})});
function v(id){return document.getElementById(id).value.trim()}
function bad(id){var el=document.getElementById(id);el.classList.add('err');el.focus();return false}
Array.prototype.forEach.call(d.querySelectorAll('[data-nx]'),function(b){b.addEventListener('click',function(){
  Array.prototype.forEach.call(d.querySelectorAll('.err'),function(x){x.classList.remove('err')});
  if(cur===4){if(!v('q-clinic'))return bad('q-clinic');show(5)}
  else if(cur===5){if(!v('q-name'))return bad('q-name');if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('q-email')))return bad('q-email');finish()}
})});
function finish(){
  var clinic=v('q-clinic')+(ans.type?' ('+ans.type+')':'');
  var q=['name='+encodeURIComponent(v('q-name')),'email='+encodeURIComponent(v('q-email')),'a1='+encodeURIComponent(clinic),'a2='+encodeURIComponent(v('q-site')),'a3='+encodeURIComponent(ans.sw||''),'a4='+encodeURIComponent((ans.prob||'')+(ans.vol?' | Enquiries/week: '+ans.vol:'')),
    'embed_domain='+encodeURIComponent(location.hostname||'localhost'),'embed_type=Inline','hide_gdpr_banner=1','primary_color=38bdf8','text_color=0c1445'];
  fr.src=CAL+'?'+q.join('&');
  s1.style.display='none';cal.style.display='block';d.scrollTop=0;
}
window.addEventListener('message',function(e){
  if(e.origin!=='https://calendly.com')return;
  if(e.data&&e.data.event==='calendly.event_scheduled'){window.location.href=TY}
});
})();
