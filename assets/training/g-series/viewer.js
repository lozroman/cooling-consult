'use strict';
(function(){
const $=id=>document.getElementById(id), TAU=Math.PI*2;
const v=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
if(!window.THREE){$('loader').style.display='none';$('error').hidden=false;return}
const clamp=THREE.MathUtils.clamp, lerp=THREE.MathUtils.lerp;

const large=document.body.dataset.tower==='100';
const designation=large?'Г-100':'Г-60';
const optional=new Set(large?['frame','platform']:['platform','cabinet']);
let extended=false,raised=false,GROUND=large?0:-.072,door,mainLight;
function activePart(id){return extended || !optional.has(id)}
function snapshotName(){return 'PROMHOLOD_'+(large?'G-100':'G-60')+(extended?(large?'_platform':'_stairs_control'):'_base')}

const state={mode:'exterior',explode:1,flows:false,air:true,water:true,heat:true,paused:false,speed:1,labels:false,dimensions:false,auto:false,opacity:0,selected:null,tour:-1,tourPaused:false,solo:null,lift:false,door:false,view:'iso'};
const allParts=large?[{id:'body',n:'01',name:'Корпус и каркас',short:'Корпус',desc:'Две круглые горловины открываются в общую нижнюю камеру. Отсюда воздух поднимается через ороситель к открытому верхнему срезу. Боковые панели сплошные. Оба патрубка выведены по центру задней стенки.',facts:[['Д × Ш × В','2600 × 2300 × 3374 мм'],['Материал','Сталь, 3 мм'],['Воздухозабор','Фронтальный']],anchor:[1.13,2.44,.63],label:[1.45,2.67,.42]},
{id:'guard',n:'02',name:'Обечайки и решётки',short:'Защитные решётки',desc:'Две кольцевые обечайки формируют входы воздуха. Снаружи на них установлены защитные решётки с квадратными ячейками.',facts:[['Воздухозаборники','2 шт.'],['Крепление','Фланцевое'],['Отметка','Нижняя секция']],anchor:[.85,1.39,1.29],label:[1.41,1.6,1.43]},
{id:'rotor',n:'03',name:'Рабочие колёса',short:'Рабочие колёса',desc:'Два осевых колеса затягивают наружный воздух и направляют его в камеру под оросителем. При осмотре можно поставить вращение на паузу.',facts:[['Количество','2 шт.'],['Оси','Горизонтальные'],['Режим','Нагнетание']],anchor:[.546,1.063,1.236],label:[1.22,.67,1.42]},
{id:'motor',n:'04',name:'Двигатели и опоры',short:'Электродвигатели',desc:'За каждым колесом показан свой двигатель. Лапы двигателей опираются на общие поперечные балки. Валы, клеммные коробки и рёбра охлаждения видны при осмотре узла.',facts:[['Количество','2 шт.'],['На вентилятор','3 кВт'],['Суммарно','6 кВт']],anchor:[.63,1.09,.849],label:[1.32,1.33,.25]},
{id:'fill',n:'05',name:'Ороситель из ПНД',short:'Ороситель',desc:'Вода растекается по поверхности сетчатых трубок. Воздух проходит между ними вверх. Часть воды испаряется, и оставшаяся вода охлаждается.',facts:[['Материал','ПНД'],['Поток воздуха','Снизу вверх'],['Поток воды','Сверху вниз']],anchor:[1.06,2.17,.41],label:[1.65,2.06,-.12]},
{id:'distribution',n:'06',name:'Распределение воды',short:'Коллектор и форсунки',desc:'Вода поступает по центру задней стенки через верхний патрубок. Продольный коллектор питает поперечные ветви с форсунками над оросителем.',facts:[['Подача','60–100 м³/ч'],['Форсунки','ПНД'],['Расстановка','Условная']],anchor:[.82,2.924,.047],label:[1.7,2.91,-.26]},
{id:'eliminator',n:'07',name:'Каплеуловитель',short:'Каплеуловитель',desc:'Над форсунками расположены кассеты с изогнутыми пластинами. При повороте воздушного потока капли оседают на стенках каналов и стекают обратно.',facts:[['Каналы','Волнообразные'],['Расположение','Над форсунками'],['Выход воздуха','Вверх']],anchor:[.4,3.291,.07],label:[.21,3.65,-.67]},
{id:'basin',n:'08',name:'Поддон и отвод воды',short:'Поддон и слив',desc:'Вода с оросителя стекает по наклонному днищу к нижнему патрубку в центре задней стенки. Для осмотра уклона оставьте на экране только этот узел.',facts:[['Отвод','Самотёком'],['Подключение','Сзади, по центру'],['Днище','С уклоном']],anchor:[.95,.265,-.63],label:[1.52,.38,-.7]},{id:'frame',n:'09',name:'Опорная рама',short:'Опорная рама',desc:'Верхние балки опираются на четыре составные стойки. Между стойками установлены крестовые связи. Кнопка «Приподнять градирню» показывает места опирания на раму.',facts:[['Стоек','4 шт.'],['Отметка опирания','+2,000 м'],['Общая высота','5374 мм']],anchor:[1.01,-1.323,.947],label:[1.57,-1.02,1.27]},
{id:'platform',n:'10',name:'Площадка обслуживания',short:'Площадка',desc:'Настил расположен перед вентиляторами. Продольные балки и подкосы поддерживают консоли. По трём сторонам настила проходят поручни и бортовая полоса.',facts:[['Настил','Решётчатый'],['Вылет от панели','1100 мм'],['Ограждение','1100 мм']],anchor:[.52,.024,2.216],label:[1.55,.29,2.37]},]:[ {id:'body',name:'Корпус и силовой каркас',short:'Корпус',n:'01',desc:'Гнуто-сварной стальной корпус сохраняет заданный путь воздуха. У нижнего вентилятора оставлено сквозное круглое воздуховходное окно, верх градирни открыт.',facts:[['Габариты корпуса','2600 × 1480 × 3394 мм'],['Материал корпуса','Ст3 · 3 мм'],['Покрытие','Грунт + ПУ-эмаль']],anchor:[.74,2.5,.95],label:[-.15,2.65,1.25]},
 {id:'guard',name:'Обечайка и защитная сетка',short:'Защита вентилятора',n:'02',desc:'Кольцевая обечайка направляет нагнетаемый воздух в нижнюю камеру. Болтовой фланец и проволочная сетка показаны объёмными деталями. Сетка не закрывает проход воздуха.',facts:[['Расположение','Нижняя секция'],['Рабочее колесо','Ø1000 мм'],['Путь воздуха','Снаружи → внутрь']],anchor:[.39,1.5,1.4],label:[.75,1.7,1.65]},
 {id:'rotor',name:'Осевое рабочее колесо',short:'Рабочее колесо',n:'03',desc:'Лопасти из армированного полиамида установлены в разъёмной ступице. Угол установки лопастей можно менять. Профиль лопастей и крепления показаны условно.',facts:[['Диаметр колеса','1000 мм'],['Лопасти','Армированный полиамид'],['Угол установки','Регулируемый']],anchor:[0,1.14,1.28],label:[.65,.92,1.85]},
 {id:'motor',name:'Двигатель и опорная рама',short:'Двигатель',n:'04',desc:'Электродвигатель расположен за рабочим колесом на горизонтальной оси. Показаны охлаждающие рёбра, клеммная коробка, вал и лапы с болтовым креплением к стальным опорам.',facts:[['Электрическая мощность','5,5 кВт'],['Степень защиты','IP55'],['Регулирование','Преобразователь частоты']],anchor:[.15,1.17,.82],label:[.95,1.37,.6]},
 {id:'fill',name:'Капельно-плёночный ороситель',short:'Ороситель ПНД',n:'05',desc:'Пакет из сетчатых ПНД-трубок создаёт развитую поверхность контакта. Вода стекает по сетке вниз, а воздух свободно проходит вверх между трубками и через их ячейки.',facts:[['Материал','ПНД'],['Конструкция','Сетчатые трубки'],['Площадь орошения','3,848 м²']],anchor:[.60,2.25,.36],label:[1.22,2.35,.1]},
 {id:'distribution',name:'Водораспределение и сопла',short:'Коллектор и форсунки',n:'06',desc:'Нагретая вода поступает по верхнему патрубку Ø133 мм в коллектор и через тангенциальные сопла распыляется над оросителем. Ответвления и число сопел показаны как реконструкция.',facts:[['Входной патрубок','Ø133 мм'],['Тип сопел','Тангенциальные · ПНД'],['Напор перед соплами','4–7 м вод. ст.']],anchor:[.41,3.02,.02],label:[1.15,3.15,-.45]},
 {id:'eliminator',name:'Волнообразный каплеуловитель',short:'Каплеуловитель',n:'07',desc:'ПНД-листы образуют извилистые проходы для воздуха. Унесённые капли осаждаются на листах и возвращаются вниз, а нагретый влажный воздух выходит через верхний срез.',facts:[['Материал','ПНД'],['Форма элементов','Волнообразные листы'],['Расположение','Над водораспределением']],anchor:[.4,3.28,.1],label:[.15,3.78,-.7]},
 {id:'basin',name:'Наклонный водосборный поддон',short:'Поддон и слив',n:'08',desc:'Охлаждённая вода собирается под оросителем. Дно поддона имеет уклон к заднему сливному патрубку Ø159 мм, откуда вода самотёком отводится к приёмному баку за пределами этой модели.',facts:[['Сливной патрубок','Ø159 мм'],['Дно поддона','С уклоном к сливу'],['Пример охлаждения','35 → 30 °C']],anchor:[.56,.28,-.7],label:[1.3,.45,-.8]},
 {id:'platform',name:'Площадка обслуживания',short:'Площадка и лестница',n:'09',desc:'С тыльной стороны наклонная лестница ведёт к Г-образной площадке. С неё можно обслуживать верхнюю секцию. Настил на отметке +2,15 м показан условно.',facts:[['Настил','Просечно-вытяжной лист'],['Каркас','Швеллер 10П / труба 100 × 100'],['Принятая ширина','800 мм · условно']],anchor:[-1.25,2.16,.7],label:[-1.9,2.3,.2]},
 {id:'cabinet',name:'Шкаф частотного управления',short:'Шкаф управления',n:'10',desc:'Регулятор сравнивает заданную и измеренную температуру воды и меняет скорость вентилятора. Откройте дверь, чтобы увидеть компоновку частотного преобразователя, автоматов и клемм.',facts:[['Функция','Регулирование температуры'],['Обратная связь','Датчик температуры воды'],['Размеры модели','600 × 300 × 800 мм']],anchor:[1.58,1.15,-1.04],label:[2.08,1.6,-1.2]}
];
const parts=allParts.slice(0,8);
const byId=Object.fromEntries(parts.map(p=>[p.id,p]));
let scene,camera,renderer,root,selection,waterSurface,waterMaterial,rotor,envMap,shadowFloor;
let orbit={target:v(0,1.72,-.35),r:8.1,th:.66,ph:1.09},desired={target:v(0,1.72,-.35),r:8.1,th:.66,ph:1.09};
let stageWidth=1,stageHeight=1,frameCount=0,clock=0,lastTime=0,tourTime=0,raf=0,freeze=false,ready=false;
const movable=[],panels=[],pickables=[],flowItems=[],flowGroups={},labelItems=[],dimItems=[],nozzlePositions=[];
const groups={}, geoms={}, mats={}, rotorBodies=[];
let seed=792642;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const matrix=new THREE.Matrix4(),dummy=new THREE.Object3D();
function material(name,color,metalness=.3,roughness=.48,extra={}){const m=new THREE.MeshStandardMaterial({color,metalness,roughness,envMapIntensity:.65,...extra});m.color.convertSRGBToLinear();if(m.emissive)m.emissive.convertSRGBToLinear();return mats[name]=m;}
function initMaterials(){
 material('paint',0xb0b9b7,.32,.47);material('paintEdge',0x889797,.43,.4);material('paintLight',0xc2cac8,.35,.43);
 material('steel',0x7c8d91,.72,.29);material('zinc',0xb6c4c5,.65,.33);material('darkSteel',0x455b60,.6,.38);
 material('motor',0x556d70,.48,.41);material('motorDark',0x354e53,.55,.42);material('blade',0xb5c6b3,.12,.4,{side:THREE.DoubleSide});
 material('hdpe',0x273a3e,.07,.51);material('hdpeEdge',0x4c666b,.1,.46);material('nozzle',0x344c50,.05,.44);
 material('black',0x27383b,.13,.57);material('gasket',0x18282c,.03,.7);material('orange',0xe39743,.15,.44);
 material('red',0xc5554c,.23,.35);material('blue',0x4d97b3,.25,.4);material('green',0x43a083,.1,.37,{emissive:0x154e39,emissiveIntensity:.15});
 material('white',0xe7edeb,.12,.55);material('deck',0x819493,.6,.42);material('floor',0xe8edeb,.02,.91);material('concrete',0xc6ceca,.02,.96);
 material('wire',0x394a4d,.25,.47);material('water',0x55b4cb,.14,.19,{transparent:true,opacity:.58,depthWrite:false,side:THREE.DoubleSide});
}
function group(id,parent=root,exp=[0,0,0]){const g=new THREE.Group();g.name=id;parent.add(g);g.userData.owner=id;groups[id]=g;movable.push({g,base:g.position.clone(),exp:v(...exp)});return g;}
function sub(parent,name){const g=new THREE.Group();g.name=name;parent.add(g);return g;}
function add(g,geo,mat,pos=[0,0,0],rot=[0,0,0],scale=[1,1,1]){const m=new THREE.Mesh(geo,mat);m.position.set(...pos);m.rotation.set(...rot);m.scale.set(...scale);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
function box(g,size,pos,mat=mats.paint,rot=[0,0,0]){return add(g,geoms.box||(geoms.box=new THREE.BoxGeometry(1,1,1)),mat,pos,rot,size);}
function cylinder(g,r,h,pos,mat=mats.steel,axis='y',r2=r,segs=24,open=false){const key=[r,r2,h,segs,open].join('_');const geo=geoms[key]||(geoms[key]=new THREE.CylinderGeometry(r,r2,h,segs,1,open));return add(g,geo,mat,pos,axis==='z'?[Math.PI/2,0,0]:axis==='x'?[0,0,Math.PI/2]:[0,0,0]);}
function beam(g,a,b,width,depth,mat=mats.darkSteel){const pa=v(...a),pb=v(...b),mid=pa.clone().add(pb).multiplyScalar(.5),m=box(g,[width,pa.distanceTo(pb),depth],mid.toArray(),mat);m.quaternion.setFromUnitVectors(v(0,1,0),pb.sub(pa).normalize());return m;}
function rod(g,a,b,r,mat=mats.steel,segs=8){const pa=v(...a),pb=v(...b),len=pa.distanceTo(pb),m=cylinder(g,r,len,pa.clone().add(pb).multiplyScalar(.5).toArray(),mat,'y',r,segs);m.quaternion.setFromUnitVectors(v(0,1,0),pb.sub(pa).normalize());return m;}
function tube(g,ro,ri,len,pos,mat=mats.paintEdge,axis='z',segs=48){const s=new THREE.Shape();s.absarc(0,0,ro,0,TAU,false);const h=new THREE.Path();h.absarc(0,0,ri,0,TAU,true);s.holes.push(h);const geo=new THREE.ExtrudeGeometry(s,{depth:len,bevelEnabled:false,curveSegments:segs/2});geo.translate(0,0,-len/2);const m=add(g,geo,mat,pos);if(axis==='x')m.rotation.y=Math.PI/2;if(axis==='y')m.rotation.x=Math.PI/2;return m;}
function torus(g,r,t,pos,mat=mats.steel,rot=[0,0,0],segs=64){const key=`tor${r}_${t}_${segs}`,geo=geoms[key]||(geoms[key]=new THREE.TorusGeometry(r,t,6,segs));return add(g,geo,mat,pos,rot);}
function bolt(g,pos,axis='z',r=.008){cylinder(g,r,.008,pos,mats.zinc,axis,r,6);const q=pos.slice();q[axis==='x'?0:axis==='y'?1:2]+=.005;cylinder(g,r*1.35,.0018,q,mats.steel,axis,r*1.35,12);}
function angle(g,a,b,s=.045,t=.003,mat=mats.paintEdge){const pa=v(...a),pb=v(...b),length=pa.distanceTo(pb),gg=sub(g,'angle');gg.position.copy(pa.clone().add(pb).multiplyScalar(.5));gg.quaternion.setFromUnitVectors(v(0,1,0),pb.sub(pa).normalize());box(gg,[s,length,t],[s/2,0,0],mat);box(gg,[t,length,s],[0,0,s/2],mat);return gg;}
function channel(g,a,b,h=.1,breadth=.046,t=.005,mat=mats.deck){const pa=v(...a),pb=v(...b),length=pa.distanceTo(pb),gg=sub(g,'channel');gg.position.copy(pa.clone().add(pb).multiplyScalar(.5));gg.quaternion.setFromUnitVectors(v(0,1,0),pb.sub(pa).normalize());box(gg,[t,length,h],[0,0,0],mat);box(gg,[breadth,length,t],[breadth/2-t/2,0,h/2-t/2],mat);box(gg,[breadth,length,t],[breadth/2-t/2,0,-h/2+t/2],mat);return gg;}
function plate(g,lines,w,h,pos,rot=[0,0,0],background='#e4e9e5',color='#3f6167'){
 const c=document.createElement('canvas');c.width=1024;c.height=Math.max(192,Math.round(1024*h/w));const ctx=c.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,c.width,c.height);ctx.strokeStyle=color+'55';ctx.lineWidth=4;ctx.strokeRect(12,12,c.width-24,c.height-24);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';
 lines.forEach((line,i)=>{ctx.font=`${i===0?'600':'400'} ${Math.min(150,c.height/(lines.length+1)*(i===0?.83:.54))}px Segoe UI, Arial`;ctx.fillText(line,512,(i+1)*c.height/(lines.length+1),960)});
 const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=4;const mat=new THREE.MeshBasicMaterial({map:tx,toneMapped:false});const m=add(g,new THREE.PlaneGeometry(w,h),mat,pos,rot);m.castShadow=false;return m;
}
function mergeRaw(geos){let count=0;const all=geos.map(g=>{const n=g.index?g.toNonIndexed():g;count+=n.attributes.position.count;return n});const ps=new Float32Array(count*3),ns=new Float32Array(count*3),uvs=new Float32Array(count*2);let o=0;all.forEach(g=>{if(!g.attributes.normal)g.computeVertexNormals();const n=g.attributes.position.count;ps.set(g.attributes.position.array,o*3);ns.set(g.attributes.normal.array,o*3);if(g.attributes.uv)uvs.set(g.attributes.uv.array,o*2);o+=n});const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(ps,3));r.setAttribute('normal',new THREE.BufferAttribute(ns,3));r.setAttribute('uv',new THREE.BufferAttribute(uvs,2));r.computeBoundingSphere();return r;}
function optimize(g){for(const ch of [...g.children])if(ch.isGroup)optimize(ch);const bins=new Map();g.children.filter(o=>o.isMesh&&!o.isInstancedMesh&&!o.userData.dynamic&&!Array.isArray(o.material)).forEach(o=>{if(o.material.map)return;const k=o.material.uuid;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(o)});for(const arr of bins.values()){if(arr.length<2)continue;const gs=arr.map(o=>{o.updateMatrix();return o.geometry.clone().applyMatrix4(o.matrix)});const m=new THREE.Mesh(mergeRaw(gs),arr[0].material);m.castShadow=arr.some(o=>o.castShadow);m.receiveShadow=true;g.add(m);for(const o of arr)g.remove(o);for(const gg of gs)gg.dispose();}}
function panelShape(w,h,hole,thickness=.003){const s=new THREE.Shape();s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2);s.lineTo(-w/2,h/2);s.closePath();if(hole){const p=new THREE.Path();p.absarc(hole[0],hole[1],hole[2],0,TAU,true);s.holes.push(p)}const geo=new THREE.ExtrudeGeometry(s,{depth:thickness,bevelEnabled:false,curveSegments:64});geo.translate(0,0,-thickness/2);return geo;}
const hidden=new Set(),ghosted=new Set();
let guideGroup,focusNow=null,dirty=true;
const hotZ=large?-.97:-1.3, centers=large?[-.546,.546]:[0], axisY=large?1.063:1.14, drainX=0;
const topH=large?3.374:3.394, halfW=large?1.15:.74, topBase=large?3.149:3.18;
function makeLattice(len){
 const points=[],normals=[],idx=[], n=large?26:20,d=10,rad=.037;
 // Open, interwoven polymer tubes. Use shared vertices at the ends of each strand.
 for(let sign of [-1,1])for(let k=0;k<d;k++){
 const off=points.length/3,da=sign*Math.PI/d;
 for(let j=0;j<=n;j++){
 const t=k*TAU/d+j*da,R=v(0,Math.cos(t),Math.sin(t)),T=v(len/n,-rad*Math.sin(t)*da,rad*Math.cos(t)*da).normalize(),B=T.clone().cross(R);
 const p=v(-len*.5+len*j/n,0,0).addScaledVector(R,rad);
 for(let m=0;m<3;m++){
 let a=m*TAU/3,N=R.clone().multiplyScalar(Math.cos(a)).addScaledVector(B,Math.sin(a));
 points.push(...p.clone().addScaledVector(N,.00155).toArray());normals.push(...N.toArray());
 if(j){let b=off+3*j+m,c=off+3*j+(m+1)%3;idx.push(b-3,c-3,b,b,c-3,c)}
 }}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));g.setIndex(idx);g.computeBoundingSphere();return g;
}
function faceBolt(g,x,y,z,axis='z',r=.011,sign=1,mat=mats.darkSteel){
 const p=[x,y,z];const ii=axis==='x'?0:axis==='y'?1:2;
 p[ii]+=sign*.0015;cylinder(g,r*1.35,.003,p,mats.steel,axis,r*1.35,12);
 p[ii]+=sign*.0055;cylinder(g,r,.008,p,mat,axis,r,6);
}
function profileZ(g,x,y,z,len,h,w,t,mat=mats.steel){
 box(g,[w,t,len],[x,y+(h-t)/2,z],mat);box(g,[w,t,len],[x,y-(h-t)/2,z],mat);box(g,[t,h-2*t,len],[x,y,z],mat)
}
function profileX(g,x,y,z,len,h,w,t,mat=mats.steel){
 box(g,[len,t,w],[x,y+(h-t)/2,z],mat);box(g,[len,t,w],[x,y-(h-t)/2,z],mat);box(g,[len,h-2*t,t],[x,y,z],mat)
}
function toggleClass(node,cn,on){if(node)node.classList.toggle(cn,!!on)}
function signPanel(g,u,z,y,w,h,top,small){
 const c=document.createElement('canvas');c.width=1280;c.height=Math.floor(1280*h/w);const ctx=c.getContext('2d');ctx.fillStyle='#15394e';ctx.fillRect(0,0,c.width,c.height);ctx.save();ctx.transform(1,0,-.32,1,120,0);for(let j=0;j<3;j++){ctx.fillStyle=['#11c5d3','#39d4d7','#98eff5'][j];ctx.fillRect(43+j*68,c.height*.21,47,c.height*.58)}ctx.restore();ctx.fillStyle='#fff';ctx.textBaseline='middle';ctx.font='bold 174px Segoe UI, sans-serif';ctx.fillText(top,405,c.height*.41,792);ctx.fillStyle='#b8dce6';ctx.font='600 54px Segoe UI, sans-serif';ctx.fillText(small,411,c.height*.743,772);
 const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;box(g,[w+.008,h+.008,.008],[u,y,z],mats.steel);add(g,new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx,toneMapped:false}),[u,y,z+.0048]).castShadow=false;
}
function build100(){
function makeBody(){
 const g=group('body'),ww=halfW,front=1.145,rear=-1.047,zmid=(front+rear)/2,dep=front-rear;
 const lower=.084,first=1.642,upper=2.749,edge=3.313;
 const inside=1.084;
 const graphite=material('seal',0x293439,.20,.51);
 const skin=material('silverSkin',0xc2c7ca,.29,.51);
 const trim=material('brushedCap',0xacb6bb,.46,.39);
 const clips=material('clamp',0x63717b,.7,.32);
 const highlight=material('metalCap',0xe6e9e9,.69,.32);
 const holeR=.485,topAxis=2.967,bottomAxis=.281;
 const steps=[lower,first,upper,edge];
 const eps=.0028;
 function foldedFace(w,h,fold){
   const geo=new THREE.BufferGeometry(),x=w*.5,y=h*.5;
   const corners=[[-x,-y,0],[x,-y,0],[x,y,0],[-x,y,0]],vertices=[];
   for(let j=0;j<4;j++){
     let a=corners[j],b=corners[(j+1)%4];
     vertices.push(...a,...b,0,0,fold,b[0],b[1],-.003,a[0],a[1],-.003,0,0,fold-.003,...a,a[0],a[1],-.003,...b,...b,a[0],a[1],-.003,b[0],b[1],-.003)
   }
   geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.computeVertexNormals();return geo
 }
 function wall(label,pos,theta,w,j,cut,exp,holes=[],fold=0){
   const y0=steps[j]+eps,y1=steps[j+1]-eps,y=(y0+y1)/2,h=y1-y0;
   const a=sub(g,label);a.position.set(pos[0],y,pos[1]);a.rotation.y=theta;
   let geo;
   if(!holes.length&&fold!==0){geo=foldedFace(w,h,fold)}
   else{
     const s=new THREE.Shape();s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2);s.lineTo(-w/2,h/2);s.closePath();
     for(const [x,cy,r] of holes){const p=new THREE.Path();p.absarc(x,cy-y,r,0,TAU,true);s.holes.push(p)}
     geo=new THREE.ExtrudeGeometry(s,{depth:.003,bevelEnabled:false,curveSegments:60});geo.translate(0,0,-.003)
   }
   add(a,geo,skin);
   for(let sign of [-1,1]){
    box(a,[w,.004,.021],[0,sign*(h/2-.002),-.012],trim);
    box(a,[.004,h,.016],[sign*(w/2-.002),0,-.010],trim)
   }
   if(j<2)box(a,[w,.0056,.008],[0,h/2+.0028,-.007],graphite);
   panels.push({g:a,base:a.position.clone(),exp:v(...exp),cut});
   return a
 }
 function tie(panel,x,side){
   const j=panel.userData.band;
   let y=side===1?(steps[j+1]-steps[j])*.5:-(steps[j+1]-steps[j])*.5;
   const mount=sub(panel,'sectionTie');mount.position.set(x,y,0);
   box(mount,[.060,.064,.006],[0,-side*.035,.003],clips);
   box(mount,[.057,.008,.042],[0,-side*.009,.020],highlight);
   for(let k of [-1,1]){
     box(mount,[.006,.043,.026],[k*.024,-side*.029,.017],trim,[side*.44,0,0]);
     rod(mount,[k*.024,-side*.047,.007],[k*.024,-side*.009,.037],.0032,highlight,6)
   }
   cylinder(mount,.0055,.067,[0,-side*.0335,.031],clips,'y',.0055,16);
   cylinder(mount,.011,.011,[0,-side*.019,.031],highlight,'y',.011,6);
   if(side<0)rod(mount,[0,.06,.031],[0,.089,.009],.006,highlight,8)
 }
 const fa=[],ba=[];
 for(let j=0;j<3;j++){
   const hF=j===0?centers.map(x=>[x,axisY,holeR]):[];
   const hR=j===0?[[0,bottomAxis,.110]]:j===2?[[0,topAxis,.080]]:[];
   let frontPanel=wall(['frontFan','frontUpper','frontTop'][j],[0,front],0,2*ww-.004,j,j!==0,[0,j*.029,j===0?.285:.94+j*.07],hF,j===0?0:-.021);
   let rearPanel=wall('rearBand'+j,[0,rear],Math.PI,2*ww-.004,j,false,[0,0,-.75],hR,j===1?-.004:0);
   frontPanel.userData.band=rearPanel.userData.band=j;fa.push(frontPanel);ba.push(rearPanel);
   for(const side of [-1,1]){
     wall((side<0?'left':'right')+['Lower','Middle','Top'][j],[side*ww,zmid],side*Math.PI/2,dep-.003,j,side>0,[side*1.07,j*.028,0],[],-.0038)
   }
   for(let a of [frontPanel,rearPanel]){
     const xx=(a===frontPanel)?[-ww+.064,0,ww-.064]:[-ww+.064,ww-.064];
     for(let x of xx){if(j<2)tie(a,x,1);if(j>0)tie(a,x,-1)}
   }
 }
 const shellY=(lower+first)/2;
 // A small identification plate and cable entry box at the fan section.
 const px=-.187,py=1.548;
 signPanel(fa[0],px,.006,py-shellY,.249,.087,'ПРОМХОЛОД',designation+'   /   2 × 3 кВт');
 const cb=sub(fa[0],'motorTerminal');cb.position.set(0,1.358-shellY,0);
 box(cb,[.127,.133,.067],[0,0,.0335],trim);box(cb,[.136,.14,.012],[0,0,.071],skin);
 box(cb,[.112,.113,.005],[0,0,.079],mats.paintLight);
 for(let x of [-.027,.027]){
   cylinder(cb,.012,.027,[x,.077,.034],clips,'y',.012,8);
   cylinder(cb,.0085,.063,[x,.112,.034],mats.zinc);
   rod(cb,[x,.143,.034],[x,.164,.013],.0085,mats.zinc);
   cylinder(cb,.012,.016,[x,.164,.008],graphite,'z',.012,12)
 }
 // Removable cover on the rear connection panel.
 {
    const inspection=sub(ba[0],'rearCover');inspection.position.set(0,.909-shellY,0);
    box(inspection,[.673,.741,.029],[0,0,.0145],trim);
    box(inspection,[.673,.743,.003],[0,0,.031],graphite);
    box(inspection,[.685,.754,.009],[0,0,.037],skin);
    for(let i=0;i<6;i++)for(let d of [-1,1]){
       cylinder(inspection,.0048,.0014,[-.32+i*.128,d*.357,.042],mats.steel,'z',.0048,16);
       if(i<5)cylinder(inspection,.0048,.0014,[.32*d,-.238+i*.119,.042],mats.steel,'z',.0048,16)
    }
 }
 // The internal structure is entirely inboard of the cladding.
 for(let s of [-1,1]){
   const hpost=ww-.035;
   for(let z of [rear+.041,front-.041])box(g,[.047,edge-lower-.004,.047],[s*hpost,(lower+edge)/2,z],mats.steel);
   for(let y of [lower+.028,first,upper,edge-.024]){
     box(g,[.035,.035,dep-.073],[s*hpost,y,zmid],mats.steel);
     box(g,[ww*2-.073,.035,.038],[0,y,zmid+s*(dep/2-.039)],mats.steel)
   }
   for(let zz of [rear+.04,front-.04])box(g,[.003,edge-lower,.004],[s*(ww-.002),(lower+edge)/2,zz+(zz>0?.038:-.038)],trim)
 }
 // Cap returns are narrow, leaving the air outlet fully open.
 for(let s of [-1,1]){
   box(g,[.052,.012,dep+.008],[s*(ww-.026),edge-.002,zmid],trim);
   box(g,[2*ww,.012,.042],[0,edge-.002,zmid+s*(dep*.5-.017)],trim)
 }
 for(let x of [inside,-inside])for(let z of [rear+.089,front-.089]){
   const sh=new THREE.Shape();sh.moveTo(-.06,0);sh.lineTo(.06,0);sh.lineTo(.02,.047);sh.lineTo(-.02,.047);sh.closePath();
   const h=new THREE.Path();h.absarc(0,.021,.014,0,TAU,true);sh.holes.push(h);
   box(g,[.122,.01,.065],[x,edge+.009,z],trim);
   add(g,new THREE.ExtrudeGeometry(sh,{depth:.009,curveSegments:24,bevelEnabled:false}),clips,[x,edge+.014,z-.0045])
 }
 {
   for(const x of [-1.01,1.01]){
     profileZ(g,x,.050,zmid,2.145,.068,.134,.008,mats.darkSteel);
     for(const z of [-.92,.963])box(g,[.218,.016,.205],[x,.008,z],mats.steel)
   }
   for(const z of [-1.013,-.6,.04,.68,1.104])profileX(g,0,.052,z,1.885,.064,.071,.007,mats.steel);
   for(let side of [-1,1]){
     for(let y of [1.672,2.692,3.125])box(g,[.057,.042,2.12],[side*1.089,y,.045],mats.steel);
     for(let z of [-.657,.043,.743])box(g,[.034,.465,.05],[side*1.104,2.911,z],mats.steel);
     for(let z of [-.01,.966])box(g,[.052,1.546,.067],[side*1.09,.90,z],mats.steel);
     box(g,[.015,.128,.332],[side*1.044,.86,.857],mats.darkSteel);box(g,[.043,.184,.078],[side*1.073,.86,.966],mats.steel);
     box(g,[.024,.049,.128],[side*1.043,.534,.211],mats.steel)
   }
 }
 for(const s of [-1,1]){
   box(g,[2*ww-.024,lower-.014,.018],[0,(lower+.014)/2,zmid+s*(dep/2-.012)],trim);
   box(g,[.014,lower-.014,dep-.022],[s*(ww-.016),(lower+.014)/2,zmid],trim);
   for(let t of [-1,1]){
     const x=t*(ww-.073),z=zmid+s*(dep/2+.018);
     box(g,[.074,.042,.006],[x,.049,z-s*.018],trim);
     const sh=new THREE.Shape();sh.moveTo(-.037,-.031);sh.lineTo(.037,-.031);sh.lineTo(.037,.016);sh.lineTo(.022,.031);sh.lineTo(-.022,.031);sh.lineTo(-.037,.016);sh.closePath();const h=new THREE.Path();h.absarc(0,.009,.009,0,TAU,true);sh.holes.push(h);
     add(g,new THREE.ExtrudeGeometry(sh,{depth:.005,bevelEnabled:false,curveSegments:12}),clips,[x,.03,z],[-Math.PI/2,0,s===1?Math.PI:0]);
   }
 }
 return g
}

function makeFan(){
 const guard=group('guard',root,[0,0,1.64]),rot=group('rotor',root,[0,0,1.13]),motor=group('motor',root,[0,0,.57]);
 const fanMat=material('polyamideFan',0xb7c5ad,.095,.46,{side:THREE.DoubleSide});
 const matRim=material('frontLip',0xbfc6c9,.35,.37),wireMat=material('weldedScreen',0x687278,.47,.42);
 const ringMat=material('meshSteel',0xbec5c8,.58,.32);
 const steel=material('shellFan',0x869099,.48,.41);
 const bore=material('bore',0x1d2c32,.28,.52);
 for(let fx of centers){
   const f=sub(guard,'intake');f.position.set(fx,axisY,0);
   // Rolled inlet ring and square wire screen, mounted ahead of the wheel.
   tube(f,.485,.465,.271,[0,0,1.1395],steel,'z',112);
   tube(f,.496,.467,.011,[0,0,1.1505],mats.paintEdge,'z',112);
   tube(f,.486,.464,.020,[0,0,1.015],mats.darkSteel,'z',112);
   tube(f,.466,.462,.268,[0,0,1.138],bore,'z',112);
   tube(f,.492,.462,.01,[0,0,1.279],steel,'z',112);
   tube(f,.507,.462,.007,[0,0,1.287],mats.zinc,'z',128);
   tube(f,.508,.466,.0095,[0,0,1.29525],matRim,'z',128);
   torus(f,.505,.0022,[0,0,1.297],mats.paintLight,[0,0,0],112);
   torus(f,.464,.002,[0,0,1.2975],mats.steel,[0,0,0],112);
   for(let j=0;j<24;j++){
      const a=j*TAU/24,xx=.486*Math.cos(a),yy=.486*Math.sin(a);
      tube(f,.0077,.0051,.0007,[xx,yy,1.2995],mats.steel,'z',16);
      cylinder(f,.0051,.0007,[xx,yy,1.29959],mats.zinc,'z',.0051,8)
   }
   for(let j=-7;j<=7;j++){
     let d=j*.0585,l=Math.sqrt(.466*.466-d*d);
     rod(f,[-l,d,1.2887],[l,d,1.2887],.00175,wireMat,8);
     rod(f,[d,-l,1.2853],[d,l,1.2853],.00175,wireMat,8)
   }

   const hub=sub(rot,'rotatingWheel');hub.position.set(fx,axisY,1.169);rotorBodies.push(hub);
   cylinder(hub,.104,.107,[0,0,.002],steel,'z',.119,64);
   cylinder(hub,.100,.022,[0,0,.065],mats.steel,'z',.104,64);
   cylinder(hub,.054,.021,[0,0,.085],mats.zinc,'z',.061,48);
   cylinder(hub,.027,.014,[0,0,.102],bore,'z',.027,6);
   for(let i=0;i<6;i++){
     const a=i*TAU/6,bg=sub(hub,'blade');bg.rotation.z=a;
     cylinder(bg,.029,.067,[.139,0,0],mats.steel,'x',.024,14);
     box(bg,[.04,.063,.058],[.135,0,0],ringMat);
     for(const side of [-.018,.018])faceBolt(bg,.134,side,.029,'z',.006);
     faceBolt(hub,.087*Math.cos(a),.087*Math.sin(a),.076,'z',.0065,1,mats.zinc);
     // A twisted, swept airfoil with a closed section at the tip.
     const p=[],indices=[],n=18,m=24;
     for(let q=0;q<=n;q++){
       const t=q/n,r=.151+.284*t,ch=.117+.018*Math.sin(t*Math.PI*.72)+.008*t,pitch=.69-.354*t;
       for(let j=0;j<m;j++){
         const u=.5*Math.cos(j*TAU/m),camber=(.014-.004*t)*(1-4*u*u),z=.006*Math.sin(j*TAU/m)*(1-.48*t)*(1-.55*u)+camber;
         p.push(r-.022*(u+.3)*(u+.3)*t*t,.011*t*t+u*ch*Math.cos(pitch)-z*Math.sin(pitch),u*ch*Math.sin(pitch)+z*Math.cos(pitch));
         if(q){let k=q*m+j,ll=q*m+(j+1)%m;indices.push(k-m,ll-m,k,k,ll-m,ll)}
       }
     }
     for(const k of [0,m*n])for(let i=1;i<m-1;i++)indices.push(k,k+i,k+i+1);
     let geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setIndex(indices);geo.computeVertexNormals();add(bg,geo,fanMat);
   }
   const m=sub(motor,'drive');m.position.set(fx,axisY,.87);
   cylinder(m,.104,.314,[0,0,0],mats.motor,'z',.104,48);
   for(let i=0;i<28;i++){
     const a=TAU*i/28;
     box(m,[.005,.023,.278],[.113*Math.cos(a),.113*Math.sin(a),0],mats.motor,[0,0,a-Math.PI/2]);
   }
   for(const k of [-1,1]){
     cylinder(m,.121,.023,[0,0,k*.155],steel,'z',.121,48);
     cylinder(m,.086,.016,[0,0,k*.17],mats.steel,'z',.084,48);
     for(let j=0;j<8;j++)faceBolt(m,.099*Math.cos(TAU*j/8),.099*Math.sin(TAU*j/8),k*.1665,'z',.006,k)
   }
   cylinder(m,.026,.13,[0,0,.236],mats.zinc,'z',.026,32);
   cylinder(m,.122,.084,[0,0,-.209],mats.motorDark,'z',.112,48);
   for(let ii=-6;ii<=6;ii++){
     const x=ii*.015,ext=Math.sqrt(.103**2-x*x);
     box(m,[.005,ext*2,.005],[x,0,-.253],mats.steel)
   }
   box(m,[.113,.073,.12],[0,.14,0],mats.motor);box(m,[.132,.014,.132],[0,.183,0],mats.motorDark);
   for(let d of [-1,1])for(let e of [-1,1])faceBolt(m,d*.048,.190,e*.047,'y',.004);
   cylinder(m,.017,.041,[.071,.146,0],mats.gasket,'x',.017,6);
   for(let k of [-1,1]){
     box(m,[.061,.021,.252],[k*.094,-.135,0],mats.motor);
     box(m,[.024,.072,.211],[k*.073,-.098,0],mats.motor);
     for(let z of [-.091,.091])faceBolt(m,k*.106,-.124,z,'y',.009,1,mats.zinc)
   }
   plate(m,['3 кВт'],.127,.057,[.127,.004,.014],[0,Math.PI/2,0],'#bcced8','#132e42');
 }
 for(let z of [.779,.961]){
  profileX(motor,0,axisY-.191,z,2.009,.091,.081,.008,mats.darkSteel);
  for(let side of [-1,1]){
   box(motor,[.032,.21,.162],[side*1.0205,.861,z],mats.steel);
   for(let h of [.79,.934])for(let k of [-1,1])faceBolt(motor,side*1.0045,h,z+k*.056,'x',.011,-side)
  }
 }
 for(let sign of [-1,1]){
   box(motor,[.053,.040,1.105],[sign*1.083,.534,.498],mats.steel);
   beam(motor,[sign*1.055,.547,.212],[sign*.991,.829,.781],.041,.051,mats.steel);
 }
 return guard;
}
function makeFill(){
 const g=group('fill',root,[0,.423,0]);
 const rows=9,cols=22,z0=-.929;
 const ins=new THREE.InstancedMesh(makeLattice(2.11),mats.hdpe,rows*cols);
 ins.name='HDPE_lattice_tubes';ins.frustumCulled=false;ins.receiveShadow=false;ins.castShadow=false;ins.userData.owner='fill';
 let n=0;for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
   dummy.position.set(0,1.76+i*.108,z0+j*.092+.02*(i%2));
   dummy.rotation.set(0,0,0);dummy.scale.setScalar(1);dummy.updateMatrix();ins.setMatrixAt(n++,dummy.matrix)
 }
 ins.instanceMatrix.needsUpdate=true;g.add(ins);
 for(let x of [-1.052,0,1.052]){
   for(let yy of [1.71,2.677])box(g,[.036,.022,2.054],[x,yy,.045],mats.steel)
 }
 for(let z of [-.979,-.305,.371,1.068]){
   for(let yy of [1.71,2.677])box(g,[2.12,.025,.031],[0,yy,z],mats.hdpeEdge)
   for(let x of [-1.062,1.062]){
     box(g,[.013,.992,.047],[x,2.193,z],mats.steel);
     for(const y of [1.716,2.675])faceBolt(g,x+Math.sign(x)*.0065,y,z,'x',.008,Math.sign(x))
   }
 }
}
function nozzleFlange(g,y,r,tint){
 const x=drainX,outer=r+.056,rad=r+.032;
 tube(g,r,r-.006,.269,[x,y,-1.1655],mats.steel,'z',72);
 tube(g,r+.012,r,.016,[x,y,-1.057],mats.paintEdge,'z',72);
 tube(g,r+.012,r,.025,[x,y,-1.079],mats.zinc);
 tube(g,r+.003,r,.009,[x,y,-1.216],mats.steel);
 tube(g,r+.016,r,.056,[x,y,-1.247],mats.zinc);
 const shape=new THREE.Shape();shape.absarc(0,0,outer,0,TAU,false);
 function hole(xx,yy,rr){let h=new THREE.Path();h.absarc(xx,yy,rr,0,TAU,true);shape.holes.push(h)}
 hole(0,0,r);
 for(let j=0;j<8;j++)hole(rad*Math.cos((j+.5)*TAU/8),rad*Math.sin((j+.5)*TAU/8),.0105);
 add(g,new THREE.ExtrudeGeometry(shape,{depth:.021,curveSegments:26,bevelEnabled:false}),mats.zinc,[x,y,-1.295]);
 tube(g,r+.011,r,.005,[x,y,-1.2975],mats.zinc);
 const port=sub(g,y>1?'hotConnection':'coldConnection');port.position.set(x,y,-1.30);port.userData.axis=[0,0,-1];
}
function makeDistribution(){
 const g=group('distribution',root,[0,.956,0]);
 nozzleFlange(g,2.967,.0795,mats.red);
 tube(g,.0795,.0735,1.934,[drainX,2.967,-.064],mats.paintEdge,'z',64);
 cylinder(g,.082,.012,[drainX,2.967,.909],mats.steel,'z',.082,48);
 for(let z of [-.657,.043,.743]){
   cylinder(g,.031,1.89,[0,2.954,z],mats.steel,'x',.031,32);
   for(let s of [-1,1]){
     cylinder(g,.035,.024,[s*.937,2.954,z],mats.zinc,'x',.035,12);
     box(g,[.202,.013,.055],[s*.998,2.911,z],mats.steel);
     box(g,[.022,.117,.086],[s*1.092,2.948,z],mats.steel);
     torus(g,.037,.004,[s*.91,2.954,z],mats.darkSteel,[0,Math.PI/2,0],32);
     for(let r of [-1,1])rod(g,[s*.91,2.954,z+r*.037],[s*.91,2.899,z+r*.037],.004,mats.zinc);
   }
   for(let x of [-.815,-.27,.27,.815]){
    cylinder(g,.036,.042,[x,2.954,z],mats.darkSteel,'x',.036,24);
    cylinder(g,.019,.074,[x,2.899,z],mats.hdpe,'y',.019,24);
    cylinder(g,.032,.016,[x,2.878,z],mats.hdpeEdge,'y',.032,8);
    cylinder(g,.036,.036,[x,2.85,z],mats.nozzle,'y',.028,32);
    cylinder(g,.029,.017,[x,2.825,z],mats.hdpeEdge,'y',.016,24);
    torus(g,.017,.004,[x,2.817,z],mats.black,[Math.PI/2,0,0],24);
    cylinder(g,.009,.032,[x+.032,2.852,z-.011],mats.nozzle,'x',.009,12);
    nozzlePositions.push(v(x,2.813,z))
   }
 }
 for(const z of [-.844,.846]){
   torus(g,.084,.005,[drainX,2.967,z],mats.steel);
   for(let x of [drainX-.084,drainX+.084]){
    rod(g,[x,2.967,z],[x,3.126,z],.005,mats.steel);faceBolt(g,x,3.127,z,'y',.008)
   }
   box(g,[2.15,.027,.039],[0,3.108,z],mats.steel)
 }
}
function makeEliminator(){
 const g=group('eliminator',root,[0,1.55,0]);
 const p=[],ix=[],n=22;
 for(let j=0;j<=n;j++){
   let t=j/n;for(let z of [-.977,1.062])p.push(.018*Math.sin(TAU*t),3.149+.139*t,z);
   if(j){let b=2*j;ix.push(b-2,b-1,b,b-1,b+1,b)}
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();
 const mat=material('dropSeps',0x415767,.13,.48,{side:THREE.DoubleSide});
 const blades=new THREE.InstancedMesh(geo,mat,69);blades.frustumCulled=false;
 for(let i=0;i<69;i++){
   dummy.position.set(-1.037+i*.0305,0,0);dummy.rotation.set(0,0,0);dummy.scale.setScalar(1);dummy.updateMatrix();blades.setMatrixAt(i,dummy.matrix)
 }
 blades.instanceMatrix.needsUpdate=true;g.add(blades);
 for(let i=0;i<=6;i++){
   const z=-.985+i*.343;
   box(g,[2.142,.022,.028],[0,3.137,z],mats.hdpeEdge);
   box(g,[2.148,.015,.022],[0,3.2955,z],mats.zinc);
   for(let x of [-1.063,1.063]){
     box(g,[.015,.145,.032],[x,3.215,z],mats.hdpeEdge);
     faceBolt(g,x,3.303,z,'y',.008)
   }
 }
 for(let s of [-1,1])box(g,[.034,.017,2.116],[s*1.078,3.292,.045],mats.steel)
}
function makeBasin(){
 const g=group('basin',root,[0,0,-.44]);
 const z0=-1.043,z1=1.142,w=1.116,lev=.349;
 const y0=.106,y1=.482,alpha=Math.atan2(y1-y0,z1-z0),l=Math.hypot(y1-y0,z1-z0);
 box(g,[2*w,.009,l],[0,(y0+y1)/2,(z0+z1)/2],mats.paintEdge,[-alpha,0,0]);
 function wedge(points,depth,xc,mat){
   let sh=new THREE.Shape();points.forEach(([z,y],i)=>i?sh.lineTo(z,y):sh.moveTo(z,y));sh.closePath();let geo=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:false});geo.rotateY(-Math.PI/2);
   return add(g,geo,mat,[xc+depth/2,0,0])
 }
 for(let x of [-1.11,1.11])wedge([[z0,.085],[z1,.085],[z1,y1],[z0,y0]],.007,x,mats.steel);
 const end=z0+(lev-y0-.006)/(y1-y0)*(z1-z0);
 const liquid=wedge([[z0,y0+.006],[end,lev],[z0,lev]],2.209,0,mats.water);liquid.castShadow=false;
 for(let i=0;i<5;i++){
  const r=.055+i*.051;const o=add(g,new THREE.RingGeometry(r,r+.002,48),new THREE.MeshBasicMaterial({color:0xb9e9f8,transparent:true,opacity:.23,side:THREE.DoubleSide,depthWrite:false}),[.1,lev+.002,-.5],[-Math.PI/2,0,0]);o.userData.dynamic=true;o.castShadow=false;(g.userData.ripples??=[]).push(o);
 }
 nozzleFlange(g,.281,.1095,mats.blue);
}
function makeFrame(){
 const frame=group('frame'),deck=group('platform',root,[0,0,.91]);
 const steel=material('supportBlue',0x567389,.51,.39),web=material('girder',0x39586f,.45,.46),bright=material('post',0x91a9b8,.57,.34);
 const base=material('mount',0x314e63,.47,.41),edge=material('sill',0x7897ad,.51,.38);
 const xs=[-1.01,1.01],zs=[-.92,.963],end=2.245;
 function fin(x,y,z,theta,dir,span=.064,ht=.143){
   const f=new THREE.Shape();f.moveTo(0,0);f.lineTo(span,0);f.lineTo(span,.021*dir);f.lineTo(.013,ht*dir);f.lineTo(0,ht*dir);f.closePath();
   const geo=new THREE.ExtrudeGeometry(f,{depth:.012,bevelEnabled:false});geo.translate(.063,0,-.006);add(frame,geo,bright,[x,y,z],[0,theta,0])
 }
 for(let x of xs)for(let z of zs){
   box(frame,[.348,.033,.348],[x,-1.9835,z],base);box(frame,[.26,.022,.26],[x,-1.956,z],edge);
   for(let [b,t] of [[-1.945,-1.358],[-1.315,-.187]]){
    box(frame,[.126,t-b,.126],[x,(b+t)/2,z],steel);
    for(let i=0;i<4;i++){fin(x,b,z,i*TAU/4,1);fin(x,t,z,i*TAU/4,-1)}
   }
   for(let y of [-1.348,-1.325])box(frame,[.266,.020,.266],[x,y,z],bright);
   box(frame,[.257,.003,.257],[x,-1.3365,z],base);
   box(frame,[.257,.026,.26],[x,-.174,z],edge);
   box(frame,[.235,.016,.228],[x,-.008,z],mats.zinc);
   for(let i of [-1,1])for(let j of [-1,1]){
     const px=x+i*.097,pz=z+j*.097;
     cylinder(frame,.011,.097,[px,-1.336,pz],mats.steel,'y',.011,12);
     for(const side of [-1,1]){
       cylinder(frame,.022,.0045,[px,-1.3365+side*.024,pz],mats.steel,'y',.022,20);
       cylinder(frame,.018,.016,[px,-1.3365+side*.034,pz],mats.zinc,'y',.018,6)
     }
     let bx=x+i*.137,bz=z+j*.137;
     cylinder(frame,.014,.063,[bx,-1.942,bz],mats.darkSteel,'y',.014,16);
     cylinder(frame,.028,.007,[bx,-1.963,bz],bright,'y',.028,20);cylinder(frame,.022,.024,[bx,-1.947,bz],mats.zinc,'y',.022,6);
     faceBolt(frame,x+i*.102,-.187,z+j*.095,'y',.014,-1,mats.zinc)
   }
 }
 // Offset diagonals keep the two members of each X on separate planes.
 function diagonal(a,b,n,axis){
   const A=v(...a),B=v(...b),N=v(...n),E=B.clone().sub(A).normalize(),T=E.clone().cross(N).normalize();
   let geom=new THREE.BoxGeometry(1,1,1),matrix=new THREE.Matrix4().makeBasis(T,E,N);
   let m=add(frame,geom,edge,A.clone().lerp(B,.5).toArray());m.scale.set(.059,A.distanceTo(B),.013);m.quaternion.setFromRotationMatrix(matrix);
   for(let p of [A,B]){
     faceBolt(frame,...p.clone().addScaledVector(N,.0065).toArray(),axis,.014,axis==='x'?n[0]:n[2],mats.zinc)
   }
 }
 for(let side of [-1,1]){
   const x=side*1.01,z=side<0?zs[0]:zs[1];
   for(let dir of [-1,1]){
     const x1=dir*.951,z1=dir<0?-.861:.904,z2=dir<0?.904:-.861;
     diagonal([x1,-1.231,z+dir*.070],[-x1,-.265,z+dir*.070],[0,0,dir],'z');
     diagonal([x+dir*.070,-1.231,z1],[x+dir*.070,-.265,z2],[dir,0,0],'x');
     for(let h of [-1.231,-.265]){
      box(frame,[.154,.128,.126],[x-side*.014,h,z],steel);
      box(frame,[.126,.128,.151],[x,h,z-side*.0125],steel);
     }
   }
   profileZ(frame,x,-.0885,.043,2.218,.145,.143,.014,web);
   for(let h of [-.023,-.154])box(frame,[.146,.014,2.22],[x,h,.043],edge)
 }
 for(let zz of [-.92,-.42,.042,.502,.963])profileX(frame,0,-.0885,zz,1.873,.145,.118,.012,steel);
 for(let i=-2;i<=2;i++)for(let j=0;j<4;j++) {
   let start=[-.92,-.42,.042,.502,.963][j],stop=[-.92,-.42,.042,.502,.963][j+1];
   box(frame,[.052,.058,stop-start-.012],[i*.326,-.057,(start+stop)/2],web)
 }
 // Front service grating, flange splices, toe boards, mid rails, knee braces.
 for(let x of xs){
   profileZ(deck,x,-.0885,1.678,.99,.145,.143,.014,web);
   for(let k=0;k<2;k++)box(deck,[.177,.194,.015],[x,-.106,1.1595+.015*k],edge);
   for(let i of [-1,1])for(let j of [-1,1])faceBolt(deck,x+.065*i,-.107+.072*j,1.182,'z',.011,1,mats.zinc);
   const p=[x,-.754,1.026],q=[x,-.146,2.073];beam(deck,p,q,.073,.064,steel);
   box(deck,[.12,.176,.015],[x,-.754,1.0335],bright);
   box(deck,[.105,.016,.216],[x,-.169,2.061],bright);
   for(let h of [-.816,-.691])for(let i of [-1,1])faceBolt(deck,x+i*.041,h,1.041,'z',.009);
 }
 for(let z of [1.209,1.697,2.202])profileX(deck,0,-.098,z,2.384,.104,.082,.01,web);
 for(let i=0;i<63;i++)box(deck,[.009,.041,1.052],[-1.147+i*.037,-.025,1.696],bright);
 for(let j=0;j<12;j++)box(deck,[2.344,.009,.009],[0,-.008,1.181+j*.0932],edge);
 box(deck,[2.397,.12,.012],[0,.055,2.232],steel);
 for(let x of [-1.167,0,1.167]){
   box(deck,[.043,1.163,.043],[x,.4975,2.207],bright);
   box(deck,[.092,.182,.014],[x,-.04,2.24],edge);
   for(let h of [-.097,.013])faceBolt(deck,x,h,2.247,'z',.011);
   if(x){
    box(deck,[.043,1.163,.043],[x,.4975,1.199],bright);
    box(deck,[.012,.12,1.072],[x,.055,1.696],steel);
    box(deck,[.059,.118,1.079],[x,-.088,1.692],web);
    box(deck,[.047,.042,1.015],[x,1.079,1.698],bright);
    box(deck,[.033,.033,.965],[x,.559,1.703],edge);
    for(let z of [1.19,2.207])for(let i of [-1,1])faceBolt(deck,x+Math.sign(x)*.0295,-.083,z+.02*i,'x',.009,Math.sign(x))
   }
 }
 box(deck,[2.381,.042,.047],[0,1.079,2.207],bright);
 box(deck,[2.311,.033,.033],[0,.559,2.207],edge);
 guideGroup=new THREE.Group();guideGroup.name='mountGuides';root.add(guideGroup);
 const mat=new THREE.LineDashedMaterial({color:0x00a9b3,dashSize:.043,gapSize:.025,depthTest:false,transparent:true,opacity:.93});
 for(let x of xs)for(let z of zs){
   const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([v(x,0,z),v(x,1,z)]),mat);l.computeLineDistances();l.renderOrder=10;guideGroup.add(l);
   for(let y of [0,1]){const m=torus(guideGroup,.061,.012,[x,y,z],new THREE.MeshBasicMaterial({color:0x04c4d2,depthTest:false,transparent:true}),[Math.PI/2,0,0],32);m.userData.tip=y;m.renderOrder=11}
 }
 guideGroup.visible=false;
}
makeBody();makeFan();makeFill();makeDistribution();makeEliminator();makeBasin();makeFrame();
}
function build60(){
function newPanel(name,w,h,pos,rot,exp,cut,hole=null){const p=sub(groups.body,name);p.position.set(...pos);p.rotation.set(...rot);add(p,panelShape(w,h,hole),mats.paint);const t=.016;box(p,[w,t,.016],[0,h/2,0],mats.paintEdge);box(p,[w,t,.016],[0,-h/2,0],mats.paintEdge);box(p,[t,h,.016],[-w/2,0,0],mats.paintEdge);box(p,[t,h,.016],[w/2,0,0],mats.paintEdge);for(const xx of [-1,1])for(const yy of [-1,1]){box(p,[.035,.022,.014],[xx*(w/2-.055),yy*(h/2-.038),.013],mats.steel);bolt(p,[xx*(w/2-.055),yy*(h/2-.038),.025],'z',.007)}
 if(!hole&&h>.6){const positions=new Float32Array([-w/2+.025,-h/2+.025,.0018,w/2-.025,h/2-.025,.0018,-w/2+.025,h/2-.025,.0018,w/2-.025,-h/2+.025,.0018]);const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(positions,3));p.add(new THREE.LineSegments(gg,new THREE.LineBasicMaterial({color:0x92a2a1,transparent:true,opacity:.32})));}
 panels.push({g:p,base:p.position.clone(),exp:v(...exp),cut,opacity:1});return p;}
function makeBody(){
 const g=group('body');
 for(const x of [-.701,.701])for(const z of [-1.254,1.254]){const a=angle(g,[x,.035,z],[x,3.345,z],.04,.003,mats.paintEdge);a.rotation.y=(x>0?Math.PI:0)+(z<0?Math.PI/2:0)}
 for(const y of [.055,.55,1.82,2.73,3.34]){for(const x of [-.70,.70])angle(g,[x,y,-1.278],[x,y,1.278],.034,.003,mats.paintEdge);for(const z of [-1.251,1.251])angle(g,[-.719,y,z],[.719,y,z],.034,.003,mats.paintEdge)}
 // Front fan panel includes a real circular opening; no disc closes the intake.
 newPanel('frontFan',1.48,1.30,[0,1.2,1.298],[0,0,0],[0,0,.1],false,[0,-.06,.528]);
 newPanel('frontUpper',1.48,1.48,[0,2.60,1.298],[0,0,0],[0,.05,1.0],true);
 newPanel('frontBasin',1.48,.49,[0,.285,1.298],[0,0,0],[0,0,.35],false);
 for(const sign of [-1,1]){newPanel(sign>0?'rightLower':'leftLower',2.6,1.28,[sign*.739,1.19,0],[0,sign*Math.PI/2,0],[sign*1.1,0,0],sign>0);newPanel(sign>0?'rightUpper':'leftUpper',2.6,1.48,[sign*.739,2.6,0],[0,sign*Math.PI/2,0],[sign*1.1,.04,0],sign>0);newPanel(sign>0?'rightBasin':'leftBasin',2.6,.49,[sign*.739,.285,0],[0,sign*Math.PI/2,0],[sign*.65,0,0],sign>0)}
 const back=sub(g,'rear');back.position.set(0,1.69,-1.299);back.rotation.y=Math.PI;
 const s=new THREE.Shape();s.moveTo(-.74,-1.65);s.lineTo(.74,-1.65);s.lineTo(.74,1.65);s.lineTo(-.74,1.65);s.closePath();for(const [cy,r] of [[3.04-1.69,.0665],[.25-1.69,.0795]]){const hole=new THREE.Path();hole.absarc(0,cy,r,0,TAU,true);s.holes.push(hole)}const geo=new THREE.ExtrudeGeometry(s,{depth:.003,bevelEnabled:false,curveSegments:36});add(back,geo,mats.paint);panels.push({g:back,base:back.position.clone(),exp:v(0,0,-.75),cut:false});
 for(const y of [.55,1.85,3.34])box(back,[1.48,.018,.018],[0,y-1.69,0],mats.paintEdge);
 // Upper perimeter is open. Lifting eyes sit at the upper corners.
 for(const x of [-.70,.70])for(const z of [-1.24,1.24]){const gg=sub(g,'liftingEye');gg.position.set(x,3.347,z);const sh=new THREE.Shape();sh.moveTo(-.045,0);sh.lineTo(.045,0);sh.lineTo(.034,.038);sh.quadraticCurveTo(0,.056,-.034,.038);sh.closePath();const hp=new THREE.Path();hp.absarc(0,.029,.013,0,TAU,true);sh.holes.push(hp);add(gg,new THREE.ExtrudeGeometry(sh,{depth:.007,bevelEnabled:false,curveSegments:12}),mats.steel);box(gg,[.12,.006,.07],[0,0,0],mats.paintEdge)}
 const front=panels.find(p=>p.g.name==='frontUpper').g;signPanel(front,0,.006,.10,.56,.18,'ПРОМХОЛОД','Г-60   /   5,5 кВт');
 plate(panels.find(p=>p.g.name==='frontFan').g,['Г-60   5,5 кВт','Ø1000 / IP55'],.24,.10,[-.48,.43,.006]);
 // Factory warning decals are small surface labels, without invented handles.
 for(const x of [-.56,.56])plate(front,['!','ВРАЩАЮЩИЕСЯ ЧАСТИ'],.11,.11,[x,-.54,.006],[0,0,0],'#eadfba','#77683d');
 // Feet, support channels and anchor plates.
 for(const z of [-1.10,1.10]){channel(g,[-.72,.043,z],[.72,.043,z],.075,.045,.004,mats.paintEdge);for(const x of [-.62,.62]){box(g,[.16,.015,.16],[x,.014,z],mats.paintEdge);for(const dx of [-.045,.045])bolt(g,[x+dx,.027,z],'y',.009)}}
 return g;
}
function makeFan(){
 const guard=group('guard',root,[0,0,1.10]);
 tube(guard,.528,.510,.25,[0,1.14,1.175],mats.paintEdge);tube(guard,.558,.51,.012,[0,1.14,1.311],mats.zinc);
 torus(guard,.522,.005,[0,1.14,1.345],mats.zinc);torus(guard,.526,.004,[0,1.14,1.369],mats.steel);
 for(let i=0;i<24;i++){const a=i*TAU/24;bolt(guard,[.543*Math.cos(a),1.14+.543*Math.sin(a),1.323],'z',.006)}
 // A shallow domed protective mesh, not an opaque fan cover.
 const wg=sub(guard,"wireGuard");wire60(wg);
 rotor=group('rotor',root,[0,0,.65]);const spinning=sub(rotor,'rotatingWheel');spinning.position.set(0,1.14,1.265);rotorBodies.push(spinning);
 cylinder(spinning,.125,.087,[0,0,-.015],mats.steel,'z',.125,48);cylinder(spinning,.110,.014,[0,0,.034],mats.zinc,'z',.11,48);cylinder(spinning,.039,.032,[0,0,.054],mats.steel,'z',.039,32);cylinder(spinning,.018,.006,[0,0,.074],mats.darkSteel,'z',.018,24);
 for(let i=0;i<12;i++){
  const a=i*TAU/12,bg=sub(spinning,'adjustableBlade');bg.rotation.z=a;
  cylinder(bg,.019,.068,[.142,0,-.006],mats.zinc,'x',.019,12);box(bg,[.057,.049,.031],[.124,0,-.007],mats.steel);
  for(const y of [-.016,.016])bolt(bg,[.124,y,.013],'z',.006);
  const ps=[],uv=[],ix=[],nr=16,nc=10;
  for(let j=0;j<=nr;j++){const t=j/nr,r=.154+.342*t,chord=.052+.027*Math.sin(t*Math.PI*.7),pitch=.39-.23*t,sweep=.014*t*t;for(let k=0;k<=nc;k++){const u=k/nc-.5,camber=.012*Math.sin((u+.5)*Math.PI)*(1-.4*t);ps.push(r,sweep+u*chord*Math.cos(pitch),u*chord*Math.sin(pitch)+camber);uv.push(k/nc,t)}}
  for(let j=0;j<nr;j++)for(let k=0;k<nc;k++){const a=j*(nc+1)+k,b=a+nc+1;ix.push(a,b,a+1,a+1,b,b+1)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();add(bg,geo,mats.blade);
 }
 for(let i=0;i<12;i++){const a=i*TAU/12;bolt(spinning,[.092*Math.cos(a),.092*Math.sin(a),.046],'z',.006)}
 const motor=group('motor',root,[0,0,.22]);
 cylinder(motor,.106,.35,[0,1.14,.975],mats.motor,'z',.106,48);cylinder(motor,.123,.026,[0,1.14,1.158],mats.steel,'z',.123,48);cylinder(motor,.021,.1,[0,1.14,1.211],mats.steel,'z',.021,24);
 for(let i=0;i<24;i++){const a=i*TAU/24;const fin=box(motor,[.009,.029,.285],[.115*Math.cos(a),1.14+.115*Math.sin(a),.973],mats.motor);fin.rotation.z=a-Math.PI/2}
 cylinder(motor,.117,.05,[0,1.14,.775],mats.motorDark,'z',.117,48);for(let i=0;i<16;i++){const a=i*TAU/16;box(motor,[.005,.028,.026],[.104*Math.cos(a),1.14+.104*Math.sin(a),.748],mats.paintEdge,[0,0,a-Math.PI/2])}
 box(motor,[.12,.085,.115],[.035,1.292,.94],mats.motorDark);box(motor,[.132,.012,.128],[.035,1.34,.94],mats.motor);for(const x of [-.013,.083])for(const z of [.89,.99])bolt(motor,[x,1.351,z],'y',.004);
 for(const x of [-.09,.09]){box(motor,[.051,.038,.26],[x,1.014,.97],mats.motor);for(const z of [.88,1.06])bolt(motor,[x,1.04,z],'y',.008)}
 // Rectangular channels carry the motor. They are connected to the casing.
 for(const z of [.865,1.065]){channel(motor,[-.68,.968,z],[.68,.968,z],.075,.045,.004,mats.darkSteel);for(const x of [-.69,.69]){box(motor,[.065,.13,.10],[x,.963,z],mats.paintEdge);bolt(motor,[x,.99,z+.055],'z',.007)}}
 for(const x of [-.66,.66])beam(motor,[x,.59,.58],[x,.95,1.07],.03,.04,mats.darkSteel);
 plate(motor,['5,5 kW · IP55'],.13,.046,[.109,1.15,.95],[0,Math.PI/2,0]);
 support60(guard,motor);return {guard,rotor,motor};
}
function makeFill(){
 const g=group('fill',root,[0,.42,0]),tubeGeo=makeLattice(1.34),count=9*24,ins=new THREE.InstancedMesh(tubeGeo,mats.hdpe,count);ins.name='HDPE_lattice_tubes';ins.castShadow=false;ins.receiveShadow=false;ins.frustumCulled=false;ins.userData.owner='fill';
 let n=0;for(let row=0;row<9;row++)for(let col=0;col<24;col++){const z=-1.18+col*.1026+((row%2)*.008),y=1.79+row*.108;dummy.position.set(0,y,z);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();ins.setMatrixAt(n++,dummy.matrix)}ins.instanceMatrix.needsUpdate=true;g.add(ins);
 // Removable packets sit on open angle supports; air can pass between them.
 for(const x of [-.685,.685]){angle(g,[x,1.73,-1.25],[x,1.73,1.25],.045,.004,mats.steel);angle(g,[x,2.70,-1.25],[x,2.70,1.25],.035,.003,mats.steel)}
 for(const z of [-1.24,-.4,.4,1.24]){angle(g,[-.68,1.73,z],[.68,1.73,z],.035,.003,mats.steel);for(const x of [-.68,.68]){box(g,[.025,.99,.015],[x,2.21,z],mats.steel);bolt(g,[x,1.75,z+.012],'z',.006);bolt(g,[x,2.69,z+.012],'z',.006)}}
 return g;
}
function makeDistribution(){
 const g=group('distribution',root,[0,.97,0]);
 // The rear nozzle Ø133 continues directly into the longitudinal header.
 tube(g,.0665,.0605,2.64,[0,3.04,-.18],mats.paintEdge,'z',48);cylinder(g,.0665,.005,[0,3.04,1.143],mats.paintEdge,'z',.0665,48);
 tube(g,.071,.065,.038,[0,3.04,-1.425],mats.red);tube(g,.075,.0665,.012,[0,3.04,-1.31],mats.zinc);
 for(const z of [-.84,0,.84]){cylinder(g,.025,.90,[0,3.014,z],mats.steel,'x',.025,24);for(const x of [-.42,.42]){
   cylinder(g,.015,.064,[x,2.97,z],mats.hdpe,'y',.015,20);cylinder(g,.023,.027,[x,2.938,z],mats.nozzle,'y',.023,12);cylinder(g,.024,.022,[x,2.914,z],mats.nozzle,'y',.016,24);torus(g,.015,.003,[x,2.902,z],mats.black,[Math.PI/2,0,0],24);
   cylinder(g,.007,.027,[x+.023,2.932,z],mats.nozzle,'x',.007,12);nozzlePositions.push(v(x,2.90,z));
  }
  // Saddle brackets and studs tie the collector to upper rails.
  for(const x of [-.66,.66]){angle(g,[x,2.94,z-.05],[x,3.1,z-.05],.03,.003,mats.steel);rod(g,[x,3.025,z],[x>0?.45:-.45,3.025,z],.006,mats.steel)}
 }
 for(const z of [-1.06,1.06]){torus(g,.072,.004,[0,3.04,z],mats.steel);for(const x of [-.08,.08])rod(g,[x,3.04,z],[x,3.16,z],.003,mats.steel,6);beam(g,[-.12,3.16,z],[.12,3.16,z],.016,.025,mats.steel)}
 plate(g,['ВХОД Ø133','НАГРЕТАЯ ВОДА'],.17,.075,[.10,3.04,-1.48],[0,Math.PI,0],'#eadbd4','#a15342');
 return g;
}
function makeEliminator(){
 const g=group('eliminator',root,[0,1.56,0]);
 const ps=[],uv=[],idx=[],ny=14;
 for(let j=0;j<=ny;j++){const t=j/ny,x=.017*Math.sin(t*TAU),y=3.18+.15*t;for(const z of [-1.245,1.245]){ps.push(x,y,z);uv.push(t,(z+1.245)/2.49)}}
 for(let j=0;j<ny;j++){const a=j*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();const mat=mats.hdpe.clone();mat.side=THREE.DoubleSide;
 const blades=new THREE.InstancedMesh(geo,mat,39);blades.frustumCulled=false;for(let k=0;k<39;k++){dummy.position.set(-.665+k*.035,0,0);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();blades.setMatrixAt(k,dummy.matrix)}blades.castShadow=true;blades.receiveShadow=true;blades.instanceMatrix.needsUpdate=true;g.add(blades);
 for(const z of [-1.25,-.42,.42,1.25]){box(g,[1.41,.015,.021],[0,3.175,z],mats.hdpeEdge);box(g,[1.41,.012,.015],[0,3.333,z],mats.hdpeEdge);for(const x of [-.685,.685])box(g,[.024,.15,.025],[x,3.25,z],mats.hdpeEdge)}
 for(const x of [-.70,.70])angle(g,[x,3.165,-1.25],[x,3.165,1.25],.035,.003,mats.steel);
 return g;
}
function makeBasin(){
 const g=group('basin');
 const z0=-1.274,z1=1.274,y0=.082,y1=.49,geo=new THREE.BufferGeometry();const ps=[-.708,y0,z0,.708,y0,z0,.708,y1,z1,-.708,y1,z1];geo.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));geo.setIndex([0,2,1,0,3,2]);geo.computeVertexNormals();const floor=add(g,geo,mats.paintEdge);floor.material=mats.paintEdge.clone();floor.material.side=THREE.DoubleSide;
 for(const x of [-.713,.713]){const shape=new THREE.Shape();shape.moveTo(z0,.05);shape.lineTo(z1,.05);shape.lineTo(z1,y1);shape.lineTo(z0,y0);shape.closePath();const gg=new THREE.ExtrudeGeometry(shape,{depth:.004,bevelEnabled:false});gg.rotateY(-Math.PI/2);add(g,gg,mats.paintEdge,[x,0,0]);}
 tube(g,.0795,.0735,.30,[0,.25,-1.44],mats.paintEdge);tube(g,.084,.078,.035,[0,.25,-1.55],mats.blue);tube(g,.089,.0795,.012,[0,.25,-1.309],mats.zinc);
 // Horizontal free surface meets the sloped bottom; no water floats above the fan.
 const level=.325,endz=z0+(level-y0)/(y1-y0)*(z1-z0);waterSurface=add(g,new THREE.PlaneGeometry(1.395,endz-z0),mats.water,[0,level,(endz+z0)/2],[-Math.PI/2,0,0]);waterSurface.userData.dynamic=true;waterSurface.castShadow=false;waterMaterial=mats.water;
 const waterShape=new THREE.Shape();waterShape.moveTo(z0,y0+.004);waterShape.lineTo(endz,level);waterShape.lineTo(z0,level);waterShape.closePath();const wgeo=new THREE.ExtrudeGeometry(waterShape,{depth:1.397,bevelEnabled:false});wgeo.rotateY(-Math.PI/2);wgeo.translate(.6985,0,0);const wm=add(g,wgeo,mats.water);wm.castShadow=false;waterSurface.visible=false;
 for(let i=0;i<7;i++){const r=.047+i*.045;const o=add(g,new THREE.RingGeometry(r,r+.0015,64),new THREE.MeshBasicMaterial({color:0xb9e4e8,transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false}),[0,level+.002,-.8],[-Math.PI/2,0,0]);o.userData.dynamic=true;g.userData.ripples=(g.userData.ripples||[]).concat(o)}
 // Sensor pocket in the outlet; exact model and cabling are illustrative.
 cylinder(g,.0065,.105,[.015,.363,-1.44],mats.zinc,'y',.0065,12);cylinder(g,.014,.025,[.015,.425,-1.44],mats.steel,'y',.014,6);box(g,[.045,.042,.04],[.015,.457,-1.44],mats.motor);
 return g;
}
function makeFoundation(){
 const g=new THREE.Group();g.name='foundation';root.add(g);box(g,[2.02,.055,3.0],[0,-.044,-.02],mats.concrete);for(const x of [-.62,.62])for(const z of [-1.10,1.10]){box(g,[.28,.014,.28],[x,-.009,z],mats.darkSteel);for(const dx of [-.087,.087])for(const dz of [-.087,.087])bolt(g,[x+dx,.006,z+dz],'y',.008)}
 for(const x of [-.9,.9])for(let z=-1.35;z<1.4;z+=.55){const line=box(g,[.001,.0005,.11],[x,-.015,z],mats.paintEdge);line.castShadow=false;line.receiveShadow=false}
 optimize(g);return g;
}function support60(g,m){
 for(let i=0;i<12;i++){
 let a=TAU*i/12,x=Math.cos(a),y=Math.sin(a);
 rod(g,[.542*x,1.14+.542*y,1.315],[.525*x,1.14+.525*y,1.372],.0042,mats.steel);
 }
 torus(g,.51,.003,[0,1.14,1.369],mats.zinc);
 for(const side of [-1,1]){
 box(m,[.039,.475,.07],[side*.662,.742,.576],mats.darkSteel);
 box(m,[.117,.012,.12],[side*.655,.513,.577],mats.steel);
 box(m,[.039,.065,.51],[side*.662,.959,.818],mats.darkSteel);
 for(let z of [.865,1.065])box(m,[.049,.135,.107],[side*.713,.965,z],mats.paintEdge)
 }
}

function wire60(g){
 for(let d=0;d<2;d++)for(let j=-12;j<=12;j++){
  const t=j*.04,h=Math.sqrt(.51*.51-t*t),n=10;
  let path=new THREE.CatmullRomCurve3(Array.from({length:n+1},(_,i)=>{
   const a=-h+2*h*i/n;return v(d?a:t,1.14+(d?t:a),1.369+.039*(1-(a*a+t*t)/(.51*.51))-.0024*d)
  }));
  add(g,new THREE.TubeGeometry(path,n,.00135,5,false),mats.steel)
 }
 for(let i=0;i<8;i++){
   const a=i*TAU/8,sp=new THREE.CatmullRomCurve3(Array.from({length:6},(_,k)=>{let r=.123+.402*k/5;return v(r*Math.cos(a),1.14+r*Math.sin(a),1.371+.039*(1-r*r/(.525*.525)))}));
   add(g,new THREE.TubeGeometry(sp,10,.0031,6,false),mats.darkSteel)
 }
 torus(g,.123,.004,[0,1.14,1.408],mats.steel)
}
function deck(g,w,d,cx,y,cz){
 const sx=.075,sz=.042,shape=new THREE.Shape();shape.moveTo(-sx/2,0);shape.lineTo(0,sz/2);shape.lineTo(sx/2,0);shape.lineTo(0,-sz/2);shape.closePath();const hp=new THREE.Path();hp.moveTo(-sx/2+.005,0);hp.lineTo(0,-sz/2+.0035);hp.lineTo(sx/2-.005,0);hp.lineTo(0,sz/2-.0035);hp.closePath();shape.holes.push(hp);
 const key='deckcell';const geo=geoms[key]||(geoms[key]=new THREE.ExtrudeGeometry(shape,{depth:.004,bevelEnabled:false}));const coords=[];for(let row=0;row<Math.floor(d/(sz*.5));row++)for(let col=0;col<Math.floor(w/sx);col++){const x=-w/2+sx/2+col*sx+(row%2)*sx/2,z=-d/2+sz/2+row*sz/2;if(x+sx/2<w/2+.001&&z+sz/2<d/2+.001)coords.push([cx+x,y,cz+z])}
 const mesh=new THREE.InstancedMesh(geo,mats.deck,coords.length);coords.forEach((p,i)=>{dummy.position.set(...p);dummy.rotation.set(-Math.PI/2,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)});mesh.instanceMatrix.needsUpdate=true;mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);
 for(const x of [cx-w/2,cx+w/2])channel(g,[x,y-.047,cz-d/2],[x,y-.047,cz+d/2],.1,.046,.005,mats.deck);for(const z of [cz-d/2,cz+d/2])channel(g,[cx-w/2,y-.047,z],[cx+w/2,y-.047,z],.1,.046,.005,mats.deck);
 for(let z=cz-d/2+.4;z<cz+d/2-.1;z+=.4)angle(g,[cx-w/2,y-.025,z],[cx+w/2,y-.025,z],.05,.005,mats.darkSteel);
}
function railing(g,a,b){const pa=v(...a),pb=v(...b),length=pa.distanceTo(pb),n=Math.ceil(length/.9);for(let i=0;i<=n;i++){const p=pa.clone().lerp(pb,i/n);box(g,[.034,1.1,.034],[p.x,p.y+.55,p.z],mats.deck);box(g,[.09,.008,.09],[p.x,p.y+.012,p.z],mats.steel);for(const dx of [-.025,.025])bolt(g,[p.x+dx,p.y+.02,p.z],'y',.005)}for(const h of [.5,1.08])rod(g,[pa.x,pa.y+h,pa.z],[pb.x,pb.y+h,pb.z],.017,mats.deck,12);const gg=beam(g,[pa.x,pa.y+.07,pa.z],[pb.x,pb.y+.07,pb.z],.12,.003,mats.deck);gg.rotateY(Math.PI/2);}
function makePlatform(){
 const g=group('platform');
 deck(g,.8,2.6,-1.18,2.15,0);deck(g,2.16,.8,-.50,2.15,-1.70);
 const posts=[[-1.58,-1.22],[-1.58,1.22],[-.80,1.22],[-1.58,-2.05],[.54,-2.05],[.54,-1.37]];
 posts.forEach(([x,z])=>{box(g,[.10,2.04,.10],[x,1.045,z],mats.deck);box(g,[.24,.014,.24],[x,.029,z],mats.steel);box(g,[.34,.052,.34],[x,-.003,z],mats.concrete);for(const dx of [-.077,.077])for(const dz of [-.077,.077]){cylinder(g,.0065,.035,[x+dx,.045,z+dz],mats.zinc,'y',.0065,8);bolt(g,[x+dx,.066,z+dz],'y',.011)}
  for(const dx of [-.034,.034])bolt(g,[x+dx,2.095,z+.057],'z',.009);
 });
 for(const [a,b] of [[[-1.58,.22,-1.22],[-1.58,1.99,1.22]],[[-1.58,.22,1.22],[-1.58,1.99,-1.22]],[[-1.48,.22,-2.05],[.49,1.99,-2.05]],[[.49,.22,-2.05],[-1.48,1.99,-2.05]]])angle(g,a,b,.05,.005,mats.deck);
 railing(g,[-1.58,2.15,1.3],[-1.58,2.15,-2.10]);railing(g,[-1.58,2.15,1.30],[-.78,2.15,1.30]);railing(g,[-.77,2.15,-2.10],[.58,2.15,-2.10]);railing(g,[.58,2.15,-2.10],[.58,2.15,-1.30]);
 // The rear stair keeps the fan intake completely clear.
 const topZ=-2.10,bottomZ=-3.47,topY=2.15,bottomY=.07,stairX=-1.17;
 for(const x of [stairX-.335,stairX+.335]){channel(g,[x,bottomY,bottomZ],[x,topY,topZ],.1,.046,.005,mats.deck);box(g,[.20,.012,.22],[x,.025,bottomZ],mats.steel);for(const dz of [-.067,.067])bolt(g,[x,.04,bottomZ+dz],'y',.009)}
 for(let i=1;i<=10;i++){const t=i/10,y=bottomY+t*(topY-bottomY),z=bottomZ+t*(topZ-bottomZ)-.08;deck(g,.60,.175,stairX,y,z);for(const x of [stairX-.29,stairX+.29]){box(g,[.006,.07,.15],[x,y-.034,z],mats.steel);bolt(g,[x+(x<stairX?-.006:.006),y-.03,z],'x',.006)}}
 for(const x of [stairX-.35,stairX+.35]){for(const t of [0,.5,1]){const y=lerp(bottomY,topY,t),z=lerp(bottomZ,topZ,t);box(g,[.032,1.08,.032],[x,y+.54,z],mats.deck)}for(const h of [.50,1.08])rod(g,[x,bottomY+h,bottomZ],[x,topY+h,topZ],.017,mats.deck,12)}
 return g;
}
function cable(g,points,r=.009,mat=mats.wire){const curve=new THREE.CatmullRomCurve3(points.map(a=>v(...a)));return add(g,new THREE.TubeGeometry(curve,Math.max(18,points.length*7),r,6,false),mat);}
function makeCabinet(){
 const g=group('cabinet'),cx=1.61,cy=1.25,cz=-1.15;
 // Sheet metal enclosure, open on the front behind a hinged door.
 box(g,[.6,.8,.022],[cx,cy,cz-.15],mats.paint);for(const x of [-.29,.29])box(g,[.02,.8,.30],[cx+x,cy,cz],mats.paint);for(const y of [-.39,.39])box(g,[.60,.02,.30],[cx,cy+y,cz],mats.paint);
 box(g,[.55,.74,.012],[cx,cy,cz-.125],mats.zinc);for(const x of [cx-.23,cx+.23]){box(g,[.04,.84,.04],[x,.45,cz],mats.darkSteel);box(g,[.20,.012,.20],[x,.025,cz],mats.steel);for(const dz of [-.06,.06])bolt(g,[x,.039,cz+dz],'y',.008)}
 const hinge=sub(g,'doorHinge');hinge.position.set(cx-.30,cy,cz+.16);door=hinge;const leaf=sub(hinge,'doorLeaf');
 box(leaf,[.61,.81,.023],[.303,0,0],mats.paintLight);box(leaf,[.563,.755,.010],[.303,0,-.016],mats.gasket);box(leaf,[.544,.736,.010],[.303,0,-.023],mats.paint);
 for(const y of [-.275,.275]){cylinder(leaf,.012,.083,[.002,y,.002],mats.steel,'y',.012,16);cylinder(leaf,.006,.093,[.002,y,.002],mats.zinc,'y',.006,12)}
 box(leaf,[.096,.163,.012],[.24,.18,.020],mats.black);plate(leaf,['30.0 °C','ЧАСТОТНОЕ УПРАВЛЕНИЕ'],.077,.073,[.24,.214,.027],[0,0,0],'#294c50','#b7d8bd');for(let i=0;i<6;i++)box(leaf,[.013,.013,.002],[.218+(i%3)*.022,.148-Math.floor(i/3)*.022,.028],i===0?mats.green:mats.paintEdge);
 for(const [x,mat] of [[.16,mats.green],[.24,mats.red]]){cylinder(leaf,.018,.018,[x,-.025,.028],mats.black,'z',.018,24);cylinder(leaf,.013,.005,[x,-.025,.04],mat,'z',.013,24)}
 cylinder(leaf,.018,.015,[.39,-.025,.03],mats.black,'z',.018,24);box(leaf,[.009,.039,.012],[.39,-.025,.044],mats.black,[0,0,-.45]);cylinder(leaf,.014,.01,[.54,.14,.027],mats.steel,'z',.014,24);box(leaf,[.012,.038,.006],[.54,.14,.036],mats.darkSteel,[0,0,.15]);
 plate(leaf,['ПРОМХОЛОД   /   Г-60','УПРАВЛЕНИЕ ВЕНТИЛЯТОРОМ'],.44,.12,[.30,-.23,.017]);
 for(const z of [cz-.08,cz+.08])for(let i=0;i<10;i++)box(g,[.005,.007,.046],[cx+.302,cy+.17-i*.022,z],mats.darkSteel);
 // Backplate: DIN rails, breaker, terminals, frequency drive and wiring ducts.
 for(const yy of [cy+.23,cy-.25])box(g,[.47,.027,.016],[cx,yy,cz-.085],mats.steel);
 for(let i=0;i<3;i++){box(g,[.035,.082,.057],[cx-.18+i*.038,cy+.23,cz-.05],mats.white);box(g,[.023,.019,.014],[cx-.18+i*.038,cy+.235,cz-.013],mats.black)}
 box(g,[.154,.265,.085],[cx+.09,cy+.04,cz-.051],mats.motorDark);box(g,[.145,.12,.010],[cx+.09,cy+.10,cz-.001],mats.black);plate(g,['VFD','30.0'],.083,.066,[cx+.09,cy+.12,cz+.006],[0,0,0],'#264c4f','#bde3c7');
 for(let i=0;i<11;i++)box(g,[.145,.006,.022],[cx+.09,cy-.01-i*.012,cz-.004],mats.paintEdge);
 for(let i=0;i<12;i++){box(g,[.027,.041,.029],[cx-.195+i*.033,cy-.25,cz-.057],i<2?mats.orange:mats.white);bolt(g,[cx-.195+i*.033,cy-.25,cz-.04],'z',.0035)}
 for(const x of [cx-.252,cx+.25]){box(g,[.035,.60,.042],[x,cy,cz-.075],mats.white);for(let i=0;i<22;i++)box(g,[.037,.006,.044],[x,cy-.275+i*.025,cz-.073],mats.paintEdge)}
 const cableMats=[mats.blue,mats.red,mats.black,mats.green];for(let i=0;i<8;i++){const x=cx-.19+i*.052;cable(g,[[x,cy-.23,cz-.037],[x,cy-.19,cz-.037],[cx+.20,cy-.16+i*.004,cz-.035],[cx+.20,cy+.17,cz-.035]],.0023,cableMats[i%4])}
 for(const x of [cx-.17,cx,cx+.17])cylinder(g,.013,.025,[x,cy-.406,cz],mats.black,'y',.013,12);
 cable(g,[[cx,cy-.41,cz],[cx,.40,cz],[.85,.11,-1.0],[.71,.12,.60],[.70,.66,.88],[.22,.94,.94],[.095,1.31,.94]],.009,mats.wire);
 cable(g,[[cx-.17,cy-.41,cz],[cx-.17,.21,cz],[.45,.12,-1.44],[.04,.26,-1.44],[.015,.47,-1.44]],.004,mats.black);
 return g;
}
makeBody();makeFan();makeFill();makeDistribution();makeEliminator();makeBasin();makeFoundation();makePlatform();makeCabinet();
}
function makeEnvironment(){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;const ctx=canvas.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#dce7e7');grad.addColorStop(.45,'#f7f9f7');grad.addColorStop(.6,'#b5c2c2');grad.addColorStop(1,'#7f9195');ctx.fillStyle=grad;ctx.fillRect(0,0,1024,512);
 for(const [x,w] of [[50,150],[510,230],[885,90]]){const gr=ctx.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.2,'rgba(255,255,255,.95)');gr.addColorStop(.8,'rgba(255,255,255,.95)');gr.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gr;ctx.fillRect(x,35,w,240)}
 const tx=new THREE.CanvasTexture(canvas);tx.encoding=THREE.sRGBEncoding;tx.mapping=THREE.EquirectangularReflectionMapping;const pmrem=new THREE.PMREMGenerator(renderer);envMap=pmrem.fromEquirectangular(tx).texture;scene.environment=envMap;pmrem.dispose();tx.dispose();
 const sky=new THREE.HemisphereLight(0xfffbf4,0x8290a1,.52);scene.add(sky);
 const key=new THREE.DirectionalLight(0xfff9ef,1.48);key.position.set(-4.7,8.5,7.4);key.castShadow=true;
 const mapRes=Math.min(2048,renderer.capabilities.maxTextureSize);key.shadow.mapSize.set(mapRes,mapRes);
 Object.assign(key.shadow.camera,{left:-4.8,right:4.8,top:5.7,bottom:-5.5,near:.3,far:23});key.shadow.camera.updateProjectionMatrix();key.shadow.bias=-.00022;key.shadow.normalBias=.007;key.shadow.radius=3;
 mainLight=key;key.target.position.set(0,raised?.82:1.75,0);scene.add(key,key.target);
 const soft=new THREE.DirectionalLight(0xd0e9fb,.216);soft.position.set(6,3,1.45);scene.add(soft);
 const rear=new THREE.DirectionalLight(0xe4f6ff,.83);rear.position.set(3.2,5,-4);scene.add(rear);
 shadowFloor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:raised?.037:.075,color:0x314d65,depthWrite:false,transparent:true}));shadowFloor.rotation.x=-Math.PI/2;shadowFloor.position.y=GROUND-.001;shadowFloor.receiveShadow=true;shadowFloor.renderOrder=-2;scene.add(shadowFloor);
 function patch(x,z,w,d,a){
   const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d'),gr=ctx.createRadialGradient(128,128,3,128,128,127);
   for(let [k,u] of [[0,1],[.38,.66],[.7,.156],[1,0]])gr.addColorStop(k,'rgba(24,56,74,'+(u*a)+')');ctx.fillStyle=gr;ctx.fillRect(0,0,256,256);
   const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),color:0x456880,depthWrite:false,transparent:true,toneMapped:false}));p.rotation.x=-Math.PI/2;p.userData.onFrame=onFrame;p.position.set(x,(onFrame?-2:GROUND)+.0002,z);p.renderOrder=-1;scene.add(p);contacts.push(p);return p
 }
 let onFrame=true;
 if(large){for(let x of [-1.01,1.01])for(let z of [-.92,.963]){patch(x,z,1.05,.86,.27);patch(x,z,.64,.59,.22)}patch(.06,.03,5.6,5.4,.073)}
 onFrame=false;
 {patch(0,.034,4.78,4.34,.235);patch(0,0,3.8,4.17,.23);if(large)for(let x of [-1.01,1.01])patch(x,.03,.934,3.84,.32)}
 const palette={paint:0xb7ccdc,paintEdge:0x55748f,paintLight:0xd6e5f1,steel:0x5e7a91,zinc:0x9eb6c7,darkSteel:0x33485b,motor:0x1b6098,motorDark:0x1f4569,blade:0x3477aa,hdpe:0x21394b,hdpeEdge:0x506c84,deck:0x6e8799,blue:0x2086c6};
 for(let [k,val] of Object.entries(palette))if(mats[k])mats[k].color.setHex(val).convertSRGBToLinear();
 for(let m of Object.values(mats))m.envMapIntensity=.333;
}
const contacts=[];
function studioPaper(){
 // The studio backdrop stays bright independently of the metal exposure.
 const m=new THREE.ShaderMaterial({depthWrite:false,depthTest:false,toneMapped:false,
  vertexShader:'varying vec2 q; void main(){ q=uv; gl_Position = vec4(position.xy,0.99999,1.0); }',
  fragmentShader:'void main(){gl_FragColor=vec4(1.0);}'});
 const back=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);back.frustumCulled=false;back.renderOrder=-1000;scene.add(back)
}
function finishMaterials(){
 const params={value:0},housingHeight={value:0};
 function coating(program){
   program.uniforms.uShell= params; program.uniforms.uY=housingHeight;
   program.vertexShader='varying vec3 vSite; varying vec3 vLocalN;\n'+program.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vSite=(modelMatrix*vec4(transformed,1.)).xyz; vLocalN=inverseTransformDirection(transformedNormal,viewMatrix);');
   const chunks=[
    'vec3 P=vSite; P.y-=uY;',
    'vec3 N=normalize(vLocalN);',
    'float strength=uShell;',
    'float ay=clamp((P.y-.1)/3.3,0.,1.);',
    'float f=mix(.73,1.11,ay)*(.975+.025*sin(3.2*P.x+2.22*P.z+P.y));',
    'f *= 1.-.16*max(N.x,0.);',
    'f *= 1.-.18*max(-N.y,0.);',
    'if(P.y<0.)f=.83+.11*max(0.,N.y);',
    'float onWall=1.-smoothstep(.005,.035,abs(P.z-'+(large?'1.145':'1.298')+'));',
    'float ring=length(vec2('+(large?'abs(P.x)-.546':'P.x')+',P.y-'+axisY+'));',
    'float a=abs(ring-'+(large?'.504':'.55')+');',
    ...(large?[
    'float py=min(abs(P.y-1.642),abs(P.y-2.749));',
    'float ax=abs(abs(P.x)-1.15);',
    'float skin=1.-.16*exp(-py*34.)-.22*exp(-abs(P.y-3.312)*24.)-.12*exp(-abs(P.y-.084)*15.);',
    'float face=1.-.38*onWall*exp(-a*22.)-.07*onWall*exp(-ax*36.);',
    ]:[
    'float py=abs(P.y-'+(large?'1.69':'1.853')+');',
    'float ax=abs(abs(P.x)-'+(large?'1.085':'.719')+');',
    'float skin=1.-.28*exp(-py*23.)-.25*exp(-abs(P.y-3.312)*24.)-.19*exp(-abs(P.y-.126)*15.);',
    'float face=1.-.38*onWall*exp(-a*22.)-.19*onWall*exp(-ax*21.);',
    ]),
    'float iw=1.-smoothstep(.0,.08,abs(P.x)-'+(large?'1.034':'.651')+');',
    'float internal=iw*smoothstep(-1.18,-.909,P.z)*(1.-smoothstep(.71,1.192,P.z))*smoothstep(.25,.55,P.y)*(1.-smoothstep(2.84,3.3,P.y));',
    'float innerWall=max(0.,-sign(P.z)*N.z)*step(1.0,abs(P.z))+max(0.,-sign(P.x)*N.x)*step('+(large?'1.093':'.729')+',abs(P.x));',
    'float dark=min(1.,max(internal,innerWall));',
    'float cavity=mix(1.,.34,clamp(dark,0.,1.));',
    'vec3 tint=vec3(.924,.966,1.)+vec3(.076,.034,0.)*ay;',
    'outgoingLight*=f*mix(1.,skin*face*cavity,strength)*tint;'
   ];
   program.fragmentShader='varying vec3 vSite; varying vec3 vLocalN; uniform float uShell; uniform float uY;\n'+program.fragmentShader.replace('#include <output_fragment>',chunks.join('\n')+'\n#include <output_fragment>');
   if(!program.fragmentShader.includes('vec3 P=vSite;'))program.fragmentShader=program.fragmentShader.replace('#include <tonemapping_fragment>',chunks.join('\n').replace('outgoingLight*=','gl_FragColor.rgb*=')+'\n#include <tonemapping_fragment>');
 }
 for(let [id,g] of Object.entries(groups))g.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial&&!o.material.map&&o.material.name!=='water'&&!o.isInstancedMesh){o.material.onBeforeCompile=coating;o.material.customProgramCacheKey=()=>large?'G100finish':'G60finish'}});
 return ()=>{params.value=state.solo?0:state.mode==='exterior'&&!hidden.has('body')&&state.opacity<10?1:state.mode==='cut'?.35:0;housingHeight.value=groups.body.position.y}
}
let updateFinish=()=>{};
let waterDrops,airArrows,heatArrows,sprayMeshes=[],airCurves=[],airLines=[],heatCurves=[],lastCurveExplosion=-1;
function flowMat(color,opacity=1){const m=new THREE.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1,side:THREE.DoubleSide,toneMapped:false});m.color.convertSRGBToLinear();return m;}
function makeArrowGeometry(){const tmp=new THREE.Group();cylinder(tmp,0,.073,[0,.018,0],flowMat(0xffffff),'y',.026,10);cylinder(tmp,.007,.065,[0,-.048,0],flowMat(0xffffff),'y',.007,8);tmp.updateMatrixWorld(true);return mergeRaw(tmp.children.map(o=>o.geometry.clone().applyMatrix4(o.matrixWorld)));}
const airCount=large?12:6,waterCount=large?900:504,heatCount=large?8:5;
function makeFlows(){
 for(let key of ['air','water','heat']){let g=flowGroups[key]=new THREE.Group();g.name='flow_'+key;root.add(g)}
 function inst(key,geo,mat,n){
  const m=new THREE.InstancedMesh(geo,mat,n);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.frustumCulled=false;flowGroups[key].add(m);return m
 }
 waterDrops=inst('water',new THREE.SphereGeometry(1,6,5),flowMat(0xffffff,.965),waterCount);
 for(let i=0;i<waterCount;i++)flowItems.push({nozzle:i%nozzlePositions.length,phase:rand(),angle:rand()*TAU,spread:Math.sqrt(rand()),speed:.82+rand()*.36,offset:rand()});
 const mat=flowMat(0xff8649,.095),h=large?.116:.189;
 for(let p of nozzlePositions){const g=add(flowGroups.water,new THREE.ConeGeometry(large?.246:.277,h,32,1,true),mat,[p.x,p.y-h/2,p.z]);g.castShadow=false;sprayMeshes.push(g)}
 const arrow=makeArrowGeometry();airArrows=inst('air',arrow,flowMat(0x00b8ce,.98),airCount*6);heatArrows=inst('heat',arrow,flowMat(0xea8b21,.95),heatCount*3);
 for(let i=0;i<airCount;i++){
   const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(65*3),3));const l=new THREE.Line(geo,new THREE.LineBasicMaterial({color:0x0faabc,transparent:true,opacity:.43,depthWrite:false}));l.frustumCulled=false;airLines.push(l);flowGroups.air.add(l)
 }
 syncFlows();updateFlowCurves(true)
}
function updateFlowCurves(force=false){
 const fy=groups.fill.position.y,ey=groups.eliminator.position.y,ext=groups.guard.position.z;
 if(!force&&Math.abs(lastCurveExplosion-(ey+ext))<.003)return;lastCurveExplosion=ey+ext;
 airCurves.length=0;heatCurves.length=0;
 for(let i=0;i<airCount;i++){
  const lane=Math.floor((i%6)/2),cx=centers[Math.floor(i/6)],side=i%2?1:-1,x=cx+side*(.205+.046*lane),z=(large?-.665:-.89)+lane*(large?.651:.769);
  const y=axisY+[-.108,.019,.19][lane],zz=large?1.272:1.4;
  const path=new THREE.CatmullRomCurve3([v(x,y,zz+ext+1.24),v(x,y,zz+ext),v(x,y,zz+ext*.6-.163),v(x,y+.057,.715),v(x,1.5,z),v(x,2.25+fy,z),v(x,3.317+ey,z),v(x*1.03,4.025+ey,z-.128)]);
  airCurves.push(path);const attr=airLines[i].geometry.attributes.position;
  for(let j=0;j<=64;j++){let p=path.getPointAt(j/64);attr.setXYZ(j,p.x,p.y,p.z)}attr.needsUpdate=true
 }
 for(let i=0;i<heatCount;i++){
  let x=(i-(heatCount-1)/2)*(large?.245:.25),z=(i%2?.54:-.53);
  heatCurves.push(new THREE.CatmullRomCurve3([v(x,3.318+ey,z),v(x+.05,3.59+ey,z+.06),v(x-.048,3.89+ey,z-.062),v(x+.16,4.19+ey,z-.145)]))
 }
}
function updateFlows(time){
 if(!state.flows||state.solo)return;updateFlowCurves();
 if(state.water){
  let dy=groups.distribution.position.y,fy=groups.fill.position.y,ty=large?2.699:2.711,level=large?.349:.325,bz=groups.basin.position.z;
  for(let i=0;i<waterCount;i++){
   let f=flowItems[i],p=nozzlePositions[f.nozzle],t=(f.phase+time*.182*f.speed)%1,spread=f.spread*(large?.239:.275),sx=p.x+Math.cos(f.angle)*spread,sz=p.z+Math.sin(f.angle)*spread,x,y,z,s;
   let floor=large?.115+.376*(sz+1.043)/2.185:.091+.408*(sz+1.274)/2.548;
   const hit=Math.max(floor,level);
   if(t<.164){s=t/.164;x=lerp(p.x,sx,s);z=lerp(p.z,sz,s);y=lerp(p.y+dy,ty+fy,s*s)}
   else if(t<.68){s=(t-.164)/.516;x=sx+.012*Math.sin(16*s+f.offset*7);z=sz+.013*Math.cos(s*17+f.offset*9);y=lerp(ty+fy,1.711+fy,s)}
   else if(t<.89){s=(t-.68)/.21;x=sx;z=sz+bz*s;y=lerp(1.711+fy,hit,s*s)}
   else if(t<.98){s=(t-.89)/.09;x=lerp(sx,drainX,s);z=lerp(sz,large?-1.045:-1.30,s)+bz;y=lerp(hit,large?.281:.25,s)}
   else{s=(t-.98)/.02;x=drainX;z=lerp(large?-1.045:-1.30,large?-1.54:-1.813,s)+bz;y=large?.281:.25}
   dummy.position.set(x,y,z);dummy.rotation.set(0,0,0);dummy.scale.set(.008,t>.68&&t<.89?.025:.014,.008);dummy.updateMatrix();waterDrops.setMatrixAt(i,dummy.matrix);
   dropColor.copy(hotColor).lerp(coldColor,clamp((ty+fy-y)/.99,0,1));waterDrops.setColorAt(i,dropColor);
  }
  waterDrops.instanceMatrix.needsUpdate=true;waterDrops.instanceColor.needsUpdate=true;
  sprayMeshes.forEach((m,i)=>m.position.y=nozzlePositions[i].y+dy-(large?.058:.0945))
 }
 if(state.air){let j=0;for(let p of airCurves)for(let i=0;i<6;i++)setArrow(airArrows,j++,p,(time*.158+i/6)%1,1.38);airArrows.instanceMatrix.needsUpdate=true}
 if(state.heat){let j=0;for(let p of heatCurves)for(let i=0;i<3;i++)setArrow(heatArrows,j++,p,(time*.275+i/3)%1,1.15);heatArrows.instanceMatrix.needsUpdate=true}
}
function toggleFlows(force){
 if(state.solo)restore();state.flows=force===undefined?!state.flows:!!force;
 if(state.flows&&state.mode==='exterior')setMode('cut',true);
 else if(state.view)fit(state.view);
 syncFlows();dirty=true
}
const hotColor=new THREE.Color(0xf38459).convertSRGBToLinear(),coldColor=new THREE.Color(0x198ddd).convertSRGBToLinear(),dropColor=new THREE.Color(),up=v(0,1,0);
function setArrow(mesh,i,curve,t,scale=1){const p=curve.getPointAt(t),tangent=curve.getTangentAt(t);dummy.position.copy(p);dummy.quaternion.setFromUnitVectors(up,tangent);dummy.scale.setScalar(scale);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)}
function syncFlows(){for(const id of ['air','water','heat'])if(flowGroups[id])flowGroups[id].visible=state.flows&&state[id];$('flowCheck').checked=state.flows;$('flowQuickBtn').classList.toggle('active',state.flows);$('flowLegend').classList.toggle('show',state.flows);document.querySelectorAll('[data-flow]').forEach(b=>b.classList.toggle('on',state[b.dataset.flow]));}
let dimsGroup;
function dimension(a,b,la,lb,text,labelPoint){const pa=v(...a),pb=v(...b),pts=[pa,pb,v(...la),pa,v(...lb),pb];const dir=pb.clone().sub(pa).normalize(),cross=Math.abs(dir.y)>.8?v(.04,0,.04):v(0,.04,0);for(const p of [pa,pb])pts.push(p.clone().add(cross),p.clone().sub(cross));const geo=new THREE.BufferGeometry().setFromPoints(pts);dimsGroup.add(new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:0x6094a0,transparent:true,opacity:.7,depthTest:false})));const el=document.createElement('span');el.className='dim-label';el.textContent=text;$('labels').appendChild(el);dimItems.push({el,p:v(...labelPoint)});}
function makeDimensions(){
 dimsGroup=new THREE.Group();dimsGroup.name='dimensions';root.add(dimsGroup);
 const a=halfW,z=1.30,h=topH;
 const frontZ=raised?2.505:1.689;
 dimension([-a,.041,frontZ],[a,.041,frontZ],[-a,0,z],[a,0,z],large?'2300 мм':'1480 мм',[0,.041,frontZ]);
 dimension([a+.33,.008,-z],[a+.33,.008,z],[a,0,-z],[a,0,z],'2600 мм',[a+.33,.008,0]);
 dimension([a+.265,0,-1.59],[a+.265,h,-1.59],[a,0,-z],[a,h,-z],large?'3374 мм':'3394 мм',[a+.265,h*.5,-1.59]);
 if(raised)dimension([a+.265,-2,-1.59],[a+.265,0,-1.59],[1.01,-2,-.92],[a,0,-z],'2000 мм',[a+.265,-1.0,-1.59]);
 dimsGroup.visible=false;dimsGroup.renderOrder=8;dimsGroup.traverse(o=>{if(o.isLine){o.renderOrder=8;o.frustumCulled=false;o.material.color.setHex(0x086c84).convertSRGBToLinear()}});
}
function updateLabels(){
 const ids=state.selected?[state.selected]:state.mode==='exterior'?(extended?['guard','platform',large?'frame':'cabinet']:['guard','body']):['distribution','fill','eliminator'];
 const painted=[];
 for(let {p,el,path,dot} of labelItems){
   const g=groups[p.id],a=v(...p.anchor).add(g.position),b=v(...p.label).add(g.position),pa=project(a),pb=project(b);
   const show=state.labels&&!state.dimensions&&g.visible&&ids.includes(p.id)&&pa.visible;
   el.style.display=show?'flex':'none';path.style.display=dot.style.display=show?'':'none';
   if(!show)continue;
   const side=pa.x>stageWidth*.5||p.id==='guard'?1:-1;
   let x=clamp(side===1?Math.max(pa.x+92,pb.x):Math.min(pa.x-92,pb.x),83,stageWidth-83);
   let y=clamp(pb.y,state.flows?92:68,stageHeight-98);
   for(let pt of painted)if(Math.abs(pt.x-x)<150&&Math.abs(pt.y-y)<34)y=clamp(pt.y+34,68,stageHeight-93);
   painted.push({x,y});el.style.left=x+'px';el.style.top=y+'px';toggleClass(el,'selected',state.selected===p.id);
   path.setAttribute('d','M '+pa.x+' '+pa.y+' L '+(pa.x+(x-pa.x)*.5)+' '+y+' L '+x+' '+y);dot.setAttribute('cx',pa.x);dot.setAttribute('cy',pa.y)
 }
 for(let it of dimItems){let p=project(it.p);it.el.style.display=state.dimensions&&p.visible?'block':'none';it.el.style.left=clamp(p.x,39,stageWidth-39)+'px';it.el.style.top=clamp(p.y,59,stageHeight-87)+'px'}
}
function dimensions(on){
 if(on&&state.tour>=0)finishTour();
 if(on){state.flows=false;restore();clearSelection();state.lift=false;setMode('exterior',false)}
 state.dimensions=on;dimsGroup.visible=on;toggleClass($('dimensionsBtn'),'active',on);$('dimensionsBtn').setAttribute('aria-pressed',String(on));
 if(on||state.view==='iso')viewPreset('iso');dirty=true;liftUI()
}
function makeLabels(){for(const p of allParts){const el=document.createElement('button');el.className='node-label';el.setAttribute('aria-label',p.name);el.innerHTML=`<span>${p.n}</span>${p.short}`;el.addEventListener('click',()=>selectPart(p.id,true));$('labels').appendChild(el);const ns='http://www.w3.org/2000/svg',path=document.createElementNS(ns,'path'),dot=document.createElementNS(ns,'circle');path.setAttribute('class','node-connector');dot.setAttribute('class','node-dot');dot.setAttribute('r','2.4');$('leaders').append(path,dot);labelItems.push({p,el,path,dot})}}
function project(p){const q=p.clone().project(camera);return {x:(q.x*.5+.5)*stageWidth,y:(-.5*q.y+.5)*stageHeight,visible:q.z<1&&q.z>-1&&Math.abs(q.x)<1.15&&Math.abs(q.y)<1.15};}
function updateAxes(){const ctx=$('axes').getContext('2d'),w=170,h=140;ctx.clearRect(0,0,w,h);const origin={x:73,y:83},inv=camera.quaternion.clone().invert();const axes=[{v:v(1,0,0),color:'#b68b81',name:'X'},{v:v(0,1,0),color:'#5b9291',name:'Y'},{v:v(0,0,1),color:'#7c9fb2',name:'Z'}];axes.map(a=>({...a,v:a.v.applyQuaternion(inv)})).sort((a,b)=>a.v.z-b.v.z).forEach(a=>{const x=origin.x+a.v.x*42,y=origin.y-a.v.y*42;ctx.strokeStyle=a.color;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(origin.x,origin.y);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle='#f7f9f8';ctx.beginPath();ctx.arc(x,y,10,0,TAU);ctx.fill();ctx.fillStyle=a.color;ctx.font='11px Segoe UI,Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(a.name,x,y+.5)});ctx.fillStyle='#b0c3c6';ctx.beginPath();ctx.arc(origin.x,origin.y,3,0,TAU);ctx.fill();}
function factsHTML(facts){return facts.map(([a,b])=>`<div class="fact"><span>${a}</span><b>${b}</b></div>`).join('')}
function preparePanels(){for(const p of panels){const replacements=new Map();p.g.traverse(o=>{if(!o.isMesh)return;if(!replacements.has(o.material.uuid))replacements.set(o.material.uuid,o.material.clone());o.material=replacements.get(o.material.uuid);o.userData.panel=true})}}
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2(),pointers=new Map();let mouseDown=null,touchDistance=0,touchMid=null;
function visibleObject(o){let p=o;while(p){if(!p.visible)return false;p=p.parent}return true;}
function pan(dx,dy){const scale=desired.r*2*Math.tan(camera.fov*Math.PI/360)/stageHeight;const right=v(1,0,0).applyQuaternion(camera.quaternion),up=v(0,1,0).applyQuaternion(camera.quaternion);desired.target.addScaledVector(right,-dx*scale).addScaledVector(up,dy*scale);desired.target.y=clamp(desired.target.y,GROUND,7);}
function bindOrbit(){const c=renderer.domElement;c.addEventListener('contextmenu',e=>e.preventDefault());c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});mouseDown={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,button:e.button,pan:e.button===2||e.shiftKey,moved:false};state.auto=false;$('autoBtn').classList.remove('active');if(pointers.size===2){const a=[...pointers.values()];touchDistance=Math.hypot(a[1].x-a[0].x,a[1].y-a[0].y);touchMid={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}}});
 c.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId)||!mouseDown)return;const before=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(Math.hypot(e.clientX-mouseDown.x,e.clientY-mouseDown.y)>4)mouseDown.moved=true;if(pointers.size===2){const a=[...pointers.values()],d=Math.hypot(a[1].x-a[0].x,a[1].y-a[0].y),mid={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};if(touchDistance>0)desired.r=clamp(desired.r*touchDistance/d,1.35,48);if(touchMid)pan(mid.x-touchMid.x,mid.y-touchMid.y);touchDistance=d;touchMid=mid;mouseDown.moved=true;return}const dx=e.clientX-before.x,dy=e.clientY-before.y;if(mouseDown.pan)pan(dx,dy);else{state.view=null;desired.th-=dx*.006;desired.ph=clamp(desired.ph-dy*.006,.001,1.79)}document.querySelectorAll('[data-view]').forEach(b=>b.classList.remove('active'));});
 const release=e=>{if(!pointers.has(e.pointerId))return;const click=mouseDown&&!mouseDown.moved&&pointers.size===1&&mouseDown.button===0;pointers.delete(e.pointerId);if(click)pick(e.clientX,e.clientY);if(!pointers.size)mouseDown=null;else if(mouseDown){mouseDown.moved=true;touchDistance=0}touchMid=null};c.addEventListener('pointerup',release);c.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);mouseDown=null});c.addEventListener('wheel',e=>{e.preventDefault();state.view=null;desired.r=clamp(desired.r*Math.exp(e.deltaY*.001),1.35,48)}, {passive:false});}
let toastTimer=0;function toast(text){$('toast').textContent=text;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3200)}
let previousFocus;function openModal(tab='data'){previousFocus=document.activeElement;$('modal').hidden=false;document.querySelectorAll('body>header,body>main,body>footer').forEach(el=>el.inert=true);setTab(tab);$('modalClose').focus()}
function closeModal(){$('modal').hidden=true;document.querySelectorAll('body>header,body>main,body>footer').forEach(el=>el.inert=false);previousFocus?.focus()}
function setTab(tab){document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));document.querySelectorAll('[data-pane]').forEach(s=>s.hidden=s.dataset.pane!==tab);$('modalTitle').textContent={data:'Характеристики',drawing:'Чертёж и принцип работы',notes:'О модели',help:'Управление моделью'}[tab];document.querySelector('.modal-body').scrollTop=0;}
function pauseAnimation(){state.paused=!state.paused;$('pauseBtn').textContent=state.paused?'▶ Продолжить анимацию':'Ⅱ Приостановить анимацию';}
const overviewFacts=()=>large?[['Тип','Открытая'],['Вентиляторы','2 нагнетающих'],['Сухая масса','1503 кг'],raised?['Опирание в модели','+2,000 м']:['Корпус','Сталь, 3 мм']]:[['Тип','Открытая'],['Вентилятор','Нижний, осевой'],['Электродвигатель','5,5 кВт · IP55'],['Сухая масса','940 кг']];
const intro=()=>extended&&!large?'Лестница за градирней ведёт на площадку обслуживания. Выберите «Шкаф управления» в списке узлов, чтобы открыть дверцу и рассмотреть щит.':raised?'Градирня установлена на четырёх стойках. Перед вентиляторами расположен решётчатый настил с ограждением. Кнопка «Приподнять градирню» открывает вид на раму.':large?'Два нижних вентилятора подают воздух под ороситель. Воздух движется вверх навстречу стекающей воде и выходит через каплеуловитель.':'Вода стекает по оросителю. Нижний осевой вентилятор нагнетает воздух в камеру под ним. Воздух поднимается навстречу воде.';
const shortTitles={body:'Корпус и каркас',guard:large?'Защитные решётки':'Обечайка и сетка',distribution:'Распределение воды',fill:'Ороситель из ПНД',basin:'Поддон и слив',motor:large?'Двигатели и опоры':'Двигатель и опоры',rotor:large?'Рабочие колёса':'Рабочее колесо',eliminator:'Каплеуловитель'};
function updateInspector(){
 let id=state.selected,p=byId[id];
 $('partNumber').textContent=p?'УЗЕЛ '+p.n+' / '+String(parts.length).padStart(2,'0'):designation;
 $('partTitle').textContent=p?shortTitles[id]||p.name:(extended&&!large?'Градирня со шкафом':raised?'Градирня на раме':'Противоточная градирня');
 $('partDesc').textContent=p?p.desc:intro();$('partFacts').innerHTML=factsHTML(p?p.facts:overviewFacts());
 $('doorBtn').hidden=id!=='cabinet';
 $('doorBtn').textContent=state.door?'Закрыть шкаф':'Открыть шкаф';
 $('doorBtn').setAttribute('aria-pressed',String(state.door));
 $('touchDoor').hidden=id!=='cabinet';
 $('touchDoor').textContent=$('doorBtn').textContent;
 $('actions').hidden=$('overviewBtn').hidden=$('focusBtn').hidden=!p;
 $('solo').textContent=state.solo?'В сборе':'Только узел';$('ghost').textContent=ghosted.has(id)?'Непрозрачный':'Прозрачный';
 toggleClass($('ghost'),'active',ghosted.has(id));toggleClass($('solo'),'active',!!state.solo);
 $('showAll').hidden=!hidden.size&&!ghosted.size&&!state.solo;
 document.querySelectorAll('.part-button').forEach(b=>{let key=b.dataset.part;toggleClass(b,'active',key===id);toggleClass(b,'muted',hidden.has(key)||ghosted.has(key)||(state.solo&&key!==state.solo))});
 liftUI();dirty=true
}
function liftUI(){
 const btn=$('liftBtn');if(!btn)return;btn.innerHTML=state.lift?'Опустить на раму <span>↓</span>':'Приподнять градирню <span>↑</span>';btn.setAttribute('aria-pressed',String(state.lift));toggleClass(btn,'active',state.lift)
}
function initializeVisibility(){
 const ownerMap=new Map();
 for(let [key,g] of Object.entries(groups)){
   const per=new Map();g.traverse(o=>{
    if(!o.isMesh&&!o.isLine)return;
    const m=o.material;
    if(!per.has(m.uuid))per.set(m.uuid,m.clone());
    o.material=per.get(m.uuid);
    o.userData.initial={sh:o.castShadow,alpha:m.opacity,trans:m.transparent,write:m.depthWrite,side:m.side}
   })
 }
}
function syncPanels(){
 const single=state.solo;
 const contactVisible=raised?single==='frame'||!single&&!hidden.has('frame'):!single;
 shadowFloor.visible=contactVisible;
 for(let o of contacts)o.visible=contactVisible&&o.userData.onFrame===raised;
 const opaque=state.mode==='exterior'&&!single&&!hidden.has('body')&&!hidden.has('eliminator')&&!ghosted.has('eliminator')&&!ghosted.has('body')&&state.opacity===0;
 groups.fill.traverse(o=>{if(o.isInstancedMesh)o.visible=!opaque});
 for(let [id,g] of Object.entries(groups)){
   g.visible=activePart(id)&&(single?id===single:!hidden.has(id));
   const base=ghosted.has(id)?.2:1;
   g.traverse(o=>{
     const initial=o.userData.initial;if(!initial)return;
     const a=base*(o.userData.panel?(1-state.opacity/100)*(state.mode==='explode'?.75:1):1);
     if(!initial.trans||a<1||o.material.opacity!==initial.alpha)o.material.opacity=initial.alpha*a;
     o.material.transparent=initial.trans||a<.995;
     o.material.depthWrite=initial.write&&a>.91;
     o.castShadow=initial.sh&&a>.58
   })
 }
 for(let p of panels)p.g.visible=!(state.mode==='cut'&&p.cut&&single!=='body');
 let support=root.getObjectByName('foundation');if(support)support.visible=!single;
 if(guideGroup)guideGroup.visible=!!(state.lift&&!single);
 renderer.shadowMap.needsUpdate=dirty=true;updateInspector()
}
function restore(){
 hidden.clear();ghosted.clear();state.solo=null;syncPanels();syncFlows()
}
function setMode(mode,resetView=true){
 if(!['exterior','cut','explode'].includes(mode))return;
 if(state.dimensions&&mode!=='exterior')dimensions(false);
 state.mode=mode;if(mode==='explode')state.lift=false;
 document.querySelectorAll('[data-mode]').forEach(b=>{toggleClass(b,'active',b.dataset.mode===mode);b.setAttribute('aria-pressed',String(b.dataset.mode===mode))});
 $('modeTitle').textContent={exterior:'Внешний вид',cut:'Внутреннее устройство',explode:'Разборка по узлам'}[mode];
 $('explodeControls').hidden=mode!=='explode';syncPanels();if(resetView)viewPreset('iso')
}
function selectPart(id,focus=false){
 if(!byId[id])return;
 if(state.dimensions)dimensions(false);
 if(state.solo&&state.solo!==id)state.solo=id;
 hidden.delete(id);state.selected=id;
 if(['motor','fill','distribution','eliminator','basin'].includes(id)&&state.mode==='exterior'&&!state.solo)setMode('cut',false);
 if(['body','guard','rotor','frame','platform','cabinet'].includes(id)&&state.mode==='cut'&&focus&&!state.solo)setMode('exterior',false);
 syncPanels();
 if(focus)focusPart(id);
 document.querySelector('.right-panel').scrollTop=0;
}
function clearSelection(resetView=false){
 state.selected=null;focusNow=null;if(state.solo)restore();updateInspector();if(resetView)viewPreset('iso')
}
function pick(x,y){
 if(state.tour>=0)return;
 const r=renderer.domElement.getBoundingClientRect();
 pointer.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);
 const candidates=[];
 for(let [id,g] of Object.entries(groups)){
   if(g.visible&&!ghosted.has(id))g.traverseVisible(o=>{if(o.isMesh&&o.material.opacity>.24&&!o.isInstancedMesh)candidates.push(o)})
 }
 let hits=raycaster.intersectObjects(candidates,false);
 let nearest=hits[0]?.distance??Infinity,found=null;
 for(let hit of hits){
    let o=hit.object;while(o&&!byId[o.userData.owner])o=o.parent;
    if(o&&hit.distance<=nearest){found=o.userData.owner;break}
 }
 for(let [id,b] of Object.entries(partBounds)){
   if(!['fill','eliminator'].includes(id)||!groups[id].visible||ghosted.has(id))continue;
   const hit=raycaster.ray.intersectBox(b.clone().translate(groups[id].position),v());
   if(hit&&hit.distanceTo(raycaster.ray.origin)<nearest){found=id;nearest=hit.distanceTo(raycaster.ray.origin)}
 }
 if(found){selectPart(found);if(innerWidth<=950)toast(byId[found].name)}else clearSelection()
}
function reset(){
 if(state.tour>=0)finishTour();state.lift=false;state.door=false;state.opacity=0;state.explode=1;state.labels=false;state.flows=false;state.air=state.water=state.heat=true;state.selected=null;state.solo=null;state.speed=1;
 if(state.paused)pauseAnimation();
 $('labelsCheck').checked=false;$('opacityRange').value=0;$('opacityValue').textContent='0%';$('explodeRange').value=100;$('explodeValue').textContent='100%';$('speedRange').value=100;$('speedValue').textContent='1×';restore();dimensions(false);setMode('exterior');closeTools()
}
const partBounds={};
const euler={iso:[.545,1.257],front:[0,Math.PI/2],right:[Math.PI/2,Math.PI/2],back:[Math.PI,Math.PI/2],top:[0,.0001]};
const liftable=id=>!['platform','frame'].includes(id);
function targetOffset(id){
 let k=state.mode==='explode'&&!state.solo?state.explode:0,b=movable.find(o=>o.g.name===id);
 let u=b?b.exp.clone().multiplyScalar(k):v();
 if(raised&&liftable(id)&&!state.solo)u.y+=(state.lift?1.045:k*.75);
 return u
}
function updateMovement(dt,instant=false){
 const e=state.mode==='explode'&&!state.solo?state.explode:0;
 const t=instant?1:1-Math.exp(-7*dt);let changing=false;
 const move=(g,to)=>{if(g.position.distanceToSquared(to)>.00000001){g.position.lerp(to,t);changing=true}else g.position.copy(to)};
 for(let it of movable)move(it.g,it.base.clone().add(targetOffset(it.g.name)));
 for(let p of panels)move(p.g,p.base.clone().addScaledVector(p.exp,e));
 if(guideGroup){
   const h=groups.body.position.y;
   guideGroup.visible=h>.003&&!state.solo&&groups.frame.visible&&groups.body.visible;
   if(guideGroup.visible)for(let child of guideGroup.children){
      if(child.isLine){child.geometry.attributes.position.setY(1,h);child.geometry.attributes.position.needsUpdate=true;child.geometry.attributes.lineDistance.setX(1,h);child.geometry.attributes.lineDistance.needsUpdate=true}
      else if(child.userData.tip)child.position.y=h
   }
 }
 if(door){
   const angle=state.door?-Math.PI*.64:0;
   if(Math.abs(door.rotation.y-angle)>.0005){door.rotation.y=lerp(door.rotation.y,angle,t);changing=true}
   else door.rotation.y=angle;
 }
 if(changing)renderer.shadowMap.needsUpdate=true;
 return changing
}
function computeBounds(){
 root.updateMatrixWorld(true);
 for(const [id,g] of Object.entries(groups)){
   partBounds[id]=new THREE.Box3().setFromObject(g);
 }
 partBounds.fill=new THREE.Box3(v(-halfW+.04,1.687,-(large?.99:1.26)),v(halfW-.04,2.713,large?1.09:1.26));
 partBounds.eliminator=new THREE.Box3(v(-halfW+.035,3.126,-(large?1:1.26)),v(halfW-.035,3.34,large?1.11:1.26));
}
function setCam(bounds,th,ph,instant=false,detail=false){
 const mid=bounds.getCenter(v()),s=Math.sin(ph),forward=v(Math.sin(th)*s,Math.cos(ph),Math.cos(th)*s),right=v(Math.cos(th),0,-Math.sin(th)),upv=v().crossVectors(forward,right);
 const tan=Math.tan(camera.fov*Math.PI/360);
 let hmargin=Math.min(.235,(stageHeight<570?56:(raised?64:77))/stageHeight);
 if(innerWidth<621)hmargin=Math.min(.236,Math.max(.128,(state.flows?95:76)/stageHeight));
 const yr=(1-2*hmargin)*(detail?.93:.98),xr=(innerWidth<=620?.905:.89);
 let minD=1.6;
 const points=[];
 for(let x of [bounds.min.x,bounds.max.x])for(let y of [bounds.min.y,bounds.max.y])for(let z of [bounds.min.z,bounds.max.z]){
  const p=v(x,y,z).sub(mid);
  points.push([p.dot(right),p.dot(upv),p.dot(forward)])
 }
 function projectBox(d){
   const xx=points.map(p=>p[0]/(d-p[2])),yy=points.map(p=>p[1]/(d-p[2]));
   return [Math.min(...xx),Math.max(...xx),Math.min(...yy),Math.max(...yy)]
 }
 let hi=48,lo=Math.max(1.02,Math.max(...points.map(p=>p[2]))+.3);
 for(let i=0;i<20;i++){
  const d=(lo+hi)*.5,[l,r,b,t]=projectBox(d);
  if(r-l>2*tan*camera.aspect*xr||t-b>2*tan*yr)lo=d;else hi=d
 }
 const rad=Math.max(minD,hi),[l,r,b,t]=projectBox(rad);
 const bias=innerWidth<621?-.013:(state.flows?0:.029);
 mid.addScaledVector(right,(l+r)*rad*.435).addScaledVector(upv,(b+t)*rad*.425-bias*rad*tan);
 desired.target.copy(mid);desired.r=rad;desired.th=orbit.th+Math.atan2(Math.sin(th-orbit.th),Math.cos(th-orbit.th));desired.ph=ph;
 if(instant){orbit.target.copy(desired.target);orbit.r=rad;orbit.th=desired.th;orbit.ph=ph;updateCamera(1)}
 dirty=true
}
function fit(name='iso',instant=false){
 const cfg=name==='iso'&&extended&&!large?[-.5181,1.1685]:euler[name]||euler.iso;
 const k=state.mode==='explode'&&!state.solo?state.explode:0;
 let b=new THREE.Box3();
 if(state.solo)b.copy(partBounds[state.solo]);
 else{
   for(let id of Object.keys(groups)){
     if(hidden.has(id)||!activePart(id))continue;
     b.union(partBounds[id].clone().translate(targetOffset(id)))
   }
   if(k&&!hidden.has('body')){
      const maxV=raised?k*.75:0;
      b.expandByPoint(v(-halfW-1.08*k,0,-1.30-.73*k));
      b.expandByPoint(v(halfW+1.08*k,topH+maxV,1.30+1.04*k));
   }
   if(state.dimensions){
     b.expandByPoint(v(halfW+.36,topH,-1.59));b.expandByPoint(v(-halfW,0,raised?2.505:1.71))
   }
   if(state.flows){
     b.max.y=Math.max(b.max.y,4.14+targetOffset('eliminator').y);b.max.z=Math.max(b.max.z,(large?2.512:2.64)+targetOffset('guard').z)
   }
 }
 if(b.isEmpty())b.copy(partBounds.body);
 setCam(b,cfg[0],cfg[1]+(name==='iso'&&raised?.051:0),instant)
}
function viewPreset(name='iso',instant=false){
 focusNow=null;state.view=name;state.auto=false;toggleClass($('autoBtn'),'active',false);
 document.querySelectorAll('[data-view]').forEach(b=>toggleClass(b,'active',b.dataset.view===name));
 fit(name,instant)
}
function focusPart(id,instant=false){
 if(!byId[id])return;
 if(id==='body'){viewPreset('iso',instant);return}
 const a={guard:[.30,1.39],rotor:[.185,1.44],motor:[1.28,1.34],distribution:[.986,1.21],basin:[1.955,1.179],eliminator:[.64,.602],fill:[1.12,1.226],frame:[.708,1.35],platform:large?[.65,1.019]:[-2.25,1.09],cabinet:[.31,1.37]}[id];
 const b=partBounds[id].clone().translate(targetOffset(id));
 if(id==='cabinet'){
    b.set(v(state.door?.98:1.22,.78,-1.34),v(1.98,1.72,state.door?-.34:-.85));
 }
 if(id==='motor'&&!state.solo){a[0]=1.855;b.min.y-=.19;b.max.y+=.21}
 if(id==='distribution'&&!state.solo){a[1]=1.482;b.min.y-=.29;b.max.y+=.18}
 if(id==='basin'&&!state.solo)a[1]=1.235;
 if(id==='platform'&&!state.solo)b.max.y+=.66;
 setCam(b,a[0],a[1],instant,true);focusNow=id;state.view=null;state.auto=false;toggleClass($('autoBtn'),'active',false);
 document.querySelectorAll('[data-view]').forEach(b=>toggleClass(b,'active',false))
}
function updateCamera(dt){
 let k=dt>=1?1:1-Math.exp(-8.9*dt);
 let changed=Math.abs(orbit.th-desired.th)+Math.abs(orbit.ph-desired.ph)+Math.abs(orbit.r-desired.r)+orbit.target.distanceTo(desired.target)>.00007;
 if(!changed)k=1;
 orbit.target.lerp(desired.target,k);orbit.r=lerp(orbit.r,desired.r,k);orbit.th=lerp(orbit.th,desired.th,k);orbit.ph=lerp(orbit.ph,desired.ph,k);
 const s=Math.sin(orbit.ph);camera.position.set(orbit.target.x+orbit.r*s*Math.sin(orbit.th),orbit.target.y+orbit.r*Math.cos(orbit.ph),orbit.target.z+orbit.r*s*Math.cos(orbit.th));camera.lookAt(orbit.target);camera.updateMatrixWorld(true);
 return changed
}
function resize(){
 const el=$('view');stageWidth=Math.max(1,el.clientWidth);stageHeight=Math.max(1,el.clientHeight);camera.aspect=stageWidth/stageHeight;camera.updateProjectionMatrix();const pixelRatio=renderer.getPixelRatio();
  if(renderer.domElement.width!==Math.floor(stageWidth*pixelRatio)||renderer.domElement.height!==Math.floor(stageHeight*pixelRatio))renderer.setSize(stageWidth,stageHeight,false);
 if(state.view)fit(state.view,true);else if(focusNow)focusPart(focusNow,true);
  if(ready&&state.paused)renderNow();
 dirty=true
}
function goTour(i){
 if(i>=parts.length){finishTour();toast('Экскурсия завершена');return}
 state.tour=clamp(i,0,parts.length-1);tourTime=0;
 const p=parts[state.tour];state.flows=['distribution','basin','fill','eliminator'].includes(p.id);state.lift=false;
 syncFlows();setMode(['body','guard','rotor','frame','platform','cabinet'].includes(p.id)?'exterior':'cut',false);
 state.door=p.id==='cabinet';selectPart(p.id,true);$('tourCount').textContent=p.n+' / '+parts.length;$('tourTitle').textContent=p.name;$('tourText').textContent=p.desc;$('tourPrev').disabled=i===0;$('tourNext').textContent=i===parts.length-1?'Завершить ✓':'Далее →';$('tourPause').textContent=state.tourPaused?'▶':'Ⅱ'
}
function startTour(){reset();$('tourCard').hidden=false;state.tourPaused=false;goTour(0)}
function finishTour(){state.tour=-1;state.door=false;$('tourCard').hidden=true;state.flows=false;syncFlows();clearSelection();setMode('exterior')}
function closeTools(){document.body.classList.remove('tools');$('toolsBtn').textContent='Свойства'}
function showParts(){

 $('parts').innerHTML=parts.map(p=>'<button class="part-button" data-part="'+p.id+'"><span>'+p.n+'</span><span>'+p.short+'</span><span>↗</span></button>').join('');
 document.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>{if(state.tour>=0)finishTour();selectPart(b.dataset.part,true)});
 $('tourSize').textContent=parts.length;
 $('tourCount').textContent='01 / '+parts.length;
}
function configure(on,initial=false){
 if(!initial&&on===extended)return;
 if(state.tour>=0)finishTour();
 const mode=state.mode,view=state.view||'iso',showSize=state.dimensions;
 state.selected=null;state.solo=null;state.lift=false;state.door=false;state.auto=false;
 focusNow=null;hidden.clear();ghosted.clear();closeTools();
 extended=on;raised=large&&on;GROUND=large?(raised?-2:0):-.072;
 document.body.dataset.config=on?'plus':'base';
 for(const b of document.querySelectorAll('[data-variant]')){
    b.setAttribute('aria-pressed',String(b.dataset.variant===document.body.dataset.config));
 }
 const option=document.querySelector('[data-variant][aria-pressed="true"]').textContent;
 root.name=snapshotName();
 renderer.domElement.setAttribute('aria-label','Градирня '+designation+' · '+option);
 $('variantName').textContent=option;
 $('parts').scrollLeft=0;
 document.querySelectorAll('.left-panel,.right-panel').forEach(p=>p.scrollTop=0);
 $('liftBtn').hidden=!raised;
 parts.splice(0,parts.length,...allParts.filter(p=>activePart(p.id)));
 for(const p of allParts){if(activePart(p.id))byId[p.id]=p;else delete byId[p.id]}
 mainLight.target.position.y=raised?.82:1.75;
 shadowFloor.position.y=GROUND-.001;shadowFloor.material.opacity=raised?.037:.075;
 showParts();
 if(dimsGroup){
    root.remove(dimsGroup);
    dimsGroup.traverse(o=>{if(o.isLine){o.geometry.dispose();o.material.dispose()}});
    for(const it of dimItems)it.el.remove();
    dimItems.length=0;
 }
 makeDimensions();dimsGroup.visible=showSize;
 setMode(mode,false);syncFlows();
 viewPreset(view,true);updateMovement(1,true);
 $('variantStatus').textContent='Градирня '+designation+'. '+option+'. Узлов для осмотра — '+parts.length+'.';
}
function bindUI(){
 for(const button of document.querySelectorAll('[data-variant]')){
    button.onclick=()=>configure(button.dataset.variant==='plus');
 }
 $('touchDoor').onclick=$('doorBtn').onclick=()=>{
    if(!door||state.selected!=='cabinet')return;
    state.door=!state.door;updateInspector();focusPart('cabinet');closeTools()
 };

 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
  if(state.tour>=0)finishTour();if(state.solo)restore();clearSelection();
  if(b.dataset.mode==='exterior'){state.flows=false;syncFlows()}
  if(state.dimensions)dimensions(false);setMode(b.dataset.mode)
 });
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>viewPreset(b.dataset.view));
 $('labelsCheck').onchange=e=>{state.labels=e.target.checked;if(state.labels&&state.dimensions)dimensions(false);dirty=true};
 $('liftBtn')?.addEventListener('click',()=>{
   let flag=!state.lift;if(state.tour>=0)finishTour();restore();dimensions(false);
   state.flows=false;syncFlows();clearSelection();state.lift=flag;setMode('exterior')
 });
 $('toolsBtn').onclick=()=>{document.body.classList.toggle('tools');$('toolsBtn').textContent=document.body.classList.contains('tools')?'Закрыть':'Свойства'};
 $('resetBtn').onclick=reset;$('autoBtn').onclick=()=>{state.auto=!state.auto;state.view=null;toggleClass($('autoBtn'),'active',state.auto)};
 $('flowCheck').onchange=e=>toggleFlows(e.target.checked);$('flowQuickBtn').onclick=()=>toggleFlows();
 document.querySelectorAll('[data-flow]').forEach(b=>b.onclick=()=>{
  const id=b.dataset.flow;
  if(!state.flows){state.air=state.water=state.heat=false;state[id]=true;toggleFlows(true)}
  else{state[id]=!state[id];if(!state.air&&!state.water&&!state.heat){state.flows=false;state.air=state.water=state.heat=true}syncFlows()}
  dirty=true
 });
 $('speedRange').oninput=e=>{state.speed=+e.target.value/100;$('speedValue').textContent=state.speed.toLocaleString('ru')+'×'};$('pauseBtn').onclick=pauseAnimation;
 $('opacityRange').oninput=e=>{state.opacity=+e.target.value;$('opacityValue').textContent=state.opacity+'%';syncPanels()};
 $('explodeRange').oninput=e=>{state.explode=+e.target.value/100;$('explodeValue').textContent=e.target.value+'%';if(state.view)fit(state.view);else if(focusNow)focusPart(focusNow)};
 $('dimensionsBtn').onclick=()=>dimensions(!state.dimensions);
 $('focusBtn').onclick=()=>{focusPart(state.selected);closeTools()};
 $('overviewBtn').onclick=()=>{if(state.tour>=0)finishTour();clearSelection(true);closeTools()};
 $('solo').onclick=()=>{
  if(state.tour>=0){state.tour=-1;$('tourCard').hidden=true}
  state.solo=state.solo?null:state.selected;state.lift=false;state.flows=false;syncFlows();syncPanels();
  if(state.solo)focusPart(state.selected);else viewPreset('iso');closeTools()
 };
 $('hide').onclick=()=>{
   let id=state.selected;
   if(hidden.size>=parts.length-1){toast('Один узел должен остаться видимым');return}
   if(state.tour>=0)finishTour();hidden.add(id);state.solo=null;state.selected=null;syncPanels();viewPreset('iso');closeTools()
 };
 $('ghost').onclick=()=>{let id=state.selected;if(ghosted.has(id))ghosted.delete(id);else ghosted.add(id);syncPanels();closeTools()};
 $('showAll').onclick=()=>{restore();clearSelection(true);closeTools()};
 $('sourceBtn').onclick=()=>openModal('data');$('notesBtn').onclick=()=>openModal('notes');$('helpBtn').onclick=()=>openModal('help');$('modalClose').onclick=closeModal;$('modal').onclick=e=>{if(e.target===$('modal'))closeModal()};document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
 $('fullBtn').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){toast('Полноэкранный режим недоступен в этом окне браузера')}};
 $('shotBtn').onclick=()=>{
  const pr=renderer.getPixelRatio();const ratio=Math.max(pr,Math.min(3,2400/Math.max(stageWidth,stageHeight)));
  try{renderer.setPixelRatio(ratio);renderer.render(scene,camera);const a=document.createElement('a');a.download=snapshotName()+'.png';a.href=renderer.domElement.toDataURL('image/png');a.click()}
  finally{renderer.setPixelRatio(pr);renderer.render(scene,camera)}
 };
 $('tourBtn').onclick=startTour;$('tourNext').onclick=()=>goTour(state.tour+1);$('tourPrev').onclick=()=>goTour(state.tour-1);$('tourClose').onclick=finishTour;$('tourPause').onclick=()=>{state.tourPaused=!state.tourPaused;$('tourPause').textContent=state.tourPaused?'▶':'Ⅱ'};
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'){if(!$('modal').hidden)closeModal();else if(document.body.classList.contains('tools'))closeTools();else if(state.tour>=0)finishTour();else clearSelection(true);return}
   if(!$('modal').hidden||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
   const k=e.key.toLowerCase();if(k==='0')reset();if('123'.includes(k)&&k.length===1)document.querySelectorAll('[data-mode]')[+k-1]?.click();
   if(k==='f'||k==='а')toggleFlows();if(k==='d'||k==='в')$('dimensionsBtn').click();if(k===' '&&!/BUTTON/.test(e.target.tagName)){e.preventDefault();pauseAnimation()}
 });
 updateInspector()
}
function drawFrame(now){
 if(freeze)return;
 raf=requestAnimationFrame(drawFrame);
 const dt=Math.min(.09,Math.max(.0005,(now-lastTime)/1000));
 if(document.hidden||!$('modal').hidden){lastTime=now;return;}
 lastTime=now;let changed=dirty;
 if(!state.paused){
   clock+=dt*state.speed;for(let i=0;i<rotorBodies.length;i++)rotorBodies[i].rotation.z=-clock*1.83+i*.22;
   const ripples=groups.basin.userData.ripples||[];
   if(state.mode!=='exterior'||state.opacity>0||state.solo)ripples.forEach((o,i)=>{const s=.65+((clock*.14+i*.135)%1)*.6;o.scale.setScalar(s);o.material.opacity=(1-(s-.65)/.6)*.19});
   changed=changed||groups.rotor.visible||groups.basin.visible||state.flows
 }
 const moving=updateMovement(dt);if(state.auto)desired.th+=dt*.169;
 const cameramove=updateCamera(dt);
 if(moving||cameramove||changed){
   updateFlows(clock);root.updateMatrixWorld(true);updateFinish();renderer.render(scene,camera);updateLabels();updateAxes();dirty=false
 }
 if(state.tour>=0&&!state.tourPaused){tourTime+=dt;$('tourProgress').style.width=(tourTime/11*100)+'%';if(tourTime>11)goTour(state.tour+1)}
 frameCount++
}
function renderNow(){
 updateMovement(1,true);updateCamera(1);root.updateMatrixWorld(true);updateFlowCurves(true);updateFlows(clock);updateFinish();renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);updateLabels();updateAxes()
}
function softwareViewer(){
 const bar=document.createElement('nav'),frame=document.createElement('iframe');
 bar.className='soft-tower-bar';bar.setAttribute('aria-label','Конфигурация градирни');
 frame.title='Градирня '+designation;frame.id='stage';frame.allowFullscreen=true;
 const buttons=[...document.querySelectorAll('button[data-variant]')];
 const update=(variant)=>{
  document.body.dataset.config=variant;
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.variant===variant));
  frame.src='promholod.html?model=g-'+(large?'100':'60')+'-web&variant='+variant;
 };
 for(const b of buttons){b.onclick=()=>update(b.dataset.variant);bar.append(b)}
 document.body.replaceChildren(bar,frame);document.body.classList.add('soft-tower');
 update('base');document.body.dataset.ready='true'
}
function start(){
 try{
  scene=new THREE.Scene();
  const c=document.createElement('canvas');c.width=32;c.height=512;const cx=c.getContext('2d'),bg=cx.createLinearGradient(0,0,0,512);
  bg.addColorStop(0,'#ffffff');bg.addColorStop(1,'#ffffff');cx.fillStyle=bg;cx.fillRect(0,0,32,512);const bt=new THREE.CanvasTexture(c);bt.encoding=THREE.sRGBEncoding;studioPaper();
  camera=new THREE.PerspectiveCamera(24,1,.04,110);
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'})}catch(_){softwareViewer();return}
  renderer.setPixelRatio(Math.min(2,Math.max(devicePixelRatio||1,innerWidth<=950?1.8:1.55)));renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.97;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  $('view').appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-label','3D-модель '+designation);
  root=new THREE.Group();scene.add(root);initMaterials();makeEnvironment();
  if(large)build100();else build60();

  for(const id of Object.keys(groups)){optimize(groups[id]);pickables.push(groups[id])}
  preparePanels();initializeVisibility();updateFinish=finishMaterials();computeBounds();makeFlows();makeLabels();
  bindUI();bindOrbit();resize();configure(false,true);

  renderer.shadowMap.needsUpdate=true;ready=true;$('loader').style.display='none';lastTime=performance.now();drawFrame(lastTime);
  new ResizeObserver(resize).observe($('stage'));renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();toast('Графический контекст потерян. Перезагрузите страницу, чтобы восстановить модель.')});
  document.body.dataset.ready='true';

 }catch(err){$('loader').style.display='none';$('error').hidden=false;$('errorDetail').textContent=err.message;console.error(err)}
}
start();
})();
