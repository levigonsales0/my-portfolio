const $=s=>document.querySelector(s),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
/* The logo in white, then leaves, ice, stone, a balloon and fur. They are renders of our own 3D model:
   `-wide` is for computers and `-phone`, smaller, for phones. Each one loads just before its turn. */
const tall=()=>innerWidth<821,pic=n=>{const s={};const get=()=>{const q=tall()?'phone':'wide';if(!s[q]){s[q]=new Image();s[q].src=`logo/${n}-${q}.webp`}return s[q]};return{img:get,ready:()=>{const i=s[tall()?'phone':'wide'];return i&&i.complete&&i.naturalWidth>0},load:f=>{const i=get();if(f)i.decode().then(f,()=>{})},draw:(x,W)=>place(x,W,get())}};
const place=(x,W,i)=>{if(!i.naturalWidth)return;const phone=tall(),pad=parseFloat(getComputedStyle($('#head')).paddingLeft),top=$('#head').offsetHeight+(phone?8:0),foot=$('#top h1').offsetTop-(phone?26:Math.max(24,innerHeight*.045)),free=foot-top,LH=341;
  let u=(W-2*pad)/946,sy=phone?1:clamp(free/(LH*u),.82,1.14);if(LH*u*sy>free)u=free/(LH*sy);const w=946*u,h=LH*u*sy;x.drawImage(i,(W-w)/2-40*u,top+(free-h)/2-40*u*sy,w+80*u,h+80*u*sy)};
const white=pic('white'),hero=swap($('#logo'),{mask:white.draw,pics:[white,...['leaves','ice','stone','balloon','fur'].map(pic)],font:w=>w<821?7.5:clamp(w/92,12,20),rest:5});white.load(()=>hero.size());
/* "Contact us" is written in code once, the first time you get there, and then it stays. */
const ask=$('#ask'),words=x=>{const s=getComputedStyle(ask),b=$('#code').getBoundingClientRect(),q=ask.getBoundingClientRect();x.font=`${s.fontWeight} ${s.fontSize} "Schibsted Grotesk",system-ui,sans-serif`;x.letterSpacing=s.letterSpacing;x.fillStyle='#f4f2ed';const k=x.measureText(ask.textContent);x.fillText(ask.textContent,q.left-b.left,q.top-b.top+(q.height-k.fontBoundingBoxAscent-k.fontBoundingBoxDescent)/2+k.fontBoundingBoxAscent)},yes=()=>true;
const end=swap($('#code'),{mask:words,pics:[{ready:yes,draw(){}},{ready:yes,draw:words}],font:w=>w<821?6:clamp(w/150,8,13),rest:.15,loop:false});document.documentElement.classList.add('drawn');
let wait=0;const again=()=>{hero.size();end.size()};addEventListener('resize',()=>{cancelAnimationFrame(wait);wait=requestAnimationFrame(again)});document.fonts.load('600 40px "Schibsted Grotesk"').then(again,()=>{});

/* The boxes: everything loads near the screen, rain falls while you can see it, and the other three move one at a time. */
const inside=new Set();let who=0,next=0,hover=null;
const near=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=tiles.find(b=>b.el===e.target);b.load?.();near.unobserve(e.target)}),{rootMargin:'700px'});
const view=new IntersectionObserver(es=>es.forEach(e=>{const b=tiles.find(b=>b.el.contains(e.target)),v=e.intersectionRatio>.55;b.rain?.play(e.isIntersecting);if(v&&!inside.has(b)&&b.first&&!calm){b.first();b.first=null;next=Math.max(next,performance.now()+4200)}v?inside.add(b):inside.delete(b)}),{threshold:[0,.55,.6]});
tiles.forEach(b=>{near.observe(b.el);view.observe(b.el.querySelector('.pic'));b.el.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||calm)return;hover=b;if(b.turn&&b.el.id!=='store'&&performance.now()>(b.busy||0)){b.busy=performance.now()+b.ms;b.turn()}});b.el.addEventListener('pointerleave',()=>{hover=null;next=performance.now()+1600})});
if(!calm)setInterval(()=>{const n=performance.now();if(hover||n<next||document.hidden)return;const l=tiles.filter(b=>b.turn&&inside.has(b)&&n>(b.busy||0));if(!l.length)return;const b=l[who++%l.length];b.busy=n+b.ms;next=n+b.ms+500;b.turn()},300);

/* The note under the work: a messy sentence that puts itself in order when you reach it. */
const note=$('#note');if(!calm){const p=note.querySelector('p'),t=p.textContent.split(' '),M=[[3,9,-14],[9,3,11],[-4,17,-8],[6,7,16],[2,18,9],[7,4,-17],[-3,13,13],[8,20,-11],[3,6,18],[6,15,-15],[-4,5,8],[9,11,-12],[-6,16,14]];
  p.replaceChildren(...t.flatMap((w,i)=>{const b=document.createElement('b'),[x,y,r]=M[i%M.length];b.textContent=w;b.style.cssText=`--i:${i};--x:${x}vw;--y:${y}vh;--r:${r}deg`;return i?[' ',b]:[b]}));note.classList.add('mess');
  const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();setTimeout(()=>note.classList.remove('mess'),350)}},{threshold:.55});o.observe(note)}

document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.hash).scrollIntoView({behavior:calm?'instant':'smooth'});history.replaceState(null,'',a.hash==='#top'?location.pathname+location.search:a.hash)});

/* A link made for one business: ?for=Hill%20Street%20Roofing */
let name='';try{name=(new URLSearchParams(location.search).get('for')??sessionStorage.who??'').trim().slice(0,40);sessionStorage.who=name}catch{}
if(name){$('#hi').textContent=`Hi, ${name}.`;$('#hi').hidden=false;$('#mail').href=`mailto:levigonsales0@gmail.com?subject=${encodeURIComponent('A website for '+name)}`;hero.size()}
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('levigonsales0@gmail.com');b.textContent='Copied'}catch{getSelection().selectAllChildren($('#mail'));b.textContent='Selected'}setTimeout(()=>b.textContent='Copy',2200)};
