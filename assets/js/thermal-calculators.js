import { showChillerCalculator } from './chiller-calculators.js?v=20261206-chillery';
import { calculators as thermalCalculators } from './thermal-models.js?v=20261201-wet-bulb';
import { plantCalculators } from './plant-calculators.js?v=20261201-wet-bulb';

import { setupWetBulb } from './wet-bulb.js?v=20261201';

const calculators = { ...thermalCalculators, ...plantCalculators };

const app = document.querySelector('.tc-app');
const menu = app.querySelector('.tc-index');
const picker = app.querySelector('#tc-picker');
const articles = new Map([...app.querySelectorAll('.tc-tool')].map(article => [article.id, article]));
const menuLinks = menu ? [...menu.querySelectorAll('a[href^="#"]')] : [];
const movedTools = new Map(
  [...app.querySelectorAll('[data-tc-page]')].map(link => [link.id, link.href])
);
const defaultId = articles.keys().next().value;
const formats = new Map();

function formatNumber(value, digits) {
  if (value !== 0 && Math.abs(value) < 0.5 * 10 ** -digits) {
    return value.toLocaleString('ru-RU', { maximumSignificantDigits: 2 });
  }
  if (!formats.has(digits)) formats.set(digits, new Intl.NumberFormat('ru-RU', { maximumFractionDigits: digits }));
  return formats.get(digits).format(value);
}

function element(tag, className, text) {
  const item = document.createElement(tag);
  item.className = className;
  if (text !== undefined) item.textContent = text;
  return item;
}

function displayResult(area, result) {
  area.classList.toggle('tc-result--invalid', Boolean(result.error));
  if (result.error) {
    area.replaceChildren(
      element('h3', 'tc-result-label', 'Проверьте исходные данные'),
      element('p', 'tc-error', result.error.message)
    );
    return;
  }
  const [main, ...other] = result.rows;
  const value = element('p', 'tc-number');
  value.append(element('strong', '', formatNumber(main.value, main.digits)), element('span', 'tc-main-unit', main.unit));
  const content = [element('h3', 'tc-result-label', main.label), value];
  const total = result.shares?.reduce((sum, part) => sum + part, 0) || 0;
  if (total > 0) {
    const bar = element('div', 'tc-bar');
    bar.setAttribute('aria-hidden', 'true');
    result.shares.forEach((part, i) => {
      const piece = element('span', 'tc-share-' + i);
      piece.style.width = (part / total * 100) + '%';
      bar.append(piece);
    });
    content.push(bar);
  }
  const list = element('dl', 'tc-metrics');
  other.forEach((row, index) => {
    const line = element('div', '');
    const term = element('dt', '', row.label);
    if (total > 0 && index < result.shares.length) {
      term.prepend(element('span', 'tc-key tc-share-' + index));
    }
    const shown = formatNumber(row.value, row.digits) + (row.unit ? ' ' + row.unit : '');
    line.append(term, element('dd', '', shown));
    list.append(line);
  });
  content.push(list);
  if (result.notice) content.push(element('p', 'tc-notice', result.notice));
  if (result.source) {
    const link = element('a', 'tc-source', result.source.label);
    link.href = result.source.url;
    content.push(link);
  }
  area.replaceChildren(...content);
}

function displayTable(holder, data) {
  if (!holder) return;
  holder.hidden = !data;
  if (!data) { holder.replaceChildren(); return; }
  const table = element('table', 'tc-result-table');
  table.createCaption().textContent = data.caption;
  const headings = table.createTHead().insertRow();
  for (const column of data.columns) {
    const cell = element('th', '', column);
    cell.scope = 'col';
    headings.append(cell);
  }
  const body = table.createTBody();
  for (const [label, ...numbers] of data.rows) {
    const row = body.insertRow();
    const title = element('th', '', label);
    title.scope = 'row';
    row.append(title);
    for (const number of numbers) row.insertCell().textContent = formatNumber(number, data.digits);
  }
  holder.replaceChildren(table);
}

function displayWaterBalance(figure, result) {
  const [makeup, evaporation, blowdown, drift] = result.rows ?? [];
  const flows = { evaporation, drift, makeup, blowdown };
  for (const [name, flow] of Object.entries(flows)) {
    const value = figure.querySelector('[data-water-flow="' + name + '"]');
    const arrow = figure.querySelector('[data-water-arrow="' + name + '"]');
    const share = makeup?.value > 0 ? flow.value / makeup.value : 0;
    value.textContent = flow ? formatNumber(flow.value, flow.digits) + ' ' + flow.unit : '—';
    arrow.setAttribute('stroke-width', 2 + 5 * Math.sqrt(share));
    arrow.classList.toggle('tc-water-arrow--inactive', share === 0);
  }
}

function parseEntry(field) {
  if (field.tagName === 'SELECT') return { value: field.value };
  const raw = field.value.trim().replace(/[\u2212]/g, '-');
  const label = field.labels[0].textContent;
  if (!raw) return { error: 'Заполните поле «' + label + '».' };
  // Accept both decimal separators and Russian thousands grouping, including non-breaking spaces.
  if (!/^[+-]?(?:(?:\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+)(?:[.,]\d*)?|[.,]\d+)$/.test(raw)) {
    return { error: 'Введите число в поле «' + label + '». Дробную часть можно отделить запятой или точкой.' };
  }
  const value = Number(raw.replace(/[ \u00a0\u202f]/g, '').replace(',', '.'));
  if (!Number.isFinite(value)) return { error: 'Проверьте число в поле «' + label + '».' };
  const bounds = field.dataset;
  const boundText = n => String(n).replace('.', ',');
  if (bounds.gt !== undefined && value <= Number(bounds.gt)) {
    return { error: 'Значение поля «' + label + '» должно быть больше ' + boundText(bounds.gt) + '.' };
  }
  if (bounds.min !== undefined && value < Number(bounds.min)) {
    return { error: 'Минимальное значение поля «' + label + '» — ' + boundText(bounds.min) + '.' };
  }
  if (bounds.max !== undefined && value > Number(bounds.max)) {
    return { error: 'Максимальное значение поля «' + label + '» — ' + boundText(bounds.max) + '.' };
  }
  if (bounds.integer !== undefined && !Number.isInteger(value)) {
    return { error: 'Для поля «' + label + '» введите целое число.' };
  }
  return { value };
}

function updateMediumFields(article, form) {
  const medium = form.elements.namedItem('medium');
  if (!medium) return;
  const family = medium.selectedOptions[0].dataset.family;
  const customStrength = family === 'glycol' && form.elements.namedItem('strength').value === 'other';
  for (const section of article.querySelectorAll('[data-medium-for]')) {
    const mode = section.dataset.mediumFor;
    const visible = mode === family || mode === medium.value || (mode === 'custom-strength' && customStrength);
    section.hidden = !visible;
    for (const field of section.querySelectorAll('[name]')) field.disabled = !visible;
  }
}

function setupLossRows(article) {
  const form = article.querySelector('form');
  let nextRow = 0;

  form.addEventListener('click', event => {
    const add = event.target.closest('[data-add-loss]');
    if (add) {
      const group = add.closest('[data-loss-group]');
      const row = group.querySelector('template').content.firstElementChild.cloneNode(true);
      const prefix = 'pipe-loss-' + ++nextRow + '-';
      for (const field of row.querySelectorAll('[data-loss-field]')) {
        field.name = field.id = prefix + field.dataset.lossField;
        field.closest('.tc-field').querySelector('label').htmlFor = field.id;
      }
      const type = row.querySelector('[data-loss-field="type"]');
      if (group.dataset.lossGroup === 'fittings') {
        const coefficient = row.querySelector('[data-loss-field="value"]');
        const updateCoefficient = () => {
          coefficient.value = type.selectedOptions[0].dataset.zeta ?? '';
        };
        updateCoefficient();
        type.addEventListener('input', updateCoefficient);
        type.addEventListener('change', updateCoefficient);
      }
      group.querySelector('[data-loss-items]').append(row);
      recalculate(article);
      type.focus();
      return;
    }

    const remove = event.target.closest('[data-remove-loss]');
    if (!remove) return;
    const row = remove.closest('[data-loss-row]');
    const neighbour = row.nextElementSibling ?? row.previousElementSibling;
    const focusTarget = neighbour?.querySelector('select')
      ?? row.closest('[data-loss-group]').querySelector('[data-add-loss]');
    row.remove();
    recalculate(article);
    focusTarget.focus();
  });

  form.addEventListener('reset', () => {
    for (const list of form.querySelectorAll('[data-loss-items]')) list.replaceChildren();
  });
}

function recalculate(article) {
  if (article.hasAttribute('data-chiller')) return showChillerCalculator(article);
  const form = article.querySelector('form');
  const area = article.querySelector('.tc-result');
  updateMediumFields(article, form);
  for (const wrapper of form.querySelectorAll('[data-show-when]')) {
    const show = wrapper.dataset.showWhen.split(';').every(rule => {
      const [name, alternatives] = rule.split('=');
      return alternatives.split('|').includes(form.elements.namedItem(name).value);
    });
    wrapper.hidden = !show;
    wrapper.querySelector('[name]').disabled = !show;
  }
  const values = {};
  let issue;
  for (const field of form.querySelectorAll('[name]')) {
    field.removeAttribute('aria-invalid');
    if (field.disabled) continue;
    const parsed = parseEntry(field);
    if (parsed.error) {
      field.setAttribute('aria-invalid', 'true');
      issue ??= { field: field.name, message: parsed.error };
    } else {
      values[field.name] = parsed.value;
    }
  }
  if (!issue) {
    for (const group of form.querySelectorAll('[data-loss-group]')) {
      values[group.dataset.lossGroup] = [...group.querySelectorAll('[data-loss-row]')].map(row =>
        Object.fromEntries([...row.querySelectorAll('[data-loss-field]')].map(field =>
          [field.dataset.lossField, values[field.name]]
        ))
      );
    }
  }
  let result = issue ? { error: issue } : calculators[article.id](values);
  if (result.rows?.some(row => !Number.isFinite(row.value))) {
    result = { error: { message: 'Числа выходят за пределы вычисления. Проверьте значения и единицы измерения.' } };
  }
  if (result.error?.field) form.elements.namedItem(result.error.field)?.setAttribute('aria-invalid', 'true');
  displayResult(area, result);
  displayTable(article.querySelector('.tc-breakdown'), result.table);
  if (article === wetBulbArticle) updateWetBulb(result.air);
  if (article.id === 'podpitka-gradirni') displayWaterBalance(article.querySelector('.tc-water-balance'), result);
  return result;
}

function activate(id) {
  const active = articles.get(id);
  for (const article of articles.values()) article.hidden = article !== active;
  for (const link of menuLinks) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  if (menu) {
    const group = menuLinks.find(link => link.hash === '#' + id)?.closest('details');
    for (const section of menu.querySelectorAll('details')) section.open = section === group;
  }
  if (picker) picker.value = id;
  recalculate(active);
}

function visit(id, focusTitle) {
  const movedPage = movedTools.get(id);
  if (movedPage) {
    picker.value = app.querySelector('.tc-tool:not([hidden])').id;
    location.assign(movedPage);
    return;
  }
  if (!articles.has(id)) return;
  if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
  activate(id);
  const article = articles.get(id);
  if (focusTitle) article.querySelector('h2').focus({ preventScroll: true });
  const bounds = article.getBoundingClientRect();
  const header = document.querySelector('.site-header').getBoundingClientRect().height;
  if (bounds.top < header || bounds.top > innerHeight - 120) article.scrollIntoView({ block: 'start' });
}

function restoreLocation() {
  const id = location.hash.slice(1);
  const movedPage = movedTools.get(id);
  if (movedPage) location.replace(movedPage);
  else if (articles.has(id)) activate(id);
  else if (!id || !document.getElementById(id)) activate(defaultId);
}

app.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const id = anchor.hash.slice(1);
  if (!articles.has(id)) return;
  event.preventDefault();
  visit(id, true);
});
picker?.addEventListener('change', () => visit(picker.value, false));
function handleFieldChange(event) {
  const field = event.target;
  const article = field.closest('.tc-tool');
  const form = field.closest('.tc-form');
  if (!article || !form || !field.matches('input, select')) return;
  if (field.name === 'basis') form.dataset.manualBasis = 'true';
  const basis = form.elements.namedItem('basis');
  if (field.name === 'medium' && basis && !form.dataset.manualBasis) {
    basis.value = field.selectedOptions[0].dataset.family === 'solid' ? 'mass' : 'volume';
  }
  recalculate(article);
}
app.addEventListener('input', handleFieldChange);
app.addEventListener('change', handleFieldChange);
app.addEventListener('reset', event => {
  const article = event.target.closest('.tc-tool');
  delete event.target.dataset.manualBasis;
  // The browser restores each input's default value after the reset event has finished.
  if (article) setTimeout(() => recalculate(article), 0);
});
app.addEventListener('submit', event => {
  const article = event.target.closest('.tc-tool');
  if (!article) return;
  event.preventDefault();
  const result = recalculate(article);
  if (result.error?.field) {
    const field = event.target.elements.namedItem(result.error.field);
    const group = field.closest('details');
    if (group) group.open = true;
    field.focus();
  } else article.querySelector('.tc-result').focus();
});

const wetBulbArticle = articles.get('mokryy-termometr');
const updateWetBulb = wetBulbArticle
  ? setupWetBulb(wetBulbArticle, () => recalculate(wetBulbArticle))
  : null;
const pipeLossArticle = articles.get('poteri-davleniya');
if (pipeLossArticle) setupLossRows(pipeLossArticle);
for (const article of articles.values()) {
  const fieldset = article.querySelector('fieldset');
  if (fieldset) fieldset.disabled = false;
}
app.classList.add('tc-ready');
const entry = location.hash.slice(1);
const movedPage = movedTools.get(entry);
if (movedPage) location.replace(movedPage);
else activate(articles.has(entry) ? entry : defaultId);
if (articles.has(entry)) requestAnimationFrame(() => articles.get(entry).scrollIntoView({ block: 'start', behavior: 'instant' }));
window.addEventListener('popstate', restoreLocation);
window.addEventListener('hashchange', restoreLocation);
window.addEventListener('pageshow', () => {
  const active = app.querySelector('.tc-tool:not([hidden])');
  if (active) recalculate(active);
});
