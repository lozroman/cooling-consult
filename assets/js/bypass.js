import { liquidProperties } from './thermal-fluids.js?v=20261130a';

// Steady state, a single incompressible liquid. Report all volume rates at the
// consumer inlet, with the same rho and cp on every branch, including the bypass.
function problem(field, message) {
  return { error: { field, message } };
}

function fluidAt(p, temperature) {
  if (p.medium === 'glycerol') {
    // Fixed design values for a 50 wt% solution. Conservative lower bound
    // from table 22, Physical Properties of Glycerine and Its Solutions.
    if (temperature <= -23 || temperature > 100) {
      return problem('temperature', 'Для раствора глицерина 50 % задайте температуру выше −23 °C и не выше +100 °C.');
    }
    return { density: 1130, cp: 3.15, freezing: -23 };
  }
  const f = liquidProperties({ ...p, strength: 'other', temperature }, 'temperature', 'temperature');
  if (f.error) return f;
  if (temperature === f.freezing || (p.medium === 'water' && temperature === 0)) {
    return problem('temperature', 'Выберите температуру выше точки замерзания среды.');
  }
  return f;
}

export function calculateBypass(p) {
  const { mode, source, known, branch, medium, concentration } = p;
  let { inlet, outlet, loop, feed, bypass, load } = p;
  const glycol = medium === 'eg' || medium === 'pg';
  const need = ['source', mode === 'flows' ? 'outlet' : 'inlet'];
  if (mode === 'temps') need.push('outlet', known);
  if (mode === 'flows') need.push('loop', branch);
  if (mode === 'power') need.push('loop', 'load');
  if (glycol) need.push('concentration');
  if (medium === 'custom') need.push('density', 'cp');
  for (const key of need) {
    if (!Number.isFinite(p[key])) return problem(key, 'Введите число в выделенном поле.');
    if (['loop','feed','bypass','load'].includes(key) && p[key] < 0) {
      return problem(key, 'Расход и тепловая нагрузка не могут быть отрицательными.');
    }
    if (key === 'loop' && loop === 0) return problem(key, 'Задайте расход через потребителя больше нуля.');
  }
  if (glycol && (concentration < 0 || concentration > 60)) {
    return problem('concentration', 'Массовая доля гликоля должна быть от 0 до 60 %.');
  }
  for (const key of ['source', 'inlet', 'outlet']) {
    if (!need.includes(key)) continue;
    if (p[key] <= -273.15) return problem(key, 'Температура должна быть выше абсолютного нуля.');
    const { error } = fluidAt(p, p[key]);
    if (error) return problem(error.field === 'temperature' ? key : error.field, error.message);
  }

  if (mode === 'flows') {
    if (p[branch] > loop) return problem(branch, 'Расход в ветви не может превышать расход через потребителя.');
    if (branch === 'feed') bypass = loop - feed;
    else feed = loop - bypass;
    inlet = feed === 0 ? outlet : bypass === 0 ? source : outlet + (source - outlet) * (feed / loop);
  }
  const { density, cp, freezing } = fluidAt(p, inlet);
  const factor = density * cp / 3600;
  if (mode === 'power') {
    if (source === inlet) {
      if (!load) return problem('load', 'При равных температурах и нулевой нагрузке доля подмеса неизвестна. Перейдите в режим «Расходы».');
      outlet = inlet + load / (factor * loop) * (p.process === 'heat' ? -1 : 1);
    } else {
      outlet = inlet + Math.sign(inlet - source) * load / (factor * loop);
    }
    const { error } = fluidAt(p, outlet);
    if (error || outlet <= -273.15) {
      return problem('load', 'Температура после потребителя выходит за допустимые пределы. Уменьшите нагрузку или увеличьте расход. ' + (error?.message || ''));
    }
  }

  if (mode !== 'flows') {
    if (source === outlet) {
      return problem(mode === 'power' ? 'load' : 'outlet', 'Температуры от источника и на выходе совпадают. Измените одну из них или задайте расходы.');
    }
    if (inlet < Math.min(source, outlet) || inlet > Math.max(source, outlet)) {
      return problem('inlet', 'Температура после подмеса должна быть между температурой от источника и температурой на выходе из потребителя.');
    }
    const feedPart = Math.abs((outlet - inlet) / (outlet - source));
    const bypassPart = Math.abs((inlet - source) / (outlet - source));
    if (mode === 'temps' && known !== 'loop') {
      const part = known === 'feed' ? feedPart : bypassPart;
      if (!part || !p[known]) {
        return problem(known, 'По нулевому расходу или нулевой доле ветви нельзя найти общий расход. Задайте расход через потребителя.');
      }
      loop = p[known] / part;
    }
    feed = loop * feedPart;
    bypass = loop * bypassPart;
  }
  const power = factor * loop * Math.abs(outlet - inlet);
  const mass = loop * density / 1000;
  if (![feed, bypass, loop, mass, power, inlet, outlet, factor].every(Number.isFinite) || !(factor > 0) || !(loop > 0)) {
    return problem('source', 'Проверьте значения и единицы измерения. Числа выходят за пределы расчёта.');
  }
  return { source, inlet, outlet, loop, feed, bypass, load: power, mass,
    fraction: bypass / loop, density, cp, freezing,
    heating: source > outlet, delta: Math.abs(outlet - inlet) };
}

// View and controls
const form = document.getElementById('bp-form');
const root = document.querySelector('.bp');
const plan = document.getElementById('bp-plan');
const field = key => form.elements.namedItem(key);
const button = key => document.getElementById('bp-' + key);
const controls = [...form.querySelectorAll('input[name]')];
const sliders = [...form.querySelectorAll('[data-link]')];
const modes = [...form.querySelectorAll('[data-mode]')];
const choices = [...form.querySelectorAll('[data-choice]')];
const keys = [...root.querySelectorAll('[data-v]')];
const error = button('error');
const hints = {
  temps: 'Задайте три температуры и один расход.',
  flows: 'Задайте два расхода и две температуры.',
  power: 'Задайте нагрузку, расход и две температуры.'
};
let mode = 'temps';
let last = null;

function read(input) {
  const s = input.value.trim().replace('−', '-').replace(',', '.');
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s) ? Number(s) : NaN;
}
const number = (x, digits = 2, min = 0) => {
  if (x !== 0 && (Math.abs(x) < 0.0001 || Math.abs(x) >= 1e7)) return x.toExponential(2).replace('.', ',');
  return x.toLocaleString('ru-RU', { minimumFractionDigits: min, maximumFractionDigits: x && Math.abs(x) < 0.1 ? Math.max(4,digits) : digits });
};
const temp = x => (x > 0 ? '+' : x < 0 ? '−' : '') + number(Math.abs(x)) + ' °C';
const flow = x => number(x) + ' м³/ч';
const raw = x => String(+x.toFixed(Math.abs(x) < 0.1 ? 6 : 3)).replace('.', ',');
const set = (key,x) => { field(key).value = raw(x); };
const percent = n => number(100*n,1) + ' %';

function inputs() {
  const p = { mode };
  for (const select of form.querySelectorAll('select')) p[select.name] = select.value;
  for (const input of controls) p[input.name] = read(input);
  return p;
}

function adjustFields(p) {
  form.dataset.mode = mode;
  for (const btn of modes) btn.setAttribute('aria-pressed', btn.dataset.mode === mode);
  button('hint').textContent = hints[mode];
  const visible = new Set(['source', mode === 'flows' ? 'outlet' : 'inlet']);
  if (mode === 'temps') { visible.add('outlet'); visible.add(p.known); }
  if (mode === 'flows') { visible.add('loop'); visible.add(p.branch); }
  if (mode === 'power') { visible.add('loop'); visible.add('load'); }
  if (p.medium === 'eg' || p.medium === 'pg') visible.add('concentration');
  if (p.medium === 'custom') { visible.add('density'); visible.add('cp'); }
  for (const item of form.querySelectorAll('[data-field]')) item.hidden = !visible.has(item.dataset.field);
  form.querySelector('.bp-process').hidden = !(mode === 'power' && p.source === p.inlet);
  for (const choice of choices) {
    choice.hidden = choice.dataset.choice !== mode;
    if (!choice.hidden) {
      const row = field(mode === 'temps' ? p.known : p.branch).closest('.bp-row');
      if (choice.parentNode !== row) row.prepend(choice);
    }
  }
  for (const slider of sliders) {
    const key = slider.dataset.link;
    if (!visible.has(key)) continue;
    const value = p[key];
    const isT = ['source', 'inlet', 'outlet'].includes(key);
    const isFlow = ['feed','bypass','loop'].includes(key);
    if (isT) {
      const min = { water: 0.1, glycerol: -22.9, custom: -50 }[p.medium] ?? -40;
      slider.min = Math.min(min, Number.isFinite(value) ? value : min);
      slider.max = Math.max(100, Number.isFinite(value) ? value : 0);
    }
    if (isFlow || key === 'load') {
      const base = isFlow ? 100 : 1000;
      const full = Math.max(base, Math.ceil((value || 0) / base) * base);
      slider.max = mode === 'flows' && key !== 'loop' && p.loop > 0 ? p.loop : full;
      slider.step = +slider.max < 5 ? 0.01 : +slider.max > 1000 ? 1 : 0.1;
    }
    if (Number.isFinite(value)) slider.value = value;
    const percent = 100 * (+slider.value - +slider.min) / (+slider.max - +slider.min);
    slider.style.setProperty('--pct', percent + '%');
    const unit = document.getElementById('unit-' + key).textContent;
    slider.setAttribute('aria-valuetext', number(+slider.value) + ' ' + unit);
  }
}

function fitLabels() {
  for (const node of root.querySelectorAll('[data-fit]')) {
    node.removeAttribute('textLength');
    node.removeAttribute('lengthAdjust');
    if (node.getComputedTextLength() > Number(node.dataset.fit)) {
      node.setAttribute('textLength', node.dataset.fit);
      node.setAttribute('lengthAdjust', 'spacingAndGlyphs');
    }
  }
}

function display(p, r) {
  const failed = !!r.error;
  root.classList.toggle('bp-invalid', failed);
  for (const input of controls) input.style.fontSize = input.value.length > 8 ? '.78rem' : '';
  for (const el of form.querySelectorAll('[aria-invalid]')) el.removeAttribute('aria-invalid');
  error.hidden = !failed;
  root.querySelector(".bp-jump").hidden = failed;
  error.textContent = r.error?.message || '';
  if (failed) field(r.error.field)?.setAttribute('aria-invalid', 'true');
  for (const k of ['save','print','zoom','motion']) button(k).disabled = failed;
  if (failed && plan.classList.contains('bp-open')) zoom(false);
  root.classList.toggle('bp-heat', !failed && r.heating);
  root.querySelector('.bp-bar span').style.width = (failed ? 0 : r.fraction*100) + '%';
  for (const group of root.querySelectorAll('[data-pipe]')) {
    group.classList.toggle('bp-stop', failed || r[group.dataset.pipe] === 0);
  }
  let values = {};
  if (!failed) {
    const { source, inlet, outlet, loop, feed, bypass, load, density, cp, mass, fraction } = r;
    const medium = field('medium').selectedOptions[0].textContent +
      (['pg','eg'].includes(p.medium) ? ' ' + number(p.concentration) + ' % по массе' : '');
    const props = 'ρ = ' + number(density,1) + ' кг/м³ · cₚ = ' + number(cp,3) + ' кДж/(кг·К)';
    const loadLabel = number(load) + ' кВт';
    let explain = 'Перед насосом смешиваются ' + flow(feed) + ' при ' + temp(source) +
      ' и ' + flow(bypass) + ' при ' + temp(outlet) + '.';
    if (!bypass) explain = 'Байпас закрыт. Весь расход поступает от источника.';
    if (!feed) explain = 'Подача от источника закрыта. Весь поток возвращается через байпас.';
    explain += ' К потребителю поступает ' + flow(loop) + ' при ' + temp(inlet) + '.';
    values = {
      loop: flow(loop), source: temp(source), inlet: temp(inlet), outlet: temp(outlet),
      feed: flow(feed), bypass: flow(bypass), power: loadLabel,
      bypassN: number(bypass), feedN: number(feed), loadN: number(load),
      feedShare: percent(feed/loop), bypassShare: percent(fraction),
      props: props + (r.freezing == null ? '' : ' · Кристаллизация ≈ ' + temp(r.freezing)),
      printFacts: medium + '. ' + props + '. Расход через насос ' + number(mass) + ' т/ч.',
      explain,
      description: explain + ' На выходе ' + temp(outlet) + '. Тепловая нагрузка ' + loadLabel + '.',
      equation: 'В этом режиме через насос проходит ' + flow(loop) + ' (' + number(mass) +
        ' т/ч). Перепад температуры на потребителе ' + number(r.delta) + ' °C. Нагрузка ' + loadLabel + '.'
    };
  }
  for (const node of keys) {
    const key = node.dataset.v;
    const fallback = ['props','printFacts','explain','equation','description'].includes(key) ? '' : '—';
    const label = (values[key] || fallback).replace(/(\d) (?=м³|кВт|°C|кг|т\/ч|%)/g, '$1\u00a0');
    node.textContent = key === 'explain' ? label.replaceAll('м³/ч', 'м³/\u2060ч') : label;
  }
  for (const n of root.querySelectorAll('.bp-summary strong')) n.classList.toggle('bp-long', n.textContent.length > 7);
  fitLabels();
  last = failed ? null : r;
}

function update() {
  const p = inputs();
  adjustFields(p);
  display(p, calculateBypass(p));
}

// Preserve the operating point on a change of mode, including the selected known branch.
function transfer() {
  if (!last) return;
  for (const key of ['loop','feed','bypass','load','inlet','outlet']) {
    if (field(key).closest('[data-field]').hidden) set(key,last[key]);
  }
  field('process').value = last.heating ? 'heat' : 'cool';
}
for (const btn of modes) btn.addEventListener('click', () => {
  transfer();
  mode = btn.dataset.mode;
  update();
});
form.addEventListener('input', event => {
  const input = event.target;
  if (input.tagName === 'SELECT') return;
  if (input.dataset.link) set(input.dataset.link, Number(input.value));
  update();
});
form.addEventListener('change', event => {
  if (event.target.tagName !== 'SELECT') return;
  if (['branch','known'].includes(event.target.name)) transfer();
  update();
});
form.addEventListener('submit', event => { event.preventDefault(); update(); });
form.addEventListener('reset', () => {
  mode = 'temps';
  setTimeout(update,0);
});
button('motion').addEventListener('click', event => {
  event.currentTarget.setAttribute('aria-pressed', plan.classList.toggle('bp-moving'));
});

function zoom(on) {
  plan.classList.toggle('bp-open',on);
  document.body.classList.toggle('bp-lock',on);
  const control = button('zoom');
  control.setAttribute('aria-expanded',on);
  control.setAttribute('aria-label',on ? 'Свернуть схему' : 'Увеличить схему');
  control.querySelector('span').textContent = on ? 'Свернуть' : 'Увеличить';
  for (const box of document.querySelectorAll('.site-header,.site-footer,.cookie,.bp-head,#bp-form,.bp-more,.bp-related')) box.inert = on;
  control.focus({ preventScroll:true });
  requestAnimationFrame(() => {
    const frame = plan.querySelector('.bp-figure');
    frame.scrollLeft = on ? (frame.scrollWidth - frame.clientWidth) / 2 : 0;
    fitLabels();
  });
}
button('zoom').addEventListener('click', () => zoom(!plan.classList.contains('bp-open')));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && plan.classList.contains('bp-open')) zoom(false);
});
button('print').addEventListener('click', () => window.print());

// Export vector geometry and live readings, without external images, styles or fonts.
async function exportDiagram() {
  const svg = plan.querySelector('.bp-wide').cloneNode(true);
  svg.querySelectorAll('.bp-dashes').forEach(path => path.remove());
  svg.querySelectorAll('.bp-stop').forEach(g => g.setAttribute('opacity','0.25'));
  svg.setAttribute('font-family', 'Arial, sans-serif');
  svg.setAttribute('viewBox','-20 -83 880 538');
  svg.setAttribute('width','880');
  svg.setAttribute('height','538');
  const label = (x,y,text,size,weight,color) => {
    const n = document.createElementNS(svg.namespaceURI,'text');
    n.setAttribute('x',x);
    n.setAttribute('y',y);
    n.setAttribute('fill',color);
    n.setAttribute('font-size',size);
    n.setAttribute('font-weight',weight);
    n.textContent = text;
    if (text.length * size * 0.55 > 818) {
      n.setAttribute('textLength', '815');
      n.setAttribute('lengthAdjust','spacingAndGlyphs');
    }
    svg.appendChild(n);
  };
  label(8,-48,document.getElementById('h1').textContent,24,700,'#16212c');
  label(651,-48,'Cooling Consult',22,700,'#0e7fd1');
  label(8,-20,root.querySelector('[data-v="printFacts"]').textContent,15,400,'#39495a');
  label(8,420,'Байпас   ' + flow(last.bypass) + '  (' + percent(last.fraction) + ')   ·   От источника   ' +
    flow(last.feed) + '   ·   Нагрузка   ' + number(last.load) + ' кВт',18,700,'#16212c');
  label(8,447,'Н1 — насос     РК1 — регулирующий клапан     ОК1, ОК2 — обратные клапаны     ТТ1 — датчик температуры',14,400,'#39495a');
  const palette = getComputedStyle(root);
  let xml = new XMLSerializer().serializeToString(svg);
  for (const prop of ['--return','--mixed','--supply']) {
    xml = xml.replaceAll('var(' + prop + ')',palette.getPropertyValue(prop).trim());
  }
  const image = new Image();
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = 2640;
  canvas.height = 1614;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(image,0,0,canvas.width,canvas.height);
  const png = await new Promise(resolve => canvas.toBlob(resolve,'image/png'));
  if (!png) throw new Error('Empty image');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(png);
  a.download = 'Cooling_Consult_Baypas.png';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href),30000);
}
button('save').addEventListener('click', async () => {
  const notice = button('notice');
  notice.hidden = true;
  button('save').disabled = true;
  try { await exportDiagram(); }
  catch {
    notice.textContent = 'Не удалось сохранить схему PNG. Для сохранения расчёта выберите «Печать / PDF».';
    notice.hidden = false;
  } finally { button('save').disabled = !last; }
});
form.querySelector('fieldset').disabled = false;
window.addEventListener('resize', fitLabels);
window.addEventListener('pageshow', update);
window.addEventListener('beforeprint', fitLabels);
document.fonts.ready.then(fitLabels);
update();
