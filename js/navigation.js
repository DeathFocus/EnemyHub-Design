const nav=document.getElementById('magneticNav');
const buttons=[...nav.querySelectorAll('.magnetic-item')];
let pos=1,target=1,raf=0,drag=null,suppress=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function draw(){const r=nav.clientWidth*.55;buttons.forEach((b,i)=>{const d=((i-pos+1.5)%3+3)%3-1.5,a=d*.65,z=r*(Math.cos(a)-1);b.style.transform='translate3d('+r*Math.sin(a)+'px,0,'+z+'px) rotateY('+a*180/Math.PI+'deg)';b.style.opacity=String(Math.pow(Math.max(0,Math.cos(a)),2.6));b.style.zIndex=String(Math.round(200+z));const active=Math.abs(d)<.5;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});}
function tick(){pos+=(target-pos)*.19;if(Math.abs(target-pos)<.002){pos=target;raf=0;draw();return}draw();raf=requestAnimationFrame(tick)}
function go(n){target=n;if(reduced.matches){cancelAnimationFrame(raf);raf=0;pos=n;draw()}else if(!raf)raf=requestAnimationFrame(tick)}
nav.addEventListener('click',e=>{const b=e.target.closest('.magnetic-item');if(!b||suppress)return;const i=buttons.indexOf(b);go(pos+(((i-pos+1.5)%3+3)%3-1.5))});
nav.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;cancelAnimationFrame(raf);raf=0;drag={id:e.pointerId,x:e.clientX,y:e.clientY,base:pos,moved:false};suppress=false});
nav.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){drag=null;go(Math.round(pos));return}if(Math.abs(dx)>5&&!drag.moved){drag.moved=true;nav.setPointerCapture(e.pointerId)}if(drag.moved){pos=drag.base-dx/Math.max(40,nav.clientWidth*.32);draw()}});
function end(e){if(!drag||drag.id!==e.pointerId)return;suppress=drag.moved;drag=null;go(Math.round(pos));if(suppress)setTimeout(()=>suppress=false,150)}
nav.addEventListener('pointerup',end);nav.addEventListener('pointercancel',end);nav.addEventListener('lostpointercapture',end);
nav.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(Math.round(target)+(e.key==='ArrowRight'?1:-1))}});
window.addEventListener('resize',draw);draw();
const bottom=document.querySelector('.bottom-nav');bottom.addEventListener('click',e=>{const btn=e.target.closest('.bottom-item');if(!btn)return;const items=[...bottom.querySelectorAll('.bottom-item')];items.forEach(x=>{const active=x===btn;x.classList.toggle('is-active',active);if(active)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});const idx=items.indexOf(btn);bottom.querySelector('.bottom-light').style.left=`${(idx+.5)*100/3}%`;});
