(() => {
  'use strict';
  const desktop = document.querySelector('.eng-menu--desk');
  if (desktop) {
    const trigger = desktop.querySelector('summary');
    let openedByHover = false;
    desktop.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !desktop.open) {
        desktop.open = true;
        openedByHover = true;
      }
    });
    desktop.addEventListener('pointerleave', () => {
      if (openedByHover && !desktop.contains(document.activeElement)) desktop.open = false;
      openedByHover = false;
    });
    trigger.addEventListener('click', event => {
      if (openedByHover && desktop.open && event.detail > 0) event.preventDefault();
      openedByHover = false;
    });
    document.addEventListener('pointerdown', event => {
      if (!desktop.contains(event.target)) desktop.open = false;
    });
    desktop.addEventListener('focusout', event => {
      if (event.relatedTarget && !desktop.contains(event.relatedTarget)) desktop.open = false;
    });
  }
  document.querySelectorAll('.eng-menu').forEach(menu => {
    const panel = menu.querySelector('.eng-menu__panel');
    const designLink = panel?.querySelector('a[href="/engineering/design/"]');
    if (designLink) designLink.textContent = 'Проектирование блоков оборотного водоснабжения';

    const templatesHref = '/shablony-dokumentov.html';
    if (panel && !panel.querySelector(`a[href="${templatesHref}"]`)) {
      const templatesLink = document.createElement('a');
      templatesLink.href = templatesHref;
      templatesLink.textContent = 'Шаблоны документов';
      panel.append(templatesLink);
    }

    const trainingHref = '/engineering/training/';
    if (panel && !panel.querySelector(`a[href="${trainingHref}"]`)) {
      const link = document.createElement('a');
      link.href = trainingHref;
      link.textContent = 'Разборные модели для обучения';
      panel.insertBefore(link, panel.querySelector('a[href="/konstruktor-tz.html"]'));
    }

    menu.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !menu.open) return;
      event.stopPropagation();
      const group = event.target.closest('.eng-menu__panel details[open]');
      const closing = group || menu;
      closing.open = false;
      closing.querySelector('summary').focus();
    });
  });

  const scheme = document.querySelector('[data-scheme-builder]');
  if (scheme) {
    const source = document.getElementById('scheme-source');
    const layout = document.getElementById('scheme-layout');
    function redraw() {
      scheme.querySelectorAll('[data-layout]').forEach(figure => {
        figure.hidden = figure.dataset.layout !== layout.value;
        figure.querySelector('[data-source]').textContent = source.value;
        figure.querySelector('title').textContent = source.value + '. ' + layout.selectedOptions[0].textContent;
      });
    }
    scheme.addEventListener('change', redraw);
    redraw();
  }
  const form = document.getElementById('spec-form');
  if (form) {
    const result = document.getElementById('spec-text');
    function renderSpec() {
      const data = new FormData(form);
      const value = key => String(data.get(key) || '').trim() || 'Требуется уточнить';
      result.textContent = [
        'Техническое задание на поставку оборудования',
        'Объект: ' + value('site'),
        'Оборудование: ' + value('equipment'),
        'Расчётный режим и рабочая среда: ' + value('mode'),
        'Границы поставки и состав работ: ' + value('scope'),
        'Требования к документации и приёмке: ' + value('acceptance')
      ].join('\n\n');
    }
    form.addEventListener('input', renderSpec);
    renderSpec();
    form.addEventListener('submit', event => {
      event.preventDefault();
      renderSpec();
      const url = URL.createObjectURL(new Blob(['\uFEFF',result.textContent], {type:'text/plain;charset=utf-8'}));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Tekhnicheskoe_zadanie.txt';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }
})();

// Add the two training models before the catalog and the section search collect their items.
(() => {
  'use strict';
  const catalog = document.querySelector('main.training .train-cards');
  const results = document.querySelector('main [data-search-results] .svc-list');
  const anchor = '/engineering/training/centrifugal-tower/';
  const cardAnchor = catalog?.querySelector('a.train-card[href="' + anchor + '"]');
  const rowAnchor = results?.querySelector('a[data-search-item][href="' + anchor + '"]');
  if (!cardAnchor && !rowAnchor) return;

  const models = [
    { id: 'g-100', title: 'Градирня Г-100', text: 'Два осевых вентилятора. Сравните базовую градирню и вариант на двухметровой раме с площадкой обслуживания.' },
    { id: 'g-60', title: 'Градирня Г-60', text: 'Один осевой вентилятор. Во второй конфигурации можно осмотреть лестницу с площадкой и открыть шкаф управления.' }
  ];
  for (const { id, title, text } of models) {
    const url = '/engineering/training/' + id + '/';
    if (cardAnchor && !catalog.querySelector('a[href="' + url + '"]')) {
      const link = document.createElement('a');
      link.className = 'train-card';
      link.href = url;
      link.dataset.family = 'tower';
      link.setAttribute('aria-labelledby', 'card-' + id);
      const picture = document.createElement('div');
      picture.className = 'train-card__picture';
      const cover = new Image(1004, 540);
      cover.alt = '';
      cover.loading = 'lazy';
      cover.src = '/assets/training/' + id + '/cover.webp';
      picture.append(cover);
      const body = document.createElement('div');
      body.className = 'train-card__body';
      const heading = document.createElement('h2');
      heading.id = 'card-' + id;
      heading.textContent = title;
      const description = document.createElement('p');
      description.textContent = text;
      body.append(heading, description);
      link.append(picture, body);
      cardAnchor.before(link);
    }
    if (rowAnchor && !results.querySelector('a[href="' + url + '"]')) {
      const link = document.createElement('a');
      link.href = url;
      link.className = 'row';
      link.dataset.searchItem = '';
      const label = document.createElement('span');
      const heading = document.createElement('span');
      heading.className = 'row__name';
      heading.textContent = title;
      const description = document.createElement('span');
      description.className = 'row__sub';
      description.textContent = 'Две конфигурации · ' + text;
      label.append(heading, ' ', description);
      const arrow = document.createElement('span');
      arrow.className = 'arr';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';
      link.append(label, arrow);
      rowAnchor.before(link);
    }
  }
})();

