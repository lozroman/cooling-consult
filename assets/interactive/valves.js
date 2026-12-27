'use strict';
(async function () {
const valves=["ball-valve", "wedge-gate-valve", "butterfly-valve", "globe-valve", "knife-gate-valve"];
const key=new URLSearchParams(location.search).get('model');
const el=id=>document.getElementById(id);
if (window!==window.top) document.body.classList.add('embedded');
try{
 if(!valves.includes(key)) throw Error('Unknown valve');
 el('loadingView').src='../img/model-'+key+'.webp';
 const response=await fetch('../models/'+key+'.bin');
 if(!response.ok) throw Error('Model '+response.status);
 let bin=fflate.gunzipSync(new Uint8Array(await response.arrayBuffer()));
 const headerSize=new DataView(bin.buffer,bin.byteOffset,4).getUint32(0,true);
 const D=JSON.parse(new TextDecoder().decode(bin.subarray(4,4+headerSize)));
 let cursor=4+headerSize;
 // Each component is stored in its own delta-coded byte planes.
 function attributes(Type,count,components){
  const values=new Type(count*components),stride=Type.BYTES_PER_ELEMENT;
  for(let k=0;k<components;k++){
   let total=0;
   for(let j=0;j<count;j++){
    const offset=cursor+k*stride*count+j;
    let delta=bin[offset];
    for(let b=1;b<stride;b++)delta|=bin[offset+count*b]<<(8*b);
    total=(total+delta)|0;
    values[j*components+k]=total;
   }
  }
  cursor+=count*components*stride;
  return values;
 }
 document.title='ПРОМХОЛОД · '+D.name+' DN '+D.dn;
 el('name').textContent=D.name;
 el('dn').textContent='DN '+D.dn;
 el('kind').textContent=D.kind;
 el('about').textContent=D.desc;

const $=id=>document.getElementById(id),qa=(s,root=document)=>Array.from(root.querySelectorAll(s)),on=(key,fn)=>$(key).onclick=fn,tx=(id,x)=>$(id).textContent=x,set=(id,b)=>$(id).hidden=!b,act=(id,b)=>$(id).classList.toggle('active',!!b),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),stop=e=>e.stopPropagation(),deg=Math.PI/180,PI=Math.PI;
const paths={
 help:'M12 22A10 10 0 1 1 12 2A10 10 0 0 1 12 22M9 9a3 3 0 1 1 4.7 2.45Q12 12.4 12 14M12 17v.2',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',tree:'M3 3h7v5H3zM6 8v11h6M6 12h6m1-3h8v5h-8zm0 8h8v5h-8z',
 cube:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10',slice:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7 5l9 5v9M4 13l7 4',
 fit:'M8 4H4v4m0 8v4h4m8 0h4v-4m0-8V4h-4M9 9h6v6H9z',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 rotate:'M4 8c3-3 15-3 17 2 2 5-6 8-14 6Q1 14 3 10m0-6v5h5m5 5 4 3-4 4',camera:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 undo:'M3 4v6h6M3 10a9 9 0 1 1 1 7',half:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 2v20M8 4v16M5 6v12',
 explode:'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',layers:'M5 3h14v18H5zM8 6h8v12H8z',
 eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
 noeye:'M3 3l18 18M6 7Q3 9 2 12q5 8 13 6M10 5q7-1 12 7l-3 4M9 10a3 3 0 0 0 4 5',
 isolate:'M5 8V4h4m6 0h4v4m0 8v4h-4m-6 0H5v-4M7 12l5-5 5 5-5 5z',
 flip:'M3 7h18l-4-4M21 17H3l4 4',next:'M9 5l7 7-7 7',x:'M6 6l12 12M18 6 6 18',repeat:'M3 11V8a3 3 0 0 1 3-3h14l-3-3m3 3-3 3M21 13v3a3 3 0 0 1-3 3H4l3-3m-3 3 3 3',
 play:'M6 4v16l13-8z',pause:'M6 4h3v16H6zM15 4h3v16h-3z',search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0M16 16l5 5'
};
const ico=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="icon"><path d="'+paths[k]+'" '+(['pause','play'].includes(k)?'fill="currentColor"':'')+'/></svg>';
qa('[data-icon]').forEach(x=>{x.insertAdjacentHTML('afterbegin',ico(x.dataset.icon));if(x.title)x.setAttribute('aria-label',x.title)});
function slider(x,v){x.value=v;x.style.setProperty('--pc',100*(x.value-x.min)/(x.max-x.min)+'%')}
let notice;
function note(msg){clearTimeout(notice);tx('message',msg);set('message',true);notice=setTimeout(()=>set('message',false),1900)}
const T=THREE,V=(...a)=>new T.Vector3(...a),camera=new T.OrthographicCamera(-1,1,1,-1,.1,6000),scene=new T.Scene(),P=D.parts;
let renderer,canvas,plane,shadow,needs=true,spin=false,auto=true,width=800,height=700,span=D.fit,pivot=V(...D.pivot),az=0,alt=0,zoom=1,panX=0,panY=0;
let mode='solid',axis=1,flip=1,sliceAt=0,allCut=false,fade=.14,explode=.65,selected=-1,solo=-1,t=0,running=false,loop=true,dir=1,spd=1,hold=0,once=false,prev=0;
const defAxis=[3,5].includes(D.i)?0:1,secPlane=new T.Vector4(0,-1,0,0),ray=new T.Raycaster(),defaultDir=[1,-1,1],pickable=[],panels=[];
const cutVertex=`
 varying vec3 p;
 varying vec3 n;
 void main(){
   vec4 wp=modelMatrix*vec4(position,1.);
   p=wp.xyz;
   n=normalMatrix*normal;
   gl_Position=projectionMatrix*viewMatrix*wp;
 }`;
const shading=`
 varying vec3 p;
 varying vec3 n;
 uniform vec4 plane;
 uniform float cut,alpha,metal,rough,selected,pattern;
 uniform vec3 color;
 float smoothBand(float x,float middle,float size,float fuzz){
   return 1.-smoothstep(size,size+fuzz,abs(x-middle));
 }
 void main(){
   if(cut>.5 && dot(p,plane.xyz)>plane.w)discard;
   vec3 N=normalize(n);
   vec3 V=vec3(0.,0.,1.);
   if(!gl_FrontFacing)N=-N;
   vec3 R=reflect(-V,N);
   float NV=clamp(N.z,0.,1.);
   float fr=pow(1.-NV,3.);
   float gleam=clamp(dot(N,normalize(vec3(-.54,.8,.54))),0.,1.);
   float bot=clamp(dot(N,normalize(vec3(.8,-.4,.28))),0.,1.);
   float diff=.53+.48*gleam+.205*bot+.14*N.y+.07*NV;
   float strip=R.y-.10*R.x;
   float softness=.025+.92*rough*rough;
   float panel=smoothBand(strip,.57,.11,softness*2.)*smoothstep(-.98,-.4,R.z);
   float panel2=smoothBand(strip,-.54,.075,softness*2.)*smoothstep(-.81,.12,R.x);
   float horizon=smoothstep(-.09-softness,-.04+softness,strip);
   float side=smoothBand(R.x,.82,.055,softness*1.35)*smoothstep(-.8,-.16,R.y);
   float rim=smoothBand(R.x,-.74,.07,softness*1.4)*smoothstep(-.44,.14,R.y);
   float sheen=.8*panel+.42*panel2+.77*side+.58*rim;
   float spec=pow(max(0.,dot(R,normalize(vec3(-.42,.64,.65)))),max(10.,85./(rough+.2)));
   float cloud=(.42+.41*horizon+.22*abs(R.y)-.23*smoothBand(strip,-.14,.043,softness)+.12*R.x);
   float env=.93*cloud+.35*sheen+.24*spec;
   vec3 c=color*mix(vec3(diff),vec3(env+.072*gleam)*vec3(.978,1.,1.04),metal);
   c+=vec3(.84,.923,1.)*(.018+fr*(.17+.115*metal)+(.145*sheen+.22*spec)*(1.-rough)*(.66+metal*.35));
   c+=vec3(.93,.975,1.)*pow(max(0.,dot(N,normalize(vec3(.35,.76,-.38)))),4.)*.14;
   if(pattern>0.) {
     float tick=length(p.yz)*2.1;
     c*=1.+.024*sin(tick*6.283)*max(0.,1.-fwidth(tick)*1.25);
   }
   c=c-max(c-vec3(.865),vec3(0.))*.69; c=mix(c,vec3(.02,.71,.99)*(.67+.42*diff)+fr*.27,selected*.71);
   gl_FragColor=vec4(clamp(c,.018,1.),alpha);
 }`;
function stencilMat(side,op){
 const m=new T.ShaderMaterial({vertexShader:cutVertex,fragmentShader:'varying vec3 p; uniform vec4 plane;void main(){if(dot(p,plane.xyz)>plane.w)discard;gl_FragColor=vec4(0.);}',uniforms:{plane:{value:secPlane}},side,depthTest:false,depthWrite:false,colorWrite:false,stencilWrite:true,stencilFunc:T.AlwaysStencilFunc,stencilZPass:op});
 return m
}
const sBack=stencilMat(T.BackSide,T.IncrementWrapStencilOp),sFront=stencilMat(T.FrontSide,T.DecrementWrapStencilOp);
function makePlane(){
 const cap=new T.ShaderMaterial({side:T.DoubleSide,stencilWrite:true,stencilFunc:T.NotEqualStencilFunc,stencilRef:0,stencilFail:T.ReplaceStencilOp,stencilZFail:T.ReplaceStencilOp,stencilZPass:T.ReplaceStencilOp,
  vertexShader:'varying vec3 v;void main(){vec4 u=modelMatrix*vec4(position,1.);v=u.xyz;gl_Position=projectionMatrix*viewMatrix*u;}',
  fragmentShader:`varying vec3 v; void main(){float a=dot(v,vec3(.323,-.323,.323));float f=fwidth(a);float h=(1.-smoothstep(.05,.13+f*.42,abs(fract(a)-.5)))*(1.-smoothstep(.30,.87,f));gl_FragColor=vec4(vec3(.984,.655,.253)-vec3(.215,.173,.1)*h,1.);}`});
 plane=new T.Mesh(new T.PlaneGeometry(4600,4600),cap);plane.renderOrder=10;plane.visible=false;scene.add(plane);
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{dens:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float dens;varying vec2 v;void main(){float r=dot(v,v);gl_FragColor=vec4(.155,.235,.32,dens*(.14*exp(-r*4.8)+.20*exp(-r*22.)));}'});
 shadow=new T.Mesh(new T.PlaneGeometry(D.dn>100?505:390,D.dn>100?388:288),m);shadow.position.set(0,0,D.bounds[0][2]-1.2);shadow.renderOrder=-2;scene.add(shadow)
}
function load(){
 for(let j=0;j<P.length;j++){
  const p=P[j],m=p.v*3;
  const u=attributes(Uint16Array,p.v,3),f=new Float32Array(m);
  for(let n=0;n<m;n++)f[n]=p.min[n%3]+u[n]/65535*p.span[n%3];
  const norm=attributes(Int8Array,p.v,3),ind=attributes(p.v<65536?Uint16Array:Uint32Array,p.t*3,1);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(f,3));geo.setAttribute('normal',new T.BufferAttribute(norm,3,true));geo.setIndex(new T.BufferAttribute(ind,1));geo.computeBoundingBox();geo.computeBoundingSphere();
  const [hex,metal,rough]=D.colors[p.m],color=new T.Color(hex).convertLinearToSRGB();
  const un={plane:{value:secPlane},alpha:{value:1},metal:{value:metal},rough:{value:rough},cut:{value:0},color:{value:color},selected:{value:0},pattern:{value:+/выступ|Привалочная/.test(p.n)}};
  let mat=new T.ShaderMaterial({uniforms:un,vertexShader:cutVertex,fragmentShader:shading,side:T.FrontSide});
  p.o=new T.Mesh(geo,mat);p.o.userData.idx=j;p.un=un;p.idx=j;p.vis=true;p.alpha=1;pickable.push(p.o);scene.add(p.o);
  p.st=[new T.Mesh(geo,sBack),new T.Mesh(geo,sFront)];p.st.forEach((s,l)=>{s.renderOrder=7+l;s.visible=false;s.matrixAutoUpdate=false;s.matrix=p.o.matrix;scene.add(s)});
 }
 if(cursor!==bin.length)throw Error('Incomplete geometry');
 bin=null;
 makePlane()
}
function dims(){return axis===2?[D.bounds[0][2]-4,D.bounds[1][2]+D.lift+6]:[D.bounds[0][axis]-8,D.bounds[1][axis]+8]}
function updateCut(){
 const n=V();n.setComponent(axis,flip*defaultDir[axis]);const dist=(sliceAt+.089)*n.getComponent(axis);
 secPlane.set(n.x,n.y,n.z,dist);plane.position.copy(n).multiplyScalar(dist);
 plane.quaternion.setFromUnitVectors(V(0,0,1),n);plane.visible=mode==='slice';
}
function transform(){
 const d=t*D.angle*deg,up=t*D.lift,e=mode==='explode'?explode:0;
 for(const p of P){
  const o=p.o;o.rotation.z=p.a.includes('R')?d:0;o.position.set((p.base||0)+p.e[0]*e,p.e[1]*e,p.e[2]*e+(p.a.includes('L')?up:0)+(p.unlock?6.2*Math.min(1,t*20,(1-t)*20):0));o.updateMatrix();
  if(p.iscut){
   const b=p.o.geometry.boundingBox,lo=b.min.getComponent(axis),hi=b.max.getComponent(axis),dx=o.position.getComponent(axis);
   let active=p.o.visible&&p.opacity>.78;
   if(axis===2||!p.a.includes('R'))active=active&&lo+dx<sliceAt+.089&&hi+dx>sliceAt+.089;
   p.st[0].visible=p.st[1].visible=active;
  }else if(p.st[0].visible)p.st[0].visible=p.st[1].visible=false;
 }
 needs=true
}
function refresh(){
 updateCut();
 for(const p of P){
  const o=p.o,a=p.alpha*(mode==='ghost'&&p.c?fade:1);
  p.opacity=a;o.visible=p.vis&&(solo<0||p.idx===solo)&&a>.001;
  p.un.alpha.value=a;p.un.selected.value=+(p.idx===selected&&solo<0);p.iscut=(mode==='slice'&&(allCut||!!p.c));p.un.cut.value=+p.iscut;
  if(o.material.transparent!==(a<.995)){o.material.transparent=a<.995;o.material.depthWrite=a>=.995;o.material.needsUpdate=true}
  if(o.material.transparent)o.renderOrder=2;
  else o.renderOrder=0;
 }
 transform();statusList();props();
}
function direct(v){
 const [x,y,z]=v;az=Math.atan2(x,-y);alt=Math.atan2(z,Math.hypot(x,y))
}
function camVec(){return V(Math.sin(az)*Math.cos(alt),-Math.cos(az)*Math.cos(alt),Math.sin(alt))}
function basis(){const f=camVec(),right=V(Math.cos(az),Math.sin(az),0),u=V().crossVectors(f,right);return [f,right,u]}
function margins(){
 const h=$('stage').clientHeight,b=$('stage').getBoundingClientRect();
 const fl=$('formats').getBoundingClientRect();const w=width;
 let top=Math.max(fl.bottom-b.top,$('titleBar').getBoundingClientRect().bottom-b.top)+7;
 if(!$('settings').hidden)top=Math.max(top,$('settings').getBoundingClientRect().bottom-b.top+7);
 const bottom=b.bottom-$('dock').getBoundingClientRect().top+10;
 return {top:Math.min(top,h*.425),bottom,left:w<690?46:65,right:12};
}
function fit(sel=false,resetPan=true){
 const [front,r,u]=basis(),m=margins(),ratio=width/height;
 let lo=1e6,hi=-1e6,bot=1e6,top=-1e6,mind=1e6,maxd=-1e6;
 let count=0;
 const pts=[],v=V(),a=V(0,0,1),o=V();
 for(const p of P){
  if(!p.o.visible||sel&&p.idx!==selected)continue;
  const b=p.o.geometry.boundingBox,k=p.a.includes('L')?D.lift:0;
  let frames=[t];if(!sel&&p.a&&solo<0)frames=D.lift?[0,1]:[0,.25,.5,.75,1];
  const vv=p.o.geometry.attributes.position.array;const stride=3*Math.max(1,Math.floor(p.v/600));
  for(let tt of frames){
   const zrot=p.a.includes('R')?tt*D.angle*deg:0;
   const co=Math.cos(zrot),si=Math.sin(zrot);
   const ex=mode==='explode'?explode:0;o.set((p.base||0)+p.e[0]*ex,p.e[1]*ex,p.e[2]*ex+k*tt);
   for(let j=0;j<vv.length;j+=stride){
    const x=vv[j],y=vv[j+1];v.set(x*co-y*si,y*co+x*si,vv[j+2]).add(o);
    const X=v.dot(r),Y=v.dot(u),Z=v.dot(front);
    lo=Math.min(lo,X);hi=Math.max(hi,X);top=Math.max(top,Y);bot=Math.min(bot,Y);mind=Math.min(mind,Z);maxd=Math.max(maxd,Z);count++;
   }
  }
 }
 if(!count){pivot.set(...D.pivot);span=D.fit*1.5}
 else{
  pivot.copy(r).multiplyScalar((lo+hi)/2).addScaledVector(u,(top+bot)/2).addScaledVector(front,(mind+maxd)/2);
  const aw=width-m.left-m.right,ah=height-m.top-m.bottom;
  span=Math.max((hi-lo)*height/Math.max(aw,120),(top-bot)*height/Math.max(ah,90),1)*1.075;
 }
 if(resetPan){panX=0;panY=0;zoom=1}
 auto=true;view()
}
function view(){
 const m=margins(),[eye,r,u]=basis(),d=span/zoom;
 const a=pivot.clone().addScaledVector(r,(-.5*(m.left-m.right)-panX)*d/height).addScaledVector(u,(.5*(m.top-m.bottom)+panY)*d/height);
 camera.up.copy(u);camera.position.copy(a).addScaledVector(eye,2200);camera.lookAt(a);
 camera.left=-d*.5*width/height;camera.right=-camera.left;camera.top=d*.5;camera.bottom=-d*.5;camera.updateProjectionMatrix();camera.updateMatrixWorld();
 shadow.visible=solo<0&&alt>.04&&mode!=='explode'&&P.some(p=>p.o.visible&&p.c);shadow.material.uniforms.dens.value=clamp((alt-.035)*4,0,1)*(mode==='ghost'?.4:1);
 needs=true;
}
function resize(){
 let rect=$('canvas').getBoundingClientRect();width=Math.max(2,Math.round(rect.width));height=Math.max(2,Math.round(rect.height));
 renderer.setPixelRatio(Math.min(2,Math.max(1.25,devicePixelRatio)));renderer.setSize(width,height,false);
 if(auto)fit(false,false);else view()
}
function pick(x,y){
 let r=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((x-r.left)/width*2-1,1-(y-r.top)/height*2),camera);
 const hits=ray.intersectObjects(pickable.filter(o=>o.visible),false).filter(h=>{
  let p=P[h.object.userData.idx];return !p.iscut||secPlane.x*h.point.x+secPlane.y*h.point.y+secPlane.z*h.point.z<=secPlane.w
 });
 const hit=hits.find(h=>P[h.object.userData.idx].opacity>.54)||hits[0];return hit?hit.object.userData.idx:-1
}
function magnify(k,x=width/2,y=height/2){
 const z=clamp(zoom*k,.23,28),m=margins(),cx=(width+m.left-m.right)/2,cy=(height+m.top-m.bottom)/2;
 panX=(panX-(x-cx))*z/zoom+(x-cx);panY=(panY-(y-cy))*z/zoom+(y-cy);zoom=z;auto=false;view()
}
function node(tag,cls='',title='',inner=''){const e=document.createElement(tag);e.className=cls;e.title=title;e.innerHTML=inner;return e}
function btn(par,cls,title,html,fn){const b=node('button',cls,title,html);b.onclick=fn;b.setAttribute('aria-label',title);par.append(b);return b}
function resetSolo(){
 const was=solo>=0;solo=-1;
 if(was)fitSoon()
}
let fitLater;
function fitSoon(){cancelAnimationFrame(fitLater);fitLater=requestAnimationFrame(()=>fit())}
function toggleVis(arr){
 const show=solo>=0&&arr.some(p=>p.idx!==solo)||!arr.every(p=>p.vis);resetSolo();
 for(const p of arr)p.vis=show;refresh()
}
function toggleOpacity(arr){
 const v=arr.every(p=>p.alpha<.99)?1:.18;
 for(const p of arr)p.alpha=v;refresh()
}
function buildTree(){
 tx('count',P.length+' дет.');
 D.groups.forEach((g,i)=>{
  const items=P.filter(p=>p.g===i),outer=node('section','group'),head=node('div','ghead'),leaves=node('div','leaves');
  const label=btn(head,'name',g,ico('next')+'<span>'+g+'</span><span class="count num">'+items.length+'</span>',()=>outer.classList.toggle('open'));
  const dim=btn(head,'iconbtn','Прозрачность узла',ico('half'),()=>toggleOpacity(items));
  const eye=btn(head,'iconbtn','Скрыть или показать узел',ico('eye'),()=>toggleVis(items));
  panels.push({outer,items,eye,dim,g});
  items.forEach(p=>{
   const l=node('div','part');p.row=l;
   btn(l,'name',p.n,'<i class="swatch" style="background:'+D.colors[p.m][0]+'"></i><span>'+p.n+'</span>',()=>{
    if(solo>=0&&solo!==p.idx){solo=p.idx;p.vis=true}
    choose(selected===p.idx?-1:p.idx,false);if(solo!==-1)fit()
   }).ondblclick=()=>{choose(p.idx,false);focus()};
   p.dim=btn(l,'iconbtn','Прозрачность детали',ico('half'),()=>toggleOpacity([p]));
   p.eye=btn(l,'iconbtn','Показать или скрыть деталь',ico('eye'),()=>toggleVis([p]));
   leaves.append(l)
  });
  outer.append(head,leaves);$('tree').append(outer);
 });
 $('search').oninput=()=>{
  const s=$('search').value.toLowerCase().trim().replace(/ё/g,'е');
  for(const z of panels){
   let count=0;z.items.forEach(p=>{p.row.hidden=!(p.n+' '+z.g+' '+(p.idx+1)).toLowerCase().replace(/ё/g,'е').includes(s);if(!p.row.hidden)count++});
   z.outer.hidden=!count;z.outer.classList.toggle('open',s.length>0&&count>0)
  }
 }
}
function statusList(){
 for(const p of P){
  const show=p.vis&&(solo<0||p.idx===solo);
  p.row.classList.toggle('hiddenItem',!show);p.row.classList.toggle('picked',p.idx===selected);
  if(p.lastVisible!==show){p.eye.innerHTML=ico(show?'eye':'noeye');p.lastVisible=show}
  p.eye.classList.toggle('active',!show);p.dim.classList.toggle('active',p.alpha<.99);
 }
 for(const z of panels){
  let show=z.items.some(p=>p.vis&&(solo<0||p.idx===solo));
  z.eye.innerHTML=ico(show?'eye':'noeye');z.eye.classList.toggle('active',!show);z.dim.classList.toggle('active',z.items.some(p=>p.alpha<.99))
 }
}
function props(){
 const p=P[selected];
 set('properties',!!p);set('detailPill',!!p&&$('panel').hidden);
 if(!p)return;
 tx('pname',p.n);tx('selInfo',p.n);tx('pinfo',D.groups[p.g]+' · № '+String(selected+1).padStart(3,'0'));
 $('hide').innerHTML=ico(p.vis?'noeye':'eye')+(p.vis?'Скрыть':'Показать');
 $('quickHide').innerHTML=ico(p.vis?'noeye':'eye');$('quickHide').title=p.vis?'Скрыть деталь':'Показать деталь';
 $('solo').innerHTML=ico('isolate')+(solo<0?'Отдельно':'Вернуть');
 act('solo',solo>=0);act('quickSolo',solo>=0);act('quickDim',p.alpha<.99);
 const val=Math.round(100*(1-p.alpha));slider($('alpha'),val);tx('pc',val+' %')
}
function choose(j,expand=true){
 if(solo>=0&&solo!==j)resetSolo();selected=j;refresh();
 if(j>=0&&expand&&!$('panel').hidden){
  const p=P[j];$('search').value='';$('search').oninput();panels[p.g].outer.classList.add('open');requestAnimationFrame(()=>p.row.scrollIntoView({block:'nearest'}))
 }
}
function focus(){
 if(selected<0)return;if(mode==='slice'){mode='solid';settings()}P[selected].vis=true;refresh();fit(true);auto=false;
 if(width<680&&!$('panel').hidden)panel(false)
}
function isolate(){
 if(selected<0)return;
 solo=solo<0?selected:-1;P[selected].vis=true;if(solo>=0)mode='solid';settings();refresh();fit();if(window.innerWidth<=970)panel(false)
}
function showAll(reset=false){
 P.forEach(p=>{p.vis=true;if(reset)p.alpha=1});solo=-1;selected=-1;
 if(reset){mode='solid';settings()}
 refresh();fit()
}
function panel(b){set('panel',b);act('list',b);props();if(b&&selected>=0){panels[P[selected].g].outer.classList.add('open');P[selected].row.scrollIntoView({block:'nearest'})}}
function settings(){
 ['solid','slice','ghost','explode'].forEach(k=>act(k,mode===k));
 set('settings',mode!=='solid');set('cutOptions',mode==='slice');
 qa('[data-axis]').forEach(x=>x.classList.toggle('active',axis===+x.dataset.axis));
 act('bodyCut',!allCut);act('allCut',allCut);act('flip',flip<0);
 const a=$('amount');let lo=0,hi=100,v=0,unit=' %',l='';
 if(mode==='slice'){[lo,hi]=dims();lo=Math.floor(lo);hi=Math.ceil(hi);v=sliceAt;unit=' мм';l='Смещение'}
 if(mode==='ghost'){v=(1-fade)*100;hi=99;l='Корпус'}
 if(mode==='explode'){v=explode*100;l='Разборка'}
 a.min=lo;a.max=hi;slider(a,v);tx('vlabel',l);tx('vout',Math.round(v)+unit);
}
function defaultSetting(){
 if(mode==='slice'){axis=defAxis;flip=1;sliceAt=0;allCut=false;direct(D.cutview)}
 if(mode==='ghost')fade=.14;
 if(mode==='explode')explode=.68;
 settings();refresh();fit()
}
function changeMode(k){
 if(mode===k&&k!=='solid')k='solid';
 mode=k;
 if(k==='slice')direct(D.cutview);
 if(k==='solid')direct(D.cam);
 if(k==='slice'){axis=defAxis;flip=1;sliceAt=0;allCut=false}
 if(k==='explode'&&explode<.01)explode=.68;
 settings();refresh();fit()
}
function setView(key){
 spin=false;act('spin',false);set('presets',false);
 if(key==='inside'){
  if(mode!=='slice')changeMode('slice');
  direct(D.cutview);fit();pivot.set(0,0,D.i===2?18:D.i===5?12:0);span=(D.dn*1.72+40)*height/Math.max(160,height-margins().top-margins().bottom);span=Math.max(span,(D.dn*2.35+40)*height/(width-45));auto=false;view();return
 }
 const opts={iso:D.cam,front:[0,-1,0],rear:[0,1,0],bore:[1,0,0],top:[0,-.00001,1]};direct(opts[key]);fit()
}
function updateMotion(){
 slider($('slide'),Math.round(t*1000));tx('percent',Math.round(100*t)+' %');
 tx('status',t<.0005?'Закрыто':t>.9995?'Открыто':running?(dir>0?'Открытие':'Закрытие'):'Ход');
 $('status').style.setProperty('--dot',t<.0005?'#9a6037':t>.9995?'#12a584':'#1877db');
 const n=x=>(Math.round(x*10)/10).toString().replace('.',',');
 tx('measure',D.lift?n(t*D.lift)+' мм'+(width>535?'   ·   '+n(t*D.angle/360)+' об.':''):n(t*90)+'°');
 act('cycle',loop);$('go').innerHTML=ico(running?'pause':'play');$('go').setAttribute('aria-label',running?'Приостановить':'Запустить');
 transform()
}
function play(){
 if(!running){
  if(t>=1)dir=-1;else if(t<=0)dir=1;
  once=false;hold=0
 }
 running=!running;updateMotion()
}
function toEnd(v){once=true;hold=0;dir=v;running=dir>0?t<1:t>0;updateMotion()}
function reset(){
 running=false;spin=false;loop=true;dir=1;spd=1;tx('speed','1×');t=0;hold=0;act('spin',false);
 selected=-1;solo=-1;axis=defAxis;flip=1;allCut=false;sliceAt=0;mode='solid';fade=.14;explode=.68;
 $('search').value='';$('search').oninput();set('presets',false);direct(D.cam);updateMotion();showAll(true);
}
function wires(){
 on('go',play);on('closeBtn',()=>toEnd(-1));on('openBtn',()=>toEnd(1));on('cycle',()=>{loop=!loop;once=false;act('cycle',loop)});
 on('speed',()=>{spd=spd===1?2:spd===2?.25:spd===.25?.5:1;tx('speed',String(spd).replace('.',',')+'×')});
 $('slide').oninput=()=>{const v=$('slide').value/1000;running=false;hold=0;dir=v>=t?1:-1;t=v;updateMotion()};
 on('reset',reset);on('list',()=>panel($('panel').hidden));on('collapse',()=>panel(false));on('all',()=>showAll(false));on('clear',()=>showAll(true));
 on('help',()=>$('guide').showModal());on('closeHelp',()=>$('guide').close());
 on('full',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{note('Полноэкранный режим доступен в отдельном окне браузера.')}});
 on('views',()=>set('presets',$('presets').hidden));qa('[data-view]').forEach(x=>x.onclick=()=>setView(x.dataset.view));
 on('fit',()=>fit());on('zoomIn',()=>magnify(1.23));on('zoomOut',()=>magnify(1/1.23));on('spin',()=>{spin=!spin;act('spin',spin)});
 on('snap',()=>{draw();const a=document.createElement('a');a.download='PH_0'+D.i+'_'+Math.round(t*100)+'.png';a.href=canvas.toDataURL('image/png');a.click()});
 for(let k of ['solid','slice','ghost','explode'])on(k,()=>changeMode(k));
 on('bodyCut',()=>{allCut=false;settings();refresh()});on('allCut',()=>{allCut=true;settings();refresh()});
 function turn(){
  if(axis===0)direct([flip,-.32,.19]);else if(axis===1)direct([.32,-flip,.17]);else direct([.28,-.48,flip]);
  settings();refresh();fit()
 }
 on('flip',()=>{flip*=-1;turn()});qa('[data-axis]').forEach(x=>x.onclick=()=>{axis=+x.dataset.axis;sliceAt=0;flip=1;turn()});
 on('vreset',defaultSetting);$('amount').oninput=()=>{
  let v=+$('amount').value;if(mode==='slice')sliceAt=v;if(mode==='ghost')fade=1-v/100;if(mode==='explode')explode=v/100;
  settings();refresh();if(mode==='explode'&&auto)fit(false,false)
 };
 ['quickHide','hide'].forEach(k=>on(k,()=>{if(selected>=0)toggleVis([P[selected]])}));
 ['quickSolo','solo'].forEach(k=>on(k,isolate));['unpick','deselect'].forEach(k=>on(k,()=>choose(-1)));
 on('quickDim',()=>{if(selected>=0)toggleOpacity([P[selected]])});on('focus',focus);
 $('alpha').oninput=()=>{if(selected>=0){P[selected].alpha=1-+$('alpha').value/100;refresh()}};
 window.addEventListener('keydown',e=>{
  if(e.target.matches('input[type=search]')||$('guide').open)return;
  if(e.key==='Escape'){set('presets',false);choose(-1);if(innerWidth<=970)panel(false);return}
  if(e.code==='Space'){e.preventDefault();play()}else if(e.code==='KeyF')fit();else if(e.code==='KeyC')changeMode('slice');
  else if(e.code==='KeyH'&&selected>=0)toggleVis([P[selected]]);else if(e.code==='KeyR')reset()
 });
 const points=new Map();let start=null,moved=false,down=false;
 function xy(e){return [e.clientX,e.clientY]}
 canvas.addEventListener('pointerdown',e=>{
  set('presets',false);if(innerWidth<=970&& !$('panel').hidden){panel(false);return}
  canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,xy(e));start=xy(e);moved=points.size>1;spin=false;act('spin',false)
 });
 canvas.addEventListener('pointermove',e=>{
  const id=e.pointerId;if(!points.has(id))return;
  const [x,y]=xy(e),[a,b]=points.get(id),dx=x-a,dy=y-b;
  if(!moved&&Math.hypot(x-start[0],y-start[1])<3)return;
  moved=true;auto=false;
  if(points.size>1){
   const [u,v]=Array.from(points.entries()).find(([j])=>j!==id)[1];
   const k=Math.hypot(x-u,y-v)/Math.max(1,Math.hypot(a-u,b-v)),r=canvas.getBoundingClientRect();
   magnify(k,(x+u)/2-r.left,(y+v)/2-r.top);panX+=dx*.5;panY+=dy*.5
  }else if(e.buttons===2||e.buttons===4||e.shiftKey){panX+=dx;panY+=dy}
  else{az-=dx*.008;alt=clamp(alt+dy*.008,-PI*.5+.002,PI*.5-.002)}
  points.set(id,[x,y]);view()
 });
 function end(e,canPick=true){
  if(!points.has(e.pointerId))return;points.delete(e.pointerId);
  if(!moved&&canPick){const hit=pick(e.clientX,e.clientY);choose(hit)}
 }
 canvas.onpointerup=e=>end(e);canvas.onpointercancel=e=>end(e,false);canvas.oncontextmenu=e=>e.preventDefault();
 canvas.ondblclick=e=>{let j=pick(e.clientX,e.clientY);if(j>=0){choose(j);focus()}else fit()};
 canvas.addEventListener('wheel',e=>{e.preventDefault();let r=canvas.getBoundingClientRect();magnify(Math.exp(-clamp(e.deltaY,-150,150)*.00165),e.clientX-r.left,e.clientY-r.top)},{passive:false});
 new ResizeObserver(resize).observe($('stage'))
}
function frame(now){
 const dt=Math.min(.16,(now-prev)/1000);prev=now;
 if(running){
  if(hold>0)hold-=dt*spd;
  else{
   t=clamp(t+dir*dt*spd/(D.lift?(D.i===4?4.7:7.8):3.1),0,1);
   if(t===0||t===1){if(once||!loop)running=false;else hold=.73;dir=-dir}
   updateMotion()
  }
 }
 if(spin){az+=dt*.32;view()}
 if(needs){draw();needs=false}
 requestAnimationFrame(frame)
}
let fx,postMat,screenQ,screenCam;
function initFinish(){
 if(!renderer.getContext)return;
 const gl=renderer.getContext();
 if(!renderer.capabilities.isWebGL2 || gl.getParameter(gl.MAX_SAMPLES)<4 || (navigator.deviceMemory||8)<=2)return;
 const tab=new T.WebGLRenderTarget(1,1,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true,stencilBuffer:true,samples:4});
 tab.depthTexture=new T.DepthTexture(1,1,T.UnsignedInt248Type);
 tab.depthTexture.format=T.DepthStencilFormat;tab.depthTexture.type=T.UnsignedInt248Type;
 const mat=new T.ShaderMaterial({depthTest:false,depthWrite:false,
  uniforms:{rgb:{value:tab.texture},zmap:{value:tab.depthTexture},tex:{value:new T.Vector2()},s:{value:10},spread:{value:15}},
  vertexShader:'varying vec2 coord;void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`
  varying vec2 coord;
  uniform sampler2D rgb,zmap;
  uniform vec2 tex;
  uniform float s,spread;
  float shadow(float h,float kk){
    float d=h*s;
    return smoothstep(.1,kk+.1,d)*(1.-smoothstep(spread*1.6,spread*4.,d));
  }
  void main(){
   vec4 c=texture2D(rgb,coord);
   float z=texture2D(zmap,coord).r;
   if(z<.999 && c.a>.97){
    vec2 shift=vec2(1.,0.); float shade=0.;
    const mat2 turn=mat2(.362358,.932039,-.932039,.362358);
    for(int j=0;j<10;j++){
     float b=(float(j)+.8)*.10;
     float r=1.+spread*b*b;
     vec2 o=shift*tex*r;
     float a=texture2D(zmap,coord+o).r;
     float h=texture2D(zmap,coord-o).r;
     float v=.24+r*.345;
     float bias=max(0.,max(a-z,h-z));
     float w=shadow(z-a-1.03*bias,v)+shadow(z-h-1.03*bias,v);
     shade+=min(1.,w);
     shift=turn*shift;
    }
    c.rgb*=1.-min(.37,shade*.060);
   }
   gl_FragColor=c;
  }`
 });
 const sc=new T.Scene();sc.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));screenCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 fx=tab;postMat=mat;screenQ=sc
}
function draw(){
 if(!fx){renderer.render(scene,camera);return}
 let w=canvas.width,h=canvas.height;
 if(w*h>5000000){renderer.render(scene,camera);return}
 if(fx.width!==w||fx.height!==h)fx.setSize(w,h);
 const s=postMat.uniforms;s.tex.value.set(1/w,1/h);s.s.value=(camera.far-camera.near)*h*zoom/span;
 s.spread.value=clamp(.022*h,8,31);
 renderer.setRenderTarget(fx);renderer.clear();renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(screenQ,screenCam)
}


// Keep the moving parts and all controls available without GPU acceleration.
function cpuRenderer(){
 const fallback=window.createPartsCanvasRenderer(T);
 const cutPlane=new T.Plane(),blue=new T.Color('#28b6ec'),black=new T.Color(0);
 const projected={
  updateMatrixWorld(){scene.updateMatrixWorld(true)},
  traverseVisible(visit){
   cutPlane.normal.set(-secPlane.x,-secPlane.y,-secPlane.z);cutPlane.constant=secPlane.w;
   for(const p of P){
    const o=p.o;if(!o.visible)continue;
    const m=o.material;
    m.color=m.color||new T.Color();
    m.color.copy(p.un.color.value);
    if(p.un.selected.value)m.color.lerp(blue,.68);
    m.color.convertSRGBToLinear();m.emissive=black;m.opacity=p.opacity;
    m.clippingPlanes=p.iscut?[cutPlane]:[];
    visit(o);
   }
  }
 };
 return {domElement:fallback.domElement,setPixelRatio(){},setSize:fallback.setSize,
   render(_,cam){fallback.render(projected,cam)}};
}
function boot(){
 const probe=document.createElement('canvas');
 const options={alpha:true,antialias:true,stencil:true,preserveDrawingBuffer:true,powerPreference:'high-performance'};
 const context=probe.getContext('webgl2',options)||probe.getContext('webgl',options);
 if(context){
  renderer=new T.WebGLRenderer({...options,context,canvas:probe});
  renderer.setClearColor(0x000000,0);
 }else renderer=cpuRenderer();
 canvas=renderer.domElement;$('canvas').append(canvas);
 canvas.setAttribute('aria-label','3D-модель. '+D.name+' DN '+D.dn);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();note('Восстановление 3D…')});
 canvas.addEventListener('webglcontextrestored',()=>{needs=true});
 load();initFinish();buildTree();wires();panel(innerWidth>970);resize();reset();set('wait',false);requestAnimationFrame(frame);
 document.fonts.ready.then(()=>{if(auto)fit()})
}
boot();
}catch(error){
 console.error(error);
 el('loadingText').textContent='Не удалось загрузить модель.';
 el('progress').hidden=true;el('retry').hidden=false;
 el('retry').onclick=()=>location.reload();
}
})();
