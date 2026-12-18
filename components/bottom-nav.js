const bottom=document.querySelector('.bottom-nav');
const items=[...bottom.querySelectorAll('.bottom-item')];
const light=bottom.querySelector('.bottom-light');
function moveLight(index){light.style.setProperty('--bottom-light-offset',`${index*100}%`);}
moveLight(Math.max(0,items.findIndex(item=>item.classList.contains('is-active'))));
bottom.addEventListener('click',e=>{
  const btn=e.target.closest('.bottom-item');
  if(!btn)return;
  const idx=items.indexOf(btn);
  if(idx<0)return;
  items.forEach(item=>{
    const active=item===btn;
    item.classList.toggle('is-active',active);
    if(active)item.setAttribute('aria-current','page');
    else item.removeAttribute('aria-current');
  });
  moveLight(idx);
});
