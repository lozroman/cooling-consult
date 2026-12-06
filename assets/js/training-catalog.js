(() => {
  const filters=document.querySelector('[data-filters]');
  if (!filters) return;
  const buttons=[...filters.querySelectorAll('[data-filter]')];
  const items=[...document.querySelectorAll('[data-family]')];
  const pending=document.querySelector('[data-pending]');
  function show(id) {
    buttons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.filter===id)));
    for (const item of items) item.hidden=id!=='all' && item.dataset.family!==id;
    pending.hidden=![...pending.querySelectorAll('[data-family]')].some(item=>!item.hidden);
    document.querySelector('[data-count]').textContent='Карточек оборудования в подборке: '+items.filter(item=>!item.hidden).length+'.';
  }
  for (const button of buttons) button.addEventListener('click',()=>show(button.dataset.filter));
  filters.hidden=false;
})();
