(() => {
  const search = document.querySelector('[data-section-search]');
  if (!search) return;

  const main = search.closest('main');
  const input = search.querySelector('[data-search-input]');
  const clear = search.querySelector('[data-search-clear]');
  const status = search.querySelector('[data-search-status]');
  const results = main.querySelector('[data-search-results]');
  const defaultContent = main.querySelector('[data-search-default]');
  const words = (text) => text.toLowerCase().replace(/ё/g, 'е').match(/[\p{L}\p{N}]+/gu) || [];
  const items = [...main.querySelectorAll('[data-search-item]')].map((node) => ({
    node,
    words: [...new Set(words(node.textContent))],
  }));
  const groups = [...main.querySelectorAll('[data-search-group]')].map((node) => ({
    node,
    items: items.filter((item) => node.contains(item.node)),
  }));
  const plural = new Intl.PluralRules('ru');
  const names = { one: 'материал', few: 'материала', many: 'материалов', other: 'материалов' };

  function forms(word) {
    if (word.length < 5) return [word];
    const stem = word.replace(/(?:ами|ями|ого|ему|ах|ях|ов|ев|ом|ем|ый|ий|ой|ая|яя|ое|ые|ую|юю|[аяеиоуыюь])$/u, '');
    return stem.length >= 4 && stem !== word ? [word, stem] : [word];
  }

  function render() {
    const tokens = words(input.value).map(forms);
    const active = tokens.length > 0;
    let count = 0;
    for (const item of items) {
      const matches = tokens.every((variants) => variants.some((token) =>
        item.words.some((word) => word === token || (token.length >= 3 && word.startsWith(token)))));
      item.node.hidden = !matches;
      if (matches) count += 1;
    }
    for (const group of groups) {
      group.node.hidden = !group.items.some((item) => !item.node.hidden);
    }
    if (results) results.hidden = !active || count === 0;
    if (defaultContent) defaultContent.hidden = active;
    clear.disabled = input.value === '';
    status.textContent = !active ? '' : count
      ? count + ' ' + names[plural.select(count)]
      : 'Ничего не найдено. Попробуйте другой запрос.';
  }

  function reset() {
    input.value = '';
    render();
    input.focus();
  }

  input.addEventListener('input', render);
  input.addEventListener('search', render);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && input.value) {
      event.preventDefault();
      reset();
    }
  });
  clear.addEventListener('click', reset);
  render();
  search.hidden = false;
})();
