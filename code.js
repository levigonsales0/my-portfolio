/* One picture turns into the next one through code: every cell of the shape shows a letter of
   a real "Hello, world!" for a moment. Between changes nothing moves and nothing is drawn.
   swap(canvas, {mask, pics, font, rest, loop}): mask and pics[i] draw on a 2d canvas; pics[i].ready() says when. */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const HELLO=['print("Hello, world!")','console.log("Hello, world!");','<h1>Hello, world!</h1>','echo "Hello, world!"','printf("Hello, world!\\n");','fmt.Println("Hello, world!")','System.out.println("Hello, world!");','puts "Hello, world!"','std::cout << "Hello, world!";','SELECT \'Hello, world!\';','println!("Hello, world!");','Console.WriteLine("Hello, world!");'];
const swap=(cv,{mask,pics,font,rest=5,loop=true,start=0})=>{
const gl=calm?null:cv.getContext('webgl2',{antialias:false,alpha:false}),INK='#0b0b0c';
let W=0,H=0,d=1,cur=start,nxt=start,k=0,t=0,on=false,raf=0,last=0,ahead=false;
const paper=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle=INK;x.fillRect(0,0,W,H);x.scale(d,d);return x};
const paint=f=>{const x=paper();f(x,W/d,H/d);return x.canvas},dims=()=>{d=Math.min(devicePixelRatio||1,2);W=cv.width=Math.max(1,Math.round(cv.clientWidth*d));H=cv.height=Math.max(1,Math.round(cv.clientHeight*d))};
if(!gl){const c=cv.getContext('2d'),i=calm?1:start,size=()=>{dims();c.drawImage(paint(pics[i].ready()?pics[i].draw:pics[start].draw),0,0)};pics[i].load?.(size);size();return{size}}
const pr=gl.createProgram(),sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o)};
sh(gl.VERTEX_SHADER,`#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0,1);}`);
sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;precision highp int;out vec4 o;
uniform sampler2D now,next,shape,signs;uniform highp usampler2D text;uniform vec2 size;uniform ivec2 cell;uniform float k,lod;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y),uv=p/size;ivec2 c=ivec2(p)/cell,q=ivec2(p)-c*cell;vec2 m=(vec2(c)+.5)*vec2(cell)/size;
  float L=k*2.05-m.x*.85-h(vec2(c))*.14;                                     // 0 to 1: this cell is code
  if(L<=0.){o=vec4(textureLod(now,uv,0.).rgb,1);return;}
  if(L>=1.){o=vec4(textureLod(next,uv,0.).rgb,1);return;}
  ivec2 T=textureSize(text,0);uint ch=texelFetch(text,ivec2(c.x%T.x,c.y%T.y),0).r;int g=int(ch)-32;
  float ink=texelFetch(signs,ivec2((g%16)*cell.x+q.x,(g/16)*cell.y+q.y),0).r,in_=smoothstep(.3,.5,textureLod(shape,m,lod).r);
  vec3 C=mix(textureLod(now,m,lod).rgb,textureLod(next,m,lod).rgb,smoothstep(.3,.7,L));float v=max(C.r,max(C.g,C.b));C=C/max(v,.05)*max(v,.82);
  if(L<.05)ink=1.;                                                            // the cursor goes first
  o=vec4(mix(vec3(.043,.043,.047),C,ink*in_),1);}`);
gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))console.warn(gl.getProgramInfoLog(pr));gl.useProgram(pr);const U=n=>gl.getUniformLocation(pr,n);
const tex=(u,mip)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);[[gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.NEAREST],[gl.TEXTURE_MAG_FILTER,mip?gl.LINEAR:gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(([a,b])=>gl.texParameteri(gl.TEXTURE_2D,a,b));return t};
let A=tex(0,1),B=tex(1,1);tex(2,1);tex(3);tex(4);['now','next','shape','signs','text'].forEach((n,i)=>gl.uniform1i(U(n),i));gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
const put=(u,t,c)=>{gl.activeTexture(gl.TEXTURE0+u);if(t)gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D)};
const TW=240,rows=Array.from({length:HELLO.length},(_,r)=>{let s='';for(let i=r*5;s.length<TW;i++)s+=HELLO[i%HELLO.length]+'  ';return s.slice(0,TW)}).join('');gl.activeTexture(gl.TEXTURE4);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8UI,TW,HELLO.length,0,gl.RED_INTEGER,gl.UNSIGNED_BYTE,Uint8Array.from(rows,c=>c.charCodeAt(0)));
const draw=()=>{gl.uniform1f(U('k'),k);gl.drawArrays(gl.TRIANGLES,0,3)};
const size=()=>{dims();gl.viewport(0,0,W,H);put(2,null,paint(mask));put(0,A,paint(pics[cur].draw));if(ahead)put(1,B,paint(pics[nxt].draw));
  const fs=font(W/d)*d,w=Math.round(fs*.61),h=Math.round(fs*1.12),f=document.createElement('canvas'),c=f.getContext('2d');f.width=w*16;f.height=h*6;c.fillStyle='#000';c.fillRect(0,0,f.width,f.height);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=`700 ${fs}px ui-monospace,Menlo,Consolas,"Roboto Mono",monospace`;
  for(let i=0;i<95;i++)c.fillText(String.fromCharCode(32+i),(i%16+.5)*w,((i>>4)+.54)*h);gl.activeTexture(gl.TEXTURE3);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,f);gl.uniform2f(U('size'),W,H);gl.uniform2i(U('cell'),w,h);gl.uniform1f(U('lod'),Math.log2(w)-.5);draw()};
const frame=n=>{raf=0;if(!on)return;const s=Math.min(.05,(n-last)/1000);last=n;
  if(k>0){k+=s/2.3;if(k>=1){cur=nxt;[A,B]=[B,A];gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,A);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,B);k=0;t=0;ahead=false}draw()}
  else{t+=s;if(!loop&&cur===pics.length-1)return;if(!ahead){nxt=(cur+1)%pics.length;const p=pics[nxt];if(p.ready()){put(1,B,paint(p.draw));ahead=true}else p.load?.()}else if(t>(cur===start&&loop?Math.min(rest,2):rest))k=.0001}
  raf=requestAnimationFrame(frame)};
size();new IntersectionObserver(e=>{on=e.at(-1).isIntersecting;if(on&&!raf){last=performance.now();raf=requestAnimationFrame(frame)}},{threshold:.35}).observe(cv.parentElement);return{size}};
