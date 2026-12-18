import {openSheet} from "../components/sheet.js?v=073";

function openCard(card,signup=false){
  openSheet(card.querySelector('h2').textContent);
  document.querySelector('.sheet-placeholder').textContent=signup?'Прототип: панель записи или изменения участия.':'Здесь будет подробный экран сбора: состав, роли, готовность и история.';
  document.getElementById('sheetAction').textContent=signup?'Продолжить':'Открыть состав';
}
document.querySelectorAll('.event-card').forEach(card=>{
  card.addEventListener('click',e=>{openCard(card,Boolean(e.target.closest('[data-open="signup"]')));});
  card.addEventListener('keydown',e=>{if(e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openCard(card);}});
});document.getElementById('sheetAction').addEventListener('click',()=>{document.querySelector('.sheet-placeholder').textContent='Прототип: здесь будет интерактивный состав рейда с фильтрами ролей и карточками игроков.'});document.querySelector('.create-button').addEventListener('click',()=>openSheet('Создание сбора'));

// Keep floating action clear of the currently visible card actions.
const list=document.getElementById('content'),fab=document.querySelector('.create-button');
function avoidOverlap(){const r=fab.getBoundingClientRect();const overlap=[...list.querySelectorAll('.text-action')].some(b=>{const q=b.getBoundingClientRect();return q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top});fab.style.visibility=overlap?'hidden':'visible';}
list.addEventListener('scroll',avoidOverlap,{passive:true});window.addEventListener('resize',avoidOverlap);requestAnimationFrame(avoidOverlap);
