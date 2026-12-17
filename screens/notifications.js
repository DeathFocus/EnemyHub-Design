import {showToast} from '../components/toast.js?v=074';
import {closePanel} from '../components/drawer.js?v=074';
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
document.querySelectorAll('[data-toast-demo]').forEach(button=>button.addEventListener('click',()=>{
  closePanel();
  switch(button.dataset.toastDemo){
    case 'banner':
      notices[0].classList.add('unread');notices[0].setAttribute('aria-pressed','false');syncNotices();
      showToast({position:'top',title:'Приглашение в рейд',description:'Цитадель Ледяной Короны',duration:5000,countdown:true,action:{label:'Открыть',run:()=>noticeButton.click()}});
      break;
    case 'success':
      showToast({kind:'success',title:'Вы записаны на сбор'});
      break;
    case 'undo':
      showToast({kind:'warning',title:'Запись отменена',duration:8000,countdown:true,action:{label:'Отменить',run:()=>showToast({kind:'success',title:'Запись восстановлена'})}});
  }
}));
