const sheet=document.getElementById('detailSheet');export function openSheet(title){document.getElementById('sheetTitle').textContent=title;sheet.classList.add('open');sheet.setAttribute('aria-hidden','false')}export function closeSheet(){sheet.classList.remove('open');sheet.setAttribute('aria-hidden','true')}
document.getElementById('closeSheet').addEventListener('click',closeSheet);
