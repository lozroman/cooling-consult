// Chiller calculations for the shared calculator menu. Financial assumptions are shared by the two economic views.
const defaults={
  mModel:"c100",mQ:100.9,mRefQ:100,mRefM:20,
  rMode:"own",rQ:19.9,rK:.07538,rN:1,rL:20,rD:"",rV:10,rLiquid:.12,rGas:0,rCondK:.38,
  aMode:"carrier",aQ:100.9,aNom:35,aWork:40,aOtherT:45,aOtherQ:85.2,
  cMode:"map",cInput:"te",cHours:24,cAir:35,cGap:10,cTe:0,cWater:7,cEvapGap:7,cLoad:47.4,cRefQ:47.4,cRefP:15.6,cRefTe:0,cRefTc:45,
  wSource:"trane",wMode:"load",wLoad:200,wHours:24,wBase:30,wWork:35,wT1:25,wQ1:306.3,wP1:49.7,wT2:35,wQ2:274.2,wP2:60.8,
  eQ:500,eLoad:.8,eHours:24,eDays:350,eTariff:10.2,eWater:71,eEvap:80,eYears:5,eBase:"mono",
  monoType:"screw",remoteType:"screw",wetType:"screw",monoMode:"preset",remoteMode:"preset",wetMode:"preset"
};
const s={...defaults};
const links={
 carrier:["Carrier 30RB/RQ · технические данные и таблицы режимов","https://www.carrier.com/commercial/en/in/media/30RB-RQ%20series%202021_tcm175-147055.pdf"],
 daikin:["Daikin EWLQ · руководство, раздел Charging the unit","https://www.daikin.com.mt/content/dam/document-library/installation-manuals/as/water-cooled-chiller/ewlq-kbw1n/EWLQ014-064KBW1N_D-EIMHP01108-17EU_Installation%20Manual.pdf#page=5"],
 hanbell:["Hanbell RC2 · карта R134a, стр. 7","https://static.machinetools.com/uploads/2998582/134830_Hanbell_Screw_GENERIC_BACK_2015.pdf#page=7"],
 trane:["Trane RTWS · таблица 3, стр. 14","https://www.tranehk.com/files/Products/RLC-PRC036-E4_1806%20RTWS%20Catalog.pdf#page=14"],
 carnot:["CIBSE · холодильный коэффициент цикла","https://www.cibsejournal.com/cpd/modules/2009-03/"],
 tower:["ASHRAE Handbook · испарение воды в градирне","https://handbook.ashrae.org/handbooks/s20/IP/S20_Ch40/S20_ch40_ip.aspx"]
};
const numberFormatters=new Map();
function fmt(x,d=2) {
  if(!numberFormatters.has(d)) numberFormatters.set(d,new Intl.NumberFormat("ru-RU",{maximumFractionDigits:d}));
  return numberFormatters.get(d).format(Math.abs(x)<.5*10**(-d)?0:x);
}
const signed=(x,d=1)=>(x>0&&Math.abs(x)>=.5*10**(-d)?"+":"")+fmt(x,d);
const unit=(x,u,d=1)=>`${fmt(x,d)} ${u}`;
const pluralYears=new Intl.PluralRules("ru-RU");
function yearsLabel(x) {
  const rounded=Number(x.toFixed(2)),form=pluralYears.select(rounded);
  return form==="one"?"год":form==="few"||form==="other"?"года":"лет";
}
const duration=x=>fmt(x,2)+" "+yearsLabel(x);
const millions=(x,d=2)=>`${fmt(x/1e6,d)} млн ₽`;
function esc(x){return String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showValue(v){return typeof v==="number"?String(v).replace(".",","):v??"";}
function parseNum(text) {
  const token=String(text).trim().replace(/[ \u00a0\u202f]/g,"").replace("−","-").replace(",",".");
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(token)?Number(token):NaN;
}
function pick(key,label,options,opt={}) {
  return `<div class="field ${opt.full?"full":""}"><label for="cc-i-${key}">${esc(label)}</label><select id="cc-i-${key}" data-key="${key}"${opt.help?` aria-describedby="cc-help-${key}"`:""}>${options.map(([v,t])=>`<option value="${esc(v)}"${s[key]===v?" selected":""}>${esc(t)}</option>`).join("")}</select>${opt.help?`<small id="cc-help-${key}">${esc(opt.help)}</small>`:""}</div>`;
}
function field(key,label,u,opt={}) {
  const args=Object.entries({min:opt.min,max:opt.max,positive:opt.positive?1:undefined,int:opt.int?1:undefined}).filter(([,v])=>v!==undefined).map(([k,v])=>` data-${k}="${v}"`).join("");
  return `<div class="field ${opt.full?"full":""}"><label for="cc-i-${key}">${esc(label)}</label><div class="inputwrap"><input type="text" id="cc-i-${key}" autocomplete="off" spellcheck="false" inputmode="${opt.int?"numeric":"decimal"}" data-key="${key}" data-label="${esc(label)}" maxlength="26" ${opt.optional?'data-optional="1"':"required"}${args} value="${esc(showValue(s[key]))}" aria-describedby="cc-unit-${key}${opt.help?" cc-help-"+key:""}"><span class="unit" id="cc-unit-${key}">${esc(u)}</span></div>${opt.help?`<small id="cc-help-${key}">${esc(opt.help)}</small>`:""}</div>`;
}
const positive={positive:true};
const nonnegative={min:0};
const fields=(...items)=>items.join("");
const groupLabel=text=>`<div class="fieldgroup">${esc(text)}</div>`;
function readFields(root) {
  const n={},invalid=[];
  root.querySelectorAll("input[data-key]").forEach(input=>{
    input.removeAttribute("aria-invalid");
    const d=input.dataset;
    if (d.optional && input.value.trim()==="") return;
    const x=parseNum(input.value);
    let message="";
    if(!Number.isFinite(x)) message="введите число";
    else if(d.positive && x<=0) message="значение должно быть больше нуля";
    else if((d.min!==undefined && x<+d.min) || (d.max!==undefined && x>+d.max)) {
      if(d.min!==undefined && d.max!==undefined) message=`допустимый диапазон ${fmt(+d.min)}…${fmt(+d.max)}`;
      else message=d.min!==undefined?`минимум ${fmt(+d.min)}`:`максимум ${fmt(+d.max)}`;
    } else if(d.int && !Number.isInteger(x)) message="введите целое число";
    if(message) {input.setAttribute("aria-invalid","true");invalid.push({key:d.key,msg:`${d.label} — ${message}.`});}
    n[d.key]=x;
  });
  if(invalid.length) throw new CalcError(invalid[0].msg,invalid.map(i=>i.key));
  return n;
}
function source(key){const [name,url]=links[key];return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`;}
function method(content){return `<details class="method" data-cc-method><summary>Методика и исходные данные</summary><div class="methodbody">${content}</div></details>`;}
const pp=t=>`<p>${t}</p>`;
const formula=t=>`<p class="formula">${t}</p>`;
const note=t=>`<p class="note">${t}</p>`;
function metrics(rows,cls="kv"){return `<dl class="${cls}">${rows.map(([name,v])=>`<div><dt>${esc(name)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;}
function answer(label,value,u,caption,rows,options={}) {
  const block=`<div><div class="outlabel">${esc(label)}</div><div class="big"><strong${options.verbal?' class="verbal"':""}>${esc(value)}</strong>${u?`<span>${esc(u)}</span>`:""}</div><p class="outcaption">${esc(caption)}</p></div>`;
  return `<div class="outcard${options.wide?" wideout":""}">${block}${rows?.length?metrics(rows):""}</div>`;
}
function curvePlot(title,chart,current,unitsX,unitsY,caption) {
  const max=Math.max(0,...chart.map(p=>p[1]));
  return `<figure class="plot"><h3>${esc(title)}</h3>${chart.map(([x,y])=>`<div class="curverow${Math.abs(x-current)<1e-7?" active":""}"><span>${unit(x,unitsX)}</span><div class="railbar" aria-hidden="true"><div class="fillbar" style="width:${max?100*y/max:0}%"></div></div><b>${unit(y,unitsY)}</b></div>`).join("")}<figcaption>${esc(caption)}</figcaption></figure>`;
}
function tableBox(title,headers,rows,caption="",wide=false) {
  return `<section class="tablebox"><h3>${esc(title)}</h3>${wide?'<p class="scrollhint">Сдвиньте таблицу в сторону, чтобы увидеть все столбцы.</p>':""}<div class="tablescroll" tabindex="0" role="region" aria-label="${esc(title)}"><table class="numbers${wide?" tablewide":""}"><thead><tr>${headers.map(v=>`<th scope="col">${esc(v)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr${r.strong?' class="total"':""}><th scope="row">${esc(r.cells[0])}</th>${r.cells.slice(1).map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${caption?`<p class="subcaption">${esc(caption)}</p>`:""}</section>`;
}
const row=(cells,strong=false)=>({cells,strong});
function engineeringShell(form,how,help="") {
  return `<div class="calcgrid"><section class="box"><h3>Исходные данные</h3><div class="fields">${form}</div>${help?`<p class="helper">${help}</p>`:""}</section><div data-cc-result role="status" aria-live="polite" aria-atomic="true"></div></div><div class="lower" data-cc-extra></div>${method(how)}`;
}

class CalcError extends Error {
  constructor(message, keys = []) { super(message); this.keys = keys; }
}
const carrier = {t:[25,30,35,40,45], q:[113.5,107.7,100.9,93.4,85.2]};
const monoRefs = {c100:{q:100.9,m:20,name:"Carrier 30RB100S"},c160:{q:157.9,m:32,name:"Carrier 30RB160S"}};
const daikin = {d014:{q:12,m:.9,line:.06},d025:{q:19.9,m:1.5,line:.12},d033:{q:28.9,m:2,line:.12}};
const hanbell = {
  te:[-10,-5,0,5,10],tc:[35,45,55],
  q:[[35.2,43.9,54,65.7,79.2],[30.3,38.2,47.4,58,70.3],[21.6,31,39.9,49.3,60.3]],
  p:[[12.3,12.9,13.4,14,14.4],[14.3,15,15.6,16.3,16.9],[17.9,18.6,19.4,20.1,20.9]]
};
const trane = {t:[25,30,35],q:[306.3,290.5,274.2],p:[49.7,54.8,60.8]};
function interp(x, axis, values) {
  if (x < axis[0] || x > axis[axis.length-1]) throw new CalcError("Точка за пределами выбранной характеристики.");
  const index = Math.max(1,axis.findIndex(v=>v>=x));
  const part = (x-axis[index-1])/(axis[index]-axis[index-1]);
  return values[index-1] + part*(values[index]-values[index-1]);
}
function checkRange(x,axis,label,keys) {
  if (x<axis[0] || x>axis[axis.length-1]) {
    throw new CalcError(`${label} должна быть в пределах ${fmt(axis[0])}…${fmt(axis[axis.length-1])} °C. Для другого диапазона нужны соответствующие данные.`,keys);
  }
}
function chargeMono(s,n) {
  const ref=s.mModel==="own"?{q:n.mRefQ,m:n.mRefM,name:"Свой паспортный аналог"}:monoRefs[s.mModel];
  const k=ref.m/ref.q;
  return {ref,k,m:n.mQ*k,ratio:n.mQ/ref.q};
}
function chargeRemote(s,n) {
  const model=daikin[s.rMode],count=model?1:n.rN,L=n.rL,V=n.rV;
  const q=model?model.q:n.rQ;
  const machine=model?model.m:q*n.rK;
  const liquid=L*count*(model?model.line:n.rLiquid);
  const gasLength=n.rD??L;
  const gas=model?0:gasLength*count*n.rGas;
  const condenser=V*count*(model ? 0.38 : n.rCondK);
  if(model && L>50) throw new CalcError("Для этой серии предельная эквивалентная длина составляет 50 м. Введённая длина уже превышает этот предел.",["rL"]);
  return {q,count,machine,liquid,gas,condenser,total:machine+liquid+gas+condenser,model:!!model};
}
function capacityAir(s,n) {
  const own=s.aMode==="own";
  let xs,ys;
  if(own) {
    if(n.aNom===n.aOtherT) throw new CalcError("Задайте разные температуры для двух паспортных точек.",["aNom","aOtherT"]);
    const points=[[n.aNom,n.aQ],[n.aOtherT,n.aOtherQ]].sort((a,b)=>a[0]-b[0]);
    xs=points.map(p=>p[0]);ys=points.map(p=>p[1]);
  } else {
    xs=carrier.t;
    checkRange(n.aNom,xs,"Номинальная температура воздуха",["aNom"]);
    const factor=n.aQ/interp(n.aNom,xs,carrier.q);
    ys=carrier.q.map(q=>q*factor);
  }
  checkRange(n.aWork,xs,"Расчётная температура воздуха",["aWork"]);
  const q=interp(n.aWork,xs,ys),delta=q-n.aQ;
  const chart=Array.from(new Set([...xs,n.aNom,n.aWork])).sort((a,b)=>a-b).map(t=>[t,interp(t,xs,ys)]);
  return {q,delta,percent:100*delta/n.aQ,chart};
}
function compressor(s,n) {
  const te=s.cInput==="water"?n.cWater-n.cEvapGap:n.cTe;
  const tc=n.cAir+n.cGap;
  if(tc<=te) throw new CalcError("Температура конденсации должна превышать температуру кипения.",["cAir","cGap",s.cInput==="water"?"cWater":"cTe"]);
  if(s.cMode==="map") {
    checkRange(te,hanbell.te,"Температура кипения",s.cInput==="water"?["cWater","cEvapGap"]:["cTe"]);
    checkRange(tc,hanbell.tc,"Температура конденсации",["cAir","cGap"]);
    const byCond=table=>table.map(row=>interp(te,hanbell.te,row));
    const powers=byCond(hanbell.p),p=interp(tc,hanbell.tc,powers),q=interp(tc,hanbell.tc,byCond(hanbell.q));
    const chart=Array.from(new Set([...hanbell.tc,tc])).sort((a,b)=>a-b).map(t=>[t-n.cGap,interp(t,hanbell.tc,powers)]);
    return {te,tc,p,q,cop:q/p,chart};
  }
  if(n.cRefTc<=n.cRefTe) throw new CalcError("В опорном режиме температура конденсации должна превышать температуру кипения.",["cRefTc","cRefTe"]);
  const ideal=(e,c)=>(e+273.15)/(c-e);
  const efficiency=(n.cRefQ/n.cRefP)/ideal(n.cRefTe,n.cRefTc);
  if(efficiency>=1) throw new CalcError("Опорный холодильный коэффициент достигает предела Карно или превышает его. Проверьте температуры и потребление компрессора.",["cRefP","cRefQ","cRefTe","cRefTc"]);
  const cop=ideal(te,tc)*efficiency;
  return {te,tc,p:n.cLoad/cop,q:n.cLoad,cop,efficiency};
}
function waterChiller(s,n) {
  let curve=trane;
  if(s.wSource==="own") {
    if(n.wT1>=n.wT2) throw new CalcError("Температура второй паспортной точки должна быть выше первой.",["wT1","wT2"]);
    curve={t:[n.wT1,n.wT2],q:[n.wQ1,n.wQ2],p:[n.wP1,n.wP2]};
  }
  checkRange(n.wBase,curve.t,"Базовая температура воды",["wBase"]);
  checkRange(n.wWork,curve.t,"Расчётная температура воды",["wWork"]);
  const at=t=>{
    const available=interp(t,curve.t,curve.q),fullP=interp(t,curve.t,curve.p),cop=available/fullP;
    const load=s.wMode==="full"?available:n.wLoad;
    return {t,available,fullP,cop,load,p:load/cop,day:n.wHours*load/cop,enough:load<=available+1e-8};
  };
  const now=at(n.wWork),base=at(n.wBase);
  if(!now.enough||!base.enough) {
    const failing=!now.enough?now:base;
    throw new CalcError(`При ${fmt(failing.t)} °C доступно ${fmt(failing.available,1)} кВт холода. Уменьшите нагрузку или выберите режим полной мощности.`,["wLoad"]);
  }
  return {now,base,rows:Array.from(new Set([...curve.t,n.wBase,n.wWork])).sort((a,b)=>a-b).map(at)};
}


const configs={
  mono:{name:"Моноблок",description:"Вентиляторы встроенного конденсатора",screw:3.2,centrif:3.6,fan:.025,pump:.010,price:32000,maint:.018},
  remote:{name:"Выносной конденсатор",description:"Вентиляторы выносного конденсатора",screw:3.4,centrif:3.8,fan:.030,pump:.010,price:35000,maint:.018},
  wet:{name:"Чиллер с градирней",description:"Вентиляторы градирни",screw:5.6,centrif:6.3,fan:.012,pump:.028,price:43500,maint:.022}
};
const ids=Object.keys(configs);
function typical(id,type,rated) {
  const c=configs[id],cop=c[type];
  const cap=rated*c.price*(type==="centrif"?1.13:1)/1e6;
  return {rated,cop,p:rated/cop,fan:rated*c.fan,pump:rated*c.pump,cap,service:cap*1000*c.maint};
}
function profileKey(id,type,key){return `${id}_${type}_${key}`;}
function getProfile(s,n,id) {
  const type=s[id+"Type"];
  if(s[id+"Mode"]==="preset") return typical(id,type,n.eQ);
  const val=key=>n[profileKey(id,type,key)],rated=val("rated");
  const fromCop=s[profileKey(id,type,"entry")]!=="power";
  const cop=fromCop?val("cop"):rated/val("p");
  return {rated,cop,p:rated/cop,fan:val("fan"),pump:val("pump"),cap:val("cap"),service:val("service")};
}
function operating(s,n,id) {
  const v=getProfile(s,n,id);
  const demand=n.eQ*n.eLoad;
  if(v.rated+1e-7<demand) throw new CalcError(`${configs[id].name} покрывает ${fmt(v.rated,1)} кВт из ${fmt(demand,1)} кВт средней нагрузки. Уточните установленную мощность или режим работы.`,[profileKey(id,s[id+"Type"],"rated"),"eQ","eLoad"]);
  const hours=n.eHours*n.eDays,activeHours=demand>0?hours:0;
  const compressor=demand/v.cop;
  const compEnergy=compressor*hours,auxEnergy=(v.fan+v.pump)*activeHours;
  const electricity=compEnergy+auxEnergy;
  const rejection=(demand+compressor)*hours;
  const volume=id==="wet"?rejection*(n.eEvap/100)*3600/(2430*1000):0;
  const energyCost=electricity*n.eTariff,waterCost=volume*n.eWater,service=v.service*1000;
  const cost=energyCost+waterCost+service,cap=v.cap*1e6;
  return {...v,id,demand,hours,activeHours,compressor,compEnergy,auxEnergy,electricity,volume,energyCost,waterCost,service,cost,cap,tco:cap+n.eYears*cost,peakOK:v.rated+1e-7>=n.eQ};
}
function payback(air,wet,years) {
  const delta=wet.cap-air.cap,saving=air.cost-wet.cost,net=saving*years-delta,tol=1e-6;
  if(delta>tol && saving>tol) return {kind:"pay",years:delta/saving,delta,saving,net};
  if(delta>tol) return {kind:"never",delta,saving,net};
  if(delta < -tol && saving < -tol) return {kind:"reverse",years:delta/saving,delta,saving,net};
  if(Math.abs(delta)<=tol && Math.abs(saving)<=tol) return {kind:"equal",delta,saving,net};
  if(Math.abs(delta)<=tol && saving < -tol) return {kind:"higher",delta,saving,net};
  return {kind:"start",delta,saving,net};
}


function monoForm() {
  const own=s.mModel==="own";
  const f=fields(field("mQ","Холодопроизводительность чиллера","кВт",{...positive,full:true}),
    pick("mModel","Машина для сравнения",[["c100","Carrier 30RB100S · R410A"],["c160","Carrier 30RB160S · R410A"],["own","Свои паспортные данные"]],{full:true}),
    own?field("mRefQ","Мощность аналога","кВт",positive)+field("mRefM","Полная заправка аналога","кг",positive):"");
  return engineeringShell(f,formula("Масса хладагента = мощность чиллера × (заправка аналога / мощность аналога).")+
    pp("В каталоге Carrier 30RB100S указано 20 кг R410A при 100,9 кВт. У модели 30RB160S два контура по 16 кг при суммарных 157,9 кВт. Номинальный режим соответствует воде 12/7 °C и воздуху 35 °C.")+
    pp("Для своего аналога укажите заправку всех контуров. Сопоставляйте машины с одинаковым хладагентом и близкой конструкцией теплообменников. Размер ресивера и геометрия теплообменников влияют на результат.")+
    pp(source("carrier")),"Оценка для подбора и сметы. Сервисную массу заправки берут с таблички конкретной машины или из её документации.");
}
function monoResult(n) {
  const v=chargeMono(s,n);
  const result=answer("Ориентировочная масса хладагента",fmt(v.m,2),"кг","Полная заправка всех контуров моноблока.",[
    ["Удельная заправка",unit(v.k,"кг/кВт",3)],["Мощность аналога",unit(v.ref.q,"кВт")],["Заправка аналога",unit(v.ref.m,"кг")]
  ]);
  const extra=v.ratio>1.5||v.ratio<.67?note("Мощность заметно отличается от мощности аналога. Для сметной оценки подберите более близкий типоразмер."): "";
  return {result,extra};
}
function remoteForm() {
  const own=s.rMode==="own";
  const f=fields(pick("rMode","Основа расчёта",[["own","Своя мощность и коэффициенты"],["d014","Daikin EWLQ014 · 12 кВт · R410A"],["d025","Daikin EWLQ025 · 19,9 кВт · R410A"],["d033","Daikin EWLQ033 · 28,9 кВт · R410A"]],{full:true}),
    own?field("rQ","Мощность всего чиллера","кВт",positive)+field("rN","Одинаковых контуров","шт.",{min:1,max:100,int:true}):"",
    field("rL","Жидкостная линия одного контура","м",{min:0,help:"В одну сторону, по фактической длине трубы."}),
    field("rV","Объём конденсатора на контур","л",{positive:true,help:"Внутренний объём трубок со стороны хладагента."}),
    own?fields(field("rD","Длина нагнетательной линии","м",{min:0,optional:true,full:true,help:"При одинаковой длине обеих труб это поле можно оставить пустым."}),groupLabel("Удельные массы по документации оборудования"),
      field("rK","Машина без трассы и конденсатора","кг/кВт",positive),
      field("rCondK","Хладагент в конденсаторе","кг/л",positive),
      field("rLiquid","Жидкостная линия","кг/м",positive),
      field("rGas","Нагнетательная линия","кг/м",{min:0,help:"Укажите 0, если масса включена в коэффициенты изготовителя."})):"");
  return engineeringShell(f,formula("M = Q × kмаш + N × [V × kконд + Lжидк × kжидк + Lнагн × kнагн].")+
    pp("Q — суммарная холодопроизводительность. Число одинаковых контуров N применяется только к наружным конденсаторам и линиям. По умолчанию трубы имеют одинаковую длину. Для другой длины нагнетательной трубы есть отдельное поле. Если контуры различаются, посчитайте каждый отдельно и сложите результаты.")+
    pp("В примере для своего типоразмера удельная масса машины получена из 1,5 кг / 19,9 кВт. Коэффициенты примера относятся к схеме EWLQ025 и R410A. Для своей установки укажите данные именно её конденсатора, хладагента и диаметров труб. Учтите отдельный ресивер в паспортном запасе, если он предусмотрен.")+
    pp("Для трёх выбранных типоразмеров Daikin применяется формула изготовителя M = M₀ + kжидк × L + 0,38 × V. Значения M₀ и kжидк задаёт типоразмер. Максимальная эквивалентная длина с сопротивлениями фасонных деталей — 50 м, перепад высот — до 30 м.")+
    pp(source("daikin")),"Результат — ориентир для комплектации. Фактическую заправку системы определяют по документации производителя.");
}
function remoteResult(n) {
  const v=chargeRemote(s,n);
  const rows=[["Хладагент в машине",unit(v.machine,"кг",2)],["Выносной конденсатор",unit(v.condenser,"кг",2)],
    ["Жидкостная линия",unit(v.liquid,"кг",2)]];
  if(!v.model && n.rGas>0) rows.push(["Нагнетательная линия",unit(v.gas,"кг",2)]);
  return {result:answer("Ориентировочная заправка системы",fmt(v.total,2),"кг",
    `${unit(v.q,"кВт")} холода · ${v.count===1?"один контур":`число контуров ${fmt(v.count)}`}.`,rows),
    extra:""};
}
function airForm() {
  const own=s.aMode==="own";
  const f=fields(pick("aMode","Температурная характеристика",[["carrier","По кривой Carrier 30RB100S"],["own","По двум своим паспортным точкам"]],{full:true}),
    field("aQ","Номинальная холодопроизводительность","кВт",positive),field("aNom","Номинальная температура воздуха","°C"),
    own?groupLabel("Вторая паспортная точка")+field("aOtherT","Температура воздуха","°C")+field("aOtherQ","Холодопроизводительность","кВт",positive):"",
    groupLabel("Расчётный режим"),field("aWork","Температура воздуха у конденсатора","°C",{full:true,help:own?"В пределах ваших паспортных точек.":"Расчётный диапазон от 25 до 45 °C."}));
  return engineeringShell(f,formula("Qрасч = Qном × Qкарты(Tрасч) / Qкарты(Tном).")+
    pp("Паспортная кривая Carrier 30RB100S задана для воды 7 °C на выходе из испарителя. При замене номинальной мощности сохраняется форма кривой. Для другой модели это оценка по аналогу.")+
    pp("В режиме своих данных задайте две точки одной машины при одной температуре охлаждённой воды и одинаковой конфигурации. Между точками используется линейная интерполяция. Обе температуры должны лежать в границах выбранной характеристики.")+pp(source("carrier")));
}
function airResult(n) {
  const v=capacityAir(s,n);
  return {result:answer("Доступная холодопроизводительность",fmt(v.q,1),"кВт",`При температуре воздуха ${unit(n.aWork,"°C")}.`,[
    ["Номинальный режим",unit(n.aQ,"кВт")],["Изменение мощности",`${signed(v.delta)} кВт`],["Изменение к номиналу",`${signed(v.percent)} %`]]),
    extra:curvePlot("Холодопроизводительность по температуре воздуха",v.chart,n.aWork,"°C","кВт","Выделен расчётный режим. Шкала длины полос начинается с нуля.")};
}
function compressorForm() {
  const map=s.cMode==="map",water=s.cInput==="water";
  const f=fields(pick("cMode","Способ расчёта",[["map","Карта Hanbell RC2-100 · R134a"],["own","Свой компрессор при заданной нагрузке"]],{full:true}),
    field("cAir","Воздух на входе конденсатора","°C",{min:-70,max:80}),field("cGap","Конденсация выше воздуха на","К",{positive:true,max:60}),
    field("cHours","Время работы компрессора","ч",{min:0,full:true,help:"Число часов в выбранном температурном режиме."}),
    pick("cInput","Как задать режим испарителя",[["te","Температура кипения хладагента"],["water","Температура охлаждённой жидкости на выходе"]],{full:true}),
    water?field("cWater","Жидкость на выходе испарителя","°C",{min:-60,max:50})+field("cEvapGap","Жидкость теплее кипения на","К",{positive:true,max:40}):
      field("cTe","Температура кипения хладагента","°C",{full:true,min:-80,max:50}),
    map?"":fields(groupLabel("Паспортная точка своего компрессора"),field("cRefQ","Холодопроизводительность","кВт",positive),
      field("cRefP","Электрическая мощность компрессора","кВт",positive),field("cRefTe","Кипение в паспортной точке","°C",{min:-80,max:50}),
      field("cRefTc","Конденсация в паспортной точке","°C",{min:-40,max:100}),groupLabel("Расчётная нагрузка"),field("cLoad","Требуемая мощность холода","кВт",{...positive,full:true})));
  const how=formula("Электроэнергия, кВт·ч = мощность компрессора в выбранном режиме, кВт × время работы, ч.")+
    formula("Tконд = Tвозд + ΔTконд. Если задана жидкость, Tкип = Tжидк − ΔTисп.")+
    pp("Карта Hanbell RC2-100 даёт электрическую мощность одного компрессора и его холодопроизводительность в режиме полной производительности. Данные для R134a, 50 Гц, перегрева 5 К, без переохлаждения и экономайзера. В выбранном фрагменте кипение от −10 до +10 °C, конденсация от +35 до +55 °C. Между точками применяется билинейная интерполяция.")+
    pp("Для своей машины расчёт ведётся при фиксированной нагрузке. В опорной точке вычисляется доля от COP цикла Карно, затем эта доля принимается постоянной. COPКарно = (Tкип + 273,15) / (Tконд − Tкип). Pкомп = Qнагрузки / COP. Это приближение для соседних режимов. Доступную холодопроизводительность и диапазон регулирования своей машины проверяйте по её карте.")+
    pp(source("hanbell")+" · "+source("carnot"));
  return engineeringShell(f,how,map?"Паспортная карта одного винтового компрессора. Электроэнергия насосов и вентиляторов учитывается отдельно.":"Расчёт по паспортной точке оценивает электрическую мощность для заданной тепловой нагрузки.");
}
function compressorResult(n) {
  const v = compressor(s, n);
  const hours = n.cHours;
  const rows = [
    ["Потребляемая мощность компрессора", unit(v.p, "кВт", 2)],
    ["Время работы", unit(hours, "ч", 2)],
    ["Температура кипения", unit(v.te, "°C")],
    ["Температура конденсации", unit(v.tc, "°C")],
    ["Холодопроизводительность", unit(v.q, "кВт")],
    ["Холодильный коэффициент COP", fmt(v.cop, 2)]
  ];
  const caption = s.cMode === "map" ? "Один компрессор на полной производительности." : "При заданной холодильной нагрузке.";
  const result = answer("Электроэнергия компрессора за выбранное время", fmt(v.p * hours, 2), "кВт·ч", caption, rows);
  const extra = v.chart ? curvePlot(
    "Расход электроэнергии при разной температуре воздуха",
    v.chart.map(([temp, power]) => [temp, power * hours]),
    n.cAir, "°C", "кВт·ч",
    `Во всех точках время работы ${unit(hours, "ч", 2)}, температура кипения ${unit(v.te, "°C")} и температурный напор конденсатора ${unit(n.cGap, "К")}.`
  ) : "";
  return {result, extra};
}
function waterForm() {
  const own=s.wSource==="own";
  return engineeringShell(fields(pick("wSource","Характеристика машины",[["trane","Trane RTWS 85 High Efficiency"],["own","Свои две паспортные точки"]],{full:true}),
    pick("wMode","Режим сравнения",[["load","Одинаковая холодильная нагрузка"],["full","Полная мощность в каждой точке"]],{full:true}),
    field("wBase","Вода на входе в конденсатор, базовый режим","°C"),field("wWork","Вода на входе в конденсатор, расчётный режим","°C"),
    s.wMode==="load"?field("wLoad","Нагрузка на испарителе","кВт",{min:0}):"",
    field("wHours","Работа за сутки","ч/сут",{min:0,max:24}),
    own?fields(groupLabel("Паспортная точка при более холодной воде"),field("wT1","Вода на входе конденсатора","°C"),field("wQ1","Доступный холод","кВт",positive),
      field("wP1","Потребление чиллера","кВт",positive),groupLabel("Паспортная точка при более тёплой воде"),field("wT2","Вода на входе конденсатора","°C"),
      field("wQ2","Доступный холод","кВт",positive),field("wP2","Потребление чиллера","кВт",positive)):""),
    formula("COP = Qполная / Pполная. При заданной нагрузке P ≈ Qнагрузки / COP. Электроэнергия за сутки = P × часы работы.")+
    pp("В карте Trane RTWS 85 High Efficiency приняты 50 Гц и 7 °C на выходе испарителя. Для воды на входе конденсатора от 25 до 35 °C интерполируются отдельно полная холодопроизводительность и потребление. Для своих данных берите точки при одинаковых условиях со стороны испарителя.")+
    pp("При заданной нагрузке используется COP полной нагрузки при выбранной температуре. Реальное потребление на частичной нагрузке зависит от регулирования компрессора. В режиме полной мощности сравниваются фактические табличные режимы, охлаждающая нагрузка в них различается. Внешние насосы и вентилятор градирни учитываются в экономических расчётах.")+
    pp(source("trane")));
}
function waterResult(n) {
  const {now,base,rows}=waterChiller(s,n);
  return {result:answer("Электрическая мощность чиллера",fmt(now.p,2),"кВт",`Вода на входе конденсатора ${unit(now.t,"°C")}.`,[
    ["Холодильный коэффициент COP",fmt(now.cop,2)],["Электроэнергия за сутки",unit(now.day,"кВт·ч",1)],["Изменение за сутки",`${signed(now.day-base.day,1)} кВт·ч`],["Доступная мощность холода",unit(now.available,"кВт")]]),
    extra:tableBox("Режимы водоохлаждаемого чиллера",["Вода на входе в конденсатор, °C","Доступно холода, кВт","COP","Потребление, кВт","Энергия за сутки, кВт·ч"],
      rows.map(r=>row([fmt(r.t),fmt(r.available,1),fmt(r.cop,2),r.enough?fmt(r.p,2):"Мало холода",r.enough?fmt(r.day,1):"—"],r.t===n.wWork)),
      s.wMode==="load"?`Нагрузка во всех строках ${unit(n.wLoad,"кВт")}. Выделен расчётный режим.`:"В каждой строке чиллер работает на полной мощности. Выделен расчётный режим.",true)};
}

function seedOwn(id) {
  const type=s[id+"Type"],key=k=>profileKey(id,type,k);
  if(s[key("entry")]!==undefined) return;
  const raw=parseNum(s.eQ),q=Number.isFinite(raw)&&raw>0?raw:defaults.eQ;
  const p=typical(id,type,q);
  for(const k of ["rated","cop","p","fan","pump","cap","service"]) s[key(k)]=Number(p[k].toFixed(5));
  s[key("entry")]="cop";
}
function parameterCard(id) {
  const c=configs[id],type=s[id+"Type"],custom=s[id+"Mode"]==="own",key=k=>profileKey(id,type,k);
  if(custom) seedOwn(id);
  const picks=pick(id+"Mode","Исходные данные",[["preset","Типовой пример"],["own","Свои параметры"]])+
    pick(id+"Type","Тип компрессора",[["screw","Винтовой"],["centrif","Центробежный"]]);
  const own=custom?fields(field(key("rated"),"Номинальная мощность холода","кВт",positive),
    pick(key("entry"),"Паспортные данные компрессора",[["cop","По COP компрессора"],["power","По потребляемой мощности"]]),
    s[key("entry")]==="power"?field(key("p"),"Потребление при полной нагрузке","кВт",positive):field(key("cop"),"COP компрессора · Qхол / Pкомп","кВт/кВт",positive),
    field(key("fan"),c.description,"кВт",nonnegative),field(key("pump"),"Насосы системы","кВт",nonnegative),
    field(key("cap"),"Вложения в готовую систему","млн ₽",nonnegative),field(key("service"),"Обслуживание","тыс. ₽/год",nonnegative)):"";
  return `<section class="profile"><h4>${esc(c.name)}</h4><div class="fields">${picks}${own}</div>${custom?"":`<div id="cc-preset-${id}"></div>`}</section>`;
}
function snapshotPresets(root, relevant) {
  const q=parseNum(s.eQ);
  for(const id of relevant) {
    const node=root.querySelector("#cc-preset-"+id);
    if(!node) continue;
    if(!Number.isFinite(q)||q<=0){node.textContent="Введите мощность проектной нагрузки.";continue;}
    const v=typical(id,s[id+"Type"],q);
    node.innerHTML=metrics([["Холодопроизводительность",unit(v.rated,"кВт")],["COP компрессора",fmt(v.cop,2)],
      ["Вентиляторы",unit(v.fan,"кВт",2)],["Насосы",unit(v.pump,"кВт",2)],
      ["Вложения",unit(v.cap,"млн ₽",3)],["Обслуживание",unit(v.service,"тыс. ₽/год",1)]],"preset-values");
  }
}
function financeMethod(isPay) {
  return method(formula("Qср = Qпроекта × kзагр. Часы за год = ч/сут × сут/год. Pкомп, ср = Qср / COPкомп.")+
    pp("В типовом примере установленная холодопроизводительность равна проектной. В режиме «Свои параметры» можно указать свой типоразмер, потребление компрессора или его COP. Все схемы должны обеспечивать одинаковую среднюю нагрузку. Если установленной мощности недостаточно для пика, рядом с результатом появится пояснение.")+
    pp("В модели COP компрессора постоянен при изменении нагрузки. Введите среднюю мощность насосов и вентиляторов за часы работы. При нулевой нагрузке установка выключена. Введите потребление насоса холодного контура на одинаковой основе у всех вариантов. Для градирни добавьте насос конденсаторного контура. Если в паспорте указано потребление всей установки, выделите мощность компрессора, чтобы избежать двойного учёта вентиляторов и насосов.")+
    formula("Испарение, м³/год = (Qср + Pкомп, ср) × часы × 3 600 × доля испарения / (2 430 × 1 000).")+
    pp("Доля испарения — часть тепла конденсатора, уходящая на испарение воды. В формулу она входит в долях единицы. Теплота парообразования принята 2 430 кДж/кг, плотность воды 1 000 кг/м³. Тепло от насосов и трубопроводов отдельно не моделируется. Оплата воды относится исключительно к испарившемуся объёму. Циркуляционный расход, продувка и капельный унос в плату за воду не входят.")+
    pp("Годовые расходы складываются из электроэнергии, испарившейся воды и годового обслуживания. Вложения включают поставку и монтаж всей системы, включая выносной конденсатор или градирню и обвязку. Вводите все цены на одной базе по НДС.")+
    formula(isPay?"Простой срок окупаемости = дополнительные вложения / годовая экономия.":"Совокупные затраты = вложения + годовые расходы × срок сравнения.")+
    pp("Тарифы и годовые расходы постоянны. Дисконтирование и остаточная стоимость не учитываются. Стоимости и COP типовых комплектов служат примером для сравнения. Для проекта перенесите значения из своих коммерческих предложений.")+
    pp(source("tower")));
}
let showProfiles=false;
function ecoForm(isPay) {
  const idsHere=isPay?[s.eBase,"wet"]:ids;
  const general=fields(isPay?pick("eBase","Воздушная система для сравнения",[["mono","Моноблок"],["remote","Выносной воздушный конденсатор"]],{full:true}):"",
    field("eQ","Пиковая нагрузка по холоду","кВт",positive),field("eLoad","Коэффициент загрузки","0…1",{min:0,max:1}),
    field("eHours","Работа в сутки","ч/сут",{min:0,max:24}),field("eDays","Рабочие дни в году","сут/год",{min:0,max:366,int:true}),
    field("eTariff","Цена электроэнергии","₽/кВт·ч",nonnegative),field("eWater","Цена воды","₽/м³",nonnegative),
    field("eEvap","Тепло на испарение в градирне","%",{min:0,max:100}),field("eYears","Срок сравнения","лет",{min:1,max:100,int:true}));
  return `<section class="box"><h3>Нагрузка, режим и тарифы</h3><div class="fields ecofields">${general}</div></section>
    <div class="eco-out" data-cc-result role="status" aria-live="polite" aria-atomic="true"></div>
    <details data-cc-profiles class="paramsect"${showProfiles?" open":""}><summary>Параметры чиллеров и типы компрессоров</summary><div class="profiles" style="--count:${idsHere.length}">${idsHere.map(parameterCard).join("")}</div>
    <p class="params-help">Выберите «Свои параметры», чтобы ввести данные из КП. Вентиляторы и насосы задаются средней электрической мощностью за часы работы.</p></details>
    <div class="lower" data-cc-extra></div>${financeMethod(isPay)}`;
}
function moneyChart(outputs) {
  const biggest=Math.max(1,...outputs.map(o=>o.cost));
  return `<figure class="plot"><h3>Структура годовых расходов</h3>${outputs.map(o=>`<div class="stackline"><span>${esc(configs[o.id].name)}</span><div class="stackrail" aria-hidden="true">${[[o.energyCost,"electric"],[o.waterCost,"aqua"],[o.service,"service"]].map(([v,c])=>`<span class="${c}" style="width:${100*v/biggest}%"></span>`).join("")}</div><b>${millions(o.cost)}</b></div>`).join("")}<figcaption class="legend"><span><i class="electric"></i>Электроэнергия</span><span><i class="aqua"></i>Испарившаяся вода</span><span><i class="service"></i>Обслуживание</span></figcaption></figure>`;
}
function peakMessage(outputs) {
  const low=outputs.filter(o=>!o.peakOK);
  return low.length?`<div class="splitnote">${note(`При средней нагрузке холода хватает. Для покрытия пика потребуется увеличить установленную мощность (${low.map(o=>configs[o.id].name).join(", ")}). Это ограничение нужно учесть при выборе.`)}</div>`:"";
}
function comparison(n) {
  const outputs=ids.map(id=>operating(s,n,id));
  const minval=k=>Math.min(...outputs.map(o=>o[k]));
  const best=k=>outputs.filter(o=>Math.abs(o[k]-minval(k))<.5).map(o=>configs[o.id].name).join(" / ");
  const bestCost=minval("tco");
  const result=answer("Минимальные затраты за выбранный срок",fmt(bestCost/1e6,2),"млн ₽",`${best("tco")} · вложения и эксплуатация за ${duration(n.eYears)}.`,[
    ["Наименьшие годовые расходы",best("cost")],["Средняя нагрузка по холоду",unit(outputs[0].demand,"кВт")],["График за год",unit(outputs[0].hours,"ч",0)]],{wide:true})+peakMessage(outputs);
  const add=(label,key,d=0,factor=1,strong=false)=>row([label,...outputs.map(o=>fmt(o[key]/factor,d))],strong);
  const rows=[
    add("Мощность холода по паспорту, кВт","rated",1),add("Потребление компрессора при средней нагрузке, кВт","compressor",2),
    add("Энергия компрессора, кВт·ч/год","compEnergy"),add("Энергия насосов и вентиляторов, кВт·ч/год","auxEnergy"),
    add("Электроэнергия всего, кВт·ч/год","electricity"),add("Объём испарения, м³/год","volume",1),
    add("Электроэнергия, ₽/год","energyCost"),add("Испарившаяся вода, ₽/год","waterCost"),add("Обслуживание, ₽/год","service"),
    add("Всего за год, ₽","cost",0,1,true),add("Вложения в систему, ₽","cap"),add(`Всего за ${duration(n.eYears)}, ₽`,"tco",0,1,true)];
  const extra=moneyChart(outputs)+tableBox("Сравнение вариантов",["Показатель",...outputs.map(o=>configs[o.id].name)],rows,
    "Водяной контур замкнут через градирню. Покупная вода в этом сравнении равна объёму испарения. В таблице суммы округлены до рубля.",true);
  return {result,extra};
}
function payResult(n) {
  const air=operating(s,n,s.eBase),wet=operating(s,n,"wet"),v=payback(air,wet,n.eYears);
  const typeName=configs[s.eBase].name;
  const states={
    never:["Не окупается","Годовая экономия не покрывает дополнительные вложения."],
    reverse:["Выгода при покупке",`Градирня дешевле при вводе, но дороже в эксплуатации. Начальное преимущество исчезнет через ${duration(v.years??0)}.`],
    equal:["Затраты равны","Вложения и годовые расходы двух систем совпадают."],
    higher:["Дороже в работе","Начальные вложения равны, у градирни выше годовые расходы."],
    start:["С первого дня","Система с градирней стоит столько же или дешевле при вводе и не увеличивает годовые расходы."]
  };
  const [headline,caption]=v.kind==="pay"?[fmt(v.years,2),v.years>n.eYears?`Срок окупаемости больше выбранного периода (${duration(n.eYears)}).`:`Вложения возвращаются за выбранный период (${duration(n.eYears)}).`]:states[v.kind];
  const result=answer("Простая окупаемость системы с градирней",headline,v.kind==="pay"?yearsLabel(v.years):"",caption,[
    ["Дополнительные вложения",`${signed(v.delta/1e6,3)} млн ₽`],["Экономия за год",`${signed(v.saving/1e6,3)} млн ₽`],
    [`Эффект за ${duration(n.eYears)}`,`${signed(v.net/1e6,3)} млн ₽`]],{wide:true,verbal:v.kind!=="pay"})+peakMessage([air,wet]);
  const years=Array.from(new Set([0,1,Math.ceil(n.eYears/2),n.eYears,...(v.years>0&&v.years<=n.eYears?[v.years]:[])])).sort((a,b)=>a-b);
  const totals=years.map(y=>row([fmt(y,2),millions(air.cap+y*air.cost,3),millions(wet.cap+y*wet.cost,3),`${signed((y*v.saving-v.delta)/1e6,3)} млн ₽`],y===n.eYears));
  const compare=(label,k,d=0,strong=false)=>row([label,fmt(air[k],d),fmt(wet[k],d)],strong);
  const details=[compare("Вложения, ₽","cap"),compare("Электроэнергия, кВт·ч/год","electricity"),compare("Испарение воды, м³/год","volume",1),compare("Электроэнергия, ₽/год","energyCost"),compare("Испарившаяся вода, ₽/год","waterCost"),compare("Обслуживание, ₽/год","service"),compare("Годовые расходы, ₽","cost",0,true)];
  const extra=tableBox("Затраты на две системы",["Показатель",typeName,"Чиллер с градирней"],details)+
    tableBox("Накопленные затраты",["Год",typeName,"Чиллер с градирней","Эффект градирни"],totals,"Положительный эффект означает, что суммарные затраты системы с градирней ниже. В нулевой год учтены только первоначальные вложения.",true);
  return {result,extra};
}

const toolsByKind = {
  mono: {form: monoForm, solve: monoResult},
  remote: {form: remoteForm, solve: remoteResult},
  air: {form: airForm, solve: airResult},
  compressor: {form: compressorForm, solve: compressorResult},
  water: {form: waterForm, solve: waterResult},
  compare: {form: () => ecoForm(false), solve: comparison, variants: () => ids},
  payback: {form: () => ecoForm(true), solve: payResult, variants: () => [s.eBase, "wet"]}
};

const panel = document.createElement("div");
panel.className = "cc-chiller";
let currentTool;

function updateResults() {
  const result = panel.querySelector("[data-cc-result]");
  const extra = panel.querySelector("[data-cc-extra]");
  if (currentTool.variants) snapshotPresets(panel, currentTool.variants());
  try {
    const values = readFields(panel);
    const output = currentTool.solve(values);
    result.innerHTML = output.result;
    extra.innerHTML = output.extra;
  } catch (error) {
    if (!(error instanceof CalcError)) throw error;
    for (const key of error.keys) {
      panel.querySelector("#cc-i-" + key)?.setAttribute("aria-invalid", "true");
    }
    const button = error.keys.length ? '<button type="button" class="gotoerror">Перейти к полю</button>' : "";
    result.innerHTML = `<div class="error"><strong>Уточните исходные данные</strong><span>${esc(error.message)}</span>${button}</div>`;
    extra.replaceChildren();
  }
}

function renderChiller(focusKey) {
  const keepMethodOpen = focusKey && panel.querySelector("[data-cc-method]")?.open;
  panel.innerHTML = currentTool.form();
  if (keepMethodOpen) panel.querySelector("[data-cc-method]").open = true;
  const profiles = panel.querySelector("[data-cc-profiles]");
  if (profiles) {
    profiles.addEventListener("toggle", () => { if (profiles.isConnected) showProfiles = profiles.open; });
  }
  updateResults();
  if (focusKey) panel.querySelector("#cc-i-" + focusKey)?.focus({preventScroll: true});
}

export function showChillerCalculator(article) {
  const next = toolsByKind[article.dataset.chiller];
  if (currentTool === next && panel.parentElement === article) {
    updateResults();
    return;
  }
  currentTool = next;
  article.append(panel);
  renderChiller();
}

panel.addEventListener("input", event => {
  const input = event.target;
  if (!input.matches("input[data-key]")) return;
  s[input.dataset.key] = input.value;
  updateResults();
});

panel.addEventListener("change", event => {
  const select = event.target;
  if (!select.matches("select[data-key]")) return;
  const key = select.dataset.key;
  const previous = s[key];
  if (key.endsWith("_entry") && previous !== select.value) {
    const prefix = key.slice(0, -5);
    const rated = parseNum(s[prefix + "rated"]);
    const from = previous === "power" ? "p" : "cop";
    const sourceValue = parseNum(s[prefix + from]);
    if (rated > 0 && sourceValue > 0) {
      const to = from === "p" ? "cop" : "p";
      s[prefix + to] = Number((rated / sourceValue).toPrecision(12));
    }
  }
  s[key] = select.value;
  const profiles = panel.querySelector("[data-cc-profiles]");
  if (profiles) showProfiles = profiles.open;
  renderChiller(key);
});

panel.addEventListener("click", event => {
  if (!event.target.closest(".gotoerror")) return;
  const input = panel.querySelector("[aria-invalid=true]");
  if (!input) return;
  const collapsed = input.closest("details:not([open])");
  if (collapsed) collapsed.open = true;
  input.focus();
});
