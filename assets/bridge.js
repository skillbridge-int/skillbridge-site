/* Home page: the book series shown as a moving bridge. Self-contained; all styles are under #sbb. */
(function () {
'use strict';
var root = document.getElementById('sbb');
if (!root) return;
const P = 'assets/bridge/';
const ar = document.documentElement.lang === 'ar';
const T = ar ? {title:'جسر واحد وعشرة كتب',sub:'من كلماتك الأولى إلى النقاش بثقة. اضغط على أي كتاب لترى ما ستتمكن منه.',reg:'التسجيل',biz:'الإنجليزية للأعمال: سلسلة مستقلة من ثلاثة كتب',prep:'قيد الإعداد',can:'بعد هذا المستوى تستطيع أن',play:'تشغيل',pause:'إيقاف',again:'إعادة العرض'}
 : {title:'One bridge, ten books',sub:'From your first words to confident discussion. Tap any book to see what you will be able to do.',reg:'Register',biz:'Business English: a separate three-book series',prep:'In preparation',can:'After this level you can',play:'Play',pause:'Pause',again:'Replay'};
const L=[
['b','Beginner',1,'مبتدئ 1','#CFE6FB','Introduce yourself and your family, tell the time, describe your day and your home, and ask people simple questions.','تعرّف بنفسك وبعائلتك، وتقول الوقت، وتصف يومك وبيتك، وتطرح على الآخرين أسئلة بسيطة.'],
['b','Beginner',2,'مبتدئ 2','#CFE6FB','Buy food and clothes, ask for and give directions, invite a friend, and talk about last weekend and your plans.','تشتري الطعام والملابس، وتسأل عن الطريق وتصفه، وتدعو صديقًا، وتتحدث عن عطلتك الماضية وخططك.'],
['e','Elementary',1,'أساسي 1','#FAD9DB','Manage a trip in English: check in at the airport and the hotel, use a bank, and explain a health problem to a doctor.','تدبّر أمور سفرك بالإنجليزية: تنهي إجراءاتك في المطار والفندق، وتتعامل مع المصرف، وتشرح للطبيب مشكلة صحية.'],
['e','Elementary',2,'أساسي 2','#FAD9DB','Compare homes and cities, tell the story of something that went wrong, and complain politely in a restaurant.','تقارن بين البيوت والمدن، وتروي قصة مشكلة حدثت لك، وتشتكي بلباقة في مطعم.'],
['i','Intermediate',1,'متوسط 1','#CBEBDB','Join a conversation on a familiar subject without preparing, tell a story well, and explain your plans and hopes.','تشارك في حديث عن موضوع مألوف دون تحضير، وتروي قصة بأسلوب جيد، وتشرح خططك وآمالك.'],
['i','Intermediate',2,'متوسط 2','#CBEBDB','Solve problems on a journey, such as a delayed flight or lost luggage, and follow the main points of the news.','تحلّ مشكلات السفر، مثل تأخر رحلة أو ضياع أمتعة، وتتابع أهم ما في الأخبار.'],
['i','Intermediate',3,'متوسط 3','#CBEBDB','Explain step by step how something is done, follow a clear talk, and pass on what people said.','تشرح خطوات عمل شيء ما، وتتابع حديثًا واضحًا، وتنقل ما قاله الآخرون.'],
['u','Upper<br>Intermediate',1,'فوق المتوسط 1','#CBDCF1','Defend your opinion in a debate, follow films and long interviews, and recommend a film without giving away the ending.','تدافع عن رأيك في نقاش، وتتابع الأفلام والمقابلات الطويلة، وترشّح فيلمًا دون أن تكشف نهايته.'],
['u','Upper<br>Intermediate',2,'فوق المتوسط 2','#CBDCF1','Take a full part in a natural conversation with fluent speakers, and read long articles with confidence.','تشارك مشاركة كاملة في حديث طبيعي مع المتقنين، وتقرأ المقالات الطويلة بثقة.'],
['u','Upper<br>Intermediate',3,'فوق المتوسط 3','#CBDCF1','Persuade a group to support your idea, explain a complex subject clearly, and write a well-organised essay.','تقنع مجموعة بفكرتك، وتشرح موضوعًا معقدًا بوضوح، وتكتب مقالًا منظمًا.']];

const css = document.createElement('style'); css.textContent = `
#sbb{color:#fff;padding:44px 0 36px;margin-top:40px;background:#0a1d3c radial-gradient(rgba(255,255,255,.09) 1.2px,transparent 1.5px) 0 0/18px 18px}
#sbb h2,#sbb h3{color:#fff;margin:0}#sbb p{margin:0}
#sbb button{font:inherit;color:inherit;cursor:pointer}
#sbb button:focus-visible,#sbb a:focus-visible{outline:3px solid #ffd27a;outline-offset:3px}
#sbb .sbb-head{text-align:center}
#sbb .sbb-head h2{font-size:clamp(26px,4.4vw,40px)}
#sbb .sbb-head p{color:#b8c6e0;max-width:560px;margin:8px auto 0}
#sbb .sbb-ctl{display:flex;gap:8px;justify-content:center;margin-top:14px}
#sbb .sbb-ctl button{background:transparent;border:1px solid #4d668f;border-radius:999px;padding:4px 16px;font-size:14px}
#sbb .sbb-scene{margin-top:10px;direction:ltr;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}
#sbb .sbb-scene::-webkit-scrollbar{display:none}
#sbb .sbb-stage{position:relative}
#sbb svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
#sbb .arch{fill:none;stroke:#9fc3ee;stroke-width:5;stroke-linecap:round}
#sbb .deck{fill:none;stroke:#9fc3ee;stroke-width:2;opacity:.55}
#sbb .hang{stroke:#9fc3ee;stroke-width:1;opacity:.4}
#sbb .walker{fill:#ffd27a;filter:drop-shadow(0 0 8px #ffb52e)}
#sbb.go .arch,#sbb.go .deck{stroke-dasharray:1 1;animation:sbbdraw 1.6s ease-out both}
@keyframes sbbdraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
#sbb .sbb-book{position:absolute;border:0;background:none;padding:0;transform-origin:50% 100%;opacity:0}
#sbb.go .sbb-book{animation:sbbrise .7s cubic-bezier(.2,.8,.25,1) both;animation-delay:calc(var(--i)*.17s + .3s)}
@keyframes sbbrise{from{opacity:0;transform:translateY(90px) rotate(-9deg)}to{opacity:1;transform:none}}
#sbb .sbb-book .cv{transition:transform .35s,box-shadow .35s}
#sbb .sbb-book.on{z-index:2}
#sbb .sbb-book.on .cv{transform:translateY(-14px) scale(1.13);box-shadow:0 14px 28px rgba(0,0,0,.6),0 0 0 2px #ffd27a}
#sbb .cv{display:block;position:relative;aspect-ratio:794/1123;container-type:inline-size;overflow:hidden;border-radius:2px 5px 5px 2px;box-shadow:0 8px 18px rgba(0,0,0,.45);text-align:left;direction:ltr;color:#fff}
#sbb .cv img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none}
#sbb .cv b,#sbb .cv span{position:absolute}
#sbb .cv .t{left:7cqw;top:6cqw;font-size:8cqw;font-weight:700;line-height:1.05}
#sbb .cv .lv{left:7cqw;bottom:23cqw;font-size:11.5cqw;font-weight:700;line-height:1.02}
#sbb .cv .n{right:6cqw;bottom:33cqw;font-size:34cqw;font-weight:700;line-height:.8}
#sbb .cv .lg{position:absolute;left:6cqw;bottom:2.5cqw;width:17cqw;height:auto}
#sbb .cv .st{right:7cqw;bottom:6cqw;font-size:6.5cqw;font-weight:600;line-height:1.2}
#sbb .cv::after{content:"";position:absolute;inset:0 auto 0 0;width:3.5cqw;background:linear-gradient(90deg,rgba(0,0,0,.45),rgba(255,255,255,.18),transparent)}
#sbb .sbb-card{display:grid;grid-template-columns:170px 1fr;gap:26px;align-items:center;max-width:720px;margin:22px auto 0;padding:22px 0;border-block:1px solid #35507c;min-height:285px}
#sbb .sbb-card .cv{animation:sbbflip .55s ease-out}
@keyframes sbbflip{from{transform:perspective(700px) rotateY(-70deg)}to{transform:none}}
#sbb .sbb-card h3{font-size:24px}
#sbb .sbb-card .cl{color:#b8c6e0;margin-top:6px;font-size:14px}
#sbb .sbb-card .can{font-size:18px;margin-top:4px}
#sbb .sbb-tag{display:inline-block;margin-top:12px;border:1px dashed #ffd27a;color:#ffd27a;border-radius:4px;padding:2px 10px;font-size:13px}
@media(max-width:560px){#sbb .sbb-card{grid-template-columns:104px 1fr;gap:16px;min-height:300px}#sbb .sbb-card h3{font-size:19px}#sbb .sbb-card .can{font-size:15px}}
#sbb .sbb-cta{text-align:center;margin-top:22px}
#sbb .sbb-cta a{display:inline-block;background:#c62f2f;color:#fff;text-decoration:none;border-radius:6px;padding:11px 30px;font-weight:600}
#sbb .sbb-biz{margin-top:46px;text-align:center}
#sbb .sbb-biz h3{font-size:21px}
#sbb .sbb-shelf{display:flex;justify-content:center;gap:clamp(12px,3vw,30px);margin-top:20px;padding-bottom:8px;border-bottom:7px solid #6d7f9f}
#sbb .sbb-shelf img{width:min(26vw,135px);height:auto;border-radius:2px 5px 5px 2px;box-shadow:0 8px 18px rgba(0,0,0,.45);animation:sbbsway 5s ease-in-out infinite;transform-origin:50% 100%}
#sbb .sbb-shelf img:nth-child(2){animation-delay:-1.7s}#sbb .sbb-shelf img:nth-child(3){animation-delay:-3.4s}
@keyframes sbbsway{0%,100%{transform:rotate(0)}50%{transform:rotate(-1.6deg) translateY(-4px)}}
#sbb.paused .sbb-shelf img{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){#sbb *{animation:none!important;transition:none!important}#sbb .sbb-book{opacity:1}}
`; document.head.appendChild(css);
root.innerHTML = `<div class="wrap"><div class="sbb-head"><h2>${T.title}</h2><p>${T.sub}</p><div class="sbb-ctl"><button type="button" data-play></button><button type="button" data-again>${T.again}</button></div></div>
<div class="sbb-scene"><div class="sbb-stage"><svg aria-hidden="true"></svg></div></div>
<div class="sbb-card"></div>
<div class="sbb-cta"><a href="register.html">${T.reg}</a></div>
<div class="sbb-biz"><h3>${T.biz}</h3><div class="sbb-shelf">${[1,2,3].map(n=>`<img src="${P}be${n}.jpg" alt="Business English Book ${n}" loading="lazy">`).join('')}</div><span class="sbb-tag">${T.prep}</span></div></div>`;
const q = s => root.querySelector(s), sc = q('.sbb-scene'), st = q('.sbb-stage'), sv = q('svg'), card = q('.sbb-card');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const STEP = 2600, START = 2400;
let cur = 0, playing = !still, books = [], geo, clock = 0, last = 0, seen = false, raf = 0;
const cover = l => `<span class="cv"><img class="bg" src="${P}${l[0]}.jpg" alt=""><b class="t">SkillBridge<br>English</b><b class="lv" style="${l[0]=='u'?'font-size:9cqw':''}">${l[1]}</b><b class="n" style="color:${l[4]}">${l[2]}</b><img class="lg" src="${P}logo.png" alt=""><span class="st">Student\u2019s Book</span></span>`;
const name = l => l[1].replace('<br>',' ') + ' ' + l[2];
function build(){
 const V=sc.clientWidth,narrow=V<720;
 books.forEach(b=>b.remove());books=[];
 const gap=12,bw=narrow?(V-3*gap)/3.7:Math.min(96,(V-9*gap)/10),bh=bw*1123/794,rise=narrow?110:150;
 const W=narrow?10*bw+9*gap+16:V,x0=(W-10*bw-9*gap)/2,top=40,deck=top+rise+bh+26,z=W-x0;
 const yAt=x=>{const t=Math.max(0,Math.min(1,(x-x0)/(z-x0)));return deck-4*t*(1-t)*(deck-(top+bh+8))};
 geo={V,W,x0,bw,gap,yAt};
 st.style.width=W+'px';st.style.height=deck+18+'px';
 let d='';for(let k=0;k<=80;k++){const x=x0+(z-x0)*k/80;d+=(k?'L':'M')+x.toFixed(1)+' '+yAt(x).toFixed(1)}
 let p=`<path class="deck" pathLength="1" d="M0 ${deck}H${W}"/><path class="arch" pathLength="1" d="${d}"/>`;
 L.forEach((l,i)=>{
  const x=x0+i*(bw+gap),y=yAt(x+bw/2)-bh-8;
  p+=`<line class="hang" x1="${x+bw/2}" x2="${x+bw/2}" y1="${y+bh+8}" y2="${deck}"/>`;
  const b=document.createElement('button');b.type='button';b.className='sbb-book';b.style.cssText=`left:${x}px;top:${y}px;width:${bw}px;--i:${i}`;
  b.innerHTML=cover(l);b.setAttribute('aria-label',ar?l[3]:name(l));
  b.onclick=()=>{playing=false;clock=START+(i+.5)*STEP;show(i);labels();sc.scrollTo({left:x+bw/2-V/2,behavior:still?'auto':'smooth'});place()};
  st.appendChild(b);books[i]=b;
 });
 sv.innerHTML=p+'<circle class="walker" r="7" cx="-50"/>';
}
function show(i){
 cur=i;const l=L[i];books.forEach((b,k)=>b.classList.toggle('on',k==i));
 card.innerHTML=cover(l)+`<div><h3>${ar?l[3]:name(l)}</h3><p class="cl">${T.can}</p><p class="can">${l[ar?6:5]}</p><span class="sbb-tag">${T.prep}</span></div>`;
}
function labels(){ q('[data-play]').textContent=playing?T.pause:T.play; root.classList.toggle('paused',!playing); }
function place(){
 const walk=sv.querySelector('.walker');
 if(!walk||clock<=START)return null;
 const u=((clock-START)/STEP)%10,x=geo.x0+(u-.5)*(geo.bw+geo.gap)+geo.bw/2;
 walk.setAttribute('cx',x);walk.setAttribute('cy',geo.yAt(x));
 return {i:Math.floor(u),x};
}
function tick(now){
 const dt=Math.min(now-last,100);last=now;
 if(playing){
  clock+=dt;const w=place();
  if(w){
   if(w.i!==cur)show(w.i);
   const want=Math.max(0,Math.min(geo.W-geo.V,w.x-geo.V/2));
   sc.scrollLeft+=Math.abs(want-sc.scrollLeft)<2?want-sc.scrollLeft:(want-sc.scrollLeft)*.12;
  }
 }
 raf=requestAnimationFrame(tick);
}
function start(){root.classList.remove('go');void root.offsetWidth;root.classList.add('go');clock=0;playing=!still;sc.scrollLeft=0;const w=sv.querySelector('.walker');if(w)w.setAttribute('cx',-50);show(0);labels()}
const run=on=>{cancelAnimationFrame(raf);if(on){last=performance.now();raf=requestAnimationFrame(tick)}};
q('[data-play]').onclick=()=>{playing=!playing;labels()};
q('[data-again]').onclick=()=>{build();start()};
let tx=0,ty=0;const hold=()=>{if(playing){playing=false;labels()}};
sc.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
sc.addEventListener('touchmove',e=>{const dx=Math.abs(e.touches[0].clientX-tx);if(dx>8&&dx>Math.abs(e.touches[0].clientY-ty))hold()},{passive:true});
sc.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))hold()},{passive:true});
build();show(0);labels();
let lw=sc.clientWidth;
addEventListener('resize',()=>{const w=sc.clientWidth;if(w!=lw){lw=w;build();show(cur);place()}});
/* the books rise when the visitor first reaches them; nothing runs while out of sight */
new IntersectionObserver(es=>{const on=es[0].isIntersecting;if(on&&!seen){seen=true;start()}run(on&&seen)},{threshold:.25}).observe(sc);
})();
