/* re:BOX Family · EN · 2026-12-14 */
(function(){
var d=document;
if(d.getElementById('rbx-fam-root'))return;
if(location.pathname.indexOf('/family')<0)return;
if(location.pathname.indexOf('/admin')>=0)return;
var H={h:['RE:BOX LEADERSHIP &amp; CONSULTING TEAM','re:BOX Family','A dedicated team of HR experts and AI agents working together for our clients.'],mo:'View profile'};
var D='FOUNDER &amp; CEO|Dr. Jade Chung|Managing Partner|https://cdn.imweb.me/thumbnail/20251014/ab775b3cc11d6.jpg;;VICE PRESIDENT|Sangwon Ahn|Head of Strategy &amp; Research|https://cdn.imweb.me/thumbnail/20220302/52518f1125876.png;;EXECUTIVE PARTNER|Jungim Jang|HR Consulting Partner|https://cdn.imweb.me/thumbnail/20220302/83498e0a8d3b4.png;;EXECUTIVE PARTNER|Eunyoung Choi|HR Consulting Partner|https://cdn.imweb.me/thumbnail/20261124/8bb9fc943b893.jpg;;EXECUTIVE PARTNER|Seoeun Jung|Head of CEO Community|https://jadechung-hub.github.io/balance-map/assets/family/seoeun.jpg;;MANAGING CONSULTANT|Suhyun Lee|Senior HR Consultant|https://cdn.imweb.me/thumbnail/20241008/9cbb3932a782a.jpg;;CONSULTANT|Hamin Kim|Design &amp; Planning|https://cdn.imweb.me/thumbnail/20261124/c52878d650533.jpg;;CONSULTANT|Jihyun Bae|Design &amp; Planning|https://cdn.imweb.me/thumbnail/20261124/1629ede7d6256.jpg;;MANAGER|Joohee Lee|Program Management|https://jadechung-hub.github.io/balance-map/assets/family/joohee.jpg##CHIEF OF STAFF AI|Susan (Suji Chung)|Chief Strategy &amp; Executive Briefing|https://jadechung-hub.github.io/balance-map/assets/ai-team/susan.jpg;;CRM &amp; AUTOMATION AI|Mark Lin|CRM &amp; Automation Studio Ops|https://jadechung-hub.github.io/balance-map/assets/ai-team/mark.jpg;;RESEARCH &amp; DATA OPS AI|Mac Callahan|Research, Data Ops &amp; Systems|https://jadechung-hub.github.io/balance-map/assets/ai-team/mac.jpg;;MEDIA &amp; RESEARCH AI|Reed Nguyen|Head of Media &amp; Global HR Research|https://jadechung-hub.github.io/balance-map/assets/ai-team/reid.jpg;;DESIGN &amp; DIAGNOSTICS AI|Andre Moreau|Design &amp; Org Diagnostics Architecture|https://jadechung-hub.github.io/balance-map/assets/ai-team/andre.jpg;;STRATEGY ANALYTICS AI|Jack Bennett|Strategy Analytics &amp; Client Intelligence|https://jadechung-hub.github.io/balance-map/assets/ai-team/jack.jpg;;WEB ARCHITECT AI|Oi Kim|Web Architecture &amp; Channel Operations|https://jadechung-hub.github.io/balance-map/assets/ai-team/oi.jpg;;SECURITY &amp; DATA GOVERNANCE AI|Sam Kim|Head of Security &amp; Data Information|https://jadechung-hub.github.io/balance-map/assets/ai-team/sam.jpg##PERFORMANCE · OKR · BSC|Brett Knowles|Co-founder of BSC &amp; OKR · CEO, PM2 Consulting (USA)|https://jadechung-hub.github.io/balance-map/assets/partner/brett.jpg|m202204205b17d62c98c25;;GLOBAL HR RESEARCH|Lisbeth Claus|Professor Emerita, Willamette University|https://jadechung-hub.github.io/balance-map/assets/partner/lisbeth.jpg|m20220616e6a430d43c01d;;HR SERVICES|Erin M. Ellis|HR Services|https://jadechung-hub.github.io/balance-map/assets/partner/erin.jpg|m20220420495f9038f5119;;EXECUTIVE EDUCATION|Erika Migliaccio|Silicon Valley Executive Education Strategist (USA)|https://jadechung-hub.github.io/balance-map/assets/partner/erika.jpg|m20220420c9cfcc68e87f1;;ACADEMIA · LEADERSHIP|Grant Hansen|Professor, Cornell University|https://jadechung-hub.github.io/balance-map/assets/partner/grant.jpg|m2022042021461877c3288;;AGILE ORGANIZATION|Sean Xiao|Agile Organization Development Specialist (China)|https://jadechung-hub.github.io/balance-map/assets/partner/sean.jpg|m2022042011b2ec0663cfd;;UNCONSCIOUS BIAS|Jimbo Clark|Unconscious Bias Education Specialist (USA)|https://jadechung-hub.github.io/balance-map/assets/partner/jimbo.jpg|m20220420cf93f955c2ab0;;GAMIFICATION|James Bishop|Gamification Expert (Hong Kong)|https://jadechung-hub.github.io/balance-map/assets/partner/james.jpg|m20220420888aadb3957e3;;LEAN · AI PROJECT|Daniel Tando|Lean &amp; AI Project Expert|https://jadechung-hub.github.io/balance-map/assets/partner/daniel.jpg|m20220420770f1e47887c9;;VISUAL FACILITATION|Tim Hamons|Visual Curation Master|https://jadechung-hub.github.io/balance-map/assets/partner/tim.jpg|m2022042041c19635fa95a;;THINKING · FACILITATION|Chris Chew|Founder &amp; CEO, ThinkE LLP|https://jadechung-hub.github.io/balance-map/assets/partner/chris.jpg|m202204204322400395a92;;MIND MAPPING · BUZAN|Eric Cheong|Thinking Buzan Master|https://jadechung-hub.github.io/balance-map/assets/partner/eric.jpg|;;WOMEN&#39;S LEADERSHIP|Kimberly Faith|Women&#39;s Leadership Expert (USA)|https://jadechung-hub.github.io/balance-map/assets/partner/kfaith.jpg|m202204200779cf25d14c4;;CO-CREATION|Kimberly Kleiman-Lee|Co-creation Curator (USA)|https://jadechung-hub.github.io/balance-map/assets/partner/kkl.jpg|m2022042075b62199c77d7;;LEADERSHIP · HONG KONG|Lucia Yip|Leadership Expert (Hong Kong)|https://jadechung-hub.github.io/balance-map/assets/partner/lucia.jpg|m20220420fa80eeaedcfc0';
var PARENT='m2022042027fcd3603b032';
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
