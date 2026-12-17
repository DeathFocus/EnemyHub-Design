// One queue and one visible message. Content and countdown are parameters.
const shell = document.querySelector('.app-shell');
const queue = [];
let active = null;
const announcer = document.createElement('div');
announcer.className = 'toast-announcer';
announcer.setAttribute('role','status');
announcer.setAttribute('aria-live','polite');
announcer.setAttribute('aria-atomic','true');
shell.append(announcer);
const icons = {
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  success:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  warning:'<path d="M12 3 2 21h20L12 3Z M12 9v5m0 3h.01"/>',
  error:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/>'
};
export function showToast(message) {
  queue.push({position:'bottom',kind:'info',duration:4000,countdown:false,...message});
  if (!active) next();
}
function next() {
  const m = queue.shift();
  if (!m) return;
  const el = document.createElement('section');
  el.className = 'toast';
  el.dataset.position = m.position === 'top' ? 'top' : 'bottom';
  el.dataset.kind = m.kind;
  el.setAttribute('aria-label','Всплывающее сообщение');
  el.innerHTML = '<svg class="toast-icon" viewBox="0 0 24 24" aria-hidden="true">'+(icons[m.kind]||icons.info)+'</svg><div class="toast-copy"><strong></strong><small></small></div><div class="toast-controls"><button type="button" class="toast-action" hidden></button><button type="button" class="toast-close" aria-label="Закрыть сообщение"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>';
  el.querySelector('strong').textContent = m.title;
  const detail = el.querySelector('small');
  detail.textContent = m.description || '';
  detail.hidden = !m.description;
  const action = el.querySelector('.toast-action');
  if (m.action) {action.hidden = false;action.textContent = m.action.label;action.addEventListener('click',()=>{dismiss();m.action.run();});}
  const close = el.querySelector('.toast-close');
  close.addEventListener('click',()=>dismiss());
  let bar = null;
  if (m.countdown && m.duration > 0) {
    bar = document.createElement('div');bar.className='toast-progress';bar.setAttribute('aria-hidden','true');el.append(bar);
  }
  const state = {el,raf:0,closing:false,last:null,remaining:m.duration,drag:null,hover:false,returnFocus:document.activeElement};
  active = state;
  function tick(now) {
    if (active !== state || state.closing) return;
    if (state.last !== null && !document.hidden && !state.hover && !el.contains(document.activeElement) && !state.drag) state.remaining -= now-state.last;
    state.last = now;
    if (bar) bar.style.transform='scaleX('+Math.max(0,state.remaining/m.duration)+')';
    if (state.remaining <= 0) dismiss(); else state.raf=requestAnimationFrame(tick);
  }
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')state.hover=true;});
  el.addEventListener('pointerleave',()=>{state.hover=false;});
  el.addEventListener('pointerdown', e=>{
    if (!e.isPrimary || e.button !== 0 || e.target.closest('button')) return;
    state.drag={id:e.pointerId,y:e.clientY,dy:0};
    el.setPointerCapture(e.pointerId);
    el.classList.add('is-dragging');
  });
  el.addEventListener('pointermove',e=>{
    if (state.drag?.id !== e.pointerId) return;
    const dy=e.clientY-state.drag.y;
    state.drag.dy=el.dataset.position==='top'?Math.min(0,dy):Math.max(0,dy);
    el.style.setProperty('--toast-drag',state.drag.dy+'px');
  });
  function endDrag(e) {
    if (state.drag?.id!==e.pointerId) return;
    const away=Math.abs(state.drag.dy)>48 && e.type==='pointerup';
    state.drag=null;
    el.classList.remove('is-dragging');
    if (away) dismiss(); else el.style.removeProperty('--toast-drag');
  }
  el.addEventListener('pointerup',endDrag);
  el.addEventListener('pointercancel',endDrag);
  el.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();dismiss();}});
  shell.append(el);
  el.getBoundingClientRect();
  el.classList.add('is-visible');
  announcer.textContent=[m.title,m.description].filter(Boolean).join('. ');
  if (m.duration>0) state.raf=requestAnimationFrame(tick);
}
function dismiss() {
  if (!active || active.closing) return;
  const state=active,el=state.el;
  state.closing=true;
  cancelAnimationFrame(state.raf);
  if (el.contains(document.activeElement)) state.returnFocus?.focus({preventScroll:true});
  el.classList.remove('is-visible','is-dragging');
  el.classList.add('is-leaving');
  el.inert=true;
  let timer;
  function done() {
    if(active!==state)return;
    clearTimeout(timer);
    el.remove();
    active=null;
    announcer.textContent='';
    next();
  }
  el.addEventListener('transitionend',e=>{if(e.target===el && e.propertyName==='opacity')done();});
  timer=setTimeout(done,matchMedia('(prefers-reduced-motion: reduce)').matches?0:280);
}
document.addEventListener('visibilitychange',()=>{if(active)active.last=null;});
