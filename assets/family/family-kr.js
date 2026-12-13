/* re:BOX Family 15 · KR · 2026-12-13 */
(function(){
var d=document;
if(d.getElementById('rbx-fam-root'))return;
if(location.pathname.indexOf('/family')<0)return;
if(location.pathname.indexOf('/admin')>=0)return;
var H=['RE:BOX LEADERSHIP &amp; CONSULTING TEAM','리박스 패밀리','열정과 재능, 그리고 신념으로 고객과 함께하는 리박스 전문가 그룹입니다.'];
var D='FOUNDER &amp; CEO|정태희 대표이사 <span class="rf-pd">Ph.D</span>||https://cdn.imweb.me/thumbnail/20251014/ab775b3cc11d6.jpg;;VICE PRESIDENT|안상원 부대표|전략 리서치 총괄|https://cdn.imweb.me/thumbnail/20220302/52518f1125876.png;;EXECUTIVE PARTNER|장정임 전무|인사컨설팅 파트너|https://cdn.imweb.me/thumbnail/20220302/83498e0a8d3b4.png;;EXECUTIVE PARTNER|최은영 전무|인사컨설팅 파트너|https://cdn.imweb.me/thumbnail/20261124/8bb9fc943b893.jpg;;MANAGING CONSULTANT|이수현 상무|인사컨설팅 시니어 컨설턴트|https://cdn.imweb.me/thumbnail/20241008/9cbb3932a782a.jpg;;CONSULTANT|김하민 컨설턴트|설계와 기획 담당|https://cdn.imweb.me/thumbnail/20261124/c52878d650533.jpg;;CONSULTANT|배지현 컨설턴트|설계와 기획 담당|https://cdn.imweb.me/thumbnail/20261124/1629ede7d6256.jpg##CHIEF OF STAFF AI|수잔 (Susan)|전략 총괄 · 경영진 브리핑|https://jadechung-hub.github.io/balance-map/assets/ai-team/susan.jpg;;CRM &amp; AUTOMATION AI|마크 (Mark)|CRM · 자동화 스튜디오 운영|https://jadechung-hub.github.io/balance-map/assets/ai-team/mark.jpg;;RESEARCH &amp; DATA OPS AI|맥 (Mac)|리서치·데이터 관리 · 시스템 운영|https://jadechung-hub.github.io/balance-map/assets/ai-team/mac.jpg;;MEDIA &amp; RESEARCH AI|리드 (Reid)|영상 총괄 · 글로벌 HR 리서치|https://jadechung-hub.github.io/balance-map/assets/ai-team/reid.jpg;;DESIGN &amp; DIAGNOSTICS AI|앙드레 (Andre)|디자인 담당 · 조직진단 제안 설계|https://jadechung-hub.github.io/balance-map/assets/ai-team/andre.jpg;;STRATEGY ANALYTICS AI|잭 (Jack)|전략 분석 · 고객 인텔리전스|https://jadechung-hub.github.io/balance-map/assets/ai-team/jack.jpg;;WEB ARCHITECT AI|김오이 (Kim Oi)|홈페이지 설계 · 채널 운영|https://jadechung-hub.github.io/balance-map/assets/ai-team/oi.jpg;;SECURITY &amp; DATA GOVERNANCE AI|샘 킴 (Sam Kim)|보안 · 데이터정보 총괄|https://jadechung-hub.github.io/balance-map/assets/ai-team/sam.jpg';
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
