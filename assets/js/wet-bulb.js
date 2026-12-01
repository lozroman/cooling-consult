import { airEnthalpy, humidityRatio, saturationPressure } from './thermal-models.js?v=20261201-wet-bulb';
import { setupRegionalClimate } from './wet-bulb-climate.js?v=20261201';

const vapourEnthalpyAtZero = 2.501; // kJ per gram of water.
const formLimits = { dryMin: -65, dryMax: 60 };
const number = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const humidityLevels = [10, 20, 30, 40, 50, 60, 70, 80, 90];

function valueAndUnit(value, unit) {
  return value == null ? '—' : number.format(Math.abs(value) < 0.05 ? 0 : value) + ' ' + unit;
}

function clamp(value, lower, upper) {
  return Math.min(upper, Math.max(lower, value));
}

function visibleRange(state) {
  if (!state) return { min: -10, max: 40, humidity: 30 };
  const lower = Math.min(state.dry, state.wet, state.dew ?? state.wet);
  const contact = dAt(state.wet, 100, state.pressure);
  if (state.dry < 5) {
    const max = Math.ceil((state.dry + 16) / 10) * 10;
    const min = Math.max(-100, Math.min(max - 30, Math.floor((lower - 4) / 10) * 10));
    const limit = Math.max(.25, contact * 1.4, dAt(max, 65, state.pressure));
    const step = limit < 1 ? .25 : 1;
    return { min, max, humidity: Math.ceil(limit / step) * step };
  }
  return {
    min: clamp(Math.floor((lower - 3) / 10) * 10, -100, -10),
    max: Math.max(40, Math.ceil((state.dry + 5) / 10) * 10),
    humidity: Math.max(30, Math.ceil((contact + 3) / 10) * 10)
  };
}

function layoutFor(width, range) {
  const height = width < 550 ? 375 : clamp(Math.round(.57 * width), 385, 500);
  const left = 62;
  const right = width - 18;
  const top = 23;
  const bottom = height - 57;
  const min = 1.006 * range.min;
  // A shear gives the Mollier i–d coordinates. The left scale is i at d = 0.
  const max = airEnthalpy(range.max, range.humidity) - vapourEnthalpyAtZero * range.humidity;
  const dx = (right - left) / range.humidity;
  const dy = (bottom - top) / (max - min);
  const map = (d, i) => [left + d * dx, bottom - (i - vapourEnthalpyAtZero * d - min) * dy];
  return { width, height, left, right, top, bottom, min, max, dx, dy, range, map };
}

function dAt(temperature, percent, pressure) {
  return 1000 * humidityRatio(saturationPressure(temperature) * percent / 100, pressure);
}

function line(t1, t2, step) {
  const values = [];
  for (let t = Math.ceil(t1 / step) * step; t <= t2; t += step) values.push(t);
  return values;
}

function rhCurve(layout, percent, pressure) {
  const start = Math.max(-100, layout.range.min - 10);
  const end = Math.min(78, layout.range.max + 10);
  return line(start, end, .5).map(temperature => {
    const d = dAt(temperature, percent, pressure);
    return layout.map(d, airEnthalpy(temperature, d));
  });
}

function path(points) {
  return 'M' + points.map(point => point.map(value => value.toFixed(1)).join(',')).join('L');
}

function stroke(points, style, extra = '') {
  return `<path class="wb-chart-line wb-line--${style} ${extra}" d="${path(points)}"/>`;
}

function label(x, y, value, type, align = 'start') {
  return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${align}" class="${type}">${value}</text>`;
}

function inside(layout, x, y, margin = 0) {
  return x >= layout.left + margin && x <= layout.right - margin
    && y >= layout.top + margin && y <= layout.bottom - margin;
}

function wetContact(wet, pressure) {
  const d = dAt(wet, 100, pressure);
  return { d, i: airEnthalpy(wet, d) };
}

function baseChart(layout, pressure, enabled) {
  const { left, right, top, bottom, width, height, min, max, range, map } = layout;
  const saturation = rhCurve(layout, 100, pressure);
  const first = saturation[0];
  const last = saturation.at(-1);
  const allowed = path([[left, first[1]], ...saturation, [left, last[1]]]) + 'Z';
  const defs = `<clipPath id="wb-bounds"><rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}"/></clipPath>
    <clipPath id="wb-valid-air"><path d="${allowed}"/></clipPath>`;
  const curves = [];
  const text = [];
  const gridStep = range.humidity <= 1 ? .1 : range.humidity <= 4 ? .5 : range.humidity <= 15 ? 1 : 5;
  const dStep = Math.ceil(range.humidity / (width < 515 ? 7 : 12) / gridStep) * gridStep;
  const humidityFormat = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
  const iStep = max - min > 85 ? 20 : 10;

  for (const d of line(0, range.humidity, dStep)) {
    const x = map(d, min)[0];
    text.push(label(x, bottom + 19, humidityFormat.format(d), 'wb-tick', 'middle'));
    if (enabled.has('humidity')) curves.push(stroke([[x, top], [x, bottom]], 'humidity', 'wb-grid-line'));
  }
  for (const i of line(min, max + vapourEnthalpyAtZero * range.humidity, iStep)) {
    const atLeft = map(0, i);
    if (i <= max) text.push(label(left - 8, atLeft[1] + 4, i, 'wb-tick', 'end'));
    if (enabled.has('enthalpy')) curves.push(stroke([atLeft, map(range.humidity, i)], 'enthalpy', 'wb-grid-line'));
  }

  if (enabled.has('dry')) {
    const step = range.max - range.min > 65 || width < 530 ? 10 : 5;
    for (const dry of line(range.min, range.max, step)) {
      const d = Math.min(range.humidity, dAt(dry, 100, pressure));
      const from = map(0, airEnthalpy(dry, 0));
      const to = map(d, airEnthalpy(dry, d));
      curves.push(stroke([from, to], 'dry', 'wb-grid-line'));
      if (to[0] - left > 20 && inside(layout, left + 14, from[1], 6)) {
        text.push(label(left + 4, from[1] - 3, dry + '°', 'wb-line-label wb-line--dry'));
      }
    }
  }

  const humidityLabels = [];
  if (enabled.has('wet')) {
    const step = range.max - range.min > 80 || width < 520 ? 10 : 5;
    for (const wet of line(range.min, range.max, step)) {
      const { d, i } = wetContact(wet, pressure);
      // The heat balance is linear in (d, i) for any fixed wet-bulb temperature.
      const condensate = wet < 0 ? -329 + 2.1 * wet : 4.186 * wet;
      const iAtDryAir = i - condensate * d / 1000;
      const endpoint = map(d, i);
      curves.push(stroke([map(0, iAtDryAir), endpoint], 'wet', 'wb-grid-line'));
      const labelD = Math.min(.52 * d, .86 * range.humidity);
      const [x, y] = map(labelD, iAtDryAir + condensate * labelD / 1000);
      if (inside(layout, x, y, 34)) text.push(label(x, y + 10, wet + '°', 'wb-line-label wb-line--wet'));
    }
  }

  for (const rh of [100, ...humidityLevels]) {
    if (rh < 100 && !enabled.has('rh')) continue;
    const points = rh === 100 ? saturation : rhCurve(layout, rh, pressure);
    if (rh < 100) curves.push(stroke(points, 'rh', 'wb-grid-line'));
    if (width < 550 && rh % 20 !== 0) continue;
    const candidate = points.findLast(([x, y]) =>
      inside(layout, x, y, 17) && humidityLabels.every(([a, b]) => Math.hypot(x - a, y - b) >= 29));
    if (candidate) {
      humidityLabels.push(candidate);
      text.push(label(candidate[0] - 2, candidate[1] - 3, rh + '%', 'wb-line-label wb-line--rh', 'end'));
    }
  }
  const axes = `<path class="wb-axis" fill="none" d="M${left},${top}V${bottom}H${right}"/>
    <text class="wb-axis-title" transform="translate(17 ${(top + bottom) / 2}) rotate(-90)" text-anchor="middle">i, кДж/кг сух. воздуха</text>`
    + label((left + right) / 2, height - 11, 'd, г/кг сух. воздуха', 'wb-axis-title', 'middle');
  const grid = `<g clip-path="url(#wb-bounds)">
    <rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}" fill="#f3f6fa"/>
    <path d="${allowed}" fill="#fff"/><g clip-path="url(#wb-valid-air)">${curves.join('')}</g>
    ${stroke(saturation, 'saturation')}</g>${axes}${text.join('')}`;
  return { defs, grid };
}

function selectedState(layout, air, enabled) {
  if (!air) return '';
  const { humidity: d, enthalpy: i, dry, rh, wet, pressure } = air;
  const { left, right, top, bottom, range, map } = layout;
  const [x, y] = map(d, i);
  const contact = wetContact(wet, pressure);
  const saturated = map(contact.d, contact.i);
  const lines = [];
  if (enabled.has('humidity')) lines.push(stroke([[x, y], [x, bottom]], 'humidity', 'wb-state-line'));
  if (enabled.has('enthalpy')) lines.push(stroke([map(0, i), map(range.humidity, i)], 'enthalpy', 'wb-state-line'));
  if (enabled.has('dry')) lines.push(stroke([map(0, airEnthalpy(dry, 0)), [x, y]], 'dry', 'wb-state-line'));
  if (enabled.has('rh') && rh > 0 && rh < 100) lines.push(stroke(rhCurve(layout, rh, pressure), 'rh', 'wb-state-line'));
  let wetMarker = '';
  if (enabled.has('wet')) {
    lines.push(stroke([[x, y], saturated], 'wet', 'wb-state-line'));
    const [sx, sy] = saturated;
    if (inside(layout, sx, sy)) {
      const labelX = clamp(sx + 9, left + 6, right - 94);
      const labelY = clamp(sy + 22, top + 16, bottom - 8);
      wetMarker = `<circle cx="${sx}" cy="${sy}" r="4.3" class="wb-contact-point"/>`
        + label(labelX, labelY, 'Тмт ' + valueAndUnit(wet, '°C'), 'wb-line-label wb-wet-label');
    }
  }
  return `<g clip-path="url(#wb-bounds)">
    <g clip-path="url(#wb-valid-air)">${lines.join('')}</g>
    ${wetMarker}<circle class="wb-point" cx="${x}" cy="${y}" r="5.8"/>
    </g>`;
}

export function setupWetBulb(article, recalculate) {
  const form = article.querySelector('form');
  const panel = article.querySelector('[data-wb-diagram]');
  const plot = panel.querySelector('[data-wb-plot]');
  const defs = plot.querySelector('[data-wb-defs]');
  const grid = plot.querySelector('[data-wb-grid]');
  const overlay = plot.querySelector('[data-wb-point]');
  const legend = [...panel.querySelectorAll('[data-wb-family]')];
  const readings = [...article.querySelectorAll('[data-wb-reading]')];
  const columns = [...article.querySelectorAll('[data-wb-column]')];
  const climate = article.querySelector('[data-wb-climate]');
  const loadClimate = setupRegionalClimate(climate, condition => {
    enterCondition(condition);
    const header = article.ownerDocument.querySelector('.site-header');
    const offset = (header?.getBoundingClientRect().height ?? 0) + 18;
    const top = window.scrollY + panel.getBoundingClientRect().top - offset;
    window.scrollTo({ top, behavior: 'instant' });
    plot.focus({ preventScroll: true });
  });
  const units = { dry: '°C', wet: '°C', dew: '°C', humidity: 'г/кг', enthalpy: 'кДж/кг', pressure: 'кПа' };

  let air;
  let pressure = 101.325;
  let range = visibleRange();
  let gridKey;
  let layout;
  let graphicalEdit = false;
  let pointer;

  function render() {
    const width = plot.parentElement.clientWidth;
    if (width < 120) return;
    const enabled = new Set(legend.filter(input => input.checked).map(input => input.dataset.wbFamily));
    const key = [width, pressure, range.min, range.max, range.humidity, ...enabled].join('/');
    if (gridKey !== key) {
      layout = layoutFor(width, range);
      plot.setAttribute('viewBox', '0 0 ' + width + ' ' + layout.height);
      plot.setAttribute('height', layout.height);
      const base = baseChart(layout, pressure, enabled);
      defs.innerHTML = base.defs;
      grid.innerHTML = base.grid;
      gridKey = key;
    }
    overlay.innerHTML = selectedState(layout, air, enabled);
  }

  function enterCondition(condition, fromChart = false) {
    for (const [field, value] of Object.entries(condition)) {
      form.elements.namedItem(field).value = String(value).replace('.', ',');
    }
    graphicalEdit = fromChart;
    recalculate();
    graphicalEdit = false;
  }

  function movePoint(event) {
    if (!layout) return;
    const box = plot.getBoundingClientRect();
    const x = clamp((event.clientX - box.left) * layout.width / box.width, layout.left, layout.right);
    const y = clamp((event.clientY - box.top) * layout.height / box.height, layout.top, layout.bottom);
    const d = (x - layout.left) / layout.dx;
    const projectedEnthalpy = (layout.bottom - y) / layout.dy + layout.min;
    const temperature = projectedEnthalpy / (1.006 + 1.86 * d / 1000);
    const dry = clamp(temperature, formLimits.dryMin, formLimits.dryMax);
    const vapour = pressure * d / (621.945 + d);
    const rh = clamp(100 * vapour / saturationPressure(dry), 0, 100);
    enterCondition({ dry: Number(dry.toFixed(1)), rh: Number(rh.toFixed(1)) }, true);
  }

  function onPlot(event) {
    if (!layout) return false;
    const box = plot.getBoundingClientRect();
    return inside(layout, (event.clientX - box.left) * layout.width / box.width,
      (event.clientY - box.top) * layout.height / box.height);
  }

  plot.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' || event.button !== 0 || !onPlot(event)) return;
    pointer = event.pointerId;
    plot.setPointerCapture(pointer);
    movePoint(event);
  });
  plot.addEventListener('pointermove', event => {
    if (pointer === event.pointerId) movePoint(event);
  });
  plot.addEventListener('lostpointercapture', () => { pointer = undefined; });
  plot.addEventListener('click', event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen' && onPlot(event)) movePoint(event);
  });
  plot.addEventListener('keydown', event => {
    const offsets = { ArrowUp: [1, 0], ArrowDown: [-1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    const delta = offsets[event.key];
    if (!air || !delta) return;
    event.preventDefault();
    enterCondition({
      dry: Number(clamp(air.dry + delta[0], formLimits.dryMin, formLimits.dryMax).toFixed(2)),
      rh: Number(clamp(air.rh + delta[1], 0, 100).toFixed(2))
    });
  });
  for (const checkbox of legend) checkbox.addEventListener('change', render);
  new ResizeObserver(render).observe(plot.parentElement);
  panel.hidden = false;
  climate.hidden = false;

  return state => {
    const changed = !air || state?.dry !== air.dry || state?.rh !== air.rh || state?.pressure !== air.pressure;
    air = state;
    if (state) pressure = state.pressure;
    if (!graphicalEdit && state && changed) range = visibleRange(state);
    for (const reading of readings) {
      const key = reading.dataset.wbReading;
      reading.textContent = valueAndUnit(state?.[key], units[key]);
    }
    if (state) {
      const low = Math.floor(state.wet / 10) * 10 - 10;
      const high = Math.ceil(state.dry / 10) * 10 + 10;
      for (const column of columns) {
        const height = 22 + 70 * (state[column.dataset.wbColumn] - low) / (high - low);
        column.setAttribute('y', 124 - height);
        column.setAttribute('height', height);
      }
    }
    render();
    loadClimate();
  };
}
