// Shared drawer controller; configuration comes from the markup.
const scrim = document.getElementById('scrim');
let active = null;
function closePanel(restore = true) {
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

document.querySelectorAll('[data-drawer-section]').forEach(b=>b.addEventListener('click',()=>{document.getElementById('drawerFeedback').textContent=b.dataset.drawerSection+' — экран пока не разработан.'}));const notices=[...document.querySelectorAll('[data-notice]')],noticeButton=document.getElementById('noticeButton'),readAll=document.getElementById('noticeReadAll');function syncNotices(){const n=notices.filter(b=>b.classList.contains('unread')).length;noticeButton.querySelector('.notification-dot').hidden=!n;noticeButton.setAttribute('aria-label',n?'Уведомления, непрочитанных: '+n:'Уведомления, нет непрочитанных');readAll.disabled=!n}function markRead(b){b.classList.remove('unread');b.setAttribute('aria-pressed','true')}notices.forEach(b=>b.addEventListener('click',()=>{markRead(b);syncNotices()}));readAll.addEventListener('click',()=>{notices.forEach(markRead);syncNotices();document.getElementById('noticeClose').focus({preventScroll:true})});syncNotices();
const sheet=document.getElementById('detailSheet');function openSheet(title){document.getElementById('sheetTitle').textContent=title;sheet.classList.add('open');sheet.setAttribute('aria-hidden','false')}function closeSheet(){sheet.classList.remove('open');sheet.setAttribute('aria-hidden','true')}document.querySelectorAll('[data-open]').forEach(btn=>btn.addEventListener('click',()=>openSheet(btn.closest('.event-card').querySelector('h2').textContent)));document.getElementById('closeSheet').addEventListener('click',closeSheet);document.getElementById('sheetAction').addEventListener('click',()=>{document.querySelector('.sheet-placeholder').textContent='Прототип: здесь будет интерактивный состав рейда с фильтрами ролей и карточками игроков.'});document.querySelector('.create-button').addEventListener('click',()=>openSheet('Создание сбора'));


