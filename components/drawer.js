// Shared drawer controller; configuration comes from the markup.
const scrim = document.getElementById('scrim');
let active = null;
export function closePanel(restore = true) {
  if (!active) return;
  const {panel, trigger} = active;
  active = null;
  scrim.classList.remove('visible');
  panel.classList.remove('open');
  trigger.setAttribute('aria-expanded', 'false');
  if (restore) trigger.focus({preventScroll:true});
  panel.inert = true;
  panel.setAttribute('aria-hidden', 'true');
}
function openPanel(config) {
  if (active === config) return;
  if (active) closePanel(false);
  active = config;
  const {panel, trigger, close} = config;
  panel.inert = false;
  panel.setAttribute('aria-hidden', 'false');
  scrim.classList.add('visible');
  panel.classList.add('open');
  trigger.setAttribute('aria-expanded', 'true');
  // Offscreen translated panels must never scroll the clipped app shell.
  close.focus({preventScroll:true});
}
for (const panel of document.querySelectorAll('.side-drawer[data-side]')) {
  const trigger = document.querySelector('[aria-controls="' + panel.id + '"]');
  const close = panel.querySelector('.drawer-close');
  if (!trigger || !close) continue;
  const config = {panel, trigger, close};
  trigger.addEventListener('click', () => openPanel(config));
  close.addEventListener('click', () => closePanel());
  panel.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); closePanel(); }
    if (e.key !== 'Tab') return;
    const buttons = [...panel.querySelectorAll('button:not(:disabled)')];
    const first = buttons[0], last = buttons.at(-1);
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus({preventScroll:true});
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus({preventScroll:true});
    }
  });
}
scrim.addEventListener('click', () => closePanel());
