
'use strict';
if(typeof window!=='undefined'){
  if('scrollRestoration' in history)history.scrollRestoration='manual';
}

const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const safe=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[s]);
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i), join=(arr,fn)=>arr.map(fn).join('');
const norm=x=>String(x||'').toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]+/g,' ').trim();
const num=(n,d=1)=>Number(n).toLocaleString('ru-RU',{maximumFractionDigits:d});
const btpId=P.length;
P.push({"url":"https://www.cooling-consalt.ru/engineering/training/btp/","title":"Блочный тепловой пункт (БТП)","b":[["P","Интерактивная 3D-модель блочного теплового пункта. Разнесите узлы, выберите одну из 1 430 деталей и посмотрите сечения по трём осям."]],"intro":"В модели 14 групп и 1 430 деталей. Рассмотрите в сечении пластинчатый теплообменник, насосы и регулирующий клапан.","search":"БТП теплообменник насосы Т1 Т2 тепловые пункты насосно-теплообменный модуль","model61":"btp"});
I['model-btp']=(document.body.dataset.prefix||'')+'assets/img/model-btp.webp';
// Each collection entry has its own public page, cover and geometry.
const trainingParts=[
  {"model61":"ball-valve","title":"Шаровой кран DN 50","group":"Арматура и фильтры","viewer":"valves","intro":"Поверните рукоятку на 90° и посмотрите в разрезе, как отверстие в шаре совмещается с проходом трубы.","search":"запорная арматура кран шаровой запорный фланцевый полный проход шар седла рукоятка dn50 ду50","related":[12,7,14]},
  {"model61":"wedge-gate-valve","title":"Клиновая задвижка DN 100","group":"Арматура и фильтры","viewer":"valves","intro":"Вращайте маховик и следите за подъёмом шпинделя. В разрезе видно, как клин выходит из седел и открывает проход.","search":"запорная арматура клиновая задвижка маховик выдвижной шпиндель клин фланцевая dn100 ду100","related":[12,7,14]},
  {"model61":"butterfly-valve","title":"Дисковый поворотный затвор DN 150","group":"Арматура и фильтры","viewer":"valves","intro":"Выберите вид вдоль потока и поверните диск на 90°. В разрезе можно рассмотреть прилегание диска к манжете.","search":"запорная арматура затвор дисковый поворотный межфланцевый диск манжета рычаг dn150 ду150","related":[12,7,14]},
  {"model61":"globe-valve","title":"Запорный клапан DN 65","group":"Арматура и фильтры","viewer":"valves","intro":"Откройте корпус в разрезе и проследите, как при вращении маховика тарелка поднимается над кольцевым седлом.","search":"запорная арматура клапан вентиль запорный фланцевый проходной тарелка седло шпиндель dn65 ду65","related":[12,7,14]},
  {"model61":"knife-gate-valve","title":"Шиберная задвижка DN 150","group":"Арматура и фильтры","viewer":"valves","intro":"Включите прозрачность корпуса и откройте задвижку. Видно, как винт перемещает поперечину и поднимает плоский нож.","search":"запорная арматура шиберная ножевая задвижка нож винт маховик шибер dn150 ду150","related":[12,7,14]},
  {"model61":"open-direct-tower","title":"Открытая градирня с прямым приводом","group":"Градирни","intro":"В упрощённой модели видны основные узлы градирни. Снимите корпус и проследите путь воды от распределительных труб через ороситель до поддона.","search":"ПРОМХОЛОД градирни В упрощённой модели видны основные узлы градирни. Снимите корпус и проследите путь воды от распределительных труб через ороситель до поддона.","related":[9,48,14]},
  {"model61":"closed-axial-tower","title":"Закрытая градирня с осевым вентилятором","group":"Градирни","intro":"Снимите панели и рассмотрите трубный пучок. Выделите насос орошения, форсунки и каплеуловитель, чтобы увидеть путь воды от поддона и обратно.","search":"ПРОМХОЛОД градирни Снимите панели и рассмотрите трубный пучок. Выделите насос орошения, форсунки и каплеуловитель, чтобы увидеть путь воды от поддона и обратно.","related":[9,48,14]},
  {"model61":"hybrid-axial-tower","title":"Гибридная градирня","group":"Градирни","intro":"Сравните сухую секцию с оребрёнными трубами и орошаемый теплообменник. Выделите насос и распределитель воды над нижней секцией.","search":"ПРОМХОЛОД градирни Сравните сухую секцию с оребрёнными трубами и орошаемый теплообменник. Выделите насос и распределитель воды над нижней секцией.","related":[9,48,14]},
  {"model61":"closed-centrifugal-tower","title":"Закрытая градирня с центробежными вентиляторами","group":"Градирни","intro":"За передней панелью находятся три вентилятора. Снимите кожух и посмотрите, как расположены рабочие колёса, змеевик и система орошения.","search":"ПРОМХОЛОД градирни За передней панелью находятся три вентилятора. Снимите кожух и посмотрите, как расположены рабочие колёса, змеевик и система орошения.","related":[9,48,14]},
  {"model61":"crossflow-direct-tower","title":"Поперечноточная градирня с прямым приводом","group":"Градирни","intro":"Вода из двух верхних бассейнов проходит через форсунки и ороситель. Снимите панели, чтобы увидеть поперечный путь воздуха к вентилятору.","search":"ПРОМХОЛОД градирни Вода из двух верхних бассейнов проходит через форсунки и ороситель. Снимите панели, чтобы увидеть поперечный путь воздуха к вентилятору.","related":[9,48,14]},
  {"model61":"induction-motor-37","title":"Асинхронный электродвигатель на 37 кВт","group":"Электродвигатели","intro":"Снимите подшипниковые щиты и выделите ротор. В разрезе можно рассмотреть обмотку статора, вал и подшипники.","search":"ПРОМХОЛОД электродвигатели Снимите подшипниковые щиты и выделите ротор. В разрезе можно рассмотреть обмотку статора, вал и подшипники.","related":[7,14,34]},
  {"model61":"cantilever-water-pump","title":"Консольный центробежный насос","group":"Насосы","intro":"Разберите насос на узлы. Внутри корпуса видны рабочее колесо, вал, подшипники и торцевое уплотнение.","search":"ПРОМХОЛОД насосы Разберите насос на узлы. Внутри корпуса видны рабочее колесо, вал, подшипники и торцевое уплотнение.","related":[7,66,14]},
  {"model61":"vertical-pe-tank","title":"Вертикальная ёмкость из ПНД","group":"Ёмкости","intro":"Снимите крышку люка и рассмотрите верхние и нижние патрубки. Сбоку на корпусе установлен указатель уровня воды.","search":"ПРОМХОЛОД ёмкости Снимите крышку люка и рассмотрите верхние и нижние патрубки. Сбоку на корпусе установлен указатель уровня воды.","related":[6,7,14]},
  {"model61":"horizontal-twin-tank","title":"Двухсекционный резервуар на 45 м³","group":"Ёмкости","intro":"В разрезе видна перегородка между двумя секциями. Снаружи можно рассмотреть седловые опоры, лестницы и площадки над люками.","search":"ПРОМХОЛОД ёмкости В разрезе видна перегородка между двумя секциями. Снаружи можно рассмотреть седловые опоры, лестницы и площадки над люками.","related":[6,7,14]},
  {"model61":"circulating-water-800","title":"Блок оборотного водоснабжения на 800 м³/ч","group":"Комплексные модели","intro":"Четыре градирни установлены над резервуаром. Проследите путь воды от насосной станции к градирням и посмотрите, как устроена площадка обслуживания.","search":"ПРОМХОЛОД комплексные модели Четыре градирни установлены над резервуаром. Проследите путь воды от насосной станции к градирням и посмотрите, как устроена площадка обслуживания.","related":[9,7,14]},
  {"model61":"paired-tower-station","title":"Две градирни с насосной станцией","group":"Комплексные модели","intro":"Рассмотрите площадку с двумя градирнями и проследите трассу до насосной станции. Внутри расположены бак и пластинчатый теплообменник.","search":"ПРОМХОЛОД комплексные модели Рассмотрите площадку с двумя градирнями и проследите трассу до насосной станции. Внутри расположены бак и пластинчатый теплообменник.","related":[9,7,14]},
  {"model61":"chiller-glycol-plant","title":"Хладоцентр с гликолевым контуром","group":"Комплексные модели","intro":"Выделите чиллер, бак и теплообменник. Посмотрите, как трубопроводы связывают наружное оборудование с узлами в помещении.","search":"ПРОМХОЛОД комплексные модели Выделите чиллер, бак и теплообменник. Посмотрите, как трубопроводы связывают наружное оборудование с узлами в помещении.","related":[10,39,14]},
  {"model61":"remote-condenser-plant","title":"Хладоцентр с выносными конденсаторами","group":"Комплексные модели","intro":"Посмотрите, как размещены выносные конденсаторы и холодильное оборудование. Разберите обвязку существующих и новых агрегатов по отдельности.","search":"ПРОМХОЛОД комплексные модели Посмотрите, как размещены выносные конденсаторы и холодильное оборудование. Разберите обвязку существующих и новых агрегатов по отдельности.","related":[10,39,14]},
  {"model61":"water-treatment-plant","title":"Хладоцентр с водоподготовкой","group":"Комплексные модели","intro":"Проследите, как две градирни связаны с гидромодулями и теплообменниками. Отдельно можно рассмотреть фильтры, баки и установки обратного осмоса.","search":"ПРОМХОЛОД комплексные модели Проследите, как две градирни связаны с гидромодулями и теплообменниками. Отдельно можно рассмотреть фильтры, баки и установки обратного осмоса.","related":[9,7,14]},
  {"model61":"tower-water-plant","title":"Хладоцентр с градирней и двумя ёмкостями","group":"Комплексные модели","intro":"Выделите градирню на опорной раме, затем проследите трубопроводы к резервуарам. В насосной расположены теплообменники и узел подготовки воды.","search":"ПРОМХОЛОД комплексные модели Выделите градирню на опорной раме, затем проследите трубопроводы к резервуарам. В насосной расположены теплообменники и узел подготовки воды.","related":[9,7,14]},
  {"model61":"compressor-water-loop","title":"Турбокомпрессор с оборотным охлаждением","group":"Комплексные модели","intro":"Посмотрите, как связаны компрессор, электродвигатель и градирня. Выделите контур охлаждения и найдите ответвления к потребителям воды.","search":"ПРОМХОЛОД комплексные модели Посмотрите, как связаны компрессор, электродвигатель и градирня. Выделите контур охлаждения и найдите ответвления к потребителям воды.","related":[9,7,14]},
  {"model61":"autoclave-cooling","title":"Оборотное охлаждение автоклава","group":"Комплексные модели","intro":"Проследите, как вода поступает из бака к насосам и автоклаву, а затем возвращается на градирню. Отдельно можно рассмотреть байпас и подпитку.","search":"ПРОМХОЛОД комплексные модели Проследите, как вода поступает из бака к насосам и автоклаву, а затем возвращается на градирню. Отдельно можно рассмотреть байпас и подпитку.","related":[9,7,14]},
  {"model61":"condensate-cooling","title":"Охлаждение кислого конденсата","group":"Комплексные модели","intro":"Чиллер стоит на раме на кровле. Скрывая стены и перекрытие, можно проследить трубопроводы до пластинчатого теплообменника в помещении.","search":"ПРОМХОЛОД комплексные модели Чиллер стоит на раме на кровле. Скрывая стены и перекрытие, можно проследить трубопроводы до пластинчатого теплообменника в помещении.","related":[10,11,14]},
  {"model61":"glycerol-mixing-stations","title":"Два узла подмеса глицерина","group":"Комплексные модели","intro":"Рассмотрите подачу и обратную линию у двух пастеризаторов. Для каждого узла можно отдельно выделить обвязку и шкаф управления.","search":"ПРОМХОЛОД комплексные модели Рассмотрите подачу и обратную линию у двух пастеризаторов. Для каждого узла можно отдельно выделить обвязку и шкаф управления.","related":[7,11,14]},
  {"model61":"turbine-cooling-filter","title":"Охлаждение турбины с дисковым фильтром","group":"Комплексные модели","intro":"В контур включены дисковый фильтр, подземный бак и перекачивающий насос. Выделите эти узлы и проследите возврат воды к градирням.","search":"ПРОМХОЛОД комплексные модели В контур включены дисковый фильтр, подземный бак и перекачивающий насос. Выделите эти узлы и проследите возврат воды к градирням.","related":[9,7,14]},
  {"model61":"turbine-cooling-loop","title":"Охлаждение турбины с двумя градирнями","group":"Комплексные модели","intro":"Две градирни работают с общим баком и насосной группой. Выделите трубопроводы и рассмотрите три параллельные ветви охлаждения турбоагрегата.","search":"ПРОМХОЛОД комплексные модели Две градирни работают с общим баком и насосной группой. Выделите трубопроводы и рассмотрите три параллельные ветви охлаждения турбоагрегата.","related":[9,7,14]},
  {"model61":"car-ac-compressor","title":"Компрессор автокондиционера","group":"Компрессоры","intro":"Найдите наклонный диск и качающуюся шайбу. Посмотрите, как они связаны с приводным валом и семью поршнями.","search":"автомобильный кондиционер фрикционная электромагнитная муфта шкив цилиндры","related":[109,83,14]},
  {"model61":"hermetic-compressor","title":"Герметичный компрессор холодильника","group":"Компрессоры","intro":"Снимите кожух и рассмотрите пружинную подвеску двигателя и цилиндра. Выделите коленвал, шатун и поршень.","search":"герметичный поршневой компрессор мотор компрессор холодильник клапаны пусковое реле","related":[109,39,14]},
  {"model61":"trailer-refrigeration-unit","title":"Холодильная установка полуприцепа","group":"Холодильные установки","intro":"За сервисными дверями расположены дизельный двигатель и компрессор. Поверните установку, чтобы увидеть испаритель со стороны кузова.","search":"транспортный холод рефрижератор прицеп дизель конденсатор ресивер вентиляторы","related":[39,82,14]},
  {"model61":"liquid-ring-vacuum-pump","title":"Водокольцевой вакуумный насос","group":"Насосы","intro":"Сравните положение рабочего колеса и водяного кольца. Выделите распределительный диск с дуговыми окнами.","search":"вакуум жидкостно-кольцевой диск муфта колесо вал привод","related":[7,262,14]},
  {"model61":"peristaltic-pump","title":"Перистальтический насос","group":"Насосы","intro":"Через прозрачную крышку видно, как три ролика прижимают рукав к стенке корпуса. Отдельно можно рассмотреть ротор и редуктор.","search":"шланговый насос армированный шланг ротор роликовая головка мотор-редуктор","related":[7,74,14]},
  {"model61":"wet-rotor-pump","title":"Циркуляционный насос с мокрым ротором","group":"Насосы","intro":"В разрезе видно, как гильза отделяет мокрый ротор от статора. Выберите рабочее колесо или откройте блок электроники.","search":"циркуляционный насос мокрый ротор разделительная гильза статор электронное управление","related":[7,104,14]},
  {"model61":"self-cleaning-filter","title":"Автоматический самоочищающийся фильтр","group":"Арматура и фильтры","intro":"Снимите обечайку, чтобы увидеть всасывающий сканер внутри сетчатого картриджа. Рассмотрите привод сканера и клапан сброса.","search":"автоматический сетчатый фильтр обратная промывка самоочистка перепад давления","related":[104,66,14]},
  {"model61":"four-way-valve","title":"Четырёхходовой клапан кондиционера","group":"Арматура и фильтры","intro":"В разрезе видны ползун и два поршня. Проследите, как капиллярные трубки соединяют торцы цилиндра с пилотным клапаном.","search":"четырехходовой реверсивный 4 ходовой клапан кондиционер тепловой насос хладагент электромагнит","related":[39,198,14]},
  {"model61":"electronic-expansion-valve","title":"Электронный расширительный вентиль чиллера","group":"Арматура и фильтры","intro":"Выделите шаговый двигатель и винтовую передачу. В разрезе видно, как шток с конусом расположен относительно седла ЭРВ.","search":"ЭРВ EEV электронный расширительный клапан регулирование подачи хладагента седло","related":[10,39,198]},
  {"model61":"milk-cooling-tank","title":"Промышленный танк-охладитель молока","group":"Холодильные установки","intro":"Снимите кожух и рассмотрите испарительную рубашку вокруг ванны. Внутри видны мешалка и система безразборной мойки CIP.","search":"молоко молочный танк охладитель молока резервуар емкость охладитель прямое охлаждение холодильный агрегат","related":[257,11,14]}
];
const trainingIds=trainingParts.map(item=>{
 const slug=item.model61;
 I['model-'+slug]=(document.body.dataset.prefix||'')+'assets/img/model-'+slug+'.webp';
 return P.push({...item,url:P[0].url+'engineering/training/'+slug+'/',b:[['P',item.intro]]})-1;
});
const trainingSlugs=new Set(trainingParts.map(item=>item.model61));
const valveSlugs=new Set(trainingParts.filter(item=>item.viewer==='valves').map(item=>item.model61));
for(const key of ['model-g-60','model-g-100'])if(I[key])I[key]+='?v=20261227.2';
const modelGroups6={[btpId]:'Тепловые пункты',265:'Чиллеры',74:'Насосы',80:'Драйкулеры',82:'Чиллеры',83:'Компрессоры',109:'Компрессоры',110:'Насосы',75:'Градирни',263:'Градирни',264:'Градирни',76:'Градирни',77:'Градирни',78:'Градирни',79:'Градирни',81:'Градирни'};
const modelGroup6=i=>modelGroups6[i]||P[i].group||'Другие модели';
// Apply the same stable priority to the catalog, filters, and previous/next links.
const modelPriority6=new Map([['Градирни',0],['Чиллеры',1]]);
const modelRank6=i=>modelPriority6.get(modelGroup6(i))??2;
const art=P[4].articles,services=P[2].groups61.flatMap(g=>g[3]),equipment=[9,10,6,7,11,8],models=[...trainingIds,btpId,74,110,75,263,264,76,77,78,79,80,81,82,265,83,109].sort((a,b)=>modelRank6(a)-modelRank6(b)),refs=range(100,107);
const tasks=[14,12,17,15,16,13,18,19],calcs=P[14].calcs, cases=P[3].projects;
const names={0:'Главная',2:'Инженерные услуги',3:'Кейсы',4:'Новости и статьи',5:'Оборудование',6:'Теплообменники',7:'Насосы',8:'Запасные части',9:'Градирни',10:'Чиллеры',11:'Ёмкости',12:'Типовые схемы',13:'Конструктор схем',14:'Калькуляторы',15:'Справочники',16:'Проектирование блоков оборотного водоснабжения',17:'Разборные 3D-модели',18:'Конструктор ТЗ',19:'Шаблоны документов',20:'Контакты',34:'Инженерный центр',48:'Типы градирен',73:'Выбор способа охлаждения',84:'Подбор теплообменника',98:'Температура мокрого термометра',99:'Испарение, продувка и подпитка'};
function name(i){return names[i]||P[i]?.title||''}
const unit={6:'exchanger',7:'pump',8:'parts',9:'tower',10:'chiller',11:'tank'};
const cats={9:'Открытые, закрытые и гибридные',10:'С воздушным и водяным охлаждением',6:'Разборные, паяные и сварные',7:'Циркуляционные и насосные станции',11:'Буферные и накопительные',8:'Комплектующие и расходные материалы'};
const iconPaths={
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',down:'<path d="m5 9 7 7 7-7"/>',left:'<path d="M19 12H5m7-7-7 7 7 7"/>',right:'<path d="M5 12h14m-7-7 7 7-7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8v3H8zM8 13h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1"/>',
 box:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
 plan:'<path d="M4 3h7v7H4zM14 14h7v7h-7zM11 6h7v8M6 10v8h8"/>',
 book:'<path d="M2.5 4h6Q12 4 12 7q0-3 3.5-3h6v15h-6q-3.5 0-3.5 2-1-2-3.5-2h-6zM12 7v14"/>',
 file:'<path d="M5 2h10l4 4v16H5zM14 2v5h5m-10 4h6m-6 4h6"/>',
 pen:'<path d="M14 5 3 16l-1 6 6-1L21 8a3.54 3.54 0 0 0-5-5zM13 6l5 5M3 16l5 5M14 21h7"/>',
 zoom:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7 10.5h7m-3.5-3.5v7"/>',
 web:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 9h18M3 15h18"/>',
 layers:'<path d="m12 2-10 5 10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>'
};
const ic=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" class="icon">${iconPaths[k]}</svg>`,plus=`<span class="plus">${ic('plus')}</span>`;
const logo=`<a class="logo" href="#/" aria-label="Cooling Consult, главная"><svg viewBox="0 0 50 50" aria-hidden="true">${join(range(0,7),n=>`<path transform="rotate(${n*45} 25 25)" d="M24.1 18.7C21.7 12.5 23 5.2 27.1.7A24.5 24.5 0 0 1 40 5.6C34.7 7.4 29.8 12.2 28.1 19.65Q26.2 18.4 24.1 18.7Z"/>`)}</svg>Cooling Consult</a>`;
const imgs=(k,alt='',cls='')=>`<img data-asset="${k}" alt="${safe(alt)}" class="${cls}" decoding="async">`;
const paint=(el=document)=>$$('img[data-asset]',el).forEach(im=>{if(!im.hasAttribute('src')){if(im.closest('.library-grid'))im.loading='lazy';im.src=I[im.dataset.asset]||''}});
const stripe=`<span class="stripe"></span>`,eyebrow=t=>`<div class="eyebrow">${stripe}${safe(t)}</div>`;
const btn=(to,t,cl='btn')=>`<a href="${safe(to)}" class="${cl}">${t}</a>`;
const full=(url,t,cl='ghost')=>`<a href="${safe(url)}" target="_blank" rel="noopener noreferrer" class="${cl}" title="Откроется в новой вкладке">${ic('web')}${safe(t)}</a>`;
const action=(k,t,icon,cl='tap')=>`<button type="button" class="${cl}" data-action="${k}" aria-label="${safe(t)}" title="${safe(t)}">${ic(icon)}</button>`;
const path=i=>i===0||i===1?'#/':'#/'+P[i].url.replace(P[0].url,'').replace(/\.html$|\/$/g,'');
const idFor=u=>u===P[0].url+'index.html'?0:P.findIndex(p=>p?.url===u);
const local=u=>{
 const [a,h]=u.split('#'),id=idFor(a);
 if(a===calcs.at(-1)[1])return cURL(29);if(u.includes('/files/'))return path(19);if(id<0)return u.startsWith(P[0].url)?path(34):u;
 if(h==='kak-rabotaem')return '#/?at=process';
 if(id===14&&h){let n=calcs.findIndex(l=>l[1]===u);if(n>=0)return cURL(n)}
 if(id===3&&h){let n=cases.findIndex(c=>c.slug===h);if(n>=0)return path(3)+'?case='+n}
 return path(id);
};
const goLink=(i,t=name(i),cl='')=>btn(path(i),safe(t),cl);
const head=(t,i,label,icon='grid')=>`<div class="section-head"><h2>${t}</h2>${i!=null?btn(path(i),ic(icon)+safe(label),'small-link'):''}</div>`;
const crumb=(title,parents=[])=>`<nav class="crumb" aria-label="Путь по сайту">${join([0,...parents],i=>goLink(i)+'<i>/</i>')}<span>${safe(title)}</span></nav>`;
const pagetop=(title,desc,parents=[],br=title)=>`${crumb(br,parents)}<div class="pagelead"><h1>${safe(title)}</h1>${desc?`<p class="sub">${safe(desc)}</p>`:''}</div>`;
const mainhtml=s=>`<div class="wrap flow">${s}</div>`;
const call=(to=20,label='Обсудить задачу',second='')=>`<div class="ctas">${goLink(to,label,'btn')}${second}</div>`;
const linkList=(arr,show)=>`<div class="lines">${join(arr,(i,j)=>`<a href="${path(i)}" class="rowlink"><span>${safe(name(i))}${show?`<small>${safe(show(i,j))}</small>`:''}</span>${plus}</a>`)}</div>`;
const drop=(i,arr,label)=>`<div data-branch="${i}">${goLink(i,label)}<button type="button" data-action="drop" aria-label="${label}, подразделы" aria-expanded="false">${ic('down')}</button><div class="drop">${goLink(i,i===5?'Каталог оборудования':'Все инструменты')}${join(arr,x=>goLink(x))}</div></div>`;
// The blog is authored directly in blog-promholod.html, including future posts.
const blogId=P.length;
P.push({url:P[0].url+'blog-promholod.html',title:'Блог ПРОМХОЛОД',b:[],search:'Роман Лозинский промышленный холод пром холод Telegram MAX Телеграм Макс'});
const topnav=[[2,'Услуги'],[5,'Оборудование'],[34,'Инженерный центр'],[3,'Кейсы'],[4,'Статьи'],[blogId,name(blogId)],[20,'Контакты']];
$('header').innerHTML=`<div class="wrap bar">${logo}<nav class="nav" aria-label="Основное меню">${join(topnav,([i,t])=>i===5||i===34?drop(i,i===5?equipment:tasks,t):goLink(i,t))}</nav><div class="bar-end">${action('search','Поиск по сайту','search')}<a class="phone" href="tel:+78126407947">+7 812 640-79-47</a><button class="btn" data-request="Задача по охлаждению">Оставить заявку</button>${action('menu','Меню','menu','tap mobile-toggle')}</div></div>`;
$('.mobile').innerHTML=join(topnav,([i,t])=>goLink(i,t))+goLink(14)+goLink(17)+btn('#/?at=process','Как работаем','')+`<div class="ctas">${btn('tel:+78126407947','+7 812 640-79-47')}</div>`;
const endbar=`<section class="big-contact"><div class="wrap"><div><h2>Обсудим вашу задачу</h2><p>${safe(P[2].cta61)}</p></div>${goLink(20,'Связаться с инженером','btn')}</div></section>`;
$('footer').innerHTML=`<div class="wrap"><div class="foot"><div>${logo}<p>Инженерный консалтинг в области промышленного холода.</p><p>Санкт-Петербург<br>Работаем по всей России</p></div><div><b>Компания</b>${join([2,3,4,blogId],i=>goLink(i))}<a href="#/?at=process">Как работаем</a>${goLink(20)}</div><div><b>Инженеру</b>${join([5,34,14,17,15,12],i=>goLink(i))}</div><div><b>Контакты</b><a href="tel:+78126407947">+7 812 640-79-47</a><a href="mailto:info@cooling-consalt.ru">info@cooling-consalt.ru</a><a href="https://t.me/Cooling_C" target="_blank" rel="noopener">Telegram @Cooling_C</a><a href="https://t.me/PROM_Holod" target="_blank" rel="noopener">Канал «ПРОМ Холод»</a></div></div><div class="terms"><span>© 2026 Cooling Consult · ИП Лозинский Р. М.</span>${goLink(35)}${goLink(36,'Обработка персональных данных')}${goLink(37)}${goLink(38)}</div><p class="footer-note">Информация носит справочный характер и не является публичной офертой. Точные характеристики, сроки и цены уточняйте при обращении.</p></div>`;
const slides=[
 ['hallStill','Промышленное','холодоснабжение и водооборотные системы',P[0].intro,'Хладоцентр',27,'Инженерный консалтинг · Опыт 5+ лет'],
 ['plant','Холодоснабжение','предприятий','Сравним чиллеры по мощности, энергопотреблению и стоимости эксплуатации. Проверим, как оборудование впишется в ваш хладоцентр.','Чиллеры',10,'Подбор оборудования'],
 ['team','Обследование','систем охлаждения','Проверим расходы, температуру и давление на объекте. Найдём причину потери мощности и предложим, что изменить в первую очередь.','Насосные станции',7,'Инженерный анализ']
];
let hallPlayback=null;
/* Identical H.264 stream in two-second fMP4 segments. Reuse the data for the larger view. */
const hallBuffers=[];
function hallSegment(n){
 const url=(document.body.dataset.prefix||'')+'assets/media/hladocentr-'+n+'.m4s';
 const read=async attempt=>{
  try{
   const r=await fetch(url,{cache:attempt?'reload':'default'});
   if(!r.ok)throw Error('video: '+r.status);
   const b=await r.arrayBuffer();
   if(b.byteLength!==[2979371,2966343,2963278,2967063,2983808,2975709][n])throw Error('Incomplete video');
   return b;
  }catch(e){if(!attempt)return read(1);hallBuffers[n]=null;throw e}
 };
 return hallBuffers[n]||(hallBuffers[n]=read(0));
}
let hallWholeURL;
function serveHall(video,resume){
 if(video.dataset.fetching)return;
 video.dataset.fetching='true';
 const codec='video/mp4; codecs="avc1.640c32"';
 const fallback=async()=>{
  if(video.dataset.whole)return;
  video.dataset.whole='1';
  try{
   if(!hallWholeURL)hallWholeURL=URL.createObjectURL(new Blob(await Promise.all([0,1,2,3,4,5].map(hallSegment)),{type:'video/mp4'}));
   if(!video.isConnected)return;
   video.src=hallWholeURL;resume();
  }catch(e){delete video.dataset.fetching;delete video.dataset.whole;video.dispatchEvent(new Event('error'))}
 };
 if(hallWholeURL){video.src=hallWholeURL;return}
 if(!window.MediaSource||!MediaSource.isTypeSupported(codec)){fallback();return}
 try{
  const mse=new MediaSource(),url=URL.createObjectURL(mse);
  mse.addEventListener('sourceclose',()=>URL.revokeObjectURL(url),{once:true});
  mse.addEventListener('sourceopen',async()=>{
   try{
    const track=mse.addSourceBuffer(codec);mse.duration=12;
    for(let n=0;n<6;n++){
     const bytes=await hallSegment(n);
     if(!video.isConnected||mse.readyState!=='open'||video.getAttribute('src')!==url)return;
     await new Promise((ok,fail)=>{
      const done=()=>{track.removeEventListener('error',bad);ok()};
      const bad=()=>{track.removeEventListener('updateend',done);fail(Error('Invalid media segment'))};
      track.addEventListener('updateend',done,{once:true});track.addEventListener('error',bad,{once:true});
      track.appendBuffer(bytes)
     })
    }
    if(mse.readyState==='open')mse.endOfStream()
   }catch(e){if(video.isConnected&&video.getAttribute('src')===url)fallback()}
  },{once:true});
  video.src=url
 }catch(e){fallback()}
}

function unmountHall(){
 if(hallPlayback)hallPlayback.release();
 hallPlayback=null
}
function mountHall(){
 const hero=$('.hero'),film=$('[data-hall-video]');
 if(!hero||!film)return;
 const pause=$('[data-hall-pause]',hero),expand=$('[data-hall-expand]',hero);
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 let source='';
 let enabled=!media.matches,shown=true,active=true,inBox=false,removed=false,playing=false,viewer=null,unload=null;
 const display=()=>{
  const text=enabled?'Приостановить анимацию':'Воспроизвести анимацию';
  pause.setAttribute('aria-label',text);pause.title=text;
  pause.classList.toggle('is-paused',!enabled)
 };
 const sync=()=>{
  display();
  const want=!removed&&enabled&&shown&&active&&!document.hidden&&!inBox;
  if(!want){film.pause();return}
  if(!film.hasAttribute('src')){film.muted=true;film.defaultMuted=true;serveHall(film,sync);if(!film.hasAttribute('src'))return}
  if(!film.paused)return;
  film.play().catch(e=>{
    if(e.name!=='AbortError'&&active&&shown&&!removed&&!inBox){enabled=false;display()}
  })
 };
 const visibility=()=>sync();
 const reduce=()=>{enabled=!media.matches;sync()};
 const observe=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
   shown=entries[entries.length-1].isIntersecting;sync()
 },{threshold:0}):null;
 if(observe)observe.observe(hero);
 film.addEventListener('playing',()=>{
   playing=true;
   const reveal=()=>{if(!removed&&film.readyState>=2)film.classList.add('in-motion')};
   if(film.requestVideoFrameCallback)film.requestVideoFrameCallback(reveal);else requestAnimationFrame(reveal)
 });
 film.addEventListener('error',()=>{film.classList.remove('in-motion');enabled=false;display()});
 pause.onclick=()=>{enabled=!enabled;sync()};
 expand.onclick=()=>{
  if(removed||inBox)return;
  inBox=true;sync();
  viewer=document.createElement('dialog');viewer.className='cc-full-film';viewer.setAttribute('aria-label','Хладоцентр');
  viewer.innerHTML='<div class="cc-film-top"><strong>Хладоцентр</strong><button type="button" aria-label="Закрыть" title="Закрыть просмотр" autofocus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 5l14 14m0-14L5 19"/></svg></button></div><video controls playsinline loop muted preload="metadata" aria-label="Хладоцентр в работе"></video>';
  document.body.appendChild(viewer);
  const own=viewer,v=own.querySelector('video');
  const restore=()=>{
   if(!inBox)return;
   const time=v.currentTime;
   v.pause();v.removeAttribute('src');v.load();
   if(own.open)own.close();
   own.remove();viewer=null;inBox=false;unload=null;
   if(removed)return;
   if(playing&&film.readyState>=1&&Number.isFinite(time))film.currentTime=time;
   expand.focus({preventScroll:true});sync()
  };
  unload=restore;own.addEventListener('close',restore,{once:true});
  own.querySelector('button').onclick=restore;
  own.addEventListener('click',e=>{if(e.target===own)restore()});
  own.showModal();
  v.muted=true;v.poster=I.hallStill;
  const startViewer=()=>{
   if(!inBox||removed||!own.open)return;
   if(!v.hasAttribute('src'))serveHall(v,startViewer);
   if(!v.hasAttribute('src'))return;
  v.addEventListener('loadedmetadata',()=>{if(film.currentTime>.01&&v.duration>0)v.currentTime=film.currentTime%v.duration},{once:true});
  v.play().catch(()=>{})
  };startViewer()
 };
 if(media.addEventListener)media.addEventListener('change',reduce);
 document.addEventListener('visibilitychange',visibility);
 hallPlayback={
  slide(i){
   active=i===0;hero.classList.toggle('show-hall',active);sync()
  },
  release(){
   removed=true;if(observe)observe.disconnect();
   if(media.removeEventListener)media.removeEventListener('change',reduce);
   document.removeEventListener('visibilitychange',visibility);
   if(unload)unload();
   film.pause();film.removeAttribute('src');film.load()
  }
 };
 hallPlayback.slide(slide);

}
let slide=0;
function slideCopy(n){
 let [,a,b,c,,,e]=slides[n];
 return `<div class="over">${stripe}${e}</div><h1 class="${!n?'h61':''}">${!n?'Промышленное <br>холодоснабжение и <br>водооборотные системы':a+'<br>'+b}</h1><p>${c}</p><div class="ctas">${goLink([2,10,22][n],['Наши услуги','Подбор чиллера','Об услуге'][n],'btn')}${goLink(20,'Обсудить задачу','ghost')}</div>`;
}
function hero(){
 slide=0;
 return `<section class="hero show-hall" aria-roledescription="Карусель" aria-label="Направления работы"><div class="scenery">${join(slides,([src],i)=>imgs(src,i===0?'Хладоцентр с чиллерами, насосами и трубопроводами':'',i===0?'show':''))}<video class="hall-video" data-hall-video muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video></div><div class="wrap hero-box"><div class="hero-content" aria-live="polite">${slideCopy(0)}</div><div class="hero-bottom"><div class="controls">${action('prev','Предыдущий слайд','left','tap circle')}${action('next','Следующий слайд','right','tap circle')}<div class="progress"><span>01</span><div class="track">${join(slides,(s,j)=>`<button aria-label="${s[1]} ${s[2]}" class="${j===0?'now':''}" data-slide="${j}"></button>`)}</div><span>03</span></div></div><div class="hall-controls"><button type="button" class="hall-expand" data-hall-expand aria-label="Смотреть хладоцентр крупным планом" title="Открыть видео" aria-haspopup="dialog"><span>Хладоцентр</span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 7V2h5m6 0h5v5M2 13v5h5m6 0h5v-5"/></svg></button><button type="button" class="hall-pause" data-hall-pause aria-label="Приостановить анимацию" title="Приостановить анимацию"><svg class="hall-pause-icon" viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="3" width="4" height="14" rx="1"/><rect x="12" y="3" width="4" height="14" rx="1"/></svg><svg class="hall-play-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.4v15.2L17 10z"/></svg></button></div><a class="caption" href="${path(27)}"><span class="point"></span><span>${slides[0][4]}</span></a></div></div></section>`
}
function changeSlide(n){
 const h=$('.hero');if(!h)return;slide=(n+3)%3;
 const o=$('.hero-content');o.innerHTML=slideCopy(slide);o.classList.remove('sliding');void o.offsetWidth;o.classList.add('sliding');
 $$('.scenery img').forEach((el,i)=>el.classList.toggle('show',i===slide));$$('[data-slide]').forEach((el,i)=>el.classList.toggle('now',i===slide));
 $('.progress>span').textContent='0'+(slide+1);$('.caption').setAttribute('href',path(slides[slide][5]));relink(h);$('.caption span:last-child').textContent=slides[slide][4];
 hallPlayback?.slide(slide);
}
const products=(ids,detail=false)=>`<div class="grid products">${join(ids,i=>`<a class="product" href="${path(i)}"><h3>${name(i)}${plus}</h3><div class="shot">${imgs(unit[i],name(i))}</div>${detail?`<p>${safe(P[i].card61||cats[i])}</p>`:''}</a>`)}</div>`;
const priceRows=ids=>'<div class="lines">'+join(ids,i=>'<a class="rowlink" href="'+path(i)+'"><strong>'+safe(P[i].short)+'</strong>'+ic('right')+'</a>')+'</div>';
const toolInfo={12:['plan','Обвязка чиллеров, градирен и драйкулеров со спецификациями.'],13:['layers','Соберите схему из оборудования, арматуры и трубопроводов.'],14:['calc','Тепловая мощность, расход воды, насосы, чиллеры и затраты.'],15:['book','Свойства воды и гликолей, диаметры труб, климатические данные.'],16:['pen','Выбор способа охлаждения, типы градирен и размещение на площадке.'],17:['box','Изучите устройство оборудования и назначение узлов.'],18:['file','Составьте черновик технического задания на поставку оборудования.'],19:['list','Технические задания и опросные листы для поставщиков.']};
const engineering=()=>`<section class="area blue"><div class="wrap split"><div><div class="over">${stripe}Расчёты и модели</div><h2>Инженерный центр</h2><p class="sub">Рассчитайте тепловую нагрузку, сравните схемы обвязки и посмотрите, как устроено оборудование.</p><div class="tools-quick">${join([14,12,17,15],i=>btn(path(i),ic(toolInfo[i][0])+name(i),''))}</div>${call(34,'Все инструменты')}</div>${calcForm(0,true)}</div></section>`;
const benefits=P[0].steps;
const flowWork=()=>`<section id="process" class="area soft"><div class="wrap split"><div>${eyebrow('Порядок работы')}<h2>Как проходит работа</h2><p class="sub" style="margin-top:18px">${safe(P[0].process)}</p></div><div class="lines">${join(benefits,([s,t],j)=>`<details ${j===0?'open':''}><summary>${s}${ic('plus')}</summary><p>${t}</p></details>`)}</div></div></section>`;
function home(){
 return hero()+timings61()+auditPreview()+customerServices()+`<section class="wrap area">${head('Оборудование',5,'Весь каталог')}${products(equipment)}</section>`
+engineering()+`<section class="area wrap">${head('Кейсы',3,'Все кейсы')}<div class="grid two">${caseCard(4)}${caseCard(6)}</div></section>`+flowWork()+`<section class="wrap area">${head('Новости и статьи',4,'Все материалы','list')}<div class="grid limited">${join([47,188,60],i=>articleCard(i))}</div><a class="prom-teaser" href="#/blog-promholod"><img alt="" width="1320" height="660" loading="lazy" decoding="async" src="assets/img/promholod-phone.webp"><div><h3>Блог ПРОМХОЛОД</h3><p>Заметки для проектировщиков и инженеров по эксплуатации. Роман Лозинский разбирает схемы охлаждения и показывает оборудование в 3D.</p></div><span class="small-link">Перейти в блог<svg aria-hidden="true" viewBox="0 0 24 24" class="icon"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></span></a></section>`
}

const thumb=(k,a='')=>`<div class="thumb">${imgs(k,a)}</div>`;
const leadart=(k,a,flat=false)=>`<div class="leadphoto${flat?' unit':''}">${imgs(k,a)}<button type="button" class="tap" data-zoom="${k}" data-desc="${safe(a)}" aria-label="Увеличить изображение">${ic('zoom')}</button></div>`;
const findField=(label,kind='filter')=>`<label class="field ${kind==='filter'?'filter-field':''}">${ic('search')}<input type="search" data-input="${kind}" aria-label="${safe(label)}" placeholder="${safe(label)}" autocomplete="off"></label>`;
const filters=(all,arr)=>`<div class="filters" role="group" aria-label="Фильтры">${join([all,...arr],(v,i)=>`<button class="tag ${!i?'chosen':''}" data-pick="${i===0?'':safe(v)}" aria-pressed="${!i}">${safe(v)}</button>`)}</div>`;
const none=`<p class="none" hidden>По вашему запросу ничего не найдено. Попробуйте другое слово или измените фильтр.</p>`;
const filterAttr=(group,t)=>`data-item="${safe(group)}" data-keys="${safe(norm(t))}"`;
function doFilter(){
 const s=norm($('[data-input=filter]')?.value).split(' '),g=$('.chosen[data-pick]')?.dataset.pick;
 let visible=0;$$('[data-item]').forEach(el=>{el.hidden=(g&&el.dataset.item!==g)||!s.every(w=>el.dataset.keys.includes(w));if(!el.hidden)visible++});
 if($('.none'))$('.none').hidden=!!visible;
 $$('.svc-line').forEach(el=>el.hidden=!el.querySelector('[data-item]:not([hidden])'));
 const hits=$('[data-hits]');if(hits)hits.textContent='Показано '+visible+' из '+art.length;
}
function catalog(){return mainhtml(pagetop(P[5].title61,P[5].lead61,[],'Оборудование')+head('Какое оборудование можно подобрать')+products(equipment,true)+process61(5)+`<section class="banner">${imgs('team')}<h2>Какой способ охлаждения подойдёт?</h2><p>Сравните градирню, драйкулер и чиллер для вашего температурного режима и климата площадки.</p>${goLink(73,'Выбрать способ охлаждения','btn')}</section>`)}

const coverKeys={
 39:'cover0',40:'plant',41:'cover-b4',42:'cover-a3',43:'cover-a4',44:'cover-c0',45:'cover7',
 46:'project3',47:'hero',49:'cover-b3',50:'cover-b2',51:'cover-b5',52:'cover-c1',53:'project1',
 54:'cover-c3',55:'cover-a1',56:'cover-c2',57:'cover-a0',58:'draft',59:'cover-a2',60:'cover6',61:'cover-a5',62:'hallStill',
 63:'project0',64:'gauge',65:'train9',66:'cover-c4',67:'parts',68:'cover-b0',69:'cover-b1',70:'cover-c5',71:'cover5'
};
const coverDescs={
 39:'Воздушные чиллеры на площадке предприятия',40:'Чиллер с воздушным охлаждением конденсатора',41:'Манометрический коллектор холодильного контура',42:'Отгрузка промышленного чиллера',43:'Роторы винтового компрессора',44:'Выносной воздушный конденсатор с трубопроводами',45:'Пластинчатый теплообменник системы охлаждения',
 46:'Осмотр модульной градирни',47:'Вентиляторные секции промышленной градирни',49:'Психрометр для измерения влажности воздуха',50:'Осевой вентилятор градирни',51:'Паспортная табличка оборудования',52:'Рабочее колесо центробежного вентилятора',53:'Размещение четырёх охладителей на площадке',
 54:'Обсуждение технических требований закупочной комиссией',55:'Проверка чертежа с замечаниями инженера',56:'Расчёт стоимости поставки',57:'Сравнение двух коммерческих предложений на чиллеры',58:'Материалы для подготовки тендерной документации',59:'Проверка параметров насосов при приёмке',60:'Инженер сверяет решения на чертеже',61:'Объект оборотного водоснабжения',62:'Расположение чиллеров и насосных групп в хладоцентре',63:'Градирня и чиллер на одной площадке',64:'Манометр на трубопроводе системы охлаждения',65:'Центробежный компрессор с приводом',66:'Насосная станция оборотного контура',67:'Набор запасных частей',68:'Распыление воды под форсунками',69:'Блоки плёночного оросителя',70:'Запасные части для привода вентилятора',71:'Электродвигатель вентилятора градирни'
};
function articleImg(i){return P[i]?.cover61||coverKeys[i]||'draft'}

const audits6=[
 {key:'pd',slug:'audit-proektnoy-dokumentatsii',title:'Аудит проектной документации',image:'draft',
  description:'Проверим тепловые нагрузки, расчётные режимы, схему охлаждения и резервирование.',
  intro:'До выпуска рабочей документации проверим, хватит ли мощности системы в расчётную жару и при выводе одного агрегата в ремонт.',
  inputs:'Задание на проектирование, разделы проекта, таблица нагрузок и режимы работы потребителей.',
  plan:[
   ['Тепловой баланс','Сопоставим нагрузки потребителей с расходами и температурами воды. Проверим, какие потребители работают одновременно.'],
   ['Рабочие режимы','Проверим, как изменятся температуры и доступная мощность при пиковой нагрузке и остановке одного из агрегатов.'],
   ['Смежные разделы','Сверим электрические нагрузки, расход подпиточной воды и габариты оборудования с данными, переданными смежным проектировщикам.']
  ],result:'Реестр замечаний с расчётами и ссылками на разделы проекта. Для каждого замечания предложим вариант исправления.'},
 {key:'rd',slug:'audit-rabochey-dokumentatsii',title:'Аудит рабочей документации',image:'cover6',
  description:'Сверим чертежи со спецификацией, пересчитаем потери давления и проверим обвязку.',
  intro:'Проверим, можно ли смонтировать систему по чертежам, вывести её на расчётный режим и обслуживать оборудование после пуска.',
  inputs:'Актуальные схемы, планы и разрезы, спецификации, гидравлический расчёт и листы подбора оборудования.',
  plan:[
   ['Чертежи и спецификации','Сопоставим позиции на схемах, планах и в спецификации. Проверим маркировку, количество и присоединительные размеры.'],
   ['Гидравлика','Пересчитаем скорости и потери давления на расчётном участке. Сопоставим требуемый напор с рабочей точкой насоса.'],
   ['Монтаж и обслуживание','Проверим места установки арматуры и приборов, возможность опорожнения трубопроводов, доступ для демонтажа и ремонта.']
  ],result:'Перечень замечаний с привязкой к листам и позициям спецификации. Отдельно укажем, какие изменения нужно внести до заказа оборудования.'},
 {key:'solutions',slug:'audit-tehnicheskih-resheniy',title:'Аудит технических решений',image:'gauge',
  description:'Сравним варианты охлаждения по надёжности, расходу воды и электроэнергии.',
  intro:'Сопоставим выбранную схему с альтернативами на одной и той же нагрузке. Покажем, где меняются затраты и какие ограничения важны для площадки.',
  inputs:'Технологические требования, варианты схем, данные о площадке, режимы работы и тарифы на воду и электроэнергию.',
  plan:[
   ['Требования производства','Уточним допустимые температуры, продолжительность работы и последствия остановки охлаждения для каждого потребителя.'],
   ['Варианты схемы','Сравним способы отвода тепла с учётом климата, качества воды и доступных площадей. Проверим, когда можно задействовать свободное охлаждение.'],
   ['Затраты и резерв','Для сопоставимых режимов оценим потребление ресурсов и условия переключения на резерв. Выделим ограничения, которые влияют на выбор схемы.']
  ],result:'Сравнительная таблица вариантов с исходными допущениями, ограничениями и рекомендациями по выбору схемы.'},
 {key:'equipment',slug:'audit-podbora-oborudovaniya',title:'Аудит подбора оборудования',image:'plant',
  description:'Проверим мощность чиллеров и градирен, рабочие точки насосов и комплектацию.',
  intro:'Проверим, обеспечит ли предложенное оборудование требуемую температуру и расход на вашей площадке. Приведём данные поставщиков к одинаковым условиям.',
  inputs:'Техническое задание, расчётные режимы, состав теплоносителя, листы подбора и спецификации поставщиков.',
  plan:[
   ['Условия подбора','Сверим температуры воздуха и теплоносителя, концентрацию гликоля, расход и допустимые потери давления с техническим заданием.'],
   ['Производительность','Сопоставим мощность чиллеров и градирен в заданных режимах. Проверим характеристики теплообменников и рабочие точки насосов.'],
   ['Комплектация','Сравним состав поставки и границы ответственности. Отметим позиции, которые нужно дополнительно согласовать до заключения договора.']
  ],result:'Таблица соответствия оборудования техническому заданию, перечень отклонений и конкретные вопросы поставщикам.'}
];
const auditRoute6=a=>'#/'+a.slug;
const auditByRoute6=key=>audits6.find(a=>auditRoute6(a)===key);
function auditPreview(){
 return `<section class="wrap area first consult6" aria-labelledby="audit-title"><div class="section-head"><h2 id="audit-title">Что проверяем до закупки</h2>${goLink(2,'Все услуги','small-link')}</div>
 <div class="consult6-body"><div class="consult6-links">${join(audits6,a=>`<a href="${auditRoute6(a)}" class="consult6-link"><div><h3>${a.title}</h3><p>${a.description}</p></div>${ic('right')}</a>`)}</div>
 <a class="consult6-project" href="${path(3)}?case=0">${imgs('cover-a1','Фрагмент схемы обвязки с замечанием инженера')}<div><span class="consult6-meta">Кейс · Нижний Новгород</span><strong>21 замечание к обвязке чиллера</strong><span class="consult6-more">Посмотреть разбор ${ic('right')}</span></div></a></div></section>`
}
function auditPage6(a){
 const facts='';
 return mainhtml(crumb(a.title,[2])+`<div class="leadpair"><div>${eyebrow('Инженерный аудит')}<h1>${a.title}</h1><p class="sub">${a.intro}</p><div class="ctas">${goLink(20,'Обсудить задачу','btn')}${goLink(2,'Все услуги','ghost')}</div></div>${leadart(a.image,a.title,false)}</div>
 <section class="a6-scope"><h2>Что проверим</h2><div class="a6-work">${join(a.plan,([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`)}</div>
 <div class="a6-facts"><div><h3>Что прислать</h3><p>${a.inputs}</p></div><div><h3>Что получите</h3><p>${a.result}</p>${facts}</div></div></section>
 <div class="related"><h2>Другие направления аудита</h2><div class="lines">${join(audits6.filter(t=>t!==a),t=>`<a href="${auditRoute6(t)}" class="rowlink"><strong>${t.title}</strong>${ic('right')}</a>`)}</div></div>`)
}


const ccGroups=P[2].groups61;
function customerServices(){
 return `<section class="area soft cc-services"><div class="wrap">${head('Инженерные услуги',2,'Все 37 услуг','list')}
 <div class="cc-audiences" role="group" aria-label="Для кого услуги">${ccGroups.map(([t],i)=>`<button type="button" aria-pressed="${!i}" aria-controls="group-${i}" data-audience="${i}">${t}</button>`).join('')}</div>
 ${ccGroups.map(([category,title,text,list],i)=>`<div class="split cc-audience" id="group-${i}"${i?' hidden':''}><div><h3>${title}</h3><p>${text}</p><div class="ctas">${btn(path(2)+'?group='+ccGroups[i][4],'Все '+list.length+' услуг','btn')}${goLink(20,'Обсудить задачу','ghost')}</div></div>${priceRows(list.slice(0,4))}</div>`).join('')}</div></section>`
}
function connectGroup(){
 const root=$('.cc-services');if(!root)return;
 const groups=$$('[data-audience]',root);
 groups.forEach((b,k)=>b.onclick=()=>{groups.forEach((item,i)=>{item.setAttribute('aria-pressed',String(i===k));$('#group-'+i,root).hidden=i!==k})})
}
function channelLink(){
 return `<a class="cc-channel-art" href="https://t.me/PROM_Holod" target="_blank" rel="noopener noreferrer" aria-label="Открыть канал ПРОМ Холод в Telegram">${imgs('promholod-phone','Телефон с каналом «ПРОМ Холод» в Telegram, @PROM_Holod')}</a>`;
}
function channelPanel(){
 return `<section class="cc-channel-panel"><div>${eyebrow('Telegram')}<h2>Канал «ПРОМ Холод»</h2><p>Разбираем, как устроено оборудование, что проверять в расчётах и где искать причины проблем с охлаждением.</p><a class="btn" href="https://t.me/PROM_Holod" target="_blank" rel="noopener noreferrer">Читать @PROM_Holod ${ic('right')}</a></div>${channelLink()}</section>`
}


const dateOf=i=>P[i].b.find(b=>b[0]==='P'&&/^Cooling Consult ·/.test(b[1]))?.[1].split(' · ')[1]||'';

const photo=(k,a)=>`<button class="photo-large" data-zoom="${k}" data-desc="${safe(a)}" aria-label="Увеличить изображение. ${safe(a)}">${imgs(k,a)}<span class="tap">${ic('zoom')}</span></button>`;

const tableHTML=(rows,caption='')=>`<div class="tbl" tabindex="0" role="region" aria-label="${safe(caption||'Таблица')}"><table>${join(rows,(cells,i)=>`<tr>${join(cells,x=>{let tag=i===0?'th':'td';return `<${tag}${cells.length===1?' colspan="'+rows[0].length+'"':''}>${safe(x).replace(/ ,/g,',')}</${tag}>`})}</tr>`)}</table></div>`;
function smartLink(u,label){
 if(u?.includes('/files/'))return goLink(19,'Шаблоны заданий и опросных листов','inline');
 if(!u||!/^(https?:\/\/|mailto:|tel:)/.test(u))return '';
 let v=local(u),s=label.replace(/[↗→↓↑]/g,'').trim(),i=idFor(u.split('#')[0]);
 if(!s||i===0&&v==='#/'||v===path(current))return '';
 if(i>0&&s.length>75)s=name(i);
 if(v.startsWith('#/'))return btn(v,safe(s),'inline');
 if(/^https?:/.test(v)&&v.split('#')[0]===P[current]?.url)return '';
 return `<a class="inline" href="${safe(v)}" rel="noopener noreferrer" target="_blank">${safe(s)}</a>`;
}
function content(i,blocks,toc=true){
 const d=P[i];let h=[],out='',list=false,fig=0,table=0;
 const flush=()=>{if(list)out+='</ul>';list=false};
 for(let j=0;j<blocks.length;j++){
  const [k,v,url]=blocks[j];if(!v||k==='H1')continue;
  if(k!=='li')flush();
  if(k==='table'){
    if(v[0]?.length){if(i===103)out+='<h3>'+['Стальные трубы','Водогазопроводные трубы','Соответствие DN и NPS','Полиэтиленовые трубы'][table]+'</h3>';out+=tableHTML(v,h.at(-1));table++}
    continue;
  }
  let t=safe(v);if(v==='Варианта системы')t='3–4 варианта системы';
  if(k==='H2'){
    if(/^Заявка на подбор/.test(v)&&i>=94&&i<=97)break;
    out+=`<h2 id="part-${h.length}">${t}</h2>`;h.push(v);
  }else if(k==='H3'||k==='H4')out+=`<${k.toLowerCase()}>${t}</${k.toLowerCase()}>`;
  else if(k==='li'){if(!list)out+='<ul>';list=true;out+=`<li>${t.replace(/^\d\d /,'')}</li>`}
  else if(k==='BLOCKQUOTE')out+=`<blockquote>${t}</blockquote>`;
  else if(k==='a'){
    if(v==='В заявку'){out+=`<button type="button" class="small-link" data-request="${safe(blocks.slice(0,j).reverse().find(x=>x[0]==='H4')?.[1]||name(i))}">Запросить подбор</button>`}
    else out+=smartLink(url,v)
  }
  else if(k==='FIGCAPTION'){
    if(i===53&&d.drawings[fig]){let [a]=d.drawings[fig];out+='<figure>'+photo('wind'+fig++,a)+'<figcaption>'+t+'</figcaption></figure>'}
    if(i===39)out+=`<figure>${photo('train8','Моноблочный чиллер')}<figcaption>${t}</figcaption></figure>`;
  }
  else if(k==='P'){
    if(/^Cooling Consult · |^Все справочники$|^Откройте разрез|^В режиме разреза|^Загружаем|^Рассчитать |^Открыть калькулятор/.test(v))continue;
    if(v.startsWith('Смотреть, как собирают')){out+=smartLink('https://t.me/PROM_Holod',v);continue}
    if(v.startsWith('Типы градирен и 3D')){out+=goLink(48,v,'inline');continue}
    out+=`<p${v.toLowerCase()==='внутри модели'?' class="minor"':''}>${t}</p>`;
  }else if(k==='t'||k==='SUMMARY'){
    if(/^(\d{2}($| \/)|✓|→|—$|\/|Для кого |Регион РФ|Обеспеченность |DN или наружный|Запчасти для .*→|Внутри модели|₽ \/ кВт|3–4$|м²$|Что нужно от вас|Пример из кейса)/.test(v)||blocks[j+1]?.[0]==='H2'||blocks[j+1]?.[0]==='H3'||t.length<3)continue;
    out+=`<p class="${v.length<44?'kicker':'minor'}">${t}</p>`;
  }
 }
 flush();
 return toc&&h.length?`<div class="reading"><nav class="side pin" aria-label="Содержание"><h3>На странице</h3>${join(h,(s,k)=>`<a href="#part-${k}" data-scroll="part-${k}">${safe(s)}</a>`)}</nav><div class="prose">${out}</div></div>`:`<div class="story prose">${out}</div>`;
}
function detail(i){
 if(i===90)return mainhtml(pagetop(name(90),''+P[90].hint+' '+P[90].lead61+'',[5,6])+findField('Найти решение')+'<div class="grid two library-grid">'+join([108,111,112,113],(n,j)=>'<a class="article-card" '+filterAttr('',name(n)+' '+P[n].b.find(b=>b[0]==='P')[1])+' href="'+path(n)+'">'+thumb(['cover0','cover2','hero','cover7'][j])+'<h3>'+safe(name(n))+'</h3><p>'+safe(P[n].b.find(b=>b[0]==='P')[1])+'</p></a>')+'</div>'+none);
 let d=P[i],blocks=d.b.slice(d.b.findIndex(b=>b[0]==='H1')+1),isA=art.includes(i),isS=services.includes(i),isR=refs.includes(i),law=i>=35&&i<=38,zip=i>=94&&i<=97;
 let intro=blocks[0]?.[0]==='P'?blocks.shift()[1]:'';
 let title=d.title,category=isS?d.group:isA?d.group+(dateOf(i)?'  /  '+dateOf(i):''):isR?'Справочник':zip?'Запасные части':i>=85?'Теплообменники':'Оборудование';
 let img=
isA?articleImg(i):isS?({22:'team',23:'cover0',24:'cover6',25:'gauge',27:'case20',28:'draft',29:'cover8',30:'plant',31:'cover7',32:'team',33:'cover6'})[i]||'draft':zip?['tower','chiller','exchanger','pump'][i-94]:unit[i]||'exchanger';
 let links=isS?[2]:isA?[4]:isR?[34,15]:law?[]:zip?[5,8]:i>=85?[5,6]:[5];
 let subcta=({7:74,9:48,10:82,6:84})[i];
 let html=crumb(isS||isA?d.group:name(i),links);
 if(law||isR)html+=`<div class="pagelead"><h1>${safe(title)}</h1><p class="sub">${safe(intro)}</p></div>`;
 else html+=`<div class="leadpair"><div>${eyebrow(category)}<h1>${safe(title)}</h1>${intro?`<p class="sub">${safe(intro)}</p>`:''}${isA?'':zip?`<div class="ctas"><button class="btn" data-request="${safe(title)}">Запросить подбор</button></div>`:call(20,isS?'Обсудить задачу':'Запросить подбор',i===11?'<a class="ghost" data-scroll="models" href="#models">Модели ёмкостей</a>':subcta?goLink(subcta,i===10||i===7?'3D-модель':name(subcta),'ghost'):'')}</div>${leadart(img,name(i),isA?['parts','train9','pump'].includes(img):!img.startsWith('cover')&&!['draft','gauge','hero','plant','team','concrete'].includes(img))}</div>`;
 if(isS){
  const facts=d.b.slice(5,9).map(b=>b[1].split(/ У других:| Раньше:/)[0]);
  html+=`<dl class="facts">${join(facts,v=>{let m=v.match(/^(Срок|Для кого|Цена|Результат|Формат|Одно КП по шаблону|Абонемент|Компоновка площадки) (.*)/);return `<div><dt>${safe(m?.[1]||'Условия')}</dt><dd>${safe(m?.[2]||v)}</dd></div>`})}</dl>`;
  blocks=d.b.slice(10);
  if(i===21){
   for(let j=0;j<blocks.length;j++)if(blocks[j][0]==='t'&&blocks[j][1].includes('млн ₽')){
     let rows=blocks.slice(j+1,j+5).map(b=>b[1].match(/^(.*?) ([\d,]+)$/)).map(m=>m?[m[1],m[2]]:null);
     if(rows.every(Boolean))blocks.splice(j,5,['table',[['Вариант',blocks[j][1]],...rows]])
   }
  }
 }
 if(!law&&!isA&&!isR&&!isS){let cutoff=blocks.findIndex(b=>b[0]==='H2');if(cutoff>0){let prior=blocks.slice(0,cutoff).filter(b=>b[0]==='P'||b[0]==='t'&&b[1].length>7);blocks=[...prior,...blocks.slice(cutoff)]}}
 if(i===103)html+=findField('Поиск по диаметру или размеру трубы','pipe');
 if(i===105)html+=`<p style="margin-bottom:20px">${btn(cURL(6),'Рассчитать мокрый термометр','ghost')}</p>`;
 if(i===9)html+=`<div class="ctas" style="margin:0 0 34px">${goLink(17,'Разборные модели','ghost')}${goLink(72,'Размещение градирни','ghost')}</div>`;
 if(i===9||i===11){html+=join(d.extra61||[],txt=>'<p class="sub">'+safe(txt)+'</p>')+factoryBlock(i);
  if(i===9)blocks=d.b.slice(42);
  else blocks=[...d.b.slice(6,19),...d.b.slice(28)];
 }
 html+=content(i,blocks,!isR);
 if(isA&&d.refs?.length)html+=`<div class="related">${head('Читайте также',4,'Все статьи')}${linkList(d.refs.filter(n=>n!==i).slice(0,5))}</div>`;
 if(isR)html+=`<div class="ctas">${join(d.refs.slice(0,2),([t,u])=>btn(local(u),safe(t),'btn'))}${goLink(15,'Все справочники','ghost')}</div>`;
 if(zip)html+=`<div class="ctas"><button class="btn" data-request="${safe(title)}">Подготовить заявку</button>${goLink(8,'Все запчасти','ghost')}</div>`;
 
 return mainhtml(html)
}

function center(){
 return mainhtml(pagetop('Инженерный центр',''+P[34].lead61+'')+`<div class="hub61"><button class="field" data-action="search">${ic("search")} Найти расчёт, модель или материал</button></div>`+`<div class="deck">${join(tasks,i=>`<a class="sheet" href="${path(i)}">${ic(toolInfo[i][0])}<h3>${name(i)}</h3><p>${toolInfo[i][1]}</p></a>`)}</div><section class="banner">${imgs('hero')}<h2>Планируете разместить градирню?</h2><p>Проверьте, где оставить место для обслуживания и как здания влияют на приток воздуха.</p>${goLink(72,'Симулятор размещения','btn')}</section>`+channelPanel())
}
function manuals(){return mainhtml(pagetop('Справочники',''+P[15].lead61+'',[34])+findField('Например, вязкость или диаметр')+`<div class="grid two">${join(refs,i=>`<a href="${path(i)}" class="sheet" ${filterAttr('',name(i)+' '+P[i].b[1][1])}><h3>${name(i)}</h3><p style="margin-top:12px" class="muted">${safe(P[i].b[1][1])}</p></a>`)}</div>`+none)}

const towerTypes=[
 ['Башенная железобетонная','Башня создаёт естественную тягу. Вода охлаждается при контакте с воздухом в оросителе у основания.',81],
 ['Башенная каркасная','Вытяжную башню образуют каркас и обшивка. Воздух движется за счёт естественной тяги.'],
 ['Строительная секционная','Несколько вентиляторных секций объединены на площадке. Под секциями расположен водосборный бассейн.',79],
 ['Модульная открытая','Вода распределяется по оросителю и напрямую контактирует с воздухом.',77],
 ['Перекрёстноточная','Вода стекает сверху вниз, а воздух проходит через ороситель сбоку.'],
 ['Эжекционная','Струи воды увлекают воздух через рабочую камеру. Для распыления нужен напор на соплах.'],
 ['Закрытая','Теплоноситель идёт по змеевику. Вода отдельного контура орошает трубы снаружи.',78],
 ['Гибридная','Сухая и орошаемая секции работают в зависимости от температуры наружного воздуха и нагрузки.'],
 ['Аппарат воздушного охлаждения','Вентилятор направляет воздух поперёк оребрённого трубного пучка.'],
 ['Драйкулер','Жидкость проходит через оребрённые секции закрытого контура без контакта с наружным воздухом.',80]
];


const modelPhoto6=i=>P[i]?.model61?'model-'+P[i].model61:'train'+(i-74);
function modelList(){
 const heading='Разборные 3D-модели для обучения';
 return `<div class="wrap flow m6-index">${crumb(heading,[34])}<div class="m6-lead"><h1>${heading}</h1><p>${safe(P[17].lead61)}</p></div>
 ${filters('Все модели',['Комплексные модели','Градирни','Чиллеры','Насосы','Драйкулеры','Компрессоры','Тепловые пункты','Холодильные установки','Арматура и фильтры','Ёмкости','Электродвигатели'])}
 <div class="m6-grid">${join(models,i=>`<a class="model m6-tile" ${filterAttr(modelGroup6(i),name(i))} href="${path(i)}">
 <div class="m6-thumb">${imgs(modelPhoto6(i),name(i),trainingIds.includes(i)?'ph-cover':'')}</div><div class="m6-caption"><div>${P[i].group==='Комплексные модели'?'<span class="m6-complex">Комплексные модели</span>':''}<h3>${safe(name(i))}</h3><p class="train61">${safe(P[i].intro)}</p></div>${ic('right')}</div></a>`)}</div></div>`
}
function modelToolbar6(i){
 const n=models.indexOf(i),prev=models[(n+models.length-1)%models.length],next=models[(n+1)%models.length];
 const arrow=(j,k,t)=>`<a href="${path(j)}" class="m6-paging" aria-label="${t}. ${safe(name(j))}" title="${safe(name(j))}">${ic(k)}</a>`;
 return `<div class="cc-row m6-bar">
 <a href="${path(17)}" class="m6-return" aria-label="Все модели">${ic('left')}<span>Все модели</span></a>
 <h1>${safe(P[i].title)}</h1>
 <nav class="m6-other" aria-label="Смена модели">${arrow(prev,'left','Предыдущая модель')}<span>${n+1} / ${models.length}</span>${arrow(next,'right','Следующая модель')}</nav>
 <button class="cc-wide" type="button" data-maximize aria-pressed="false" aria-label="На весь экран"><svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 6V1h5M10 1h5v5M1 10v5h5m4 0h5v-5"/></svg><span>На весь экран</span></button></div>`
}
function modelDetail(i){
 const x=P[i],id=x.model61||originalIds[i],full=trainingIds.includes(i)||[82,109,110,263,264,265,btpId].includes(i),title=safe(x.title);
 return `<div class="m6-page">
 <section class="cc-deck m6-view ${full?'m6-fit':'m6-flex'}" data-source="${id}" aria-label="Разборная модель. ${title}">
 ${modelToolbar6(i)}
 <div class="cc-port"><div class="cc-loading m6-wait" role="status">${imgs(modelPhoto6(i),x.title)}<span>Загружаем 3D-модель…</span></div>
 <iframe title="3D-модель. ${title}" class="cc-frame" allowfullscreen allow="fullscreen; autoplay" referrerpolicy="no-referrer"></iframe></div>
 </section>
 <div class="m6-notes wrap flow"><div class="m6-sub"><p>${safe(x.intro)}</p>${btn(path(17),ic('grid')+'Все модели','small-link')}</div>
 ${full?`<div class="related">${head('Расчёты и материалы')}${linkList(x.related||(i===btpId?[6,7,14]:i===110?[7,66,14]:i===263||i===264?[9,48,72]:i===265?[10,194,14]:i===82?[10,39,14]:[10,43,14]))}</div>`:`<div class="ctas cc-back">${goLink(14,'Инженерные калькуляторы','ghost')}${goLink(34,'Инженерный центр','ghost')}</div>`}</div></div>`
}
function waitForFile6(id){
 const get=()=>document.getElementById('cc-file-'+id);
 const done=()=>document.readyState!=='loading'||Boolean(get()?.nextElementSibling);
 if(done())return Promise.resolve(get());
 return new Promise(resolve=>{
   const check=()=>{
     if(!done())return;
     document.removeEventListener('cc-model-ready',check);
     document.removeEventListener('DOMContentLoaded',check);
     resolve(get())
   };
   document.addEventListener('cc-model-ready',check);
   document.addEventListener('DOMContentLoaded',check);
 })
}


const plans=P[12].b.flatMap(([k,v],j,a)=>{
 if(k!=='SUMMARY')return [];
 let end=a.findIndex((b,n)=>b[0]==='FIGCAPTION'&&n>j);
 return [{title:v.split('Спецификация')[0].trim(),rows:a[j+1][1],notes:a.slice(j+2,end).filter(b=>b[0]==='P').map(b=>b[1]),desc:a[end][1]}]
});
const planLabel=i=>i<5?'Чиллер':i<8?'Градирня':'Драйкулер';
const planName=i=>plans[i].title+(i===2?' · открытая':i===3?' · закрытая':'');
function planPanel(i){
 const p=plans[i];
 return `<div class="scheme" ${filterAttr(planLabel(i),planName(i))}>${eyebrow(planLabel(i))}<h2>${planName(i)}</h2><p class="sub">${safe(p.desc)}</p>${photo('scheme'+i,planName(i))}<details><summary>Спецификация ${ic('plus')}</summary>${tableHTML(p.rows)}${join(p.notes,t=>`<p>${safe(t)}</p>`)}</details></div>`
}
function schemes(){return mainhtml(pagetop('Типовые принципиальные схемы','Схемы обвязки насосов, ёмкостей и теплообменников. Нажмите на схему для увеличения или откройте спецификацию под ней. Буквы и номера связывают элементы чертежа со строками спецификации. Температуры подписаны на стороне источника охлаждения.',[34])+filters('Все схемы',['Чиллер','Градирня','Драйкулер'])+`<div>${join(range(0,8),planPanel)}</div>`)}
function constructor(){
 return mainhtml(pagetop('Конструктор принципиальных схем','Выберите источник охлаждения и способ подключения потребителя. Синим показана подача охлаждённого теплоносителя, оранжевым обозначена обратная линия.',[34])+`<form class="formcols" id="drawing"><label>Источник охлаждения<select name="source"><option>Чиллер</option><option>Градирня</option><option>Драйкулер</option></select></label><label>Подключение<select name="linkmode"></select></label></form><div id="schemePlace" style="margin-top:28px"></div>${goLink(12,'Все типовые схемы','ghost')}`)
}
function changePlan(rebuild){
 let form=$('#drawing'),items=[[0,1,2,3,4],[5,6,7],[8]][form.elements.source.selectedIndex];
 if(rebuild)form.elements.linkmode.innerHTML=join(items,j=>`<option value="${j}">${planName(j)}</option>`);
 $('#schemePlace').innerHTML=planPanel(+form.elements.linkmode.value);paint($('#schemePlace'))
}
const fields=['Объект','Оборудование','Расчётный режим и рабочая среда','Границы поставки и состав работ','Требования к документации и приёмке'];
function spec(){
 const chosen=query.has('type')?Number(query.get('type')):-1;
 let source=P[19].files[chosen]||'',project=/проектирование/i.test(source),device=['Градирня','Чиллер','Драйкулер','Теплообменник','Насосная станция','Комплексная поставка','Система оборотного водоснабжения','Система холодоснабжения'],idx=/чиллер/i.test(source)?1:/насос/i.test(source)?4:/комплекс/i.test(source)?5:/оборотн/i.test(source)?6:project?7:0;
 const t=source?source.replace(/^Шаблон опросного листа/,'Опросный лист').replace(/^Шаблон /,'').replace('(простой)','').replace('развернутый','').trim():'Техническое задание на поставку оборудования';
 return mainhtml(pagetop('Конструктор технических заданий',''+P[18].lead61+'',[34])+`<div class="grid two"><form id="spec" class="formwrap"><h3>${safe(t)}</h3>${join(fields,(label,j)=>`<label style="margin-top:18px">${label}${j===1?`<select name="item">${join(device,(s,i)=>`<option ${idx===i?'selected':''}>${s}</option>`)}</select>`:j===0?`<input name="name" placeholder="Предприятие, город">`:`<textarea placeholder="${['','','Среда, расход, температуры на входе и выходе','Состав оборудования, монтаж, пусконаладка','Паспорта, чертежи, порядок испытаний'][j]}"></textarea>`}</label>`)}</form><div class="sheet soft" style="align-self:start"><h3>Черновик</h3><div id="preview" class="preview-txt"></div><button class="btn" data-action="download">Скачать TXT</button></div></div>`)
}

function specUpdate(){
 const el=$('#spec'),idx=el.querySelector('select').selectedIndex,z=query.has('type')?Number(query.get('type')):-1,kind=[3,8].includes(z)?'Опросный лист':'Техническое задание',req=['градирни','чиллера','драйкулера','теплообменника','насосной станции','комплекта оборудования','системы оборотного водоснабжения','системы холодоснабжения'][idx];
 let tag=kind+([2,7].includes(z)?' на проектирование ':' на поставку ')+(req||'оборудования');
 if(z===4&&idx===5)tag='Техническое задание на комплексную поставку оборудования ХС, ВОЦ и ВК';
 $('h3',el).textContent=tag;
 const expected=[...el.elements].map((e,i)=>fields[i]+'\n'+(e.value.trim()||'Требуется уточнить')).join('\n\n');
 $('#preview').textContent=tag+'\n\n'+expected
}

function documents(){return mainhtml(pagetop('Шаблоны документов','Выберите тему, чтобы открыть черновик в конструкторе ТЗ. Его можно заполнить и скачать в формате TXT.',[34])+'<p class=a61-doc>'+download61('docx','Опросный лист Word')+download61('pdf','Опросный лист PDF')+'</p>'+`<div class="lines">${join(P[19].files,(v,i)=>`<a class="rowlink" href="${path(18)}?type=${i}"><span>${safe(v)}</span>${plus}</a>`)}</div>`)}

const calcSpec={
 0:[[['Расход воды, м³/ч',100],['Температура на входе, °C',35,-100],['Температура на выходе, °C',25,-100],['Коэффициент воды, кВт·ч/(м³·К)',1.163]],'Тепловая мощность','кВт',([q,a,b,c])=>q*Math.abs(a-b)*c,'Q = k × G × |T₁ − T₂|. Для воды принят приближённый коэффициент 1,163.'],
 1:[[['Тепловая мощность, кВт',1000],['Перепад температур, °C',10],['Плотность, кг/м³',1000],['Теплоёмкость, кДж/(кг·К)',4.187]],'Объёмный расход','м³/ч',([q,t,d,c])=>3600*q/(t*d*c),'G = 3600 × Q / (ρ × c × ΔT). Укажите свойства вашей среды.'],
 2:[[['Масса, кг',5000],['Теплоёмкость, кДж/(кг·К)',4.187],['Перепад температур, °C',15],['Полезная мощность, кВт',120]],'Время','мин',([m,c,t,q])=>m*c*t/(60*q),'Для постоянной мощности, без теплопотерь и фазовых переходов.'],
 3:[[['Первый поток, м³/ч',50],['Температура первого, °C',20,-100],['Второй поток, м³/ч',30],['Температура второго, °C',40,-100]],'Температура смеси','°C',([a,x,b,y])=>(a*x+b*y)/(a+b),'Расчёт для потоков с одинаковыми плотностью и теплоёмкостью без потерь тепла.'],
 16:[[['Холодопроизводительность, кВт',500],['Мощность компрессоров, кВт',132]],'Нагрузка на конденсатор','кВт',([a,b])=>a+b,'Упрощённый тепловой баланс без потерь в окружающую среду.'],
 17:[[['Избыток мощности, кВт',100],['Время работы, мин',5],['Допустимое изменение, °C',3],['Вода в контуре, м³',1]],'Дополнительный объём','м³',([q,t,d,v])=>Math.max(0,q*t/60/(d*1.163)-v),'Для водяного контура. Из расчётного объёма вычтен объём, уже работающий в системе.'],
 19:[[['Расход, м³/ч',100],['Скорость, м/с',1.8]],'Внутренний диаметр','мм',([q,v])=>1000*Math.sqrt(4*q/(Math.PI*v*3600)),'Расчётный внутренний диаметр круглой трубы при полном заполнении.'],
 20:[[['Расход, м³/ч',100],['Внутренний диаметр, мм',150]],'Скорость','м/с',([q,d])=>4*q/(3600*Math.PI*(d/1000)**2),'Скорость потока в полностью заполненной круглой трубе.'],
 22:[[['Расход, м³/ч',100],['Напор, м',35],['Плотность, кг/м³',998],['КПД насоса, %',75,0,100]],'Мощность на валу','кВт',([q,h,r,e])=>r*9.80665*q*h/(36000*e),'Расчёт по заданному напору. Потери двигателя и частотного привода не включены.'],
 26:[[['Мощность, кВт',120],['Тариф, ₽/кВт·ч',8],['Расход воды, м³/ч',3],['Тариф на воду, ₽/м³',50],['Работа за год, ч',8000,0,8784]],'Годовые затраты','₽',([p,a,g,b,h])=>(p*a+g*b)*h,'При постоянной мощности, расходе и тарифах.'],
 27:[[['Мощность, кВт',1000]],'Мощность','МВт',([p])=>p/1000,'1 МВт = 1000 кВт.'],
 28:[[['Вложения, ₽',6000000],['Экономия в год, ₽',1500000]],'Простой срок окупаемости','лет',([a,b])=>a/b,'Укажите годовую экономию за вычетом эксплуатационных затрат. Без дисконтирования.']
};
const calcGroup=j=>j===29||j<6?'Тепло и вода':j<9?'Градирни':j<19?'Чиллеры и фрикулинг':j<25?'Трубы и насосы':'Энергия и затраты';
const normals={"Краснодар":[-0.2,1,5.4,12.2,17.3,21,23.8,23.2,18.1,11.9,6.3,2],"Санкт-Петербург":[-6.6,-6.3,-1.5,4.5,10.9,15.7,18.3,16.7,11.4,5.7,0.2,-3.9],"Москва":[-7.8,-7.1,-1.3,6.4,13,16.9,18.7,16.8,11.1,5.2,-1.1,-5.6],"Нижний Новгород":[-10.1,-9.1,-2.9,5.8,13.1,17,19.1,17,11.1,4.2,-2.5,-7.6],"Новосибирск":[-17.7,-16.2,-8.2,2.6,11.1,17.2,19.3,16.3,10.2,2.8,-7.3,-14.7],"Оренбург":[-12.9,-12.4,-5.4,7.1,15.4,20.1,22,20.1,13.9,5.3,-3.1,-9.9],"Пермь":[-14,-12.3,-4.5,3.6,10.9,16,18.2,15.2,9.6,2.3,-5.3,-11.2],"Ростов-на-Дону":[-3.8,-2.9,2.2,10.8,16.8,20.8,23.2,22.3,16.6,9.6,3.3,-1.5],"Самара":[-11.2,-10.6,-3.7,7.1,15.2,19.3,21.2,19.3,13.3,5.4,-2.1,-8.3],"Саратов":[-8.7,-8.4,-2.5,8.4,15.9,20.2,22.3,20.6,14.3,6.7,-0.6,-6.4],"Екатеринбург":[-13.7,-11.9,-4.1,4.5,11.4,16.6,18.6,15.6,9.9,2.5,-5.5,-11.2],"Казань":[-11.6,-10.9,-4.3,5.3,13.2,17.6,19.7,17.4,11.5,4.2,-3.2,-8.9],"Тюмень":[-16.1,-14.1,-5.7,3.8,11.1,16.6,18.5,15.5,9.7,2.3,-6.8,-13.3],"Челябинск":[-15,-13.5,-5.8,4.7,12.4,17.6,19.2,16.7,11,3.5,-5.3,-12.2]};

const calcIntro=[
 'Определите, сколько тепла отводит контур при заданном расходе и разности температур воды или раствора гликоля.',
 'Определите объёмный расход воды или теплоносителя по нагрузке, плотности, теплоёмкости и перепаду температур.',
 'Оцените длительность нагрева или охлаждения заданной массы при постоянной полезной мощности.',
 'Рассчитайте температуру после соединения двух водяных потоков с разными расходами и температурами.',
 'Оцените объём мембранного расширительного бака по температурному расширению жидкости и рабочим давлениям.',
 'Определите объём однократной замены раствора для перехода к новой объёмной концентрации гликоля.',
 'Найдите температуру мокрого термометра по состоянию наружного воздуха и оцените температуру воды после градирни.',
 'Рассчитайте испарение, капельный унос и продувку. Узнайте потребность градирни в свежей воде за час и сутки.',
 'Оцените свободный объём выносного бака для приёма воды, возвращающейся после отключения насосов.',
 'Получите ориентир массы хладагента по удельной заправке сопоставимой серии и холодопроизводительности моноблока.',
 'Сложите заводскую заправку и дополнительную массу хладагента для трассы по коэффициенту из документации изготовителя.',
 'Оцените доступную холодопроизводительность между двумя точками наружной температуры из каталога чиллера.',
 'Узнайте, сколько электроэнергии потребуется компрессору при заданной холодопроизводительности, EER и времени работы.',
 'Сравните EER чиллера при изменении температуры воды, поступающей в конденсатор, по двум точкам производителя.',
 'Сопоставьте три чиллера по единой нагрузке, тарифу, времени работы и затратам за выбранный период.',
 'Проверьте, за сколько лет экономия электроэнергии покроет разницу капитальных затрат с учётом воды и обслуживания.',
 'Рассчитайте тепловую нагрузку на конденсатор по мощности охлаждения и потреблению компрессоров.',
 'Определите полезный объём буферного бака для минимального времени работы ступени чиллера.',
 'Оцените количество часов полного и частичного фрикулинга в городе. Загрузите свой годовой ряд температур для точного подсчёта по порогам.',
 'Найдите расчётное проходное сечение и внутренний диаметр круглой трубы по расходу и заданной скорости воды.',
 'Рассчитайте среднюю скорость жидкости по объёмному расходу и фактическому внутреннему диаметру трубопровода.',
 'Рассчитайте линейные и местные потери давления в трубе с учётом вязкости, шероховатости и сопротивлений арматуры.',
 'Оцените потребную мощность на валу насоса по расходу, полному напору, плотности и КПД.',
 'Рассчитайте располагаемый кавитационный запас на всасывании насоса и сравните с требуемым по паспорту.',
 'Найдите расчётную толщину цилиндрической теплоизоляции, при которой наружная поверхность остаётся выше точки росы.',
 'Оцените номинальный, рабочий и пусковой ток трёхфазного двигателя по паспортным параметрам.',
 'Рассчитайте расходы на воду и электричество за год при известном числе часов работы оборудования.',
 'Переведите киловатты в мегаватты, килокалории в час и холодильные тонны.',
 'Сравните прямоток и оборотное охлаждение по затратам воды, сбросу, электричеству и обслуживанию.'
];
const cTitle=['Тепловая мощность контура','Расход теплоносителя','Время нагрева или охлаждения','Смешение потоков воды','Объём расширительного бака','Замена раствора гликоля','Температура мокрого термометра','Испарение, продувка и подпитка градирни','Перелив бака при остановке градирни','Заправка фреона в чиллере-моноблоке','Заправка чиллера с выносным конденсатором','Мощность чиллера по температуре воздуха','Потребление электроэнергии компрессора','Эффективность чиллера по температуре воды на входе в конденсатор','Сравнение трёх чиллеров','Окупаемость чиллера с градирней','Нагрузка на конденсатор чиллера','Объём буферного бака чиллера','Часы фрикулинга по городу','Внутренний диаметр трубы','Скорость воды в трубе','Потери давления в трубопроводе','Напор и мощность насоса','Кавитационный запас насоса NPSH','Толщина изоляции от конденсата','Номинальный, рабочий и пусковой ток двигателя','Затраты на воду и электроэнергию','Перевод единиц мощности','Окупаемость перехода с прямотока на градирню'];
cTitle.push(calcs[29][0]);calcIntro.push(P[14].parts[29][1]);
const cURL=j=>'#/kalkulyatory/'+calcs[j][2],calcIndex=s=>calcs.findIndex((a,k)=>s===cURL(k));
const psat=t=>t<0?.61115*Math.exp((23.036-t/333.7)*t/(279.82+t)):.61121*Math.exp((18.678-t/234.5)*t/(257.14+t));
function psych(t,r,p=101.325){
 if(r<0||r>100||p<=psat(t))return {wet:NaN};
 const e=psat(t)*r/100,W=.621945*e/(p-e),H=1.006*t+W*(2501+1.86*t);
 let a=-90,b=t;
 for(let j=0;j<52;j++){let v=(a+b)/2,pw=psat(v),w=.621945*pw/(p-pw),wi=v>=0?((2501-2.326*v)*w-1.006*(t-v))/(2501+1.86*t-4.186*v):((2830-.24*v)*w-1.006*(t-v))/(2830+1.86*t-2.1*v);if(wi<W)a=v;else b=v}
 let c=-95,d=t;for(let i=0;i<50;i++){let x=(c+d)/2;if(psat(x)<e)c=x;else d=x}
 return {wet:r===100?t:(a+b)/2,dew:d,W:W*1000,H}
}
const mixChoices=[['Вода',1000,4.187],...P[101].b.find(b=>b[0]==='table')[1].slice(1).map(a=>[a[0]+' '+a[1]+' %',+a[3],+a[4].replace(',','.')])];
const tempField=(title,v)=>[title+', °C',v,-80,200];
function ensure(ok,explanation){if(!ok)throw new Error(explanation)}
const interp=([a,b,c,d,e])=>{ensure(c!==a&&e>=Math.min(a,c)&&e<=Math.max(a,c),'Укажите две разные температуры, а расчётную точку выберите между ними.');return b+(d-b)*(e-a)/(c-a)};
const ratio=([a,b,c])=>a*b/c;
const linear=(s,t)=>`Используется линейная интерполяция ${s}. ${t} Значения в примере условные. Для подбора введите данные конкретной модели.`;
const cityKeys=Object.keys(normals).sort((a,b)=>a.localeCompare(b,'ru')),monthlyHours=[744,672,744,720,744,720,744,744,720,744,720,744];
let hoursData=null;
function seasonal([j,t1,t2,sigma]){
 ensure(t2>t1,'Порог частичного фрикулинга должен быть выше порога полного.');
 let buckets=monthlyHours.map((h,m)=>{let l=normals[cityKeys[j]][m],approx=t=>Math.round(h/(1+Math.exp(-1.7*(t-l)/sigma))),a=approx(t1),b=approx(t2);return [a,b-a,h-b]});
 if(hoursData){let row=0;let start=0;buckets=monthlyHours.map((h,m)=>{let vals=[0,0,0],n=h+(m===1&&hoursData.length===8784?24:0);for(let z=0;z<n;z++){let T=hoursData[start++];vals[T<=t1?0:T<=t2?1:2]++}return vals})}
 return {buckets,totals:[0,1,2].map(n=>buckets.reduce((s,a)=>s+a[n],0))}
}
function waterLoss([q,a,b,n,k,u]){
 ensure(a>b,'Температура входящей воды должна быть выше температуры на выходе.');
 let e=q*(a-b)*k/100,drift=q*u/100,blow=Math.max(0,e/(n-1)-drift);return [e+drift+blow,e,drift,blow]
}
function pressure([g,d,l,r,mu,k,z]){
 d/=1000;let v=g/(900*Math.PI*d*d),re=r*v*d/(mu/1000),f=re<2300?64/re:0.25/Math.log10(k/1000/(3.7*d)+5.74/re**.9)**2;
 return [((f*l/d)+z)*r*v*v/2000,v,re,f,f*l/d*r*v*v/2000,z*r*v*v/2000]
}
function insulation([diam,liquid,air,rh,k,h,margin]){
 const target=psych(air,rh).dew+margin;
 ensure(target<air,'При таком запасе температура поверхности должна достигнуть температуры воздуха. Уменьшите запас или влажность.');
 if(target<=liquid)return 0;
 let r=diam/2000,lo=r,hi=r+1,fn=x=>x*Math.log(x/r)*h/k*(air-target)-(target-liquid);ensure(fn(hi)>0,'Проверьте параметры. Расчёт вышел за пределы 1 м.');
 for(let j=0;j<50;j++){let mid=(lo+hi)/2;if(fn(mid)>0)hi=mid;else lo=mid}return (hi-r)*1000
}
function returnCost([cost,savings]){ensure(savings>0,'Годовой экономии нет. При заданных условиях вложения не окупаются.');return cost/savings}
function cost3([q,h,r,y,...v]){return [0,1,2].map(n=>v[n*2]+(q*h*r*y/v[2*n+1])/1e6)}
const deg1=(t,v)=>[t+', °C',v,-50,60],pp=(s,v)=>[s,v,.000001];
Object.assign(calcSpec,{
 4:[[['Объём контура, л',2500],['Увеличение объёма жидкости, %',2.5,0,100],['Давление газа до заполнения, бар (изб.)',1.5],['Начальное давление, бар (изб.)',1.8],['Конечное давление, бар (изб.)',3],['Запас, %',10]],'Объём бака','л',([v,e,p0,p1,p2,b])=>{ensure(p2>p1&&p1>=p0,'Проверьте соотношение давлений. Конечное должно превышать начальное, начальное должно быть не ниже давления газа.');return v*e/100*(1+b/100)/((1+p0)*(1/(1+p1)-1/(1+p2)))},'Расширение делится на полезную долю объёма мембранного бака. Принята изотермическая модель с атмосферным давлением 1 бар. Давления задайте в одной точке.'],
 5:[[['Объём системы, л',1000],['Текущая концентрация, об. %',20,0,100],['Требуемая концентрация, об. %',30,0,100],['Концентрация доливаемой жидкости, об. %',100,0,100]],'Слить и заменить','л',([v,a,b,c])=>{if(a===b)return 0;let x=(b-a)/(c-a);ensure(x>=0&&x<=1,'Такая концентрация недостижима. Для разбавления укажите концентрацию доливаемой воды 0 %.');return v*x},'При однократной замене однородной смеси объём замены равен V × (C₂ − C₁) / (C₃ − C₁). Объёмы считаются аддитивными.'],
 6:[[deg1('Сухой термометр',30),['Относительная влажность, %',60,1,100],['Давление, кПа',101.325,60,112],['Подход градирни, °C',3,0,30]],'Мокрый термометр','°C',([t,r,p])=>psych(t,r,p).wet,'Расчёт по балансу энтальпии при адиабатическом насыщении. Подход равен разности температуры воды после градирни и мокрого термометра. Реальный подход уточняют по характеристикам оборудования.'],
 7:[[['Расход оборотной воды, м³/ч',100],deg1('Вода на входе',35),deg1('Вода на выходе',30),['Коэффициент упаривания',3,1.01,100],['Испарение за 1 °C, % расхода',.1162,0,1],['Капельный унос, %',.005,0,10]],'Подпитка','м³/ч',v=>waterLoss(v)[0],'Испарение определяется по перепаду температур и удельной доле. Продувка равна испарению, делённому на коэффициент упаривания минус единица, за вычетом уноса. Минимум продувки равен нулю.'],
 8:[[['Внутренний диаметр, мм',150],['Длина опорожняемой трубы, м',60],['Вода в оборудовании, л',850],['Запас, %',15],['Свободный объём бака, л',2200]],'Необходимый свободный объём','л',([d,l,b,k])=>(Math.PI*d*d*l/4000+b)*(1+k/100),'Учтены труба, опорожняемая часть оборудования и резерв. Включайте только объёмы, которые действительно стекают после остановки.'],
 9:[[['Холодопроизводительность, кВт',400],['Удельная заправка аналога, кг/кВт',.22,.001],['Число одинаковых агрегатов',1,1,999,1]],'Оценочная масса','кг',([q,k,n])=>q*k*n,'Мощность умножается на удельную заправку аналогичной модели и число машин. Коэффициент в примере условный. Для фактической заправки используйте паспорт и шильдик агрегата.'],
 10:[[['Базовая заправка системы, кг',65],['Длина трассы, м',35],['Длина, включённая в базу, м',10],['Дозаправка по паспорту, кг/м',.45]],'Общая масса','кг',([m,l,b,k])=>m+Math.max(0,l-b)*k,'Масса равна базовой заправке плюс паспортная норма на дополнительную длину. Значения условные. Учитывайте тип хладагента, диаметры и правила конкретного изготовителя.'],
 11:[[deg1('Воздух в точке 1',25),pp('Мощность 1, кВт',545),deg1('Воздух в точке 2',40),pp('Мощность 2, кВт',455),deg1('Расчётный воздух',35)],'Холодопроизводительность','кВт',interp,linear('по двум точкам','Одинаковый график охлаждаемой жидкости обязателен.')],
 12:[[['Нагрузка, кВт холода',500],pp('EER по компрессору, кВт/кВт',3.3),['Часы работы',4000]],'Электроэнергия','кВт·ч',([q,e,h])=>q*h/e,'Электрическая мощность компрессора равна холодопроизводительности, делённой на EER по компрессору. Для оценки энергии умножьте мощность на время работы.'],
 13:[[deg1('Вода в точке 1',20),pp('EER в точке 1',6.3),deg1('Вода в точке 2',32),pp('EER в точке 2',4.7),deg1('Температура на входе',28)],'Расчётный EER','кВт/кВт',interp,linear('между двумя паспортными EER','Сравнивайте при одинаковом режиме испарителя и одинаковой нагрузке.')],
 14:[[['Нагрузка, кВт',500],['Работа, ч/год',5000,0,8784],['Тариф, ₽/кВт·ч',8],['Горизонт, лет',3,1,100],...['А','Б','В'].flatMap((t,j)=>[[t+' · цена, млн ₽',9+1.15*j],pp(t+' · средний EER',3+j*.65)])],'Минимальные затраты','млн ₽',v=>Math.min(...cost3(v)),'Сложены цена покупки и расходы на электроэнергию при общей заданной нагрузке. Ремонт, обслуживание и изменение стоимости денег не учитываются.'],
 15:[[['Дополнительные вложения, ₽',2800000],['Мощность исходной системы, кВт',176],['Мощность новой системы, кВт',119],['Работа, ч/год',5000,0,8784],['Тариф, ₽/кВт·ч',8],['Доп. расходы на воду и сервис, ₽/год',480000]],'Срок окупаемости','лет',([k,a,b,h,t,s])=>returnCost([k,(a-b)*h*t-s]),'Дополнительные вложения делятся на чистую годовую экономию. В мощности новой системы учтите насосы и вентиляторы.'],
 18:[[['Город',cityKeys.indexOf('Санкт-Петербург'),cityKeys],deg1('Полный режим до',5),deg1('Частичный режим до',12),['Разброс температур σ, °C',5,.1,20]],'Полный фрикулинг','ч/год',v=>seasonal(v).totals[0],'Без файла это оценка по среднемесячным температурам СП 131.13330.2018, таблица 5.1. Доли часов оценены логистической функцией с заданным разбросом. Для расчёта по наблюдениям загрузите годовой почасовой ряд.'],
 21:[[pp('Расход, м³/ч',100),pp('Внутренний диаметр, мм',150),['Длина, м',80],pp('Плотность, кг/м³',998),pp('Динамическая вязкость, мПа·с',1),['Шероховатость, мм',.12],['Сумма местных сопротивлений ζ',5]],'Потери давления','кПа',v=>pressure(v)[0],'По формуле Дарси — Вейсбаха. Коэффициент трения равен 64/Re для ламинарного режима, для турбулентного применяется приближение Свами — Джейна. При 2300 ≤ Re < 5000 результат ориентировочный.'],
 23:[[pp('Абсолютное давление над водой, кПа',101.325),['Давление насыщенного пара, кПа',4.24],['Уровень относительно оси, м',2,-100],['Потери на всасывании, м',1.2],pp('Плотность, кг/м³',996),['Требуемый NPSH, м',3]],'Располагаемый NPSH','м',([pa,pv,z,h,r])=>(pa-pv)*1000/(9.80665*r)+z-h,'Для всасывания из резервуара. Уровень ниже насоса вводите со знаком минус. Сопоставьте результат с паспортным NPSH при выбранном расходе и требуемым проектным запасом.'],
 24:[[pp('Наружный диаметр трубы, мм',159),tempField('Температура стенки',7),deg1('Температура воздуха',28),['Влажность, %',65,1,100],pp('Теплопроводность, Вт/(м·К)',.036),pp('Теплоотдача снаружи, Вт/(м²·К)',9),['Запас над точкой росы, °C',1]],'Минимальная толщина','мм',insulation,'Стационарная модель цилиндрического слоя без мостиков холода. Подбирайте ближайшую бо́льшую толщину с учётом влагозащиты и фактической теплоотдачи.'],
 25:[[pp('Мощность на валу, кВт',30),pp('Линейное напряжение, В',400),['КПД, %',92,1,100],['Коэффициент мощности cos φ',.86,.01,1],['Нагрузка, %',80,0,100],pp('Кратность пускового тока',6)],'Номинальный ток','А',([p,v,e,c])=>p*100000/(Math.sqrt(3)*v*e*c),'Трёхфазная сеть. Оценка рабочего тока предполагает постоянные КПД и cos φ. Коэффициент пуска берут из данных двигателя и способа запуска. Результат не предназначен для выбора защиты.'],
 28:[[['Вложения, ₽',6000000],['Вода прямотока, м³/ч',60],['Подпитка градирни, м³/ч',.5],['Продувка, м³/ч',.16],['Вода, ₽/м³',20],['Сброс, ₽/м³',15],['Дополнительная мощность, кВт',18],['Тариф, ₽/кВт·ч',8],['Работа, ч/год',7200,0,8784],['Дополнительный сервис, ₽/год',250000]],'Срок окупаемости','лет',([k,q,m,b,a,s,p,t,h,f])=>{ensure(m>=b,'Продувка не может превышать подпитку.');return returnCost([k,((q-m)*a+(q-b)*s-p*t)*h-f])},'Простая окупаемость по экономии на воде и сбросе с учётом дополнительных расходов. Принято, что исходный поток целиком направляется на платный сброс.']
});
calcSpec[0][0][3][0]='Коэффициент, кВт·ч/(м³·К)';
calcSpec[0][4]='Q = G × k × |T₁ − T₂|. Коэффициент k = ρ × c / 3600. Для воды по умолчанию принято 1,163. Свойства растворов в списке приведены при 20 °C.';
calcSpec[22][0][2][2]=.01;
const cGroupName=i=>calcGroup(i);

const sideFacts=(pairs)=>`<dl class="smallfacts">${join(pairs,([a,b])=>`<div><dt>${a}</dt><dd>${safe(b)}</dd></div>`)}</dl>`;
function calcDetails(i,v,y){
 const x=(a,u='',d=2)=>num(a,d)+(u?' '+u:'');
 let p=[];
 if(i===0)p=[['Перепад температур',x(Math.abs(v[1]-v[2]),'°C')],['Мощность в мегаваттах',x(y/1000,'МВт',3)]];
 if(i===1)p=[['Массовый расход',x(y*v[2]/3600,'кг/с')]];
 if(i===2)p=[['Продолжительность',x(y/60,'ч')]];
 if(i===3)p=[['Суммарный расход',x(v[0]+v[2],'м³/ч')]];
 if(i===4)p=[['Температурное расширение',x(v[0]*v[1]/100,'л')]];
 if(i===6){let a=psych(...v);p=[['Вода на выходе с градирни',x(y+v[3],'°C')],['Точка росы или инея',x(a.dew,'°C')],['Влагосодержание',x(a.W,'г/кг')],['Энтальпия',x(a.H,'кДж/кг')]]}
 if(i===7){let [m,e,d,b]=waterLoss(v);p=[['Испарение',x(e,'м³/ч',3)],['Капельный унос',x(d,'м³/ч',3)],['Продувка',x(b,'м³/ч',3)],['Подпитка за сутки',x(m*24,'м³')]]}
 if(i===8)p=[[y<=v[4]?'Свободный остаток':'Дефицит объёма',x(Math.abs(v[4]-y),'л')]];
 if(i===10)p=[['За дополнительную длину',x(y-v[0],'кг')]];
 if(i===12)p=[['Потребляемая мощность',x(v[0]/v[1],'кВт')]];
 if(i===14)p=cost3(v).map((a,k)=>['Чиллер '+['А','Б','В'][k]+(a===y?' · минимум':''),x(a,'млн ₽')]);
 if(i===15)p=[['Годовая экономия',x((v[1]-v[2])*v[3]*v[4]-v[5],'₽')]];
 if(i===18){let a=seasonal(v);p=[['Исходные данные',hoursData?'Файл погоды':cityKeys[v[0]]+' · оценка'],['Частичный режим',x(a.totals[1],'ч')],['Только чиллер',x(a.totals[2],'ч')]]}
 if(i===21){let [tot,s,r,f,l,b]=pressure(v);p=[['Скорость',x(s,'м/с')],['Число Рейнольдса',x(r,'',0)],['Коэффициент трения',x(f,'',4)],['Линейные потери',x(l,'кПа')],['Местные потери',x(b,'кПа')],['Потери напора',x(tot*1000/(v[3]*9.80665),'м')]]}
 if(i===22)p=[['Перепад давления',x(v[2]*9.80665*v[1]/1000,'кПа')]];
 if(i===23)p=[['Разница с требуемым NPSH',x(y-v[5],'м')]];
 if(i===24)p=[['Точка росы',x(psych(v[2],v[3]).dew,'°C')]];
 if(i===25)p=[['Рабочий ток',x(y*v[4]/100,'А')],['Пусковой ток',x(y*v[5],'А')]];
 if(i===26)p=[['Электроэнергия',x(v[0]*v[1]*v[4],'₽')],['Вода',x(v[2]*v[3]*v[4],'₽')]];
 if(i===27)p=[['Ватты',x(v[0]*1000,'Вт')],['Гигакалории в час',x(v[0]*.000859845,'Гкал/ч',5)],['Килокалории в час',x(v[0]*859.845,'ккал/ч')],['Тонны холода',x(v[0]/3.516853,'RT')]];
 if(i===28)p=[['Снижение водопотребления за год',x((v[1]-v[2])*v[8],'м³')],['Годовой эффект',x(((v[1]-v[2])*v[5-1]+(v[1]-v[3])*v[5]-v[6]*v[7])*v[8]-v[9],'₽')]];
 return p.length?sideFacts(p):''
}
const renderInput=([label,v,min=0,max,step='any'],j,quick=false)=>quick&&j===3?`<input data-param="${j}" type="hidden" value="${v}">`:`<label class="input ${quick&&j===0?'span':''}">${safe(label)}${Array.isArray(min)?`<select data-param="${j}">${join(min,(t,n)=>`<option value="${n}"${n===v?' selected':''}>${safe(t)}</option>`)}</select>`:`<input data-param="${j}" type="number" step="${step}" min="${min}" ${max!=null?`max="${max}"`:''} value="${v}" required>`}</label>`;
function calcForm(i,quick=false){
 let [fields,label,unit,fn,hint]=calcSpec[i];
 let ex=fn(fields.map(a=>a[1]));
 let values=`<div class="formcols">${join(fields,(f,j)=>renderInput(f,j,quick))}</div>`;
 let result=`<div class="result" aria-live="polite"><span>${label}</span><strong>${num(ex,i===7?3:2)} <em>${unit}</em></strong></div>`;
 let mix=i<=1?`<label class="input" style="margin-bottom:18px">Рабочая среда<select data-fluid>${join(mixChoices,([v],k)=>`<option value="${k}">${v}</option>`)}<option value="-1">Свои свойства</option></select></label>`:'';
 if(quick)return `<form class="formwrap" data-calc="${i}" data-quick="yes"><h3>Тепловая мощность</h3>${values}${result}<p class="hint">Для воды при k = 1,163 кВт·ч/(м³·К).</p>${btn(cURL(i),'Выбрать другой теплоноситель','small-link')}</form>`;
 return `<form class="calclayout" data-calc="${i}"><section class="formwrap"><div class="reline"><h3>Исходные данные</h3><button type="reset" class="small-link">Сбросить</button></div>${mix}${values}${i===18?`<label class="input" style="margin-top:20px">Почасовой ряд температур, TXT или CSV<input type="file" accept=".csv,.txt" data-hours></label><p class="hint">Одна температура в °C на строку, без заголовка. Принимаются 8760 или 8784 строки. Содержимое остаётся в браузере.</p><div id="fileStatus" role="status"></div>`:''}</section><section class="formwrap sumcase"><h3>Результат расчёта</h3>${result}<div class="cDetails">${calcDetails(i,fields.map(a=>a[1]),ex)}</div><p class="hint">Результат обновляется при вводе данных.</p><button type="button" class="ghost" data-print>Распечатать расчёт</button></section><div class="span chart"></div></form><section class="formwrap mathnote"><h3>Метод расчёта</h3><p>${hint}</p><p class="hint"><b>Пример.</b> ${fields.map(a=>`${safe(a[0])} — ${Array.isArray(a[2])?a[2][a[1]]:num(a[1],5)}`).join(' · ')}. Результат — ${num(ex,4)} ${unit}.</p></section>`
}
function chartID(t,r,p){
 let obj=psych(t,r,p),W=Math.max(32,Math.ceil(obj.W/10)*10),Hmin=Math.min(-15,t-5),Hmax=Math.max(105,Math.ceil(obj.H/20)*20+10);
 let x=a=>59+((a/W)*694),y=a=>336-303*(a-Hmin)/(Hmax-Hmin),pt=(a,b)=>{let o=psych(a,b,p);return [x(o.W),y(o.H)]};
 let l=(x1,y1,x2,y2,c='#d8e2ec',st=1)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${st}"/>`;
 return `<h3>Диаграмма i–d</h3><p class="muted">Нажмите на поле диаграммы, чтобы изменить состояние воздуха. Синим показана линия постоянной температуры мокрого термометра.</p><svg class="psych" viewBox="0 0 790 390" data-chart="1" data-limits="${W},${Hmin},${Hmax},${p}" aria-label="Энтальпия и влагосодержание"><defs><clipPath id="gridcrop"><rect x="59" y="33" width="694" height="303"/></clipPath></defs><g font-size="13" fill="#46617e"><text x="12" y="18">i, кДж/кг</text><text x="675" y="382">d, г/кг</text>${join(range(0,8),n=>l(x(W*n/8),33,x(W*n/8),336)+`<text x="${x(W*n/8)}" y="357" text-anchor="middle">${num(W*n/8,1)}</text>`)}${join(range(Math.ceil(Hmin/10),Math.floor(Hmax/10)),n=>l(59,y(10*n),753,y(10*n))+`<text x="46" y="${y(10*n)+4}" text-anchor="end">${n*10}</text>`)}</g><g clip-path="url(#gridcrop)" fill="none">${join(range(1,10),k=>`<polyline points="${join(range(-50,60),T=>pt(T,k*10).join(',')+' ')}" stroke="${k===10?'#214768':'#8ca9c8'}" stroke-width="${k===10?2.5:1.1}"/>`)}${join(range(-2,10),n=>l(...pt(n*5,0),...pt(n*5,100),'#69acb6',.9))}${l(...pt(t,r),...pt(obj.wet,100),'#065be8',3)}${l(...pt(t,r),x(obj.W),336,'#065be8',1.7)}<circle cx="${x(obj.W)}" cy="${y(obj.H)}" r="6" fill="#065be8" stroke="#fff" stroke-width="2"/></g></svg>`
}
function plot(k,v,y){
 if(k===6)return chartID(...v);
 if(k===7){let [m,e,d,b]=waterLoss(v);return `<div class="balance">${imgs('original3','Испарительная градирня')}<div><h3>Водный баланс</h3>${join([['Испарение',e],['Продувка',b],['Капельный унос',d],['Подпитка',m]],([title,q])=>`<div class="balanceLine"><span>${title}</span><b>${num(q,3)} м³/ч</b></div><div class="scale"><i style="width:${m?100*q/m:0}%"></i></div>`)}</div></div>`}
 if(k===18){let a=seasonal(v);return '<h3>Режимы работы по месяцам</h3>'+tableHTML([P[14].hours[0],...a.buckets.map((b,j)=>[P[14].hours[j+1][0],...b]),['Итого',...a.totals]])}
 return ''
}
function compute(f){
 let k=+f.dataset.calc,inputs=$$('[data-param]',f),v=inputs.map(o=>Number(o.value)),[,t,u,fn]=calcSpec[k],result=$('.result',f),det=$('.cDetails',f),chart=$('.chart',f);
 try{
  ensure(inputs.every(x=>x.checkValidity()&&x.value!==''),'Проверьте значения полей и допустимые диапазоны.');
  let y=fn(v);ensure(Number.isFinite(y),'Проверьте исходные данные. Делитель должен быть больше нуля.');
  result.innerHTML=`<span>${t}</span><strong>${num(y,k===26?0:k===27?5:k===7?3:2)} <em>${u}</em></strong>`;
  if(det)det.innerHTML=calcDetails(k,v,y);if(chart)chart.innerHTML=plot(k,v,y);
 }catch(e){result.innerHTML='<span>'+safe(e.message)+'</span>';if(det)det.innerHTML='';if(chart)chart.innerHTML=''}
}
const cGroups=[...new Set(calcs.map((_,j)=>calcGroup(j)))];
function calcLink(j){return `<a class="rowlink" href="${cURL(j)}" ${filterAttr(calcGroup(j),cTitle[j]+' '+calcs[j][0]+' '+calcIntro[j])}><span><strong>${safe(cTitle[j])}</strong><small>${safe(calcIntro[j])}</small></span>${plus}</a>`}


document.addEventListener('change',async e=>{
 const el=e.target;if(el.matches('[data-fluid]')){
 let f=el.closest('form'),mix=mixChoices[+el.value];if(!mix)return;
 if(f.dataset.calc==='0')$('[data-param="3"]',f).value=+el.value?+(mix[1]*mix[2]/3600).toFixed(5):1.163;
 else { $('[data-param="2"]',f).value=mix[1];$('[data-param="3"]',f).value=mix[2] }compute(f)
 }
 if(el.matches('[data-hours]')&&el.files[0]){
  let f=el.closest('form'),field=$('[data-param="0"]',f);hoursData=null;field.disabled=false;
  try{ensure(el.files[0].size<1500000,'Размер файла превышает 1,5 МБ.');let rows=(await el.files[0].text()).trim().split(/\r?\n/).map(x=>x.trim().replace(',','.'));ensure([8760,8784].includes(rows.length)&&rows.every(n=>n.length&&Number.isFinite(+n)&&+n>=-100&&+n<=80),'Ошибка формата. Введите один год почасовых температур. Используется оценка по городу.');hoursData=rows.map(Number);field.disabled=true;$('#fileStatus').textContent='Загружено часов — '+rows.length}catch(e){$('#fileStatus').textContent=e.message}compute(f)
 }
});
document.addEventListener('reset',e=>{if(e.target.matches('[data-calc]')){hoursData=null;let field=$('[data-param="0"]',e.target);if(field)field.disabled=false;if($('#fileStatus'))$('#fileStatus').textContent='';requestAnimationFrame(()=>compute(e.target))}});
document.addEventListener('click',e=>{
 if(e.target.closest('[data-print]'))window.print();
 let g=e.target.closest('svg.psych');if(!g)return;
 let point=g.createSVGPoint();point.x=e.clientX;point.y=e.clientY;let {x,y}=point.matrixTransform(g.getScreenCTM().inverse());
 let [w,l,h,p]=g.dataset.limits.split(',').map(Number),ratio=(x-59)*w/694/1000,H=l+(336-y)*(h-l)/303,t=(H-2501*ratio)/(1.006+1.86*ratio),r=ratio*p/(.621945+ratio)/psat(t)*100;
 if(t<-50||t>60||r<1||r>100.5)return;const f=g.closest('form');$('[data-param="0"]',f).value=t.toFixed(2);$('[data-param="1"]',f).value=Math.min(100,r).toFixed(2);compute(f)
});


towerTypes.forEach((v,i)=>{v[0]=P[48].all61[i].title;v[1]=P[48].all61[i].lead});
towerTypes.push(...P[48].all61.slice(10).map(p=>[p.title,p.lead,null]));
const slugT=['bashennaya-zhelezobetonnaya','bashennaya-karkasnaya','stroitelnaya','modulnaya-otkrytaya','perekrestnotochnaya','ezhektsionnaya','zakrytaya','gibridnaya','avo','draykuler',...P[48].all61.slice(10).map(o=>o.short)],tURL=n=>'#/tipy-gradiren/'+slugT[n];
const features=[
 ['Железобетонная вытяжная башня','Оросительное устройство','Водосборный бассейн','Большие оборотные циклы энергетики. Расход воздуха создаётся естественной тягой. Проверьте ветровые условия и расстояния до соседних зданий.'],
 ['Несущий каркас','Обшивка вытяжной башни','Опорный пояс','Крупные системы со значительной высотой вытяжной части. При обследовании важны состояние узлов каркаса и герметичность ограждения.'],
 ['Вентиляторные секции','Водораспределительная сеть','Общий бассейн','Большой расход воды и секционное регулирование. При компоновке учитывают отключение отдельных секций, взаимное влияние вентиляторов и подъезд техники.'],
 ['Осевой вентилятор','Ороситель и каплеуловитель','Поддон','Для водооборотного цикла, в котором допустим прямой контакт с воздухом. Проверьте качество подпитки, унос и зимнюю эксплуатацию.'],
 ['Два боковых блока орошения','Верхние распределительные лотки','Центральная камера воздуха','Воздух поступает через боковые поверхности. При размещении у фасада учитывайте ширину свободного пространства перед рабочими сторонами.'],
 ['Водоструйные эжекторы','Камера смешения','Сепаратор капель','Тягу создают струи воды. Сопоставьте напор на соплах, расход воды, унос и затраты насосной станции.'],
 ['Змеевик замкнутого контура','Насос орошения','Вентилятор','Если нельзя допустить контакт охлаждаемой среды с воздухом. Внешний водяной контур требует подпитки и контроля качества воды.'],
 ['Сухой теплообменник','Орошаемая секция','Вентиляторный блок','Если расход подпиточной воды ограничен. Сравните продолжительность сухого режима и потребность в орошении летом.'],
 ['Оребрённый трубный пучок','Распределительные коллекторы','Вентиляторы под секцией','Для технологических жидкостей и газов. Материалы, расчётное давление, температурный режим и очистку пучка согласуют с технологом.'],
 ['V-образные теплообменники','Осевые вентиляторы','Коллекторы теплоносителя','Для охлаждения без расхода воды на испарение. Проверьте температурный напор в жару, защиту от замерзания и шум.']
];
function design(){
 const cards=[[73,'Выбор способа охлаждения','Сравните градирню, сухое охлаждение и холодильную машину в условиях вашей площадки.'],[72,'Симулятор размещения градирни','Разместите секции рядом со зданием. Проверьте проходы и направление движения воздуха.'],[48,'Типы градирен','Сравните десять конструкций. Рассмотрите устройство градирен на моделях и в разрезе.'],[47,'Как выбрать градирню для предприятия','Какие данные запросить у технолога и как сравнить предложения поставщиков.']];
 return mainhtml(pagetop(name(16),''+P[16].lead61+'',[34],'Проектирование')+`<div class="grid two library-grid designcards">${join(cards,([i,t,d],n)=>`<a class="article-card" href="${path(i)}">${thumb('project'+n,t)}<h3>${t}</h3><p>${d}</p></a>`)}</div><div class="related">${head('Расчёты для проекта',14,'Все расчёты')}${join([0,6,7],calcLink)}</div>`)
}
const tCategory=n=>n<7?'Испарительные':n===7?'Комбинированные':'Сухие';
function towerPage(){
 let n=query.has('tower')?+query.get('tower'):-1;
 if(towerTypes[n])return n<10?towerInfo(n):towerExtra61(n);
 return mainhtml(pagetop('Типы градирен','Выберите оборудование, чтобы изучить конструкцию, рассмотреть её с разных сторон и перейти к расчётам.',[34,16])+filters('Все типы',['Испарительные','Комбинированные','Сухие'])+`<div class="grid library-grid">${join(towerTypes.slice(0,10),([t,desc],i)=>`<a class="model towerCard" href="${tURL(i)}" ${filterAttr(tCategory(i),t)}><div class="thumb">${imgs('original'+i,t)}${plus}</div><span class="meta">${tCategory(i)}</span><h3>${t}</h3><p>${desc}</p></a>`)}</div><div class="related">${linkList([47,49,53])}${families61()}</div>`)
}

const originalIds={74:'pump',75:'axial-tower',76:'centrifugal-tower',77:'open-tower',78:'closed-tower',79:'field-tower',80:'drycooler',81:'natural-tower',82:'chiller',83:'compressor',109:'screw-compressor',110:'vertical-pump'};
const byKind=[
 [['natural-tower','Башенная градирня']],
 [['tower-frame','Каркас и обшивка']],
 [['tower-field','Разрез'],['field-tower','Разборная модель']],
 [['open-tower','Открытая'],['axial-tower','Осевая'],['centrifugal-tower','Центробежная'],['compact-axial','Верхний вентилятор']],
 [['crossflow','Перекрёстноточная градирня']],
 [['ejector','Градирня'],['nozzle','Эжекционная форсунка']],
 [['closed-tower','Закрытая градирня']],
 [['closed-hybrid','Закрытая гибридная'],['hybrid-tower','Гибридная в разрезе']],
 [],
 [['v6','Разрез'],['drycooler','Разборная модель']]
];
const originalRow=(choices,label,style='')=>{
 let active=choices[0][0];
 return `<section class="cc-deck ${style}" data-source="${active}" aria-label="${safe(label)}">
 <div class="cc-row">${choices.length===1?`<span class="cc-caption">${safe(label)}</span>`:`<div class="cc-choices" role="group" aria-label="Варианты оборудования">${join(choices,([id,t],n)=>`<button type="button" class="cc-choice" data-choose="${id}" aria-pressed="${n===0}">${safe(t)}</button>`)}</div>`}
 <button class="cc-wide" type="button" data-maximize aria-pressed="false"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 6V1h5M10 1h5v5M1 10v5h5m4 0h5v-5"/></svg><span>На весь экран</span></button></div>
 <div class="cc-port"><div class="cc-loading" role="status">Загружаем модель…</div><iframe class="cc-frame" title="${safe(label)}" allowfullscreen allow="fullscreen; autoplay" referrerpolicy="no-referrer"></iframe></div></section>`;
};

function towerInfo(k){
 let [nameT,desc,id]=towerTypes[k],f=features[k];
 let cover='original'+k,cut=cover+'cut',views=byKind[k],modelsBlock=views.length?originalRow(views,'3D-модель · '+nameT,'m6-view m6-types'):'';
 const back=btn(path(48),ic('left')+'<span>Все типы</span>','m6-return');
 if(modelsBlock){
   const h=back+'<h1>'+safe(nameT)+'</h1>';
   modelsBlock=modelsBlock.replace('<div class="cc-row">','<div class="cc-row m6-bar">'+h).replace(/<span class="cc-caption">[^<]+<\/span>/,'').replace('data-maximize aria-pressed','data-maximize aria-label="На весь экран" aria-pressed');
 }
 const top=modelsBlock?'<div class="m6-page">'+modelsBlock+'</div>':'';
 const intro=!modelsBlock?crumb(nameT,[34,16,48])+'<div class="cc-heading"><h1>'+safe(nameT)+'</h1><p>'+safe(desc)+'</p></div>':'<div class="m6-sub"><p>'+safe(desc)+'</p>'+goLink(48,'Все типы градирен','small-link')+'</div>';
 return top+mainhtml(intro+`<div class="cc-info"><div class="cc-sketch">${photo(views.length&&I[cut]?cut:cover,nameT+(views.length&&I[cut]?' в разрезе':''))}</div><div class="cc-copy">${eyebrow(tCategory(k))}<h2>Особенности конструкции</h2><p>${safe(P[48].all61[k].caption)}</p><ul>${join(f.slice(0,3),t=>`<li>${safe(t)}</li>`)}</ul><p>${safe(f[3])}</p><div class="ctas">${goLink(48,'Все типы','ghost')}${goLink(73,'Подобрать способ охлаждения','btn')}</div></div></div><div class="related">${towerFacts61(k)}${head('Инструменты проектирования')}${linkList([...(id?[id]:[]),72,47])}${calcLink(k>=8?0:6)}</div>`);
}
function factoryBlock(i){
 const tower=i===9;
 const existing=(id,label,n)=>[id,label,P[i].b[n][1].replace('емкость','ёмкость'),P[i].b[n+1][1],
   tower?P[i].b.slice(n+3,n+6).map(b=>b[1]):[]];
 const groups=tower?[
   existing('hybrid-tower','Гибридная',11),
   existing('axial-end','Торцевой вентилятор',19),
   existing('cooling-tower','Компактная',27),
   existing('direct-tower','Верхний вентилятор',35),
   ['closed-tower','Закрытая градирня','Закрытая градирня',
    'Технологическая жидкость движется внутри змеевика. Насос подаёт воду из поддона на наружную поверхность труб. Часть воды испаряется, охлаждая жидкость в замкнутом контуре.',
    ['Змеевик и коллекторы','Насос орошения и форсунки','Вентиляторный блок и каплеуловитель']],
   ['crossflow','Поперечноточная градирня','Поперечноточная градирня',
    'Вода из двух верхних ванн стекает по оросителю. Воздух проходит через него с боков поперёк потока воды. Вентилятор вытягивает влажный воздух вверх через центральную камеру.',
    ['Водораспределительные ванны','Два блока плёночного оросителя','Осевой вентилятор с прямым приводом']],
   ['centrifugal-tower','Центробежный вентилятор','Градирня с центробежным вентилятором',
    'Два рабочих колеса на общем валу нагнетают воздух под ороситель. Воздух поднимается навстречу воде, которую распределяют форсунки. В разрезе видны спиральные корпуса и ременная передача.',
    ['Радиальные рабочие колёса','Электродвигатель и ременная передача','Ороситель и каплеуловитель']]
 ]:[
   existing('plastic-tank','Вертикальная пластиковая',21),
   existing('steel-tank','Горизонтальная металлическая',24)
 ];
 const note=tower?'В разрезе видны внутренние узлы градирни. Компоновку и исполнение подбираем под условия вашего объекта.':
    'В разрезе видны внутреннее устройство и уровень воды. В настройках можно изменить габариты ёмкости и посмотреть, как изменится её объём.';
 return `<div id="models" class="cc-equipment">${head(tower?'Градирни в 3D':'Ёмкости в 3D')}`+
 originalRow(groups,tower?'Конструкции градирен':'Модели ёмкостей',tower?'cc-factory cc-towers':'cc-factory cc-tanks')+
 `<div class="cc-texts">${join(groups,([id,label,title,description,parts],j)=>
   `<div data-text="${id}"${j?' hidden':''}><h3>${safe(title)}</h3><p>${safe(description)}</p>`+
   (parts.length?`<ul>${join(parts,part=>`<li>${safe(part)}</li>`)}</ul>`:'')+'</div>')}`+
 `<p>${safe(note)}</p></div></div>`
}
function layoutView(){
 const article=P[53];
 return mainhtml(crumb(name(72),[34,16])+`<div class="cc-heading"><h1>${safe(name(72))}</h1></div>`+
 originalRow([['layout','Площадка']],'Размещение градирни','cc-sim')+
 `<details class="cc-guide"><summary>${safe(article.title)}</summary>${content(53,article.b,false)}</details>`+
 `<div class="related">${head('Другие инструменты')}${linkList([48,73,17])}</div>`);
}
let ccVersion=0,ccRelease=null;
function leaveNative(){
 ++ccVersion;
 document.body.classList.remove('cc-lock');
 if(ccRelease){ccRelease();ccRelease=null}
}
function setExpanded(root,on){
 let b=$('[data-maximize]',root);
 root.classList.toggle('cc-max',on);b.setAttribute('aria-pressed',String(on));
 $('span',b).textContent=on?'Свернуть':'На весь экран';b.setAttribute('aria-label',$('span',b).textContent);document.body.classList.toggle('cc-lock',on);
 if(!on)b.focus({preventScroll:true})
}
function viewerHasOverlay(doc,id){
 if(doc.fullscreenElement||doc.querySelector('dialog[open]'))return true;
 if(valveSlugs.has(id)){
  return doc.querySelector('#detailPill:not([hidden]),#properties:not([hidden]),#presets:not([hidden])')
       || (doc.defaultView.innerWidth<=970 && doc.querySelector('#panel:not([hidden])'));
 }
 return trainingSlugs.has(id) && doc.querySelector('#selectbar:not([hidden]),#isobar:not([hidden]),#cuts:not([hidden]),#views:not([hidden]),body.drawer-open');
}
async function setNative(root,id){
 leaveNative();
 if(root.classList.contains('cc-max'))document.body.classList.add('cc-lock');
 const token=ccVersion;
 const catalog=!!root.closest('.cc-equipment');
 let short=catalog||['hybrid-tower','axial-end','cooling-tower','direct-tower'].includes(id);
 root.dataset.source=id;root.classList.toggle('cc-factory',short);
 if(root.classList.contains('m6-types')){
   const bench=['natural-tower','axial-tower','centrifugal-tower','open-tower','closed-tower','field-tower','drycooler'].includes(id);
   root.classList.toggle('m6-fit',!bench);root.classList.toggle('m6-flex',bench);
   if(!$('.m6-wait',root)){
     const stat=$('.cc-loading',root);stat.classList.add('m6-wait');
     stat.innerHTML='<span>Загружаем 3D-модель…</span>';
   }
 }
 const currentFrame=$('.cc-frame',root),frame=currentFrame.cloneNode(false);
 frame.removeAttribute('src');frame.style.removeProperty('height');
 const chosen=$(`[data-choose="${id}"]`,root);
 if(chosen)frame.title=$('[data-text="'+id+'"] h3')?.textContent||chosen.textContent;
 currentFrame.replaceWith(frame);
 const status=$('.cc-loading',root);
 status.classList.remove('failed');const label=$('span',status)||status;
 label.textContent=id==='layout'?'Загружаем симулятор…':'Загружаем 3D-модель…';status.hidden=false;
 const visible=()=>{if(token===ccVersion)status.hidden=true};
 $$('[data-choose]',root).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.choose===id)));
 $$('[data-text]').forEach(x=>x.hidden=x.dataset.text!==id);
 try{
  let src;
  if(currentMode()){
    src=(document.body.dataset.prefix||'')+'assets/interactive/'+
      (catalog?'catalog.html?model='+encodeURIComponent(id):
       valveSlugs.has(id)?'valves.html?model='+encodeURIComponent(id):
       trainingSlugs.has(id)?'promholod.html?model='+encodeURIComponent(id)+'&v=20261227.2':id+'.html'+(id==='g-60'||id==='g-100'?'?v=20261227.2':''))
  }else{
    const pack=await waitForFile6(id);
    if(token!==ccVersion||!root.isConnected)return;
if(!pack)throw Error('missing data');
    let text=pack.textContent.trim();
    const raw=typeof Uint8Array.fromBase64==='function'?Uint8Array.fromBase64(text):(()=>{let s=atob(text),a=new Uint8Array(s.length);for(let n=0;n<s.length;n++)a[n]=s.charCodeAt(n);return a})();
    const stream=new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'));
    const bytes=await new Response(stream).arrayBuffer();
    if(token!==ccVersion||!root.isConnected)return;
    src=URL.createObjectURL(new Blob([bytes],{type:'text/html;charset=utf-8'}));
    ccRelease=()=>URL.revokeObjectURL(src)
  }
  frame.onload=()=>{
   if(id==='vertical-pump'||id==='screw-compressor'||id==='btp'||trainingSlugs.has(id)){
    const doc=frame.contentDocument;
    if(doc)doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('cc-max')&&!viewerHasOverlay(doc,id))setExpanded(root,false)},true)
   }
   requestAnimationFrame(()=>requestAnimationFrame(visible))};frame.src=src;
 }catch(e){
  if(token!==ccVersion||!root.isConnected)return;
  status.hidden=false;status.classList.add('failed');label.textContent='Не удалось загрузить 3D. Откройте скачанный HTML в браузере или распакуйте архив сайта и откройте index.html.';console.error(e)
 }
}
function connectNative(){
 let root=$('.cc-deck');
 if(!root)return;
 $('[data-maximize]',root).onclick=()=>setExpanded(root,!root.classList.contains('cc-max'));
 $$('[data-choose]',root).forEach(b=>b.onclick=()=>{if(b.dataset.choose!==root.dataset.source)setNative(root,b.dataset.choose)});
 setNative(root,root.dataset.source);
}
if(typeof window!=='undefined'){
 window.addEventListener('message',e=>{
   const f=$('.cc-frame');if(!f||e.source!==f.contentWindow||!e.data||e.data.ccViewer!==true)return;
   const {height,close,path:href}=e.data;
   if(Number.isFinite(height)&&height>=240&&height<32000)f.style.height=height+'px';
   if(close)setExpanded(f.closest('.cc-deck'),false);
   if(typeof href==='string'&&/^#\/[a-z0-9\/-]*$/.test(href)&&!href.includes('..')){
     if(currentMode())location.href=(document.body.dataset.prefix||'')+asFile(href);
     else location.hash=href
   }
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const r=$('.cc-max');if(r)setExpanded(r,false)}});
}


const labelField=(id,title,v,low=-100,hi=10000,step='any')=>`<label class="input">${title}<input type="number" name="${id}" value="${v}" min="${low}" max="${hi}" step="${step}" required></label>`;
const choice=(id,title,opts)=>`<label class="input">${title}<select name="${id}">${join(opts,(t,i)=>`<option value="${i}">${t}</option>`)}</select></label>`;
const pickerTitles=['Условия площадки','Охлаждаемая среда','Ресурсы и ограничения','Предварительный выбор'];
function wizard(){
 const steps=[
  labelField('out','На выходе, °C',27,-45,180)+labelField('air','Наружный воздух, °C',30,-45,55)+labelField('rh','Влажность, %',50,1,100)+labelField('patm','Давление воздуха, кПа',101.325,60,112)+`<div class="span result" id="wetValue"></div>`,
  choice('fluid','Среда',['Вода','Раствор этиленгликоля','Раствор пропиленгликоля','Масло','Другая среда'])+labelField('rate','Расход, м³/ч',120,.01,1000000)+labelField('inlet','На входе, °C',35,-40,400)+labelField('pressure','Рабочее давление, атм',6,.01,500)+choice('open','Контакт с воздухом',['Допустим','Нужен закрытый контур'])+choice('force','Холодильная машина',['Рассмотреть все варианты','Уже нужна холодильная машина']),
  choice('supply','Вода на подпитку',['Доступна','Ограничена','Недоступна'])+choice('power','Электрическая мощность',['Достаточно','Дефицит'])+choice('heat','Источник тепла для АБХМ',['Нет','Есть пар или горячая вода'])+choice('winter','Работа в холодный сезон',['Круглый год','Только летом'])+labelField('dry','Подход сухого охладителя, °C',7,1,30)+labelField('wet','Подход испарительного, °C',3,1,30),
  '<div id="picked" class="span"></div>'
 ];
 return mainhtml(pagetop('Выбор способа охлаждения','Задайте режим на площадке и параметры процесса. Можно вернуться к любому заполненному шагу и изменить данные.',[34,16])+`<div class="chooseLayout"><aside>${imgs('project0','Градирня и чиллер','picker-photo')}<ol class="steps">${join(pickerTitles,(t,n)=>`<li><button type="button" class="step" data-step="${n}" ${n?'disabled':''}>${t}</button></li>`)}</ol></aside><form class="formwrap" id="pickForm" novalidate>${join(steps,(s,n)=>`<section class="pane" ${n?'hidden':''}><h3>${pickerTitles[n]}</h3><div class="formcols">${s}</div></section>`)}<p class="msg" role="status"></p><div class="ctas"><button type="button" class="ghost" id="prior" hidden>Назад</button><button class="btn" id="advance">Продолжить</button></div></form></div><div class="related">${head('Сравнить оборудование')}${linkList([48,63,10])}</div>`)
}
function decide(p){
 const tw=psych(p.air,p.rh,p.patm).wet,ad=p.air+p.dry,aw=tw+p.wet,open=p.fluid===0&&!p.open,canWet=p.supply!==2&&p.out>=aw&&p.out>=3&&p.inlet<=95&&p.fluid<=2,canDry=p.out>=ad,high=p.pressure>10||p.inlet>95||p.out>95;
 let title='',note='',pic='',href='',label='Изучить конструкцию';
 if(!p.force&&canDry){
  let j=high?8:9;title=high?'Аппарат воздушного охлаждения (АВО)':'Драйкулер';pic='original'+j;href=tURL(j);
  note='Для заданного температурного напора можно отвести тепло в наружный воздух без испарительной подпитки. '+(high?'Давление выше 10 атм или температура выше 95 °C. По критериям подбора выбираем АВО.':'Проверьте площадь теплообмена, шум и защиту от замерзания.')
 }else if(!p.force&&canWet){
  let n=p.supply===1?7:!open?6:p.rate>3000?2:3;
  title=({7:'Гибридная градирня',6:'Закрытая градирня',2:'Строительная градирня',3:p.rate<=150?'Компактная модульная градирня':'Блок модульных градирен'})[n];
  note=({7:'В жаркую погоду понадобится орошение. Рассчитайте длительность работы с водой и доступную подпитку.',6:'Среда остаётся в замкнутом змеевике. Для змеевика проверьте фактический подход, материал и давление.',2:'Для большого расхода сравните количество секций, резерв и общий водосборный бассейн.',3:'Для открытого водяного контура проверьте качество подпитки и водный баланс.'})[n];
  if(open&&n===3&&(p.rate>2500||p.rate>150&&p.rate<200))note+=' Расход в переходном диапазоне. Сравните соседние типоразмеры и секционную компоновку.';
  if(high)note+=' Проверьте разделение контуров через теплообменник.';
  pic='original'+n;href=tURL(n)
 }else if(p.power&&p.heat&&p.supply!==2&&p.out>=5){
  title='Абсорбционная холодильная машина';note='При дефиците электричества проверьте доступную тепловую мощность источника и возможность охлаждения абсорбера и конденсатора. Уточните требования к воде.';pic='cover7';href=path(21);label='Сравнение вариантов'
 }else{
  title=p.winter===0&&p.out>=5?'Чиллер с фрикулингом':p.supply===0&&p.rate>400?'Чиллер с водяным конденсатором':'Чиллер с воздушным конденсатором';
  note=p.force?'Вы указали обязательное применение холодильной машины. ':'Для заданной температуры в летнем режиме потребуется более глубокое охлаждение. ';
  note+=p.winter===0&&p.out>=5?'Проверьте число часов, когда можно отключать компрессоры.':'Сравните мощность и потребление электроэнергии в расчётной точке.';
  if(p.power)note+=' Электрическая мощность ограничена. До выбора проверьте доступный лимит и дополнительные источники энергии.';
  if(p.fluid>=3||p.out<0||p.inlet>95)note+=' Нужен отдельный подбор промежуточного контура и рабочей жидкости по температуре и свойствам среды.';
  pic='chiller';href=path(10);label='Как подобрать чиллер'
 }
 return {title,note,pic,href,label,tw,ad,aw}
}
function connectPick(){
 let f=$('#pickForm');if(!f)return;
 let step=0;
 const read=()=>Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,+v]));
 const show=(n)=>{
 step=n;$$('.pane',f).forEach((el,j)=>{el.hidden=j!==n});$$('.step').forEach((el,j)=>{el.classList.toggle('on',j===n);el.disabled=j>n;el.onclick=()=>show(j)});
 $('#prior').hidden=n===0;$('#advance').textContent=n===3?'Начать заново':n===2?'Подобрать':'Продолжить';$('.msg',f).textContent='';
 if(n===3){let p=read(),r=decide(p);$('#picked').innerHTML=`<div class="picked">${imgs(r.pic,r.title)}<h2>${r.title}</h2><p>${r.note}</p></div>`+sideFacts([['Наружный воздух',num(p.air)+' °C'],['Мокрый термометр',num(r.tw)+' °C'],['Ориентир для сухого охладителя',num(r.ad)+' °C'],['Ориентир для испарительного',num(r.aw)+' °C'],['Требуется на выходе',num(p.out)+' °C'],['Расход',num(p.rate)+' м³/ч'],...(p.fluid===0?[['Оценка нагрузки для воды',num(1.163*p.rate*(p.inlet-p.out))+' кВт']]:[])])+`<p class="hint">Это предварительная оценка по введённым подходам. Подтвердите режим по расчётному листу изготовителя.</p><div class="ctas">${btn(r.href,r.label,'ghost')}${btn(cURL(0),'Тепловой расчёт','small-link')}</div>`;paint($('#picked'))}
 if(f.getBoundingClientRect().top<40)f.scrollIntoView({block:'start'})
 };
 f.oninput=()=>{let p=read(),o=psych(p.air,p.rh,p.patm);$('#wetValue').innerHTML='Мокрый термометр <strong>'+(Number.isFinite(o.wet)?num(o.wet)+' °C':'Проверьте данные')+'</strong>';$('.msg',f).textContent=''};
 f.onsubmit=e=>{e.preventDefault();if(step===3){f.reset();show(0);f.oninput();return}
 let nodes=$$('.pane:not([hidden]) input',f);for(let z of nodes)if(!z.reportValidity())return;
 let p=read();if(step===1&&p.inlet<=p.out){$('.msg',f).textContent='Температура на входе должна быть выше температуры на выходе.';return}show(step+1)};
 $('#prior').onclick=()=>show(Math.max(0,step-1));show(0);f.oninput()
}


function toolPage(i){return i===72?layoutView():wizard()}
const email='info@cooling-consalt.ru';
function contacts(){
 return mainhtml(pagetop('Контакты',''+P[20].lead61+'')+`<div class="grid two contacts"><div class="sheet soft"><h3>Связаться с инженером</h3><div><p class="meta">Телефон</p><a href="tel:+78126407947">+7 812 640-79-47</a></div><div><p class="meta">Электронная почта</p><a href="mailto:${email}">${email}</a></div><div><p class="meta">Telegram</p><a href="https://t.me/Cooling_C" target="_blank" rel="noopener">@Cooling_C</a></div><button data-request="Задача по охлаждению" class="btn" style="justify-self:start;margin-top:8px">Подготовить обращение</button></div><div class="sheet">${channelLink()}<h3>Канал «ПРОМ Холод»</h3><p class="muted">Кейсы из практики, разборы оборудования и примеры расчётов по промышленному холодоснабжению. О градирнях, чиллерах и насосах простым языком.</p><a style="font-size:1.13rem" href="https://t.me/PROM_Holod" target="_blank" rel="noopener">Читать в Telegram</a></div></div><div class="related"><h2>Реквизиты</h2><p>ИП Лозинский Роман Михайлович<br>ИНН 781103395000 &nbsp;·&nbsp; ОГРНИП 325784700156934<br>Санкт-Петербург, работаем по всей России.</p><div class="ctas">${goLink(36,'Обработка персональных данных','small-link')}</div></div>`)
}
const modal=$('dialog');
function dialog(title,body,wide=false){
 modal.className=wide?'wide':'';
 modal.innerHTML=`<div class="dialog-hd"><h3 id="dialog-title">${safe(title)}</h3>${action('close','Закрыть','close')}</div>${body}`;
 paint(modal);if(!modal.open)modal.showModal()
}
function ask(t){
 dialog('Обращение к инженеру',`<form class="dialog-body" id="requestForm"><label>Тема<input name="subject" required value="${safe(t)}"></label><label style="margin-top:16px">Задача<textarea name="question" placeholder="Например, укажите город, нагрузку, температурный режим и срок."></textarea></label><p class="muted" style="margin-top:18px">Откроется черновик письма на ${email}. Прикрепите файлы и отправьте письмо в почтовой программе.</p><div class="ctas"><button class="btn">Открыть почту</button><button type="button" class="ghost" data-action="saveRequest">Скачать TXT</button></div></form>`);
}
const srcOf=(id)=>id===blogId?blogId:models.includes(id)?34:services.includes(id)?2:art.includes(id)?4:equipment.includes(id)||id>=84&&id<=97||id>=108?5:id>=35&&id<=38?20:tasks.includes(id)||id===48||id>=72&&id<=83||id>=98&&id<=107?34:id;
const idx=P.flatMap((v,i)=>!v||!i?[]:[{t:name(i),c:srcOf(i)===i?'Раздел':name(srcOf(i)),href:path(i),tags:[v.title,v.short,v.intro,v.group,v.search,v.sub,(v.b.find(z=>z[0]==='P')||[])[1],...v.b.filter(b=>b[0]==='H2').map(b=>b[1])].join(' ')}]).concat(cases.map((v,j)=>({t:v.title,c:'Кейс',href:path(3)+'?case='+j,tags:[v.tag,v.intro,...v.detail.flat(2),...v.pics.flat()].join(' ')})),calcs.flatMap(([t],i)=>i===6||i===7?[]:[{t,c:'Расчёт',href:cURL(i),tags:calcGroup(i)}]),towerTypes.map(([t,desc],k)=>({t,c:'Типы градирен',href:tURL(k),tags:desc})));
idx.push(
 {"t":"Всё не как у людей. Или как получить КПД 300%?","c":"Блог ПРОМХОЛОД","href":"#/blog/eer-chillera-450-kvt","tags":"Чиллеры Откуда у чиллера «КПД 300%»? Роман Лозинский сравнивает два чиллера на 450 кВт, их EER и расход электроэнергии при 4 000 часах работы в год. Как рассчитать EER чиллера и сравнить затраты на электроэнергию | ПРОМХОЛОД А что у нас, холодильщиков? Как тогда оценить эффективность чиллера? Давайте сравним 2 чиллера На что я рекомендую обратить внимание? В статье"},
 {"t":"Как самому быстро нарисовать принципиальную схему с помощью ИИ?","c":"Блог ПРОМХОЛОД","href":"#/blog/shema-ohlazhdeniya-ekstrudera-s-ii","tags":"Схемы и ИИ Как восстановить схему по фотографиям и наброску. Три варианта схемы охлаждения экструдера чиллером, промпт и PDF с инструкцией для начинающих. Как нарисовать принципиальную схему в ChatGPT. Пример с экструдером | ПРОМХОЛОД Что показывает принципиальная схема? Как это сделать? Кому ещё это может быть полезно? В каком виде можно получить схему? Промпт и инструкция В статье"},
 {"t":"Как с помощью горячей воды +90 °C получить холодную воду +5 °C?","c":"Блог ПРОМХОЛОД","href":"#/blog/abhm-teplo-gpu-gradirnya","tags":"АБХМ Как с помощью горячей воды +90 °C получить воду +5 °C. Принцип работы абсорбционной бромистолитиевой холодильной машины, схема с ГПУ и видео. Как работает АБХМ на горячей воде от газопоршневой установки | ПРОМХОЛОД Первые абсорбционные машины Что представляют собой современные АБХМ? Три контура на схеме Почему вода кипит при +3 °C? В статье"}
);
function searchResults(q){
 let val=norm(q),words=val.split(' ').filter(Boolean);
 let res=val?idx.map(a=>{let ts=norm(a.t),ks=norm(a.c+' '+a.tags);return {...a,score:words.every(w=>ts.includes(w)||ks.includes(w))?1+words.filter(w=>ts.includes(w)).length*5+(ts.startsWith(val)?4:0):0}}).filter(a=>a.score).sort((a,b)=>b.score-a.score):[14,17,47,5,21,3,12].map(i=>idx.find(a=>a.href===path(i)));
 $('.results').innerHTML=`<p class="meta" style="margin-bottom:10px">${val?'Найдено материалов — '+res.length:'Быстрые ссылки'}</p>`+join(res,a=>`<a href="${a.href}"><span>${safe(a.c)}</span>${safe(a.t)}</a>`)+(!res.length?'<p>Попробуйте «насос», «градирня» или «ТЭО».</p>':'');relink($('.results'))
}
function search(){
 closeMenus();dialog('Поиск по сайту',`<div class="dialog-body">${findField('Услуги, статьи, оборудование или расчёты','global')}<div class="results" aria-live="polite"></div></div>`);searchResults('');$('[data-input=global]').focus()
}
// Project sheets keep their original asset keys even when slides are inserted.
function caseAsset(j,n){return cases[j].assets?.[n] || 'case'+j+n}
function stepFrame(step){
 const gallery=$('.gallery');
 if(!gallery)return;
 const count=cases[+gallery.dataset.case].pics.length;
 setFrame((+$('.frame.is',gallery).dataset.frame+step+count)%count)
}
let lightInfo;
function light(k,title){
 const j=k.startsWith('case')?+k[4]:-1;
 const n=cases[j]?.pics.findIndex((_,i)=>caseAsset(j,i)===k)??-1;
 const pics=n>=0;
 lightInfo={pics,j,n};
 dialog(title,`<div class="light">${imgs(k,title)}</div><div class="light-footer">${pics?action('backpic','Предыдущее изображение','left'):''}<span>${pics?n+1+' / '+cases[j].pics.length+' &nbsp; · &nbsp; ':''}Нажмите на изображение для изменения масштаба</span>${pics?action('nextpic','Следующее изображение','right'):''}</div>`,true)
}
function turnPic(step){if(!lightInfo?.pics)return;let {j,n}=lightInfo;const len=cases[j].pics.length;n=(n+step+len)%len;light(caseAsset(j,n),cases[j].pics[n][0]);if($('.gallery'))setFrame(n)}
function setFrame(n){
 const g=$('.gallery');$('#active-photo').innerHTML=casePhoto(+g.dataset.case,n);paint($('#active-photo'));$$('.frame',g).forEach((el,k)=>{el.classList.toggle('is',n===k);el.setAttribute('aria-pressed',String(n===k))});
}
function download(t,f){
 const el=document.createElement('a');let url=URL.createObjectURL(new Blob(['\uFEFF',t],{type:'text/plain;charset=utf-8'}));el.href=url;el.download=f+'.txt';document.body.appendChild(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(url),1200)
}
let current,query;
function closeMenus(){
 $('.mobile').hidden=true;$('.mobile-toggle').setAttribute('aria-expanded','false');$('.mobile-toggle').innerHTML=ic('menu');closeDropdowns()
}
function closeDropdowns(){
 $$('.nav .open').forEach(el=>{el.classList.remove('open');$('button',el).setAttribute('aria-expanded','false')})
}
function openDrop(el){closeDropdowns();el.classList.add('open');$('button',el).setAttribute('aria-expanded','true')}
$$('[data-branch]').forEach(el=>{
 el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')openDrop(el)});
 el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')closeDropdowns()});
 el.addEventListener('focusout',e=>{if(!el.contains(e.relatedTarget))closeDropdowns()})
});
const actions={
 search,menu(){let open=!$('.mobile').hidden;closeMenus();if(!open){$('.mobile').hidden=false;$('.mobile-toggle').innerHTML=ic('close');$('.mobile-toggle').setAttribute('aria-expanded','true')}},
 drop(e){const block=e.closest('[data-branch]');if(!block.classList.contains('open'))openDrop(block);else if(!matchMedia('(hover:hover)').matches)closeDropdowns();else $('.drop a',block).focus()},
 close:()=>modal.close(),prev:()=>changeSlide(slide-1),next:()=>changeSlide(slide+1),backpic:()=>turnPic(-1),nextpic:()=>turnPic(1),
 download:()=>download($('#preview').textContent,'Cooling_Consult_TZ'),saveRequest:()=>download($('#requestForm input').value+'\n\n'+$('#requestForm textarea').value,'Cooling_Consult')
};
document.addEventListener('click',e=>{
 const el=e.target.closest('a,button');
 if(e.target.matches('.light img'))e.target.classList.toggle('zoomed');
 if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)modal.close()}
 if(!e.target.closest('[data-branch]'))closeDropdowns();if(!el)return;
 const d=el.dataset;
 if(el.tagName==='A'&&!el.hasAttribute('download')){
  if(modal.open)modal.close();closeMenus();
  if(d.scroll){e.preventDefault();document.getElementById(d.scroll)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return}
  if(el.getAttribute('href')===location.hash){e.preventDefault();route()}
 }
 if(d.action)actions[d.action]?.(el);
 if(d.slide!=null)changeSlide(+d.slide);
 if(d.frame!=null)setFrame(+d.frame);
 if(d.request)ask(d.request);
 if(d.zoom)light(d.zoom,d.desc);
 if(d.pick!=null){$$('[data-pick]').forEach(a=>{a.classList.toggle('chosen',a===el);a.setAttribute('aria-pressed',String(a===el))});doFilter()}


});
document.addEventListener('input',e=>{
 const el=e.target,q=el.value;
 if(el.closest('[data-calc]')){let f=el.closest('form'); if($('[data-fluid]',f)&&Number(el.dataset.param)>=(+f.dataset.calc===0?3:2))$('[data-fluid]',f).value='-1';compute(f)}
 if(el.closest('#spec'))specUpdate();
 if(el.dataset.input==='global')searchResults(q);
 if(el.dataset.input==='filter')doFilter();
 if(el.dataset.input==='csearch'){
  $$('[data-cchoose]').forEach(b=>b.hidden=!norm(b.textContent).includes(norm(q)));
  const list=el.closest('.side');list.scrollTop=0;$('.empty-calc',list).hidden=!!$('[data-cchoose]:not([hidden])',list);
  $$('.sidebreak').forEach(b=>b.hidden=!!q)
 }
 if(el.dataset.input==='pipe')$$('.prose tr').forEach(r=>{r.hidden=r.rowIndex!==0&&![...r.cells].some(c=>c.textContent.toLowerCase().includes(q.trim().toLowerCase()))})
});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='requestForm')location.href=`mailto:${email}?subject=`+encodeURIComponent($('#requestForm input').value)+'&body='+encodeURIComponent($('#requestForm textarea').value)});
document.addEventListener('change',e=>{if(e.target.closest('#drawing'))changePlan(e.target.name==='source')});
document.addEventListener('keydown',e=>{
 let t=e.target;if(e.key==='Escape')closeMenus();
 if(modal.open){if(modal.classList.contains('wide')&&['ArrowLeft','ArrowRight'].includes(e.key))turnPic(e.key==='ArrowLeft'?-1:1);
 if(e.key==='Enter'&&t.matches('[data-input=global]'))$('.results a')?.click();return}
 if(t.matches('input,textarea,select'))return;
 if((e.key==='/'&&!e.metaKey&&!e.ctrlKey)||(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey))){e.preventDefault();search();return}
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||$('.cc-full-film[open]'))return;
 let n=e.key==='ArrowLeft'?-1:1;
 if($('.hero')&&$('.hero').getBoundingClientRect().bottom>200)changeSlide(slide+n);
 if($('.gallery'))stepFrame(n)
});
let sx,sy;
document.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{if(!e.target.closest('.hero,.gallery')||$('.cc-full-film[open]'))return;let dx=sx-e.changedTouches[0].clientX,dy=sy-e.changedTouches[0].clientY;if(Math.abs(dx)>50&&Math.abs(dy)<Math.abs(dx)*.65){let n=dx>0?1:-1;if($('.hero'))changeSlide(slide+n);else stepFrame(n)}},{passive:true});

const serviceImages61={obsledovanie:'team',teo:'cover0','soprovozhdenie-proekta':'case50','ekspertnoe-zaklyuchenie':'cover-a1',kontseptsiya:'hero','proverka-rd':'cover6',tz:'gauge','ekspertiza-tkp':'draft','tendery-otbor':'cover-c1',pretenzii:'cover-b3',modernizatsiya:'case40',priemka:'plant',otr:'case20','razdel-hs':'case02',gidravlika:'gauge',balans:'cover-a4',skhemy:'case42',podbor:'cover-a2','oprosnye-listy':'cover-c2',komponovka:'case60',avtomatizatsiya:'case64','smezhnye-razdely':'case80',analogi:'cover-a3','nestandartnye-resheniya':'case70','inzhenernaya-podderzhka':'team','programmy-podbora':'cover-c4','uchastie-v-torgah':'cover-c5',tkp:'draft','3d':'case30',katalogi:'case51',tehdok:'case81','razreshitelnaya-dokumentatsiya':'cover-c0',sertifikatsiya:'cover-b5',tendery:'cover-c3',obuchenie:'model-abhm','tipovye-resheniya':'case52','konkurentnyy-analiz':'cover-b1'};
function timings61(){
 return `<div class="wrap performance61">${join(P[0].stats,([num,desc,more])=>`<div><strong>${safe(num)}</strong><span>${safe(desc)}</span><small>${safe(more.replace(':',''))}</small></div>`)}</div>`;
}
const serviceCovers61={
  predpriyatiyam:imgs('cover-a2','Инженер проверяет параметры насосной станции на предприятии','svc-photo'),
  proektirovshchikam:imgs('cover6','Проектировщик проверяет чертёж системы охлаждения с чиллерами','svc-photo'),
  proizvoditelyam:imgs('cover-a3','Воздушный чиллер на платформе грузовика перед отправкой заказчику','svc-photo')
};
function serviceList(){
 return mainhtml(pagetop(name(2),'В каждой карточке указано, что входит в работу и какие документы вы получите.',[],'Услуги')+findField('Поиск по услугам')+filters('Все услуги',ccGroups.map(g=>g[0]))+
 `<div class="svc61">${join(ccGroups,([cat,_,desc,list,slug])=>`<section class="split svc-line" id="${slug}"><div><h2>${safe(cat)}</h2><p class="sub">${safe(desc)}</p>${serviceCovers61[slug]||''}</div><div class="lines">${join(list,i=>`<a class="rowlink" ${filterAttr(cat,[name(i),P[i].short,P[i].intro,...P[i].tasks.flat(2)].join(' '))} href="${path(i)}"><strong>${safe(P[i].short)}</strong>${ic('right')}</a>`)}</div></section>`)}</div>`+none)
}
function servicePage61(i){
 let x=P[i],g=ccGroups.find(v=>v[3].includes(i)),img=serviceImages61[path(i).slice(9)]||'draft';
 const item=([h,v])=>`<div><h3>${safe(h)}</h3><p>${safe(v)}</p></div>`;
 return mainhtml(crumb(x.short,[2])+`<div class="leadpair s61-lead"><div>${eyebrow(x.group)}<h1>${safe(x.title)}</h1><p class="sub">${safe(x.intro)}</p>${call(20,'Обсудить задачу')}</div>${leadart(img,x.short)}</div><section class="s61-facts a6-facts">${join(x.facts,item)}</section>
 <div class="s61-body">${join(x.tasks,([head,rows],k)=>`<section><h2>${safe(head)}</h2><ol>${join(rows,(s,n)=>`<li><span>0${n+1}</span><div>${safe(s)}</div></li>`)}</ol></section>`)}</div>
 ${reference61(i)}<section class="s61-example" id="primer-vypolneniya">${ic('file')}<h3>Пример выполнения услуги</h3><div class="cc-example__files" data-service="${path(i).slice(9)}"></div></section>
 <section class="related"><div class="section-head"><h2>Другие услуги</h2>${btn(path(2)+'?group='+g[4],'Все услуги группы','small-link')}</div>${linkList(x.related)}</section>`)
}
function articleCard(i){
 let x=P[i],pic=articleImg(i),flat=['parts','train9','pump'].includes(pic);
 return `<a class="article-card ${flat?'model':''}" ${filterAttr(x.group,[name(i),x.group,x.short,x.sub,x.search,x.intro].join(' '))} href="${path(i)}">${thumb(pic,coverDescs[i]||x.short)}<span class="meta">${safe(x.group)}${x.copy61.includes('data-math=')?' · Расчёт':''}</span><h3>${safe(x.short)}</h3>${x.sub?`<p>${safe(x.sub)}</p>`:''}</a>`
}
function articles(){
 const ids=art.slice(0,125).flatMap((a,n)=>n<25?[a,art[25+n],art[50+n],art[75+n],art[100+n],art[125+n]]:[]).concat(art.slice(150));
 const groups=[...new Set(art.map(i=>P[i].group))];
 return mainhtml(pagetop('Новости и статьи','Инженерные статьи о промышленном охлаждении. Разбираем на примерах, как выбрать оборудование, проверить проект и оценить расходы.',[],'Статьи')+
 findField('Найти статью по теме или оборудованию')+filters('Все статьи',groups)+`<div class="art61-info"><span data-hits aria-live="polite">Показано 157 из 157</span>${btn(path(48),'Типы градирен и 3D-модели '+ic('right'),'small-link')}</div><div class="grid library-grid art61">${join(ids,i=>articleCard(i))}</div>`+none)
}
function read61(i){
 const p=P[i],isArticle=art.includes(i),pic=isArticle?articleImg(i):'',jump=isArticle&&p.copy61.includes('data-math=');
 let h=isArticle?crumb(p.group,[4])+`<div class="leadpair a61-lead"><div>${eyebrow(safe(p.group))}<h1>${safe(p.title)}</h1><p class="sub">${safe(p.intro)}</p>${jump?'<a class="small-link jump61" data-scroll="example61" href="#example61">К расчёту '+ic('down')+'</a>':p.byline?'<span class="meta by61">'+safe(p.byline)+'</span>':''}</div>${leadart(pic,p.short,['parts','train9','pump'].includes(pic))}</div>`:pagetop(p.title,p.intro);
 let menu=p.toc.map(([id,txt])=>`<a href="#${id}" data-scroll="${id}">${safe(txt)}</a>`).join('');
 h+=`<div class="reading read61"><nav class="side pin" aria-label="Содержание"><h3>На странице</h3>${menu}${isArticle?btn(path(4)+'?group='+p.groupid,safe(p.group)+' '+ic('right'),'cat61'):''}</nav><div class="prose tower-copy">${p.copy61.replace('<div class="calc"', '<div id="example61" class="calc"')}</div></div>`;
 if(isArticle&&p.related61?.length)h+=`<section class="related">${head('Читайте также',4,'Все статьи')}${linkList(p.related61.map(ref=>art.find(id=>path(id)===ref)).filter(Boolean))}</section>`;
 return mainhtml(h)
}
function caseCard(j){
 const c=cases[j];
 return `<a class="case-card" ${filterAttr(c.meta[0],[c.tag,c.title,c.intro,...c.detail.flat(2),...c.pics.flat()].join(' '))} href="${path(3)}?case=${j}">${thumb(caseAsset(j,0),c.title)}<span class="meta">${safe(c.meta.slice(1).join(' · '))}</span><h3>${safe(c.title)}</h3><p>${safe(c.intro)}</p></a>`
}
function portfolio(){
 return mainhtml(pagetop('Кейсы',P[3].lead61)+findField('Поиск по городу, услуге или оборудованию')+`<div class="grid two library-grid cases61">${join([4,5,6,7,8,9,0,1,2,3],caseCard)}</div>`+none+`<section>${head('Применение теплообменников',90,'Все примеры')}${linkList([108,111,112,113])}</section>`)
}
function casePhoto(j,n){
 const [a,b,val,lbl]=cases[j].pics[n];
 return photo(caseAsset(j,n),a)+`<div class="photo-words desc61"><div><h3>${safe(a)}</h3><p>${safe(b)}</p></div>${val?`<div class="p61-metric"><strong>${safe(val)}</strong><p>${safe(lbl)}</p></div>`:''}</div>`
}
function project(j){
 const c=cases[j];
 return mainhtml(crumb(c.meta[1],[3])+`<div class="pagelead">${eyebrow(safe(c.tag))}<h1>${safe(c.title)}</h1><p class="sub">${safe(c.intro)}</p></div>
 <div class="gallery" data-case="${j}"><div id="active-photo" aria-live="polite">${casePhoto(j,0)}</div><div class="film">${join(c.pics,([a],n)=>`<button class="frame ${!n?'is':''}" data-frame="${n}" aria-pressed="${n===0}" aria-label="${safe(a)}">${imgs(caseAsset(j,n),a)}</button>`)}</div></div>
 ${c.note?`<p class="note61">${safe(c.note)}</p>`:''}<div class="story prose project61">${join(c.detail,([title,caption,paras])=>`<section>${eyebrow(safe(title))}<h2>${safe(caption)}</h2>${join(paras,t=>`<p>${safe(t)}</p>`)}</section>`)}</div>
 <div class="related">${head('По теме',3,'Все кейсы')}${linkList([c.related])}<div class="grid two">${caseCard(j===3?4:j===9?0:j+1)}${caseCard(j===2?4:j===3?5:j===8?0:j===9?1:j+2)}</div></div>`)
}
function calculator(i){
 let j=i===98?6:i===99?7:query.has('calc')?+query.get('calc'):-1;
 const order=[...range(0,3),29,...range(4,28)];
 if(!calcs[j])return mainhtml(pagetop('Инженерные калькуляторы',P[14].lead61,[34],'Калькуляторы')+findField('Найти расчёт')+filters('Все расчёты',cGroups)+`<div class="lines">${join(order,calcLink)}<a class="rowlink" href="${path(84)}" ${filterAttr('Тепло и вода','теплообменник расчёт тепловой мощности подбор опросный лист')}><span><strong>Расчёт тепловой мощности теплообменника</strong><small>Расчёт по параметрам рабочей среды и опросный лист.</small></span>${plus}</a></div>`+none);
 const others=order.filter(n=>n!==j&&calcGroup(n)===calcGroup(j)).slice(0,3);
 const [title,desc,copy]=P[14].parts[j];
 const more=`<div class="related">${head('Другие расчёты',14,'Все калькуляторы')}${join(others,calcLink)}</div>`;
 if(j===29)return `<div class="bp v61tools"><div class="wrap bp-top61">${crumb('Тепло и вода',[34,14])}</div>${copy}</div>`+mainhtml(more);
 return mainhtml(pagetop(cTitle[j],desc,[34,14],calcGroup(j))+`<div class="tc-app v61tools"><div class="tc-workspace">${copy}</div></div>`+more)
}

const formats61=typeof ccForms61==='undefined'?{}:ccForms61;
function download61(type,label){
 const file='Cooling-Consult.'+type;
 const to=currentMode()?(document.body.dataset.prefix||'')+'assets/forms/'+file:formats61[type];
 return `<a class="small-link" download="${file}" href="${to}">${safe(label)}${ic('down')}</a>`
}
function reference61(i){
 let x=P[i],caseBlock='';
 if(x.practice){
  let [title,ps,k]=x.practice;
  caseBlock=`<div class="p61-example"><div>${eyebrow('Пример из практики')}<h3>${safe(title)}</h3>${k?btn(k,'Разбор кейса '+ic('right'),'small-link'):''}</div><div>${join(ps,(p,n)=>n<2?`<p>${safe(p)}</p>`:`<div class="p61-mark">${safe(p)}</div>`)}</div></div>`
 }
 return join(x.conditions||[],t=>`<div class="note61">${safe(t)}</div>`)+caseBlock
}
function process61(i){
 let [title,p,items,notes]=P[i].steps;
 return `<section class="related split step61"><div><h2>${safe(title)}</h2><p class="sub">${safe(p)}</p></div><div>${join(items,(s,j)=>`<div class="rowlink"><span>0${j+1}</span> ${safe(s)}</div>`)}<p>${safe(notes)}</p></div></section>`
}
function spares(){
 return mainhtml(pagetop(name(8),P[8].explainer[0]+' '+P[8].aside61,[5])+`<div class="grid two library-grid">${join([94,95,96,97],i=>`<a class="model" href="${path(i)}">${thumb('zpic'+i+'_0',name(i))}<h3>${name(i)}</h3><p>${safe(P[i].card61)}</p><dl class="zfact61">${join(P[i].spec61||[],([a,b])=>`<div><dt>${safe(a)}</dt><dd>${safe(b)}</dd></div>`)}</dl></a>`)}</div>`+process61(8)+`<div class="related">${head('О подборе запчастей',4,'Все статьи')}${linkList(range(67,71))}</div>`)
}
function spare61(i){
 const p=P[i];
 const hero=crumb(name(i),[5,8])+`<div class="leadpair"><div>${eyebrow('Запасные части')}<h1>${safe(p.spareName)}</h1><p class="sub">${safe(p.spareLead)}</p><div class="ctas"><a class="btn" href="#zayavka" data-scroll="zayavka">Запросить подбор</a></div></div>${leadart('zpic'+i+'_0',name(i))}</div>`;
 return `<div class="wrap flow z61-top">${hero}</div><div class="zip61">${p.spareBody}</div>`+mainhtml(head('Другие запчасти',8,'Все запчасти')+linkList([94,95,96,97].filter(n=>n!==i)))
}
function selection(){
 const x=P[84];
 const ways=join(x.ways,([title,p],i)=>`<section class="sheet"><h3>${safe(title)}</h3><p>${safe(p)}</p><div class="a61-doc">${i===0?goLink(20,'Контакты','small-link'):i===1?download61('docx','Скачать Word')+download61('pdf','PDF'):'<a href="#calc" data-scroll="calc" class="small-link">Открыть калькулятор</a>'}</div></section>`);
 return mainhtml(pagetop('Подбор теплообменника',x.intro,[5,6])+`<div class="grid s61-choices">${ways}</div><section id="calc" class="x61">${x.select61.replace(/<a [^>]*data-word="docx"[^>]*>[^<]+<\/a>/,download61('docx','опросный лист'))}</section>`)
}
function wizard61(){
 const x=P[73];
 return mainhtml(crumb('Выбор способа охлаждения',[34,16])+`<div class="leadpair"><div>${eyebrow('Проектирование')}<h1>${safe(x.title)}</h1><p class="sub">${safe(x.intro)}</p><div class="ctas"><a href="#opros" data-scroll="opros" class="btn">Перейти к вопросам</a></div></div>${leadart('plant','Оборудование хладоцентра')}</div><div class="sel61">${x.quiz61}</div>`)
}
function towerFacts61(k){
 const x=P[48].all61[k];
 return `<section class="tf61"><div class="split"><div><h2>Как работает</h2><p class="sub">${safe(x.desc)}</p></div><dl>${join(x.facts,([label,desc])=>`<div><dt>${safe(label)}</dt><dd>${safe(desc)}</dd></div>`)}</dl></div><h2>Примеры применения</h2><div class="grid two">${join(x.examples,([ey,title,desc,cite,url])=>`<article class="sheet">${eyebrow(ey)}<h3>${safe(title)}</h3><p>${safe(desc)}</p>${cite?(url&&url.startsWith('https://')?full(url,safe(cite),'small-link'):'<small>'+safe(cite)+'</small>'):''}</article>`)}</div>
 <div class="related">${head('Сравнить с другими типами',48,'Все типы')}<div class="lines">${join(x.links,([ref,label])=>btn(tURL(P[48].all61.findIndex(y=>y.short===ref)),safe(label)+ic('right'),'rowlink'))}</div></div></section>`;
}
function towerExtra61(k){
 const x=P[48].all61[k],cover=['original0cut','train1','cover4','original2','concrete','original3cut','train6'][k-10];
 return mainhtml(crumb(x.title,[34,16,48])+`<div class="leadpair"><div>${eyebrow('Типы градирен')}<h1>${safe(x.title)}</h1><p class="sub">${safe(x.lead)}</p>${call(48,'Все типы градирен',goLink(72,'Симулятор размещения','ghost'))}</div>${leadart(cover,x.title,true)}</div>`+towerFacts61(k))
}
function families61(){
 return `<div class="related"><h2>Классификация градирен</h2><div class="lines">${join(P[48].all61.slice(10),(x,i)=>`<a class="rowlink" href="${tURL(i+10)}"><span><strong>${safe(x.title)}</strong><small>${safe(x.lead)}</small></span>${plus}</a>`)}</div></div>`
}


function quiz61(){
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
      const u='#'+path.replace(/\.html$/,'');link.href=currentMode()?(document.body.dataset.prefix||'')+asFile(u):u;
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

}
function zip61(){
(() => {
  'use strict';

  const form = document.getElementById('zip-request');
  if (!form) return;

  const { part, model, quantity, details, reply } = form.elements;
  const draft = document.getElementById('zip-draft');
  const draftText = document.getElementById('draft-text');
  const telegram = document.getElementById('draft-telegram');
  const email = document.getElementById('draft-email');
  const copy = document.getElementById('draft-copy');
  const status = document.getElementById('draft-status');
  const help = document.getElementById('draft-help');
  const defaultHelp = help.textContent;
  const mailAddress = email.getAttribute('href');
  const telegramChat = telegram.getAttribute('href');

  function updateFields() {
    details.required = part.value === 'other';
    document.getElementById('details-required').hidden = !details.required;
    details.setCustomValidity(details.required && !details.value.trim() ? 'Опишите нужные детали.' : '');
    draft.hidden = true;
    status.textContent = '';
  }

  form.addEventListener('input', updateFields);
  form.addEventListener('change', updateFields);
  for (const link of document.querySelectorAll('[data-part]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      part.value = link.dataset.part;
      updateFields();
      part.focus({ preventScroll: true });
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const category = form.dataset.category;
    const selectedPart = part.selectedOptions[0].textContent;
    const subject = 'Заявка на ЗИП — ' + category;
    const lines = [
      'Прошу подобрать запчасти.',
      '',
      'Оборудование: ' + category,
      'Деталь: ' + selectedPart,
    ];
    for (const [label, field] of [
      ['Модель', model], ['Количество', quantity], ['Описание', details], ['Контакт для ответа', reply],
    ]) {
      const value = field.value.trim();
      if (value) lines.push(label + ': ' + value);
    }

    draftText.value = lines.join('\n');

    // Keep longer requests intact for copying if they exceed a practical link length.
    const telegramDraft = telegramChat + '?text=' + encodeURIComponent(draftText.value);
    const fitsTelegram = telegramDraft.length <= 4000;
    telegram.href = fitsTelegram ? telegramDraft : telegramChat;
    telegram.textContent = fitsTelegram ? 'Открыть Telegram с заявкой' : 'Открыть чат в Telegram';
    help.textContent = fitsTelegram ? defaultHelp : 'Скопируйте заявку и вставьте её в чат. Фото или чертёж можно приложить перед отправкой.';

    const addressWithSubject = mailAddress + '?subject=' + encodeURIComponent(subject);
    const mailto = addressWithSubject + '&body=' + encodeURIComponent(draftText.value.replace(/\r?\n/g, '\r\n'));
    // Long mailto URLs are truncated by some email applications.
    const fitsEmail = mailto.length <= 2000;
    email.href = fitsEmail ? mailto : addressWithSubject;
    email.textContent = fitsEmail ? 'Открыть письмо' : 'Открыть почту';
    document.getElementById('draft-email-help').hidden = fitsEmail;
    status.textContent = '';
    draft.hidden = false;
    document.getElementById('draft-title').focus();
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draftText.value);
      status.textContent = 'Заявка скопирована. Вставьте её в письмо или чат.';
    } catch {
      draftText.focus();
      draftText.select();
      status.textContent = 'Текст выделен. Выберите «Копировать» и вставьте заявку в письмо или Telegram.';
    }
  });

  updateFields();
  form.hidden = false;
})();

}
function power61(){
var FLUIDS = {
  water:      {name:'Вода',                 rho:997,  cp:4.18},
  glycol30:   {name:'Этиленгликоль 30%',    rho:1040, cp:3.65},
  glycol40:   {name:'Этиленгликоль 40%',    rho:1058, cp:3.45},
  pglycol30:  {name:'Пропиленгликоль 30%',  rho:1025, cp:3.85},
  oil:        {name:'Масло минеральное',    rho:875,  cp:1.90},
  milk:       {name:'Молоко',               rho:1030, cp:3.93},
  brine:      {name:'Рассол NaCl 20%',      rho:1150, cp:3.30}
};
function recalcQ(){
  var f = document.getElementById('hotFluid');
  var flowEl = document.getElementById('flow');
  var t1El = document.getElementById('tHotIn'), t2El = document.getElementById('tHotOut');
  var out = document.getElementById('qValue');
  var outdt = document.getElementById('dtValue');
  if(!out || !t1El || !t2El) return;
  var t1 = parseFloat(t1El.value), t2 = parseFloat(t2El.value);
  var flow = parseFloat(flowEl ? flowEl.value : '');
  var fluid = FLUIDS[f && f.value ? f.value : 'water'] || FLUIDS.water;
  if(isFinite(flow) && isFinite(t1) && isFinite(t2)){
    var dt = Math.abs(t1 - t2);
    var m = flow * fluid.rho / 3600;        // кг/с
    var Q = m * fluid.cp * dt;              // кВт
    out.textContent = Q.toFixed(1).replace('.', ',');
    if(outdt) outdt.textContent = dt.toFixed(1).replace('.', ',');
    var hidden = document.getElementById('calcQ'); if(hidden) hidden.value = Q.toFixed(1)+' кВт';
  } else {
    out.textContent = '—';
    if(outdt) outdt.textContent = '—';
  }
}

$('#selectForm').addEventListener('input',recalcQ);recalcQ();
}

function mount61(){
 if($(".sel61"))quiz61();
 if($("#zip-request"))zip61();
 if($("#selectForm"))power61();
 let custom=query.get('group');
 if(custom&&(current===2||current===4)){
   const cat=current===2?ccGroups.find(g=>g[4]===custom)?.[0]:P[art.find(i=>P[i].groupid===custom)]?.group;
   if(cat)$$('[data-pick]').find(e=>e.dataset.pick===cat)?.click();
 }
 if($('.read61 .calc'))activate61();
 if($('.tc-app'))live61();
 if($('.bp'))bypass61();
}


let clean61=[];
function listen61(host,type,fn){host.addEventListener(type,fn);clean61.push(()=>host.removeEventListener(type,fn))}
function live61(){const lib61={};
lib61["thermal-fluids"]=(()=>{
// Liquid properties. Temperature in °C, density in kg/m³, and heat capacity in kJ/(kg·K).
// Water: values sampled from IAPWS SR6-08(2011) at 0.1 MPa.
const water = [
  [0, 999.842, 4.21932],
  [4, 999.974, 4.20737],
  [5, 999.966, 4.20492],
  [10, 999.702, 4.19514],
  [15, 999.102, 4.18855],
  [20, 998.207, 4.18419],
  [25, 997.047, 4.18145],
  [30, 995.649, 4.1799],
  [35, 994.033, 4.17927],
  [40, 992.216, 4.17936],
  [45, 990.212, 4.18004],
  [50, 988.035, 4.18123],
  [55, 985.693, 4.18286],
  [60, 983.195, 4.1849],
  [65, 980.55, 4.18732],
  [70, 977.764, 4.19012],
  [75, 974.842, 4.1933],
  [80, 971.79, 4.19686],
  [85, 968.611, 4.20083],
  [90, 965.309, 4.20523],
  [95, 961.887, 4.21012],
  [100, 958.348, 4.21557]
];

// Eastman Therminol 66 technical bulletin, liquid properties. Bulk temperature limit: 345 °C.
const therminol66 = [
  [-3, 1023, 1.49],
  [0, 1021, 1.49],
  [10, 1015, 1.53],
  [20, 1008, 1.56],
  [30, 1002, 1.6],
  [40, 995, 1.63],
  [50, 989, 1.66],
  [60, 982, 1.7],
  [80, 969, 1.77],
  [100, 955, 1.84],
  [120, 941, 1.91],
  [140, 928, 1.98],
  [160, 914, 2.05],
  [180, 899, 2.12],
  [200, 885, 2.19],
  [220, 870, 2.27],
  [240, 856, 2.34],
  [260, 840, 2.42],
  [280, 825, 2.49],
  [300, 809, 2.57],
  [320, 792, 2.65],
  [340, 775, 2.73],
  [350, 766, 2.77]
];

// Melinder (IIR, 2010), MEG and MPG coefficient sets published in CoolProp 6.6.0.
// Rows are powers of temperature; columns are powers of glycol mass fraction.
const glycols = {
  eg: {
    baseK: 304.878,
    baseFraction: 0.308462,
    freezing: [257.9, -80.8, -133.4, -72.93, 100.6, 11.4],
    density: [
      [1034, 131.1, 0.749, -106.2, -96.23, 489.1],
      [-0.4781, -0.6876, 0.7855, 1.229, -7.211],
      [-0.002692, 0.004805, -0.003995, -0.01153],
      [0.000004725, 0.00000169, 0.00004982]
    ],
    capacity: [
      [3737, -1799, -993.3, 2610, 1537, -16180],
      [2.93, 10.46, 3.516, -1.189, -42.72],
      [-0.004675, -0.04147, 0.05109, -0.1643],
      [-0.00001389, 0.00001847, -0.0007138]
    ]
  },
  pg: {
    baseK: 305.8583,
    baseFraction: 0.307031,
    freezing: [259.9, -66.31, -109.4, -228.3, -340.9, 146.5],
    density: [
      [1018, 76.04, -24.98, -155, -113.1, 234.2],
      [-0.5406, -0.945, 0.27, 2.829, -2.221],
      [-0.002666, 0.005541, -0.004018, -0.007175],
      [0.00001347, -0.00001343, 0.00003376]
    ],
    capacity: [
      [3882, -1304, -1598, 353.9, 5000, -4959],
      [2.699, 5.07, 0.9534, 31.02, -71.35],
      [-0.001659, -0.004752, 0.1167, -0.295],
      [-0.00001032, 0.0001522, -0.000487]
    ]
  }
};

// Reference density, its measurement temperature and the volume-expansion coefficient (1/K).
// Fuels: Veeder-Root EMR3. Turbine oil: LUKOIL Tp-22S grade 2. Hydraulic oil: Mobil DTE 25 Ultra.
const petroleum = {
  gasoline:   { density: 737,   temperature: 15,   expansion: 0.00126 },
  diesel:     { density: 849,   temperature: 15,   expansion: 0.00081 },
  kerosene:   { density: 820,   temperature: 15,   expansion: 0.00090 },
  turbine:    { density: 870,   temperature: 20,   expansion: 0.00085 },
  hydraulic:  { density: 866.7, temperature: 15.6, expansion: 0.00085 }
};

function polynomial(coefficients, x) {
  return coefficients.reduceRight((total, coefficient) => total * x + coefficient, 0);
}

function interpolate(table, temperature) {
  const upperIndex = table.findIndex(point => point[0] >= temperature);
  const [t2, rho2, cp2] = table[upperIndex];
  if (t2 === temperature) return { density: rho2, cp: cp2 };
  const [t1, rho1, cp1] = table[upperIndex - 1];
  const fraction = (temperature - t1) / (t2 - t1);
  return { density: rho1 + fraction * (rho2 - rho1), cp: cp1 + fraction * (cp2 - cp1) };
}

function petroleumProperties(reference, temperature) {
  // Veeder-Root EMR3, V15/Vt = 1 + alpha * (15 - t). Keep mass constant.
  const density15 = reference.density / (1 + reference.expansion * (15 - reference.temperature));
  const densityAt = t => density15 * (1 + reference.expansion * (15 - t));
  const sixtyFahrenheit = (60 - 32) / 1.8;
  const specificGravity = densityAt(sixtyFahrenheit) / 999.016;
  // Cragoe, NBS MP 97, eq. 5, expressed in kJ/(kg·K).
  const cp = 4.1868 * (0.388 + 0.00045 * (32 + 1.8 * temperature)) / Math.sqrt(specificGravity);
  return { density: densityAt(temperature), cp };
}

function liquidProperties(values, first, second) {
  const { medium = 'custom', density, cp } = values;
  const inlet = values[first];
  const outlet = values[second];
  if (!Number.isFinite(inlet) || !Number.isFinite(outlet)) {
    return { error: { field: Number.isFinite(inlet) ? second : first, message: 'Введите обе рабочие температуры жидкости.' } };
  }
  const temperature = (inlet + outlet) / 2;

  if (medium === 'custom') {
    if (!(Number.isFinite(density) && density > 0)) return { error: { field: 'density', message: 'Введите положительную плотность среды по паспорту.' } };
    if (!(Number.isFinite(cp) && cp > 0)) return { error: { field: 'cp', message: 'Введите положительную удельную теплоёмкость среды по паспорту.' } };
    return { density, cp, temperature };
  }

  const glycol = Object.hasOwn(glycols, medium) ? glycols[medium] : undefined;
  const oil = Object.hasOwn(petroleum, medium) ? petroleum[medium] : undefined;
  const isWater = medium === 'water' || medium === 'distillate';
  if (!isWater && !glycol && !oil && medium !== 'therminol') {
    return { error: { field: 'medium', message: 'Выберите рабочую среду.' } };
  }

  let minimum = 0;
  let maximum = 100;
  let fraction = 0;
  let concentrationOffset = 0;
  if (glycol) {
    const concentration = values.strength === 'other' ? values.concentration : Number(values.strength);
    if (!Number.isFinite(concentration) || concentration < 0 || concentration > 60) {
      return { error: { field: values.strength === 'other' ? 'concentration' : 'strength', message: 'Введите массовую концентрацию гликоля от 0 до 60 %.' } };
    }
    fraction = concentration / 100;
    concentrationOffset = fraction - glycol.baseFraction;
    if (fraction > 0) minimum = Math.min(0, polynomial(glycol.freezing, concentrationOffset) - 273.15);
  } else if (medium === 'therminol') {
    minimum = -3;
    maximum = 345;
  } else if (oil) {
    // The supported interval is common to the heat-capacity and density corrections.
    maximum = 70;
  }

  const lowField = inlet < outlet ? first : second;
  const highField = inlet > outlet ? first : second;
  const degrees = t => t.toLocaleString('ru-RU', { maximumFractionDigits: 1 }) + ' °C';
  if (values[lowField] < minimum) {
    const message = glycol || isWater
      ? 'При заданной температуре среда может кристаллизоваться. Начало кристаллизации — около ' + degrees(minimum) + '.'
      : 'Нижняя граница справочных данных для выбранной среды ' + degrees(minimum) + '. Для другого диапазона введите свойства по паспорту.';
    return { error: { field: lowField, message } };
  }
  if (values[highField] > maximum) {
    return { error: { field: highField, message: 'Верхняя граница справочных данных для выбранной среды ' + degrees(maximum) + '. Для другого диапазона введите свойства по паспорту.' } };
  }

  if (isWater || (glycol && fraction === 0)) {
    return { ...interpolate(water, temperature), temperature, freezing: glycol ? 0 : undefined };
  }
  if (glycol) {
    const offsetK = temperature + 273.15 - glycol.baseK;
    const evaluate = matrix => polynomial(matrix.map(row => polynomial(row, concentrationOffset)), offsetK);
    return { density: evaluate(glycol.density), cp: evaluate(glycol.capacity) / 1000, temperature, freezing: minimum };
  }
  if (oil) return { ...petroleumProperties(oil, temperature), temperature };
  return { ...interpolate(therminol66, temperature), temperature };
}

// Split at table knots. Simpson's rule is exact for each linear or cubic segment used here.
function meanHeatCapacity(start, end, capacityAt, knots = []) {
  if (start === end) return capacityAt(start);
  const low = Math.min(start, end);
  const high = Math.max(start, end);
  let left = low;
  let cpLeft = capacityAt(low);
  let heatPerKg = 0;
  for (const right of [...knots.filter(t => t > low && t < high), high]) {
    const cpRight = capacityAt(right);
    const cpMiddle = capacityAt((left + right) / 2);
    heatPerKg += (right - left) * (cpLeft + 4 * cpMiddle + cpRight) / 6;
    left = right;
    cpLeft = cpRight;
  }
  return heatPerKg / (high - low);
}

function liquidIntervalProperties(values) {
  const range = liquidProperties(values, 'start', 'end');
  if (range.error) return range;
  const { start, end, medium } = values;
  const at = temperature => liquidProperties({ ...values, temperature }, 'temperature', 'temperature');
  const initial = at(start);
  const waterCurve = medium === 'water' || medium === 'distillate' || range.freezing === 0;
  const table = waterCurve ? water : (medium === 'therminol' ? therminol66 : []);
  return {
    density: initial.density,
    cp: meanHeatCapacity(start, end, t => at(t).cp, table.map(row => row[0])),
    freezing: range.freezing
  };
}

return {liquidProperties,meanHeatCapacity,liquidIntervalProperties};
})();
lib61["heating-materials"]=(()=>{
const {liquidIntervalProperties, meanHeatCapacity} = lib61["thermal-fluids"];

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

function heatingMaterialProperties(values) {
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

return {heatingMaterialProperties};
})();
lib61["thermal-models"]=(()=>{
const {liquidProperties} = lib61["thermal-fluids"];
const {heatingMaterialProperties} = lib61["heating-materials"];

// SI units inside formulas: kW, kJ, kg, m and s. The inputs use the units printed in each form.
const waterHeatCapacity = 4.186;
const gravity = 9.80665;
const pressureToKpa = { kpa: 1, bar: 100, mpa: 1000, mwc: gravity };
const evaporationHeat = 2450;
const kWPerGcalHour = 1163;
const kWPerRefrigerationTon = 3.516852842;

function metric(label, value, unit, digits = 2) {
  return { label, value, unit, digits };
}

function invalid(field, message) {
  return { error: { field, message } };
}

function heatLoad(flow, deltaT, density, heatCapacity) {
  return density * heatCapacity * flow * deltaT / 3600;
}

function liquidMetrics(liquid) {
  const temperature = liquid.temperature.toLocaleString('ru-RU', { maximumFractionDigits: 2 }) + ' °C';
  const rows = [
    metric('Плотность при ' + temperature, liquid.density, 'кг/м³', 1),
    metric('Теплоёмкость при ' + temperature, liquid.cp, 'кДж/(кг·К)', 3)
  ];
  if (liquid.freezing !== undefined) rows.push(metric('Начало кристаллизации', liquid.freezing, '°C', 1));
  return rows;
}

function velocity(flow, diameterMm) {
  const area = Math.PI * (diameterMm / 1000) ** 2 / 4;
  return flow / (3600 * area);
}

// ASHRAE Fundamentals, chapter 1. Saturation pressure over ice or liquid, in kPa.
function saturationPressure(temperature) {
  const k = temperature + 273.15;
  const logPa = temperature <= 0.01
    ? -5674.5359 / k + 6.3925247 - 0.009677843 * k + 6.2215701e-7 * k ** 2
      + 2.0747825e-9 * k ** 3 - 9.484024e-13 * k ** 4 + 4.1635019 * Math.log(k)
    : -5800.2206 / k + 1.3914993 - 0.048640239 * k + 4.1764768e-5 * k ** 2
      - 1.4452093e-8 * k ** 3 + 6.5459673 * Math.log(k);
  return Math.exp(logPa) / 1000;
}

function humidityRatio(vapourPressure, airPressure) {
  return 0.621945 * vapourPressure / (airPressure - vapourPressure);
}

const towerApproach = 3;

function airEnthalpy(temperature, humidity) {
  return 1.006 * temperature + (2501 + 1.86 * temperature) * humidity / 1000;
}

function dewPointTemperature(vapour, dry) {
  let lower = -100;
  let upper = dry;
  if (vapour < saturationPressure(lower)) return null;
  for (let iteration = 0; iteration < 26; iteration++) {
    const point = (lower + upper) / 2;
    if (saturationPressure(point) > vapour) upper = point;
    else lower = point;
  }
  return (lower + upper) / 2;
}

function wetBulbTemperature(dry, pressure, targetHumidity) {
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

function frictionFactor(reynolds, relativeRoughness) {
  if (reynolds <= 2300) return 64 / reynolds;

  // Solve Colebrook using 1/sqrt(lambda). Bridge the transition to the turbulent limit at 4000.
  const turbulentRe = Math.max(reynolds, 4000);
  let inverseRoot = 6;
  for (let step = 0; step < 18; step++) {
    inverseRoot = -2 * Math.log10(relativeRoughness / 3.7 + 2.51 * inverseRoot / turbulentRe);
  }
  const turbulent = 1 / inverseRoot ** 2;
  if (reynolds >= 4000) return turbulent;
  const fraction = (reynolds - 2300) / 1700;
  return (1 - fraction) * 64 / 2300 + fraction * turbulent;
}

const powerUnits = {
  kw: { label: 'кВт', factor: 1 },
  mw: { label: 'МВт', factor: 1000 },
  kcal: { label: 'ккал/ч', factor: 0.001163 },
  gcal: { label: 'Гкал/ч', factor: kWPerGcalHour },
  tr: { label: 'TR', factor: kWPerRefrigerationTon }
};

function towerWaterBalance(flow, drop, cycles, driftPercent, latentPercent) {
  const evaporation = flow * waterHeatCapacity * drop * latentPercent / (100 * evaporationHeat);
  const drift = flow * driftPercent / 100;
  const targetLiquidLoss = evaporation / (cycles - 1);
  const blowdown = Math.max(0, targetLiquidLoss - drift);
  return { evaporation, drift, targetLiquidLoss, blowdown, makeup: evaporation + drift + blowdown };
}

const calculators = {
  'teplovaya-moshchnost'(values) {
    const liquid = liquidProperties(values, 'inlet', 'outlet');
    if (liquid.error) return liquid;
    const { flow, inlet, outlet } = values;
    const difference = Math.abs(inlet - outlet);
    const power = heatLoad(flow, difference, liquid.density, liquid.cp);
    return { rows: [
      metric('Тепловая мощность', power, 'кВт', 1),
      metric('Перепад температур', difference, '°C'),
      metric('Мощность в Гкал/ч', power / kWPerGcalHour, 'Гкал/ч', 3),
      metric('Массовый расход', flow * liquid.density / 3600, 'кг/с'),
      ...liquidMetrics(liquid)
    ] };
  },

  'rashod-teplonositelya'(values) {
    const liquid = liquidProperties(values, 'supply', 'returnTemp');
    if (liquid.error) return liquid;
    const { power, supply, returnTemp } = values;
    const difference = Math.abs(supply - returnTemp);
    if (difference === 0) return invalid('returnTemp', 'Для расчёта расхода задайте разные температуры подачи и обратной линии.');
    const flow = power * 3600 / (liquid.density * liquid.cp * difference);
    return { rows: [
      metric('Объёмный расход', flow, 'м³/ч'),
      metric('Расход в литрах в секунду', flow / 3.6, 'л/с'),
      metric('Массовый расход', flow * liquid.density / 3600, 'кг/с'),
      metric('Перепад температур', difference, '°C'),
      ...liquidMetrics(liquid)
    ] };
  },

  'vremya-nagreva'(values) {
    const { basis = 'volume', start, end, power } = values;
    if (basis !== 'mass' && basis !== 'volume') return invalid('basis', 'Выберите массу или объём.');
    if (!(Number.isFinite(values[basis]) && values[basis] > 0)) return invalid(basis, 'Количество вещества должно быть больше нуля.');
    if (!(Number.isFinite(power) && power > 0)) return invalid('power', 'Введите полезную тепловую мощность больше нуля.');
    const material = heatingMaterialProperties(values);
    if (material.error) return material;
    const mass = basis === 'mass' ? values.mass : values.volume * material.density;
    const energy = mass * material.cp * Math.abs(end - start) / 3600;
    const hours = energy / power;
    const label = end === start ? 'Время изменения температуры' : (end < start ? 'Время охлаждения' : 'Время нагрева');
    const rows = [
      metric(label, hours, 'ч'),
      metric('Время в минутах', hours * 60, 'мин', 1),
      metric('Количество теплоты', energy, 'кВт·ч', 2),
      metric('Масса вещества', mass, 'кг'),
      metric('Средняя удельная теплоёмкость', material.cp, 'кДж/(кг·К)', 3)
    ];
    if (basis === 'volume') rows.push(metric('Плотность для пересчёта объёма', material.density, 'кг/м³', 1));
    if (material.freezing !== undefined) rows.push(metric('Начало кристаллизации', material.freezing, '°C', 1));
    return { rows };
  },

  'smeshenie-vody'({ flow1, temp1, flow2, temp2 }) {
    const total = flow1 + flow2;
    if (total === 0) return invalid('flow1', 'Задайте расход хотя бы одного из двух потоков.');
    return { rows: [
      metric('Температура смеси', (flow1 * temp1 + flow2 * temp2) / total, '°C', 1),
      metric('Суммарный расход', total, 'м³/ч'),
      metric('Доля первого потока', flow1 / total * 100, '%', 1)
    ] };
  },

  'mokryy-termometr'({ dry, rh, pressure }) {
    const vapour = saturationPressure(dry) * rh / 100;
    const humidity = humidityRatio(vapour, pressure) * 1000;
    const wet = rh === 100 ? dry : wetBulbTemperature(dry, pressure, humidity / 1000);
    const water = wet + towerApproach;
    const rows = [metric('Температура мокрого термометра', wet, '°C', 1)];
    if (water > 0) rows.push(metric('Вода из градирни при подходе 3 °C', water, '°C', 1));
    rows.push(
      metric('Разность сухого и мокрого термометров', dry - wet, '°C', 1),
      metric('Влагосодержание воздуха', humidity, 'г/кг сух. воздуха', 1)
    );
    return {
      rows,
      notice: wet < 0 ? 'При отрицательной Тмт проверьте зимний режим и защиту градирни от обмерзания.' : undefined,
      air: { dry, rh, pressure, wet, humidity,
        dew: dewPointTemperature(vapour, dry), enthalpy: airEnthalpy(dry, humidity) }
    };
  },

  'podpitka-gradirni'({ flow, hot, cold, cycles, driftPercent, latentPercent }) {
    if (hot < cold) return invalid('cold', 'При охлаждении температура воды на выходе не может быть выше температуры воды на входе.');
    const { evaporation, drift, targetLiquidLoss, blowdown, makeup } = towerWaterBalance(flow, hot - cold, cycles, driftPercent, latentPercent);
    const rows = [
      metric('Расход подпиточной воды', makeup, 'м³/ч', 3),
      metric('Испарение', evaporation, 'м³/ч', 3),
      metric('Продувка', blowdown, 'м³/ч', 3),
      metric('Капельный унос', drift, 'м³/ч', 3),
      metric('Подпитка за 24 часа', makeup * 24, 'м³', 2)
    ];
    const excessiveDrift = drift > targetLiquidLoss + 1e-12;
    if (excessiveDrift) rows.push(metric('Достижимый коэффициент упаривания', 1 + evaporation / drift, '', 2));
    return {
      rows,
      shares: [evaporation, blowdown, drift],
      notice: excessiveDrift ? 'Капельный унос уже выводит больше солей, чем требуется для заданного коэффициента. Расчётная продувка равна нулю.' : ''
    };
  },

  'diametr-truby'({ flow, speed }) {
    const area = flow / (3600 * speed);
    return { rows: [
      metric('Внутренний диаметр', Math.sqrt(4 * area / Math.PI) * 1000, 'мм', 1),
      metric('Площадь проходного сечения', area * 10000, 'см²', 1),
      metric('Расход в литрах в секунду', flow / 3.6, 'л/с')
    ] };
  },

  'skorost-v-trube'({ flow, diameter }) {
    return { rows: [
      metric('Средняя скорость воды', velocity(flow, diameter), 'м/с'),
      metric('Площадь проходного сечения', Math.PI * (diameter / 10) ** 2 / 4, 'см²', 1),
      metric('Расход в литрах в секунду', flow / 3.6, 'л/с')
    ] };
  },

  'poteri-davleniya'({ flow, diameter, length, roughness, zeta, viscosity, density, fittings = [], equipment = [] }) {
    if (roughness / diameter > 0.05) return invalid('roughness', 'Шероховатость должна составлять не более 5 % внутреннего диаметра для выбранной модели.');
    const speed = velocity(flow, diameter);
    const diameterM = diameter / 1000;
    const reynolds = speed * diameterM / (viscosity * 1e-6);
    const factor = reynolds > 0 ? frictionFactor(reynolds, roughness / diameter) : 0;
    const dynamicKpa = density * speed ** 2 / 2000;
    const straight = factor * length / diameterM * dynamicKpa;
    const totalZeta = fittings.reduce((sum, item) => sum + item.quantity * item.value, zeta);
    const local = totalZeta * dynamicKpa;
    const equipmentLoss = flow === 0 ? 0 : equipment.reduce((sum, item) =>
      sum + item.quantity * item.value * pressureToKpa[item.unit], 0);
    const total = straight + local + equipmentLoss;
    return { rows: [
      metric('Потери давления', total, 'кПа'),
      metric('По длине трубы', straight, 'кПа'),
      metric('Местные потери', local, 'кПа'),
      metric('На оборудовании', equipmentLoss, 'кПа'),
      metric('Сумма местных сопротивлений Σζ', totalZeta, '', 3),
      metric('Потеря напора', total * 1000 / (density * gravity), 'м'),
      metric('Число Рейнольдса', reynolds, '', 0)
    ], shares: [straight, local, equipmentLoss], notice: reynolds > 2300 && reynolds < 4000 ? 'Переходный режим. Коэффициент трения оценён интерполяцией между ламинарным и турбулентным режимами.' : '' };
  },

  'napor-i-moshchnost-nasosa'({ flow, loss, elevation, vesselPressure, efficiency, density }) {
    const balance = elevation + (loss + vesselPressure) * 1000 / (density * gravity);
    const head = Math.max(0, balance);
    const hydraulic = density * gravity * (flow / 3600) * head / 1000;
    return { rows: [
      metric('Требуемый напор насоса', head, 'м'),
      metric('Перепад давления на насосе', head * density * gravity / 1000, 'кПа'),
      metric('Гидравлическая мощность', hydraulic, 'кВт'),
      metric('Мощность из сети', hydraulic * 100 / efficiency, 'кВт')
    ], notice: balance < 0 ? 'При заданном расходе доступный перепад покрывает сопротивление контура. Требуемый дополнительный напор принят равным нулю.' : '' };
  },

  'chiller-i-kondensator'({ cooling, cop }) {
    const compressor = cooling / cop;
    return { rows: [
      metric('Тепло на конденсаторе', cooling + compressor, 'кВт', 1),
      metric('Потребление компрессора', compressor, 'кВт', 1),
      metric('Холодопроизводительность', cooling, 'кВт', 1)
    ] };
  },

  'zatraty-na-resursy'({ electric, load, water, powerPrice, waterPrice, hours, days }) {
    const runHours = hours * days;
    const electricity = electric * load / 100 * runHours;
    const volume = water * runHours;
    const powerCost = electricity * powerPrice;
    const waterCost = volume * waterPrice;
    return { rows: [
      metric('Затраты за период', powerCost + waterCost, '₽', 2),
      metric('Стоимость электроэнергии', powerCost, '₽', 2),
      metric('Стоимость воды', waterCost, '₽', 2),
      metric('Потребление электроэнергии', electricity, 'кВт·ч', 1),
      metric('Объём воды', volume, 'м³', 1),
      metric('Время работы', runHours, 'ч', 1)
    ], shares: [powerCost, waterCost] };
  },

  'perevod-moshchnosti'({ value, unit }) {
    const source = powerUnits[unit];
    if (!source) return invalid('unit', 'Выберите исходную единицу мощности.');
    const kW = value * source.factor;
    const rows = Object.values(powerUnits).filter(entry => entry !== source).map(entry =>
      metric('Мощность в ' + entry.label, kW / entry.factor, entry.label, 5));
    return { rows };
  }
};

return {metric,invalid,saturationPressure,humidityRatio,towerApproach,airEnthalpy,towerWaterBalance,calculators};
})();
lib61["freecooling-climate"]=(()=>{
// Monthly dry-bulb temperature frequencies. months[0] is January; each row sums to its non-leap calendar hours.
// Bin centers (°C) are min + column * step. For NOAA, 0/2 °C has center +1 °C, -3/-1 °C has center -2 °C.
// NOAA Engineering Weather Data (NCEI), SI, pp. 5–8: monthly Total Obs, not mean coincident wet bulb.
// Published rounded month totals are rescaled to calendar hours by largest remainder, preserving each distribution.
// St Petersburg: RP5 station 26063, dry-bulb temperature at local synoptic times. Retain 2006–2014 and omit Feb 29.
// Linear interpolation to each local clock hour between observations no more than 6 h apart. 78,579 of 78,840 hours
// qualify. Pool per month, bin to nearest 0.5 °C and normalize by largest remainder. Coverage per month exceeds 99.1%.
const climateCities = {
  spb: {
    name: "Санкт-Петербург",
    station: "Санкт-Петербург, ВМО 26063",
    period: "Средний год по наблюдениям РП5 за 2006–2014 годы. Трёхчасовые измерения интерполированы до одного часа, частоты нормированы по месяцам.",
    source: "https://github.com/iliasauer/weka-weather-spb-analysis/tree/ca0ffca08c0fb307293b603937005dd3d365bd1a",
    step: 0.5,
    min: -27.5,
    months: [
      [0, 0, 1, 2, 1, 1, 1, 0, 1, 1, 2, 3, 4, 3, 3, 4, 3, 4, 4, 2, 3, 6, 6, 7, 9, 9, 9, 11, 9, 11, 12, 13, 12, 11, 10, 12, 14, 16, 19, 14, 14, 13, 16, 23, 19, 23, 18, 18, 17, 17, 16, 22, 25, 23, 25, 28, 31, 30, 30, 30, 18, 12, 9, 6, 3, 3, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 3, 3, 5, 5, 6, 6, 8, 8, 9, 7, 9, 8, 7, 7, 7, 8, 7, 7, 7, 8, 7, 6, 6, 10, 11, 12, 13, 14, 14, 12, 13, 14, 16, 16, 21, 21, 23, 26, 22, 23, 17, 17, 16, 13, 14, 20, 27, 29, 26, 20, 15, 9, 3, 4, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 4, 4, 6, 5, 6, 5, 6, 7, 8, 10, 10, 12, 14, 15, 16, 12, 15, 17, 20, 19, 22, 23, 22, 31, 31, 35, 39, 40, 40, 41, 36, 35, 22, 17, 16, 11, 10, 10, 8, 5, 4, 4, 4, 1, 3, 2, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 3, 4, 4, 9, 10, 12, 16, 18, 22, 23, 31, 35, 34, 32, 39, 35, 35, 35, 34, 27, 26, 27, 24, 19, 16, 17, 16, 15, 13, 14, 12, 10, 10, 7, 5, 5, 3, 4, 3, 2, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 3, 5, 8, 7, 10, 11, 9, 12, 12, 19, 18, 21, 25, 25, 23, 25, 29, 30, 31, 28, 30, 30, 28, 23, 24, 23, 23, 21, 19, 19, 16, 17, 13, 13, 10, 10, 9, 9, 7, 6, 5, 4, 4, 5, 3, 3, 3, 2, 2, 1, 1, 2, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 3, 4, 6, 8, 8, 12, 16, 14, 20, 24, 29, 32, 37, 38, 38, 35, 37, 33, 30, 30, 27, 25, 26, 21, 20, 18, 16, 16, 14, 9, 9, 7, 7, 6, 4, 5, 5, 4, 3, 3, 3, 3, 4, 3, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 2, 1, 2, 5, 4, 8, 13, 15, 17, 21, 24, 27, 30, 37, 38, 33, 39, 36, 36, 29, 31, 29, 32, 27, 23, 22, 20, 19, 17, 13, 13, 12, 10, 7, 8, 6, 5, 4, 5, 6, 4, 3, 2, 2, 2, 1, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 3, 4, 5, 5, 8, 12, 14, 15, 17, 19, 23, 29, 31, 37, 41, 40, 40, 41, 36, 35, 31, 27, 26, 24, 21, 21, 19, 18, 16, 11, 12, 8, 10, 7, 6, 5, 4, 4, 4, 3, 3, 1, 2, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 3, 3, 4, 5, 5, 6, 11, 15, 15, 19, 21, 29, 28, 32, 33, 36, 37, 39, 44, 44, 42, 45, 41, 34, 30, 25, 16, 11, 13, 9, 6, 4, 2, 2, 2, 3, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 3, 3, 5, 6, 7, 8, 13, 14, 16, 20, 17, 21, 21, 28, 27, 33, 34, 40, 35, 36, 39, 39, 36, 36, 33, 31, 26, 25, 22, 19, 15, 13, 5, 6, 4, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 4, 2, 2, 3, 5, 5, 8, 6, 8, 10, 14, 16, 16, 18, 20, 22, 29, 30, 31, 36, 34, 32, 26, 22, 30, 30, 29, 45, 39, 32, 32, 26, 18, 12, 9, 5, 3, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 2, 2, 2, 3, 3, 2, 3, 3, 3, 4, 4, 4, 4, 9, 9, 11, 10, 11, 12, 9, 10, 11, 10, 13, 13, 12, 17, 21, 16, 16, 19, 16, 24, 20, 19, 29, 35, 24, 37, 42, 44, 35, 33, 28, 14, 19, 14, 9, 12, 6, 1, 2, 3, 3, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ]
  },
  moscow: {
    name: "Москва",
    station: "Шереметьево, UUEE",
    period: "Средний год по NOAA за 1988–2017 годы. Число часов в каждом месяце приведено к календарю из 8760 часов.",
    source: "https://www.ncei.noaa.gov/pub/access/cebrequests/engineeringwx/ICAO_UUEE_EWD_SI.pdf",
    step: 3,
    min: -32,
    months: [
      [3, 6, 5, 24, 24, 67, 68, 59, 111, 82, 154, 138, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 2, 4, 22, 18, 51, 59, 49, 109, 80, 115, 155, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 11, 21, 27, 88, 81, 161, 250, 58, 36, 5, 4, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 7, 14, 58, 182, 101, 158, 64, 65, 48, 12, 9, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 35, 40, 137, 105, 141, 144, 53, 63, 12, 7, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 6, 51, 66, 142, 203, 91, 103, 31, 21, 5, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 27, 91, 215, 125, 161, 54, 45, 16, 2, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 33, 62, 159, 223, 95, 109, 33, 18, 9, 1, 1],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 24, 46, 184, 135, 163, 112, 29, 20, 3, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 7, 17, 71, 196, 121, 202, 67, 43, 16, 2, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 3, 4, 15, 22, 26, 65, 72, 134, 255, 71, 46, 4, 3, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 2, 4, 12, 17, 42, 42, 47, 134, 102, 143, 174, 16, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ]
  },
  ekb: {
    name: "Екатеринбург",
    station: "Кольцово, USSS",
    period: "Средний год по NOAA за 1988–2017 годы. Число часов в каждом месяце приведено к календарю из 8760 часов.",
    source: "https://www.ncei.noaa.gov/pub/access/cebrequests/engineeringwx/ICAO_USSS_EWD_SI.pdf",
    step: 3,
    min: -41,
    months: [
      [0, 3, 4, 18, 25, 32, 72, 63, 113, 104, 87, 107, 58, 45, 13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 1, 1, 8, 16, 24, 52, 48, 94, 89, 74, 111, 65, 59, 28, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 9, 11, 31, 39, 53, 131, 123, 153, 142, 30, 15, 3, 2, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 1, 4, 6, 27, 38, 88, 176, 109, 125, 57, 45, 29, 9, 5, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 18, 69, 74, 136, 99, 107, 105, 51, 52, 20, 10, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 8, 13, 49, 67, 123, 171, 99, 103, 46, 30, 10, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 23, 53, 117, 195, 112, 126, 60, 41, 15, 1, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 9, 66, 102, 155, 192, 82, 78, 28, 19, 9, 1, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 12, 62, 86, 191, 126, 111, 78, 26, 18, 5, 3, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 6, 24, 48, 109, 212, 125, 125, 45, 28, 15, 4, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 3, 4, 5, 17, 19, 45, 52, 54, 111, 99, 130, 140, 27, 13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 10, 13, 21, 50, 52, 101, 87, 77, 143, 85, 69, 34, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ]
  },
  novosibirsk: {
    name: "Новосибирск",
    station: "Толмачёво, UNNT",
    period: "Средний год по NOAA за 1988–2017 годы. Число часов в каждом месяце приведено к календарю из 8760 часов.",
    source: "https://www.ncei.noaa.gov/pub/access/cebrequests/engineeringwx/ICAO_UNNT_EWD_SI.pdf",
    step: 3,
    min: -47,
    months: [
      [0, 1, 3, 13, 17, 43, 48, 48, 91, 62, 101, 79, 65, 89, 45, 32, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 3, 4, 18, 27, 30, 68, 58, 116, 86, 65, 93, 53, 38, 13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 4, 6, 21, 23, 59, 60, 62, 126, 95, 134, 119, 24, 8, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 5, 8, 29, 44, 103, 184, 102, 115, 44, 39, 30, 9, 6, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 16, 66, 64, 129, 90, 108, 122, 49, 57, 24, 12, 4, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 11, 52, 62, 108, 176, 97, 115, 48, 37, 10, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 13, 28, 84, 199, 127, 157, 71, 49, 15, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 8, 47, 76, 143, 202, 96, 108, 34, 22, 6, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 12, 70, 86, 178, 113, 111, 84, 28, 26, 7, 3, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 8, 32, 46, 112, 205, 115, 128, 43, 29, 17, 4, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 6, 7, 10, 27, 22, 56, 52, 54, 112, 95, 125, 111, 25, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 2, 10, 9, 20, 23, 25, 57, 52, 105, 96, 82, 126, 61, 50, 26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ]
  },
  krasnodar: {
    name: "Краснодар",
    station: "Пашковский, URKK",
    period: "Средний год по NOAA за 1988–2017 годы. Число часов в каждом месяце приведено к календарю из 8760 часов.",
    source: "https://www.ncei.noaa.gov/pub/access/cebrequests/engineeringwx/ICAO_URKK_EWD_SI.pdf",
    step: 3,
    min: -35,
    months: [
      [0, 0, 0, 1, 3, 3, 13, 18, 23, 57, 62, 122, 239, 103, 76, 16, 7, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 2, 8, 13, 18, 47, 51, 103, 199, 95, 85, 25, 16, 8, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 14, 56, 161, 136, 205, 74, 53, 31, 8, 3, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 25, 46, 160, 137, 149, 117, 43, 30, 7, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 35, 73, 145, 203, 102, 108, 39, 26, 7, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 7, 38, 157, 142, 182, 86, 72, 32, 3, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 72, 116, 201, 117, 118, 88, 19, 7, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 14, 81, 116, 196, 107, 111, 86, 21, 10, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 22, 46, 103, 193, 115, 131, 52, 38, 15, 3, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 39, 57, 140, 129, 150, 126, 45, 35, 11, 5, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 2, 5, 13, 15, 51, 149, 126, 190, 76, 52, 32, 6, 3, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 4, 7, 12, 53, 56, 113, 217, 116, 111, 36, 16, 3, 0, 0, 0, 0, 0, 0, 0, 0]
    ]
  },
};

return {climateCities};
})();
lib61["plant-calculators"]=(()=>{
const {invalid, metric, saturationPressure, towerWaterBalance} = lib61["thermal-models"];
const {liquidProperties} = lib61["thermal-fluids"];
const {climateCities} = lib61["freecooling-climate"];

function propertiesAt(fluid, concentration, temperature) {
  return liquidProperties({ medium: fluid, strength: concentration, at: temperature }, 'at', 'at');
}

function bufferVolume(v) {
  const low = v.mean - v.band / 2;
  const high = v.mean + v.band / 2;
  const fluid = liquidProperties({ medium: v.fluid, strength: v.fraction, low, high }, 'low', 'high');
  if (fluid.error) return invalid('mean', fluid.error.message);
  const excess = Math.max(0, v.stage - v.demand);
  const fromCycle = 60000 * excess * v.minutes / (fluid.density * fluid.cp * v.band);
  const minimum = Math.max(fromCycle, v.makerMinimum);
  const extra = Math.max(0, minimum - v.existing);
  return { rows: [
    metric('Дополнительный объём буфера', extra, 'л', 1),
    metric('Минимальный активный объём контура', minimum, 'л', 1),
    metric('По времени работы компрессора', fromCycle, 'л', 1),
    metric('Минимум по паспорту чиллера', v.makerMinimum, 'л', 1),
    metric('Активный объём действующего контура', v.existing, 'л', 1),
    metric('Избыток холодопроизводительности ступени', excess, 'кВт', 1)
  ], notice: extra > 0 ? 'Указан полезный объём, который должен участвовать в циркуляции через испаритель.'
    : v.makerMinimum > 0 ? 'Заданного активного объёма хватает по обоим условиям.'
    : 'Активного объёма хватает по длительности цикла. Паспортный минимум чиллера в исходных данных не задан.' };
}

function drainback(v) {
  if (v.level > v.overflow) return invalid('level', 'Рабочий уровень уже выше кромки перелива. Проверьте отметки от дна бака.');
  const area = v.shape === 'round' ? Math.PI * (v.tankDiameter / 2) ** 2 : v.length * v.width;
  const pipe = Math.PI * (v.bore / 2000) ** 2 * v.pipeLength;
  const drain = pipe + v.towerDrain + v.otherDrain;
  const free = area * (v.overflow - v.level);
  const spilled = Math.max(0, drain - free);
  const headroom = Math.max(0, free - drain) / area;
  const main = spilled > 1e-10 ? metric('Объём воды, который уйдёт в перелив', spilled, 'м³', 3)
    : metric('Запас до перелива после остановки', headroom * 100, 'см', 1);
  const rows = [main,
    metric('Уровень воды после слива', v.overflow - headroom, 'м', 3),
    metric('Свободный объём до остановки', free, 'м³', 3),
    metric('Всего стечёт в бак', drain, 'м³', 3),
    metric('В том числе из участка трубы', pipe, 'м³', 3)
  ];
  return { rows,
  notice: spilled > 1e-10 ? 'Свободного объёма не хватает. Итоговый уровень принят по кромке свободного перелива.' : 'Результат относится к установившемуся уровню после остановки насосов.' };
}

function suction(v) {
  const { density } = propertiesAt('water', 0, v.waterTemp);
  const vapour = saturationPressure(v.waterTemp);
  if (vapour >= v.atmosphere) return invalid('waterTemp', 'При таком давлении вода в открытом баке достигает кипения. Проверьте температуру и абсолютное давление.');
  const atmosphericHead = (v.atmosphere - vapour) * 1000 / (density * 9.80665);
  const height = v.level - v.pump;
  const available = atmosphericHead + height - v.loss;
  const spare = available - v.required;
  return { rows: [
    metric('Доступный кавитационный запас NPSHₐ', available, 'м'),
    metric('Требуемый NPSHᵣ по кривой насоса', v.required, 'м'),
    metric('Превышение NPSHₐ над NPSHᵣ', spare, 'м'),
    metric('Запас сверх заданного требования', spare - v.margin, 'м'),
    metric('Уровень относительно оси насоса', height, 'м'),
    metric('Давление насыщенного пара', vapour, 'кПа абс.', 3)
  ], notice: spare >= v.margin ? 'В этой рабочей точке заданный запас обеспечен.' : 'В этой рабочей точке доступного запаса недостаточно для заданного требования.' };
}

function expansionTank(v) {
  if (v.high < v.low) return invalid('high', 'Максимальная температура должна быть не ниже минимальной.');
  if (v.charge > v.fill) return invalid('fill', 'Начальное давление жидкости у бака должно быть не ниже предзаряда.');
  if (v.limit <= v.fill) return invalid('limit', 'Конечное рабочее давление должно быть выше начального.');
  const cold = propertiesAt(v.fluid, v.fraction, v.low);
  const hot = propertiesAt(v.fluid, v.fraction, v.high);
  if (cold.error || hot.error) return invalid(cold.error ? 'low' : 'high', (cold.error || hot.error).message);
  let minimumDensity = Math.min(cold.density, hot.density);
  let maximumDensity = Math.max(cold.density, hot.density);
  // Near freezing, even a cooling circuit may expand at either end of the temperature interval.
  const samples = Math.ceil((v.high - v.low) * 4);
  for (let i = 1; i < samples; i++) {
    const { density } = propertiesAt(v.fluid, v.fraction, v.low + i * (v.high - v.low) / samples);
    minimumDensity = Math.min(minimumDensity, density);
    maximumDensity = Math.max(maximumDensity, density);
  }
  if (v.low <= 4 && v.high >= 4) maximumDensity = Math.max(maximumDensity, propertiesAt(v.fluid, v.fraction, 4).density);
  const expansion = v.system * (maximumDensity / minimumDensity - 1);
  const precharge = v.charge + 1;
  const coldPressure = v.fill + 1;
  const hotPressure = v.limit + 1;
  const acceptance = precharge * (1 / coldPressure - 1 / hotPressure);
  const initialFraction = (v.fill - v.charge) / coldPressure;
  if (v.reserve > 0 && initialFraction <= 0) return invalid('fill', 'Для начального резерва жидкости давление заполнения должно превышать предзаряд.');
  const nominal = Math.max(expansion / acceptance, initialFraction > 0 ? v.reserve / initialFraction : 0);
  return { rows: [
    metric('Минимальный номинальный объём бака', nominal, 'л', 1),
    metric('Изменение объёма теплоносителя', expansion, 'л', 2),
    metric('Расширение в заданном диапазоне', (maximumDensity / minimumDensity - 1) * 100, '%', 3),
    metric('Доля бака для компенсации расширения', acceptance * 100, '%', 1),
    metric('Начальный запас жидкости в таком баке', nominal * initialFraction, 'л', 2)
  ], notice: 'При подборе серийного бака округлите объём вверх и сверьте допустимую приёмную ёмкость мембраны с паспортом.' };
}

function glycolChange(v) {
  const initial = v.initial / 100;
  const target = v.target / 100;
  let stock = 1;
  let stockDensity = v.fluid === 'pg' ? 1036 : 1113;
  if (v.reagent === 'water') {
    stock = 0;
    stockDensity = propertiesAt('water', 0, 20).density;
  } else if (v.reagent === 'product') {
    stock = v.productFraction / 100;
    stockDensity = v.productDensity;
  }
  if (target < Math.min(initial, stock) || target > Math.max(initial, stock)) {
    return invalid('target', 'Целевая концентрация должна лежать между концентрациями исходной смеси и добавляемой жидкости.');
  }
  const before = propertiesAt(v.fluid, v.initial, 20).density;
  const after = propertiesAt(v.fluid, v.target, 20).density;
  const initialMass = v.volume * before;
  const targetMass = v.volume * after;
  const addMass = initial === target ? 0 : targetMass * (target - initial) / (stock - initial);
  const drainMass = Math.max(0, initialMass - (targetMass - addMass));
  return { rows: [
    metric('Слить исходный раствор', drainMass / before * 1000, 'л', 1),
    metric('Добавить выбранную жидкость', addMass / stockDensity * 1000, 'л', 1),
    metric('Масса добавки', addMass, 'кг', 1),
    metric('Целевая массовая доля гликоля', v.target, '%', 2),
    metric('Итоговый объём при 20 °C', v.volume, 'м³', 3)
  ], notice: initial === target ? 'В контуре уже заданная концентрация.' : 'Сначала слейте рассчитанный объём исходной однородной смеси, затем добавьте рассчитанную массу. Объёмы слива и заливки могут различаться.' };
}

const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

function freeCooling(v) {
  if (v.returnTemp <= v.supply) return invalid('returnTemp', 'Температура обратной линии должна быть выше температуры подачи.');
  const city = climateCities[v.city];
  if (!city) return invalid('city', 'Выберите город из списка метеостанций.');
  const span = v.returnTemp - v.supply + v.approach;
  const fullLimit = v.supply - v.approach;
  const partialLimit = v.returnTemp - span * v.minShare / 100;
  const annual = [0, 0, 0];
  let equivalent = 0;
  const tableRows = city.months.map((bins, month) => {
    const hours = [0, 0, 0];
    bins.forEach((count, index) => {
      const low = city.min + (index - 0.5) * city.step;
      const high = low + city.step;
      const fullEnd = Math.max(low, Math.min(high, fullLimit));
      const partialEnd = Math.max(fullEnd, Math.min(high, partialLimit));
      const full = count * (fullEnd - low) / city.step;
      const partial = count * (partialEnd - fullEnd) / city.step;
      hours[0] += full;
      hours[1] += partial;
      hours[2] += count - full - partial;
      const meanPartialAir = (fullEnd + partialEnd) / 2;
      equivalent += full + partial * (v.returnTemp - meanPartialAir) / span;
    });
    // Allocate the last one or two whole hours so each published month sums to its observed total.
    const whole = hours.map(value => Math.floor(Math.max(0, value)));
    const remaining = Math.round(hours.reduce((sum, value) => sum + value, 0)) - whole.reduce((sum, value) => sum + value, 0);
    const order = [0, 1, 2].sort((a, b) => (hours[b] - whole[b]) - (hours[a] - whole[a]));
    for (const index of order.slice(0, remaining)) whole[index]++;
    whole.forEach((value, index) => { annual[index] += value; });
    return [monthNames[month], ...whole];
  });
  const station = city.station.startsWith(city.name) ? city.station : city.name + ', ' + city.station;
  return { rows: [
    metric('Полный фрикулинг за год', annual[0], 'ч', 0),
    metric('Частичный фрикулинг', annual[1], 'ч', 0),
    metric('Только машинное охлаждение', annual[2], 'ч', 0),
    metric('Эквивалент часов полной холодопроизводительности драйкулера', equivalent, 'ч', 0),
    metric('Наружная температура для полного режима, до', fullLimit, '°C', 1),
    metric('Верхний порог частичного режима', partialLimit, '°C', 1)
  ], table: { caption: 'Режимы охлаждения по месяцам', columns: ['Месяц', 'Полный, ч', 'Частичный, ч', 'Только чиллер, ч'], rows: tableRows, digits: 0 },
  notice: station + '. ' + city.period + ' Шаг температуры ' + String(city.step).replace('.', ',') + ' °C. Режим работы — круглосуточный.',
  source: { url: city.source, label: 'Климатические данные выбранной станции' } };
}

function insulation(v) {
  const vapour = saturationPressure(v.air) * v.humidity / 100;
  let low = -100;
  let high = v.air;
  for (let i = 0; i < 54; i++) {
    const mid = (low + high) / 2;
    if (saturationPressure(mid) < vapour) low = mid;
    else high = mid;
  }
  const dew = v.humidity === 100 ? v.air : (low + high) / 2;
  const aim = dew + v.margin;
  const radius = v.diameter / 2000;
  const conductivity = v.material === 'custom' ? v.lambda : Number(v.material);
  let thickness = 0;
  let surface = v.pipe;
  if (aim > v.pipe) {
    if (aim >= v.air) return invalid('margin', 'Требуемая температура поверхности достигает температуры воздуха. Для холодной трубы конечной толщины с таким запасом нет. Проверьте влажность и запас.');
    const transfer = conductivity * (aim - v.pipe) / (v.alpha * (v.air - aim));
    let inner = radius;
    let outer = radius + transfer;
    for (let i = 0; i < 65; i++) {
      const middle = (inner + outer) / 2;
      if (middle * Math.log(middle / radius) < transfer) inner = middle;
      else outer = middle;
    }
    thickness = (outer - radius) * 1000;
    const installedRadius = radius + Math.ceil(thickness) / 1000;
    const ratio = v.alpha * installedRadius * Math.log(installedRadius / radius) / conductivity;
    surface = v.air - (v.air - v.pipe) / (1 + ratio);
  }
  return { rows: [
    metric('Минимальная толщина изоляции', thickness, 'мм', 2),
    metric('Толщина с округлением вверх', Math.ceil(thickness), 'мм', 0),
    metric(dew < 0 ? 'Температура точки инея' : 'Температура точки росы', dew, '°C', 2),
    metric('Требуемая температура поверхности', aim, '°C', 2),
    metric('Поверхность при округлённой толщине', surface, '°C', 2)
  ], notice: thickness === 0 ? 'При заданных параметрах поверхность трубы уже теплее расчётного порога или равна ему.' : 'Выберите ближайшую большую серийную толщину и обеспечьте непрерывность пароизоляции на стыках и опорах.' };
}

function payback(v) {
  const hours = v.days * v.hours;
  const balance = towerWaterBalance(v.circulation, v.drop, v.cycles, v.drift, v.latent);
  const oldWater = hours * v.direct;
  const newWater = hours * balance.makeup;
  const oldSewer = oldWater * v.sewerShare / 100;
  const newSewer = hours * balance.blowdown * v.blowdownShare / 100;
  const oldPower = hours * v.oldKW;
  const newPower = hours * v.newKW;
  const service = v.investment * v.service / 100 + v.chemicals;
  const before = oldWater * v.waterPrice + oldSewer * v.sewerPrice + oldPower * v.powerPrice;
  const after = newWater * v.waterPrice + newSewer * v.sewerPrice + newPower * v.powerPrice + service;
  const saving = before - after;
  const rows = [metric('Чистая экономия за сезон', saving, '₽', 0)];
  if (saving > 0) rows.push(metric('Простой срок окупаемости', v.investment / saving, 'года', 2));
  rows.push(metric('Экономия покупной воды за сезон', oldWater - newWater, 'м³', 1),
    metric('Подпитка градирни', balance.makeup, 'м³/ч', 3),
    metric('В том числе испарение', balance.evaporation, 'м³/ч', 3),
    metric('Продувка', balance.blowdown, 'м³/ч', 3),
    metric('Капельный унос', balance.drift, 'м³/ч', 3),
    metric('Время работы за сезон', hours, 'ч', 1));
  const table = { caption: 'Сравнение за один сезон', columns: ['Показатель', 'Прямоток', 'Градирня'], digits: 1,
    rows: [['Покупная вода, м³', oldWater, newWater], ['Платный сброс, м³', oldSewer, newSewer],
      ['Электроэнергия, кВт·ч', oldPower, newPower], ['Водоснабжение, ₽', oldWater * v.waterPrice, newWater * v.waterPrice],
      ['Водоотведение, ₽', oldSewer * v.sewerPrice, newSewer * v.sewerPrice],
      ['Электроэнергия, ₽', oldPower * v.powerPrice, newPower * v.powerPrice],
      ['Дополнительные обслуживание и реагенты, ₽', 0, service], ['Всего, ₽', before, after]] };
  return { rows, table, notice: saving > 0 ? 'Принят один одинаковый сезон в год. Простой срок рассчитан при постоянных тарифах и без дисконтирования.' : 'В заданном режиме положительной годовой экономии нет. Инвестиции за счёт этой экономии не окупаются.' };
}

// WEG W22 IE3, 200L, 4 poles, 400 V delta, 50 Hz. Values at stated shaft loads.
const wegPoints = { 50: [92.9, 0.63], 75: [93.6, 0.75], 100: [93.7, 0.81] };

function motorCurrents(v) {
  const sample = v.motor === 'weg';
  const power = sample ? 30 : v.power;
  const voltage = sample ? 400 : v.voltage;
  const efficiency = sample ? 93.7 : v.efficiency;
  const factor = sample ? 0.81 : v.factor;
  const fromPower = (output, eta, cos) => output * 1000 / (Math.sqrt(3) * voltage * eta / 100 * cos);
  const formulaCurrent = fromPower(power, efficiency, factor);
  const rated = sample ? 57.1 : (v.plate || formulaCurrent);
  const mode = sample ? v.wegLoad : v.customLoad;
  const load = mode === 'partial' ? v.load : Number(mode);
  let working = rated;
  if (load === 0) working = sample ? 27 : v.idle;
  else if (load < 100) {
    const [eta, cos] = sample ? wegPoints[load] : [v.workEfficiency, v.workFactor];
    working = fromPower(power * load / 100, eta, cos);
  }
  let start;
  let startLabel = 'Пусковой ток при прямом включении';
  let notice = 'Пусковой ток дан как действующее значение при неподвижном роторе. Краткий пик первого полупериода может быть выше.';
  if (v.start === 'direct') {
    start = rated * (sample ? 7.5 : v.multiple);
  } else if (v.start === 'star') {
    start = rated * (sample ? 7.5 : v.multiple) / 3;
    startLabel = 'Начальный линейный ток в звезде';
    notice = 'Для пуска Y/Δ нужны шесть выводов и рабочее соединение Δ при напряжении сети. При переключении возможен дополнительный бросок тока.';
  } else if (v.start === 'soft') {
    start = rated * v.softLimit;
    startLabel = 'Предел тока УПП по уставке';
    notice = 'Показан заданный предел на разгоне. Фактический ток и время разгона зависят от нагрузки и настроек УПП.';
  } else if (v.start === 'vfd') {
    start = rated * v.driveLimit / 100;
    startLabel = 'Предел выходного тока ПЧ на двигатель';
    notice = 'Уставка относится к току на выходе ПЧ. Входной ток сети смотрите по данным привода. Рабочий ток рассчитан для номинальной частоты и синусоидального питания.';
  }
  return { rows: [metric('Номинальный линейный ток', rated, 'А', 1),
    metric('Рабочий ток при ' + String(load).replace('.', ',') + ' % нагрузки', working, 'А', 1),
    metric(startLabel, start, 'А', sample && v.start === 'direct' ? 0 : 1), metric('Мощность на валу при этой нагрузке', power * load / 100, 'кВт', 1),
    metric('Активная мощность при номинале', power * 100 / efficiency, 'кВт', 2),
    metric('Расчётный номинальный ток по КПД и cos φ', formulaCurrent, 'А', 1)], notice };
}

const plantCalculators = {
  'bufer-chillera': bufferVolume,
  'pereliv-baka-gradirni': drainback,
  'kavitatsionnyy-zapas-npsh': suction,
  'rasshiritelnyy-bak': expansionTank,
  'doliv-glikolya': glycolChange,
  'chasy-frikulinga': freeCooling,
  'izolyatsiya-ot-kondensata': insulation,
  'okupaemost-gradirni': payback,
  'toki-elektrodvigatelya': motorCurrents
};

return {plantCalculators};
})();
lib61["wet-bulb-climate"]=(()=>{
const {towerApproach} = lib61["thermal-models"];

const number = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const coordinate = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });


function temperature(value) {
  return number.format(Math.abs(value) < 0.05 ? 0 : value) + ' °C';
}

function waterTemperature(wet) {
  const water = wet + towerApproach;
  return water > 0 ? temperature(water) : 'Зимний режим';
}

function setupRegionalClimate(root, showCondition) {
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
      data = {"years":[1991,2020],"coverage":[99.6,98.0,95.0,90.0],"hoursByMonth":[22320,20352,22320,21600,22320,21600,22320,22320,21600,22320,21600,22320],"regions":[{"id":"01","name":"Республика Адыгея","city":"Майкоп","lat":44.5,"lon":40.0,"months":[[[9.0,12.37,65.09,97.397],[7.19,11.19,57.48,97.227],[5.86,7.2,82.92,96.853],[4.36,5.08,89.98,97.249]],[[10.69,16.37,49.88,97.549],[8.64,10.63,77.72,96.997],[7.13,13.69,38.16,97.562],[5.63,6.93,83.27,97.048]],[[12.91,25.36,21.91,97.12],[11.12,14.48,67.61,96.335],[9.92,16.87,40.81,97.567],[8.59,11.09,72.57,98.276]],[[16.9,24.83,45.59,96.871],[15.31,17.13,83.27,96.413],[14.08,21.33,45.54,96.445],[12.91,18.21,55.37,96.704]],[[21.54,27.85,58.12,96.805],[19.93,26.71,54.32,96.812],[18.59,26.94,45.5,97.424],[17.47,19.12,85.47,97.53]],[[23.37,30.67,54.79,97.378],[22.19,28.29,59.7,96.689],[21.35,25.1,72.36,97.703],[20.42,25.48,63.91,97.084]],[[24.94,29.46,69.83,97.216],[23.78,32.68,48.41,96.579],[22.72,31.94,46.08,97.255],[21.81,29.5,51.71,97.147]],[[24.43,34.88,43.17,96.659],[23.19,35.75,35.05,97.353],[22.35,29.21,56.02,97.323],[21.53,27.7,58.74,97.185]],[[22.14,26.38,69.83,97.392],[20.29,27.88,50.62,97.977],[19.36,24.5,62.63,96.954],[18.48,32.54,25.31,97.629]],[[18.42,22.55,67.94,97.895],[17.15,24.41,49.04,97.458],[15.92,21.34,57.77,97.529],[14.73,15.77,89.87,97.601]],[[13.8,18.25,61.86,97.56],[12.41,15.17,73.37,98.244],[11.13,14.87,64.29,97.858],[9.64,16.92,38.36,97.702]],[[10.84,16.49,50.25,97.901],[9.01,12.23,66.31,98.369],[7.47,12.44,50.17,97.037],[6.16,7.11,87.75,96.942]]]},{"id":"02","name":"Республика Башкортостан","city":"Уфа","lat":54.75,"lon":56.0,"months":[[[1.03,1.44,93.24,99.44],[-0.13,0.75,86.29,96.152],[-1.26,-0.86,92.85,98.522],[-2.54,-1.7,84.15,99.938]],[[1.12,1.45,94.66,97.659],[0.33,0.7,93.65,99.841],[-0.78,0.5,79.05,99.018],[-2.3,-1.58,86.53,98.968]],[[5.34,7.91,67.97,101.592],[2.9,5.76,61.62,101.195],[1.82,2.14,94.88,98.32],[0.83,1.47,89.46,99.445]],[[14.52,23.67,36.15,100.595],[12.77,17.99,55.23,99.819],[11.09,14.13,69.61,101.084],[9.35,15.02,47.39,100.14]],[[19.14,26.4,50.73,100.287],[17.35,25.35,45.17,100.555],[16.18,21.28,59.74,99.476],[15.02,17.54,77.09,100.01]],[[21.77,28.71,54.95,98.778],[20.76,27.16,56.7,99.473],[19.86,31.21,34.82,100.23],[18.82,23.69,63.4,99.836]],[[22.54,29.19,56.92,99.619],[21.7,26.31,67.24,98.377],[20.96,29.26,47.92,99.351],[20.09,24.41,67.78,99.849]],[[22.0,29.58,52.09,99.497],[20.71,32.33,34.97,100.024],[19.82,21.25,87.88,100.158],[18.75,23.39,64.84,99.643]],[[18.7,22.07,72.97,100.732],[16.75,26.81,35.62,100.178],[15.53,18.62,72.96,99.546],[14.2,18.54,62.91,98.132]],[[13.53,16.88,69.38,100.149],[11.6,14.75,69.31,99.996],[9.98,10.87,89.79,100.451],[8.66,10.31,80.93,99.992]],[[8.21,9.78,81.67,99.449],[5.73,7.04,82.86,100.87],[3.72,4.37,90.49,99.077],[2.26,3.02,88.42,98.814]],[[1.22,1.99,87.59,100.736],[0.63,0.97,94.21,101.232],[-0.3,0.52,86.59,100.268],[-1.55,-0.92,88.81,98.814]]]},{"id":"03","name":"Республика Бурятия","city":"Улан-Удэ","lat":51.75,"lon":107.5,"months":[[[-6.89,-5.46,68.85,93.139],[-10.08,-9.94,95.81,92.432],[-12.77,-12.36,85.91,93.581],[-14.64,-14.53,95.67,93.851]],[[-2.75,-0.17,57.91,93.554],[-5.46,-4.19,73.94,93.918],[-7.47,-6.55,78.5,93.937],[-9.51,-8.9,83.28,92.98]],[[4.51,10.24,40.09,92.786],[2.1,7.26,39.48,92.974],[0.44,3.72,54.5,93.116],[-1.28,4.34,30.33,93.082]],[[10.38,17.18,43.62,92.169],[8.26,19.51,18.45,92.87],[6.55,14.55,29.53,93.52],[4.96,10.95,39.15,92.716]],[[15.53,25.53,35.84,91.933],[13.43,17.23,66.85,92.1],[11.93,14.74,73.2,92.869],[10.54,17.17,44.71,92.875]],[[19.45,33.64,27.3,91.561],[18.1,28.55,37.23,92.744],[17.05,20.62,71.3,91.851],[16.08,19.5,71.61,92.179]],[[21.04,29.02,50.3,92.541],[19.83,34.63,26.08,92.013],[19.12,25.5,56.25,91.989],[18.26,30.06,32.7,92.648]],[[20.15,27.59,51.85,92.904],[18.91,28.46,41.52,92.853],[17.9,25.3,50.0,92.15],[17.06,25.65,43.35,93.112]],[[16.35,22.1,57.03,92.387],[14.42,18.14,68.12,93.139],[13.01,20.75,42.3,92.698],[11.64,14.3,74.29,92.454]],[[9.36,16.37,40.34,93.988],[7.0,11.55,53.62,92.509],[5.38,13.16,28.11,93.672],[3.8,8.07,50.63,93.481]],[[1.58,3.77,69.06,93.864],[-0.45,1.18,75.5,93.338],[-1.83,-0.21,73.05,93.794],[-3.34,1.18,33.58,92.939]],[[-4.3,-3.74,88.83,93.555],[-7.2,-6.02,73.28,93.181],[-9.43,-8.24,69.65,91.378],[-11.51,-11.0,84.09,93.359]]]},{"id":"04","name":"Республика Алтай","city":"Горно-Алтайск","lat":52.0,"lon":86.0,"months":[[[0.79,1.06,95.52,96.53],[-1.58,1.03,59.55,96.881],[-3.74,-3.39,92.93,97.013],[-5.53,-4.83,84.83,97.179]],[[1.34,4.25,59.73,95.479],[-0.54,2.04,62.52,96.777],[-2.04,-0.96,80.8,97.712],[-3.62,-2.37,76.36,96.801]],[[6.8,13.91,34.37,96.423],[4.28,8.96,47.27,95.662],[2.8,5.73,61.48,96.87],[1.42,3.42,70.67,96.953]],[[14.42,24.6,32.75,95.946],[12.49,19.79,43.09,96.304],[10.82,17.86,42.0,96.453],[9.14,15.28,44.58,97.075]],[[19.51,21.62,82.72,95.957],[17.62,26.28,43.18,96.262],[16.04,19.92,68.0,96.347],[14.65,18.23,68.97,96.316]],[[22.28,24.93,80.09,95.56],[20.83,23.45,79.68,95.719],[19.67,28.52,44.77,95.613],[18.69,23.94,61.56,95.676]],[[23.98,26.19,83.65,95.572],[22.21,26.52,69.59,95.364],[21.06,27.81,55.64,95.392],[20.06,24.75,65.97,95.532]],[[22.55,30.38,51.99,94.937],[20.85,29.4,47.25,95.338],[19.67,25.83,57.4,95.767],[18.52,21.44,76.34,95.895]],[[18.74,23.65,63.58,96.034],[16.72,22.94,54.14,96.659],[15.19,29.26,21.03,95.912],[13.69,15.0,87.02,96.693]],[[13.31,22.76,33.96,96.349],[11.17,17.15,48.55,97.697],[9.68,15.02,50.87,96.884],[8.13,11.03,68.52,96.622]],[[7.35,11.18,59.54,95.075],[4.76,7.78,63.41,96.422],[2.88,3.32,93.43,95.759],[1.37,3.17,73.34,97.014]],[[0.74,2.0,80.24,96.942],[-0.76,0.15,84.77,96.684],[-2.34,-1.93,92.44,96.657],[-3.73,-3.04,86.24,97.257]]]},{"id":"05","name":"Республика Дагестан","city":"Махачкала","lat":43.0,"lon":47.5,"months":[[[6.86,8.55,79.37,99.506],[5.77,7.03,83.58,101.175],[5.07,6.42,81.92,100.58],[4.38,5.24,87.95,99.597]],[[7.83,9.2,83.56,100.582],[6.64,7.94,83.6,100.382],[5.68,7.11,81.68,98.433],[4.85,6.8,74.61,99.492]],[[9.8,12.18,74.66,98.54],[8.39,11.57,65.88,99.709],[7.58,8.9,83.95,99.578],[6.8,10.92,55.32,99.943]],[[15.14,19.71,62.2,99.038],[13.97,16.72,74.48,99.717],[13.0,14.79,82.14,99.875],[11.83,15.97,61.57,100.351]],[[20.24,23.91,71.99,100.095],[19.16,23.85,64.91,99.053],[18.31,22.56,66.92,99.719],[17.46,20.73,72.96,99.431]],[[23.93,28.58,68.4,98.984],[22.97,26.14,76.69,99.654],[22.25,25.42,76.46,98.383],[21.43,23.83,81.28,98.885]],[[25.36,30.59,66.1,98.811],[24.4,27.63,77.05,99.361],[23.72,27.97,70.48,99.765],[23.07,29.8,57.06,98.913]],[[25.81,31.06,66.26,99.307],[24.86,28.94,72.12,99.103],[24.19,29.05,67.4,98.901],[23.52,28.44,66.6,99.31]],[[23.53,30.3,57.25,98.68],[22.25,25.02,79.03,99.223],[21.36,25.38,70.56,99.045],[20.44,22.45,83.62,99.61]],[[19.22,23.0,70.48,100.734],[18.25,20.23,83.04,99.938],[17.36,18.39,90.58,99.948],[16.47,17.75,88.17,98.581]],[[14.31,17.03,75.05,99.552],[12.96,13.99,89.31,99.862],[11.97,14.7,73.11,99.958],[10.85,13.1,76.56,99.87]],[[9.89,10.6,91.75,100.411],[8.46,8.91,94.46,100.648],[7.38,8.07,91.18,100.404],[6.6,6.93,95.59,100.751]]]},{"id":"06","name":"Республика Ингушетия","city":"Магас","lat":43.25,"lon":44.75,"months":[[[6.74,10.87,56.22,94.855],[4.51,5.44,87.29,96.1],[3.24,4.26,85.45,95.727],[2.08,2.08,100.0,95.739]],[[9.13,14.57,49.61,95.52],[6.9,8.3,83.08,93.919],[5.08,8.28,62.16,96.199],[3.65,7.69,51.73,95.894]],[[12.89,20.93,40.13,94.963],[10.7,14.13,66.63,95.433],[9.16,12.06,69.71,95.573],[7.81,9.16,84.02,95.875]],[[16.57,20.66,67.13,94.433],[15.07,18.19,72.86,95.171],[13.83,21.1,45.32,95.093],[12.5,18.26,52.15,95.601]],[[20.43,25.6,63.43,95.154],[18.79,23.48,65.04,95.124],[17.82,23.19,60.28,94.685],[16.86,21.22,65.53,95.063]],[[23.04,28.56,63.43,95.679],[21.92,26.93,65.38,95.466],[20.9,25.31,68.15,95.425],[19.99,24.8,65.19,95.463]],[[24.52,33.37,49.44,94.687],[23.25,27.75,69.17,95.084],[22.32,28.76,58.21,95.283],[21.47,26.04,67.66,94.721]],[[24.08,35.44,40.01,94.962],[23.01,30.46,54.02,95.303],[22.18,31.3,46.25,94.952],[21.43,31.38,42.35,94.994]],[[22.09,28.3,59.22,95.026],[20.5,22.45,84.32,95.409],[19.44,22.39,76.67,95.735],[18.46,24.13,59.11,94.773]],[[18.2,21.33,74.74,95.65],[16.72,21.73,61.3,95.591],[15.48,17.04,85.55,96.297],[14.28,15.68,86.51,95.854]],[[12.84,13.8,90.22,95.808],[11.19,14.55,67.68,95.673],[9.77,14.21,57.9,94.827],[8.38,8.41,99.63,95.86]],[[8.67,11.34,71.57,94.196],[6.7,8.27,80.93,96.253],[5.42,5.61,97.35,96.381],[4.14,4.36,96.84,95.287]]]},{"id":"07","name":"Кабардино-Балкарская Республика","city":"Нальчик","lat":43.5,"lon":43.5,"months":[[[5.62,8.8,64.12,90.562],[3.33,5.03,77.22,91.304],[2.1,2.81,89.46,92.427],[0.99,1.4,93.53,91.774]],[[7.78,14.53,39.72,91.907],[5.31,6.24,87.85,92.701],[3.61,5.83,71.4,91.621],[2.26,2.86,91.08,91.93]],[[11.41,17.38,49.96,92.517],[9.27,13.79,57.0,92.336],[7.65,8.34,91.77,91.008],[6.11,8.22,75.17,91.18]],[[15.39,20.73,58.53,92.152],[13.75,20.45,48.79,92.418],[12.48,17.26,59.01,92.372],[11.12,15.52,60.11,92.535]],[[19.35,24.22,64.77,91.732],[17.68,22.18,65.74,91.326],[16.64,22.14,58.75,92.212],[15.61,20.52,61.28,92.483]],[[21.61,25.66,71.05,92.163],[20.39,23.62,75.57,91.819],[19.37,24.61,62.55,92.052],[18.46,23.34,63.91,92.129]],[[23.52,28.27,68.22,91.437],[22.0,24.73,79.65,91.815],[20.98,28.22,53.72,91.611],[20.03,23.52,73.63,92.258]],[[22.94,28.4,64.05,91.271],[21.74,29.15,53.51,92.192],[20.84,28.7,50.69,92.109],[19.96,27.5,51.42,91.719]],[[21.1,25.11,71.01,91.872],[19.09,24.23,62.97,92.068],[18.09,21.2,75.14,91.875],[17.03,21.73,64.0,91.463]],[[17.04,25.47,44.17,92.453],[15.52,23.27,45.58,92.022],[14.24,16.08,82.78,92.629],[13.01,14.95,81.36,92.596]],[[12.04,13.34,86.7,92.422],[10.12,12.71,73.72,92.399],[8.57,10.83,75.61,92.156],[6.93,9.46,71.55,92.241]],[[8.03,11.13,67.36,91.392],[5.68,7.18,81.33,92.653],[4.22,5.79,79.55,92.186],[2.95,7.25,49.05,92.323]]]},{"id":"08","name":"Республика Калмыкия","city":"Элиста","lat":46.25,"lon":44.25,"months":[[[6.27,7.94,79.02,100.297],[4.51,6.61,72.85,98.057],[3.21,3.36,97.75,101.0],[2.04,2.98,85.6,99.269]],[[7.95,9.96,76.9,98.501],[5.64,7.8,73.14,98.953],[3.94,4.07,98.01,100.704],[2.66,3.77,83.38,100.385]],[[12.12,21.33,32.46,99.232],[9.6,11.64,77.64,99.865],[8.03,16.13,29.78,101.363],[6.61,11.03,52.43,99.998]],[[16.35,21.91,57.03,100.281],[14.8,18.18,70.25,99.824],[13.59,20.19,47.78,99.883],[12.28,17.19,56.64,99.921]],[[19.83,28.84,43.64,99.817],[18.56,28.27,39.34,100.012],[17.6,28.23,34.66,99.647],[16.65,30.45,22.98,100.394]],[[21.92,30.78,46.41,99.99],[20.92,36.83,23.34,99.798],[20.03,32.09,32.79,99.587],[19.19,34.48,22.62,100.16]],[[22.35,37.08,27.81,99.967],[21.49,35.99,27.5,99.319],[20.81,32.04,36.49,99.229],[20.16,30.83,37.68,99.465]],[[22.66,27.95,64.03,99.457],[21.48,28.07,56.38,99.22],[20.65,27.28,55.41,99.469],[19.87,34.44,25.36,99.692]],[[21.21,29.73,47.12,99.764],[19.34,20.67,88.57,99.509],[18.2,19.1,91.95,99.557],[17.17,31.48,22.48,99.642]],[[17.44,23.23,56.83,99.36],[15.95,27.68,28.32,100.533],[14.72,19.51,60.13,100.301],[13.55,18.74,56.27,99.941]],[[12.52,21.4,34.33,100.422],[10.86,12.3,84.48,99.417],[9.41,10.25,90.12,100.572],[7.97,9.28,84.36,99.919]],[[8.05,8.51,94.24,100.688],[6.4,7.09,91.02,100.622],[4.89,5.75,88.2,100.934],[3.63,6.07,67.41,101.053]]]},{"id":"09","name":"Карачаево-Черкесская Республика","city":"Черкесск","lat":44.25,"lon":42.0,"months":[[[6.62,8.97,72.68,94.281],[4.51,5.9,81.76,93.497],[2.98,3.81,88.16,93.58],[1.63,1.84,96.8,92.647]],[[8.91,17.88,29.34,93.495],[6.6,13.52,35.98,93.481],[4.78,7.25,69.69,93.541],[3.11,3.39,95.9,92.672]],[[12.08,21.04,34.74,93.983],[9.84,13.78,61.89,94.083],[8.38,12.52,58.89,92.292],[6.98,9.09,75.64,93.375]],[[15.61,20.71,60.0,93.393],[13.97,19.34,56.53,93.948],[12.76,18.4,53.75,92.66],[11.49,12.76,86.78,93.897]],[[20.17,27.79,50.93,93.755],[18.02,23.54,59.75,93.225],[16.97,24.73,47.06,93.352],[15.9,19.97,66.87,93.762]],[[22.26,26.98,67.37,93.907],[20.81,26.51,60.98,93.92],[19.76,24.76,64.13,93.149],[18.85,20.45,86.56,93.194]],[[24.13,30.86,58.38,93.957],[22.44,30.73,50.08,93.456],[21.27,29.4,49.73,93.365],[20.35,23.99,72.69,93.76]],[[23.17,28.82,62.98,93.778],[21.89,30.61,47.75,93.749],[21.02,27.03,59.53,93.782],[20.16,26.46,57.32,93.935]],[[21.3,28.63,53.31,93.531],[19.19,21.64,80.23,93.238],[18.11,24.72,53.77,94.365],[17.17,20.62,71.96,94.12]],[[17.26,23.09,57.25,93.703],[15.77,18.31,77.79,94.641],[14.46,20.61,52.39,94.481],[13.16,19.49,49.86,94.171]],[[12.69,18.22,54.13,93.588],[10.83,13.9,69.97,94.533],[9.03,9.41,95.62,93.95],[7.47,8.84,83.81,93.955]],[[8.91,10.99,77.54,93.241],[6.45,9.3,67.54,94.285],[4.85,6.87,74.6,93.714],[3.33,3.33,100.0,94.348]]]},{"id":"10","name":"Республика Карелия","city":"Петрозаводск","lat":61.75,"lon":34.25,"months":[[[2.28,2.74,92.78,98.812],[1.37,1.81,92.77,98.012],[0.65,0.98,94.37,98.732],[-0.26,0.06,94.59,96.269]],[[2.55,2.94,93.98,98.425],[1.46,1.89,92.96,99.966],[0.68,1.17,92.06,97.1],[-0.11,1.95,69.55,99.059]],[[4.92,8.01,62.41,99.414],[2.97,5.44,66.38,99.609],[1.83,5.77,48.32,99.646],[1.03,5.49,41.2,99.945]],[[13.08,22.51,32.81,100.269],[9.79,14.07,58.24,99.932],[7.77,8.93,85.99,99.415],[5.78,11.21,42.76,100.37]],[[17.82,23.55,57.38,100.827],[15.26,19.91,61.66,99.848],[13.52,13.9,96.06,98.559],[11.78,15.86,62.16,99.72]],[[21.03,24.17,75.95,99.588],[19.37,25.91,54.62,99.854],[17.73,24.84,49.96,100.382],[16.05,20.28,65.21,99.897]],[[22.55,30.76,49.71,100.098],[20.72,27.03,56.89,100.969],[19.53,23.44,70.06,99.165],[18.47,26.3,47.4,99.74]],[[21.23,23.0,85.68,100.642],[19.1,26.45,50.32,99.851],[17.9,18.61,93.51,99.743],[16.77,21.36,63.34,100.312]],[[17.26,18.23,91.14,99.129],[15.5,16.8,87.66,100.381],[14.28,19.41,57.49,100.276],[13.18,13.94,92.12,99.557]],[[12.56,13.1,94.25,97.477],[10.87,12.91,78.62,99.447],[9.68,10.1,95.07,97.508],[8.46,9.92,83.0,98.832]],[[7.35,8.06,90.96,98.599],[6.04,6.58,92.86,99.44],[4.96,5.15,97.35,99.227],[3.79,4.75,86.4,98.725]],[[5.3,6.2,87.85,99.273],[3.02,3.48,93.07,98.711],[1.81,2.11,95.22,99.175],[0.88,1.46,90.41,99.261]]]},{"id":"11","name":"Республика Коми","city":"Сыктывкар","lat":61.75,"lon":50.75,"months":[[[0.38,0.66,95.32,98.538],[-0.67,-0.19,91.63,98.674],[-1.8,-1.33,91.52,98.013],[-3.45,-1.91,71.46,98.05]],[[1.27,2.34,83.34,97.844],[0.11,1.12,83.17,100.655],[-0.99,-0.59,92.75,98.79],[-2.34,-2.16,96.48,98.817]],[[3.8,9.1,39.79,100.403],[2.15,3.92,74.41,98.716],[1.11,1.56,92.55,99.299],[0.21,0.68,92.2,96.357]],[[12.15,21.36,32.16,100.606],[8.64,14.22,46.74,100.645],[6.65,12.77,39.08,101.542],[5.01,9.66,47.57,100.617]],[[17.94,19.47,86.6,99.562],[15.76,29.04,23.04,100.827],[14.04,18.7,60.36,99.975],[12.47,13.13,92.94,100.208]],[[21.48,25.39,71.2,99.388],[19.93,21.96,83.3,99.936],[18.55,19.89,88.33,99.912],[17.01,17.59,94.59,99.393]],[[22.35,27.85,62.59,100.284],[21.19,23.65,80.64,99.793],[20.17,23.69,72.89,100.379],[19.13,29.17,38.75,99.75]],[[21.52,28.74,53.19,100.733],[19.88,25.0,62.92,99.192],[18.22,21.17,75.71,99.705],[16.85,17.19,96.73,99.182]],[[16.87,24.57,45.97,100.901],[15.05,18.79,67.66,100.672],[13.64,16.22,75.69,99.757],[12.38,13.7,86.23,100.7]],[[11.98,12.7,92.25,98.731],[9.76,10.25,94.29,98.639],[8.22,8.22,100.0,100.671],[6.74,8.22,81.53,100.132]],[[5.64,5.99,95.22,98.739],[3.4,3.75,94.77,96.667],[1.96,2.36,93.59,99.564],[0.86,1.31,92.65,99.269]],[[2.44,2.63,96.94,99.832],[0.59,1.06,92.27,97.286],[-0.25,0.66,85.39,98.082],[-1.3,-1.23,98.7,95.755]]]},{"id":"12","name":"Республика Марий Эл","city":"Йошкар-Ола","lat":56.75,"lon":48.0,"months":[[[1.47,1.77,95.08,98.849],[0.53,0.83,94.96,97.546],[-0.24,0.09,94.46,98.982],[-1.36,-1.12,95.7,98.78]],[[1.52,2.34,86.93,100.107],[0.73,1.47,87.94,97.98],[0.08,0.3,96.06,98.655],[-0.99,0.75,71.94,99.329]],[[6.08,9.92,56.53,101.105],[3.29,5.26,72.48,101.624],[2.01,5.56,52.23,102.06],[1.05,2.35,79.67,99.306]],[[14.06,18.99,58.49,100.216],[12.22,23.73,23.23,99.656],[10.52,10.84,96.36,98.819],[8.71,12.65,59.22,101.533]],[[19.47,25.5,57.37,100.441],[17.78,23.73,56.08,101.214],[16.34,26.21,36.01,99.334],[14.82,20.62,54.07,98.905]],[[21.83,29.83,49.96,100.332],[20.66,29.69,44.43,100.102],[19.49,22.28,77.63,98.99],[18.29,19.39,90.23,98.964]],[[22.56,31.19,48.02,99.47],[21.5,26.92,62.44,99.869],[20.6,27.37,54.63,99.446],[19.71,28.98,42.45,100.128]],[[22.05,28.28,58.49,100.439],[20.82,22.3,87.85,100.024],[19.58,24.79,62.17,99.165],[18.33,20.92,78.47,99.371]],[[18.46,23.25,63.77,98.799],[16.61,17.49,91.73,99.937],[15.24,18.48,71.67,99.554],[13.97,17.37,69.31,100.587]],[[13.45,15.32,81.69,99.972],[11.51,14.73,68.44,101.318],[10.2,13.8,64.09,100.298],[8.92,11.31,73.79,99.411]],[[8.56,8.67,98.66,98.878],[5.96,7.0,86.44,99.781],[4.14,4.89,89.35,98.814],[2.43,2.89,92.73,99.275]],[[4.15,4.15,100.0,100.089],[1.63,1.83,96.76,98.979],[0.53,1.22,88.47,100.288],[-0.35,-0.2,97.35,97.97]]]},{"id":"13","name":"Республика Мордовия","city":"Саранск","lat":54.25,"lon":45.25,"months":[[[1.63,2.2,90.99,97.448],[0.57,0.91,94.27,96.636],[-0.03,0.4,92.93,98.265],[-0.93,0.37,78.65,97.607]],[[1.86,3.0,82.71,98.007],[0.88,1.08,96.66,97.271],[0.21,1.08,85.68,97.289],[-0.64,0.08,87.75,97.897]],[[6.95,12.25,45.94,100.408],[3.69,7.18,56.6,98.316],[2.21,2.85,90.16,99.751],[1.26,2.7,77.91,99.462]],[[14.59,23.82,36.13,99.549],[12.73,14.71,80.37,99.066],[11.3,16.34,54.72,98.959],[9.63,18.35,30.12,99.79]],[[18.84,29.24,36.96,100.362],[17.69,23.83,55.01,100.455],[16.64,24.19,46.68,99.556],[15.32,23.15,43.79,98.796]],[[21.63,29.5,50.5,99.059],[20.63,29.02,47.18,99.218],[19.6,29.56,39.66,99.547],[18.51,21.77,73.67,99.534]],[[22.68,29.99,53.99,98.949],[21.5,25.17,72.76,99.582],[20.69,27.0,57.08,99.435],[19.77,24.22,66.79,99.474]],[[21.85,29.28,52.73,98.837],[20.68,28.33,50.49,99.747],[19.7,25.21,60.63,98.64],[18.61,26.08,49.22,99.86]],[[18.56,25.81,50.23,99.708],[16.78,20.67,68.2,99.012],[15.58,16.46,91.56,98.216],[14.31,19.25,58.86,99.424]],[[14.11,22.48,39.38,99.579],[12.3,14.86,75.03,98.097],[10.86,11.84,89.3,97.795],[9.63,11.22,82.23,99.726]],[[9.4,10.85,83.54,99.917],[6.98,8.23,84.42,99.668],[5.19,6.13,87.37,99.52],[3.63,4.25,90.93,98.458]],[[4.35,4.37,99.72,98.549],[1.89,2.49,90.71,97.439],[0.76,0.89,97.84,100.505],[-0.05,0.41,92.53,99.403]]]},{"id":"14","name":"Республика Саха (Якутия)","city":"Якутск","lat":62.0,"lon":129.75,"months":[[[-15.58,-15.29,87.13,99.376],[-21.21,-21.21,100.0,99.173],[-24.65,-24.63,97.9,100.02],[-27.98,-27.91,90.13,100.081]],[[-10.53,-10.4,96.17,98.659],[-16.56,-16.3,87.62,99.004],[-20.35,-20.27,94.82,99.35],[-23.58,-23.49,91.55,100.044]],[[-0.47,3.19,49.27,100.771],[-3.4,-2.66,85.48,98.898],[-5.69,-4.2,68.63,98.38],[-8.59,-8.23,90.38,97.717]],[[6.39,13.44,33.47,97.914],[4.23,8.97,45.28,100.94],[2.67,6.97,46.71,99.019],[1.17,4.79,50.36,99.457]],[[14.26,19.8,55.35,97.003],[12.04,23.17,24.6,98.457],[10.53,20.73,25.49,98.493],[9.31,18.59,27.04,99.042]],[[20.27,25.63,61.9,98.572],[18.75,30.24,33.35,98.306],[17.64,23.9,54.47,98.991],[16.59,30.31,23.52,98.55]],[[22.03,28.29,58.63,97.635],[20.96,29.06,48.78,99.244],[20.1,24.85,65.35,97.952],[19.21,27.02,48.36,98.808]],[[20.69,26.29,60.99,98.361],[19.28,21.22,83.69,99.643],[17.92,25.46,48.24,98.896],[16.67,27.59,32.56,98.672]],[[14.25,20.21,52.4,99.537],[12.66,20.93,37.87,98.654],[11.16,13.56,75.54,98.8],[9.74,14.69,53.15,99.767]],[[4.72,10.37,39.09,99.767],[2.14,3.14,84.8,98.422],[0.76,1.43,89.02,98.743],[-0.73,1.04,72.06,99.521]],[[-2.85,-2.64,95.71,97.375],[-7.15,-6.37,81.04,100.056],[-11.23,-11.04,93.71,98.181],[-14.76,-14.55,91.21,100.289]],[[-14.86,-14.59,88.72,99.614],[-21.06,-21.06,100.0,100.165],[-25.26,-25.23,97.06,101.701],[-27.98,-27.98,100.0,100.757]]]},{"id":"15","name":"Республика Северная Осетия — Алания","city":"Владикавказ","lat":43.0,"lon":44.75,"months":[[[4.15,9.08,46.75,88.941],[2.24,2.44,97.0,88.948],[1.1,5.18,48.5,88.891],[-0.12,4.39,45.32,88.282]],[[5.88,11.29,46.24,88.578],[4.09,7.06,64.62,88.272],[2.66,4.75,72.58,88.175],[1.37,2.54,82.85,88.375]],[[9.34,16.69,39.76,88.329],[7.58,12.29,54.09,88.592],[6.06,8.03,77.08,87.292],[4.77,8.61,57.36,87.667]],[[13.65,16.43,75.13,88.696],[12.1,17.0,58.34,88.903],[10.84,14.42,66.59,88.8],[9.63,15.97,45.9,89.424]],[[17.46,21.92,66.12,88.685],[15.97,21.3,59.55,88.839],[15.01,17.22,80.39,88.586],[14.04,21.01,48.28,89.344]],[[20.29,29.19,46.24,88.835],[19.07,23.12,69.81,88.421],[18.19,22.81,65.79,88.095],[17.31,18.85,86.78,88.468]],[[22.22,27.82,63.15,88.312],[20.92,24.49,73.94,88.357],[20.03,24.09,70.36,89.075],[19.13,22.42,74.75,88.843]],[[21.69,28.2,58.17,88.206],[20.71,24.13,74.76,88.303],[19.89,24.51,66.88,88.538],[19.09,27.58,46.76,88.668]],[[19.42,25.12,60.47,88.832],[18.02,20.34,80.98,88.857],[17.02,21.75,64.16,88.536],[15.98,18.47,78.83,88.115]],[[15.46,19.03,70.36,89.456],[14.1,18.28,65.1,89.075],[12.85,15.19,78.25,88.168],[11.66,16.11,60.85,89.794]],[[10.43,13.04,74.34,88.139],[8.65,16.81,34.15,88.772],[7.24,10.55,65.17,88.669],[5.85,7.03,85.44,89.032]],[[6.93,8.19,85.22,88.206],[4.71,9.72,47.62,87.239],[3.25,3.95,90.19,89.052],[1.98,7.06,41.35,88.549]]]},{"id":"16","name":"Республика Татарстан","city":"Казань","lat":55.75,"lon":49.0,"months":[[[1.36,1.82,92.49,99.934],[0.54,0.98,92.57,99.561],[-0.33,0.3,89.41,100.206],[-1.47,-1.0,91.29,100.073]],[[1.49,2.48,84.28,100.259],[0.64,1.09,92.45,99.927],[-0.07,0.25,94.79,97.968],[-1.29,-0.72,89.77,99.976]],[[5.12,6.86,77.39,100.577],[2.7,4.61,72.97,99.488],[1.67,1.93,95.75,99.818],[0.87,3.08,66.41,101.367]],[[14.74,19.41,60.92,100.376],[12.85,18.34,53.54,99.683],[10.83,16.54,49.06,101.69],[8.91,10.17,85.44,98.833]],[[19.61,25.67,57.33,100.567],[17.99,22.53,64.64,101.284],[16.75,23.45,51.09,99.931],[15.35,18.82,69.92,100.758]],[[22.04,25.23,76.08,100.655],[20.94,22.98,83.54,100.146],[19.92,23.73,70.88,99.739],[18.82,21.85,75.54,99.544]],[[23.12,33.09,43.16,100.911],[21.98,27.54,62.09,99.366],[21.07,28.07,53.9,99.654],[20.24,25.13,64.42,100.114]],[[22.11,28.57,57.4,100.2],[21.12,29.94,45.62,100.961],[20.01,27.67,49.69,100.612],[18.95,19.44,95.62,100.337]],[[18.76,23.34,65.14,100.306],[16.99,20.69,69.52,99.992],[15.67,18.07,78.41,100.574],[14.44,15.81,86.54,100.812]],[[13.47,14.38,90.7,100.087],[11.71,12.98,86.56,99.184],[10.28,17.57,38.53,101.236],[9.11,14.18,51.03,101.082]],[[8.54,11.22,70.76,98.963],[5.99,6.16,97.73,99.661],[4.38,4.64,96.37,98.358],[2.62,6.05,54.81,101.597]],[[3.13,3.34,96.9,98.612],[1.32,2.3,84.68,97.466],[0.49,0.55,98.84,98.695],[-0.38,0.25,89.49,99.373]]]},{"id":"17","name":"Республика Тыва","city":"Кызыл","lat":51.75,"lon":94.5,"months":[[[-9.16,-8.26,77.22,90.15],[-11.37,-10.24,67.66,89.318],[-13.51,-13.31,92.63,90.99],[-15.3,-14.39,65.12,90.425]],[[-3.66,-1.55,63.51,90.555],[-6.43,-5.62,82.58,88.643],[-8.23,-6.59,62.51,90.489],[-9.85,-9.26,84.05,90.002]],[[3.91,10.88,31.23,89.511],[1.88,7.68,34.61,90.092],[-0.14,5.21,37.24,90.262],[-1.66,-0.64,82.72,90.756]],[[10.58,14.48,63.67,89.798],[8.78,15.24,43.86,89.073],[7.16,17.2,22.2,89.36],[5.76,16.01,17.91,89.917]],[[15.07,25.38,34.34,90.173],[13.41,21.72,40.62,90.154],[12.1,23.77,24.91,90.139],[10.74,14.74,63.09,90.0]],[[18.24,30.74,31.1,89.098],[17.08,23.55,54.18,89.585],[16.21,25.35,40.66,89.522],[15.34,28.35,25.68,89.717]],[[20.01,23.76,72.18,89.463],[18.6,30.59,33.02,89.627],[17.8,21.58,70.66,89.672],[17.02,25.46,44.5,89.966]],[[18.29,33.8,23.05,89.052],[17.25,26.18,42.76,89.612],[16.41,22.15,57.48,89.69],[15.59,19.9,65.43,89.885]],[[14.67,26.08,29.89,89.726],[12.98,22.68,33.77,90.445],[11.84,15.04,70.4,89.334],[10.56,23.33,18.64,89.893]],[[8.24,16.57,32.3,89.71],[6.74,10.61,59.45,90.096],[5.43,7.8,72.01,89.752],[3.97,8.18,52.37,89.624]],[[1.0,3.35,66.87,91.127],[-0.87,2.4,54.9,91.394],[-2.36,-1.72,88.67,91.175],[-4.12,-1.18,50.92,90.111]],[[-7.72,-6.86,80.06,88.208],[-9.96,-9.94,99.28,90.085],[-11.61,-10.71,73.1,91.351],[-13.24,-13.17,97.69,90.353]]]},{"id":"18","name":"Удмуртская Республика","city":"Ижевск","lat":56.75,"lon":53.25,"months":[[[0.79,1.39,90.17,97.453],[-0.24,0.5,88.13,96.883],[-1.28,-0.47,85.85,97.407],[-2.53,-2.26,94.75,97.917]],[[0.94,1.68,88.07,98.05],[0.26,0.98,88.0,97.699],[-0.57,-0.37,96.38,98.672],[-2.05,-1.87,96.54,98.583]],[[4.2,9.23,43.21,99.147],[2.41,5.89,54.4,98.969],[1.43,1.79,94.08,100.217],[0.64,0.69,99.19,97.904]],[[14.45,22.69,40.43,99.619],[12.08,19.25,42.32,100.755],[9.96,12.52,73.11,99.077],[7.92,8.54,92.24,98.581]],[[18.71,31.0,30.35,100.026],[17.08,29.23,28.64,100.185],[15.83,23.92,42.95,99.934],[14.43,15.86,86.15,99.142]],[[21.67,28.58,54.94,99.12],[20.43,34.15,28.24,100.171],[19.31,25.67,55.5,99.768],[18.23,25.27,51.02,99.249]],[[22.56,30.18,52.34,100.042],[21.59,27.25,61.3,99.034],[20.74,28.54,49.78,100.403],[19.75,22.59,77.33,99.799]],[[22.08,28.03,60.0,100.137],[20.73,28.05,52.06,99.611],[19.5,26.81,50.96,99.685],[18.27,24.14,57.13,100.095]],[[18.12,21.35,73.59,101.022],[16.16,17.86,84.38,100.09],[14.94,18.53,68.75,99.89],[13.75,16.52,74.28,98.078]],[[12.85,17.37,60.03,99.775],[11.1,17.11,47.65,100.919],[9.61,11.79,76.35,100.345],[8.44,12.18,60.55,101.931]],[[7.86,8.28,94.71,99.968],[5.43,5.73,95.84,100.156],[3.34,3.53,97.18,99.181],[1.61,1.7,98.44,99.669]],[[1.9,2.15,95.98,99.434],[0.6,0.9,94.96,99.962],[-0.17,0.9,83.55,96.156],[-1.52,-1.25,95.02,97.965]]]},{"id":"19","name":"Республика Хакасия","city":"Абакан","lat":53.75,"lon":91.5,"months":[[[-0.32,1.07,78.63,97.079],[-2.87,-1.33,72.27,97.094],[-5.17,-4.19,79.44,97.295],[-7.44,-7.02,89.44,96.318]],[[0.21,1.49,79.32,97.367],[-1.47,-1.47,100.0,98.316],[-3.05,-1.43,70.76,97.484],[-4.94,-2.87,59.68,98.45]],[[7.06,15.41,27.23,98.434],[4.83,8.43,57.85,96.275],[2.81,4.82,72.18,97.541],[1.27,5.91,40.62,98.101]],[[12.87,22.15,33.97,96.415],[10.85,20.18,30.36,96.62],[9.26,19.71,22.58,96.491],[7.82,10.51,70.27,96.248]],[[17.22,25.54,44.27,96.171],[15.47,25.3,35.59,96.035],[14.19,21.21,46.78,97.092],[12.9,17.07,62.98,97.372]],[[20.54,30.66,40.7,95.752],[19.33,23.0,71.71,96.519],[18.42,31.75,27.49,96.496],[17.44,21.07,70.76,96.177]],[[21.89,35.66,30.37,96.296],[20.75,34.81,28.4,95.773],[19.94,33.74,28.07,96.462],[19.14,20.15,91.21,96.807]],[[21.04,24.4,74.72,96.32],[19.81,23.81,69.91,96.12],[18.85,21.01,82.03,97.071],[18.0,20.76,77.22,96.362]],[[17.37,22.67,59.9,97.109],[15.74,20.08,64.5,97.058],[14.4,18.69,63.48,98.068],[12.98,15.33,77.29,97.973]],[[11.28,16.2,55.65,98.249],[9.57,13.69,59.61,97.207],[8.19,9.1,89.14,96.967],[6.8,8.03,84.68,97.611]],[[5.6,8.89,61.62,97.92],[3.48,5.66,70.67,98.458],[2.11,3.32,82.07,96.363],[0.42,1.93,76.21,97.979]],[[-0.61,0.14,87.55,97.242],[-2.31,-1.91,92.35,97.354],[-3.67,-3.3,92.38,97.641],[-5.0,-4.11,81.25,97.459]]]},{"id":"20","name":"Чеченская Республика","city":"Грозный","lat":43.25,"lon":45.75,"months":[[[7.49,11.04,61.35,99.654],[5.47,8.67,62.22,98.34],[4.22,5.31,85.0,96.974],[3.19,3.58,94.07,99.334]],[[9.81,14.75,53.66,98.191],[7.62,8.24,92.17,99.397],[5.93,7.49,80.31,97.785],[4.48,6.3,75.82,99.692]],[[13.97,20.54,48.68,98.559],[11.52,15.88,60.0,97.929],[10.01,11.44,84.16,99.154],[8.62,11.23,71.43,98.846]],[[17.51,19.94,79.32,98.42],[16.0,22.75,50.23,98.306],[14.67,24.76,32.91,98.52],[13.46,20.31,46.4,98.552]],[[21.13,27.64,56.55,98.445],[19.75,25.53,59.14,99.127],[18.78,29.69,35.34,98.625],[17.82,18.92,90.08,98.613]],[[23.75,31.74,51.94,98.365],[22.8,29.14,58.72,98.832],[21.89,32.08,41.41,98.821],[20.98,24.66,72.55,97.948]],[[25.01,37.16,37.98,97.863],[23.91,28.37,69.51,98.323],[23.12,28.62,63.28,98.455],[22.34,31.55,45.59,98.582]],[[24.96,32.01,57.01,98.313],[23.91,34.88,40.69,98.416],[23.15,34.11,39.94,98.605],[22.42,30.9,48.73,97.862]],[[23.24,27.26,71.67,98.679],[21.7,28.89,53.65,99.419],[20.68,22.77,83.25,98.517],[19.69,29.02,42.44,98.243]],[[19.08,24.39,61.13,99.214],[17.77,23.87,55.45,99.76],[16.61,26.04,38.25,98.745],[15.43,22.18,49.3,99.86]],[[13.75,16.3,76.16,97.893],[12.22,13.48,86.94,98.461],[10.84,14.35,65.74,98.408],[9.46,11.05,82.17,100.234]],[[9.11,12.48,64.97,99.614],[7.48,8.99,81.77,99.831],[6.37,6.71,95.51,97.271],[5.22,5.28,99.12,99.87]]]},{"id":"21","name":"Чувашская Республика","city":"Чебоксары","lat":56.25,"lon":47.25,"months":[[[1.71,2.35,89.85,100.178],[0.74,1.07,94.36,99.447],[0.04,0.59,90.54,99.034],[-0.97,-0.71,95.25,99.182]],[[1.72,3.45,74.27,99.748],[0.93,1.45,91.48,99.454],[0.33,0.57,95.81,98.909],[-0.71,0.26,83.54,101.007]],[[6.56,10.98,52.53,99.477],[3.81,7.94,49.94,100.944],[2.28,4.34,70.44,100.272],[1.32,2.33,83.96,99.439]],[[14.14,25.84,25.5,101.187],[12.47,16.86,60.66,99.541],[10.86,18.63,37.1,100.564],[9.2,18.72,25.07,101.415]],[[19.37,31.49,31.7,100.191],[17.76,20.82,74.58,100.4],[16.46,24.71,42.9,100.665],[15.09,25.53,31.8,100.289]],[[21.81,31.54,42.85,99.92],[20.7,26.97,57.19,100.425],[19.61,23.76,68.47,100.295],[18.49,23.69,61.19,99.98]],[[22.71,29.41,56.7,100.762],[21.58,31.2,42.97,100.495],[20.72,23.4,78.92,100.021],[19.91,22.59,78.56,100.502]],[[22.06,27.23,64.1,100.965],[20.89,27.23,57.01,99.954],[19.82,22.53,78.22,101.324],[18.68,19.35,94.03,98.718]],[[18.6,26.77,45.84,100.472],[16.85,23.77,49.99,100.435],[15.55,16.36,92.2,99.262],[14.29,17.3,72.59,100.417]],[[13.65,15.74,79.76,100.751],[11.85,14.39,74.63,99.98],[10.45,13.37,70.3,99.206],[9.25,9.99,91.15,100.905]],[[8.71,12.96,57.0,99.937],[6.32,7.41,85.85,99.968],[4.54,5.65,84.86,98.842],[2.94,3.13,97.11,99.588]],[[4.24,4.63,94.31,100.799],[1.96,2.03,98.93,99.805],[0.77,1.08,94.8,100.51],[-0.02,0.12,97.67,100.033]]]},{"id":"22","name":"Алтайский край","city":"Барнаул","lat":53.25,"lon":83.75,"months":[[[1.04,1.81,87.43,100.233],[-0.97,-0.11,85.09,99.766],[-2.97,-2.45,89.79,99.424],[-4.94,-3.7,74.26,100.093]],[[1.42,2.49,83.37,98.023],[-0.7,0.05,87.15,98.857],[-2.22,-0.9,76.31,99.92],[-4.06,-2.95,77.9,99.825]],[[5.2,10.7,41.0,100.702],[3.35,7.21,51.91,100.239],[2.15,5.86,51.44,99.031],[0.94,2.43,76.64,100.146]],[[14.62,17.02,77.81,99.376],[12.55,22.29,31.01,98.605],[10.75,21.38,23.67,100.331],[9.01,11.04,77.43,99.312]],[[18.42,34.85,19.16,99.043],[16.62,28.84,27.9,99.285],[15.45,27.21,27.89,98.427],[14.25,25.98,26.22,98.18]],[[21.18,32.74,35.98,97.936],[20.03,27.48,51.05,97.85],[19.11,22.76,71.52,98.41],[18.2,20.84,78.1,98.632]],[[22.84,28.46,62.42,98.9],[21.6,25.3,72.77,98.036],[20.72,21.4,94.26,97.916],[19.9,24.99,63.18,98.394]],[[21.73,27.99,58.23,99.027],[20.26,26.05,59.52,98.845],[19.11,24.31,61.97,97.621],[18.1,22.6,65.2,99.374]],[[17.71,23.1,59.54,98.913],[15.97,18.51,77.5,99.022],[14.64,18.2,68.95,98.099],[13.16,17.85,59.37,99.054]],[[12.28,21.25,33.82,99.26],[10.66,21.06,24.76,99.206],[9.24,13.46,58.0,99.641],[7.86,9.62,79.29,99.998]],[[7.48,7.85,95.27,99.243],[4.82,5.7,87.91,99.571],[3.13,7.06,51.18,99.005],[1.48,2.15,89.24,99.933]],[[1.37,1.65,95.29,101.013],[-0.2,3.01,55.36,98.924],[-1.82,-1.17,88.08,99.656],[-3.32,-2.12,77.08,100.349]]]},{"id":"23","name":"Краснодарский край","city":"Краснодар","lat":45.0,"lon":39.0,"months":[[[9.56,11.74,76.26,99.937],[8.1,13.5,47.35,99.686],[7.04,8.3,84.21,101.18],[5.92,9.57,58.03,100.91]],[[11.15,16.85,49.93,100.153],[9.33,12.71,65.12,99.385],[7.89,11.89,57.62,101.602],[6.56,8.78,73.16,101.006]],[[13.31,18.47,56.08,100.587],[11.73,16.98,53.56,100.885],[10.39,16.86,43.89,99.68],[9.09,12.56,63.96,100.086]],[[17.69,25.89,44.63,100.557],[15.93,23.37,46.09,101.028],[14.65,17.61,73.27,100.64],[13.48,14.93,85.59,100.136]],[[22.36,30.81,48.49,100.437],[20.67,26.61,58.72,101.425],[19.42,21.6,81.92,100.696],[18.3,25.73,49.02,100.351]],[[23.96,26.25,82.86,100.489],[22.96,26.48,74.45,100.841],[22.03,26.05,70.86,100.02],[21.15,26.77,61.05,100.161]],[[25.34,34.01,50.22,100.326],[24.25,31.06,57.39,100.567],[23.36,37.52,30.37,99.864],[22.4,33.95,36.96,100.394]],[[24.65,35.76,40.68,100.383],[23.72,29.79,60.57,100.497],[22.89,31.94,46.52,100.542],[22.03,34.81,32.76,100.063]],[[22.61,27.27,67.36,100.935],[21.09,28.72,50.92,100.373],[20.11,28.65,45.82,100.764],[19.18,22.11,76.28,101.046]],[[19.34,23.06,70.92,101.081],[17.97,22.64,63.85,101.399],[16.8,21.01,65.84,101.03],[15.65,20.0,63.92,101.078]],[[14.77,19.51,60.33,101.815],[13.33,14.45,88.47,100.662],[12.05,13.38,86.02,101.612],[10.69,12.46,81.01,100.784]],[[11.23,16.25,54.38,101.212],[9.89,12.46,72.69,100.802],[8.69,11.12,73.02,101.193],[7.59,9.16,81.0,102.164]]]},{"id":"24","name":"Красноярский край","city":"Красноярск","lat":56.0,"lon":93.0,"months":[[[-0.38,1.15,76.35,98.171],[-2.3,-0.83,74.14,97.409],[-4.01,-3.34,86.36,98.412],[-5.98,-5.08,79.77,99.294]],[[0.56,2.22,73.95,98.945],[-1.3,0.14,76.0,98.153],[-2.75,-1.34,74.69,97.18],[-4.36,-2.46,63.89,98.347]],[[5.03,8.23,61.84,97.351],[3.22,6.5,58.52,96.48],[1.9,5.22,55.68,97.278],[0.52,2.5,69.45,99.471]],[[12.04,25.84,16.1,97.828],[9.93,16.05,46.06,96.836],[8.23,16.29,31.3,98.134],[6.51,12.31,41.68,99.268]],[[17.2,25.94,42.12,97.727],[15.3,22.31,48.31,96.533],[13.91,15.32,86.23,97.499],[12.5,22.02,32.1,97.659]],[[20.61,26.48,59.52,97.628],[19.55,27.58,47.99,97.291],[18.61,25.81,50.96,96.826],[17.52,25.47,46.16,97.159]],[[22.12,30.65,48.31,97.094],[21.02,31.29,40.43,97.017],[20.14,25.04,64.63,96.698],[19.19,20.59,88.04,97.403]],[[21.4,29.23,50.67,97.251],[19.83,22.46,78.99,97.107],[18.68,27.2,44.94,96.828],[17.59,19.01,87.42,96.723]],[[16.95,20.64,69.88,97.355],[15.1,19.38,64.36,97.061],[13.69,19.32,54.17,96.856],[12.19,14.75,75.04,97.417]],[[11.19,15.02,63.72,97.988],[9.35,16.44,39.03,97.384],[7.86,8.86,87.89,97.329],[6.31,7.23,88.13,98.796]],[[5.94,10.05,54.68,97.239],[3.43,7.14,54.39,97.132],[1.63,3.32,75.28,96.176],[0.14,1.21,82.43,98.138]],[[-0.36,1.62,70.54,96.087],[-1.81,2.68,37.47,97.192],[-3.23,-2.34,82.73,99.535],[-4.84,-4.29,88.31,97.941]]]},{"id":"25","name":"Приморский край","city":"Владивосток","lat":43.0,"lon":132.0,"months":[[[0.47,0.79,94.59,101.65],[-0.97,-0.33,88.69,101.867],[-2.37,-1.1,76.62,102.498],[-4.1,-1.65,54.62,102.47]],[[1.22,2.06,86.39,102.542],[0.48,1.17,88.36,101.02],[-0.29,1.07,78.53,101.675],[-1.37,-0.15,78.42,102.775]],[[2.77,5.09,67.74,100.952],[1.97,3.5,77.02,101.485],[1.44,2.33,85.75,100.677],[0.94,1.16,96.35,102.63]],[[7.13,8.03,88.44,101.586],[6.0,6.88,88.41,100.287],[5.07,5.92,88.35,100.279],[4.24,5.23,85.93,101.38]],[[12.54,12.93,95.82,100.751],[11.56,12.91,85.61,100.445],[10.78,11.47,92.18,101.29],[10.11,10.71,93.03,100.848]],[[17.54,19.62,81.9,99.998],[16.68,17.13,95.66,100.615],[16.08,16.74,93.64,100.358],[15.43,15.67,97.66,100.458]],[[22.47,24.23,86.15,100.598],[21.31,21.95,94.57,100.566],[20.7,20.87,98.52,100.731],[20.1,20.59,95.74,100.384]],[[23.76,24.18,96.62,100.52],[23.07,24.95,85.44,100.803],[22.49,23.26,93.74,100.164],[21.86,22.43,95.2,100.388]],[[21.72,23.55,85.38,99.943],[20.24,20.82,94.99,100.551],[19.48,21.23,85.29,100.693],[18.85,19.51,94.04,101.333]],[[16.84,17.45,94.23,101.064],[15.91,16.63,93.0,102.22],[14.97,15.9,90.78,101.424],[13.88,16.15,78.24,101.815]],[[10.74,10.82,99.07,100.84],[9.71,11.75,77.57,101.416],[8.47,9.09,92.43,101.203],[6.79,7.98,84.96,101.44]],[[4.18,4.78,91.17,102.852],[2.26,3.15,86.27,101.399],[0.72,1.16,92.68,101.696],[-0.95,0.78,71.81,102.215]]]},{"id":"26","name":"Ставропольский край","city":"Ставрополь","lat":45.0,"lon":42.0,"months":[[[6.34,8.07,79.08,94.568],[4.66,8.66,53.81,96.116],[3.28,4.67,80.56,96.91],[2.09,3.12,84.54,96.612]],[[8.95,14.51,48.51,95.456],[6.73,7.68,88.05,96.5],[4.75,5.72,86.96,96.951],[3.18,4.13,86.27,95.98]],[[12.12,17.16,56.24,96.027],[10.15,18.14,35.66,96.666],[8.65,11.64,68.22,97.066],[7.09,8.46,83.46,95.529]],[[16.31,24.18,45.28,96.312],[14.54,24.5,33.7,96.324],[13.28,22.28,35.96,96.15],[11.97,17.65,51.92,95.716]],[[20.59,27.52,54.19,96.804],[18.58,23.26,64.86,96.051],[17.53,24.44,51.41,96.102],[16.55,19.74,73.16,96.82]],[[22.71,29.62,56.18,96.09],[21.37,25.2,72.06,95.075],[20.36,27.33,53.89,95.968],[19.35,22.69,73.93,95.735]],[[23.89,27.36,75.55,95.548],[22.37,31.15,47.76,95.505],[21.37,25.96,67.4,95.68],[20.49,23.87,74.27,96.483]],[[23.15,31.08,51.92,96.39],[21.94,33.73,36.3,96.183],[21.1,28.17,54.02,96.382],[20.26,25.13,64.91,96.342]],[[21.44,31.18,43.03,95.907],[19.63,24.06,67.11,96.402],[18.53,20.41,84.08,96.566],[17.48,22.9,59.53,96.083]],[[17.46,25.52,45.67,96.768],[16.1,23.71,46.19,96.687],[14.92,20.03,58.93,95.775],[13.72,14.36,93.5,96.795]],[[12.55,14.1,84.39,96.784],[11.03,11.91,90.47,95.627],[9.4,11.67,75.6,97.002],[8.0,8.07,99.11,96.659]],[[8.36,12.71,56.54,95.849],[6.48,7.05,92.63,95.829],[5.15,7.33,72.63,97.031],[3.99,4.54,92.15,97.554]]]},{"id":"27","name":"Хабаровский край","city":"Хабаровск","lat":48.5,"lon":135.0,"months":[[[-6.76,-5.91,79.6,101.745],[-9.67,-9.61,98.18,100.133],[-11.96,-11.08,70.88,101.306],[-13.87,-13.23,75.3,101.113]],[[-1.72,0.48,64.02,100.383],[-4.39,-2.23,58.92,101.191],[-6.69,-4.03,44.68,100.783],[-8.81,-7.81,73.37,101.033]],[[5.27,5.56,96.03,98.898],[2.96,10.48,20.88,101.434],[1.26,3.36,68.63,99.899],[-0.49,1.65,67.54,100.121]],[[13.42,22.95,32.79,100.824],[10.78,20.36,28.32,99.806],[8.8,15.28,41.25,99.453],[7.11,11.23,55.7,100.752]],[[18.64,25.88,50.37,100.041],[16.86,27.77,32.74,99.251],[15.65,20.86,58.44,100.139],[14.39,20.76,49.97,100.734]],[[23.7,30.43,57.46,99.837],[22.02,27.03,65.08,100.005],[20.94,24.7,71.78,99.929],[19.8,27.88,47.66,99.415]],[[25.54,29.3,74.28,99.957],[24.34,33.97,45.68,99.83],[23.46,23.84,96.92,100.04],[22.62,32.35,43.67,99.888]],[[25.3,29.49,71.68,99.86],[23.83,26.27,81.87,100.158],[22.88,23.42,95.62,99.752],[21.91,23.33,88.48,99.702]],[[21.34,23.52,82.71,100.559],[19.73,23.01,74.14,100.787],[18.32,19.47,89.78,100.222],[16.93,18.3,87.48,100.459]],[[14.39,15.75,86.62,100.767],[11.94,13.11,87.59,99.246],[10.19,10.46,96.82,101.049],[8.52,8.74,97.32,100.564]],[[5.68,5.88,97.29,99.497],[3.14,6.81,53.58,99.864],[1.29,1.48,96.85,100.175],[-0.55,2.07,60.75,102.409]],[[-3.51,-2.78,85.33,100.596],[-7.1,-7.06,99.05,100.427],[-9.73,-8.75,72.3,101.081],[-11.84,-10.63,61.29,101.382]]]},{"id":"28","name":"Амурская область","city":"Благовещенск","lat":50.25,"lon":127.5,"months":[[[-9.25,-9.18,97.79,97.244],[-11.72,-11.43,90.04,100.141],[-13.53,-12.62,66.91,100.599],[-15.19,-14.65,77.01,100.988]],[[-2.47,-2.25,95.78,98.202],[-5.32,-2.64,48.34,100.338],[-7.78,-6.61,71.17,100.663],[-9.78,-9.09,80.36,98.174]],[[4.61,11.81,28.62,97.639],[2.39,6.52,47.86,98.489],[0.6,2.89,65.55,98.925],[-1.17,-0.05,80.76,99.678]],[[11.98,15.84,64.45,96.183],[9.64,14.88,51.23,97.951],[7.91,14.55,38.41,100.363],[6.23,6.91,91.03,97.287]],[[17.06,28.37,31.98,97.212],[15.59,24.85,37.53,99.141],[14.35,20.71,50.49,97.841],[13.09,17.94,58.29,98.343]],[[22.46,38.62,24.78,98.127],[20.86,33.53,32.0,98.784],[19.85,31.37,34.58,98.241],[18.98,32.55,27.15,98.493]],[[24.49,30.81,60.09,98.552],[23.49,29.23,62.35,98.031],[22.63,28.45,61.34,98.074],[21.94,26.84,65.71,98.897]],[[23.76,29.98,60.04,98.985],[22.63,26.77,70.55,99.34],[21.65,28.21,56.73,98.567],[20.62,25.22,66.62,98.309]],[[20.03,21.99,83.91,99.178],[18.23,24.33,56.14,97.429],[16.76,17.84,90.02,99.084],[15.34,21.27,53.86,99.478]],[[12.65,22.36,30.99,99.914],[9.95,12.36,74.45,99.246],[8.16,15.11,37.38,98.855],[6.46,9.44,65.61,98.686]],[[3.56,9.33,36.32,97.534],[0.73,3.98,53.79,99.283],[-1.26,2.82,42.51,100.297],[-3.13,-0.02,48.34,99.794]],[[-7.23,-6.43,80.76,98.333],[-10.26,-8.99,64.08,99.201],[-12.42,-11.23,60.98,99.164],[-14.19,-13.84,86.35,99.323]]]},{"id":"29","name":"Архангельская область","city":"Архангельск","lat":64.5,"lon":40.5,"months":[[[1.28,2.32,83.8,98.73],[0.44,1.03,90.05,100.101],[-0.47,0.06,90.89,99.473],[-1.7,-1.18,90.32,101.458]],[[1.92,3.43,77.41,99.093],[0.96,1.9,84.9,98.921],[0.03,1.32,78.89,99.607],[-1.36,0.18,73.97,99.871]],[[3.23,3.69,93.04,99.495],[1.94,2.87,85.51,101.82],[1.19,2.24,83.31,100.587],[0.49,0.99,91.54,100.321]],[[11.73,17.39,50.8,100.811],[8.11,11.9,59.9,100.917],[5.8,5.87,99.06,99.105],[4.22,7.25,61.89,100.056]],[[17.72,25.01,48.77,102.095],[14.91,27.4,24.14,100.928],[13.04,13.97,90.3,100.108],[11.35,14.9,65.6,100.847]],[[20.92,30.86,40.97,100.94],[19.18,22.3,74.95,100.998],[17.3,19.71,79.23,100.243],[15.62,24.3,39.9,100.337]],[[22.25,26.66,68.68,100.278],[20.81,21.96,90.42,100.383],[19.59,20.04,95.98,99.816],[18.5,25.41,51.63,101.523]],[[20.89,29.29,47.17,101.262],[19.19,26.6,49.91,101.602],[17.54,21.0,71.46,101.879],[16.45,16.74,97.2,101.073]],[[17.03,22.71,57.06,99.705],[15.16,19.35,64.58,101.004],[13.76,18.5,59.42,100.456],[12.48,14.72,77.74,100.876]],[[11.61,13.19,83.32,102.221],[9.84,11.64,80.15,100.862],[8.5,9.0,93.96,100.862],[7.23,7.79,92.74,102.499]],[[6.56,6.96,94.7,101.634],[4.83,5.18,94.92,101.798],[3.47,5.52,72.22,99.05],[2.05,2.7,89.84,100.008]],[[2.79,3.27,92.68,99.611],[1.52,2.24,88.5,100.78],[0.84,0.96,98.04,99.847],[0.04,0.2,97.32,100.099]]]},{"id":"30","name":"Астраханская область","city":"Астрахань","lat":46.25,"lon":48.0,"months":[[[6.28,6.72,94.03,101.268],[4.2,5.32,84.13,101.754],[2.66,3.12,92.93,100.383],[1.53,2.32,87.36,100.615]],[[6.99,10.32,62.3,102.479],[5.07,7.76,66.45,101.388],[3.68,4.17,92.8,100.643],[2.41,4.22,73.77,100.718]],[[11.0,15.45,58.08,101.953],[8.99,12.51,63.45,99.608],[7.49,10.8,62.99,103.228],[6.2,6.45,96.53,100.836]],[[16.81,28.29,30.35,100.888],[15.22,25.25,33.26,101.971],[13.89,18.08,63.25,101.461],[12.51,22.0,31.26,101.707]],[[20.14,33.4,28.97,101.326],[18.97,27.05,46.55,101.502],[18.22,22.27,68.04,100.991],[17.28,27.07,37.15,101.521]],[[22.97,30.64,52.46,100.184],[21.86,23.68,85.53,101.17],[21.08,34.41,29.9,101.388],[20.29,28.93,45.64,100.406]],[[23.91,34.1,43.08,101.043],[22.7,25.07,81.88,100.899],[21.96,30.36,48.26,100.861],[21.33,31.49,40.62,101.053]],[[23.95,31.72,52.76,100.965],[22.8,35.56,33.57,100.713],[21.98,23.72,86.14,101.201],[21.23,29.59,47.63,101.341]],[[21.22,23.2,84.1,101.332],[19.85,31.1,35.09,100.476],[18.67,26.54,47.28,100.757],[17.62,22.31,63.34,101.591]],[[17.7,23.31,57.82,101.828],[16.19,21.55,57.73,102.155],[14.7,17.21,76.82,101.001],[13.51,16.47,72.28,101.827]],[[12.97,16.66,66.06,101.524],[11.25,12.9,82.42,101.802],[9.84,9.86,99.78,102.27],[8.34,8.89,93.18,100.693]],[[7.87,9.49,80.67,101.588],[5.99,7.07,85.93,101.007],[4.38,5.17,88.64,102.927],[3.09,3.48,93.93,101.183]]]},{"id":"31","name":"Белгородская область","city":"Белгород","lat":50.5,"lon":36.5,"months":[[[5.35,5.59,96.62,99.49],[3.26,3.71,93.24,98.164],[1.96,2.61,89.87,98.886],[0.95,1.82,86.05,98.765]],[[5.69,6.08,94.62,97.876],[4.02,4.76,89.41,99.305],[2.45,3.05,90.86,99.226],[1.38,1.49,98.16,100.41]],[[9.96,16.06,46.1,97.27],[7.88,8.34,94.27,99.126],[6.21,8.51,72.17,99.389],[4.83,7.8,63.37,100.563]],[[14.92,22.49,44.4,99.598],[13.34,17.08,66.23,99.788],[12.26,14.06,81.63,99.311],[11.13,16.99,48.85,99.76]],[[19.56,29.13,41.18,99.464],[18.29,27.31,41.87,99.752],[17.29,20.63,72.41,98.54],[16.23,21.27,60.16,99.667]],[[21.65,25.56,71.43,99.101],[20.86,28.26,51.94,98.888],[20.01,23.98,70.0,99.215],[19.1,29.83,36.22,99.471]],[[22.37,29.02,56.77,99.521],[21.62,35.5,29.25,99.659],[20.92,25.14,69.02,99.352],[20.2,27.09,53.78,98.83]],[[22.07,26.83,66.6,99.052],[20.98,28.04,53.62,99.324],[20.06,33.48,28.78,99.357],[19.22,28.94,40.21,99.134]],[[18.94,27.5,44.72,98.842],[17.54,20.7,73.83,99.439],[16.42,23.63,48.2,98.847],[15.4,22.6,46.87,100.027]],[[16.66,22.12,58.02,99.484],[14.65,20.55,53.39,98.621],[13.19,17.04,65.39,98.946],[11.82,12.29,94.78,99.224]],[[12.06,13.1,89.02,98.981],[9.99,11.59,82.31,99.832],[8.27,8.3,99.63,99.404],[6.54,7.03,93.46,98.666]],[[7.68,8.11,94.57,98.118],[5.6,6.11,93.15,98.815],[3.84,4.75,86.96,99.351],[2.13,2.2,98.84,97.655]]]},{"id":"32","name":"Брянская область","city":"Брянск","lat":53.25,"lon":34.25,"months":[[[3.94,4.7,89.29,96.491],[2.39,2.45,98.99,99.022],[1.26,1.88,90.13,98.447],[0.49,0.65,97.22,97.847]],[[3.81,4.26,93.37,98.628],[2.56,2.57,99.9,97.993],[1.6,1.67,98.97,96.345],[0.97,1.83,85.91,100.809]],[[8.98,11.09,76.66,98.815],[6.82,8.35,81.09,99.8],[5.1,5.93,88.69,99.992],[3.53,5.24,76.56,97.626]],[[14.42,19.69,56.78,100.062],[12.78,19.77,44.53,99.669],[11.71,20.09,35.44,100.272],[10.43,19.12,31.93,99.187]],[[19.89,25.27,61.41,99.174],[18.32,22.7,66.16,99.091],[17.17,26.02,41.23,99.76],[15.88,18.97,73.27,98.942]],[[21.39,26.7,63.03,98.617],[20.31,23.27,76.89,99.159],[19.46,24.63,62.33,98.669],[18.52,26.35,47.55,99.228]],[[22.61,28.76,59.52,99.026],[21.58,26.32,66.35,99.397],[20.75,24.37,72.82,97.62],[19.83,25.0,62.58,99.326]],[[22.41,32.06,43.88,99.222],[21.04,28.72,50.7,99.674],[19.86,29.21,42.39,99.301],[18.82,21.87,75.4,98.81]],[[18.88,25.92,51.63,99.677],[17.32,21.39,67.29,99.679],[15.99,27.08,30.79,99.768],[14.87,20.45,55.27,100.428]],[[15.55,17.12,85.41,97.713],[13.68,14.99,86.92,98.702],[12.19,21.43,32.12,100.578],[10.8,13.75,70.31,99.582]],[[10.82,13.44,73.46,97.923],[8.56,9.24,91.7,99.327],[7.09,7.15,99.19,99.017],[5.72,6.05,95.44,98.551]],[[7.06,7.97,88.52,99.853],[4.74,5.91,84.17,98.94],[2.62,3.16,91.64,99.994],[1.36,1.75,93.51,99.555]]]},{"id":"33","name":"Владимирская область","city":"Владимир","lat":56.25,"lon":40.5,"months":[[[2.68,3.2,92.11,97.314],[1.28,2.48,81.37,99.006],[0.62,1.45,86.36,99.741],[-0.2,0.08,95.27,97.774]],[[2.45,3.06,90.63,99.729],[1.48,2.55,83.6,97.39],[0.84,1.35,91.57,97.842],[0.12,0.37,95.69,99.911]],[[7.4,12.13,51.11,100.706],[4.53,8.5,53.0,100.414],[3.06,4.37,81.07,99.496],[2.02,4.21,68.92,98.302]],[[14.12,19.32,56.83,100.25],[12.42,20.23,39.51,100.003],[10.89,17.09,46.34,100.097],[9.35,13.04,62.63,98.319]],[[19.52,24.51,63.33,99.827],[18.0,28.76,34.71,99.679],[16.66,21.95,58.98,100.127],[15.21,18.28,72.98,99.313]],[[21.98,29.16,54.01,98.516],[20.66,29.04,47.17,100.002],[19.56,25.74,56.78,99.084],[18.33,28.02,39.02,100.793]],[[23.05,29.31,59.17,100.3],[21.78,27.51,61.02,99.568],[20.77,26.11,62.23,100.58],[19.75,20.68,91.95,99.795]],[[22.86,27.87,65.65,100.152],[20.98,26.77,59.9,100.394],[19.59,23.63,69.19,99.979],[18.34,20.94,78.34,98.82]],[[18.62,19.87,88.99,100.634],[16.79,21.28,64.1,100.111],[15.61,17.35,83.74,100.585],[14.35,15.83,85.63,99.723]],[[14.33,20.57,50.77,100.191],[12.39,12.46,99.25,99.013],[10.94,12.59,82.39,99.338],[9.7,10.51,90.62,99.134]],[[9.12,9.87,91.24,98.048],[6.9,7.26,95.27,99.119],[5.2,6.09,88.14,97.828],[3.74,3.92,97.24,101.07]],[[5.94,6.01,98.95,99.095],[3.49,3.89,94.01,99.279],[1.61,1.91,95.14,100.484],[0.62,0.82,96.67,99.055]]]},{"id":"34","name":"Волгоградская область","city":"Волгоград","lat":48.75,"lon":44.5,"months":[[[5.27,5.61,95.3,100.577],[3.39,4.12,89.21,100.537],[1.74,1.95,96.53,101.822],[0.81,1.03,96.25,100.438]],[[5.84,8.13,71.84,99.854],[3.4,3.57,97.42,100.716],[2.11,3.04,85.61,101.528],[1.15,1.39,96.0,100.652]],[[10.05,14.49,57.23,100.39],[8.17,10.14,77.28,99.788],[6.48,11.24,49.45,100.336],[4.99,5.28,95.93,100.653]],[[16.26,24.67,42.09,99.647],[14.53,22.22,43.15,100.26],[13.2,18.15,57.5,99.774],[11.78,21.9,27.44,101.13]],[[19.8,30.58,36.57,101.234],[18.56,25.09,53.84,100.271],[17.55,21.82,66.18,99.95],[16.39,17.98,85.44,100.381]],[[21.92,31.28,44.22,101.219],[20.93,25.87,64.56,101.287],[20.05,29.05,43.84,100.394],[19.19,22.44,74.09,100.341]],[[22.1,38.04,24.53,100.465],[21.26,39.09,19.57,100.143],[20.61,33.46,30.95,100.113],[19.98,30.11,39.35,100.16]],[[21.92,34.87,32.19,99.927],[20.87,32.49,35.12,100.208],[20.11,32.32,32.33,100.094],[19.36,39.54,13.03,100.689]],[[19.7,29.38,40.8,99.821],[18.03,25.44,48.95,99.257],[16.93,22.86,55.45,100.172],[15.9,26.73,31.44,100.605]],[[16.71,24.09,47.4,100.756],[14.92,16.58,84.2,99.375],[13.43,16.04,75.22,100.185],[12.21,15.07,72.12,100.41]],[[11.74,12.29,93.97,99.997],[9.66,11.04,84.29,100.924],[8.16,10.79,70.4,101.797],[6.78,8.19,82.23,101.711]],[[7.0,7.93,88.21,102.154],[5.37,7.34,74.75,101.223],[3.57,3.68,98.29,101.456],[1.86,2.41,91.3,99.883]]]},{"id":"35","name":"Вологодская область","city":"Вологда","lat":59.25,"lon":40.0,"months":[[[1.81,2.35,91.53,100.237],[0.94,1.21,95.37,98.409],[0.35,1.1,87.52,99.543],[-0.51,-0.03,91.59,99.931]],[[2.13,2.73,90.56,99.395],[1.2,1.54,94.47,97.148],[0.47,0.77,94.87,98.195],[-0.39,0.22,89.66,100.532]],[[5.65,9.15,59.04,100.837],[3.53,4.44,87.11,97.461],[2.34,2.68,94.67,98.916],[1.36,2.42,83.28,100.282]],[[13.95,25.26,26.65,100.716],[11.56,14.21,73.63,99.392],[9.62,17.72,33.16,100.397],[7.79,12.36,53.14,100.062]],[[19.54,25.26,59.09,100.309],[17.2,17.57,96.58,99.827],[15.34,15.7,96.46,99.434],[13.74,13.91,98.21,100.554]],[[22.11,28.51,57.73,100.152],[20.32,22.12,85.21,100.409],[18.88,23.05,67.82,100.057],[17.42,19.71,80.24,99.732]],[[23.04,29.98,55.85,100.388],[21.61,24.79,75.93,100.357],[20.44,25.94,61.12,100.065],[19.38,22.16,77.58,99.121]],[[22.14,29.61,52.64,100.046],[20.09,24.29,68.52,99.518],[18.76,23.62,63.41,100.286],[17.55,23.79,54.35,100.669]],[[18.31,23.21,62.81,100.244],[16.34,18.33,82.08,100.544],[14.88,15.21,96.7,99.421],[13.57,13.81,97.51,99.428]],[[13.26,21.03,40.73,101.365],[11.16,13.63,74.97,98.442],[9.76,11.3,82.8,99.848],[8.39,8.7,96.12,99.467]],[[7.5,8.19,91.34,99.385],[5.67,6.73,86.0,98.751],[4.24,4.55,95.39,99.963],[2.99,4.08,84.17,97.41]],[[5.02,5.86,88.56,100.282],[2.84,3.44,90.94,98.781],[1.26,1.71,92.61,100.367],[0.34,0.65,94.57,99.838]]]},{"id":"36","name":"Воронежская область","city":"Воронеж","lat":51.75,"lon":39.25,"months":[[[4.23,4.95,89.88,98.783],[2.25,3.02,88.25,98.549],[1.39,3.58,67.9,99.043],[0.63,0.83,96.55,100.39]],[[4.37,7.32,63.13,98.996],[2.61,3.22,90.87,98.243],[1.58,1.83,95.82,100.122],[0.85,0.89,99.27,100.145]],[[9.23,14.86,47.5,100.025],[6.96,10.92,57.1,99.357],[5.26,10.52,43.4,99.408],[3.7,8.55,43.52,99.735]],[[14.82,18.72,66.46,99.35],[13.38,20.96,42.16,99.733],[12.29,16.68,60.4,99.349],[11.01,17.75,43.44,99.148]],[[19.77,29.77,39.48,100.784],[18.34,29.86,32.32,100.444],[17.29,21.2,68.41,99.46],[16.22,26.25,35.2,99.137]],[[21.86,28.53,56.38,98.642],[20.82,26.44,60.86,99.582],[19.93,24.49,66.16,99.756],[19.0,26.71,48.48,100.178]],[[22.65,34.61,35.98,99.967],[21.72,27.53,60.47,99.65],[20.98,25.54,66.93,99.903],[20.17,27.43,51.85,99.749]],[[22.08,34.1,35.14,100.166],[21.03,24.42,74.33,99.646],[20.11,29.05,44.28,99.704],[19.17,33.3,25.55,100.187]],[[18.84,22.35,72.22,99.098],[17.43,21.92,64.65,99.88],[16.39,22.27,55.11,100.618],[15.3,25.68,32.27,100.365]],[[16.16,19.53,71.49,98.144],[14.28,15.78,85.49,98.263],[12.89,14.6,82.86,99.342],[11.41,22.85,21.78,100.508]],[[11.32,12.36,88.66,98.969],[9.38,9.86,94.32,99.909],[7.62,8.38,90.48,99.861],[5.93,6.96,86.49,99.247]],[[6.79,7.19,94.73,99.96],[4.73,5.12,94.41,100.009],[2.98,3.86,86.82,100.886],[1.48,1.59,98.13,98.221]]]},{"id":"37","name":"Ивановская область","city":"Иваново","lat":57.0,"lon":41.0,"months":[[[2.55,3.28,88.81,100.66],[1.17,1.31,97.71,98.226],[0.47,0.87,93.3,99.315],[-0.39,-0.17,96.29,99.102]],[[2.25,2.69,93.12,99.773],[1.38,5.12,49.12,101.188],[0.68,1.14,92.39,97.87],[-0.07,0.23,94.96,99.953]],[[7.07,12.2,47.19,101.241],[4.39,10.84,32.37,99.822],[2.8,2.98,97.1,99.807],[1.79,3.73,71.26,101.477]],[[14.21,22.17,41.36,100.278],[12.49,20.26,39.56,101.431],[10.76,11.48,91.84,99.525],[9.03,18.55,24.95,100.462]],[[19.79,27.06,51.47,99.583],[17.99,21.84,69.31,99.47],[16.48,24.01,46.31,100.968],[14.97,18.8,67.09,99.794]],[[22.04,31.25,45.13,100.112],[20.85,25.0,69.34,99.643],[19.65,25.05,61.09,99.67],[18.22,22.41,67.15,100.081]],[[23.1,30.11,55.59,100.33],[21.88,24.85,77.54,99.37],[20.73,24.7,70.44,98.884],[19.72,22.95,74.6,99.458]],[[22.98,28.78,61.41,100.653],[20.88,26.62,60.14,100.319],[19.46,24.08,65.35,100.713],[18.31,18.91,94.55,100.521]],[[19.14,22.65,72.39,99.571],[16.84,19.19,79.47,99.862],[15.53,21.14,55.76,100.906],[14.21,18.69,61.74,99.941]],[[14.14,18.38,63.35,99.986],[12.16,18.21,48.94,100.549],[10.57,11.49,89.69,99.533],[9.32,9.63,96.23,98.888]],[[8.86,10.1,85.69,98.009],[6.66,7.18,93.27,99.509],[4.97,5.18,97.04,99.894],[3.43,3.8,94.44,100.996]],[[5.56,6.21,91.26,98.218],[3.26,4.24,85.63,100.708],[1.42,1.83,93.26,98.35],[0.51,0.89,93.42,100.2]]]},{"id":"38","name":"Иркутская область","city":"Иркутск","lat":52.25,"lon":104.25,"months":[[[-4.91,-1.6,41.91,95.912],[-8.11,-7.68,89.03,94.118],[-10.25,-9.67,83.05,96.388],[-12.1,-11.64,84.89,95.115]],[[-2.07,-0.06,66.58,96.376],[-4.5,-2.47,62.4,94.372],[-6.27,-6.27,100.0,95.021],[-8.11,-5.65,45.27,96.216]],[[4.54,8.16,57.45,95.021],[2.41,8.25,33.6,95.65],[0.97,6.18,35.3,95.929],[-0.57,1.54,68.83,93.959]],[[10.18,17.83,37.99,94.602],[8.25,16.41,31.73,94.819],[6.59,9.84,63.71,95.063],[5.11,7.91,66.32,95.725]],[[14.85,25.42,32.14,94.554],[13.09,25.5,22.99,94.454],[11.62,20.74,33.24,94.247],[10.33,17.09,43.2,94.851]],[[19.51,31.99,31.68,94.783],[17.86,23.05,61.36,94.68],[16.79,21.62,62.73,93.809],[15.78,16.09,96.98,94.428]],[[21.51,28.16,56.68,94.445],[20.0,24.11,69.47,94.662],[19.01,26.85,48.76,94.003],[18.26,22.03,70.48,94.975]],[[20.13,23.44,74.7,94.613],[19.09,25.26,56.93,94.656],[18.3,20.34,82.94,93.875],[17.52,19.19,85.51,94.012]],[[17.2,26.91,38.82,93.48],[15.6,22.99,47.11,94.222],[14.08,14.6,94.79,94.952],[12.76,16.82,63.9,95.311]],[[11.11,13.85,72.9,94.762],[8.86,11.18,74.89,94.714],[7.38,11.42,57.74,95.584],[5.91,9.26,61.88,95.4]],[[4.0,4.85,88.16,95.791],[1.87,3.43,77.3,95.362],[0.53,1.32,87.13,95.895],[-0.83,-0.67,97.07,94.571]],[[-2.68,-1.98,87.08,95.491],[-5.65,-5.29,91.98,95.624],[-7.55,-7.55,100.0,95.729],[-9.25,-8.64,83.38,95.234]]]},{"id":"39","name":"Калининградская область","city":"Калининград","lat":54.75,"lon":20.5,"months":[[[7.96,8.36,95.0,99.947],[6.15,9.12,65.14,99.708],[4.9,5.33,93.99,100.625],[3.85,4.89,85.31,99.427]],[[7.65,8.87,84.92,102.035],[6.14,7.12,87.34,99.19],[5.04,5.24,97.14,101.284],[4.02,4.98,86.26,102.525]],[[10.09,13.05,69.54,100.276],[8.43,9.66,85.48,99.216],[6.99,7.94,88.02,99.724],[5.69,8.96,60.85,103.438]],[[16.17,24.62,41.59,100.624],[13.79,17.53,66.6,100.802],[11.98,20.88,33.32,100.566],[10.39,12.55,77.07,99.622]],[[19.42,24.24,64.21,100.491],[17.71,26.17,43.32,101.7],[16.37,18.81,78.39,100.651],[14.83,18.14,70.66,100.817]],[[21.87,27.19,63.1,101.348],[20.02,22.61,79.32,99.137],[18.57,27.86,40.7,102.239],[17.27,21.61,65.38,101.268]],[[22.87,26.35,74.64,100.948],[21.38,26.38,64.54,101.248],[20.35,26.11,59.47,101.155],[19.21,22.0,77.34,100.55]],[[22.26,30.6,48.73,101.46],[20.93,23.11,82.59,100.65],[19.75,21.03,89.02,101.103],[18.76,21.81,75.28,100.532]],[[19.39,24.89,60.07,101.353],[17.71,19.93,80.87,100.345],[16.56,16.56,100.0,101.068],[15.56,17.22,84.45,101.156]],[[15.73,19.17,70.38,100.94],[14.2,17.59,69.42,102.083],[13.24,13.52,96.97,102.173],[12.17,12.81,93.04,98.925]],[[11.43,12.54,88.03,100.386],[10.05,10.34,96.51,101.221],[8.96,9.86,89.26,100.289],[7.97,8.44,94.07,100.375]],[[8.91,9.84,88.92,102.066],[7.5,9.58,75.49,100.598],[6.28,6.6,95.66,101.229],[5.2,5.49,96.02,101.575]]]},{"id":"40","name":"Калужская область","city":"Калуга","lat":54.5,"lon":36.25,"months":[[[3.3,4.23,86.47,98.541],[1.74,2.99,81.19,97.295],[0.92,1.04,98.01,98.175],[0.22,1.19,84.13,97.123]],[[2.94,4.31,80.44,97.384],[1.85,2.31,92.74,98.747],[1.15,1.47,94.79,100.229],[0.55,0.88,94.29,98.885]],[[8.23,11.42,65.58,98.968],[6.08,11.69,42.47,98.911],[4.19,4.48,95.9,97.342],[2.78,3.09,95.25,99.058]],[[14.28,22.52,40.63,97.759],[12.68,18.54,51.26,98.051],[11.34,16.05,57.25,98.461],[9.91,10.76,90.25,99.177]],[[19.83,27.21,50.97,99.384],[18.12,29.2,33.78,99.394],[16.92,21.63,62.89,98.879],[15.61,27.23,28.53,99.126]],[[21.9,27.98,59.24,99.643],[20.54,23.6,76.21,99.43],[19.44,22.76,73.89,98.821],[18.27,20.22,83.32,98.961]],[[22.67,28.62,60.56,98.76],[21.57,32.21,39.36,99.274],[20.7,25.51,65.41,98.41],[19.8,21.71,84.23,98.876]],[[22.17,28.56,57.93,99.16],[20.91,25.85,64.75,99.207],[19.72,27.57,48.73,99.008],[18.48,27.15,43.73,99.123]],[[18.31,26.14,47.26,99.342],[16.9,19.14,80.4,98.81],[15.63,22.12,50.92,99.823],[14.53,23.29,38.25,99.141]],[[15.04,19.31,64.16,98.776],[13.11,19.49,48.44,99.812],[11.59,14.08,75.06,99.106],[10.22,10.54,96.25,98.491]],[[10.2,10.99,91.09,98.207],[7.74,9.32,81.34,98.078],[6.39,7.61,84.56,98.447],[4.89,5.02,98.22,99.621]],[[6.61,7.37,90.22,99.611],[4.09,4.82,89.68,97.364],[2.25,2.44,97.07,98.902],[0.96,1.08,97.93,98.92]]]},{"id":"41","name":"Камчатский край","city":"Петропавловск-Камчатский","lat":53.0,"lon":158.75,"months":[[[0.64,0.81,97.21,98.267],[-0.31,0.89,81.16,97.734],[-1.01,-0.12,84.57,98.291],[-2.16,-1.37,85.39,99.525]],[[0.12,0.25,97.64,97.71],[-0.55,0.06,89.62,99.924],[-1.36,-1.27,98.33,99.826],[-2.44,-1.28,79.25,95.898]],[[0.59,0.91,94.53,99.547],[-0.14,0.41,91.06,99.557],[-0.62,1.33,69.95,99.319],[-1.31,-0.31,82.5,99.196]],[[2.75,4.4,76.24,100.633],[1.6,2.83,81.12,98.908],[1.05,1.67,89.79,98.891],[0.52,1.29,87.35,99.28]],[[7.81,11.85,57.44,100.069],[6.62,9.7,64.63,99.558],[5.63,6.83,84.11,100.7],[4.65,6.21,79.21,99.327]],[[13.43,18.1,59.58,100.261],[12.2,15.93,65.2,99.489],[10.91,14.71,63.35,99.652],[9.86,13.44,64.02,99.38]],[[16.37,19.74,71.48,99.502],[15.05,16.98,81.87,100.341],[14.22,16.98,74.61,99.849],[13.4,14.55,88.31,99.903]],[[16.77,19.58,75.91,99.905],[15.26,16.09,91.86,100.564],[14.25,16.32,80.37,100.343],[13.57,15.88,77.95,99.133]],[[13.65,16.6,72.62,100.177],[12.58,15.02,76.17,99.514],[11.85,14.09,77.39,99.338],[11.15,12.25,88.01,100.556]],[[9.16,9.96,90.62,98.701],[8.33,9.13,90.35,100.495],[7.48,8.77,84.26,98.973],[6.71,7.08,95.09,98.527]],[[5.62,6.55,87.62,98.472],[4.45,5.15,90.11,99.558],[3.4,4.16,88.91,98.608],[2.16,2.55,93.89,99.385]],[[2.63,3.28,90.07,99.956],[0.91,1.84,84.82,100.365],[-0.03,1.03,83.48,99.912],[-1.36,-0.6,86.41,99.839]]]},{"id":"42","name":"Кемеровская область — Кузбасс","city":"Кемерово","lat":55.25,"lon":86.0,"months":[[[-0.07,1.12,81.7,98.03],[-1.89,-0.98,83.58,98.445],[-3.67,-2.29,73.53,99.578],[-5.62,-4.79,81.68,99.699]],[[0.74,1.23,91.95,98.788],[-1.41,-0.12,77.82,99.25],[-2.87,-1.72,78.82,97.988],[-4.49,-3.96,88.77,99.712]],[[4.3,5.71,80.8,98.595],[2.67,3.29,90.66,96.772],[1.54,2.37,86.86,98.711],[0.33,0.86,90.88,99.397]],[[13.45,26.17,21.55,98.841],[11.32,18.16,43.34,99.134],[9.43,15.13,47.59,98.778],[7.26,14.83,32.27,97.58]],[[18.57,27.43,43.13,98.135],[16.6,25.79,39.2,98.779],[15.14,17.06,82.28,97.975],[13.7,23.48,32.78,98.278]],[[21.05,26.69,61.06,98.348],[19.88,24.49,66.01,98.041],[18.94,24.58,59.25,98.648],[17.97,21.12,74.28,98.137]],[[22.56,28.83,58.97,97.876],[21.39,25.38,70.78,98.264],[20.46,28.9,46.92,98.501],[19.58,21.42,84.7,97.91]],[[21.65,27.51,60.31,98.188],[20.13,25.53,61.6,98.795],[18.94,23.97,62.78,98.351],[17.79,24.29,53.49,98.177]],[[17.46,22.65,60.61,97.591],[15.52,20.27,61.33,99.331],[14.04,21.21,45.29,99.747],[12.65,17.09,60.4,100.026]],[[11.95,15.69,65.04,98.719],[10.28,13.4,68.41,98.702],[8.58,9.23,92.18,98.844],[6.99,8.45,82.18,97.343]],[[6.65,7.94,83.86,98.673],[4.01,6.1,72.41,98.486],[1.98,2.7,88.81,99.213],[0.53,1.06,91.13,99.758]],[[0.83,1.36,91.19,99.796],[-0.78,-0.34,92.17,100.734],[-2.52,-1.42,79.87,98.229],[-4.26,-3.67,87.68,98.938]]]},{"id":"43","name":"Кировская область","city":"Киров","lat":58.5,"lon":49.75,"months":[[[0.67,0.86,96.82,98.44],[0.04,0.67,89.41,99.208],[-0.84,-0.19,88.8,96.662],[-2.04,-1.71,93.83,99.009]],[[1.27,2.33,83.31,98.803],[0.49,0.88,93.4,100.345],[-0.46,-0.16,94.74,98.923],[-1.62,-0.9,86.8,100.454]],[[4.75,7.82,62.14,100.205],[2.68,4.82,70.22,98.905],[1.58,5.95,43.72,98.693],[0.71,1.54,86.44,98.185]],[[13.36,25.73,22.21,99.965],[11.32,15.48,61.05,99.444],[9.44,16.76,36.93,101.114],[7.51,15.7,28.29,100.758]],[[19.13,23.46,67.0,99.774],[16.89,21.23,65.24,99.359],[15.46,23.82,41.21,99.953],[14.0,20.42,49.27,100.364]],[[22.05,27.83,60.92,99.677],[20.77,27.98,52.7,99.3],[19.31,20.09,93.2,99.266],[17.95,25.67,47.37,99.641]],[[22.36,26.58,69.87,99.613],[21.36,26.19,65.59,99.762],[20.54,24.86,68.06,99.853],[19.55,22.02,79.88,99.237]],[[22.08,32.74,39.71,100.183],[20.72,27.19,56.2,100.161],[19.17,29.52,37.65,99.705],[17.94,20.15,81.16,98.533]],[[17.82,22.23,65.44,100.512],[16.19,22.51,52.46,100.112],[14.8,16.17,86.82,99.999],[13.43,13.87,95.47,100.059]],[[12.94,19.37,47.66,100.983],[10.74,11.61,90.3,100.369],[9.38,10.1,91.57,99.302],[8.07,12.52,54.48,100.082]],[[7.47,8.41,88.4,98.36],[5.02,5.16,97.95,100.391],[2.97,3.31,94.77,99.711],[1.56,1.86,95.1,99.453]],[[3.26,3.59,95.04,98.867],[1.14,1.81,89.43,96.785],[0.22,0.28,98.96,99.479],[-0.84,-0.59,95.47,99.576]]]},{"id":"44","name":"Костромская область","city":"Кострома","lat":57.75,"lon":41.0,"months":[[[2.41,2.44,99.62,98.969],[1.08,2.05,84.54,98.824],[0.47,0.72,95.72,98.347],[-0.38,0.4,87.21,98.631]],[[2.19,3.16,85.28,99.132],[1.33,1.86,91.5,97.803],[0.65,0.8,97.36,97.457],[-0.14,0.43,90.73,98.14]],[[6.85,10.06,63.72,99.99],[4.06,6.74,65.37,100.57],[2.65,2.77,98.09,99.341],[1.6,2.87,80.53,99.25]],[[14.28,18.77,61.72,100.597],[12.35,16.08,65.41,99.403],[10.44,14.77,58.71,99.563],[8.62,17.66,26.33,100.579]],[[19.91,32.09,32.18,100.032],[17.92,23.21,60.16,100.067],[16.24,19.58,71.58,99.894],[14.68,22.89,40.85,100.205]],[[22.29,30.03,51.47,100.443],[20.85,24.86,70.26,99.691],[19.6,23.84,67.98,98.981],[18.22,19.34,90.04,99.904]],[[23.2,26.93,73.28,99.751],[21.92,26.24,68.97,100.298],[20.74,24.29,73.01,100.568],[19.73,25.53,58.88,100.034]],[[22.96,27.39,68.92,100.394],[20.74,29.56,45.32,100.404],[19.38,26.23,52.98,100.676],[18.23,20.76,78.76,100.258]],[[18.9,22.95,68.61,100.115],[16.85,24.48,46.4,100.261],[15.46,15.73,97.27,100.269],[14.12,15.2,89.27,99.631]],[[14.02,15.32,87.18,99.776],[11.76,13.11,85.71,99.327],[10.23,13.27,68.84,100.604],[8.99,10.26,85.29,99.655]],[[8.67,9.12,94.42,99.799],[6.44,7.03,92.24,100.048],[4.87,5.88,86.14,100.86],[3.26,3.69,93.57,101.643]],[[5.6,6.08,93.5,98.171],[3.07,3.96,86.92,99.882],[1.32,2.35,83.85,100.045],[0.48,0.82,94.18,98.89]]]},{"id":"45","name":"Курганская область","city":"Курган","lat":55.5,"lon":65.25,"months":[[[0.19,1.03,85.86,99.105],[-1.83,-1.25,89.19,100.014],[-3.62,-2.52,78.4,100.906],[-5.57,-5.2,91.6,100.596]],[[0.84,2.05,80.78,98.887],[-0.55,0.37,84.53,101.409],[-2.22,-0.48,69.48,101.091],[-4.39,-4.1,93.89,97.88]],[[5.45,7.75,71.11,101.427],[2.5,4.24,75.01,98.938],[1.36,2.51,82.02,99.587],[0.33,0.8,91.84,99.966]],[[14.11,24.03,32.23,100.843],[12.27,17.83,52.14,101.079],[10.69,17.62,41.37,100.946],[8.87,20.03,17.65,100.645]],[[19.24,24.35,62.41,99.902],[16.91,19.96,74.19,99.477],[15.66,21.17,56.67,99.837],[14.36,23.83,34.42,101.259]],[[21.89,31.76,42.31,100.595],[20.58,25.27,65.75,100.86],[19.48,27.89,45.84,99.687],[18.46,21.03,78.65,99.329]],[[22.51,28.36,60.9,99.666],[21.51,32.86,36.65,100.56],[20.64,22.8,82.66,98.884],[19.79,26.51,54.21,98.819]],[[22.09,26.22,70.22,99.705],[20.84,22.36,87.54,99.688],[19.69,31.2,33.99,100.872],[18.62,22.93,66.64,100.452]],[[18.36,23.08,64.1,99.333],[16.16,22.16,54.34,99.494],[14.84,15.65,91.98,99.9],[13.53,16.43,72.99,99.334]],[[12.99,18.74,51.85,101.09],[11.22,15.48,59.99,100.528],[9.51,17.39,33.89,101.124],[8.09,9.45,83.94,99.091]],[[6.4,6.83,94.33,98.665],[4.14,5.21,85.17,98.72],[2.6,3.29,89.43,100.796],[1.08,2.25,81.4,101.183]],[[0.86,1.96,82.56,98.56],[-0.39,0.29,88.69,97.708],[-2.02,-1.66,93.38,98.954],[-3.88,-3.58,93.57,100.004]]]},{"id":"46","name":"Курская область","city":"Курск","lat":51.75,"lon":36.25,"months":[[[4.01,4.24,96.57,98.519],[2.29,2.64,94.47,99.339],[1.31,2.52,81.34,98.375],[0.5,0.55,99.16,99.204]],[[4.28,6.56,70.53,97.98],[2.76,5.52,63.02,98.229],[1.64,1.71,98.84,99.089],[0.87,1.02,97.39,98.89]],[[9.18,18.03,28.94,98.715],[6.9,9.54,69.32,99.4],[5.17,9.99,46.78,99.129],[3.83,8.09,49.43,98.326]],[[14.58,15.79,88.13,99.567],[12.87,19.2,48.61,98.791],[11.82,14.7,71.95,98.814],[10.76,19.9,30.51,98.689]],[[19.67,29.08,41.9,99.306],[18.22,24.04,57.42,100.072],[17.18,27.29,36.15,99.136],[16.04,22.33,52.63,99.291]],[[21.55,29.47,50.16,99.176],[20.58,27.03,56.18,100.121],[19.7,25.94,56.61,99.069],[18.78,21.21,79.89,98.509]],[[22.69,27.09,69.1,98.725],[21.59,28.19,56.39,99.379],[20.81,26.49,60.64,97.799],[19.94,21.5,86.95,98.738]],[[22.19,30.64,48.5,99.252],[20.69,28.75,48.75,98.924],[19.81,22.69,77.12,98.951],[18.81,30.79,31.77,98.49]],[[18.28,19.72,87.37,98.529],[17.05,19.82,76.54,97.503],[16.06,23.78,45.28,98.656],[14.91,19.23,63.65,99.01]],[[15.95,19.41,70.76,97.008],[14.04,15.5,85.72,99.397],[12.62,18.87,48.45,100.295],[11.19,11.73,94.01,98.966]],[[11.12,11.65,94.06,97.209],[9.21,9.91,91.74,99.605],[7.57,8.07,93.74,98.995],[5.94,6.22,96.25,98.88]],[[7.31,7.6,96.17,97.864],[4.74,4.97,96.73,98.259],[3.01,3.24,96.46,99.685],[1.46,2.87,78.33,100.148]]]},{"id":"47","name":"Ленинградская область","city":"Гатчина","lat":59.5,"lon":30.0,"months":[[[4.42,4.61,97.26,98.562],[2.67,2.96,95.45,100.356],[1.66,2.23,90.92,99.702],[0.78,0.94,97.41,97.349]],[[3.74,4.44,89.99,97.138],[2.62,3.18,91.43,98.268],[1.68,2.51,86.99,99.404],[0.92,1.27,94.26,98.791]],[[7.06,10.82,58.63,101.12],[4.52,10.29,37.47,100.531],[3.25,5.64,67.76,99.845],[2.33,2.52,96.95,100.21]],[[13.67,20.58,46.04,100.488],[11.45,13.85,75.67,99.462],[9.78,17.44,35.55,101.472],[8.06,13.05,50.41,99.255]],[[19.28,25.07,58.43,100.506],[16.47,20.88,64.36,99.786],[14.62,18.07,69.52,99.988],[13.01,20.06,44.51,99.88]],[[21.14,27.69,56.29,99.122],[19.48,29.16,40.41,100.781],[18.04,25.5,48.64,99.867],[16.65,28.34,29.44,100.581]],[[22.21,25.72,74.13,100.119],[20.98,25.89,64.88,100.179],[19.82,23.65,70.68,100.062],[18.64,21.1,79.44,100.981]],[[21.36,27.71,57.37,100.111],[19.29,28.05,44.01,100.57],[18.21,27.88,39.09,99.735],[17.25,18.83,85.85,100.033]],[[18.08,28.03,37.93,99.148],[16.16,21.09,60.63,100.465],[14.92,19.51,61.54,101.467],[13.79,15.81,80.56,100.233]],[[13.32,15.82,75.98,101.254],[11.9,12.24,96.21,99.731],[10.67,11.43,91.46,98.064],[9.58,10.89,85.18,97.65]],[[8.6,9.33,91.18,99.885],[7.35,7.64,96.31,98.531],[6.27,6.7,94.24,100.634],[5.06,5.51,93.6,101.284]],[[6.82,7.04,97.05,100.238],[4.68,4.79,98.39,98.249],[3.45,3.55,98.56,100.24],[2.12,2.6,92.52,99.116]]]},{"id":"48","name":"Липецкая область","city":"Липецк","lat":52.5,"lon":39.5,"months":[[[3.47,4.01,92.15,98.408],[1.87,2.65,87.78,98.707],[1.05,1.18,97.77,97.372],[0.39,0.8,92.98,99.846]],[[3.39,3.81,93.78,98.909],[2.05,2.52,92.55,98.636],[1.25,2.39,82.18,99.214],[0.59,0.93,94.22,100.31]],[[8.95,10.04,87.24,100.233],[6.4,12.68,38.2,99.129],[4.55,5.74,83.7,99.878],[2.99,6.83,51.26,101.024]],[[14.63,23.52,37.69,99.754],[13.18,17.46,62.16,99.431],[12.0,13.59,83.49,99.981],[10.68,16.47,48.84,99.108]],[[19.69,25.81,57.16,99.547],[18.16,19.79,85.76,99.644],[17.13,24.46,48.31,99.625],[16.06,20.83,61.63,100.031]],[[21.87,29.41,52.25,98.597],[20.72,28.82,48.63,98.937],[19.75,24.45,65.26,99.312],[18.82,22.66,70.01,98.713]],[[22.47,27.93,62.93,99.645],[21.56,33.4,35.25,99.45],[20.86,25.85,64.45,98.804],[20.04,22.11,83.06,99.71]],[[22.04,33.03,38.55,99.854],[20.82,25.95,63.58,99.22],[19.95,23.31,73.9,99.387],[18.9,26.77,47.72,99.493]],[[18.65,25.28,53.55,99.045],[17.2,33.4,17.71,100.522],[16.15,17.4,88.34,99.04],[15.02,15.6,94.18,99.052]],[[15.79,19.45,68.89,100.2],[13.9,17.63,66.76,100.301],[12.45,13.18,92.2,101.054],[10.98,17.12,46.81,99.862]],[[10.69,11.63,89.58,98.588],[8.92,9.83,89.28,99.392],[7.13,8.19,86.86,98.002],[5.46,6.08,91.65,99.276]],[[6.64,6.9,96.55,99.716],[4.35,4.46,98.35,97.589],[2.56,2.68,98.12,98.816],[1.17,1.4,96.18,99.069]]]},{"id":"49","name":"Магаданская область","city":"Магадан","lat":59.5,"lon":150.75,"months":[[[-1.77,-0.39,75.93,99.847],[-4.12,-2.92,76.03,100.11],[-6.68,-5.94,82.5,99.199],[-9.33,-8.39,74.19,100.204]],[[-2.09,-0.99,80.08,101.002],[-4.68,-3.28,71.62,99.881],[-7.58,-6.35,70.4,99.266],[-10.63,-9.78,74.42,100.391]],[[-1.65,-0.97,87.9,96.863],[-3.13,-2.19,81.88,100.617],[-4.39,-3.45,80.93,98.348],[-6.03,-5.04,77.82,99.871]],[[0.9,2.18,79.75,99.584],[0.03,0.84,86.13,101.952],[-0.77,0.3,82.19,98.864],[-1.43,-0.25,79.26,101.463]],[[5.94,7.13,84.53,100.336],[4.64,5.42,89.05,100.517],[3.58,5.53,73.39,99.78],[2.68,3.17,92.48,100.481]],[[10.82,11.5,92.42,100.208],[9.68,10.47,90.84,99.797],[8.75,9.55,90.38,100.504],[8.02,10.66,70.51,99.257]],[[14.79,16.01,88.13,100.361],[13.76,14.67,90.78,100.121],[13.15,14.33,87.92,100.063],[12.47,12.64,98.06,99.837]],[[14.71,14.97,97.32,100.042],[13.83,14.49,93.17,99.976],[13.34,13.95,93.6,99.302],[12.84,15.6,73.53,100.204]],[[12.27,13.11,91.1,100.465],[11.49,12.28,91.31,99.781],[10.83,11.23,95.46,101.425],[10.19,11.31,87.38,100.076]],[[6.79,8.31,81.09,100.431],[5.35,8.26,64.7,99.925],[4.28,5.09,88.53,99.479],[3.35,3.98,90.67,99.112]],[[1.96,2.47,91.86,101.397],[1.21,2.62,78.07,99.555],[-0.15,0.56,88.45,99.622],[-1.94,-1.35,89.19,98.261]],[[-0.65,0.33,83.64,101.098],[-3.01,-1.79,77.35,98.501],[-5.59,-4.53,76.63,101.718],[-8.06,-7.22,78.7,98.345]]]},{"id":"50","name":"Московская область","city":"Красногорск","lat":55.75,"lon":37.25,"months":[[[3.29,4.02,89.33,97.926],[1.65,2.32,89.49,99.183],[0.91,1.71,86.88,100.173],[0.14,0.61,92.16,96.169]],[[2.82,3.84,84.97,99.688],[1.89,2.46,91.09,98.087],[1.1,1.81,88.71,97.605],[0.46,0.9,92.51,98.326]],[[7.83,13.28,46.48,100.017],[5.21,10.73,40.94,100.299],[3.67,4.86,83.27,98.151],[2.48,2.84,94.42,98.222]],[[14.1,23.43,35.05,99.462],[12.45,22.96,27.45,99.573],[10.97,18.25,40.03,100.116],[9.61,12.08,73.57,99.569]],[[19.5,21.79,81.24,99.252],[17.81,25.19,48.86,99.635],[16.49,22.5,54.7,98.756],[15.14,16.65,85.65,98.746]],[[21.63,29.09,52.27,99.734],[20.34,24.45,69.27,99.506],[19.19,24.82,59.37,99.764],[17.99,19.77,84.5,99.818]],[[22.84,28.52,62.05,99.569],[21.39,29.62,48.59,99.754],[20.49,30.73,39.61,99.631],[19.54,26.51,52.73,98.69]],[[22.04,30.57,48.04,98.941],[20.57,27.09,55.9,99.305],[19.42,21.2,85.1,99.094],[18.33,22.29,68.76,100.391]],[[18.36,26.89,44.16,99.206],[16.67,23.78,48.75,100.293],[15.52,25.94,32.42,100.531],[14.32,19.25,58.86,100.014]],[[14.61,14.74,98.66,98.249],[12.66,13.34,92.81,99.598],[11.2,14.08,71.18,100.207],[9.94,10.82,89.94,100.018]],[[9.54,10.38,90.35,97.788],[7.4,8.8,83.01,99.654],[5.9,6.33,94.34,96.078],[4.27,4.97,90.13,99.739]],[[6.51,6.83,95.78,98.581],[3.86,4.33,93.26,98.974],[2.08,2.43,94.4,99.532],[0.93,1.75,86.71,97.91]]]},{"id":"51","name":"Мурманская область","city":"Мурманск","lat":69.0,"lon":33.0,"months":[[[1.92,2.76,86.95,99.73],[0.49,0.87,93.65,96.961],[-1.14,-0.29,85.22,98.432],[-2.64,-1.97,87.47,98.153]],[[1.96,3.67,74.94,98.43],[0.46,2.85,64.24,97.884],[-0.65,0.74,77.64,99.842],[-1.97,-1.18,85.85,96.06]],[[2.62,4.43,73.74,101.906],[1.6,5.06,52.92,99.831],[0.43,1.63,80.67,98.543],[-0.64,0.01,88.84,97.231]],[[7.38,11.53,55.87,100.285],[4.96,10.05,43.72,101.073],[3.74,8.16,47.03,101.368],[2.68,6.16,54.73,99.331]],[[13.2,14.52,86.57,101.15],[10.78,17.01,45.72,101.213],[9.22,18.47,26.68,100.2],[7.62,14.26,38.0,99.768]],[[17.17,25.2,44.87,100.089],[15.2,22.8,44.36,101.148],[13.74,14.95,87.98,98.84],[12.35,17.58,54.4,101.028]],[[19.73,22.78,75.9,99.399],[18.27,24.21,56.86,99.269],[16.92,17.51,94.43,99.646],[15.71,20.59,60.76,98.59]],[[18.77,21.15,80.17,100.302],[16.72,19.78,73.91,100.379],[15.41,16.61,88.54,99.645],[14.1,15.54,85.88,99.948]],[[14.29,18.99,60.44,99.266],[12.81,18.73,50.66,100.404],[11.66,15.47,64.2,98.434],[10.41,17.93,37.58,100.791]],[[9.55,10.49,89.06,100.707],[8.01,8.57,93.0,100.645],[6.73,8.7,75.83,102.464],[5.58,6.51,87.41,102.281]],[[4.84,5.65,88.92,99.017],[2.81,3.34,91.83,100.884],[1.75,1.97,96.51,98.501],[0.86,1.31,92.63,98.873]],[[2.28,3.71,78.88,99.048],[1.3,1.8,92.05,97.2],[0.34,0.68,94.37,96.782],[-0.98,-0.5,91.42,98.358]]]},{"id":"52","name":"Нижегородская область","city":"Нижний Новгород","lat":56.25,"lon":44.0,"months":[[[1.95,2.6,89.75,100.122],[0.96,1.55,90.31,99.056],[0.39,0.81,92.93,97.876],[-0.52,0.21,87.85,97.991]],[[2.03,3.45,78.62,100.626],[1.24,1.78,91.22,99.69],[0.58,1.62,83.03,99.314],[-0.26,1.37,74.9,100.148]],[[6.54,10.29,57.93,101.357],[3.96,4.38,93.83,100.016],[2.57,4.12,77.42,100.181],[1.66,2.38,88.51,100.378]],[[14.21,21.95,42.41,100.559],[12.53,19.52,43.75,101.6],[11.02,12.74,81.83,99.386],[9.22,13.36,58.71,99.144]],[[19.44,32.9,27.71,100.492],[18.06,26.99,41.8,100.81],[16.76,19.21,78.57,100.278],[15.38,20.47,59.06,98.678]],[[22.36,29.46,54.5,100.214],[20.99,32.85,34.46,99.992],[19.94,24.01,69.26,99.593],[18.71,32.73,25.19,100.436]],[[23.06,30.36,54.14,100.857],[21.91,33.95,34.86,100.566],[20.91,24.98,69.75,101.339],[19.99,27.06,52.52,100.228]],[[22.68,36.17,31.32,101.024],[21.03,27.5,56.45,100.513],[19.85,26.59,54.07,99.956],[18.67,21.65,75.75,99.712]],[[18.86,22.1,73.91,101.129],[17.09,26.6,38.38,99.703],[15.69,18.19,77.61,99.982],[14.44,16.22,82.9,99.844]],[[13.96,19.18,56.37,101.371],[12.18,13.35,87.69,100.676],[10.81,11.4,93.36,99.541],[9.54,11.62,77.11,100.975]],[[8.86,9.2,95.87,99.574],[6.58,7.71,85.51,99.918],[4.88,5.88,86.28,100.567],[3.44,3.77,94.99,101.073]],[[5.08,5.51,94.04,98.812],[2.63,3.08,93.06,99.863],[1.16,1.9,88.17,99.487],[0.33,0.76,92.68,100.487]]]},{"id":"53","name":"Новгородская область","city":"Великий Новгород","lat":58.5,"lon":31.25,"months":[[[4.42,5.58,83.89,100.129],[2.55,3.57,84.91,98.174],[1.56,2.26,88.85,100.267],[0.82,1.06,96.05,100.396]],[[3.44,3.69,96.26,99.112],[2.42,4.34,72.56,99.414],[1.72,3.0,80.29,100.441],[0.96,1.22,95.69,99.154]],[[6.23,8.54,71.93,101.111],[4.44,4.87,93.9,100.626],[3.23,7.6,46.68,100.549],[2.35,3.27,86.14,98.934]],[[13.66,20.66,45.32,101.7],[11.18,14.6,66.62,100.059],[9.69,13.84,59.02,100.326],[8.01,8.37,95.41,100.504]],[[20.36,23.66,74.38,102.126],[17.71,18.45,93.19,100.294],[15.79,20.87,59.28,101.133],[14.3,19.76,55.38,100.588]],[[21.65,26.68,64.58,100.58],[20.29,21.64,88.62,101.207],[19.13,22.4,73.78,101.984],[18.0,23.12,61.14,100.897]],[[22.76,30.22,53.22,100.422],[21.49,31.2,42.48,100.955],[20.65,25.84,62.88,101.482],[19.58,25.07,60.34,100.968]],[[22.37,29.56,54.02,100.962],[20.51,27.15,54.98,101.247],[19.2,24.54,60.83,101.55],[18.18,20.02,84.04,101.112]],[[18.63,23.48,63.25,101.126],[16.85,17.47,94.14,100.261],[15.55,17.32,83.53,101.097],[14.48,15.16,93.12,101.595]],[[13.46,14.99,84.73,101.362],[12.02,12.79,91.69,99.432],[10.94,11.38,94.99,100.801],[9.86,10.26,95.32,100.301]],[[8.21,8.53,95.87,100.096],[7.03,7.44,94.72,97.329],[6.03,7.68,78.95,100.978],[4.87,5.1,96.82,98.141]],[[6.36,6.6,96.72,100.116],[4.43,4.86,93.86,99.025],[3.25,3.5,96.27,100.518],[2.04,2.93,86.25,100.421]]]},{"id":"54","name":"Новосибирская область","city":"Новосибирск","lat":55.0,"lon":83.0,"months":[[[0.04,0.82,86.83,99.822],[-2.02,-1.71,94.19,100.095],[-3.74,-3.1,87.13,99.014],[-5.81,-5.62,95.71,98.874]],[[0.55,1.39,86.13,100.836],[-1.45,-1.05,92.88,99.093],[-2.89,-2.36,89.59,99.782],[-4.68,-3.74,80.47,99.388]],[[3.98,6.36,68.84,99.495],[2.44,4.06,76.56,98.726],[1.32,3.15,72.51,99.125],[0.25,1.33,82.15,100.237]],[[13.85,22.18,39.26,99.291],[11.66,17.52,49.82,98.673],[9.7,13.38,62.91,99.706],[7.74,10.99,64.2,100.877]],[[18.53,24.38,57.55,99.838],[16.63,24.25,46.53,98.374],[15.12,24.72,35.52,98.722],[13.82,19.76,52.16,98.372]],[[20.59,24.84,68.65,98.63],[19.61,25.75,57.07,98.836],[18.84,25.68,52.73,98.663],[17.97,21.22,73.45,98.8]],[[22.41,27.75,63.59,98.674],[21.29,26.66,62.61,99.151],[20.43,24.97,66.72,99.41],[19.61,22.5,76.99,98.468]],[[21.38,28.35,54.48,98.659],[19.98,30.16,39.47,97.96],[18.93,24.82,57.79,98.601],[17.85,25.49,47.66,99.171]],[[17.28,25.25,45.41,99.283],[15.72,20.09,63.93,100.291],[14.25,20.33,51.7,99.63],[12.84,15.01,78.73,99.65]],[[12.13,15.45,68.48,99.184],[10.27,12.82,73.51,99.254],[8.76,12.76,59.08,100.211],[7.25,10.73,61.62,99.822]],[[6.46,7.92,81.67,99.482],[4.01,4.36,94.93,99.767],[2.22,2.86,89.98,100.389],[0.79,2.8,69.27,99.628]],[[0.69,1.72,83.54,97.637],[-0.57,-0.25,94.33,100.815],[-2.31,-1.83,90.85,99.875],[-4.17,-2.95,75.92,98.535]]]},{"id":"55","name":"Омская область","city":"Омск","lat":55.0,"lon":73.25,"months":[[[0.12,0.49,93.6,101.028],[-2.14,-1.55,89.03,100.59],[-3.89,-3.29,87.9,99.357],[-5.99,-5.71,93.4,100.42]],[[0.3,0.94,89.22,99.571],[-1.33,0.0,77.08,100.745],[-2.82,-2.17,87.44,100.793],[-5.05,-4.2,81.7,100.752]],[[3.63,6.08,67.25,101.06],[1.83,3.52,75.04,98.903],[0.9,1.94,83.47,99.216],[-0.23,0.8,83.59,100.644]],[[14.24,18.65,62.11,100.713],[12.08,21.09,32.63,101.969],[10.49,19.91,28.34,100.224],[8.74,14.46,46.28,99.287]],[[17.72,30.02,29.11,99.72],[16.3,27.9,29.15,100.966],[15.16,29.38,19.67,99.911],[13.94,25.2,26.98,99.9]],[[21.37,34.05,32.58,98.463],[20.05,33.3,29.15,99.781],[19.01,22.19,74.58,98.842],[17.96,22.86,62.65,98.961]],[[21.79,26.36,67.46,99.811],[20.83,34.32,29.43,99.68],[20.07,23.51,73.37,100.091],[19.32,21.86,79.31,98.617]],[[20.81,30.01,43.89,100.133],[19.87,25.72,58.81,99.312],[18.98,25.82,52.8,99.528],[18.02,19.65,85.77,99.192]],[[17.46,27.11,38.18,100.364],[15.5,21.92,51.16,100.147],[14.16,20.77,48.37,100.478],[12.72,21.33,35.99,100.188]],[[12.62,18.21,52.36,100.97],[10.65,14.79,60.1,101.213],[9.01,13.04,59.21,100.098],[7.57,14.3,36.81,101.743]],[[5.7,6.32,91.67,99.169],[3.91,4.31,94.08,99.413],[1.97,2.99,84.07,101.994],[0.55,0.86,94.75,99.114]],[[0.55,1.36,86.78,98.666],[-0.76,-0.64,97.68,99.348],[-2.38,-1.69,86.97,101.147],[-4.58,-3.9,85.57,100.87]]]},{"id":"56","name":"Оренбургская область","city":"Оренбург","lat":51.75,"lon":55.0,"months":[[[0.87,1.28,93.21,99.389],[-0.05,0.38,93.07,96.516],[-0.97,-0.77,96.41,97.381],[-2.15,-1.82,93.71,99.538]],[[1.11,1.63,91.46,99.987],[0.3,0.64,94.09,98.462],[-0.53,0.49,83.04,100.733],[-1.96,-1.24,86.83,100.133]],[[7.73,8.76,87.48,99.588],[4.27,8.7,48.17,100.359],[2.44,3.59,82.94,99.144],[1.21,2.11,85.68,99.127]],[[15.21,26.45,28.96,100.431],[13.7,25.99,22.97,100.194],[12.17,22.6,26.77,101.636],[10.67,15.13,57.81,100.346]],[[19.03,26.99,47.35,100.001],[17.56,22.89,59.46,101.003],[16.68,21.73,60.35,100.446],[15.54,20.14,62.24,100.14]],[[21.52,31.33,42.22,100.398],[20.32,27.21,53.78,99.794],[19.47,33.41,26.48,99.979],[18.61,22.74,67.92,99.545]],[[21.98,33.15,37.75,100.525],[21.18,31.13,41.32,100.186],[20.43,27.76,51.84,98.985],[19.66,29.84,38.99,99.116]],[[21.46,28.96,51.97,99.334],[20.23,33.47,29.31,100.384],[19.4,28.86,41.26,100.337],[18.61,19.57,91.48,100.32]],[[18.64,30.67,31.15,99.786],[16.69,21.68,60.76,100.634],[15.5,28.7,23.01,100.281],[14.33,19.56,56.98,99.607]],[[14.28,22.98,37.76,101.287],[12.07,14.38,76.99,98.844],[10.62,11.79,87.1,99.407],[9.24,11.31,77.04,100.701]],[[8.99,11.25,75.05,99.574],[6.64,7.68,86.62,100.594],[4.91,8.3,59.09,100.832],[3.3,3.79,92.73,100.263]],[[1.98,2.66,89.54,98.868],[0.71,1.12,93.17,98.85],[-0.07,0.54,90.23,99.51],[-1.11,-0.63,91.27,102.111]]]},{"id":"57","name":"Орловская область","city":"Орёл","lat":53.0,"lon":36.0,"months":[[[3.85,4.1,96.37,98.993],[2.0,2.39,93.9,97.824],[0.99,1.59,90.06,99.097],[0.31,0.91,89.82,99.08]],[[3.37,4.07,89.84,97.858],[2.07,3.49,78.89,98.998],[1.3,1.64,94.47,99.387],[0.67,0.85,96.88,97.433]],[[8.61,10.33,80.61,95.703],[6.35,11.77,44.09,99.872],[4.71,7.0,70.8,98.88],[3.1,3.53,93.53,98.095]],[[14.29,20.78,49.4,99.35],[12.61,15.23,74.7,98.846],[11.57,20.46,33.38,97.559],[10.33,17.43,40.06,99.845]],[[19.76,28.78,43.56,99.623],[18.11,23.22,61.39,99.953],[16.98,20.38,71.71,98.985],[15.8,26.33,32.79,98.742]],[[21.38,25.98,67.15,98.445],[20.31,28.43,48.06,99.327],[19.46,23.52,69.01,99.271],[18.48,25.03,53.8,99.355]],[[22.63,31.21,48.38,98.85],[21.53,30.25,46.69,99.299],[20.74,26.32,61.08,98.898],[19.84,25.35,60.69,98.552]],[[22.36,30.06,51.93,98.664],[20.72,25.5,65.5,99.28],[19.68,30.36,37.09,99.523],[18.61,27.31,43.66,99.422]],[[18.2,25.39,50.39,98.346],[17.01,24.22,48.89,99.144],[15.83,22.43,50.59,99.683],[14.71,19.97,57.28,99.341]],[[15.42,18.33,74.34,98.678],[13.53,13.67,98.51,96.564],[12.05,18.04,49.64,98.332],[10.72,14.09,66.55,99.958]],[[10.76,11.62,90.51,97.427],[8.74,9.34,92.77,99.636],[7.09,8.51,82.57,99.35],[5.48,6.97,80.58,99.256]],[[6.78,7.79,87.1,99.804],[4.35,4.88,92.51,97.934],[2.4,3.16,88.4,99.338],[1.16,1.18,99.63,98.355]]]},{"id":"58","name":"Пензенская область","city":"Пенза","lat":53.25,"lon":45.0,"months":[[[2.0,2.14,97.78,97.787],[0.76,1.45,88.65,98.558],[0.13,0.61,91.88,97.74],[-0.7,0.15,85.7,98.026]],[[2.01,2.58,91.05,98.897],[1.04,1.81,87.66,97.945],[0.34,0.66,94.62,98.502],[-0.56,-0.07,91.62,98.528]],[[7.42,15.11,30.95,100.716],[4.45,4.94,92.93,99.843],[2.59,2.79,96.82,98.382],[1.45,1.45,99.99,97.934]],[[15.2,20.91,55.17,98.524],[13.1,19.4,49.16,98.321],[11.61,19.94,35.84,98.923],[10.02,19.69,26.12,100.843]],[[19.09,24.32,61.59,99.526],[17.84,26.35,43.64,99.457],[16.81,26.82,36.28,98.332],[15.58,16.68,89.53,99.408]],[[21.64,26.91,63.5,98.828],[20.69,27.73,53.41,99.475],[19.77,32.74,29.87,98.513],[18.69,22.41,70.68,99.211]],[[22.73,27.67,65.99,99.323],[21.57,27.49,59.94,98.557],[20.71,26.91,57.77,98.9],[19.83,24.69,64.42,99.044]],[[21.73,32.64,38.56,99.547],[20.77,31.07,39.68,99.514],[19.87,28.44,45.58,99.433],[18.83,23.54,64.47,99.186]],[[18.25,27.21,42.06,99.841],[16.97,17.99,90.59,98.818],[15.73,24.67,38.91,100.112],[14.51,17.91,70.01,98.112]],[[14.47,17.19,75.27,98.155],[12.65,16.85,62.26,99.125],[11.27,12.79,83.9,99.19],[9.97,16.44,43.47,98.945]],[[9.7,11.6,79.25,98.799],[7.59,8.99,83.13,98.873],[5.8,6.2,94.61,98.918],[4.15,4.38,96.64,98.559]],[[4.49,4.74,96.41,99.06],[1.9,2.47,91.2,98.659],[0.95,1.2,95.79,99.659],[0.18,0.36,96.89,98.307]]]},{"id":"59","name":"Пермский край","city":"Пермь","lat":58.0,"lon":56.25,"months":[[[0.39,1.01,89.64,98.374],[-0.79,-0.45,94.04,98.713],[-2.04,-1.81,95.67,97.72],[-3.45,-3.07,92.43,95.519]],[[0.85,1.35,91.73,99.027],[-0.09,0.27,93.93,99.221],[-1.15,-0.6,90.09,99.578],[-2.66,-2.34,93.75,101.048]],[[4.58,8.58,52.64,100.485],[2.53,2.69,97.52,96.826],[1.34,4.16,60.14,98.642],[0.56,1.23,88.74,100.111]],[[12.95,19.41,47.88,99.335],[10.35,18.88,32.76,98.676],[8.47,9.2,91.12,99.702],[6.73,7.26,93.2,99.071]],[[18.21,20.5,80.62,99.467],[16.42,19.59,72.99,99.436],[15.02,21.76,49.11,98.497],[13.69,16.21,76.15,100.134]],[[21.86,25.77,71.48,99.079],[20.5,26.46,58.69,99.95],[19.26,19.77,95.51,99.127],[18.06,23.15,61.58,99.174]],[[22.78,26.35,74.1,98.998],[21.6,26.44,65.8,99.228],[20.71,27.06,56.82,99.521],[19.76,22.82,75.85,98.584]],[[22.03,33.99,35.35,99.841],[20.49,24.6,69.33,100.478],[19.16,25.46,55.72,99.523],[17.99,28.28,36.21,100.9]],[[17.17,19.47,79.9,100.548],[15.77,23.18,46.21,100.094],[14.51,14.77,97.41,100.059],[13.29,17.86,60.16,99.741]],[[12.27,12.98,92.41,99.287],[10.65,13.58,70.19,100.445],[9.12,12.24,67.26,98.74],[7.83,9.89,76.25,99.18]],[[7.19,8.39,85.19,99.236],[4.46,6.06,78.53,99.438],[2.28,3.07,87.92,98.764],[0.93,1.34,93.16,100.3]],[[1.53,1.81,95.43,98.87],[0.34,0.73,93.19,100.892],[-0.72,-0.08,88.69,101.437],[-2.32,-1.88,91.7,99.636]]]},{"id":"60","name":"Псковская область","city":"Псков","lat":57.75,"lon":28.25,"months":[[[6.08,7.06,87.34,97.854],[3.8,4.14,95.02,99.852],[2.48,3.42,85.76,99.698],[1.57,1.98,93.4,100.164]],[[4.99,5.87,88.02,98.156],[3.55,4.15,91.33,97.997],[2.63,3.4,88.34,100.28],[1.73,1.75,99.63,100.503]],[[8.31,14.88,39.32,101.5],[5.79,6.53,90.2,97.735],[4.53,5.05,92.66,99.657],[3.4,3.83,93.51,99.302]],[[14.3,18.8,61.53,100.901],[12.42,15.49,70.67,99.802],[10.78,17.14,44.79,101.618],[9.2,12.24,67.74,101.712]],[[19.78,26.0,56.59,100.578],[17.41,21.51,67.08,101.016],[15.63,19.17,69.65,100.159],[14.19,21.58,43.99,101.422]],[[21.43,26.49,64.2,101.041],[19.91,20.93,91.26,101.018],[18.72,29.1,36.71,101.374],[17.58,19.63,82.11,101.18]],[[22.48,28.51,59.84,100.443],[21.34,24.95,72.96,101.36],[20.3,25.48,62.69,101.126],[19.24,21.86,78.66,99.582]],[[21.88,30.05,49.08,101.512],[20.32,25.69,61.69,100.785],[19.06,22.92,69.97,100.243],[18.05,25.93,46.37,101.806]],[[18.38,22.09,70.36,101.254],[16.76,19.81,74.0,100.553],[15.58,16.9,87.45,100.159],[14.44,18.29,66.38,100.552]],[[14.29,16.71,77.33,100.48],[12.61,17.77,55.14,101.524],[11.49,16.27,56.14,103.049],[10.45,12.78,75.41,101.212]],[[9.63,10.38,91.17,99.691],[8.16,9.47,84.36,101.296],[7.19,7.89,91.13,100.006],[6.01,6.31,95.97,98.298]],[[7.81,9.49,80.12,99.775],[5.68,6.19,93.03,100.709],[4.33,5.23,87.23,100.394],[2.97,3.26,95.63,100.116]]]},{"id":"61","name":"Ростовская область","city":"Ростов-на-Дону","lat":47.25,"lon":39.75,"months":[[[7.12,10.52,62.03,100.765],[5.51,5.75,96.66,100.589],[4.21,4.85,90.76,101.091],[2.97,3.57,91.01,100.992]],[[9.33,14.02,54.45,99.998],[6.69,7.79,86.01,99.741],[5.07,7.63,67.96,100.57],[3.43,4.61,82.96,100.922]],[[11.6,14.36,72.69,98.7],[9.9,16.04,44.99,100.838],[8.33,11.06,69.81,100.223],[6.91,11.05,55.04,101.306]],[[16.59,24.96,42.42,101.152],[14.8,24.67,33.42,101.237],[13.64,17.65,64.33,101.256],[12.45,16.67,61.72,100.417]],[[20.58,27.84,52.09,100.79],[19.39,24.2,64.27,99.979],[18.38,24.52,55.71,100.493],[17.32,19.9,77.86,100.547]],[[22.93,28.32,63.6,100.182],[21.96,30.23,48.9,100.381],[21.06,33.36,33.13,100.328],[20.27,25.55,62.09,101.362]],[[24.02,30.9,56.94,99.881],[22.67,25.58,78.22,100.302],[21.82,23.74,84.78,100.437],[21.13,33.07,34.34,100.254]],[[23.2,36.49,32.45,100.623],[22.04,33.45,37.09,100.074],[21.26,32.71,36.04,100.472],[20.54,31.57,36.67,100.548]],[[21.44,29.41,49.69,100.44],[19.81,21.1,88.99,100.929],[18.56,23.56,62.31,100.918],[17.44,30.41,26.34,101.128]],[[18.02,20.64,78.0,99.943],[16.38,20.15,68.55,100.883],[15.08,23.2,41.66,100.682],[13.79,21.18,43.46,101.293]],[[13.32,16.77,68.27,100.886],[11.55,13.45,80.2,101.129],[9.96,12.46,73.6,99.646],[8.51,9.35,89.87,100.368]],[[9.12,9.83,91.57,99.706],[7.36,8.09,90.75,101.535],[5.87,6.58,90.47,101.691],[4.63,5.66,85.83,99.565]]]},{"id":"62","name":"Рязанская область","city":"Рязань","lat":54.75,"lon":39.75,"months":[[[2.95,3.81,87.42,97.518],[1.64,2.27,90.07,98.773],[0.93,1.31,93.81,98.165],[0.22,0.72,91.49,99.252]],[[2.93,4.18,81.99,98.346],[1.8,2.85,83.99,97.537],[1.15,1.95,87.07,99.791],[0.54,0.64,98.2,100.959]],[[8.29,16.99,27.27,100.843],[5.33,14.64,17.02,101.589],[3.73,6.96,59.16,99.455],[2.58,2.79,96.73,98.682]],[[14.34,23.51,35.6,101.465],[12.87,23.63,27.09,99.965],[11.57,15.08,66.3,99.823],[10.07,11.84,80.83,98.394]],[[19.3,30.55,34.71,98.999],[17.93,24.66,52.15,100.151],[16.82,19.89,74.0,99.841],[15.66,24.37,39.85,99.934]],[[21.75,28.44,55.96,100.211],[20.57,28.7,48.26,99.751],[19.53,25.76,56.54,98.888],[18.49,25.51,51.32,99.556]],[[23.13,28.61,63.18,100.695],[21.91,28.42,57.0,100.216],[21.0,25.58,66.85,99.274],[20.02,22.54,79.71,100.074]],[[22.4,30.62,49.52,100.171],[21.0,28.66,50.76,99.69],[19.81,28.87,43.39,100.193],[18.71,24.22,59.64,99.922]],[[18.66,22.84,67.6,100.521],[17.12,24.0,50.54,99.732],[15.95,21.18,58.57,100.053],[14.73,14.89,98.42,99.308]],[[15.05,21.25,51.97,99.716],[13.08,20.61,42.03,99.662],[11.64,20.15,34.33,101.637],[10.29,10.46,98.06,99.819]],[[9.95,11.48,83.1,98.842],[7.68,8.98,84.28,99.762],[6.03,6.75,90.5,100.004],[4.47,4.81,95.13,99.619]],[[5.93,6.5,92.48,98.965],[3.88,3.99,98.34,99.361],[1.98,3.88,72.41,98.907],[0.87,1.24,93.78,99.652]]]},{"id":"63","name":"Самарская область","city":"Самара","lat":53.25,"lon":50.0,"months":[[[1.63,2.73,83.12,98.506],[0.55,0.77,96.33,97.969],[-0.22,0.61,86.58,99.701],[-1.32,-0.6,87.1,101.06]],[[1.56,2.29,88.4,100.221],[0.84,1.36,91.3,99.102],[0.14,0.65,91.42,98.736],[-1.19,-0.31,84.83,96.941]],[[7.15,9.32,74.43,99.267],[3.79,6.52,64.38,101.094],[2.16,5.65,53.49,100.42],[1.22,2.49,80.04,100.538]],[[15.59,24.61,38.44,99.622],[13.52,22.12,37.27,100.212],[11.81,15.48,65.27,100.252],[10.07,13.55,64.75,101.244]],[[19.06,27.9,43.39,100.765],[17.97,25.8,46.83,99.878],[16.86,25.68,40.98,99.991],[15.65,26.36,31.43,100.954]],[[21.99,28.42,57.41,100.662],[21.04,29.7,46.31,100.368],[20.15,28.27,47.98,99.053],[19.17,25.7,54.42,100.249]],[[23.03,28.82,61.54,100.327],[22.0,25.5,74.04,100.101],[21.19,23.99,78.33,99.935],[20.35,26.57,57.13,100.434]],[[21.9,26.5,67.33,99.951],[20.96,33.46,32.39,100.379],[20.14,29.78,41.41,100.21],[19.15,24.14,62.99,99.977]],[[18.82,25.99,50.97,99.591],[17.25,18.36,89.84,99.373],[15.89,22.07,52.83,100.872],[14.77,18.18,69.87,100.637]],[[14.51,16.11,84.57,101.397],[12.43,16.33,64.13,99.948],[10.82,13.0,77.2,100.426],[9.59,11.3,80.93,100.271]],[[9.88,9.9,99.73,99.707],[6.92,8.06,85.58,100.55],[5.18,6.8,78.9,99.582],[3.71,5.13,80.14,100.226]],[[2.87,2.96,98.51,101.024],[1.21,1.66,92.67,99.746],[0.48,0.81,94.45,98.385],[-0.33,0.11,92.44,99.688]]]},{"id":"64","name":"Саратовская область","city":"Саратов","lat":51.5,"lon":46.0,"months":[[[3.1,3.4,95.33,100.847],[1.22,1.27,99.17,100.817],[0.5,0.76,95.7,98.296],[-0.28,0.28,90.69,99.434]],[[2.19,2.78,90.91,98.941],[1.29,1.59,95.0,100.067],[0.6,1.32,88.08,99.947],[-0.27,0.11,93.46,100.06]],[[8.23,14.52,41.5,99.368],[5.66,9.71,54.34,99.376],[3.41,3.94,92.21,99.706],[1.96,3.37,78.83,99.727]],[[15.43,22.08,49.86,99.665],[13.21,17.33,63.18,100.769],[11.69,15.92,60.84,100.192],[10.29,16.56,45.03,99.605]],[[19.12,25.37,55.86,100.508],[18.11,26.17,45.79,100.323],[17.05,29.22,28.4,100.735],[15.97,17.89,82.47,100.37]],[[22.1,29.84,51.39,100.187],[21.09,36.81,23.93,99.895],[20.27,25.91,60.2,100.243],[19.4,21.85,80.0,99.657]],[[22.66,29.97,53.79,100.161],[21.73,31.41,42.98,99.813],[21.07,28.15,53.39,101.025],[20.36,30.03,41.5,100.278]],[[22.1,27.17,64.81,99.572],[21.26,28.65,52.28,99.387],[20.51,23.33,77.77,100.56],[19.68,25.98,56.28,99.043]],[[18.97,25.02,56.8,100.305],[17.33,26.3,40.73,100.925],[16.38,27.96,29.22,101.704],[15.3,25.72,32.05,100.74]],[[15.24,16.98,83.66,99.199],[13.37,14.83,85.46,98.841],[12.02,19.84,38.39,102.001],[10.74,14.03,67.08,101.094]],[[10.64,11.98,85.33,99.238],[8.38,9.26,89.29,100.972],[6.63,7.03,94.63,100.988],[5.04,5.29,96.52,98.904]],[[4.91,5.19,96.03,100.811],[2.35,2.98,90.29,100.278],[1.4,1.85,92.65,100.313],[0.55,1.22,88.91,100.787]]]},{"id":"65","name":"Сахалинская область","city":"Южно-Сахалинск","lat":47.0,"lon":142.75,"months":[[[-0.68,-0.46,96.16,95.634],[-2.27,-2.2,98.64,98.008],[-3.73,-3.16,88.57,97.359],[-5.4,-3.69,65.02,98.498]],[[0.97,1.98,84.03,98.422],[-1.04,1.94,55.91,98.808],[-3.19,-2.86,93.43,97.657],[-4.88,-4.88,100.0,99.045]],[[3.76,5.1,81.48,97.276],[2.02,3.75,74.82,97.679],[0.7,2.4,73.71,98.291],[-0.58,2.49,56.11,98.651]],[[10.92,13.61,72.93,98.03],[8.66,11.77,66.9,99.014],[6.85,11.1,54.84,97.421],[5.09,10.51,41.96,98.606]],[[15.36,20.56,58.49,97.997],[13.58,21.97,38.76,98.359],[12.22,19.09,44.67,98.283],[10.86,14.38,65.84,97.861]],[[19.29,24.56,61.56,98.845],[17.36,24.37,50.44,97.956],[15.98,18.64,76.67,98.124],[14.74,16.8,80.76,98.412]],[[21.87,24.38,80.72,98.4],[20.47,22.17,86.04,98.186],[19.45,19.85,96.47,98.023],[18.4,20.79,79.95,98.62]],[[22.86,26.98,70.93,97.742],[21.45,26.89,62.43,98.098],[20.55,22.61,83.42,98.599],[19.49,20.95,87.59,97.982]],[[20.13,21.72,86.84,98.443],[18.57,19.71,90.02,98.203],[17.32,19.24,83.12,98.777],[16.23,16.61,96.3,99.236]],[[14.24,16.23,81.02,99.297],[12.81,13.78,89.93,98.808],[11.65,17.6,49.28,98.542],[10.37,11.43,88.12,98.334]],[[9.68,10.51,90.42,98.531],[7.48,7.68,97.35,98.614],[5.42,6.36,87.57,96.939],[3.4,3.66,96.1,97.384]],[[2.82,3.75,86.22,98.415],[0.54,0.74,96.63,96.822],[-1.26,1.66,56.08,98.943],[-3.1,-2.71,92.39,99.339]]]},{"id":"66","name":"Свердловская область","city":"Екатеринбург","lat":56.75,"lon":60.5,"months":[[[0.28,1.44,81.46,96.579],[-1.74,-1.22,90.63,95.6],[-3.26,-3.06,96.11,96.732],[-4.8,-4.2,87.43,96.705]],[[0.93,1.95,84.0,97.038],[-0.57,0.13,88.05,98.802],[-1.98,-0.82,79.56,97.297],[-3.7,-2.95,85.22,97.361]],[[4.53,5.67,84.64,97.415],[2.66,4.27,76.85,99.409],[1.32,1.92,90.48,97.069],[0.29,1.19,85.19,98.031]],[[13.13,24.84,24.41,98.441],[10.87,17.41,44.6,98.34],[9.1,12.85,62.0,98.034],[7.42,8.64,85.15,97.381]],[[17.59,24.0,53.82,98.056],[15.92,22.3,52.2,97.82],[14.69,17.52,74.44,98.499],[13.36,26.72,19.65,97.842]],[[21.18,27.64,56.93,97.283],[19.9,22.92,76.23,98.179],[18.53,28.01,40.58,97.923],[17.49,20.9,72.2,97.203]],[[21.54,25.93,68.56,97.44],[20.68,32.58,34.49,96.837],[19.88,25.64,59.51,97.535],[18.97,21.79,77.25,97.782]],[[21.28,30.11,46.1,98.438],[19.93,25.09,62.82,98.047],[18.75,20.19,87.59,98.668],[17.56,21.62,67.71,98.023]],[[17.38,24.55,49.71,97.536],[15.47,18.43,74.01,98.549],[13.97,20.47,49.39,96.798],[12.65,18.28,52.86,97.437]],[[12.26,16.72,59.92,99.004],[10.31,12.58,76.18,97.874],[8.77,13.88,50.76,98.689],[7.33,8.76,82.6,98.961]],[[5.76,6.15,94.74,97.566],[3.85,5.01,83.87,98.143],[2.07,4.02,72.11,96.796],[0.63,1.49,85.93,98.753]],[[0.72,1.73,83.7,99.027],[-0.54,0.16,88.17,97.654],[-1.77,-1.13,88.43,99.035],[-3.4,-2.57,83.93,98.445]]]},{"id":"67","name":"Смоленская область","city":"Смоленск","lat":54.75,"lon":32.0,"months":[[[4.34,4.7,94.99,97.744],[2.41,3.18,88.33,97.306],[1.48,1.95,92.43,98.565],[0.6,0.8,96.73,96.425]],[[4.07,5.53,80.0,98.641],[2.41,2.95,91.7,99.18],[1.55,1.72,97.11,97.687],[0.83,1.3,92.27,96.792]],[[8.3,13.93,46.28,98.929],[6.2,9.05,66.53,99.298],[4.6,5.3,90.31,98.219],[3.15,3.99,87.74,97.99]],[[14.19,21.46,44.87,100.183],[12.43,16.45,63.48,98.473],[11.15,20.05,32.13,99.509],[9.75,10.34,93.24,97.454]],[[19.79,21.98,82.16,98.789],[17.92,22.43,65.02,99.047],[16.5,18.7,80.59,98.377],[15.12,18.75,68.62,99.553]],[[21.31,27.34,59.11,98.69],[20.11,25.06,64.13,99.006],[19.15,21.02,84.28,98.766],[18.05,22.93,62.97,98.077]],[[22.52,30.55,50.53,99.704],[21.27,25.26,70.74,98.144],[20.18,23.09,77.12,98.932],[19.24,20.34,90.48,98.354]],[[21.54,33.34,35.37,99.375],[20.5,28.28,49.79,99.328],[19.52,28.06,45.37,99.46],[18.3,22.05,70.24,99.398]],[[18.64,23.31,64.5,100.019],[16.86,22.51,57.23,98.742],[15.51,15.69,98.2,98.948],[14.39,20.12,53.95,99.43]],[[14.71,18.03,70.69,98.814],[13.07,14.78,83.08,97.862],[11.59,11.74,98.31,98.876],[10.32,10.4,99.07,97.334]],[[10.55,10.67,98.64,99.152],[8.18,9.23,87.44,98.864],[6.68,7.42,90.47,99.324],[5.51,6.23,90.32,98.421]],[[7.38,7.62,96.86,97.419],[4.91,5.21,95.8,98.157],[2.98,3.09,98.33,99.077],[1.52,1.53,99.92,98.878]]]},{"id":"68","name":"Тамбовская область","city":"Тамбов","lat":52.75,"lon":41.5,"months":[[[3.0,3.32,95.04,99.005],[1.39,2.03,89.73,98.159],[0.7,0.83,97.83,98.881],[0.08,1.35,79.41,97.925]],[[3.2,4.1,86.97,98.019],[1.76,2.29,91.71,98.869],[1.0,1.44,92.75,99.387],[0.34,0.45,98.05,99.645]],[[8.53,16.44,31.98,100.855],[6.14,6.65,93.26,99.624],[4.07,4.98,87.21,97.687],[2.65,4.08,79.13,99.108]],[[14.84,18.16,70.75,99.279],[13.07,23.03,30.57,100.089],[11.84,20.33,35.36,99.309],[10.56,16.06,50.67,98.812]],[[19.3,24.9,59.59,100.211],[18.0,25.54,48.33,99.256],[16.91,22.65,56.52,100.555],[15.78,24.2,41.5,99.1]],[[22.02,30.52,48.07,99.601],[20.88,26.21,62.44,99.826],[19.85,23.97,68.92,99.741],[18.84,28.0,41.78,100.598]],[[22.68,29.34,57.01,99.576],[21.76,30.83,45.5,99.304],[20.88,28.96,48.85,99.015],[19.98,23.19,74.89,99.69]],[[22.01,28.25,58.43,100.041],[20.76,29.89,44.2,99.317],[19.83,28.8,43.83,99.833],[18.87,25.25,55.02,99.449]],[[18.29,28.98,35.27,99.94],[17.11,26.2,40.11,99.792],[16.05,25.7,36.36,99.975],[14.94,22.22,46.0,99.086]],[[15.35,22.26,48.33,100.104],[13.45,14.5,89.29,99.162],[12.03,13.71,82.51,101.013],[10.64,11.72,88.05,98.341]],[[10.36,10.82,94.69,98.679],[8.41,8.66,96.87,98.808],[6.66,7.52,88.92,99.224],[4.97,5.45,93.27,100.848]],[[5.97,6.71,90.2,99.575],[3.5,4.26,88.81,100.985],[1.9,2.2,95.18,99.368],[0.76,0.83,98.71,99.118]]]},{"id":"69","name":"Тверская область","city":"Тверь","lat":56.75,"lon":36.0,"months":[[[3.71,5.28,78.22,100.589],[1.97,3.26,80.55,99.189],[1.13,1.63,91.97,98.418],[0.3,0.35,99.16,99.909]],[[3.33,4.8,79.54,97.188],[2.07,3.36,80.86,97.465],[1.26,2.02,87.8,98.69],[0.58,0.97,93.42,100.739]],[[7.7,16.95,23.43,100.303],[5.47,10.61,44.38,100.536],[3.83,5.86,72.68,99.203],[2.56,2.88,94.99,97.901]],[[14.28,25.92,26.26,99.715],[12.17,20.12,38.23,100.753],[10.86,12.58,81.58,99.546],[9.32,16.44,37.96,100.652]],[[19.9,23.85,69.96,100.077],[17.71,27.04,39.89,99.712],[16.28,22.8,51.52,99.815],[14.77,23.11,40.13,101.131]],[[21.72,26.41,66.71,100.154],[20.44,21.97,87.32,99.668],[19.24,29.2,39.18,99.797],[17.88,25.06,49.86,99.771]],[[22.87,32.21,45.47,99.787],[21.31,27.69,57.08,100.686],[20.34,23.05,78.52,99.098],[19.44,20.61,89.92,99.011]],[[22.24,31.95,43.42,99.655],[20.47,26.87,56.33,99.947],[19.21,26.07,52.91,99.719],[18.07,25.99,46.38,100.676]],[[18.55,19.86,88.54,99.671],[16.73,23.43,51.06,100.019],[15.56,21.08,56.67,98.802],[14.23,16.02,82.88,98.252]],[[14.22,21.51,44.64,101.161],[12.27,13.92,83.1,99.884],[11.0,13.48,74.53,100.098],[9.8,13.65,61.55,100.521]],[[9.25,10.26,88.37,97.708],[7.28,7.64,95.36,98.749],[5.86,6.56,90.56,102.292],[4.57,5.17,91.51,100.32]],[[6.66,8.32,79.63,98.651],[4.36,4.89,92.41,98.776],[2.44,2.86,93.5,98.939],[1.28,2.19,85.6,100.036]]]},{"id":"70","name":"Томская область","city":"Томск","lat":56.5,"lon":85.0,"months":[[[-0.57,0.16,87.51,99.769],[-2.5,-1.12,74.95,100.315],[-4.11,-2.92,76.23,100.319],[-6.11,-5.53,86.54,99.851]],[[0.12,0.96,85.98,98.058],[-1.52,-0.93,89.35,99.289],[-3.15,-2.78,92.45,100.888],[-4.8,-3.31,69.9,100.04]],[[4.19,6.8,66.68,98.424],[2.49,4.27,74.36,99.528],[1.29,3.08,72.9,100.087],[0.21,0.54,94.22,98.886]],[[12.91,20.33,42.5,98.963],[10.61,19.33,31.88,100.375],[8.44,13.14,53.07,99.982],[6.27,9.74,60.58,98.883]],[[18.76,31.43,29.28,99.786],[16.76,27.36,33.6,100.133],[15.19,24.54,36.35,100.272],[13.58,20.79,44.48,99.577]],[[20.9,28.97,48.94,98.812],[19.84,29.56,40.9,99.313],[18.96,24.69,58.71,98.696],[17.95,19.39,87.25,99.72]],[[22.26,29.27,55.06,98.208],[21.35,23.47,83.15,99.307],[20.48,26.8,56.92,98.706],[19.54,21.7,82.18,98.608]],[[21.72,24.95,75.77,98.747],[19.96,26.99,52.92,98.677],[18.79,27.05,45.74,99.809],[17.62,22.85,60.41,98.802]],[[17.36,23.21,56.5,99.217],[15.44,22.18,49.39,99.433],[13.91,15.43,85.08,99.252],[12.49,19.15,45.93,100.002]],[[11.67,17.56,49.29,100.63],[10.02,10.54,93.92,99.303],[8.38,10.25,78.49,99.374],[6.66,7.27,92.07,99.649]],[[5.93,6.6,91.1,98.945],[3.32,3.86,91.95,99.57],[1.59,1.67,98.7,100.945],[0.32,2.67,64.4,98.421]],[[0.43,1.12,88.56,98.694],[-1.34,-0.13,79.17,99.508],[-2.73,-2.2,89.77,100.618],[-4.57,-4.14,90.64,100.223]]]},{"id":"71","name":"Тульская область","city":"Тула","lat":54.25,"lon":37.5,"months":[[[2.91,3.54,90.66,97.076],[1.48,1.63,97.62,98.011],[0.74,0.89,97.36,98.916],[0.05,0.44,93.21,99.654]],[[2.59,2.79,96.92,96.097],[1.61,2.41,87.51,98.824],[0.94,1.12,96.98,99.095],[0.35,1.41,82.66,98.17]],[[7.88,14.78,36.8,99.794],[5.71,10.62,47.28,98.471],[3.78,8.73,43.0,99.256],[2.52,3.06,91.64,98.14]],[[14.08,22.43,39.82,97.555],[12.6,21.45,34.96,98.972],[11.26,15.45,60.83,98.911],[9.81,13.76,61.08,98.575]],[[19.54,27.2,49.39,99.195],[17.93,26.39,44.07,98.78],[16.73,28.12,31.14,97.89],[15.5,27.78,26.3,98.117]],[[21.41,27.16,60.66,99.092],[20.3,22.37,83.2,99.342],[19.23,27.57,45.84,99.98],[18.08,23.81,57.99,98.466]],[[22.66,33.64,39.33,99.034],[21.48,24.88,74.55,98.984],[20.56,25.44,64.88,98.56],[19.62,21.73,82.61,99.19]],[[21.99,35.07,31.96,99.442],[20.55,22.13,86.91,99.27],[19.46,25.59,56.96,99.235],[18.33,28.02,39.24,99.671]],[[18.24,26.47,45.51,98.228],[16.83,25.12,43.37,99.712],[15.58,15.67,99.17,98.927],[14.41,16.82,77.61,98.846]],[[14.88,18.48,68.83,98.135],[13.04,19.46,48.13,99.762],[11.46,17.27,49.77,99.303],[10.15,11.92,80.83,98.741]],[[9.91,11.73,80.24,97.447],[7.69,8.6,88.94,98.058],[6.19,6.34,98.01,97.933],[4.68,4.95,96.09,100.838]],[[6.13,6.79,91.33,98.98],[3.79,4.13,95.07,97.671],[1.93,2.02,98.59,98.222],[0.76,0.93,97.25,98.61]]]},{"id":"72","name":"Тюменская область","city":"Тюмень","lat":57.25,"lon":65.5,"months":[[[0.31,1.22,84.74,100.691],[-1.94,-0.98,82.88,97.644],[-3.66,-2.77,82.16,100.095],[-5.76,-5.59,95.99,99.811]],[[1.13,2.84,73.8,99.945],[-0.38,0.3,88.68,100.255],[-2.35,-1.45,83.4,98.885],[-4.32,-3.68,86.44,101.237]],[[4.21,5.0,88.8,101.652],[2.45,3.91,78.38,100.5],[1.42,2.71,79.92,100.154],[0.34,0.43,98.48,96.727]],[[14.17,18.91,59.95,99.876],[11.75,15.81,61.92,102.226],[9.83,14.31,56.47,101.126],[8.05,13.48,46.82,100.575]],[[19.18,28.86,40.16,99.998],[17.04,25.33,43.37,101.189],[15.62,22.92,46.52,100.477],[14.19,26.1,24.95,100.555]],[[22.48,25.91,74.76,100.012],[20.85,25.79,64.57,100.176],[19.76,24.06,67.65,99.772],[18.58,19.98,87.75,100.298]],[[22.82,27.54,67.21,100.4],[21.84,27.89,59.3,100.059],[21.0,25.77,65.73,99.478],[20.04,28.48,46.21,100.486]],[[22.13,29.29,54.05,100.302],[20.88,27.33,56.4,100.353],[19.59,21.25,85.99,100.56],[18.46,27.62,41.52,99.571]],[[18.24,27.89,39.09,100.6],[16.08,22.17,53.62,100.375],[14.63,19.45,59.72,101.396],[13.13,15.64,75.9,100.282]],[[12.73,15.98,69.18,102.388],[11.01,11.51,94.42,100.071],[9.23,17.28,32.71,100.207],[7.79,14.17,39.67,100.983]],[[5.52,6.55,86.29,99.538],[3.74,4.9,83.66,98.78],[2.08,2.46,93.96,100.348],[0.63,1.07,92.57,100.188]],[[1.31,2.46,81.85,101.177],[-0.29,0.22,91.53,99.222],[-2.13,-1.03,80.14,100.667],[-3.87,-2.37,71.24,98.682]]]},{"id":"73","name":"Ульяновская область","city":"Ульяновск","lat":54.25,"lon":48.5,"months":[[[1.78,2.74,85.15,98.133],[0.74,1.61,85.77,99.658],[-0.04,0.32,94.03,100.741],[-1.22,-0.48,87.0,98.515]],[[1.83,2.94,83.08,98.354],[0.94,1.56,89.86,98.524],[0.18,2.43,65.06,100.365],[-0.89,-0.27,89.31,98.21]],[[6.23,10.7,51.2,101.354],[3.4,5.91,66.39,100.783],[2.13,2.42,95.25,100.926],[1.18,1.96,87.5,99.389]],[[14.39,20.2,53.44,99.659],[12.22,19.98,39.59,99.697],[10.36,12.46,77.78,98.802],[8.79,15.26,40.99,100.792]],[[19.02,28.29,41.64,100.206],[17.64,23.55,56.35,100.17],[16.63,20.99,64.69,101.071],[15.5,23.14,44.8,99.681]],[[22.26,28.99,56.12,100.723],[21.11,26.28,63.48,99.879],[20.21,23.19,76.56,100.315],[19.2,24.16,63.22,100.329]],[[22.87,33.26,41.37,100.874],[22.04,27.9,60.45,100.06],[21.3,23.52,82.39,99.894],[20.54,25.12,66.52,99.397]],[[22.11,33.72,36.43,100.596],[21.25,30.3,44.93,100.165],[20.41,25.61,62.68,100.526],[19.44,26.48,52.07,100.823]],[[18.71,24.18,59.87,99.549],[17.17,25.39,43.8,101.172],[15.99,23.19,47.54,100.172],[14.9,18.64,67.63,99.702]],[[13.73,18.67,58.06,100.291],[12.05,15.92,63.82,101.08],[10.75,15.75,54.24,99.048],[9.6,12.18,72.3,101.179]],[[9.07,9.99,89.18,99.528],[6.63,7.29,91.33,100.505],[4.87,5.31,93.85,100.629],[3.4,4.57,83.06,100.592]],[[3.06,3.25,97.13,99.8],[1.54,2.54,84.4,99.445],[0.69,1.47,87.15,100.204],[-0.2,0.6,86.77,102.274]]]},{"id":"74","name":"Челябинская область","city":"Челябинск","lat":55.25,"lon":61.5,"months":[[[0.25,1.6,78.14,98.946],[-2.18,-1.17,81.8,97.602],[-3.63,-2.44,77.16,97.377],[-5.36,-4.67,84.77,99.627]],[[0.92,2.05,82.17,97.662],[-0.59,0.92,76.25,97.485],[-2.16,-1.21,82.59,99.605],[-4.21,-3.74,90.05,99.622]],[[5.32,10.64,43.16,99.057],[2.6,4.67,70.97,98.618],[1.45,2.47,83.95,99.117],[0.3,0.44,97.55,98.268]],[[13.76,24.85,27.63,98.616],[11.91,20.96,33.0,98.51],[10.33,18.61,33.68,99.672],[8.6,18.55,22.57,98.895]],[[18.47,31.13,29.24,98.124],[16.51,29.12,26.45,99.548],[15.27,27.12,27.12,99.311],[13.98,23.05,36.2,98.585]],[[21.27,32.72,36.2,99.723],[20.08,28.19,47.95,98.789],[18.95,24.56,59.53,97.631],[17.98,28.79,34.75,98.303]],[[21.96,28.57,56.67,98.966],[21.09,27.18,58.62,98.639],[20.31,25.08,65.27,99.021],[19.29,23.74,66.43,99.067]],[[21.54,25.72,69.73,98.444],[20.44,27.97,50.86,99.493],[19.31,27.08,48.76,98.316],[18.3,20.52,81.18,99.407]],[[17.74,27.72,37.47,98.631],[16.15,22.25,53.86,99.015],[14.78,16.21,86.3,98.375],[13.35,14.22,91.1,100.082]],[[12.96,20.15,43.73,99.515],[11.08,15.73,57.06,99.952],[9.37,14.43,52.1,98.361],[7.93,9.72,79.06,98.908]],[[5.98,7.27,83.52,97.984],[4.21,4.86,90.86,97.219],[2.62,3.63,84.94,99.967],[1.14,1.99,86.44,96.996]],[[0.98,2.16,81.26,99.294],[-0.48,0.38,85.63,100.03],[-1.86,-1.18,87.42,100.235],[-3.76,-3.44,93.35,99.622]]]},{"id":"75","name":"Забайкальский край","city":"Чита","lat":52.0,"lon":113.5,"months":[[[-8.32,-7.66,83.87,90.002],[-11.98,-11.37,80.82,90.767],[-14.56,-13.32,56.13,90.411],[-16.67,-16.4,87.92,92.431]],[[-3.46,0.56,39.24,91.117],[-5.92,-3.95,61.59,90.198],[-7.89,-5.27,44.77,91.858],[-10.0,-9.18,78.12,89.776]],[[3.84,9.28,41.41,91.307],[1.11,6.96,31.97,91.052],[-1.06,3.92,37.19,91.296],[-2.63,2.73,28.78,91.001]],[[9.66,21.72,19.08,90.675],[7.3,19.83,12.21,91.65],[5.42,13.91,25.41,90.424],[3.75,10.54,31.64,90.723]],[[14.72,22.96,42.45,91.094],[12.87,26.06,21.01,91.2],[11.26,22.69,24.18,90.797],[9.92,14.53,57.44,91.178]],[[19.16,24.38,62.67,90.667],[17.8,20.31,79.39,90.375],[16.75,26.93,37.09,90.023],[15.85,18.23,79.36,90.814]],[[20.8,24.2,74.78,90.842],[19.66,25.17,61.49,90.42],[18.81,28.81,40.03,90.906],[17.99,23.4,60.67,90.695]],[[19.86,27.88,49.33,90.196],[18.64,25.19,55.09,90.784],[17.75,28.79,35.06,90.644],[16.82,21.16,66.12,91.024]],[[16.0,19.27,72.79,91.317],[14.17,22.27,42.31,91.6],[12.88,16.94,64.81,89.971],[11.36,17.76,47.81,90.493]],[[8.94,18.3,28.37,90.561],[6.27,11.98,44.09,91.15],[4.5,10.13,41.26,91.253],[2.77,11.64,16.32,91.57]],[[1.06,5.11,48.12,91.052],[-1.32,0.47,72.13,90.559],[-3.19,-1.19,65.8,91.61],[-5.09,-3.01,61.33,90.501]],[[-6.58,-5.02,67.19,91.546],[-9.11,-7.77,67.05,90.93],[-11.3,-10.65,80.7,90.202],[-13.78,-13.27,81.58,92.008]]]},{"id":"76","name":"Ярославская область","city":"Ярославль","lat":57.75,"lon":40.0,"months":[[[2.83,3.61,88.17,100.619],[1.22,1.74,91.65,99.756],[0.58,0.85,95.42,98.155],[-0.24,0.29,91.08,99.233]],[[2.47,4.07,76.9,98.503],[1.47,1.77,95.13,96.902],[0.78,0.89,98.24,97.243],[0.04,0.96,84.47,100.925]],[[6.95,11.35,53.14,100.609],[4.26,9.6,40.43,100.167],[2.87,3.56,89.58,99.218],[1.78,3.76,70.98,99.797]],[[14.37,20.39,51.99,100.565],[12.3,20.05,39.57,100.349],[10.52,19.95,28.12,101.029],[8.7,10.62,78.28,99.705]],[[19.91,24.07,68.64,99.702],[17.82,24.14,54.23,100.177],[16.18,24.82,40.65,101.299],[14.63,16.93,78.69,99.403]],[[22.15,28.24,59.36,100.115],[20.71,26.97,57.3,100.054],[19.52,30.13,36.9,100.904],[18.08,18.5,96.13,99.186]],[[23.29,33.94,40.95,100.119],[21.83,26.27,68.19,100.014],[20.7,28.05,51.89,99.804],[19.66,22.49,77.33,99.811]],[[22.9,29.44,57.66,99.999],[20.62,24.62,70.06,99.882],[19.26,20.73,87.35,100.77],[18.08,21.01,75.78,100.153]],[[19.0,20.54,86.75,100.897],[16.84,17.58,93.08,100.829],[15.46,16.23,92.55,98.385],[14.05,17.37,69.99,100.144]],[[14.04,17.43,69.45,100.248],[11.75,14.23,75.19,99.986],[10.27,11.57,85.56,99.935],[9.08,9.33,96.98,99.675]],[[8.79,9.68,89.46,98.923],[6.43,7.16,90.53,99.977],[5.03,5.56,92.56,100.75],[3.48,4.07,91.26,99.732]],[[5.95,6.91,87.46,98.469],[3.37,4.08,89.53,100.408],[1.5,2.25,88.01,100.845],[0.59,1.62,83.24,100.058]]]},{"id":"77","name":"Москва","city":"Москва","lat":55.75,"lon":37.5,"months":[[[3.28,3.53,96.19,96.918],[1.67,2.41,88.36,99.466],[0.94,1.93,84.31,97.026],[0.18,0.64,92.21,98.482]],[[2.82,3.17,94.54,99.879],[1.9,2.24,94.6,99.792],[1.13,1.56,93.02,96.526],[0.49,0.94,92.35,99.001]],[[7.92,14.99,35.67,100.672],[5.25,9.43,52.48,99.5],[3.71,5.4,76.78,99.5],[2.5,3.76,81.46,97.995]],[[14.24,19.74,55.15,99.59],[12.53,17.35,57.78,98.965],[11.04,13.98,70.56,99.484],[9.67,10.4,91.45,99.393]],[[19.58,22.83,74.41,99.295],[17.88,29.35,31.84,100.911],[16.55,20.15,70.07,98.487],[15.21,22.26,47.38,100.198]],[[21.69,26.75,64.62,99.524],[20.37,27.15,54.39,99.596],[19.27,28.86,40.71,99.62],[18.07,27.29,40.74,99.973]],[[22.87,25.08,83.16,99.704],[21.47,29.48,49.65,99.695],[20.57,25.26,65.94,99.263],[19.62,23.28,71.72,98.955]],[[22.13,32.72,40.09,99.459],[20.63,27.93,52.14,99.209],[19.48,31.33,32.71,100.23],[18.37,24.14,57.78,100.251]],[[18.41,20.82,79.79,100.122],[16.73,19.33,77.45,99.752],[15.6,21.46,54.65,98.701],[14.38,21.09,48.45,98.51]],[[14.69,15.99,87.44,98.054],[12.72,13.38,93.07,99.817],[11.26,11.68,95.29,99.98],[10.0,11.06,88.03,99.679]],[[9.67,10.3,92.67,97.992],[7.45,7.86,94.78,98.697],[5.92,6.15,96.9,100.362],[4.3,5.7,81.01,99.181]],[[6.53,7.15,91.96,98.898],[3.9,5.03,84.06,99.214],[2.1,2.72,90.34,99.27],[0.96,1.51,90.94,97.855]]]},{"id":"78","name":"Санкт-Петербург","city":"Санкт-Петербург","lat":60.0,"lon":30.25,"months":[[[3.52,4.05,92.14,99.66],[2.45,3.4,85.42,101.703],[1.64,1.84,96.76,101.213],[0.8,1.38,90.49,97.726]],[[3.37,3.77,94.05,98.315],[2.36,2.62,95.86,100.587],[1.51,2.0,92.1,98.801],[0.79,1.5,88.33,99.782]],[[5.96,8.32,70.84,101.981],[3.89,5.34,79.6,102.093],[2.79,3.76,85.46,100.823],[1.9,2.34,92.97,99.381]],[[13.01,17.46,60.46,101.414],[10.33,11.6,85.92,100.341],[8.59,10.61,77.11,100.361],[7.02,11.7,50.72,101.154]],[[18.51,26.99,44.16,101.842],[15.39,22.64,46.29,101.812],[13.72,18.97,55.92,101.31],[12.21,17.89,51.06,102.506]],[[20.39,26.04,60.12,101.273],[18.78,21.37,78.58,100.724],[17.29,25.32,44.75,101.902],[15.79,26.85,30.25,101.316]],[[22.19,26.66,68.22,100.756],[20.79,22.85,83.37,101.1],[19.6,21.79,81.88,101.101],[18.39,27.94,39.53,101.418]],[[20.96,26.7,60.09,101.315],[19.03,19.66,94.37,101.168],[17.96,19.54,86.01,102.071],[16.94,20.94,67.39,101.161]],[[17.78,19.28,86.61,101.817],[15.92,17.37,86.37,101.375],[14.69,15.27,94.16,100.193],[13.64,16.55,72.93,100.721]],[[12.74,13.56,91.38,101.366],[11.36,13.07,81.98,100.492],[10.24,12.73,73.71,101.911],[9.26,10.21,88.75,101.465]],[[8.44,8.74,96.21,101.726],[7.16,7.93,90.2,98.473],[6.2,8.12,76.35,99.376],[5.23,5.37,98.05,99.275]],[[6.1,6.52,94.22,101.275],[4.39,4.76,94.6,101.004],[3.32,4.16,87.6,99.545],[2.23,2.25,99.64,102.519]]]},{"id":"79","name":"Еврейская автономная область","city":"Биробиджан","lat":48.75,"lon":133.0,"months":[[[-7.13,-5.01,53.12,100.495],[-9.85,-8.74,68.9,100.062],[-12.18,-11.6,80.35,100.212],[-14.13,-13.95,92.93,100.2]],[[-2.37,1.42,42.47,99.51],[-4.96,-1.04,32.2,99.925],[-7.06,-4.65,48.21,99.641],[-9.09,-7.57,60.69,99.221]],[[4.95,7.43,68.9,98.927],[2.5,8.12,34.47,99.372],[0.9,4.58,48.94,100.149],[-0.76,2.9,48.38,100.55]],[[12.86,25.27,21.34,99.543],[10.19,19.84,27.18,98.839],[8.46,11.07,71.27,99.405],[6.66,12.49,41.68,99.768]],[[18.05,28.67,35.52,98.49],[16.59,17.66,90.04,99.114],[15.28,15.5,97.81,98.505],[13.87,15.06,88.09,99.431]],[[23.86,28.12,70.55,99.058],[21.76,24.34,80.19,98.928],[20.66,28.13,51.46,98.455],[19.51,22.97,72.97,99.887]],[[25.09,31.53,59.9,99.077],[23.99,28.43,69.62,99.433],[23.14,27.85,67.58,99.344],[22.25,24.88,79.98,98.94]],[[24.92,32.17,55.97,99.404],[23.51,24.97,88.72,99.093],[22.44,28.2,61.3,99.565],[21.25,25.84,67.01,99.449]],[[21.0,24.94,70.76,99.651],[19.08,21.59,79.35,99.873],[17.72,20.27,78.36,99.375],[16.23,16.58,96.63,99.245]],[[13.46,15.04,84.34,99.409],[10.89,12.13,86.43,100.198],[9.11,9.42,96.26,99.014],[7.39,11.37,57.54,99.084]],[[4.14,6.59,68.14,100.14],[1.81,5.67,48.87,100.695],[0.06,0.29,95.9,98.884],[-1.69,-1.62,98.68,100.164]],[[-4.93,-4.46,89.73,100.533],[-8.71,-7.69,73.29,99.631],[-10.97,-9.69,61.87,100.251],[-13.0,-13.0,100.0,101.058]]]},{"id":"83","name":"Ненецкий автономный округ","city":"Нарьян-Мар","lat":67.75,"lon":53.0,"months":[[[-0.24,0.17,93.04,101.724],[-1.69,-1.53,96.97,101.919],[-3.39,-3.06,93.48,99.088],[-5.22,-4.69,88.11,101.523]],[[0.47,0.72,95.76,100.315],[-0.98,-0.56,92.52,99.973],[-2.36,-2.09,94.59,100.971],[-4.11,-3.7,91.57,99.452]],[[1.3,1.99,88.83,102.088],[0.3,0.99,88.51,100.275],[-0.62,0.97,74.51,102.262],[-1.79,-0.93,84.28,101.351]],[[4.57,6.78,70.99,102.457],[2.67,4.98,67.87,100.063],[1.78,2.32,91.25,100.472],[0.9,1.53,89.56,101.182]],[[14.67,19.5,59.67,101.19],[11.09,15.34,59.91,100.694],[8.46,12.83,55.37,101.745],[6.05,6.41,95.08,100.188]],[[19.84,23.9,69.18,100.684],[17.42,22.43,61.16,101.588],[15.6,18.67,73.08,100.353],[13.97,17.7,66.76,100.843]],[[21.86,24.99,76.31,101.139],[19.94,21.92,83.7,100.482],[18.7,19.02,97.08,101.148],[17.41,22.78,59.05,101.39]],[[19.94,24.07,68.79,100.649],[17.37,17.99,94.22,101.288],[15.82,17.35,85.77,99.179],[14.48,15.04,94.32,99.817]],[[15.24,16.17,91.0,99.79],[13.08,16.68,66.75,102.637],[11.58,12.69,87.87,102.073],[10.17,11.39,86.46,98.743]],[[9.16,11.53,74.06,100.394],[7.52,8.43,88.81,99.182],[6.28,6.69,94.55,100.74],[4.83,6.35,79.73,100.662]],[[3.01,3.16,97.63,100.898],[1.72,2.13,93.44,100.105],[0.84,1.03,96.79,102.282],[0.06,0.54,91.58,102.287]],[[0.94,1.18,95.86,100.893],[0.11,0.36,95.68,102.249],[-0.99,-0.54,92.06,99.937],[-2.17,-1.81,93.06,100.005]]]},{"id":"86","name":"Ханты-Мансийский автономный округ — Югра","city":"Ханты-Мансийск","lat":61.0,"lon":69.0,"months":[[[-0.36,-0.02,94.08,100.713],[-3.06,-2.42,87.51,99.754],[-5.43,-5.34,97.88,102.495],[-7.36,-6.78,85.36,102.866]],[[0.35,0.97,89.53,101.288],[-1.62,-0.84,86.11,98.589],[-4.13,-4.03,97.74,99.612],[-6.03,-5.64,90.68,102.414]],[[3.11,5.82,63.74,100.316],[1.53,2.47,85.23,99.209],[0.49,2.26,71.94,101.298],[-0.65,3.68,41.33,102.045]],[[11.49,18.34,43.11,101.028],[8.86,11.64,69.93,100.238],[6.7,11.08,52.67,101.47],[5.0,9.26,51.01,100.613]],[[17.72,26.91,40.3,100.921],[15.89,22.15,52.54,100.064],[14.27,17.28,72.56,100.895],[12.58,17.54,56.67,100.339]],[[22.0,32.52,39.91,101.304],[20.02,24.82,64.78,100.092],[18.9,28.14,41.46,101.245],[17.87,21.96,67.58,100.17]],[[22.54,27.96,63.22,99.841],[21.39,23.92,80.35,99.697],[20.41,23.59,75.28,100.247],[19.45,21.08,86.2,100.082]],[[21.62,25.13,73.75,101.114],[19.84,21.18,88.55,99.93],[18.43,22.22,69.82,101.537],[17.2,20.71,70.9,101.117]],[[17.11,20.11,74.43,102.01],[14.85,19.77,59.22,101.98],[13.3,15.96,74.63,101.092],[11.81,12.04,97.48,99.589]],[[11.28,15.7,58.8,100.996],[9.29,11.89,71.79,101.745],[7.64,12.84,47.41,102.713],[6.02,6.2,97.58,100.255]],[[3.69,4.36,90.45,98.141],[1.6,1.63,99.5,99.352],[0.38,0.73,94.16,98.251],[-0.99,-0.83,97.14,101.324]],[[-0.02,0.48,91.9,100.633],[-1.59,-0.41,79.34,99.236],[-3.33,-3.22,97.68,101.836],[-5.57,-5.1,89.27,100.812]]]},{"id":"87","name":"Чукотский автономный округ","city":"Анадырь","lat":64.75,"lon":177.5,"months":[[[-0.46,-0.11,94.04,97.94],[-2.87,-2.23,87.5,100.189],[-5.73,-5.31,90.1,101.79],[-9.43,-8.77,81.08,100.906]],[[-0.86,-0.09,86.66,100.686],[-2.41,-1.91,90.58,98.526],[-4.57,-3.75,82.84,99.706],[-7.44,-7.2,93.73,101.281]],[[-0.34,-0.1,95.77,98.919],[-1.74,-1.05,87.32,100.333],[-3.29,-3.18,97.71,101.814],[-5.97,-5.6,91.47,99.058]],[[0.48,0.78,94.83,100.002],[-0.58,-0.16,92.76,99.255],[-1.64,-1.17,91.34,99.641],[-2.95,-2.82,97.34,103.107]],[[4.03,5.32,82.02,100.788],[2.77,3.27,92.38,99.715],[2.0,3.29,80.4,100.059],[1.4,2.2,87.35,99.799]],[[9.47,12.64,66.88,100.695],[7.77,8.9,86.2,100.818],[6.29,7.71,81.91,102.136],[5.26,6.02,89.63,99.847]],[[14.05,15.4,86.72,100.004],[12.17,12.81,93.06,100.024],[11.15,11.7,93.86,100.192],[9.85,10.6,91.32,99.497]],[[13.91,15.46,84.74,100.477],[12.8,13.63,91.3,101.457],[11.98,14.42,75.56,100.672],[10.96,12.73,81.15,100.906]],[[11.6,12.84,86.63,100.525],[10.24,11.55,85.47,100.377],[9.39,10.36,88.71,99.995],[8.63,9.26,92.38,99.263]],[[6.41,7.38,87.58,98.391],[3.78,4.34,91.78,100.284],[2.18,3.75,76.75,100.303],[1.02,1.4,93.64,99.033]],[[1.08,1.23,97.51,100.0],[0.24,0.63,93.29,99.264],[-0.41,-0.05,93.71,100.475],[-1.51,-1.07,91.85,102.379]],[[0.08,0.79,88.0,99.743],[-1.27,-1.07,96.39,99.896],[-2.94,-2.82,97.44,101.093],[-4.93,-4.79,96.94,101.086]]]},{"id":"89","name":"Ямало-Ненецкий автономный округ","city":"Салехард","lat":66.5,"lon":66.5,"months":[[[-2.68,-1.7,81.6,100.634],[-5.51,-4.89,86.15,99.135],[-7.84,-7.43,89.15,101.893],[-10.48,-10.13,89.08,98.712]],[[-2.35,-2.35,100.0,98.409],[-4.35,-3.56,83.47,101.604],[-6.55,-6.43,96.96,101.594],[-9.16,-9.16,100.0,101.169]],[[0.85,1.83,84.27,98.799],[-0.67,0.91,74.86,99.138],[-2.15,-1.66,90.94,98.104],[-3.84,-3.11,85.04,101.103]],[[4.77,7.22,68.85,100.186],[2.68,4.42,74.97,100.871],[1.77,3.34,76.12,101.747],[0.72,1.99,79.26,102.616]],[[14.47,22.05,43.49,100.793],[11.25,15.98,56.47,101.065],[8.57,15.26,38.7,102.759],[5.96,6.82,88.63,100.227]],[[19.46,27.5,47.5,99.774],[17.73,18.78,90.47,99.875],[16.25,16.89,93.87,100.488],[14.41,17.07,75.4,100.94]],[[21.7,26.13,68.21,99.915],[20.09,24.1,69.56,101.487],[18.86,25.48,53.73,100.092],[17.78,22.51,63.25,101.327]],[[19.98,21.74,85.42,99.829],[17.24,18.9,85.2,100.224],[15.8,22.19,51.61,100.541],[14.46,19.89,55.67,101.125]],[[15.46,19.21,67.84,101.123],[13.12,13.48,96.14,100.106],[11.36,13.04,82.3,99.751],[9.78,15.17,49.31,103.151]],[[9.1,9.47,95.59,99.96],[6.68,7.42,90.4,101.623],[4.73,5.09,94.88,99.019],[3.15,3.2,99.31,100.093]],[[1.1,1.31,96.65,96.88],[-0.22,-0.03,96.55,98.638],[-1.58,-1.49,98.3,99.061],[-3.34,-2.25,78.79,102.49]],[[-1.16,-0.53,88.8,98.461],[-3.27,-2.54,85.42,101.436],[-5.25,-4.78,89.61,101.034],[-7.32,-6.78,86.74,99.105]]]},{"id":"91","name":"Республика Крым","city":"Симферополь","lat":45.0,"lon":34.0,"months":[[[9.71,14.12,57.48,97.899],[8.29,9.06,90.66,98.828],[6.89,7.69,89.97,97.764],[5.72,6.97,83.82,99.045]],[[10.92,14.08,68.79,97.739],[9.19,14.51,50.01,98.27],[7.77,9.82,76.3,98.437],[6.29,6.54,96.7,96.738]],[[11.94,15.87,63.67,98.122],[10.53,13.54,69.87,97.255],[9.34,10.56,86.07,97.886],[8.1,9.89,79.33,98.376]],[[15.59,23.27,44.96,98.111],[13.97,20.07,51.56,97.662],[12.75,22.07,33.17,98.45],[11.55,12.41,90.6,98.703]],[[19.93,22.59,78.72,98.704],[18.39,24.01,58.88,98.257],[17.29,21.24,68.21,98.428],[16.19,23.1,49.57,98.676]],[[22.14,26.88,66.76,98.814],[21.08,23.37,81.92,98.485],[20.28,22.61,81.26,98.411],[19.49,25.31,58.76,98.228]],[[23.21,26.05,79.07,98.215],[22.32,30.98,47.84,98.162],[21.56,26.81,63.52,98.23],[20.84,23.7,77.86,98.718]],[[23.15,28.05,66.55,98.703],[22.08,37.12,26.99,98.165],[21.34,30.28,45.7,98.357],[20.58,25.34,65.6,98.125]],[[20.87,26.08,63.25,98.411],[19.63,30.82,35.39,98.469],[18.66,21.3,78.31,98.032],[17.73,20.6,76.14,97.72]],[[18.07,24.94,51.82,98.291],[16.86,25.44,42.25,98.407],[15.74,19.08,71.29,98.823],[14.68,18.72,65.35,99.058]],[[14.77,15.23,95.41,98.611],[13.23,17.46,62.56,99.537],[11.92,13.31,85.45,98.907],[10.69,14.24,65.34,98.054]],[[12.03,16.69,58.29,99.165],[10.39,11.12,91.83,97.509],[9.24,11.02,80.0,99.862],[7.78,9.81,76.57,98.653]]]},{"id":"92","name":"Севастополь","city":"Севастополь","lat":44.5,"lon":33.5,"months":[[[9.78,10.49,91.81,100.729],[8.67,9.72,87.61,98.616],[8.01,9.37,83.72,99.696],[7.3,8.44,85.87,100.644]],[[9.78,12.5,71.55,98.354],[8.77,10.17,83.77,99.884],[7.99,9.5,82.04,100.065],[7.22,8.35,85.8,100.987]],[[10.03,12.51,73.83,99.514],[9.26,13.25,59.75,100.315],[8.7,11.52,69.46,99.661],[8.11,9.87,79.44,100.385]],[[13.73,18.87,56.76,100.634],[12.51,17.83,54.35,98.924],[11.61,12.33,92.13,99.725],[10.87,13.87,69.78,100.479]],[[19.02,19.96,91.73,100.21],[18.03,22.07,68.03,99.752],[17.17,21.47,65.6,100.236],[16.34,19.05,76.31,100.274]],[[22.58,25.09,80.89,99.991],[21.88,23.18,89.52,99.887],[21.19,22.69,87.73,100.106],[20.53,23.24,78.59,100.065]],[[24.04,27.38,76.17,99.64],[23.45,25.81,82.26,99.7],[22.86,25.4,80.83,99.706],[22.3,24.87,80.42,99.944]],[[25.15,30.76,63.95,100.119],[23.7,29.15,63.86,99.711],[22.95,25.74,79.19,99.86],[22.26,25.4,76.58,99.717]],[[22.16,24.08,84.88,100.302],[21.12,21.95,93.05,99.911],[20.19,24.67,66.78,100.459],[19.42,21.85,80.11,99.708]],[[19.2,21.36,82.0,99.782],[18.16,20.08,83.37,100.469],[17.31,19.64,79.8,99.895],[16.33,18.31,82.2,100.192]],[[15.55,18.9,70.95,100.177],[13.91,18.73,59.2,99.583],[13.16,15.47,77.57,100.125],[12.29,13.2,90.35,100.41]],[[12.48,15.38,72.11,99.903],[10.98,12.64,82.28,99.833],[10.27,10.87,93.09,100.445],[9.4,10.58,86.38,99.82]]]},{"id":"93","name":"Донецкая Народная Республика","city":"Донецк","lat":48.0,"lon":37.75,"months":[[[6.25,7.95,78.99,97.172],[4.72,5.01,95.88,97.448],[3.27,3.79,92.23,99.179],[1.9,2.09,96.96,98.54]],[[7.77,7.94,97.82,99.591],[5.38,5.75,94.98,98.442],[3.68,3.83,97.85,99.132],[2.34,2.98,90.31,98.267]],[[10.86,18.24,39.51,99.197],[8.99,13.17,58.26,98.289],[7.31,8.62,83.86,100.131],[5.96,7.03,85.99,99.19]],[[15.12,25.7,31.53,99.138],[13.68,18.33,60.08,99.468],[12.61,22.19,31.79,98.571],[11.5,18.89,40.48,99.422]],[[19.4,27.91,45.4,99.408],[18.47,26.05,48.58,99.555],[17.41,28.51,32.81,99.154],[16.33,25.82,37.52,99.246]],[[22.06,25.81,72.57,99.007],[21.0,31.39,39.76,98.536],[20.21,30.15,40.51,98.998],[19.38,31.63,31.56,98.57]],[[22.99,29.77,56.71,98.885],[21.79,29.38,51.86,99.087],[21.03,26.17,63.73,98.38],[20.26,25.8,60.88,98.936]],[[22.19,30.54,48.92,98.799],[21.24,33.6,33.39,98.518],[20.47,21.35,92.58,98.469],[19.66,31.0,34.9,98.607]],[[20.18,26.13,58.62,98.261],[18.7,30.63,31.87,97.85],[17.48,18.78,88.26,99.105],[16.37,30.5,21.99,98.91]],[[17.13,21.91,62.69,99.147],[15.62,17.1,86.14,99.275],[14.34,18.4,64.91,99.178],[13.01,17.84,58.05,99.825]],[[12.96,17.21,62.23,99.057],[10.96,14.74,63.73,98.619],[9.34,10.36,88.22,99.109],[7.81,9.03,85.38,99.096]],[[8.33,8.33,100.0,98.245],[6.53,6.79,96.59,98.289],[5.12,5.29,97.64,98.202],[3.72,3.73,99.82,99.719]]]},{"id":"94","name":"Луганская Народная Республика","city":"Луганск","lat":48.5,"lon":39.25,"months":[[[6.27,6.72,94.04,98.929],[4.74,6.46,77.24,99.648],[3.2,3.64,93.42,100.077],[1.83,2.55,88.74,99.62]],[[8.08,9.89,79.1,98.639],[5.47,7.94,69.46,99.65],[3.73,4.37,90.49,101.478],[2.4,3.82,79.25,98.704]],[[10.6,13.72,68.57,99.657],[8.86,10.64,79.87,98.863],[7.33,10.18,67.53,100.323],[5.89,10.54,49.3,100.353]],[[15.42,24.18,39.14,100.846],[14.02,19.4,55.59,99.895],[12.83,21.38,36.53,99.819],[11.63,18.64,42.6,100.26]],[[19.73,29.99,38.73,99.135],[18.64,26.86,45.87,99.084],[17.62,21.34,69.98,99.26],[16.6,23.8,48.27,100.275]],[[22.31,27.74,62.98,99.721],[21.28,35.28,28.59,99.553],[20.44,25.88,61.54,99.206],[19.53,33.12,27.49,100.106]],[[22.97,27.11,70.72,99.554],[21.86,27.6,61.0,99.766],[21.11,29.05,49.65,99.462],[20.44,25.46,63.94,99.423]],[[22.21,32.11,42.67,99.529],[21.29,28.18,54.65,99.715],[20.56,24.64,69.6,99.689],[19.72,30.26,37.59,99.868]],[[20.31,25.97,60.23,98.855],[18.74,23.64,63.19,100.14],[17.51,21.83,65.9,99.727],[16.32,21.51,59.27,99.834]],[[17.35,22.4,61.07,100.005],[15.66,17.11,86.38,99.861],[14.3,18.64,62.83,99.927],[12.96,20.21,43.46,99.054]],[[12.9,13.9,89.67,99.15],[10.93,12.92,79.12,99.478],[9.39,11.76,74.22,99.978],[7.71,9.46,79.54,98.303]],[[8.0,8.51,93.63,101.224],[6.46,7.0,92.88,99.416],[5.05,5.31,96.42,98.286],[3.57,3.75,97.34,98.745]]]},{"id":"90","name":"Запорожская область","city":"Запорожье","lat":47.75,"lon":35.25,"months":[[[7.38,9.21,78.26,99.981],[5.72,6.38,91.14,98.954],[4.41,5.62,83.44,99.304],[3.18,3.33,97.61,101.296]],[[8.11,8.92,90.04,99.956],[6.33,7.42,85.81,101.96],[4.87,5.37,92.98,100.303],[3.69,4.03,94.92,100.759]],[[10.33,13.0,72.44,99.429],[8.84,11.76,68.49,100.988],[7.59,8.02,94.53,100.806],[6.42,6.85,94.31,100.694]],[[14.89,17.73,74.35,100.658],[13.59,18.3,59.35,101.003],[12.67,16.17,67.45,100.372],[11.71,12.52,91.2,99.759]],[[20.29,28.68,46.67,100.509],[18.67,22.95,67.0,100.16],[17.74,22.56,62.85,99.957],[16.81,18.74,82.74,100.86]],[[22.35,27.49,64.46,100.575],[21.49,24.36,77.96,100.601],[20.72,26.01,62.54,99.515],[20.01,24.55,66.25,100.987]],[[23.61,29.14,63.28,100.204],[22.7,32.22,44.55,99.852],[21.93,25.1,76.19,99.631],[21.22,26.99,60.24,100.166]],[[23.22,31.89,48.39,100.084],[22.15,30.48,48.66,101.263],[21.31,26.41,64.0,100.097],[20.6,23.7,75.91,100.141]],[[20.78,23.46,78.98,99.982],[19.32,29.93,36.72,100.486],[18.33,18.8,95.7,99.957],[17.36,19.83,78.79,99.806]],[[17.58,22.64,61.13,100.744],[16.0,16.97,90.73,100.23],[14.95,15.66,92.96,100.137],[13.78,14.35,94.13,100.832]],[[13.16,14.2,89.37,100.407],[11.58,13.68,78.49,100.67],[10.26,11.68,84.31,99.917],[8.82,9.61,90.5,100.916]],[[9.35,11.57,75.75,99.859],[7.66,8.88,85.08,101.348],[6.47,7.2,90.54,100.335],[5.16,7.01,76.06,100.769]]]},{"id":"95","name":"Херсонская область","city":"Херсон","lat":46.75,"lon":32.5,"months":[[[8.46,9.12,91.82,101.341],[6.8,7.67,88.89,101.071],[5.36,5.97,91.7,99.701],[4.07,6.76,64.97,102.284]],[[9.59,12.5,69.47,99.659],[7.76,8.46,91.19,100.468],[6.27,8.19,76.28,100.422],[4.95,7.43,68.67,100.765]],[[11.84,13.86,79.42,99.038],[10.16,16.39,44.97,100.32],[8.83,9.42,92.82,99.768],[7.49,9.21,79.48,100.285]],[[16.28,23.73,46.47,101.2],[14.62,19.56,59.1,100.184],[13.29,17.7,61.27,100.212],[12.14,18.47,47.13,101.332]],[[20.66,23.73,76.21,100.185],[19.26,25.13,58.01,100.582],[18.14,23.42,60.34,100.59],[17.12,27.79,33.76,100.322]],[[22.86,27.93,65.29,100.68],[21.71,32.42,39.04,100.663],[20.81,34.48,28.72,100.681],[20.05,25.17,62.95,100.512]],[[23.53,32.62,46.87,100.973],[22.59,36.37,30.49,100.33],[21.85,25.95,70.25,100.262],[21.11,27.32,57.8,100.6]],[[23.15,29.53,58.58,101.001],[22.09,36.19,28.98,101.033],[21.28,30.0,46.18,101.329],[20.48,21.16,94.16,100.04]],[[20.94,28.73,50.0,100.489],[19.66,27.3,49.36,101.202],[18.62,28.0,40.56,100.904],[17.64,18.0,96.63,101.016]],[[18.69,28.59,38.62,100.814],[17.12,21.11,67.48,102.035],[15.92,20.37,63.45,101.419],[14.66,15.91,87.74,101.555]],[[15.05,17.1,80.84,101.318],[13.39,14.25,91.08,100.295],[11.79,13.71,80.23,100.652],[10.26,10.4,98.28,101.56]],[[11.39,12.24,90.71,99.559],[9.62,11.66,77.6,100.207],[8.14,9.32,85.92,100.368],[6.68,7.15,93.7,101.178]]]}]}
;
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

return {setupRegionalClimate};
})();
lib61["wet-bulb"]=(()=>{
const {airEnthalpy, humidityRatio, saturationPressure} = lib61["thermal-models"];
const {setupRegionalClimate} = lib61["wet-bulb-climate"];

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

function setupWetBulb(article, recalculate) {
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

return {setupWetBulb};
})();
lib61["chiller-calculators"]=(()=>{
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

function showChillerCalculator(article) {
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

return {showChillerCalculator};
})();
const {showChillerCalculator} = lib61["chiller-calculators"];
const {calculators: thermalCalculators} = lib61["thermal-models"];
const {plantCalculators} = lib61["plant-calculators"];

const {setupWetBulb} = lib61["wet-bulb"];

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
activate(defaultId);

return {};
}
function bypass61(){const lib61={};
lib61["thermal-fluids"]=(()=>{
// Liquid properties. Temperature in °C, density in kg/m³, and heat capacity in kJ/(kg·K).
// Water: values sampled from IAPWS SR6-08(2011) at 0.1 MPa.
const water = [
  [0, 999.842, 4.21932],
  [4, 999.974, 4.20737],
  [5, 999.966, 4.20492],
  [10, 999.702, 4.19514],
  [15, 999.102, 4.18855],
  [20, 998.207, 4.18419],
  [25, 997.047, 4.18145],
  [30, 995.649, 4.1799],
  [35, 994.033, 4.17927],
  [40, 992.216, 4.17936],
  [45, 990.212, 4.18004],
  [50, 988.035, 4.18123],
  [55, 985.693, 4.18286],
  [60, 983.195, 4.1849],
  [65, 980.55, 4.18732],
  [70, 977.764, 4.19012],
  [75, 974.842, 4.1933],
  [80, 971.79, 4.19686],
  [85, 968.611, 4.20083],
  [90, 965.309, 4.20523],
  [95, 961.887, 4.21012],
  [100, 958.348, 4.21557]
];

// Eastman Therminol 66 technical bulletin, liquid properties. Bulk temperature limit: 345 °C.
const therminol66 = [
  [-3, 1023, 1.49],
  [0, 1021, 1.49],
  [10, 1015, 1.53],
  [20, 1008, 1.56],
  [30, 1002, 1.6],
  [40, 995, 1.63],
  [50, 989, 1.66],
  [60, 982, 1.7],
  [80, 969, 1.77],
  [100, 955, 1.84],
  [120, 941, 1.91],
  [140, 928, 1.98],
  [160, 914, 2.05],
  [180, 899, 2.12],
  [200, 885, 2.19],
  [220, 870, 2.27],
  [240, 856, 2.34],
  [260, 840, 2.42],
  [280, 825, 2.49],
  [300, 809, 2.57],
  [320, 792, 2.65],
  [340, 775, 2.73],
  [350, 766, 2.77]
];

// Melinder (IIR, 2010), MEG and MPG coefficient sets published in CoolProp 6.6.0.
// Rows are powers of temperature; columns are powers of glycol mass fraction.
const glycols = {
  eg: {
    baseK: 304.878,
    baseFraction: 0.308462,
    freezing: [257.9, -80.8, -133.4, -72.93, 100.6, 11.4],
    density: [
      [1034, 131.1, 0.749, -106.2, -96.23, 489.1],
      [-0.4781, -0.6876, 0.7855, 1.229, -7.211],
      [-0.002692, 0.004805, -0.003995, -0.01153],
      [0.000004725, 0.00000169, 0.00004982]
    ],
    capacity: [
      [3737, -1799, -993.3, 2610, 1537, -16180],
      [2.93, 10.46, 3.516, -1.189, -42.72],
      [-0.004675, -0.04147, 0.05109, -0.1643],
      [-0.00001389, 0.00001847, -0.0007138]
    ]
  },
  pg: {
    baseK: 305.8583,
    baseFraction: 0.307031,
    freezing: [259.9, -66.31, -109.4, -228.3, -340.9, 146.5],
    density: [
      [1018, 76.04, -24.98, -155, -113.1, 234.2],
      [-0.5406, -0.945, 0.27, 2.829, -2.221],
      [-0.002666, 0.005541, -0.004018, -0.007175],
      [0.00001347, -0.00001343, 0.00003376]
    ],
    capacity: [
      [3882, -1304, -1598, 353.9, 5000, -4959],
      [2.699, 5.07, 0.9534, 31.02, -71.35],
      [-0.001659, -0.004752, 0.1167, -0.295],
      [-0.00001032, 0.0001522, -0.000487]
    ]
  }
};

// Reference density, its measurement temperature and the volume-expansion coefficient (1/K).
// Fuels: Veeder-Root EMR3. Turbine oil: LUKOIL Tp-22S grade 2. Hydraulic oil: Mobil DTE 25 Ultra.
const petroleum = {
  gasoline:   { density: 737,   temperature: 15,   expansion: 0.00126 },
  diesel:     { density: 849,   temperature: 15,   expansion: 0.00081 },
  kerosene:   { density: 820,   temperature: 15,   expansion: 0.00090 },
  turbine:    { density: 870,   temperature: 20,   expansion: 0.00085 },
  hydraulic:  { density: 866.7, temperature: 15.6, expansion: 0.00085 }
};

function polynomial(coefficients, x) {
  return coefficients.reduceRight((total, coefficient) => total * x + coefficient, 0);
}

function interpolate(table, temperature) {
  const upperIndex = table.findIndex(point => point[0] >= temperature);
  const [t2, rho2, cp2] = table[upperIndex];
  if (t2 === temperature) return { density: rho2, cp: cp2 };
  const [t1, rho1, cp1] = table[upperIndex - 1];
  const fraction = (temperature - t1) / (t2 - t1);
  return { density: rho1 + fraction * (rho2 - rho1), cp: cp1 + fraction * (cp2 - cp1) };
}

function petroleumProperties(reference, temperature) {
  // Veeder-Root EMR3, V15/Vt = 1 + alpha * (15 - t). Keep mass constant.
  const density15 = reference.density / (1 + reference.expansion * (15 - reference.temperature));
  const densityAt = t => density15 * (1 + reference.expansion * (15 - t));
  const sixtyFahrenheit = (60 - 32) / 1.8;
  const specificGravity = densityAt(sixtyFahrenheit) / 999.016;
  // Cragoe, NBS MP 97, eq. 5, expressed in kJ/(kg·K).
  const cp = 4.1868 * (0.388 + 0.00045 * (32 + 1.8 * temperature)) / Math.sqrt(specificGravity);
  return { density: densityAt(temperature), cp };
}

function liquidProperties(values, first, second) {
  const { medium = 'custom', density, cp } = values;
  const inlet = values[first];
  const outlet = values[second];
  if (!Number.isFinite(inlet) || !Number.isFinite(outlet)) {
    return { error: { field: Number.isFinite(inlet) ? second : first, message: 'Введите обе рабочие температуры жидкости.' } };
  }
  const temperature = (inlet + outlet) / 2;

  if (medium === 'custom') {
    if (!(Number.isFinite(density) && density > 0)) return { error: { field: 'density', message: 'Введите положительную плотность среды по паспорту.' } };
    if (!(Number.isFinite(cp) && cp > 0)) return { error: { field: 'cp', message: 'Введите положительную удельную теплоёмкость среды по паспорту.' } };
    return { density, cp, temperature };
  }

  const glycol = Object.hasOwn(glycols, medium) ? glycols[medium] : undefined;
  const oil = Object.hasOwn(petroleum, medium) ? petroleum[medium] : undefined;
  const isWater = medium === 'water' || medium === 'distillate';
  if (!isWater && !glycol && !oil && medium !== 'therminol') {
    return { error: { field: 'medium', message: 'Выберите рабочую среду.' } };
  }

  let minimum = 0;
  let maximum = 100;
  let fraction = 0;
  let concentrationOffset = 0;
  if (glycol) {
    const concentration = values.strength === 'other' ? values.concentration : Number(values.strength);
    if (!Number.isFinite(concentration) || concentration < 0 || concentration > 60) {
      return { error: { field: values.strength === 'other' ? 'concentration' : 'strength', message: 'Введите массовую концентрацию гликоля от 0 до 60 %.' } };
    }
    fraction = concentration / 100;
    concentrationOffset = fraction - glycol.baseFraction;
    if (fraction > 0) minimum = Math.min(0, polynomial(glycol.freezing, concentrationOffset) - 273.15);
  } else if (medium === 'therminol') {
    minimum = -3;
    maximum = 345;
  } else if (oil) {
    // The supported interval is common to the heat-capacity and density corrections.
    maximum = 70;
  }

  const lowField = inlet < outlet ? first : second;
  const highField = inlet > outlet ? first : second;
  const degrees = t => t.toLocaleString('ru-RU', { maximumFractionDigits: 1 }) + ' °C';
  if (values[lowField] < minimum) {
    const message = glycol || isWater
      ? 'При заданной температуре среда может кристаллизоваться. Начало кристаллизации — около ' + degrees(minimum) + '.'
      : 'Нижняя граница справочных данных для выбранной среды ' + degrees(minimum) + '. Для другого диапазона введите свойства по паспорту.';
    return { error: { field: lowField, message } };
  }
  if (values[highField] > maximum) {
    return { error: { field: highField, message: 'Верхняя граница справочных данных для выбранной среды ' + degrees(maximum) + '. Для другого диапазона введите свойства по паспорту.' } };
  }

  if (isWater || (glycol && fraction === 0)) {
    return { ...interpolate(water, temperature), temperature, freezing: glycol ? 0 : undefined };
  }
  if (glycol) {
    const offsetK = temperature + 273.15 - glycol.baseK;
    const evaluate = matrix => polynomial(matrix.map(row => polynomial(row, concentrationOffset)), offsetK);
    return { density: evaluate(glycol.density), cp: evaluate(glycol.capacity) / 1000, temperature, freezing: minimum };
  }
  if (oil) return { ...petroleumProperties(oil, temperature), temperature };
  return { ...interpolate(therminol66, temperature), temperature };
}

// Split at table knots. Simpson's rule is exact for each linear or cubic segment used here.
function meanHeatCapacity(start, end, capacityAt, knots = []) {
  if (start === end) return capacityAt(start);
  const low = Math.min(start, end);
  const high = Math.max(start, end);
  let left = low;
  let cpLeft = capacityAt(low);
  let heatPerKg = 0;
  for (const right of [...knots.filter(t => t > low && t < high), high]) {
    const cpRight = capacityAt(right);
    const cpMiddle = capacityAt((left + right) / 2);
    heatPerKg += (right - left) * (cpLeft + 4 * cpMiddle + cpRight) / 6;
    left = right;
    cpLeft = cpRight;
  }
  return heatPerKg / (high - low);
}

function liquidIntervalProperties(values) {
  const range = liquidProperties(values, 'start', 'end');
  if (range.error) return range;
  const { start, end, medium } = values;
  const at = temperature => liquidProperties({ ...values, temperature }, 'temperature', 'temperature');
  const initial = at(start);
  const waterCurve = medium === 'water' || medium === 'distillate' || range.freezing === 0;
  const table = waterCurve ? water : (medium === 'therminol' ? therminol66 : []);
  return {
    density: initial.density,
    cp: meanHeatCapacity(start, end, t => at(t).cp, table.map(row => row[0])),
    freezing: range.freezing
  };
}

return {liquidProperties,meanHeatCapacity,liquidIntervalProperties};
})();
const {liquidProperties} = lib61["thermal-fluids"];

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

function calculateBypass(p) {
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
  for (const box of document.querySelectorAll('header,footer,.bp-head,#bp-form,.bp-more,.bp-related')) box.inert = on;
  control.focus({ preventScroll:true });
  requestAnimationFrame(() => {
    const frame = plan.querySelector('.bp-figure');
    frame.scrollLeft = on ? (frame.scrollWidth - frame.clientWidth) / 2 : 0;
    fitLabels();
  });
}
button('zoom').addEventListener('click', () => zoom(!plan.classList.contains('bp-open')));
listen61(document,'keydown', e => {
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
listen61(window,'resize', fitLabels);
listen61(window,'pageshow', update);
listen61(window,'beforeprint', fitLabels);
document.fonts.ready.then(()=>{if(plan.isConnected)fitLabels()});
update();

return {calculateBypass};
}
function activate61(){
(()=>{
'use strict';
const ccMath={
 w:['Тепловая нагрузка по воде','Расход, м³/ч|Горячая вода, °C|Холодная вода, °C','Тепловая мощность','кВт','Q ≈ 1,16 × V × (Tгор − Tхол)','Приближение для жидкой воды без фазового перехода. Коэффициент учитывает перевод часового расхода в секунды. Для растворов нужны их собственные плотность и теплоёмкость.',(v,h,c)=>v>0&&h>=c&&c>=0&&h<=100?1.16*v*(h-c):null,'Для воды задайте температуры от 0 до 100 °C. Горячая сторона должна быть не холоднее обратной.'],
 f:['Сколько воды нужно для отвода тепла','Нагрузка, кВт|Перепад воды, К','Требуемый расход воды','м³/ч','V ≈ Q / (1,16 × ΔT)','Приближённый расход для воды. Разность в 1 К равна изменению температуры на 1 °C. Возможность получить расход проверяют по насосу и характеристике сети.',(q,t)=>q>0&&t>0?q/(1.16*t):null],
 g:['Расход жидкости по её свойствам','Нагрузка, кВт|Плотность, кг/м³|Теплоёмкость, кДж/(кг·К)|Перепад, К','Объёмный расход','м³/ч','V = 3 600 × Q / (ρ × cₚ × ΔT)','Используйте свойства раствора при средней рабочей температуре. Для проверки холодного пуска дополнительно потребуется вязкость.',(q,r,c,t)=>Math.min(q,r,c,t)>0?3600*q/(r*c*t):null],
 q:['Теплоотвод от жидкого продукта','Расход, м³/ч|Плотность, кг/м³|Теплоёмкость, кДж/(кг·К)|Перепад, К','Тепловая нагрузка','кВт','Q = V × ρ × cₚ × ΔT / 3 600','Оценка для одной фазы и средних значений свойств в рабочем диапазоне. Для заметно меняющейся теплоёмкости используйте разность энтальпий.',(v,r,c,t)=>Math.min(v,r,c,t)>0?v*r*c*t/3600:null],
 e:['Годовая стоимость электроэнергии','Мощность, кВт|Работа, ч/год|Тариф, ₽/кВт·ч','Стоимость за год','₽','C = P × τ × тариф','В расчёте экономии используйте разницу средних мощностей двух вариантов за одни и те же часы. При меняющемся тарифе считайте каждый интервал отдельно.',(p,t,c)=>Math.min(p,t,c)>=0&&t<=8784?p*t*c:null,'Введите неотрицательные значения и не более 8 784 часов в год.'],
 n:['Сколько мощности останется после отключения','Всего агрегатов|Мощность одного, кВт|Отключено','Доступная мощность','кВт','Q = (N − n) × Q₁','Показана группа одинаковых агрегатов без общих ограничений. Подставляйте мощность в заданной рабочей точке. Для разнотипных машин сложите производительность оставшихся.',(n,q,k)=>[n,k].every(Number.isInteger)&&n>=k&&k>=0&&n>0&&q>0?(n-k)*q:null,'Проверьте количество агрегатов и мощность. Число отключённых не может быть больше общего числа.',1],
 h:['Мощность насоса при заданном напоре','Расход, м³/ч|Напор, м|Общий КПД, %','Потребление привода','кВт','P ≈ 9,81 × V × H / (3 600 × η)','Плотность воды принята 1 000 кг/м³. Общий КПД насоса, двигателя и преобразователя в формуле выражен долей единицы. Введите добавочный напор, чтобы оценить дополнительные затраты мощности.',(v,h,k)=>v>0&&h>=0&&k>0&&k<=100?9.81*v*h/(36*k):null,'Проверьте расход и напор. КПД должен быть больше нуля и не выше 100 %.'],
 b:['Баланс воды при заданном упаривании','Испарение, м³/ч|Коэффициент упаривания|Унос, м³/ч','Продувка','м³/ч','B = E / (K − 1) − D','При постоянном уровне и отсутствии других потерь подпитка равна сумме испарения, продувки и капельного уноса. Оценка предполагает стабильный солевой баланс без выпадения солей.',(e,k,d)=>e>=0&&k>1&&d>=0&&e/(k-1)>=d?e/(k-1)-d:null,'Коэффициент должен быть больше единицы. Если унос превышает расчётную потерю солей, заданное упаривание недостижимо.'],
 d:['Скорость воды на выбранном участке','Расход, м³/ч|Внутренний диаметр, мм','Скорость','м/с','v = 4 × V / (3 600 × π × D²)','Для круглой полностью заполненной трубы. Диаметр в формуле выражен в метрах. Полный напор определяют с учётом длины линии, шероховатости и местных сопротивлений.',(v,d)=>v>0&&d>0?4*v/(3600*Math.PI*(d/1000)**2):null,undefined,1],
 m:['Смешение двух потоков воды','Холодная вода, °C|Тёплая вода, °C|Смесь, °C|Общий расход, м³/ч','Расход холодной воды','м³/ч','Vх = V × (Tт − Tсм) / (Tт − Tх)','Модель предполагает равные плотности и теплоёмкости, без теплопритоков. Из общего расхода вычтите расход холодной воды, чтобы получить необходимый возврат.',(c,h,t,v)=>h>c&&t<=h&&t>=c&&v>0&&c>=0&&h<=100?v*(h-t)/(h-c):null,'Температура смеси должна быть между температурами холодной и тёплой воды. Укажите положительный расход.',3],
 v:['Какой объём нужно отдать из бака','Отбор, м³/ч|Приток, м³/ч|Длительность, мин','Дефицит воды за интервал','м³','V = max(0, Gотб − Gпр) × τ / 60','При избытке притока дефицит равен нулю. Проверьте также заполнение бака на соседних интервалах, нижний уровень всасывания и объём для приёма стекающей воды.',(a,b,t)=>Math.min(a,b)>=0&&t>0?Math.max(0,a-b)*t/60:null,undefined,2],
 r:['Приведённый эффект за выбранный период','Доплата, ₽|Экономия, ₽/год|Ставка, % в год|Период, лет','Чистый эффект','₽','Эффект = Σ S / (1 + i)ᵗ − затраты на старте','Постоянная экономия поступает в конце каждого года. Ставка в формуле выражена долей единицы. Остаточная стоимость и дополнительные замены в этом примере не учтены.',(a,s,i,n)=>a>=0&&s>=0&&i>=0&&n>=1&&n<=100&&Number.isInteger(n)?(i===0?s*n:s*(1-(1+i/100)**(-n))/(i/100))-a:null,'Укажите целое число лет от 1 до 100 и неотрицательные суммы и ставку.',1],
 u:['Полезный объём воды для минимального цикла','Избыток холода, кВт|Цикл, с|Диапазон, К','Активный объём системы','м³','V ≈ Qизб × τ / (4 180 × ΔT)','Полезный объём бака получают, вычитая из результата постоянно циркулирующий объём сети. Дополнительно выполните проверку по минимальному объёму, указанному заводом.',(q,t,d)=>q>=0&&t>0&&d>0?q*t/(4180*d):null],
 a:['Охлаждение воздуха перед сухой секцией','Сухой термометр, °C|Мокрый термометр, °C|Эффективность, %','Воздух после увлажнения','°C','T = Tс − (Tс − Tм) × η','Эффективность в формуле выражена долей единицы. Это температура воздуха перед теплообменником. Температуру жидкости определяют расчётом самой секции.',(t,m,k)=>t>=m&&m>=0&&k>=0&&k<=100?t-(t-m)*k/100:null,'Проверьте температуры термометров и эффективность от 0 до 100 %.',-1],
 s:['Оценка запаса холода в водяном баке','Нагрузка на бак, кВт|Интервал, ч|Рабочий перепад, К','Полезный объём воды','м³','V ≈ Q × τ / (1,16 × ΔT)','Теоретическая оценка без теплопритоков и перемешивания слоёв. Доступную мощность теплообменника и насосов проверяют независимо.',(q,t,d)=>Math.min(q,t,d)>0?q*t/(1.16*d):null],
 l:['Температурный напор при противотоке','Горячая, вход °C|Горячая, выход °C|Холодная, вход °C|Холодная, выход °C','Средний напор','К','ΔTср = (ΔT₁ − ΔT₂) / ln(ΔT₁ / ΔT₂)','Первая разность берётся между горячим входом и холодным выходом, вторая между горячим выходом и холодным входом. При равных разностях берут их общее значение.',(a,b,c,d)=>{let x=a-d,y=b-c;return x>0&&y>0&&a>b&&d>c?(Math.abs(x-y)<1e-8?(x+y)/2:(x-y)/Math.log(x/y)):null},'Проверьте направление теплопередачи. Обе концевые разности должны быть положительными.',-1],
 k:['Требуемая поверхность теплообмена','Нагрузка, кВт|Коэффициент, Вт/(м²·К)|Средний напор, К|Поправка на схему','Площадь','м²','A = 1 000 × Q / (K × ΔTср × F)','Для идеального противотока F равна единице. Уточните коэффициент теплопередачи у изготовителя с учётом свойств сред и принятого загрязнения.',(q,k,t,f)=>Math.min(q,k,t,f)>0&&f<=1?1000*q/(k*t*f):null,'Задайте положительные значения. Поправочный коэффициент не больше единицы.'],
 x:['Оценка потерь при изменении расхода','Исходный расход, м³/ч|Перепад, кПа|Новый расход, м³/ч','Ожидаемый перепад','кПа','Δp₂ ≈ Δp₁ × (V₂ / V₁)²','Приближение для близких режимов турбулентного течения и неизменных свойств. Контрольное значение уточните по заводской кривой.',(a,d,b)=>Math.min(a,b,d)>0?d*(b/a)**2:null,undefined,2],
 j:['Скорость внутри труб одного хода','Расход, м³/ч|Всего труб|Внутренний диаметр, мм|Ходов','Средняя скорость','м/с','v = 4 × V × n / (3 600 × π × D² × N)','Принято одинаковое число труб в каждом ходе. В формуле диаметр задан в метрах. Скорость в патрубках и распределительных камерах проверяется отдельно.',(v,n,d,k)=>Math.min(v,n,d,k)>0&&Number.isInteger(n)&&Number.isInteger(k)&&n%k===0?4*v*k/(3600*Math.PI*(d/1000)**2*n):null,'Проверьте положительные данные. Число труб должно делиться на число ходов без остатка.'],
 z:['Длина теплообменной поверхности','Нагрузка, кВт|Коэффициент, Вт/(м²·К)|Средний напор, К|Диаметр, мм','Длина трубы','м','L = 1 000 × Q / (K × ΔTср × π × D)','Идеальный противоток, без поправок на нерабочие участки. В формуле диаметр в метрах. Для нескольких одинаковых параллельных ветвей показана их суммарная длина.',(q,k,t,d)=>Math.min(q,k,t,d)>0?1e6*q/(k*t*Math.PI*d):null],
 p:['Тепловая нагрузка по выпуску продукции','Массовый расход, кг/ч|Отвод тепла, кДж/кг','Средняя мощность','кВт','Q = G × Δh / 3 600','Укажите количество тепла на килограмм, передаваемое выбранной ступени охлаждения. Для обработки партии пересчитайте её массу на фактическое время охлаждения.',(g,h)=>g>0&&h>0?g*h/3600:null]
};
const ccFmt=x=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:Math.abs(x)<0.1?4:Math.abs(x)>=10000?0:2}).format(x);
const ccRead=(key,a)=>{
 const [title,labels,what,u,eq,notes,fn,warn,v=0]=ccMath[key];
 const ok=a.every(x=>Number.isFinite(x)&&Math.abs(x)<1e10);
 const ans=ok?fn(...a):null;
 if(!Number.isFinite(ans))return {error:warn||'Заполните все поля положительными числами.'};
 let other='';
 if(key==='b')other='Подпитка '+ccFmt(ans+a[0]+a[2])+' м³/ч';
 if(key==='e')other='Энергия за год '+ccFmt(a[0]*a[1])+' кВт·ч';
 if(key==='m')other='Возврат '+ccFmt(a[3]-ans)+' м³/ч';
 if(key==='l')other='Разности на концах '+ccFmt(a[0]-a[3])+' и '+ccFmt(a[1]-a[2])+' К';
 if(key==='s')other='Запас '+ccFmt(a[0]*a[1])+' кВт·ч';
 let rows=[];
 if(v>=0&&a[v]>0){
  rows=[0.8,1,1.2].map(m=>{const b=a.slice();b[v]*=m;return [b[v],fn(...b)]});
  if(rows.some(x=>!Number.isFinite(x[1])))rows=[];
 }
 return {what,ans,u,other,rows,axis:labels.split('|')[v]};
};
const g=(s,ctx=document)=>ctx.querySelector(s),all=(s,ctx=document)=>Array.from(ctx.querySelectorAll(s));
function calcMarkup(z){
 if(z.error)return {out:z.error,bar:''};
 let out=z.what+'<b>'+ccFmt(z.ans)+' '+z.u+'</b>'+(z.other?'<span>'+z.other+'</span>':'');
 let bar='';
 if(z.rows.length&&z.rows.every(r=>r[1]>=0)){
 let mx=Math.max(0.000001,...z.rows.map(r=>Math.abs(r[1])));
 bar='<div class="scale"><div class="scale-title"><span>'+z.axis+'</span><span>'+z.what+', '+z.u+'</span></div>'+z.rows.map(([x,y])=>'<div class="series"><span>'+ccFmt(x)+'</span><i style="width:'+Math.abs(y)*100/mx+'%" aria-hidden="true"></i><span>'+ccFmt(y)+'</span></div>').join('')+'</div>';
 }
 return {out,bar};
}
function activate(ctx){
 for(const el of all('.calc',ctx)){
 const ins=all('input',el),o=g('output',el),chart=g('.sens',el);
 function change(){
 const z=ccRead(el.dataset.math,ins.map(i=>{let s=i.value.trim().replace(/\s/g,'').replace(',','.');return /^-?(\d+\.?\d*|\.\d+)$/.test(s)?Number(s):NaN}));
 let r=calcMarkup(z);
 o.innerHTML=r.out;chart.innerHTML=r.bar;o.classList.toggle('bad',!!z.error);
 if(!z.error&&el.dataset.math==='l'){
  const [hi,ho,ci,co]=ins.map(i=>Number(i.value.trim().replace(/\s/g,'').replace(',','.')));
  const val=(t)=>ccFmt(t)+' °C';
  chart.innerHTML='<div class="tempviz"><p>Температуры на концах аппарата</p><div class="barhot"><span>'+val(hi)+'</span><span class="lineA" aria-hidden="true"></span><span>'+val(ho)+'</span></div><div class="deltas"><b>'+ccFmt(hi-co)+' К</b><span>Противоток</span><b>'+ccFmt(ho-ci)+' К</b></div><div class="barcold"><span>'+val(co)+'</span><span class="lineA" aria-hidden="true"></span><span>'+val(ci)+'</span></div></div>';
 }
 
 }
 ins.forEach(i=>i.addEventListener('input',change));
 g('button',el).addEventListener('click',()=>{ins.forEach(i=>i.value=i.defaultValue);change()});
 change();
 }
}
activate(document);
})();

}

function showPage(i){
 if(i>=94&&i<=97)return spare61(i);
 if(i===73)return wizard61();
 if(services.includes(i))return servicePage61(i);
 if(P[i]?.copy61)return read61(i);
 if(models.includes(i))return modelDetail(i);
 if(art.includes(i)||services.includes(i)||refs.includes(i)||i>=35&&i<=38||i>=85&&i<=97||i>=108||[6,7,9,10,11].includes(i))return detail(i);
 return ({0:home,2:serviceList,3:()=>query.has('case')&&cases[+query.get('case')]?project(+query.get('case')):portfolio(),4:articles,5:catalog,8:spares,12:schemes,13:constructor,14:calculator,15:manuals,16:design,17:modelList,18:spec,19:documents,20:contacts,34:center,48:towerPage,72:toolPage,73:toolPage,84:selection,98:calculator,99:calculator}[i]||home)(i)
}

function routeRead(request){
 let [key,params]=request.split('?');
 query=new URLSearchParams(params||'');
 if(key===path(blogId)){
  current=blogId;
  return {html:null,title:document.title,j:-1,k:-1};
 }
 const audit=auditByRoute6(key)||(key===path(24)&&audits6.find(a=>a.key===query.get('stage')));
 if(audit){current=24;return {html:auditPage6(audit)+endbar,title:audit.title+' | Cooling Consult',j:-1,k:-1}}
 let j=calcIndex(key),k=slugT.findIndex((t,i)=>tURL(i)===key);
 if(j>=0){current=14;query.set('calc',String(j))}
 else if(k>=0){current=48;query.set('tower',String(k))}
 else current=Math.max(0,P.findIndex((v,i)=>v&&path(i)===key));
 if(current===14&&query.has('calc')&&calcs[+query.get('calc')])j=+query.get('calc');
 if(current===98||current===99)j=current===98?6:7;
 let title=j>=0?cTitle[j]+' — калькулятор':k>=0?towerTypes[k][0]+' — устройство и принцип работы':current===3&&query.has('case')?cases[+query.get('case')]?.title:current?name(current):P[0].title;
 
let html=showPage(current)+(current===20||current>=35&&current<=38?'':endbar);
 return {html,title:title+' | Cooling Consult',j,k}
}
function normalizeLink(u){
 if(!u||!u.startsWith('#/'))return u;
 if(u.startsWith('#/kalkulyatory?calc=')){let x=+u.split('=').at(-1);if(calcs[x])u=cURL(x)}
 return u
}
function asFile(u){
 u=normalizeLink(u);const full=u.slice(2);
 if(!full||full==='?at=process')return full?'index.html#process':'index.html';
 if(full.includes('?case='))return 'proekty/'+(['obvyazka-chillera','kompressory-orenburg','komponovka-voronezh','turbogenerator-stavropol'][+full.split('=').at(-1)]||cases[+full.split('=').at(-1)].slug)+'.html';
 const [base,querystr]=full.split('?'),file=base.startsWith('engineering/')&&!base.endsWith('cooling-tower-layout')&&!base.endsWith('kak-vybrat-sposob-ohlazhdeniya')?base+'/index.html':base+'.html';
 return file+(querystr?'?'+querystr:'')
}
const currentMode=()=>document.body.dataset.bundle==='pages';
function relink(root=document){
 const native=currentMode(),prefix=document.body.dataset.prefix||'';
 $$('a[href^="#/"]',root).forEach(a=>{let key=normalizeLink(a.getAttribute('href'));a.dataset.key=key;a.setAttribute('href',native?prefix+asFile(key):key)})
}
const ccBookmarks={"#/tipy-gradiren":{"estestvennaya-tyaga":"tipy-gradiren/estestvennaya-tyaga.html","draykuler":"tipy-gradiren/draykuler.html","ezhektsionnaya":"tipy-gradiren/ezhektsionnaya.html","zakrytaya":"tipy-gradiren/zakrytaya.html","avo":"tipy-gradiren/avo.html","protivotochnaya":"tipy-gradiren/protivotochnaya.html","modulnaya-otkrytaya":"tipy-gradiren/modulnaya-otkrytaya.html","bashennaya-zhelezobetonnaya":"tipy-gradiren/bashennaya-zhelezobetonnaya.html","orositelnaya":"tipy-gradiren/orositelnaya.html","sukhaya":"tipy-gradiren/sukhaya.html","perekrestnotochnaya":"tipy-gradiren/perekrestnotochnaya.html","gibridnaya":"tipy-gradiren/gibridnaya.html","stroitelnaya":"tipy-gradiren/stroitelnaya.html","bashennaya-karkasnaya":"tipy-gradiren/bashennaya-karkasnaya.html","otkrytaya":"tipy-gradiren/otkrytaya.html","ventilyatornaya":"tipy-gradiren/ventilyatornaya.html","isparitelnaya":"tipy-gradiren/isparitelnaya.html","bashennaya":"tipy-gradiren/bashennaya-zhelezobetonnaya.html","karkasnaya":"tipy-gradiren/bashennaya-karkasnaya.html","modulnaya":"tipy-gradiren/modulnaya-otkrytaya.html","poperechnotochnaya":"tipy-gradiren/perekrestnotochnaya.html"},"#/proekty":{"kondensat":"proekty/kondensat.html","frikuling":"proekty/frikuling.html","obvyazka-chillera":"proekty/obvyazka-chillera.html","turbogenerator-stavropol":"proekty/turbogenerator-stavropol.html","rezervirovanie":"proekty/rezervirovanie.html","komponovka-voronezh":"proekty/komponovka-voronezh.html","podmes":"proekty/podmes.html","kompressory-orenburg":"proekty/kompressory-orenburg.html","prokat":"proekty/prokat.html","vakuumnaya-pech":"proekty/vakuumnaya-pech.html","chiller-nn":"proekty/obvyazka-chillera.html","kompanovka-voronezh":"proekty/komponovka-voronezh.html"},"#/kalkulyatory":{"perevod-moshchnosti":"kalkulyatory/perevod-moshchnosti.html","smeshenie-vody":"kalkulyatory/smeshenie-vody.html","rashod-teplonositelya":"kalkulyatory/rashod-teplonositelya.html","mokryy-termometr":"kalkulyatory/mokryy-termometr.html","zapravka-s-trassoy":"kalkulyatory/zapravka-s-trassoy.html","skorost-v-trube":"kalkulyatory/skorost-v-trube.html","bufer-chillera":"kalkulyatory/bufer-chillera.html","temperatura-vody-na-vhode-v-kondensator":"kalkulyatory/temperatura-vody-na-vhode-v-kondensator.html","toki-elektrodvigatelya":"kalkulyatory/toki-elektrodvigatelya.html","chiller-i-kondensator":"kalkulyatory/chiller-i-kondensator.html","zatraty-na-resursy":"kalkulyatory/zatraty-na-resursy.html","diametr-truby":"kalkulyatory/diametr-truby.html","moshchnost-chillera-po-temperature-vozduha":"kalkulyatory/moshchnost-chillera-po-temperature-vozduha.html","sravnenie-chillerov":"kalkulyatory/sravnenie-chillerov.html","doliv-glikolya":"kalkulyatory/doliv-glikolya.html","okupaemost-chillera-s-gradirney":"kalkulyatory/okupaemost-chillera-s-gradirney.html","okupaemost-gradirni":"kalkulyatory/okupaemost-gradirni.html","izolyatsiya-ot-kondensata":"kalkulyatory/izolyatsiya-ot-kondensata.html","pereliv-baka-gradirni":"kalkulyatory/pereliv-baka-gradirni.html","vremya-nagreva":"kalkulyatory/vremya-nagreva.html","raschet-linii-podmesa":"kalkulyatory/raschet-linii-podmesa.html","potreblenie-elektroenergii-kompressora":"kalkulyatory/potreblenie-elektroenergii-kompressora.html","poteri-davleniya":"kalkulyatory/poteri-davleniya.html","napor-i-moshchnost-nasosa":"kalkulyatory/napor-i-moshchnost-nasosa.html","rasshiritelnyy-bak":"kalkulyatory/rasshiritelnyy-bak.html","teplovaya-moshchnost":"kalkulyatory/teplovaya-moshchnost.html","podpitka-gradirni":"kalkulyatory/podpitka-gradirni.html","kavitatsionnyy-zapas-npsh":"kalkulyatory/kavitatsionnyy-zapas-npsh.html","chasy-frikulinga":"kalkulyatory/chasy-frikulinga.html","zapravka-monobloka":"kalkulyatory/zapravka-monobloka.html"},"#/spravochniki":{"gidravlika":"spravochniki/gidravlika.html","teplonositeli":"spravochniki/teplonositeli.html","truby":"spravochniki/truby.html","klimat":"spravochniki/klimat.html","voda":"spravochniki/voda.html","vodopodgotovka":"spravochniki/vodopodgotovka.html","oborudovanie":"spravochniki/oborudovanie.html","fizicheskie-velichiny":"spravochniki/fizicheskie-velichiny.html"},"#/inzhenernyy-tsentr":{"skhemy":"tipovye-skhemy.html","raschety":"kalkulyatory.html","proektirovanie":"engineering/design/index.html","obuchenie":"engineering/training/index.html"}};
const ccCategories={"#/engineering/training":{"complex":"Комплексные модели","towers":"Градирни","chillers":"Чиллеры","valves":"Арматура и фильтры","tanks":"Ёмкости","motors":"Электродвигатели"},"#/tipovye-skhemy":{"chillery":"Чиллер","gradirni":"Градирня","drycooler":"Драйкулер"},"#/novosti":{"gradirni-25":"Градирни","chillery-25":"Чиллеры и охладители","teplo-25":"Теплообменники","otrasli-25":"Отраслевые решения","proekt-25":"Проектирование и аудит","chillery":"Как выбрать чиллер?","gradirni":"Выбор и размещение градирен","zapasnye-chasti":"Запасные части"}};
function oldBookmark(){
 const route=document.body.dataset.route,id=location.hash.slice(1);
 if(!id||!route)return false;
 const anchor=route==='#/proekty'?id.replace(/-\d+$/,''):id;
 const items=ccBookmarks[route];
 if(items&&Object.hasOwn(items,anchor)){
  location.replace((document.body.dataset.prefix||'')+items[anchor]+location.search);return true
 }
 return false
}
function jumpToBookmark(){
 const route=document.body.dataset.route,id=location.hash.slice(1);
 if(!id||!route)return;
 const category=ccCategories[route]?.[id];
 if(typeof category==='string'){
  const option=$$('[data-pick]').find(e=>e.dataset.pick===category);
  if(option){option.click();option.closest('.filters')?.scrollIntoView({block:'center'});return}
 }
 let target=document.getElementById(id);
 if(route==='#/'&&id==='kak-rabotaem')target=$('#process');
 if(route==='#/'&&id==='uslugi')target=$('.cc-services');
 if(route==='#/equipment-zip'&&id==='katalog-zip')target=$('.library-grid');
 if(target&&id!=='process')window.scrollTo({top:target.getBoundingClientRect().top+scrollY-($('header').offsetHeight+16),behavior:'instant'})
}

function route(){
 if(oldBookmark())return;
 for(const fn of clean61)fn();clean61=[];document.body.classList.remove('bp-lock');
 $('header').inert=false;$('footer').inert=false;
 unmountHall();
 leaveNative();
 if(modal.open)modal.close();closeMenus();hoursData=null;
 let key=currentMode()?document.body.dataset.route+(location.search||''):location.hash||'#/';
 if(currentMode()&&location.hash==='#process')key='#/?at=process';
 let {html,title}=routeRead(key);
 const inside=$('main'),first=document.body.dataset.initial;
 if(html!==null&&(!first||first!==key))inside.innerHTML=html;
 delete document.body.dataset.initial;
 paint(inside);
 document.documentElement.classList.remove('opening-route');
 let active=srcOf(current);
 if(current===blogId)for(const link of $$('.nav>a,.mobile>a,.foot a')){
  if((link.dataset.key||link.getAttribute('href'))===path(blogId))link.setAttribute('aria-current','page');
 }
 for(const arr of $$('.nav>a,.nav>div')){let a=arr.tagName==='A'?arr:$('a',arr);arr.classList.toggle('active',(a.dataset.key||a.getAttribute('href'))===path(active))}
 for(let a of $$('.drop a')){
  let raw=a.dataset.key||a.getAttribute('href'),parent=current;
  if(models.includes(current))parent=17;
  if(refs.includes(current))parent=15;
  if(current===72||current===73||current===48)parent=16;
  if(current>=94&&current<=97)parent=8;
  if(parent===14&&key.includes('/kalkulyatory/'))parent=14;
  if(raw===path(parent))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 }
 document.title=title;$$('[data-calc]').forEach(compute);if($('#drawing'))changePlan(true);if($('#spec'))specUpdate();
 connectNative();connectPick();relink();connectGroup();mountHall();mount61();
 if(!location.hash.startsWith('#part-')&&!location.hash.startsWith('#section-'))window.scrollTo({top:0,left:0,behavior:'instant'});
 if(query.get('at')==='process')requestAnimationFrame(()=>$('#process')?.scrollIntoView());
 else if(location.hash)requestAnimationFrame(jumpToBookmark);
}
if(typeof window!=='undefined'){
 window.addEventListener('hashchange',route);
 if(document.body.dataset.bundle==='pages'){
  document.addEventListener('click',e=>{let a=e.target.closest('a[href^="#/"]');if(!a)return;a.setAttribute('href',(document.body.dataset.prefix||'')+asFile(a.getAttribute('href')))},true)
 }
 route()
}