const notices=[...document.querySelectorAll('[data-notice]')];
const noticeButton=document.getElementById('noticeButton');
const readAll=document.getElementById('noticeReadAll');
function syncNotices(){
  const n=notices.filter(b=>b.classList.contains('unread')).length;
  noticeButton.querySelector('.notification-dot').hidden=!n;
  noticeButton.setAttribute('aria-label',n?'Уведомления, непрочитанных: '+n:'Уведомления, нет непрочитанных');
  readAll.disabled=!n;
}
function markRead(b){b.classList.remove('unread');b.setAttribute('aria-pressed','true');}
notices.forEach(b=>b.addEventListener('click',()=>{markRead(b);syncNotices();}));
readAll.addEventListener('click',()=>{notices.forEach(markRead);syncNotices();document.getElementById('noticeClose').focus({preventScroll:true});});
syncNotices();
