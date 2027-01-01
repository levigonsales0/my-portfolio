/* Two wooden shutters over a window, used by the front page and by hotel/.
   First the slats tilt and let the light in, then both sides swing open. */
document.head.insertAdjacentHTML('beforeend',`<style>
.shut{position:absolute;inset:0;perspective:170vmax;overflow:hidden;--w:#35605c;--d:#16302f}
.shut>div{position:absolute;top:-2%;bottom:-2%;width:50.2%;transform-style:preserve-3d;transition:transform 2s cubic-bezier(.6,0,.15,1);display:flex;flex-direction:column;padding:clamp(20px,3.4vmin,44px);will-change:transform}
.shut>div:first-child{left:0;transform-origin:0 50%}.shut>div:last-child{right:0;transform-origin:100% 50%}
.shut>div:before{content:"";position:absolute;inset:0;border:clamp(20px,3.4vmin,44px) solid var(--d);border-color:#1f403e #19373500 #132a29 #1b3a38;border-right-color:#1b3a38;box-shadow:inset 0 0 0 1px #0d1f1e,0 0 60px #0006}
.shut i{flex:1;position:relative;transform-style:preserve-3d}.shut i:before{content:"";position:absolute;inset:-7% 0;background:linear-gradient(#4a7d77,#2c5450 22%,#1d3b39 88%,#0e2221);transform:rotateX(-14deg);transition:transform 1.5s cubic-bezier(.5,0,.2,1) calc(var(--i)*26ms),filter 1.5s calc(var(--i)*26ms);backface-visibility:visible}
.shut.tilt i:before{transform:rotateX(-79deg);filter:brightness(1.5)}.shut.open>div:first-child{transform:rotateY(93deg)}.shut.open>div:last-child{transform:rotateY(-93deg)}
@keyframes air{to{rotate:y var(--a)}}.shut.open>div{--a:-7deg;animation:air 4.5s ease-in-out 2.1s infinite alternate}.shut.open>div:last-child{--a:6deg;animation-duration:5.3s}.shut.still>div{animation:none!important}
.shut.still *,.shut.still i:before{transition:none!important}
</style>`);
const shutters=el=>{el.classList.add('shut');const n=Math.max(11,Math.min(18,Math.round(el.clientHeight/54)||15));el.innerHTML=`<div>${Array.from({length:n},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div>`.repeat(2);let t=[];const stop=()=>{t.forEach(clearTimeout);t=[]};
return{open(wait=500){stop();t=[setTimeout(()=>el.classList.add('tilt'),wait),setTimeout(()=>el.classList.add('open'),wait+1500)]},close(){stop();el.classList.remove('open');t=[setTimeout(()=>el.classList.remove('tilt'),1700)]},shut(){stop();el.classList.add('still');el.classList.remove('open','tilt');el.offsetWidth;el.classList.remove('still')},still(){stop();el.classList.add('still','tilt','open')}}};
