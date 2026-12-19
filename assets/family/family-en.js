/* re:BOX Family · EN · 2026-12-19 */
(function(){
var d=document;
if(d.getElementById('rbx-fam-root'))return;
if(location.pathname.indexOf('/family')<0)return;
if(location.pathname.indexOf('/admin')>=0)return;
var H={h:['RE:BOX LEADERSHIP &amp; CONSULTING TEAM','re:BOX Family','A dedicated team of HR experts and AI agents working together for our clients.'],ai:['AI EXECUTION TEAM · 8 AGENTS','re:BOX AI Execution Team','Eight AI agents executing alongside the re:BOX family and global partners.'],mo:'View profile'};
var D='FOUNDER &amp; CEO|Dr. Jade Chung|Managing Partner|https://cdn.imweb.me/thumbnail/20251014/ab775b3cc11d6.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/jung-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/jung-700.webp 700w|700|700;;VICE PRESIDENT|Sangwon Ahn|Head of Strategy &amp; Research|https://cdn.imweb.me/thumbnail/20220302/52518f1125876.png||https://jadechung-hub.github.io/balance-map/assets/family/src/ahn-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/ahn-512.webp 512w|512|512;;EXECUTIVE PARTNER|Jungim Jang|HR Consulting Partner|https://cdn.imweb.me/thumbnail/20220302/83498e0a8d3b4.png||https://jadechung-hub.github.io/balance-map/assets/family/src/jang-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/jang-512.webp 512w|512|512;;EXECUTIVE PARTNER|Eunyoung Choi|HR Consulting Partner|https://cdn.imweb.me/thumbnail/20261124/8bb9fc943b893.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/choi-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/choi-778.webp 778w|778|934;;EXECUTIVE PARTNER|Seoeun Jung|Head of CEO Community|https://jadechung-hub.github.io/balance-map/assets/family/seoeun.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/seoeun-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/seoeun-600.webp 600w|600|672;;MANAGING CONSULTANT|Suhyun Lee|Senior HR Consultant|https://cdn.imweb.me/thumbnail/20241008/9cbb3932a782a.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/lee-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/lee-700.webp 700w|700|700;;CONSULTANT|Hamin Kim|Design &amp; Planning|https://cdn.imweb.me/thumbnail/20261124/c52878d650533.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/kim-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/kim-800.webp 800w, https://jadechung-hub.github.io/balance-map/assets/family/src/kim-1200.webp 1200w|1248|1497;;CONSULTANT|Jihyun Bae|Design &amp; Planning|https://cdn.imweb.me/thumbnail/20261124/1629ede7d6256.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/bae-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/bae-779.webp 779w|779|934;;MANAGER|Joohee Lee|Program Management|https://jadechung-hub.github.io/balance-map/assets/family/joohee.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/joohee-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/joohee-600.webp 600w|600|672##CHIEF OF STAFF AI|Susan (Suji Chung)|Chief Strategy &amp; Executive Briefing|https://jadechung-hub.github.io/balance-map/assets/ai-team/susan.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/susan-160.webp 160w, https://jadechung-hub.github.io/balance-map/assets/family/src/susan-320.webp 320w, https://jadechung-hub.github.io/balance-map/assets/family/src/susan-480.webp 480w|600|672;;CRM &amp; AUTOMATION AI|Mark Lin|CRM &amp; Automation Studio Ops|https://jadechung-hub.github.io/balance-map/assets/ai-team/mark.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/mark-160.webp 160w, https://jadechung-hub.github.io/balance-map/assets/family/src/mark-320.webp 320w, https://jadechung-hub.github.io/balance-map/assets/family/src/mark-480.webp 480w|600|672;;RESEARCH &amp; DATA OPS AI|Mac Callahan|Research, Data Ops &amp; Systems|https://jadechung-hub.github.io/balance-map/assets/ai-team/mac.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/mac-160.webp 160w, https://jadechung-hub.github.io/balance-map/assets/family/src/mac-320.webp 320w, https://jadechung-hub.github.io/balance-map/assets/family/src/mac-480.webp 480w|600|672;;MEDIA &amp; RESEARCH AI|Reed Nguyen|Head of Media &amp; Global HR Research|https://jadechung-hub.github.io/balance-map/assets/ai-team/reid.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/reid-160.webp 160w, https://jadechung-hub.github.io/balance-map/assets/family/src/reid-320.webp 320w, https://jadechung-hub.github.io/balance-map/assets/family/src/reid-480.webp 480w|600|672;;DESIGN &amp; DIAGNOSTICS AI|Andre Moreau|Design &amp; Org Diagnostics Architecture|https://jadechung-hub.github.io/balance-map/assets/ai-team/andre.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/andre-160.webp 160w, https://jadechung-hub.github.io/balance-map/assets/family/src/andre-320.webp 320w, https://jadechung-hub.github.io/balance-map/assets/family/src/andre-480.webp 480w|600|672;;STRATEGY ANALYTICS AI|Jack Bennett|Strategy Analytics &amp; Client Intelligence|https://jadechung-hub.github.io/balance-map/assets/ai-team/jack.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/jack-160.webp 160w, https://jadechung-hub.github.io/balance-map/assets/family/src/jack-320.webp 320w, https://jadechung-hub.github.io/balance-map/assets/family/src/jack-480.webp 480w|600|672;;WEB ARCHITECT AI|Oi Kim|Web Architecture &amp; Channel Operations|https://jadechung-hub.github.io/balance-map/assets/ai-team/oi.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/oi-160.webp 160w, https://jadechung-hub.github.io/balance-map/assets/family/src/oi-320.webp 320w, https://jadechung-hub.github.io/balance-map/assets/family/src/oi-480.webp 480w|600|672;;SECURITY &amp; DATA GOVERNANCE AI|Sam Kim|Head of Security &amp; Data Information|https://jadechung-hub.github.io/balance-map/assets/ai-team/sam.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/sam-160.webp 160w, https://jadechung-hub.github.io/balance-map/assets/family/src/sam-320.webp 320w, https://jadechung-hub.github.io/balance-map/assets/family/src/sam-480.webp 480w|600|672##PERFORMANCE · OKR · BSC|Brett Knowles|Co-founder of BSC &amp; OKR · CEO, PM2 Consulting (USA)|https://jadechung-hub.github.io/balance-map/assets/partner/brett.jpg|m202204205b17d62c98c25|https://jadechung-hub.github.io/balance-map/assets/family/src/brett-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/brett-600.webp 600w|600|672;;GLOBAL HR RESEARCH|Lisbeth Claus|Professor Emerita, Willamette University|https://jadechung-hub.github.io/balance-map/assets/partner/lisbeth.jpg|m20220616e6a430d43c01d|https://jadechung-hub.github.io/balance-map/assets/family/src/lisbeth-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/lisbeth-600.webp 600w|600|672;;HR SERVICES|Erin M. Ellis|HR Services|https://jadechung-hub.github.io/balance-map/assets/partner/erin.jpg|m20220420495f9038f5119|https://jadechung-hub.github.io/balance-map/assets/family/src/erin-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/erin-600.webp 600w|600|672;;EXECUTIVE EDUCATION|Erika Migliaccio|Silicon Valley Executive Education Strategist (USA)|https://jadechung-hub.github.io/balance-map/assets/partner/erika.jpg|m20220420c9cfcc68e87f1|https://jadechung-hub.github.io/balance-map/assets/family/src/erika-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/erika-600.webp 600w|600|672;;ACADEMIA · LEADERSHIP|Grant Hansen|Professor, Cornell University|https://jadechung-hub.github.io/balance-map/assets/partner/grant.jpg|m2022042021461877c3288|https://jadechung-hub.github.io/balance-map/assets/family/src/grant-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/grant-600.webp 600w|600|672;;AGILE ORGANIZATION|Sean Xiao|Agile Organization Development Specialist (China)|https://jadechung-hub.github.io/balance-map/assets/partner/sean.jpg|m2022042011b2ec0663cfd|https://jadechung-hub.github.io/balance-map/assets/family/src/sean-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/sean-600.webp 600w|600|672;;UNCONSCIOUS BIAS|Jimbo Clark|Unconscious Bias Education Specialist (USA)|https://jadechung-hub.github.io/balance-map/assets/partner/jimbo.jpg|m20220420cf93f955c2ab0|https://jadechung-hub.github.io/balance-map/assets/family/src/jimbo-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/jimbo-600.webp 600w|600|672;;GAMIFICATION|James Bishop|Gamification Expert (Hong Kong)|https://jadechung-hub.github.io/balance-map/assets/partner/james.jpg|m20220420888aadb3957e3|https://jadechung-hub.github.io/balance-map/assets/family/src/james-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/james-600.webp 600w|600|672;;LEAN · AI PROJECT|Daniel Tando|Lean &amp; AI Project Expert|https://jadechung-hub.github.io/balance-map/assets/partner/daniel.jpg|m20220420770f1e47887c9|https://jadechung-hub.github.io/balance-map/assets/family/src/daniel-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/daniel-600.webp 600w|600|672;;VISUAL FACILITATION|Tim Hamons|Visual Curation Master|https://jadechung-hub.github.io/balance-map/assets/partner/tim.jpg|m2022042041c19635fa95a|https://jadechung-hub.github.io/balance-map/assets/family/src/tim-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/tim-600.webp 600w|600|672;;THINKING · FACILITATION|Chris Chew|Founder &amp; CEO, ThinkE LLP|https://jadechung-hub.github.io/balance-map/assets/partner/chris.jpg|m202204204322400395a92|https://jadechung-hub.github.io/balance-map/assets/family/src/chris-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/chris-600.webp 600w|600|672;;MIND MAPPING · BUZAN|Eric Cheong|Thinking Buzan Master|https://jadechung-hub.github.io/balance-map/assets/partner/eric.jpg||https://jadechung-hub.github.io/balance-map/assets/family/src/eric-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/eric-600.webp 600w|600|672;;WOMEN&#39;S LEADERSHIP|Kimberly Faith|Women&#39;s Leadership Expert (USA)|https://jadechung-hub.github.io/balance-map/assets/partner/kfaith.jpg|m202204200779cf25d14c4|https://jadechung-hub.github.io/balance-map/assets/family/src/kfaith-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/kfaith-600.webp 600w|600|672;;CO-CREATION|Kimberly Kleiman-Lee|Co-creation Curator (USA)|https://jadechung-hub.github.io/balance-map/assets/partner/kkl.jpg|m2022042075b62199c77d7|https://jadechung-hub.github.io/balance-map/assets/family/src/kkl-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/kkl-600.webp 600w|600|672;;LEADERSHIP · HONG KONG|Lucia Yip|Leadership Expert (Hong Kong)|https://jadechung-hub.github.io/balance-map/assets/partner/lucia.jpg|m20220420fa80eeaedcfc0|https://jadechung-hub.github.io/balance-map/assets/family/src/lucia-400.webp 400w, https://jadechung-hub.github.io/balance-map/assets/family/src/lucia-600.webp 600w|600|672';
var PARENT='m2022042027fcd3603b032';
var G=D.split('##'),PP=G[0].split(';;'),AA=G[1].split(';;'),TT=G[2].split(';;');
function cd(s,kind){
 var p=s.split('|'),n=p[1],alt=n.replace(/<[^>]+>/g,''),cls='rf-c',badge='',pic,sz;
 if(kind===1){cls+=' rf-ai';badge='<span class="rf-b">AI AGENT</span>';}
 if(kind===2){cls+=' rf-pt';badge='<span class="rf-b">GLOBAL PARTNER</span>';}
 sz=(kind===1)?'(max-width:550px) 56px, 84px':'(max-width:550px) calc(100vw - 32px), (max-width:900px) calc(50vw - 28px), 252px';
 var dim=' width="'+(p[6]||600)+'" height="'+(p[7]||672)+'" alt="'+alt+'" loading="lazy" decoding="async"';
 if(p[5]){pic='<picture><source type="image/webp" srcset="'+p[5]+'" sizes="'+sz+'"><img src="'+p[3]+'"'+dim+'></picture>';}
 else{pic='<img src="'+p[3]+'"'+dim+'>';}
 var c=d.createElement('div');
 c.className=cls;
 c.innerHTML=(kind===1)
  ? '<div class="rf-p">'+pic+'</div><div class="rf-i">'+badge+'<div class="rf-r">'+p[0]+'</div><div class="rf-n">'+n+'</div><div class="rf-d">'+(p[2]?p[2]:'\u00a0')+'</div></div>'
  : '<div class="rf-p">'+badge+pic+'</div><div class="rf-i"><div class="rf-r">'+p[0]+'</div><div class="rf-n">'+n+'</div><div class="rf-d">'+(p[2]?p[2]:'\u00a0')+'</div></div>';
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
function grid(){
 var f=d.createDocumentFragment();
 var g=d.createElement('div'),a=[[PP,0],[TT,2]],i,j;
 g.className='rf-g';
 for(i=0;i<a.length;i++)for(j=0;j<a[i][0].length;j++)g.appendChild(cd(a[i][0][j],a[i][1]));
 f.appendChild(g);
 var aw=d.createElement('div'),ah=d.createElement('div'),ag=d.createElement('div');
 aw.className='rf-aiw';
 ah.className='rf-aih';
 ah.innerHTML='<span class="rf-aie">'+H.ai[0]+'</span><span class="rf-ait">'+H.ai[1]+'</span><span class="rf-ais">'+H.ai[2]+'</span>';
 ag.className='rf-g rf-g-ai';
 for(j=0;j<AA.length;j++)ag.appendChild(cd(AA[j],1));
 aw.appendChild(ah);aw.appendChild(ag);f.appendChild(aw);
 return f;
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
 w.appendChild(grid());
 ins.appendChild(w);
 d.documentElement.setAttribute('data-rbx-fam','ok');
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run();
})();
