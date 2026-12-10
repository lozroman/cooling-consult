"use strict";

const site = "https://www.cooling-consalt.ru";
const towerGuide = ["/stati/kak-vybrat-gradirnyu.html", "Как выбрать градирню"];
const chillerGuide = ["/stati/kak-vybrat-chiller.html", "Как выбрать чиллер"];
const airGuide = ["/stati/monoblochnyy-chiller-ili-vynosnoy-kondensator.html", "Сравнение компоновок чиллера"];
const comparison = ["/stati/gradirnya-chiller-draykuler-zatraty.html", "Сравнение способов охлаждения"];
const contacts = [
  { label: "Почта", text: "info@cooling-consalt.ru", href: "mailto:info@cooling-consalt.ru?subject=" + encodeURIComponent("Подбор способа охлаждения") },
  { label: "Телефон", text: "+7 (812) 640-79-47", href: "tel:+78126407947" },
  { label: "Telegram", text: "@Cooling_C", href: "https://t.me/Cooling_C" }
];

const nodeNotes = {
  root: "Сравните температуру среды на выходе с расчётными Тул и Тмт площадки. Выбор зависит также от типа среды, её расхода, доступности воды и электрической мощности.",
  evaporative: "Градирня отводит тепло испарением воды. Достижимая температура зависит от мокрого термометра и температурного подхода.",
  tower: "Проверьте, допустим ли контакт оборотной воды с воздухом и есть ли вода на подпитку.",
  open: "Оборотная вода контактирует с воздухом. Суммарный расход определяет предварительную компоновку. В промежутках между диапазонами сравните соседние варианты.",
  compact: "Для открытого контура с суммарным расходом до 150 м³/ч включительно.",
  modular: "Для открытого контура с суммарным расходом от 200 до 2 500 м³/ч включительно.",
  field: "Для открытого контура с суммарным расходом свыше 3 000 м³/ч.",
  closed: "Теплоноситель циркулирует внутри теплообменника. Испарение происходит в отдельном оросительном контуре.",
  radiator: "Если требуемая температура среды на выходе выше расчётной температуры наружного воздуха, проверьте радиаторное охлаждение.",
  "air-apparatus": "Исполнение выбирают по рабочему давлению и максимальной температуре охлаждаемой среды в аппарате.",
  dry: "Карта рекомендует драйкулер при рабочем давлении среды до 10 атм включительно и её максимальной температуре до +95 °C включительно.",
  avo: "Карта рекомендует АВО при рабочем давлении среды выше 10 атм или её максимальной температуре выше +95 °C. Достаточно превышения одного из порогов.",
  compression: "Компрессорный чиллер применяют, когда для заданной температуры требуется холодильный цикл.",
  chiller: "Варианты различаются способом отвода тепла, компоновкой и возможностью встроенного фрикулинга.",
  air: "Тепло от чиллера отводится в наружный воздух. Выбор компоновки зависит от размещения холодильной машины.",
  monoblock: "Холодильный контур и воздушный конденсатор находятся в одном корпусе.",
  remote: "Чиллер и воздушный конденсатор размещают раздельно и соединяют трубопроводом хладагента.",
  "water-cooled": "Тепло от чиллера отводится через отдельный водяной контур.",
  free: "В прохладные часы встроенный фрикулинг снижает нагрузку на компрессоры. Проверьте долю часов по климату и требуемой температуре воды.",
  deficit: "Если нужен холодильный цикл и электрической мощности недостаточно, рассмотрите АБХМ.",
  absorption: "Абсорбционная холодильная машина использует подводимое тепло для получения холода. Проверьте параметры источника тепла и схему отвода тепла."
};

const map = document.querySelector("#decision-map");
const mapNodes = new Map();
let expandedNode = null;
for (const button of map.querySelectorAll("[data-node]")) {
  const id = button.dataset.node;
  const note = document.createElement("p");
  note.id = "note-" + id;
  note.className = "node-note";
  note.hidden = true;
  note.textContent = nodeNotes[id];
  button.after(note);
  button.setAttribute("aria-controls", note.id);
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => highlightPath(id, expandedNode !== id));
  mapNodes.set(id, { button, note });
}

function highlightPath(id, showNote = false) {
  if (expandedNode) {
    const { button, note } = mapNodes.get(expandedNode);
    button.setAttribute("aria-expanded", "false");
    note.hidden = true;
    expandedNode = null;
  }
  for (const item of map.querySelectorAll(".on-path, .is-current")) {
    item.classList.remove("on-path", "is-current");
  }
  if (!id) return;

  const { button, note } = mapNodes.get(id);
  let item = button.closest(".tree-item");
  while (item) {
    item.classList.add("on-path");
    item = item.parentElement.closest(".tree-item");
  }
  map.querySelector(".tree-root").classList.add("on-path");
  button.classList.add("is-current");
  if (showNote) {
    button.setAttribute("aria-expanded", "true");
    note.hidden = false;
    expandedNode = id;
  }
}

const format = new Intl.NumberFormat("ru-RU", { maximumSignificantDigits: 15 });
const temperatureFormat = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 });
const numberText = (value) => format.format(value);
const degrees = (value) => temperatureFormat.format(value) + " °C";
const temperatureDifference = (value) => value > 0 && value < 0.1 ? "менее 0,1 °C" : degrees(value);
const flowText = (value) => numberText(value) + " м³/ч";

function parseNumber(value) {
  const text = value.trim().replace("−", "-");
  if (!/^[+-]?(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[.,]\d+)?$/.test(text)) return NaN;
  return Number(text.replace(/[ \u00a0\u202f]/g, "").replace(",", "."));
}

// Психрометрическая модель калькулятора Cooling Consult. Температуры в °C, давление в кПа.
function saturationPressure(temperature) {
  const k = temperature + 273.15;
  const logPa = temperature <= 0.01
    ? -5674.5359 / k + 6.3925247 - 0.009677843 * k + 6.2215701e-7 * k ** 2 + 2.0747825e-9 * k ** 3 - 9.484024e-13 * k ** 4 + 4.1635019 * Math.log(k)
    : -5800.2206 / k + 1.3914993 - 0.048640239 * k + 4.1764768e-5 * k ** 2 - 1.4452093e-8 * k ** 3 + 6.5459673 * Math.log(k);
  return Math.exp(logPa) / 1000;
}

function humidityRatio(vapourPressure, airPressure) {
  return 0.621945 * vapourPressure / (airPressure - vapourPressure);
}

function wetBulb(dry, rh, pressure) {
  if (rh === 100) return dry;
  const targetHumidity = humidityRatio(saturationPressure(dry) * rh / 100, pressure);
  let lower = -100;
  let upper = dry;
  for (let iteration = 0; iteration < 45; iteration++) {
    const wet = (lower + upper) / 2;
    const saturated = humidityRatio(saturationPressure(wet), pressure);
    const sensible = 1.006 * (dry - wet);
    const humidity = wet >= 0
      ? ((2501 - 2.326 * wet) * saturated - sensible) / (2501 + 1.86 * dry - 4.186 * wet)
      : ((2830 - 0.24 * wet) * saturated - sensible) / (2830 + 1.86 * dry - 2.1 * wet);
    if (humidity > targetHumidity) upper = wet;
    else lower = wet;
  }
  return (lower + upper) / 2;
}

const fluids = {
  water: { label: "Оборотная вода" },
  demin: { label: "Деминерализованная / дистиллированная вода", sealed: true,
    check: "Сохраните качество воды в закрытом контуре и согласуйте материалы всех смоченных деталей." },
  eg: { label: "Водный раствор этиленгликоля", sealed: true, glycol: true },
  pg: { label: "Водный раствор пропиленгликоля", sealed: true, glycol: true },
  oil: { label: "Масло", indirect: true,
    check: "Подберите промежуточный теплообменник по вязкости масла при рабочей температуре, расходу и допустимым потерям давления." },
  other: { label: "Другая жидкость", indirect: true,
    check: "Для предварительной схемы принят промежуточный теплообменник. Уточните свойства жидкости и совместимость материалов." }
};

function fluidName(process) {
  const spec = fluids[process.fluid];
  if (process.fluid === "other" && process.custom) return process.custom;
  if (spec.glycol && process.concentration !== null) return spec.label + ", " + numberText(process.concentration) + " % по массе";
  return spec.label;
}

function recommendation(node, title, reason, check, link) {
  return { node, title, reason, check, link };
}

function clarification(node, title, reason, check, link) {
  return { node, title, reason, check, link, needsData: true };
}

function offerHelp(node, title, reason) {
  return { node, title, reason, needsData: true, showContacts: true,
    check: "Пришлите описание задачи и город площадки. Если известны среда, расход или температура, укажите их в сообщении. Мы поможем определить исходные данные для подбора." };
}

function evaporativeReason() {
  const { target, wet } = answers.get("temperatures");
  return "Требуемая температура среды " + degrees(target) + " выше Тмт (" + degrees(wet) + "). Доступный температурный напор — " + temperatureDifference(target - wet) + ".";
}

function closedTower() {
  const process = answers.get("process");
  const indirect = fluids[process.fluid].indirect;
  const title = indirect ? "Закрытая градирня с промежуточным теплообменником" : "Закрытая градирня";
  const reason = evaporativeReason() + (indirect ? " Вода промежуточного контура изолирована от оросительной воды." : " Охлаждаемая среда циркулирует в замкнутом контуре.");
  return recommendation("closed", title, reason,
    "Подтвердите температурный напор с учётом всех теплообменных поверхностей и проверьте расход воды на орошение.", towerGuide);
}

function chooseOpenTower(flow) {
  if (flow === null) {
    return clarification("open", "Уточните расход воды через открытую градирню", evaporativeReason(),
      "Для выбора компоновки нужен суммарный расход оборотной воды в м³/ч.", towerGuide);
  }
  const reason = evaporativeReason() + " Через открытый контур проходит " + flowText(flow) + " воды.";
  let node, title;
  if (flow <= 150) { node = "compact"; title = "Компактная модульная градирня"; }
  else if (flow >= 200 && flow <= 2500) { node = "modular"; title = "Компоновка блочно-модульными градирнями"; }
  else if (flow > 3000) { node = "field"; title = "Строительная градирня"; }
  else {
    const options = flow < 200 ? "компактную и блочно-модульную компоновки" : "блочно-модульную и строительную градирни";
    return clarification("open", "Для этого расхода нужен индивидуальный подбор", reason,
      "Расход находится между типовыми диапазонами карты. Сравните " + options + " по тепловой нагрузке, площади и резервированию.", towerGuide);
  }
  if (fluids[answers.get("process").fluid].indirect) title += " с промежуточным теплообменником";
  return recommendation(node, title, reason, "Подтвердите достижимую температуру по тепловой нагрузке и расчётной Тмт площадки.", towerGuide);
}

function chooseByTemperature() {
  const values = answers.get("temperatures");
  if (values === "refrigeration") return "power";
  const { target, dry, wet } = values;
  const { fluid } = answers.get("process");
  if ((fluid === "water" || fluid === "demin") && target <= 0) {
    return offerHelp("root", "Уточним состав теплоносителя", "При заданных " + degrees(target) + " есть риск замерзания воды. Уточните состав среды и её температуру замерзания, чтобы подобрать оборудование.");
  }
  if (target > dry) return "airLimits";
  return wet !== null && target <= wet ? "power" : "waterSupply";
}

function selectAirApparatus({ workingPressure, maxFluidTemp }) {
  const { dry, target } = answers.get("temperatures");
  const reason = "Требуемая температура на выходе " + degrees(target) + " выше температуры наружного воздуха (" + degrees(dry) + ").";
  const triggers = [];
  if (workingPressure !== null && workingPressure > 10) {
    triggers.push("рабочее давление среды " + numberText(workingPressure) + " атм превышает 10 атм");
  }
  if (maxFluidTemp !== null && maxFluidTemp > 95) {
    triggers.push("максимальная температура среды " + numberText(maxFluidTemp) + " °C превышает +95 °C");
  } else if (target > 95) {
    triggers.push("уже на выходе температура среды " + numberText(target) + " °C превышает +95 °C");
  }
  if (triggers.length) {
    return recommendation("avo", "Аппарат воздушного охлаждения (АВО)", reason + " Выбран АВО, поскольку " + triggers.join(" и ") + ".",
      "Подберите трубный пучок АВО по рабочим параметрам среды, расходу и допустимым потерям давления. Проверьте достижимую температуру на выходе при расчётной температуре воздуха.");
  }
  if (workingPressure === null || maxFluidTemp === null) {
    const missing = [];
    if (workingPressure === null) missing.push("рабочее давление");
    if (maxFluidTemp === null) missing.push("максимальную температуру среды");
    return clarification("air-apparatus", "Уточните параметры для выбора между драйкулером и АВО", reason,
      "Укажите " + missing.join(" и ") + ". Нажмите «Назад», чтобы дополнить ответ.");
  }
  return recommendation("dry", "Драйкулер", reason + " Рабочее давление среды " + numberText(workingPressure) + " атм и максимальная температура " + numberText(maxFluidTemp) + " °C находятся в пределах диапазона драйкулера по карте.",
    "Проверьте по тепловой характеристике драйкулера достижимый температурный напор при заданной нагрузке и расходе среды.", comparison);
}

function refrigerationReason() {
  const values = answers.get("temperatures");
  if (values === "refrigeration") return "По условиям задачи требуется холодильная машина.";
  if (values.wet !== null && values.target <= values.wet) {
    return "Целевая температура " + degrees(values.target) + " находится на уровне Тмт (" + degrees(values.wet) + ") или ниже. Для такого режима нужен холодильный цикл.";
  }
  return "Для заданной температуры сухого охлаждения недостаточно, а подпитка для испарительного режима недоступна.";
}

const circuitOptions = [["open", "Да, подходит открытый контур"], ["closed", "Нет, нужен закрытый контур"], ["unknown", "Пока неизвестно"]];
const steps = {
  temperatures: {
    label: "Температуры и климат",
    title: "До какой температуры нужно охладить среду?",
    help: "Укажите температуру среды после охлаждения. Для расчёта Тмт возьмите наружную температуру и относительную влажность для одного и того же расчётного режима площадки.",
    node: "root", form: "climate-form",
    next: (value) => value === "unknown" ? offerHelp("root", "Опишите нам задачу", "Если температуры пока неизвестны, обратитесь в инженерный центр. Вместе определим, какие параметры нужны для вашей установки.") : "process"
  },
  process: {
    label: "Среда и расход",
    title: "Какую среду нужно охладить и с каким расходом?",
    help: "Введите объёмный расход через охлаждаемый технологический контур.",
    node: "root", form: "process-form", next: chooseByTemperature
  },
  airLimits: {
    label: "Давление и температура",
    title: "При каком давлении и температуре будет работать аппарат?",
    help: "Карта выбирает АВО при давлении жидкости выше 10 атм или температуре выше +95 °C. Для выбора драйкулера нужны оба значения.",
    node: "air-apparatus", form: "air-limits-form", next: selectAirApparatus
  },
  waterSupply: {
    label: "Подпитка",
    title: "Есть ли вода для испарительного охлаждения?",
    help: "Учитывайте подпитку, водоподготовку и возможность отвода продувочной воды.", node: "evaporative",
    options: [["yes", "Да, воду можно использовать"], ["no", "Нет, испарительный режим недоступен"], ["unknown", "Пока неизвестно"]],
    next: (value) => {
      if (value === "no") return "power";
      if (value === "unknown") return clarification("evaporative", "Уточните возможность подпитки",
        "Для выбора между градирней и холодильной машиной нужно знать, доступна ли вода для испарительного охлаждения.", "Уточните лимит подпитки и возможность сброса продувочной воды.", comparison);
      if (answers.get("temperatures").wet === null) return offerHelp("evaporative", "Уточним температуру мокрого термометра",
        "Чтобы проверить работу градирни, укажите влажность при расчётной температуре воздуха или введите известную Тмт. Также можно прислать нам город площадки и описание задачи.");
      const spec = fluids[answers.get("process").fluid];
      if (spec.sealed) return closedTower();
      return spec.indirect ? "secondaryCircuit" : "circuit";
    }
  },
  circuit: {
    label: "Контур воды",
    title: "Допустим ли контакт оборотной воды с воздухом?",
    help: "В открытой градирне охлаждаемая вода соприкасается с воздухом, в закрытой она проходит внутри теплообменника.",
    node: "tower", options: circuitOptions,
    next: (value) => {
      if (value === "open") return chooseOpenTower(answers.get("process").flow);
      if (value === "closed") return closedTower();
      return clarification("tower", "Уточните тип контура градирни", evaporativeReason(), "Проверьте требования к чистоте воды и допустимость контакта с наружным воздухом.", towerGuide);
    }
  },
  secondaryCircuit: {
    label: "Промежуточный контур",
    title: "Может ли вода промежуточного контура контактировать с воздухом?",
    help: "Технологическая жидкость остаётся в своём контуре. Тепло передаётся воде градирни через промежуточный теплообменник.",
    node: "tower", options: circuitOptions,
    next: (value) => {
      if (value === "open") return "towerWater";
      if (value === "closed") return closedTower();
      return clarification("tower", "Уточните схему промежуточного контура", evaporativeReason(), "Проверьте требования к качеству воды через градирню.", towerGuide);
    }
  },
  towerWater: {
    label: "Расход через градирню",
    title: "Какой расход у воды промежуточного контура?",
    help: "Тип открытой градирни выбирается по расходу воды, которая проходит через неё. Расход технологической жидкости уже учтён отдельно.",
    node: "open", form: "water-flow-form", next: chooseOpenTower
  },
  power: {
    label: "Электрическая мощность",
    title: "Хватает ли электрической мощности для компрессорного охлаждения?",
    help: "Сравните свободную мощность на площадке с потреблением холодильной машины и вспомогательного оборудования.",
    node: "compression",
    options: [["yes", "Да, электрической мощности достаточно"], ["no", "Есть дефицит электроэнергии"], ["unknown", "Мощность предстоит уточнить"]],
    next: (value) => {
      if (value === "yes") return "chiller";
      if (value === "no") {
        return recommendation("absorption", "АБХМ", refrigerationReason() + " Доступной электрической мощности недостаточно.",
          "Проверьте температуру и мощность доступного источника тепла, отвод тепла и питание вспомогательного оборудования.");
      }
      return clarification("compression", "Уточните доступную электрическую мощность", refrigerationReason(),
        "Сопоставьте лимит площадки с полной электрической нагрузкой системы холодоснабжения.", chillerGuide);
    }
  },
  chiller: {
    label: "Исполнение чиллера",
    title: "Какой вариант отвода тепла от чиллера рассматриваете?",
    node: "chiller",
    options: [
      ["air", "Воздушное охлаждение"],
      ["water-cooled", "Водяное охлаждение"],
      ["free", "Нужен встроенный фрикулинг"],
      ["unknown", "Вариант пока не выбран"]
    ],
    next: (value) => {
      if (value === "air") return "air";
      if (value === "water-cooled") {
        return recommendation(value, "Чиллер с водяным охлаждением", refrigerationReason(),
          "Проверьте температуру воды на входе в конденсатор, расход и схему отвода тепла от водяного контура.",
          ["/stati/chiller-s-vodyanym-ohlazhdeniem-kondensatora.html", "Чиллер с водяным охлаждением"]);
      }
      if (value === "free") {
        return recommendation(value, "Чиллер со встроенным фрикулингом", refrigerationReason(),
          "Рассчитайте часы полного и частичного фрикулинга по климату, температуре теплоносителя и нагрузке.", chillerGuide);
      }
      return clarification("chiller", "Уточните исполнение чиллера", refrigerationReason(),
        "Для выбора исполнения уточните размещение, контур отвода тепла и число часов возможного фрикулинга.", chillerGuide);
    }
  },
  air: {
    label: "Размещение чиллера",
    title: "Где можно разместить чиллер?",
    node: "air",
    options: [["monoblock", "Весь агрегат можно разместить снаружи"], ["remote", "Холодильная машина внутри, конденсатор снаружи"], ["unknown", "Размещение ещё не определено"]],
    next: (value) => {
      if (value === "monoblock") {
        return recommendation(value, "Чиллер-моноблок с воздушным охлаждением", refrigerationReason(),
          "Проверьте свободный приток воздуха, работу в жару и защиту контура от замерзания.", airGuide);
      }
      if (value === "remote") {
        return recommendation(value, "Чиллер с выносным конденсатором", refrigerationReason(),
          "Проверьте допустимые длину и перепад высот трассы хладагента по данным производителя.", airGuide);
      }
      return clarification("air", "Уточните размещение чиллера с воздушным охлаждением", refrigerationReason(),
        "Выберите компоновку после проверки площадки и трасс. Сравните моноблок и вариант с выносным конденсатором.", airGuide);
    }
  }
};

const questionBox = document.querySelector("#question");
const resultLabel = document.querySelector("#result-label");
const resultBox = document.querySelector("#result");
const controls = document.querySelector("#quiz-controls");
// Для расчёта используются только подтверждённые ответы текущей ветки.
const answers = new Map();
const history = [];
// Черновики позволяют вернуться к полям, в том числе к незавершённому вводу.
const drafts = new Map();
let current = "temperatures";
let outcome = null;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function action(text, className, handler) {
  const button = element("button", text, className);
  button.type = "button";
  button.addEventListener("click", handler);
  return button;
}

function rememberFields() {
  const form = questionBox.querySelector("form");
  if (!current || !form) return;
  const values = {};
  for (const field of form.querySelectorAll("input[name], select[name]")) {
    values[field.name] = field.type === "checkbox" ? field.checked : field.value;
  }
  drafts.set(current, values);
}

function goToStep(index) {
  if (!Number.isInteger(index) || index < 0 || index >= history.length) return;
  rememberFields();
  current = history[index];
  for (const key of history.splice(index)) answers.delete(key);
  outcome = null;
  render(true);
}

function renderNavigation() {
  controls.hidden = history.length === 0;
  const trail = document.getElementById("step-trail");
  trail.textContent = "";
  if (controls.hidden) return;
  const position = document.getElementById("step-position");
  position.textContent = current ? "Шаг " + (history.length + 1) : "";
  position.hidden = !current;
  for (const [index, key] of history.entries()) {
    const item = element("li");
    const button = action(steps[key].label, "step-link", () => goToStep(index));
    button.setAttribute("aria-label", "Изменить ответ. " + steps[key].title);
    item.append(button);
    trail.append(item);
  }
}

function advance(value) {
  if (steps[current].form) rememberFields();
  else drafts.set(current, value);
  answers.set(current, value);
  history.push(current);
  const next = steps[current].next(value);
  current = typeof next === "string" ? next : null;
  outcome = current ? null : next;
  render(true);
}

function setupForm(step) {
  const form = document.getElementById(step.form).content.firstElementChild.cloneNode(true);
  const fields = form.elements;
  const draft = drafts.get(current);
  if (draft) {
    for (const field of form.querySelectorAll("input[name], select[name]")) {
      if (!Object.prototype.hasOwnProperty.call(draft, field.name)) continue;
      if (field.type === "checkbox") field.checked = draft[field.name];
      else field.value = draft[field.name];
    }
  }
  const error = form.querySelector(".error");
  error.id = "form-error";

  function showError(input, message) {
    error.textContent = message;
    error.hidden = false;
    input.setAttribute("aria-invalid", "true");
    const details = input.closest("details");
    if (details) details.open = true;
    input.focus();
    return null;
  }

  function clearError() {
    error.hidden = true;
    error.textContent = "";
    for (const input of form.querySelectorAll('[aria-invalid="true"]')) input.removeAttribute("aria-invalid");
  }

  let read;
  if (step.form === "climate-form") {
    function climateValues() {
      const dry = parseNumber(fields.dry.value);
      const rh = parseNumber(fields.rh.value);
      const pressure = parseNumber(fields.pressure.value);
      const manual = fields.manual.checked;
      let wet = null;
      if (manual) {
        const entered = parseNumber(fields.manualWet.value);
        if (Number.isFinite(entered) && entered > -273.15 && entered <= dry) wet = entered;
      } else if (dry >= -65 && dry <= 60 && rh >= 0 && rh <= 100 && pressure >= 60 && pressure <= 110) {
        wet = wetBulb(dry, rh, pressure);
      }
      return { target: parseNumber(fields.target.value), dry, rh: manual || !Number.isFinite(rh) ? null : rh,
        pressure: manual ? null : pressure, wet, manual };
    }
    function updateClimate() {
      const manual = fields.manual.checked;
      for (const group of form.querySelectorAll("[data-automatic]")) group.hidden = manual;
      form.querySelector("[data-manual]").hidden = !manual;
      fields.rh.disabled = manual;
      fields.pressure.disabled = manual;
      fields.manualWet.disabled = !manual;
      const { dry, wet } = climateValues();
      const valid = wet !== null && dry >= -65 && dry <= 60;
      let hint = manual ? "Введите Тул и известную Тмт" : "Введите Тул и влажность";
      if (valid) hint = degrees(wet);
      else if (fields.dry.value.trim() && (manual ? fields.manualWet : fields.rh).value.trim()) hint = "Проверьте параметры воздуха";
      if (fields.wetOutput.value !== hint) fields.wetOutput.value = hint;
      form.querySelector(".climate-readout").classList.toggle("has-value", valid);
    }
    form.addEventListener("input", updateClimate);
    form.addEventListener("change", updateClimate);
    updateClimate();
    read = () => {
      const values = climateValues();
      if (!Number.isFinite(values.target)) return showError(fields.target, "Введите требуемую температуру на выходе в °C, например 28.");
      if (values.target <= -273.15) return showError(fields.target, "Проверьте температуру среды. Значение должно быть выше −273,15 °C.");
      if (!(values.dry >= -65 && values.dry <= 60)) return showError(fields.dry, "Укажите Тул от −65 до +60 °C.");
      if (values.manual && values.wet === null) return showError(fields.manualWet, "Введите известную Тмт в °C. Она должна быть не выше температуры наружного воздуха.");
      if (!values.manual && fields.rh.value.trim() && !(values.rh !== null && values.rh >= 0 && values.rh <= 100)) return showError(fields.rh, "Введите относительную влажность от 0 до 100 %.");
      if (!values.manual && !(values.pressure >= 60 && values.pressure <= 110)) return showError(fields.pressure, "Введите атмосферное давление от 60 до 110 кПа.");
      return values;
    };
  } else if (step.form === "process-form") {
    function updateProcess() {
      const spec = fluids[fields.fluid.value];
      fields.flow.disabled = fields.unknownFlow.checked;
      fields.flow.required = !fields.unknownFlow.checked;
      form.querySelector("[data-concentration]").hidden = !spec?.glycol;
      fields.concentration.disabled = !spec?.glycol;
      form.querySelector("[data-custom]").hidden = fields.fluid.value !== "other";
      fields.custom.disabled = fields.fluid.value !== "other";
    }
    form.addEventListener("change", updateProcess);
    updateProcess();
    read = () => {
      const fluid = fields.fluid.value;
      const spec = fluids[fluid];
      if (!spec) return showError(fields.fluid, "Выберите тип охлаждаемой среды.");
      const flow = fields.unknownFlow.checked ? null : parseNumber(fields.flow.value);
      if (flow !== null && (!Number.isFinite(flow) || flow <= 0)) return showError(fields.flow, "Введите расход больше нуля в м³/ч или отметьте, что он пока неизвестен.");
      const concentration = spec.glycol && fields.concentration.value.trim() ? parseNumber(fields.concentration.value) : null;
      if (concentration !== null && !(concentration > 0 && concentration < 100)) return showError(fields.concentration, "Для водного раствора укажите массовую долю больше 0 и меньше 100 %.");
      const custom = fluid === "other" ? fields.custom.value.trim() : "";
      if (fluid === "other" && !custom) return showError(fields.custom, "Укажите название охлаждаемой жидкости.");
      return { fluid, flow, concentration, custom };
    };
  } else if (step.form === "air-limits-form") {
    read = () => {
      const workingPressure = fields.workingPressure.value.trim() ? parseNumber(fields.workingPressure.value) : null;
      const maxFluidTemp = fields.maxFluidTemp.value.trim() ? parseNumber(fields.maxFluidTemp.value) : null;
      if (workingPressure !== null && (!Number.isFinite(workingPressure) || workingPressure < 0)) {
        return showError(fields.workingPressure, "Введите рабочее давление в атм числом от нуля или оставьте поле пустым.");
      }
      if (maxFluidTemp !== null && !Number.isFinite(maxFluidTemp)) {
        return showError(fields.maxFluidTemp, "Введите температуру жидкости в °C или оставьте поле пустым.");
      }
      const target = answers.get("temperatures").target;
      if (maxFluidTemp !== null && maxFluidTemp < target) {
        return showError(fields.maxFluidTemp, "Максимальная температура жидкости должна быть не ниже заданной температуры на выходе (" + degrees(target) + ").");
      }
      return { workingPressure, maxFluidTemp };
    };
  } else {
    read = () => {
      const flow = parseNumber(fields.towerFlow.value);
      if (!Number.isFinite(flow) || flow <= 0) return showError(fields.towerFlow, "Введите расход воды через градирню больше нуля в м³/ч.");
      return flow;
    };
  }
  form.addEventListener("input", clearError);
  form.addEventListener("change", clearError);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearError();
    const values = read();
    if (values !== null) advance(values);
  });
  for (const button of form.querySelectorAll("[data-alternative]")) {
    button.addEventListener("click", () => advance(step.form === "water-flow-form" ? null : button.dataset.alternative));
  }
  return form;
}

function appendAnswer(summary, label, value) {
  const item = element("div");
  item.append(element("dt", label), element("dd", value));
  summary.append(item);
}

function appendInputs() {
  const process = answers.get("process");
  if (!process) return;
  const summary = element("dl", "", "result-inputs");
  appendAnswer(summary, "Охлаждаемая среда", fluidName(process));
  appendAnswer(summary, "Расход среды", process.flow !== null ? flowText(process.flow) : "Пока неизвестен");
  const climate = answers.get("temperatures");
  if (typeof climate === "object") {
    appendAnswer(summary, "Температура на выходе", degrees(climate.target));
    appendAnswer(summary, "Наружный воздух (Тул)", degrees(climate.dry));
    if (climate.rh !== null) appendAnswer(summary, "Относительная влажность", numberText(climate.rh) + " %");
    if (climate.wet !== null) appendAnswer(summary, climate.manual ? "Тмт по исходным данным" : "Расчётная Тмт", degrees(climate.wet));
  }
  if (answers.has("airLimits")) {
    const { workingPressure, maxFluidTemp } = answers.get("airLimits");
    appendAnswer(summary, "Рабочее давление жидкости", workingPressure === null ? "Пока неизвестно" : numberText(workingPressure) + " атм");
    appendAnswer(summary, "Максимальная температура жидкости", maxFluidTemp === null ? "Пока неизвестна" : numberText(maxFluidTemp) + " °C");
  }
  if (answers.has("towerWater")) {
    const flow = answers.get("towerWater");
    appendAnswer(summary, "Расход воды через градирню", flow !== null ? flowText(flow) : "Пока неизвестен");
  }
  resultBox.append(summary);

  const details = element("details", "", "answers");
  const more = element("dl", "", "answers-summary");
  if (typeof climate === "object" && !climate.manual && climate.wet !== null) appendAnswer(more, "Атмосферное давление", numberText(climate.pressure) + " кПа");
  for (const [key, label] of [["waterSupply", "Подпитка"], ["circuit", "Контур"], ["secondaryCircuit", "Промежуточный контур"], ["power", "Электрическая мощность"], ["chiller", "Отвод тепла"], ["air", "Размещение"]]) {
    const selected = steps[key].options.find(([value]) => value === answers.get(key));
    if (selected) appendAnswer(more, label, selected[1]);
  }
  if (more.childElementCount) {
    details.append(element("summary", "Остальные исходные данные"), more);
    resultBox.append(details);
  }
}

function appendContacts() {
  const list = element("ul", "", "contact-list");
  for (const contact of contacts) {
    const item = element("li");
    const link = element("a");
    link.href = contact.href;
    link.append(element("span", contact.label), element("strong", contact.text));
    item.append(link);
    list.append(item);
  }
  resultBox.append(list);
}

function renderResult(focus) {
  const title = element("h3", outcome.title);
  title.id = "result-title";
  title.tabIndex = -1;
  const heading = element("div", "", "result-heading");
  const copy = element("div");
  copy.append(title, element("p", outcome.reason));
  heading.append(copy);
  if (!outcome.needsData && outcome.node !== "avo") {
    const branch = mapNodes.get(outcome.node).button.closest(".tree-branches > .tree-item");
    const photo = branch.querySelector(".equipment-photo").cloneNode();
    heading.classList.add("with-photo");
    heading.append(photo);
  }
  resultBox.append(heading);
  appendInputs();
  if (outcome.check) resultBox.append(element("p", outcome.check, "result-check"));
  const process = answers.get("process");
  if (process && !outcome.needsData && outcome.node !== "avo") {
    const spec = fluids[process.fluid];
    if (spec.check) resultBox.append(element("p", spec.check));
    else if (spec.glycol) {
      resultBox.append(element("p", "Проверьте температуру замерзания раствора и потери давления по концентрации гликоля при рабочей температуре."));
    }
  }
  if (outcome.showContacts) appendContacts();
  else {
    const actions = element("div", "", "result-actions");
    actions.append(action("Показать ветку на карте ↑", "button secondary", () => {
      highlightPath(outcome.node, true);
      const { button } = mapNodes.get(outcome.node);
      button.focus({ preventScroll: true });
      button.scrollIntoView({ block: "center" });
    }));
    if (outcome.link) {
      const [path, label] = outcome.link;
      const link = element("a", label + " ↗", "text-link");
      link.href = site + path;
      actions.append(link);
    }
    resultBox.append(actions);
  }
  if (focus) title.focus();
}

function render(focus = false) {
  questionBox.textContent = "";
  resultBox.textContent = "";
  const finished = Boolean(outcome);
  document.getElementById("question-panel").hidden = finished;
  const resultPanel = document.getElementById("selection-result");
  resultPanel.hidden = !finished;
  renderNavigation();
  if (outcome) {
    resultLabel.textContent = outcome.needsData ? "Для подбора нужны уточнения" : "Рекомендуемый вариант";
    resultPanel.classList.toggle("needs-data", Boolean(outcome.needsData));
    highlightPath(outcome.node);
    renderResult(focus);
    return;
  }
  const step = steps[current];
  const title = element("h3", step.title);
  title.tabIndex = -1;
  questionBox.append(title);
  if (step.help) questionBox.append(element("p", step.help, "question-help"));
  if (step.form) questionBox.append(setupForm(step));
  if (step.options) {
    const options = element("div", "", "choices");
    for (const [value, label] of step.options) {
      const wasSelected = drafts.get(current) === value;
      const choice = action(label, wasSelected ? "choice previous" : "choice", () => advance(value));
      choice.setAttribute("aria-pressed", String(wasSelected));
      const arrow = element("span", "→", "arrow");
      arrow.setAttribute("aria-hidden", "true");
      choice.append(arrow);
      options.append(choice);
    }
    questionBox.append(options);
  }
  highlightPath(step.node);
  if (focus) title.focus();
}

document.getElementById("back").addEventListener("click", () => goToStep(history.length - 1));

document.querySelector("#restart").addEventListener("click", () => {
  answers.clear();
  drafts.clear();
  history.length = 0;
  current = "temperatures";
  outcome = null;
  render(true);
});

render();
