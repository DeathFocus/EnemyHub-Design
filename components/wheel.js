const host=document.getElementById('magneticNav');
let lastPosition=null, lightFrame=0;
const beam=document.getElementById('header-horde-beam'),reflection=document.getElementById('header-horde-reflection');
function reflect(position){const previous=lastPosition;lastPosition=position;if(previous===null||!Number.isFinite(position)||Math.abs(position-previous)<.0001||!beam||!reflection||matchMedia('(prefers-reduced-motion: reduce)').matches)return;cancelAnimationFrame(lightFrame);const direction=Math.sign(position-previous),start=performance.now();const initial=Number(reflection.getAttribute('opacity'))||0;const from=Number(beam.getAttribute('cx'))||175;function frame(now){const t=Math.min(1,(now-start)/650);beam.setAttribute('cx',String(from+(175+direction*105-from)*t));reflection.setAttribute('opacity',String(initial*(1-t)+(.55-initial)*Math.sin(Math.PI*t)));if(t<1)lightFrame=requestAnimationFrame(frame);else reflection.setAttribute('opacity','0');}lightFrame=requestAnimationFrame(frame);}
const items=[...host.querySelectorAll('.magnetic-item')].map(b=>b.textContent.trim());
async function mountWheel(){
 const [{default:React,useState,useRef},{createRoot},{useKeenSlider},{useButton}]=await Promise.all([import('react'),import('react-dom/client'),import('keen-slider/react'),import('react-aria')]);
 const h=React.createElement;
 function WheelButton({onPress,...props}){const ref=useRef(null);const {buttonProps}=useButton({onPress},ref);return h('button',{...buttonProps,...props,ref});}
 function Wheel({items,loop=true}){
  const n=items.length,initial=Math.min(1,n-1),[active,setActive]=useState(initial);
  const copies=loop&&n>=3?3:1, labels=Array.from({length:n*copies},(_,i)=>items[i%n]);
  const [ref,api]=useKeenSlider({initial:initial+(copies===3?n:0),loop:loop&&n>=3,mode:'snap',defaultAnimation:{duration:220,easing:t=>1-Math.pow(1-t,3)},renderMode:'custom',slides:{perView:3,origin:'center'},detailsChanged(s){
   const d=s.track.details;if(!d)return;reflect(d.position);const r=s.size*.55;
   s.slides.forEach((el,i)=>{const x=(d.slides[i].distance-1/3)*3,a=x*.65,z=r*(Math.cos(a)-1),fade=Math.max(0,Math.min(1,(1.8-Math.abs(x))/.5));el.style.transform='translate3d('+r*Math.sin(a)+'px,0,'+z+'px) rotateY('+a*180/Math.PI+'deg)';el.style.opacity=String(Math.pow(Math.max(0,Math.cos(a)),2.6)*fade*fade*(3-2*fade));el.style.pointerEvents=Math.abs(x)<1.5?'auto':'none';el.style.visibility=Math.abs(x)<1.8?'visible':'hidden';});
  },slideChanged(s){setActive(s.track.details.rel%n)}});
  if(n<3)return h('div',{className:'wheel-static'},items.map((label,i)=>h('button',{key:i,className:'wheel-label','aria-pressed':active===i,onClick:()=>setActive(i)},label)));
  return h('div',{ref,className:'wheel-track',onKeyDown:e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();api.current?.[e.key==='ArrowLeft'?'prev':'next']();}}},labels.map((label,i)=>h(WheelButton,{key:i,className:'magnetic-item keen-slider__slide',tabIndex:i===((api.current?.track.details?.rel??(initial+n)))?0:-1,'aria-pressed':active===i%n,onPress:()=>api.current?.moveToIdx(i)},label)));
 }
 const mount=document.createElement('div');mount.className='wheel-mount';host.querySelectorAll('.magnetic-item').forEach(b=>b.remove());host.append(mount);createRoot(mount).render(h(Wheel,{items}));
}
mountWheel().catch(e=>{console.error('Wheel initialization failed',e);host.dataset.wheelError='true';});
