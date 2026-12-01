(() => {
  const directory = document.getElementById('ref-directory');
  const controls = document.getElementById('ref-directory-controls');
  const input = document.getElementById('ref-directory-query');
  const status = document.getElementById('ref-directory-status');
  const normalize = value => value.toLocaleLowerCase('ru').replaceAll('ё', 'е');
  const groups = [...directory.querySelectorAll('.ref-directory-group')].map(group => ({
    group,
    entries: [...group.querySelectorAll('[data-keywords]')].map(item => ({
      item,
      keywords: normalize(item.textContent + ' ' + item.dataset.keywords)
    }))
  }));
  const destinations = new Map(groups.flatMap(({ entries }) => entries.map(({ item }) => [
    '#' + item.id,
    item.querySelector('a').href
  ])));

  function openLegacyLink() {
    const destination = destinations.get(location.hash);
    if (destination) location.replace(destination);
  }

  function filter() {
    const term = normalize(input.value).trim();
    const words = term ? term.split(/\s+/) : [];
    let matches = 0;
    for (const { group, entries } of groups) {
      let visible = 0;
      for (const { item, keywords } of entries) {
        const match = words.every(word => keywords.includes(word));
        item.hidden = !match;
        visible += Number(match);
      }
      group.hidden = visible === 0;
      matches += visible;
    }
    status.textContent = term
      ? (matches ? 'Найдено: ' + matches : 'Совпадений нет. Попробуйте другой запрос.')
      : '';
  }

  if (destinations.has(location.hash)) {
    openLegacyLink();
    return;
  }
  window.addEventListener('hashchange', openLegacyLink);
  input.addEventListener('input', filter);
  window.addEventListener('pageshow', filter);
  filter();
  controls.hidden = false;
})();
