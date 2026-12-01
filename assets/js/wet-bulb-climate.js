import { towerApproach } from './thermal-models.js?v=20261201-wet-bulb';

const number = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const coordinate = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const file = new URL('../data/wet-bulb-climate.json?v=era5-1991-2020-1', import.meta.url);

function temperature(value) {
  return number.format(Math.abs(value) < 0.05 ? 0 : value) + ' °C';
}

function waterTemperature(wet) {
  const water = wet + towerApproach;
  return water > 0 ? temperature(water) : 'Зимний режим';
}

export function setupRegionalClimate(root, showCondition) {
  const region = root.querySelector('[data-wb-region]');
  const month = root.querySelector('[data-wb-month]');
  const coverage = root.querySelector('[data-wb-coverage]');
  const status = root.querySelector('[data-wb-climate-status]');
  const retry = root.querySelector('[data-wb-retry]');
  const content = root.querySelector('[data-wb-climate-content]');
  const table = root.querySelector('[data-wb-monthly-table]');
  const place = root.querySelector('[data-wb-place]');
  const airOutput = root.querySelector('[data-wb-climate-wet]');
  const waterOutput = root.querySelector('[data-wb-climate-water]');
  const hoursOutput = root.querySelector('[data-wb-climate-hours]');
  const peakOutput = root.querySelector('[data-wb-climate-peak]');
  const monthNames = Array.from(month.options, option => option.text);
  const regions = new Map();
  let data;
  let requested = false;
  let activeMode;

  function renderTable(point, monthIndex, coverageIndex) {
    const rows = point.months.map((monthValues, index) => {
      const row = document.createElement('tr');
      row.classList.toggle('wb-month-selected', index === monthIndex);
      const monthName = document.createElement('th');
      monthName.scope = 'row';
      monthName.textContent = monthNames[index];
      row.append(monthName);
      monthValues.forEach(([wet], level) => {
        const cell = document.createElement('td');
        cell.classList.toggle('wb-coverage-selected', index === monthIndex && level === coverageIndex);
        const water = document.createElement('strong');
        water.textContent = waterTemperature(wet);
        const air = document.createElement('small');
        air.textContent = 'Тмт ' + temperature(wet);
        cell.append(water, air);
        row.append(cell);
      });
      return row;
    });
    table.replaceChildren(...rows);
  }

  function render() {
    const point = regions.get(region.value);
    const monthIndex = Number(month.value);
    const coverageIndex = Number(coverage.value);
    const [wet, dry, rh, pressure] = point.months[monthIndex][coverageIndex];
    activeMode = { dry, rh, pressure };
    const typicalHours = data.hoursByMonth[monthIndex] / (data.years[1] - data.years[0] + 1);
    const exceedanceHours = Math.round(typicalHours * (100 - data.coverage[coverageIndex]) / 100);
    const monthlyWet = point.months.map(monthValues => monthValues[coverageIndex][0]);
    const peak = Math.max(...monthlyWet);
    const peakMonth = monthNames[monthlyWet.indexOf(peak)].toLocaleLowerCase('ru-RU');

    place.textContent = 'Расчётная точка ' + point.city + ' · узел ERA5 ' +
      coordinate.format(point.lat) + '° с. ш., ' + coordinate.format(point.lon) + '° в. д.';
    airOutput.textContent = temperature(wet);
    waterOutput.textContent = waterTemperature(wet);
    hoursOutput.textContent = '≈ ' + exceedanceHours + ' ч';
    peakOutput.textContent = 'Самая высокая расчётная Тмт приходится на ' + peakMonth + ' (' + temperature(peak) + ').';
    renderTable(point, monthIndex, coverageIndex);
  }

  async function load() {
    if (requested) return;
    requested = true;
    retry.hidden = true;
    status.hidden = false;
    status.textContent = 'Загружаем климатические данные…';
    try {
      const response = await fetch(file);
      if (!response.ok) throw new Error('Regional data request failed');
      data = await response.json();
      if (data.regions?.length !== 89 || data.coverage?.length !== 4) {
        throw new Error('Incomplete regional climate file');
      }
      const places = [...data.regions].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
      region.replaceChildren(...places.map(point => {
        regions.set(point.id, point);
        return new Option(point.name, point.id, false, point.id === '78');
      }));
      render();
      status.hidden = true;
      content.hidden = false;
    } catch (error) {
      console.warn('Wet-bulb climate reference', error);
      status.textContent = 'Климатические данные не загрузились.';
      retry.hidden = false;
    }
  }

  for (const select of [region, month, coverage]) select.addEventListener('change', render);
  root.querySelector('[data-wb-show-condition]').addEventListener('click', () => showCondition(activeMode));
  retry.addEventListener('click', () => {
    requested = false;
    load();
  });
  return load;
}
