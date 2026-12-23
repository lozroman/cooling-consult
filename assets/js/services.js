/* Локальный поиск по услугам. Сам каталог не зависит от JavaScript. */
(() => {
  const box = document.querySelector('.cc-search');
  if (!box) return;
  const input = box.querySelector('input');
  const status = document.querySelector('.cc-status');
  const empty = document.querySelector('.cc-empty');
  const jumps = document.querySelector('.cc-jumps');
  const normalize = value => value.toLowerCase().replace(/ё/g, 'е').replace(/3д/g,'3d').replace(/[^a-zа-я0-9]+/g,' ').trim();
  const groups = Array.from(document.querySelectorAll('.cc-grid .cc-col'), group => ({
    group,
    rows: Array.from(group.querySelectorAll('li'), el => ({
      el, words: normalize(el.querySelector('.cc-link__name').textContent + ' ' + el.dataset.terms)
    }))
  }));
  function filter() {
    const words = normalize(input.value).split(' ').filter(Boolean);
    let count = 0;
    for (const {group, rows} of groups) {
      let matches = 0;
      for (const {el, words: text} of rows) {
        el.hidden = !words.every(word => text.includes(word));
        if (!el.hidden) matches++;
      }
      group.hidden = matches === 0;
      count += matches;
    }
    empty.hidden = count > 0;
    jumps.hidden = words.length > 0;
    status.textContent = words.length ? 'Найдено услуг — ' + count : '';
  }
  input.addEventListener('input', filter);
  function reset() {input.value = '';filter();}
  empty.querySelector('button').addEventListener('click', () => {reset();input.focus();});
  window.addEventListener('hashchange', () => {if (location.hash) reset();});
  window.addEventListener('pageshow', filter);
  box.hidden = false;
  filter();
})();
