const nav=document.querySelector('.bottom-nav'),items=[...nav.querySelectorAll('.bottom-item')],beam=nav.querySelector('.bottom-light'),wash=nav.querySelector('.bottom-wash'),field=nav.querySelector('.bottom-light-field'),washGradient=nav.querySelector('#nav-wash'),reflections=items.map(e=>e.querySelector('.icon-reflection')),gradients=items.map(e=>e.querySelector('.reflection-gradient'));
let selected=Math.max(0,items.findIndex(e=>e.classList.contains('is-active'))),width=0,height=66,a=0,b=0,glow=0,raf=0;
const center=i=>width*(i+.5)/items.length;
function draw(){
 const w=Math.max(1,b-a),c=(a+b)/2,y=height-8;
 beam.setAttribute('x',a);beam.setAttribute('y',y);beam.setAttribute('width',w);
 washGradient.setAttribute('cx',c);washGradient.setAttribute('cy',y);washGradient.setAttribute('r',Math.max(58,w*.58+38));wash.setAttribute('opacity',glow);
 reflections.forEach((el,i)=>{
 const x=center(i),near=Math.max(a,Math.min(x,b)),dx=near-x,d=Math.abs(dx);
 const k=Math.exp(-Math.pow(d/42,2));
 gradients[i].setAttribute('cx',12+Math.max(-18,Math.min(18,dx*.85)));
 gradients[i].setAttribute('cy',28);
 el.style.opacity=k;
 });
}
function reset(){cancelAnimationFrame(raf);raf=0;width=nav.clientWidth;height=field.clientHeight||66;field.setAttribute('viewBox','0 0 '+width+' '+height);a=center(selected)-15;b=center(selected)+15;glow=0;draw();}
reset();new ResizeObserver(()=>{if(width!==nav.clientWidth||height!==field.clientHeight)reset();}).observe(nav);
nav.addEventListener('click',e=>{
 const i=items.indexOf(e.target.closest('.bottom-item'));if(i<0||i===selected)return;
 selected=i;items.forEach((el,j)=>{el.classList.toggle('is-active',j===i);if(j===i)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
 cancelAnimationFrame(raf);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){reset();return;}
 const sa=a,sb=b,sg=glow,ta=center(i)-15,tb=center(i)+15,right=ta+15>(a+b)/2,start=performance.now(),clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>1-Math.pow(1-clamp(t),3);
 function frame(now){const t=clamp((now-start)/480),fast=ease(t*1.65),slow=ease((t-.16)/.84);
 a=sa+(ta-sa)*(right?slow:fast);b=sb+(tb-sb)*(right?fast:slow);glow=Math.max(sg*(1-t),Math.pow(Math.sin(Math.PI*t),1.4)*.85);
 if(t===1){a=ta;b=tb;glow=0;raf=0;}draw();if(t<1)raf=requestAnimationFrame(frame);}
 raf=requestAnimationFrame(frame);
});
