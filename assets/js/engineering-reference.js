import { towerApproach } from './thermal-models.js?v=20261201-wet-bulb';

function setupPipeSearch() {
  const block = document.getElementById('ref-pipe-search');
  const input = document.getElementById('ref-size');
  const status = document.getElementById('ref-size-status');
  const rows = [...document.querySelectorAll('[data-pipe-size]')];
  const tables = [...document.querySelectorAll('#truby .ref-scroll')].map(wrapper => ({
    wrapper,
    rows: [...wrapper.querySelectorAll('[data-pipe-size]')]
  }));

  function filter() {
    const query = input.value.trim().toLowerCase().replace(/^dn\s*/, '').replace(',', '.');
    const active = query !== '';
    const size = Number(query);
    let shown = 0;
    for (const row of rows) {
      const match = !active || row.dataset.pipeSize.split(' ').some(value => Number(value) === size);
      row.hidden = !match;
      shown += Number(match);
    }
    for (const { wrapper, rows: tableRows } of tables) {
      wrapper.hidden = tableRows.every(row => row.hidden);
      const note = wrapper.nextElementSibling;
      if (note?.classList.contains('eng-note')) note.hidden = wrapper.hidden;
    }
    status.textContent = !active ? '' : shown ? 'Найдено строк: ' + shown : 'Совпадений нет. Введите точный DN или наружный диаметр.';
  }

  input.addEventListener('input', filter);
  filter();
  block.hidden = false;
}

function setupClimate() {
  const controls = document.getElementById('ref-climate-controls');
  const region = document.getElementById('ref-region');
  const coverage = document.getElementById('ref-coverage');
  const status = document.getElementById('ref-climate-status');
  const retry = document.getElementById('ref-climate-retry');
  const content = document.getElementById('ref-climate-data');
  const place = document.getElementById('ref-city');
  const rows = document.getElementById('ref-climate-rows');
  const file = new URL('../data/wet-bulb-climate.json?v=era5-1991-2020-1', import.meta.url);
  const number = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const decimal = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
  const formatMonth = new Intl.DateTimeFormat('ru-RU', { month: 'long', timeZone: 'UTC' });
  let data;
  let points;

  function render() {
    const point = points.get(region.value);
    const level = Number(coverage.value);
    const share = (100 - data.coverage[level]) / 100;
    const years = data.years[1] - data.years[0] + 1;
    place.textContent = 'Расчётная точка — ' + point.city + ' · обеспеченность ' + decimal.format(data.coverage[level]) + ' %';
    rows.replaceChildren(...point.months.map((month, index) => {
      const [wet] = month[level];
      const water = wet + towerApproach;
      const hours = Math.round(data.hoursByMonth[index] / years * share);
      const monthName = formatMonth.format(Date.UTC(2020, index));
      const row = document.createElement('tr');
      const heading = document.createElement('th');
      heading.scope = 'row';
      heading.textContent = monthName[0].toLocaleUpperCase('ru') + monthName.slice(1);
      row.append(heading);
      for (const value of [number.format(wet || 0), water > 0 ? number.format(water) : 'Зимний режим', '≈ ' + hours]) {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.append(cell);
      }
      return row;
    }));
  }

  async function load() {
    status.hidden = false;
    status.textContent = 'Загружаем помесячные данные…';
    retry.hidden = true;
    try {
      const response = await fetch(file);
      if (!response.ok) throw new Error('Regional climate request failed');
      data = await response.json();
      const sorted = [...data.regions].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
      points = new Map(sorted.map(point => [point.id, point]));
      region.replaceChildren(...sorted.map(point => new Option(point.name, point.id)));
      coverage.replaceChildren(...data.coverage.map((value, i) => new Option(decimal.format(value) + ' %', i)));
      region.value = '78';
      coverage.value = String(data.coverage.indexOf(98));
      render();
      status.hidden = true;
      controls.hidden = false;
      content.hidden = false;
    } catch {
      status.textContent = 'Помесячная сводка временно недоступна.';
      retry.hidden = false;
    }
  }

  region.addEventListener('change', render);
  coverage.addEventListener('change', render);
  retry.addEventListener('click', load);
  load();
}

if (document.getElementById('ref-pipe-search')) setupPipeSearch();
if (document.getElementById('ref-climate-controls')) setupClimate();
