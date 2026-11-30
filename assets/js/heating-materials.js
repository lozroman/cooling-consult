import { liquidIntervalProperties, meanHeatCapacity } from './thermal-fluids.js?v=20261130a';

// Fundamentals of Heat and Mass Transfer, Table A.1. Temperatures in K, cp in J/(kg·K).
function tabulatedMetal(density, samples) {
  const temperatures = samples.map(([kelvin]) => Number((kelvin - 273.15).toFixed(2)));
  return {
    density, min: temperatures[0], max: temperatures.at(-1), knots: temperatures,
    cpAt(t) {
      const right = temperatures.findIndex(point => point >= t);
      if (right === 0) return samples[0][1] / 1000;
      const left = right - 1;
      const fraction = (t - temperatures[left]) / (temperatures[right] - temperatures[left]);
      return (samples[left][1] + fraction * (samples[right][1] - samples[left][1])) / 1000;
    }
  };
}

const solids = {
  steel: {
    density: 7850, min: 0, max: 600, knots: [20],
    cpAt(temperature) {
      // EN 1993-1-2 from 20 to 600 °C. Use the room-temperature value between 0 and 20 °C.
      const t = Math.max(20, temperature);
      return (425 + 0.773 * t - 0.00169 * t ** 2 + 0.00000222 * t ** 3) / 1000;
    }
  },
  stainless304: tabulatedMetal(7900, [[100, 272], [200, 402], [300, 477], [400, 515], [600, 557], [800, 582], [1000, 611], [1200, 640]]),
  aluminum: tabulatedMetal(2702, [[100, 482], [200, 798], [300, 903], [400, 949], [600, 1033], [800, 1146]]),
  copper: tabulatedMetal(8933, [[100, 252], [200, 356], [300, 385], [400, 397], [600, 417], [800, 433], [1000, 451], [1200, 480]]),
  brass: tabulatedMetal(8530, [[200, 360], [300, 380], [400, 395], [600, 425]]),
  titanium: tabulatedMetal(4500, [[100, 300], [200, 465], [300, 522], [400, 551], [600, 591], [800, 633], [1000, 675]]),
  // EN 1561, Table A.2. This line reproduces the published 20–200 and 20–600 °C interval means.
  castiron: { density: 7200, min: 20, max: 600, cpAt: t => (460 + 0.375 * (t - 110)) / 1000 },
  concrete: { density: 2300, min: 0, max: 100, cpAt: () => 0.88 },
  glass: { density: 2500, min: 0, max: 100, cpAt: () => 0.88 }
};

function invalid(field, message) {
  return { error: { field, message } };
}

export function heatingMaterialProperties(values) {
  const { medium = 'water', basis = 'volume', start, end } = values;
  for (const field of ['start', 'end']) {
    if (!Number.isFinite(values[field]) || values[field] <= -273.15) {
      return invalid(field, 'Введите температуру выше абсолютного нуля (−273,15 °C).');
    }
  }
  if (medium === 'custom') {
    if (!(Number.isFinite(values.cp) && values.cp > 0)) {
      return invalid('cp', 'Введите положительную среднюю удельную теплоёмкость вещества.');
    }
    if (basis === 'volume' && !(Number.isFinite(values.density) && values.density > 0)) {
      return invalid('density', 'Введите положительную плотность при температуре измерения объёма.');
    }
    return { cp: values.cp, density: values.density };
  }
  if (!Object.hasOwn(solids, medium)) return liquidIntervalProperties({ ...values, medium });

  const solid = solids[medium];
  for (const field of ['start', 'end']) {
    if (values[field] < solid.min || values[field] > solid.max) {
      const degrees = t => t.toLocaleString('ru-RU', { maximumFractionDigits: 2 });
      return invalid(field, 'Справочный диапазон для выбранного материала от ' + degrees(solid.min)
        + ' до ' + degrees(solid.max) + ' °C. Для другого диапазона выберите «Своё вещество» и введите паспортные свойства.');
    }
  }
  return { density: solid.density, cp: meanHeatCapacity(start, end, solid.cpAt, solid.knots) };
}
