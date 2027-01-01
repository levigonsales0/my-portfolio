/* The lamp opening, used by the front page and by lamp/. The pictures are renders of our own
   3D model; between two of them the canvas blends, so the lid moves without steps. When it stops, it stops on a whole picture. */
const lidd=(cv,base)=>{const c=cv.getContext('2d'),sets={w:24,p:16};let set='',L=[],v=0,want=0,run=0,last=0,rest=0;
const load=()=>{const s=cv.clientWidth<cv.clientHeight*.8?'p':'w';if(s===set)return;set=s;L=Array.from({length:sets[s]},(_,i)=>{const m=new Image();m.src=`${base}${s}${String(i).padStart(2,'0')}.webp`;m.onload=()=>paint();return m})};
const ok=m=>m&&m.complete&&m.naturalWidth,near=i=>{for(let d=0;d<L.length;d++){if(ok(L[i-d]))return L[i-d];if(ok(L[i+d]))return L[i+d]}};
const put=(m,a)=>{const k=Math.max(cv.width/m.naturalWidth,cv.height/m.naturalHeight),w=m.naturalWidth*k,h=m.naturalHeight*k;c.globalAlpha=a;c.drawImage(m,(cv.width-w)/2,(cv.height-h)*.5,w,h)};
const paint=()=>{const f=v*(L.length-1),i=Math.min(L.length-1,Math.floor(f)),a=near(i),b=L[i+1];if(!a)return;put(a,1);if(f>i&&ok(b)&&a===L[i])put(b,f-i)};
const size=()=>{const d=Math.min(devicePixelRatio||1,1.5),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(!w||(cv.width===w&&cv.height===h))return;cv.width=w;cv.height=h;if(set)load();paint()};
const go=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;v+=(want-v)*(1-Math.exp(-dt*7));if(Math.abs(want-v)<.0008){v=want;run=0}else run=requestAnimationFrame(go);paint()};
new ResizeObserver(size).observe(cv);size();
return{load(){size();load()},to(n,now){const was=want;want=Math.max(0,Math.min(1,n));if(was!==want||now){clearTimeout(rest);rest=setTimeout(()=>{want=Math.round(want*(L.length-1))/(L.length-1);if(!run&&v!==want){last=performance.now();run=requestAnimationFrame(go)}},140)}if(now){v=want;paint()}else if(!run&&v!==want){last=performance.now();run=requestAnimationFrame(go)}},get at(){return v}}};
