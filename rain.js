/* Rain on a window, used by the front page and by homes/. The drops are a small simulation
   painted as a map of slopes, and a shader bends the photo behind the glass through them.
   rain(canvas, photo, {wide, phone: [x, y, zoom], path(t, phone): where the hand goes}) */
const rain=(cv,im,o)=>{let on=false,start=()=>{};
(async()=>{
  const gl=!matchMedia('(prefers-reduced-motion: reduce)').matches&&cv.getContext('webgl2',{antialias:false,alpha:false});if(!gl)return cv.remove();
  try{await im.decode()}catch{return cv.remove()}
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o)},pr=gl.createProgram();
  sh(gl.VERTEX_SHADER,`#version 300 es
  out vec2 uv;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;uv=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}`);
  sh(gl.FRAGMENT_SHADER,`#version 300 es
  precision highp float;in vec2 uv;out vec4 o;uniform sampler2D photo,water,hand;uniform vec2 cover,px,mid;uniform float zoom;
  vec3 look(vec2 p,float l){return textureLod(photo,clamp((p-.5)*cover*zoom+mid,.002,.998),l).rgb;}
  void main(){
    vec4 w=texture(water,uv);float a=smoothstep(.42,.58,w.a);vec2 n=(w.rg/max(w.a,.001)-.5)*2.;float deep=w.b/max(w.a,.001);
    vec3 fog=(look(uv,3.)*.5+look(uv+px*6.,2.6)*.25+look(uv-px*6.,2.6)*.25)*1.3+vec3(.014,.022,.026);
    fog=mix(fog,look(uv,0.)*1.12,smoothstep(.06,.62,texture(hand,uv).a));
    vec3 in_=look(uv-n*vec2(.11,.17)*(.5+deep),1.)*1.6;
    in_*=1.-.55*smoothstep(.45,1.15,dot(n,n));
    in_+=vec3(.75,.88,.92)*pow(max(0.,dot(normalize(vec3(-n.x,-n.y,.75)),normalize(vec3(.42,.72,.62)))),26.)*.55;
    float sd=smoothstep(.3,.6,texture(water,uv-px*vec2(0,3.)).a)*(1.-a);
    o=vec4(mix(fog*(1.-sd*.22),in_,a),1);}`);
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return cv.remove();gl.useProgram(pr);const L=n=>gl.getUniformLocation(pr,n);
  const tex=(u,f)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)};
  tex(0,gl.LINEAR_MIPMAP_LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);tex(1,gl.LINEAR);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.uniform1i(L('photo'),0);gl.uniform1i(L('water'),1);tex(2,gl.LINEAR);gl.uniform1i(L('hand'),2);
  // one drop, as slopes: red = left/right, green = up/down, blue = depth
  const N=96,dot=document.createElement('canvas');dot.width=dot.height=N;const dc=dot.getContext('2d'),id=dc.createImageData(N,N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=(x+.5)/N*2-1,v=(y+.5)/N*2-1,r=Math.hypot(u,v);id.data.set([127+u*127,127+v*127,255*Math.sqrt(Math.max(0,1-r*r)),255*Math.max(0,Math.min(1,(1-r)*2.6))],(y*N+x)*4)}
  dc.putImageData(id,0,0);
  const map=document.createElement('canvas'),c=map.getContext('2d'),bead=document.createElement('canvas'),b=bead.getContext('2d'),hand=document.createElement('canvas'),q=hand.getContext('2d'),rnd=(a,z)=>a+Math.random()*(z-a);let W,H,R,drops=[],last=0,was='',at=null,clock=0;
  const tall=()=>cv.clientWidth<cv.clientHeight*.95,put=(k,x,y,r,s=1)=>k.drawImage(dot,x-r,y-r*s,r*2,r*2*s);
  const size=()=>{const d=Math.min(devicePixelRatio||1,innerWidth<820?1.5:1.25),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(!w||was===w+'x'+h)return;was=w+'x'+h;cv.width=w;cv.height=h;gl.viewport(0,0,w,h);
    W=map.width=bead.width=Math.round(w*.75);H=map.height=bead.height=Math.round(h*.75);R=Math.max(.62,Math.min(W,H*1.5)/1000);
    const s=Math.max(w/im.naturalWidth,h/im.naturalHeight);gl.uniform2f(L('cover'),w/im.naturalWidth/s,h/im.naturalHeight/s);const[mx,my,zm]=tall()?o.phone:o.wide;gl.uniform2f(L('mid'),mx,my);gl.uniform1f(L('zoom'),zm);hand.width=Math.round(W/4);hand.height=Math.round(H/4);gl.uniform2f(L('px'),1/w,1/h);
    drops=[];for(let i=0;i<W*H/5200;i++)put(b,rnd(0,W),rnd(0,H),rnd(1.4,4.2)*R);for(let i=0;i<W*H/9000;i++)drops.push({x:rnd(0,W),y:rnd(0,H),r:rnd(4,15)*R,v:0,s:rnd(0,9)});for(let i=0;i<150;i++)step(.045);draw()};
  const draw=()=>{c.clearRect(0,0,W,H);c.drawImage(bead,0,0);for(const d of drops)put(c,d.x,d.y,d.r*(d.v>40?.9:1),1.12+Math.min(.75,d.v/420/R));
    gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,map);gl.activeTexture(gl.TEXTURE2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,hand);gl.drawArrays(gl.TRIANGLES,0,3)};
  let live=0;const frame=now=>{if(!on)return live=0;requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;step(dt);mist(dt);draw()};
  // the hand: wiping the glass takes the drops away, and the mist slowly comes back
  const wipe=(x,y)=>{x*=W;y*=H;const r=H*(tall()?.085:.115);if(!at)at=[x,y];const n=Math.max(1,Math.ceil(Math.hypot(x-at[0],y-at[1])/(r*.25)));
    for(let i=1;i<=n;i++){const X=at[0]+(x-at[0])*i/n,Y=at[1]+(y-at[1])*i/n,g=q.createRadialGradient(X/4,Y/4,0,X/4,Y/4,r/4);g.addColorStop(0,'#000a');g.addColorStop(.7,'#0006');g.addColorStop(1,'#0000');q.fillStyle=g;q.fillRect((X-r)/4,(Y-r)/4,r/2,r/2);
      b.globalCompositeOperation='destination-out';b.beginPath();b.arc(X,Y,r*.8,0,7);b.fill();b.globalCompositeOperation='source-over';drops=drops.filter(d=>Math.hypot(d.x-X,d.y-Y)>r*.8)}at=[x,y]};
  const mist=dt=>{clock+=dt;q.globalCompositeOperation='destination-out';q.fillStyle=`rgba(0,0,0,${Math.min(1,dt*.42)})`;q.fillRect(0,0,hand.width,hand.height);q.globalCompositeOperation='source-over';
    const t=(clock-1.4)%9/1.5;if(clock>1.4&&t>=0&&t<1&&performance.now()-mouse>4000){const e=t<.5?2*t*t:1-2*(1-t)**2,p=o.path(e,tall());wipe(p[0],p[1])}else if(performance.now()-mouse>120)at=null};
  let mouse=-1e9;if(o.touch!==false)addEventListener('pointermove',e=>{if(!on)return;const a=cv.getBoundingClientRect();if(!a.width||e.clientY>a.bottom||(e=>e&&!e.contains(cv))(e.target.closest?.('a,button,input')))return;if(performance.now()-mouse>120)at=null;mouse=performance.now();wipe((e.clientX-a.left)/a.width,(e.clientY-a.top)/a.height)},{passive:true});
  function step(dt){
    for(let i=0;i<W*H*dt/21000;i++)put(b,rnd(0,W),rnd(0,H),rnd(1.2,3.6)*R);
    if(drops.length<W*H/3900&&Math.random()<dt*60)drops.push({x:rnd(0,W),y:rnd(-.05,.9)*H,r:rnd(4,15)*R,v:0,s:rnd(0,9)});
    drops.sort((p,q)=>p.y-q.y);b.globalCompositeOperation='destination-out';
    for(const d of drops){
      if(d.v<.01&&Math.random()<dt*(d.r>11*R?.5:.03))d.v=1;
      if(d.v){d.s-=dt;if(d.s<0){d.goal=Math.random()<.3?10:rnd(90,520)*R;d.s=rnd(.15,.8);d.dx=rnd(-9,9)*R}d.v+=((d.goal||0)-d.v)*dt*4;const m=d.v*dt;d.y+=m;d.x+=(d.dx||0)*dt*Math.min(1,d.v/120);d.t=(d.t||0)+m;
        b.beginPath();b.arc(d.x,d.y-d.r*.3,d.r*1.05,0,7);b.fill();
        if(d.t>d.r*rnd(1.7,4)&&d.r>4*R){d.t=0;const r=d.r*rnd(.18,.42);drops.push({x:d.x+rnd(-.25,.25)*d.r,y:d.y-d.r*1.9,r,v:0,s:9});d.r=Math.sqrt(d.r*d.r-r*r*.55)}}
    }
    b.globalCompositeOperation='source-over';
    for(let i=0;i<drops.length;i++){const d=drops[i];if(d.dead)continue;for(let j=i+1;j<drops.length;j++){const e=drops[j];if(e.y-d.y>d.r+e.r+2)break;if(e.dead||(d.y<e.y&&!d.v&&!e.v))continue;if(Math.hypot(d.x-e.x,(d.y-e.y)*.8)<(d.r+e.r)*.62){const[g,s]=d.r>e.r?[d,e]:[e,d];g.r=Math.min(20*R,Math.sqrt(g.r*g.r+s.r*s.r*.7));g.v=Math.max(g.v,s.v,g.r>9*R?30:0);g.goal=g.goal||120*R;s.dead=1;if(s===d)break}}}
    drops=drops.filter(d=>!d.dead&&d.y<H+40&&d.r>.8)}
  size();new ResizeObserver(size).observe(cv);
  start=()=>{if(!live){live=1;last=performance.now();requestAnimationFrame(frame)}};if(on)start();
})();
return{play(v){if(v&&!on){on=v;start()}on=v}}};
