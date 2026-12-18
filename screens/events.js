import {openSheet} from "../components/sheet.js?v=073";
import {attachPullRefresh} from "../components/pull-refresh.js?v=090";

function openCard(card,signup=false){
  openSheet(card.querySelector('h2').textContent);
  document.querySelector('.sheet-placeholder').textContent=signup?'Прототип: панель записи или изменения участия.':'Здесь будет подробный экран сбора: состав, роли, готовность и история.';
  const action=document.getElementById('sheetAction');action.textContent=signup?'Продолжить':'Открыть состав';action.dataset.metal=signup&&!card.querySelector('.is-joined')?'green':'graphite';
}
document.querySelectorAll('.event-card').forEach(card=>{
  card.addEventListener('click',e=>{openCard(card,Boolean(e.target.closest('[data-open="signup"]')));});
  card.addEventListener('keydown',e=>{if(e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openCard(card);}});
});document.getElementById('sheetAction').addEventListener('click',()=>{document.querySelector('.sheet-placeholder').textContent='Прототип: здесь будет интерактивный состав рейда с фильтрами ролей и карточками игроков.'});

const list=document.getElementById('content');

// Demo data only: simulate fetching a revised roster, without reloading the document.
let demoRevision=0;
attachPullRefresh(list,{
  refresh:async({signal})=>{
    if(signal.aborted)throw new DOMException('Aborted','AbortError');
    await new Promise((resolve,reject)=>{
      const abort=()=>{clearTimeout(timer);reject(new DOMException('Aborted','AbortError'));};
      const timer=setTimeout(()=>{signal.removeEventListener('abort',abort);resolve();},560);
      signal.addEventListener('abort',abort,{once:true});
    });
    if(signal.aborted)throw new DOMException('Aborted','AbortError');
    const count=list.querySelector('.featured .role-symbol.dps')?.nextElementSibling;
    if(count)count.textContent=(13+(++demoRevision%3))+'/18';
  },
  successMessage:'Демонстрационные сборы обновлены'
});
