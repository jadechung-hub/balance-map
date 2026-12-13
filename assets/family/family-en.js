/* re:BOX Family 15 · EN · 2026-12-13 */
(function(){
var d=document;
if(d.getElementById('rbx-fam-root'))return;
if(location.pathname.indexOf('/family')<0)return;
if(location.pathname.indexOf('/admin')>=0)return;
var H=['RE:BOX LEADERSHIP &amp; CONSULTING TEAM','re:BOX Family','A dedicated team of HR experts and AI agents working together for our clients.'];
var D='FOUNDER &amp; CEO|Dr. Jade Chung|Managing Partner|https://cdn.imweb.me/thumbnail/20251014/ab775b3cc11d6.jpg;;VICE PRESIDENT|Sangwon Ahn|Head of Strategy &amp; Research|https://cdn.imweb.me/thumbnail/20220302/52518f1125876.png;;EXECUTIVE PARTNER|Jungim Jang|HR Consulting Partner|https://cdn.imweb.me/thumbnail/20220302/83498e0a8d3b4.png;;EXECUTIVE PARTNER|Eunyoung Choi|HR Consulting Partner|https://cdn.imweb.me/thumbnail/20261124/8bb9fc943b893.jpg;;MANAGING CONSULTANT|Suhyun Lee|Senior HR Consultant|https://cdn.imweb.me/thumbnail/20241008/9cbb3932a782a.jpg;;CONSULTANT|Hamin Kim|Design &amp; Planning|https://cdn.imweb.me/thumbnail/20261124/c52878d650533.jpg;;CONSULTANT|Jihyun Bae|Design &amp; Planning|https://cdn.imweb.me/thumbnail/20261124/1629ede7d6256.jpg##CHIEF OF STAFF AI|Susan|Chief Strategy &amp; Executive Briefing|https://jadechung-hub.github.io/balance-map/assets/ai-team/susan.jpg;;CRM &amp; AUTOMATION AI|Mark|CRM &amp; Automation Studio Ops|https://jadechung-hub.github.io/balance-map/assets/ai-team/mark.jpg;;RESEARCH &amp; DATA OPS AI|Mac|Research, Data Ops &amp; Systems|https://jadechung-hub.github.io/balance-map/assets/ai-team/mac.jpg;;MEDIA &amp; RESEARCH AI|Reid|Head of Media &amp; Global HR Research|https://jadechung-hub.github.io/balance-map/assets/ai-team/reid.jpg;;DESIGN &amp; DIAGNOSTICS AI|Andre|Design &amp; Org Diagnostics Architecture|https://jadechung-hub.github.io/balance-map/assets/ai-team/andre.jpg;;STRATEGY ANALYTICS AI|Jack|Strategy Analytics &amp; Client Intelligence|https://jadechung-hub.github.io/balance-map/assets/ai-team/jack.jpg;;WEB ARCHITECT AI|Oi Kim|Web Architecture &amp; Channel Operations|https://jadechung-hub.github.io/balance-map/assets/ai-team/oi.jpg;;SECURITY &amp; DATA GOVERNANCE AI|Sam Kim|Head of Security &amp; Data Information|https://jadechung-hub.github.io/balance-map/assets/ai-team/sam.jpg';
var P=D.split('##'),PP=P[0].split(';;'),AA=P[1].split(';;');
function cd(s,ai){
 var p=s.split('|'),n=p[1],alt=n.replace(/<[^>]+>/g,'');
 return '<div class="rf-c'+(ai?' rf-ai':'')+'"><div class="rf-p">'
  +(ai?'<span class="rf-b">AI AGENT</span>':'')
  +'<img src="'+p[3]+'" alt="'+alt+'"></div><div class="rf-i">'
  +'<div class="rf-r">'+p[0]+'</div><div class="rf-n">'+n+'</div>'
  +'<div class="rf-d">'+(p[2]?p[2]:'\u00a0')+'</div></div></div>';
}
function blk(a,ai){var o=[],i;for(i=0;i<a.length;i++)o.push(cd(a[i],ai));return o.join('');}
var html='<div class="rf-w"><div class="rf-h"><div class="rf-e">'+H[0]+'</div>'
 +'<div class="rf-t">'+H[1]+'</div><div class="rf-s">'+H[2]+'</div></div>'
 +'<div class="rf-g">'+blk(PP.slice(0,4),0)+'</div>'
 +'<div class="rf-g rf-g3">'+blk(PP.slice(4),0)+'</div>'
 +'<div class="rf-g">'+blk(AA.slice(0,4),1)+'</div>'
 +'<div class="rf-g">'+blk(AA.slice(4),1)+'</div></div>';
var ids=['s2022030265120dc60ea7b','s20220420b38066b699f7e'],n=0;
function run(){
 var sec=null,i;
 for(i=0;i<ids.length;i++){sec=d.getElementById(ids[i]);if(sec)break;}
 if(!sec){
  var hs=d.querySelectorAll('h1,h2,h3,h6');
  for(i=0;i<hs.length;i++){
   if(/Family|패밀리/.test(hs[i].textContent)){
    sec=hs[i].closest?hs[i].closest('[doz_type="section"]'):null;
    if(sec)break;
   }
  }
 }
 if(!sec){if(++n<60)setTimeout(run,120);return;}
 var ins=sec.querySelector('main .inside')||sec.querySelector('.inside');
 if(!ins)return;
 ins.innerHTML='';
 var w=d.createElement('div');w.id='rbx-fam-root';w.innerHTML=html;
 ins.appendChild(w);
 d.documentElement.setAttribute('data-rbx-fam','ok');
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run();
})();
