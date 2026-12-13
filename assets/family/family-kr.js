/* re:BOX Family · KR · 2026-12-14 */
(function(){
var d=document;
if(d.getElementById('rbx-fam-root'))return;
if(location.pathname.indexOf('/family')<0)return;
if(location.pathname.indexOf('/admin')>=0)return;
var H={h:['RE:BOX LEADERSHIP &amp; CONSULTING TEAM','리박스 패밀리','열정과 재능, 그리고 신념으로 고객과 함께하는 리박스 전문가 그룹입니다.'],mo:'프로필 보기'};
var D='FOUNDER &amp; CEO|정태희 대표이사 <span class="rf-pd">Ph.D</span>||https://cdn.imweb.me/thumbnail/20251014/ab775b3cc11d6.jpg;;VICE PRESIDENT|안상원 부대표|전략 리서치 총괄|https://cdn.imweb.me/thumbnail/20220302/52518f1125876.png;;EXECUTIVE PARTNER|장정임 전무|인사컨설팅 파트너|https://cdn.imweb.me/thumbnail/20220302/83498e0a8d3b4.png;;EXECUTIVE PARTNER|최은영 전무|인사컨설팅 파트너|https://cdn.imweb.me/thumbnail/20261124/8bb9fc943b893.jpg;;EXECUTIVE PARTNER|정서은 전무|CEO 커뮤니티 총괄|https://jadechung-hub.github.io/balance-map/assets/family/seoeun.jpg;;MANAGING CONSULTANT|이수현 상무|인사컨설팅 시니어 컨설턴트|https://cdn.imweb.me/thumbnail/20241008/9cbb3932a782a.jpg;;CONSULTANT|김하민 컨설턴트|설계와 기획 담당|https://cdn.imweb.me/thumbnail/20261124/c52878d650533.jpg;;CONSULTANT|배지현 컨설턴트|설계와 기획 담당|https://cdn.imweb.me/thumbnail/20261124/1629ede7d6256.jpg;;MANAGER|이주희 매니저|프로그램 관리|https://jadechung-hub.github.io/balance-map/assets/family/joohee.jpg##CHIEF OF STAFF AI|수잔 (Susan · 정수지)|전략 총괄 · 경영진 브리핑|https://jadechung-hub.github.io/balance-map/assets/ai-team/susan.jpg;;CRM &amp; AUTOMATION AI|마크 린 (Mark Lin)|CRM · 자동화 스튜디오 운영|https://jadechung-hub.github.io/balance-map/assets/ai-team/mark.jpg;;RESEARCH &amp; DATA OPS AI|맥 캘러헌 (Mac Callahan)|리서치·데이터 관리 · 시스템 운영|https://jadechung-hub.github.io/balance-map/assets/ai-team/mac.jpg;;MEDIA &amp; RESEARCH AI|리드 응우옌 (Reed Nguyen)|영상 총괄 · 글로벌 HR 리서치|https://jadechung-hub.github.io/balance-map/assets/ai-team/reid.jpg;;DESIGN &amp; DIAGNOSTICS AI|앙드레 모로 (Andre Moreau)|디자인 담당 · 조직진단 제안 설계|https://jadechung-hub.github.io/balance-map/assets/ai-team/andre.jpg;;STRATEGY ANALYTICS AI|잭 베넷 (Jack Bennett)|전략 분석 · 고객 인텔리전스|https://jadechung-hub.github.io/balance-map/assets/ai-team/jack.jpg;;WEB ARCHITECT AI|김오이 (Kim Oi)|홈페이지 설계 · 채널 운영|https://jadechung-hub.github.io/balance-map/assets/ai-team/oi.jpg;;SECURITY &amp; DATA GOVERNANCE AI|샘 킴 (Sam Kim)|보안 · 데이터정보 총괄|https://jadechung-hub.github.io/balance-map/assets/ai-team/sam.jpg##PERFORMANCE · OKR · BSC|Brett Knowles|성과관리·OKR·BSC 공동창시자 · PM2 컨설팅 대표(미국)|https://jadechung-hub.github.io/balance-map/assets/partner/brett.jpg|m20220404bed7c7fbf1cb5;;GLOBAL HR RESEARCH|Lisbeth Claus|Willamette University 명예교수|https://jadechung-hub.github.io/balance-map/assets/partner/lisbeth.jpg|m202205163d8f89cd3305a;;HR SERVICES|Erin M. Ellis|HR 서비스|https://jadechung-hub.github.io/balance-map/assets/partner/erin.jpg|m2022040406f43566d60a0;;EXECUTIVE EDUCATION|Erika Migliaccio|실리콘밸리 임원교육 전략가(미국)|https://jadechung-hub.github.io/balance-map/assets/partner/erika.jpg|m202204041c77f4de004b9;;ACADEMIA · LEADERSHIP|Grant Hansen|Cornell University 교수|https://jadechung-hub.github.io/balance-map/assets/partner/grant.jpg|m20220404b79f95acddf3a;;AGILE ORGANIZATION|Sean Xiao|애자일 조직개발 전문가(중국)|https://jadechung-hub.github.io/balance-map/assets/partner/sean.jpg|m2022040470d44f1f00592;;UNCONSCIOUS BIAS|Jimbo Clark|무의식적 편견 교육 전문가(미국)|https://jadechung-hub.github.io/balance-map/assets/partner/jimbo.jpg|m20220404d666208e3b77c;;GAMIFICATION|James Bishop|게이미피케이션 전문가(홍콩)|https://jadechung-hub.github.io/balance-map/assets/partner/james.jpg|m2022040408d9f783ec57b;;LEAN · AI PROJECT|Daniel Tando|린·AI 프로젝트 전문가|https://jadechung-hub.github.io/balance-map/assets/partner/daniel.jpg|m202204049e04fe4c2366d;;VISUAL FACILITATION|Tim Hamons|비주얼 큐레이션 마스터|https://jadechung-hub.github.io/balance-map/assets/partner/tim.jpg|m202204049bb0cba7e4a32;;THINKING · FACILITATION|Chris Chew|ThinkE LLP 대표·설립자|https://jadechung-hub.github.io/balance-map/assets/partner/chris.jpg|m20220404c91430ddb48d9;;MIND MAPPING · BUZAN|Eric Cheong|Thinking Buzan Master|https://jadechung-hub.github.io/balance-map/assets/partner/eric.jpg|m20220404440746e0213d0;;WOMEN&#39;S LEADERSHIP|Kimberly Faith|여성 리더십 전문가(미국)|https://jadechung-hub.github.io/balance-map/assets/partner/kfaith.jpg|m20220404db6088255f2bb;;CO-CREATION|Kimberly Kleiman-Lee|코크리에이션 큐레이터 전문가(미국)|https://jadechung-hub.github.io/balance-map/assets/partner/kkl.jpg|m202204048d29c15ab503e;;LEADERSHIP · HONG KONG|Lucia Yip|홍콩 리더십 전문가|https://jadechung-hub.github.io/balance-map/assets/partner/lucia.jpg|';
var PARENT='m2021101506c04c3bb8d7e';
var G=D.split('##'),PP=G[0].split(';;'),AA=G[1].split(';;'),TT=G[2].split(';;');
function cd(s,kind){
 var p=s.split('|'),n=p[1],alt=n.replace(/<[^>]+>/g,''),cls='rf-c',badge='';
 if(kind===1){cls+=' rf-ai';badge='<span class="rf-b">AI AGENT</span>';}
 if(kind===2){cls+=' rf-pt';badge='<span class="rf-b">GLOBAL PARTNER</span>';}
 var c=d.createElement('div');
 c.className=cls;
 c.innerHTML='<div class="rf-p">'+badge+'<img src="'+p[3]+'" alt="'+alt+'"></div>'
  +'<div class="rf-i"><div class="rf-r">'+p[0]+'</div><div class="rf-n">'+n+'</div>'
  +'<div class="rf-d">'+(p[2]?p[2]:'\u00a0')+'</div></div>';
 if(kind===2&&p[4]&&H.mo){
  c.className+=' is-link';
  c.setAttribute('role','button');
  c.setAttribute('tabindex','0');
  c.setAttribute('title',H.mo);
  c.addEventListener('click',function(){ if(window.SITE&&window.SITE.openModalMenu)window.SITE.openModalMenu(p[4],PARENT); });
  c.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();c.click();} });
 }
 return c;
}
function rows(list,kind){
 var box=d.createElement('div'),i,j,chunk,g;
 for(i=0;i<list.length;i+=4){
  chunk=list.slice(i,i+4);
  g=d.createElement('div');
  g.className='rf-g'+(chunk.length===3?' rf-g3':(chunk.length===2?' rf-g2':(chunk.length===1?' rf-g1':'')));
  for(j=0;j<chunk.length;j++)g.appendChild(cd(chunk[j],kind));
  box.appendChild(g);
 }
 return box;
}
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
 var w=d.createElement('div');w.id='rbx-fam-root';w.className='rf-w';
 var hd=d.createElement('div');
 hd.className='rf-h';
 hd.innerHTML='<div class="rf-e">'+H.h[0]+'</div><div class="rf-t">'+H.h[1]+'</div>'
  +'<div class="rf-s">'+H.h[2]+'</div>';
 w.appendChild(hd);
 w.appendChild(rows(PP,0));
 w.appendChild(rows(AA,1));
 w.appendChild(rows(TT,2));
 ins.appendChild(w);
 d.documentElement.setAttribute('data-rbx-fam','ok');
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run();
})();
