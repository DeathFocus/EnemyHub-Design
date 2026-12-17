const nav=document.getElementById('magneticNav');
const buttons=[...nav.querySelectorAll('.magnetic-item')], count=buttons.length;
let pos=1,target=1,raf=0,drag=null,suppress=false,lastFrame=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const wrap=d=>((d+count/2)%count+count)%count-count/2;
function draw(){const r=nav.clientWidth*.55;buttons.forEach((b,i)=>{const d=wrap(i-pos),a=d*.65,z=r*(Math.cos(a)-1);b.style.transform='translate3d('+r*Math.sin(a)+'px,0,'+z+'px) rotateY('+a*180/Math.PI+'deg)';const edge=Math.max(0,Math.min(1,(count/2-Math.abs(d))/.45));b.style.opacity=String(Math.pow(Math.max(0,Math.cos(a)),2.6)*edge*edge*(3-2*edge));b.style.zIndex=String(Math.round(200+z));const active=Math.abs(d)<.5;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});}
function stop(){cancelAnimationFrame(raf);raf=0;lastFrame=0}
function tick(t){const dt=lastFrame?Math.min(40,t-lastFrame):16.7;lastFrame=t;pos+=(target-pos)*(1-Math.exp(-dt/65));if(Math.abs(target-pos)<.001){pos=target;raf=0;lastFrame=0;draw();return}draw();raf=requestAnimationFrame(tick)}
function go(n){target=Math.round(n);if(reduced.matches){stop();pos=target;draw()}else if(!raf){lastFrame=0;raf=requestAnimationFrame(tick)}}
nav.addEventListener('click',e=>{const b=e.target.closest('.magnetic-item');if(!b||suppress)return;go(pos+wrap(buttons.indexOf(b)-pos))});
nav.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;stop();drag={id:e.pointerId,x:e.clientX,y:e.clientY,base:pos,moved:false,lastX:e.clientX,lastT:e.timeStamp,v:0};suppress=false});
nav.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){drag=null;go(pos);return}if(Math.abs(dx)>5&&!drag.moved){drag.moved=true;nav.setPointerCapture(e.pointerId)}if(drag.moved){const step=Math.max(40,nav.clientWidth*.32),raw=drag.base-dx/step;pos=raw;const dt=e.timeStamp-drag.lastT;if(dt>0){drag.v=.35*drag.v+.65*(drag.lastX-e.clientX)/step/dt;drag.lastX=e.clientX;drag.lastT=e.timeStamp}draw()}});
function end(e){if(!drag||drag.id!==e.pointerId)return;const d=drag;drag=null;suppress=d.moved;const v=e.type==='pointerup'&&e.timeStamp-d.lastT<90?d.v:0;go(pos+(d.moved&&!reduced.matches?Math.max(-.75,Math.min(.75,v*85)):0))}
nav.addEventListener('pointerup',end);nav.addEventListener('pointercancel',end);nav.addEventListener('lostpointercapture',end);
nav.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(Math.round(raf?target:pos)+(e.key==='ArrowRight'?1:-1))}});
window.addEventListener('resize',draw);draw();
const bottom=document.querySelector('.bottom-nav');bottom.addEventListener('click',e=>{const btn=e.target.closest('.bottom-item');if(!btn)return;const items=[...bottom.querySelectorAll('.bottom-item')];items.forEach(x=>{const active=x===btn;x.classList.toggle('is-active',active);if(active)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});const idx=items.indexOf(btn);bottom.querySelector('.bottom-light').style.left=`${(idx+.5)*100/3}%`;});
