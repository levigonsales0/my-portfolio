/* The work, moving. tiles = the four boxes: load() once, turn() does its trick one time. */
const tiles=[];
const hand=(t,tall)=>tall?[.1+.8*t,.52-.05*Math.sin(t*Math.PI*2)]:[.16+.66*t,.5-.07*Math.sin(t*Math.PI*2)],ease=x=>x*x*(3-2*x);

/* Home builder: rain on the window, and somebody wipes the glass. It rains the whole time. */
{const el=document.querySelector('#homes');tiles.push({el,rain:rain(el.querySelector('canvas'),el.querySelector('img'),{wide:[.49,.56,.78],phone:[.345,.6,.66],path:hand})})}

/* Hotel: the wooden shutters close, and open again onto the sea. */
{const el=document.querySelector('#hotel'),S=shutters(el.querySelector('i'));let t=0;S.still();
tiles.push({el,ms:5600,first(){S.shut();S.open(500)},turn(){clearTimeout(t);el.querySelector('.shut').classList.remove('still');S.close();t=setTimeout(()=>S.open(200),3100)}})}

/* Online store: the lid goes down and up. With the mouse, the lid follows your hand. */
{const el=document.querySelector('#store'),L=lidd(el.querySelector('canvas'),'lamp/f/');let id=0;
const go=()=>{const me=++id,t0=performance.now(),f=n=>{if(me!==id)return;const c=(n-t0)/1000;L.to(c<1.7?1-ease(c/1.7):c<2.4?0:c<4.3?ease((c-2.4)/1.9):1);if(c<4.3)requestAnimationFrame(f)};requestAnimationFrame(f)};
tiles.push({el,ms:5200,load(){L.load();L.to(1,true)},turn:go});
el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||calm)return;id++;const r=el.querySelector('.pic').getBoundingClientRect();L.to(1.1-(e.clientY-r.top)/r.height*1.2)});el.addEventListener('pointerleave',()=>{id++;L.to(1)})}

/* Jolibra: 32 photos that change places to answer one color at a time. */
{const wall=document.querySelector('#wall'),C=['red','orange','yellow','green','teal','blue','purple','pink'],P='1515537150121-7826173167da 1621704119480-245869abbed4 1541659240246-a00e49482cad 1516259657995-80d1e36154b5 1696894134220-cfc38c3bf7a1 1628761803192-9a8c0a5162d5 1696894134302-7e124a8bf2e8 1688261433834-8ae224ef3416 1630717285906-29364ffacea0 1695141988189-a235ffa40bbb 1723266623028-ff189f7970c9 1642165081107-dc2bb289cdaf 1659431239528-af921a8655c4 1795385125123-12156576311b 1789933661149-6c5a1514df2d 1653400006147-5e0c57dd9577 1586999334182-5fd48571515c 1508971344143-29b17efc1689 1629604307001-c316ae14c69b 1504168369948-734d612b66c3 1441906363162-903afd0d3d52 1575903690629-a1b0203e2f08 1560260240-c6ef90a163a4 1611794485509-701be5a5d4c5 1628329559503-0b0c32cf8f50 1595562161314-4ed3f3503826 1692699469814-0e978e74922f 1666555876546-bffa5bf534e9 1583402356168-3940feed75d0 1542407976627-76be36bb6045 1547827453-026b26f91802 1545769712-b607a2743068'.split(' ');
const T=P.map((id,i)=>{const e=document.createElement('div'),m=new Image();e.className='ph';m.alt='';m.decoding='async';e.append(m);wall.append(e);return{e,m,id,c:i/4|0,i,x:0,y:0,w:10,h:10,vx:0,vy:0,vw:0,vh:0}}),order=P.map((_,i)=>i).sort((a,b)=>a*13%32-b*13%32);
let pick=-1,on=false,moving=0,last=0,t=0,ready=false;
const place=()=>{const W=wall.clientWidth,H=wall.clientHeight,g=W<480?4:W<760?6:8,tall=W<H;if(!W)return;
  if(pick<0){const n=tall?4:W<330?5:8,rows=Math.ceil(32/n),cw=(W+g)/n,col=Array.from({length:n},(_,k)=>-(k*53%5)/5*H/rows*.55-g);order.forEach((i,k)=>{const q=T[i],c=k%n,h=(H*(n===5?1.75:1.4)+g)/rows*(.78+((k*29)%7)/15);Object.assign(q,{tx:c*cw,ty:col[c],tw:cw-g,th:h-g,z:1});col[c]+=h})}
  else{const B=tall?[[0,0,1,.36],[0,.36,.5,.28],[.5,.36,.5,.28],[0,.64,1,.36]]:pick%2?[[0,0,.42,.56],[.42,0,.58,.56],[0,.56,.64,.44],[.64,.56,.36,.44]]:[[0,0,.6,.5],[.6,0,.4,.62],[0,.5,.6,.5],[.6,.62,.4,.38]];
    for(const q of T){if(q.c===pick){const[x,y,w,h]=B[q.i%4];Object.assign(q,{tx:x*(W+g),ty:y*(H+g),tw:w*(W+g)-g,th:h*(H+g)-g,z:2})}else Object.assign(q,{tx:q.c<pick?-W*.35:W*1.1,tw:W*.22,th:H*.3,z:1})}}
  if(!ready||calm){ready=true;for(const q of T)Object.assign(q,{x:q.tx,y:q.ty,w:q.tw,h:q.th})}
  if(!moving){moving=1;last=performance.now();requestAnimationFrame(run)}};
const run=now=>{const dt=Math.min(.12,Math.max(0,(now-last)/1000)),N=Math.ceil(dt/.008)||1;last=now;let busy=0;for(const q of T){const s=150-q.i%4*16;for(const[k,v,g]of[['x','vx','tx'],['y','vy','ty'],['w','vw','tw'],['h','vh','th']]){for(let n=0;n<N;n++){q[v]+=((q[g]-q[k])*s-q[v]*23)*dt/N;q[k]+=q[v]*dt/N}if(Math.abs(q[g]-q[k])>.3||Math.abs(q[v])>3)busy=1}
  q.e.style.cssText=`z-index:${q.z};width:${q.w.toFixed(1)}px;height:${q.h.toFixed(1)}px;transform:translate3d(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px,0)`}if(busy)requestAnimationFrame(run);else moving=0};
const seq=[5,1,3,0,4,2,6,7];let k=0;
const load=()=>{if(!T[0].m.src){place();for(const q of T)q.m.src=`https://images.unsplash.com/photo-${q.id}?w=560&h=430&fit=crop&q=62&auto=format`}};
tiles.push({el:wall.closest('.tile'),load,ms:4200,turn(){clearTimeout(t);pick=seq[k++%seq.length];place();t=setTimeout(()=>{pick=-1;place()},2500)}});new ResizeObserver(()=>ready&&place()).observe(wall)}
