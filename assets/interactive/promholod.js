'use strict';
const $=id=>document.getElementById(id),qa=(s,o=document)=>[...o.querySelectorAll(s)],on=(id,fn)=>$(id).onclick=fn,cls=(id,yes)=>$(id).classList.toggle('active',!!yes),show=(id,yes)=>$(id).hidden=!yes,txt=(id,str)=>$(id).textContent=str;
const paths={
grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 0 1 6 0c0 2-3 2-3 5 M12 17v.2',full:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5',tree:'M4 3h6v5H4z M14 10h7v4h-7z M14 18h7v4h-7z M7 8v12h7 M7 12h7',reset:'M4 4v6h6M4 10a8.6 8.6 0 1 1 1 7',
cube:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10',solo:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10',fit:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M8 8h8v8H8z',plus:'M4 12h16M12 4v16',minus:'M4 12h16',spin:'M16 7c4 1 6 3 6 5 0 3-4 5-10 5S2 15 2 12c0-2 2-4 7-5M6 4l4 3-4 4 M12 14v7',close:'M5 5l14 14M5 19L19 5',focus:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0 M15 15l6 6M7 10h6M10 7v6',
eye:'M2 12Q12 -3 22 12Q12 27 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',eyeoff:'M3 3l18 18 M10 5q6-1 12 7l-3 4 M15 18Q8 21 2 12l4-5 M10 10a3 3 0 0 0 4 4',ghost:'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20M12 2v20M9 4v16M6 6v12M3.3 8v8',move:'M2 12h20M12 2v20M5 9l-3 3 3 3m14-6 3 3-3 3M9 5l3-3 3 3M9 19l3 3 3-3',
swap:'M3 7h17l-4-4M21 17H4l4 4',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',inside:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M12 2v5l-4 2 M12 7l4 2 M17 10v5l-5 3-5-3v-5',cut:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5v10l9 5v-10z',search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0M16 16l5 5'};
function icon(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'}
qa('[data-i]').forEach(e=>{e.insertAdjacentHTML('afterbegin',icon(e.dataset.i));if(e.title)e.setAttribute('aria-label',e.title)});
const T=THREE,V=T.Vector3,v=a=>new V().fromArray(a),minmax=(x,a,b)=>Math.max(a,Math.min(x,b)),scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,100),ray=new T.Raycaster(),host=$('scene'),mobile=matchMedia('(max-width:940px)');
let R,model,nodes=[],groups=[],geos=[],materials={},S=1,w=0,h=0,zoom=1,span=1,theta=0,phi=0,cx=0,cy=0,expl=0,selected=null,isolated=null,inside=false,cut=false,cutaxis=1,sign=1,move=false,spin=false,autoFit=true,dirty=false,anim=null,last=0;
const center=new V(),camDir=new V(),east=new V(),north=new V(),plane=new T.Plane(),pointers=new Map(),res=new T.Vector2(),ao={depthMap:{value:null},resolution:{value:res},depthScale:{value:1},aoPower:{value:0}},fullBounds=new T.Box3();
let depthRT,depthMat;
function innerView(p){
 if(model.id===6&&p.gi===5)return [-1,0,0];
 if(model.id===7&&p.gi===4)return [0,1,0];
 if(model.id===9&&p.gi===8)return [0,1,0];
 if(model.id===10&&p.gi===5)return [0,1,0];
 return null
}
async function unpack(url){
 const response=await fetch(url);
 if(!response.ok)throw Error('HTTP '+response.status);
 const bytes=new Uint8Array(await response.arrayBuffer());
 return bytes[0]===31&&bytes[1]===139 ? fflate.gunzipSync(bytes) : bytes;
}

async function setup(){
 const canvas=document.createElement('canvas');
 const options={antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:false};
 let context;
 try{
  context=canvas.getContext('webgl2',options)||canvas.getContext('webgl',options);
  if(context)R=new T.WebGLRenderer({...options,canvas,context});
 }catch(e){console.warn(e)}
 camera.up.set(0,0,1);
 if(!R){
  await new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='promholod-canvas.js';
   script.onload=resolve;script.onerror=reject;document.head.append(script);
  });
  R=createPartsCanvasRenderer(T);
 }else{
  R.localClippingEnabled=true;R.setClearColor(0,0);
  R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.04;
  if(R.capabilities.isWebGL2&&R.extensions.has('EXT_color_buffer_float')){
   try{
    const a=await unpack('../models/promholod-light.bin'),b=new Uint16Array(a.length);
    for(let i=0;i<a.length;i+=4){let k=2**(a[i+3]-136);for(let j=0;j<3;j++)b[i+j]=T.DataUtils.toHalfFloat(a[i+j]*k);b[i+3]=15360}
    const env=new T.DataTexture(b,512,256,T.RGBAFormat,T.HalfFloatType);
    env.mapping=T.EquirectangularReflectionMapping;env.needsUpdate=true;
    const pm=new T.PMREMGenerator(R);scene.environment=pm.fromEquirectangular(env).texture;pm.dispose();env.dispose()
   }catch(e){console.warn(e)}
  }
  if(!scene.environment)scene.add(new T.AmbientLight(0xffffff,1.8));
  canvas.addEventListener('webglcontextrestored',()=>request());
 }
 host.appendChild(R.domElement);
 const hemi=new T.HemisphereLight(0xf1f7ff,0xd7e3ef,.6);hemi.position.set(0,0,1);scene.add(hemi);
 for(let [p,k] of [[[2,-4,5],.88],[[-4,1,4],.68],[[0,5,1],.54]]){let l=new T.DirectionalLight(0xfffcfa,k);l.position.fromArray(p);scene.add(l)}
 if(R.capabilities?.isWebGL2){
  depthRT=new T.WebGLRenderTarget(1,1,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});depthRT.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);ao.depthMap.value=depthRT.depthTexture;
  depthMat=new T.MeshDepthMaterial({side:T.DoubleSide});
 }
 new ResizeObserver(resize).observe(host);
}
const aoCode=`
uniform sampler2D depthMap;
uniform vec2 resolution;
uniform float depthScale;
uniform float aoPower;
float shadingAO(){
 vec2 uv=gl_FragCoord.xy/resolution;
 float z=gl_FragCoord.z;
 float scale=depthScale;
 float rad=clamp(min(resolution.x,resolution.y)*.019,7.,34.);
 float occ=0.;
 vec2 dir=vec2(0.,1.);
 mat2 r=mat2(-.73737,.67549,-.67549,-.73737);
 for(int i=0;i<10;i++){
  float t=(float(i)+1.)*.1;
  float px=max(1.3,rad*t*t);
  vec2 stepv=px*dir/resolution;
  float u=(z-texture2D(depthMap,uv+stepv).r)*scale;
  float v=(z-texture2D(depthMap,uv-stepv).r)*scale;
  float bias=.45+px*.065;
  float dist=rad*2.7;
  float a=clamp((u-bias)/px,0.,1.)*(1.-smoothstep(rad*.35,dist,abs(u)));
  float b=clamp((v-bias)/px,0.,1.)*(1.-smoothstep(rad*.35,dist,abs(v)));
  occ+=max(a,b)*smoothstep(.0,px*.80,max(u+v,0.))+.16*min(a,b);
  dir=r*dir;
 }
 return max(.43,1.-occ*.103);
}
`;
function getMat(p,hl){
 const local=inside&&!isolated&&p.root.cut;const k=p.m+(local?'slice'+p.gi:'')+(hl?'Sel':'')+(p.ghost?'G':'');
 if(materials[k])return materials[k];
 const [color,metal,rough,alpha=1]=model.mats[p.m];
 let opacity=p.ghost?.145:alpha;
 const mat=new T.MeshStandardMaterial({color:'#'+color,metalness:metal*.92,roughness:Math.max(.18,rough),envMapIntensity:1.04,side:T.DoubleSide,transparent:opacity<1,opacity,depthWrite:opacity===1});
 if(local)mat.clippingPlanes=[local];
 if(p.m==='led'){mat.emissive.set('#47f1fc');mat.emissiveIntensity=1.1}
 if(hl){mat.color.lerp(new T.Color('#24b9ff'),.53);mat.emissive.set('#087bc6');mat.emissiveIntensity=.47}
 if(!mat.transparent&&depthRT)mat.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,ao);sh.fragmentShader=aoCode+sh.fragmentShader.replace('#include <tonemapping_fragment>','if(aoPower>0.) gl_FragColor.rgb *= shadingAO();\n#include <tonemapping_fragment>')
 };
 return materials[k]=mat
}
function parse(a){
 const dv=new DataView(a.buffer,a.byteOffset,a.byteLength);let pos=0;
 function uint(){let n=dv.getUint32(pos,true);pos+=4;return n}
 function read(A,n){let start=pos;pos+=n*A.BYTES_PER_ELEMENT;return new A(a.slice(start,pos).buffer)}
 const len=uint();model=JSON.parse(new TextDecoder().decode(read(Uint8Array,len)));S=model.size;
 for(let j=0;j<model.geo;j++){
  const n=uint(),k=uint(),g=new T.BufferGeometry();
  if(model.packed===1){
   // Section-local coordinates and indices are delta coded, then stored in byte planes.
   const unit=dv.getFloat32(pos,true);pos+=4;
   const coords=new Float32Array(3*n),idx=n<65536?new Uint16Array(k):new Uint32Array(k);
   for(let axis=0;axis<3;axis++){
    let last=0;
    for(let i=0;i<n;i++){
     const off=pos+i+axis*n;
     last=(last+a[off]+(a[off+3*n]<<8))<<16>>16;
     coords[i*3+axis]=unit*last;
    }
   }
   pos+=6*n;
   const normals=new Int8Array(3*n);
   for(let i=0;i<n;i++)for(let axis=0;axis<3;axis++)normals[3*i+axis]=a[pos+i+n*axis];
   pos+=3*n;
   let last=0;
   for(let i=0;i<k;i++){
    const p=pos+i;
    let delta=a[p]+(a[p+k]<<8);
    if(idx.BYTES_PER_ELEMENT===4)delta+=a[p+2*k]*65536+a[p+3*k]*16777216;
    last=idx[i]=(idx.BYTES_PER_ELEMENT===2?(last+delta)&65535:(last+delta)>>>0);
    if(last>=n)throw Error('Некорректный индекс вершины');
   }
   pos+=idx.BYTES_PER_ELEMENT*k;
   g.setAttribute('position',new T.BufferAttribute(coords,3));
   g.setAttribute('normal',new T.BufferAttribute(normals,3,true));
   g.setIndex(new T.BufferAttribute(idx,1));
  }else{
   g.setAttribute('position',new T.BufferAttribute(read(Float32Array,3*n),3));
   g.setAttribute('normal',new T.BufferAttribute(read(Int16Array,3*n),3,true));g.setIndex(new T.BufferAttribute(read(n<65536?Uint16Array:Uint32Array,k),1));
  }
  g.computeBoundingBox();g.computeBoundingSphere();geos.push(g)
 }
 if(pos!==a.length)throw Error('Повреждены данные геометрии');
 if(model.variants&&new URLSearchParams(location.search).get('variant')!=='plus'){
  const included=model.variants.base,values=new Map(included.map((k,i)=>[k,i]));
  model.view=[.519,-.855,.324];model.groups=included.map(i=>model.groups[i]);
  model.parts=model.parts.filter(p=>values.has(p[1])).map(p=>{p[1]=values.get(p[1]);return p});
 }
 groups=model.groups.map((g,id)=>({n:g.n,id,items:[],e:v(g.e),open:false,isGroup:true}));
 nodes=model.parts.map(([n,gi,geom,m,origin,q,ex,sk],id)=>{
  let root=groups[gi],p={id,n,m,gi,root,pos:v(origin),ex:v(ex),skin:!!sk,delta:new V(),hidden:false,ghost:false};
  const local=innerView(p);if(local&&!root.cut){root.cut=new T.Plane(v(local),0);root.sectionDepth=new T.MeshDepthMaterial({side:T.DoubleSide,clippingPlanes:[root.cut]})}
  const ob=p.obj=new T.Mesh(geos[geom],getMat(p,false));ob.quaternion.fromArray(q);ob.position.copy(p.pos);ob.updateMatrix();ob.matrixAutoUpdate=false;ob.userData.part=id;scene.add(ob);root.items.push(p);
  const bounds=ob.geometry.boundingBox;p.corners=[];for(let j=0;j<8;j++)p.corners.push(new V(j&1?bounds.min.x:bounds.max.x,j&2?bounds.min.y:bounds.max.y,j&4?bounds.min.z:bounds.max.z).applyQuaternion(ob.quaternion));
  return p
 });
 fullBounds.makeEmpty();for(let n of nodes)for(let c of n.corners)fullBounds.expandByPoint(c.clone().add(n.pos))
}
function dirs(){
 camDir.set(Math.sin(theta)*Math.cos(phi),-Math.cos(theta)*Math.cos(phi),Math.sin(phi));east.set(Math.cos(theta),Math.sin(theta),0);north.crossVectors(camDir,east).normalize()
}
function orient(a){theta=Math.atan2(a[0],-a[1]);phi=Math.atan2(a[2],Math.hypot(a[0],a[1]));phi=minmax(phi,-1.57075,1.57075);dirs()}
function resize(){
 if(!R)return;w=host.clientWidth;h=host.clientHeight;if(!w||!h)return;
 R.setPixelRatio?.(Math.max(1,Math.min(devicePixelRatio<1.4?1.5:devicePixelRatio,2.4,Math.sqrt(4200000/w/h))));R.setSize(w,h,false);R.getDrawingBufferSize?.(res);
 if(depthRT)depthRT.setSize(res.x,res.y);
 if(model)fitAll();request()
}
function items(s){return !s?[]:s.isGroup?s.items:[s]}
function has(s,p){return s===p||s===p.root}
function frame(list,margin=1.085){
 dirs();let xmin=Infinity,ymin=Infinity,xmax=-Infinity,ymax=-Infinity,zmin=Infinity,zmax=-Infinity;
 for(let p of list){if(!p.obj.visible)continue;let o=p.obj.position,px=o.dot(east),py=o.dot(north),pz=o.dot(camDir);
  for(let c of p.corners){let x=c.dot(east)+px,y=c.dot(north)+py,z=c.dot(camDir)+pz;xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);zmin=Math.min(zmin,z);zmax=Math.max(zmax,z)}}
 if(!isFinite(xmin)||!w||!h)return;
 let top=$('titlebar').getBoundingClientRect().bottom-host.getBoundingClientRect().top+9,bot=($('tools').getBoundingClientRect().height||56)+36+(isolated?40:0)+(cut?51:0);
 if(list!==nodes&&selected)bot+=60;
 if(top+bot>h*.55){top=h*.22;bot=h*.28}
 let side=w<520?35:61;let available=Math.max(h*.4,h-top-bot);
 span=Math.max((xmax-xmin)/(w-side*1.65),(ymax-ymin)/available)*h*margin;
 span=Math.max(S*.002,span);zoom=1;
 center.copy(east).multiplyScalar((xmax+xmin)*.5+side*.22*span/h).addScaledVector(north,(ymax+ymin)*.5+(top-bot)*span/h*.5).addScaledVector(camDir,(zmax+zmin)*.5);
 const shadow=$('shade');shadow.style.left=(w/2-side*.22)+'px';shadow.style.width=(xmax-xmin)*h/span*1.14+'px';shadow.style.top=(h*.5+(top-bot)*.5+(ymax-ymin)*.507*h/span)+'px';shadow.style.height=(ymax-ymin)*.128*h/span+'px';
 request()
}
function fitAll(){autoFit=true;frame(nodes)}
function positionParts(){
 let a=Math.min(1,expl/80),b=Math.max(0,(expl-80)/40);
 for(let g of groups)if(g.cut)g.cut.constant=-a*g.cut.normal.dot(g.e)-g.cut.normal.dot(g.items[0].delta);
 for(let p of nodes){let o=p.obj;o.position.copy(p.pos).addScaledVector(p.root.e,a).addScaledVector(p.ex,b).add(p.delta);o.updateMatrix()}
 if(autoFit)frame(nodes);request()
}
function cameraSet(){
 dirs();const sy=span/zoom,sx=sy*w/h;
 camera.left=-sx*.5;camera.right=sx*.5;camera.top=sy*.5;camera.bottom=-sy*.5;
 camera.position.copy(center).addScaledVector(camDir,6*S);camera.near=.08*S;camera.far=12*S;camera.up.copy(north);camera.lookAt(center);camera.updateProjectionMatrix();camera.updateMatrixWorld();
 ao.depthScale.value=(camera.far-camera.near)*res.y/sy
}
function clipSet(){
 if(!cut){R.clippingPlanes=[];return}
 const a=cutaxis,cp=new T.Box3();let t=new V();
 for(let p of nodes)if(p.obj.visible)for(let c of p.corners)cp.expandByPoint(t.copy(c).add(p.obj.position));
 if(cp.isEmpty())return;
 const u=cp.min.getComponent(a),k=cp.max.getComponent(a),z=u+(k-u)*Number($('cutrange').value)*.01;
 plane.normal.set(0,0,0).setComponent(a,sign);plane.constant=-sign*z;R.clippingPlanes=[plane]
}
function draw(){
 if(!model||!w||!h)return;cameraSet();clipSet();
 show('shade',autoFit&&!isolated&&!cut&&!inside&&!selected&&!spin&&expl<6&&!nodes.some(p=>p.hidden||p.delta.lengthSq()>0));
 let useAO=depthRT&&(!anim&&!spin&&!pointers.size);
 ao.aoPower.value=useAO?1:0;
 if(useAO){
  const skip=nodes.filter(p=>p.obj.visible&&p.obj.material.transparent);for(let p of skip)p.obj.visible=false;
  for(let p of nodes)if(p.obj.visible){p.live=p.obj.material;p.obj.material=p.live.clippingPlanes?p.root.sectionDepth:depthMat}
  R.setRenderTarget(depthRT);R.render(scene,camera);R.setRenderTarget(null);
  for(let p of nodes)if(p.obj.visible)p.obj.material=p.live;
  for(let p of skip)p.obj.visible=true
 }
 R.render(scene,camera)
}
function request(){if(!dirty){dirty=true;requestAnimationFrame(step)}}
function step(t){
 if(spin&&last){theta+=Math.min(.045,(t-last)*.00033);autoFit=false}
 if(anim){let u=minmax((t-anim.start)/anim.duration,0,1);expl=anim.a+(anim.b-anim.a)*(.5-.5*Math.cos(u*Math.PI));if(u>=1)anim=null;syncExpl();positionParts()}
 last=t;draw();dirty=false;if(spin||anim)request()
}

function plural(n,a,b,c){return n+' '+(n%100>=11&&n%100<=14?c:n%10===1?a:n%10>=2&&n%10<=4?b:c)}
function btn(parent,name,label,fn,classes='ic'){
 let b=document.createElement('button');b.className=classes;if(name)b.innerHTML=icon(name);b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;parent.append(b);return b
}
function row(s){
 let el=document.createElement('div');s.el=el;el.className='item'+(s.isGroup?'':' part');
 if(s.isGroup)btn(el,s.open?'down':'right',s.open?'Свернуть узел':'Состав узла',()=>{s.open=!s.open;tree()},'ic exp');
 let name=btn(el,'',s.n,()=>{select(s===selected?null:s);if(mobile.matches)panel(false)},'name');
 if(!s.isGroup){let dot=document.createElement('i');dot.className='dot';dot.style.background='#'+model.mats[s.m][0];name.append(dot)}
 let label=document.createElement('span');label.textContent=s.n;name.append(label);
 if(s.isGroup){let k=document.createElement('small');k.textContent=s.items.length;name.append(k)}
 let b1=btn(el,'eye','Видимость',()=>toggleHide(s)),b2=btn(el,'ghost','Прозрачность',()=>toggleGhost(s)),b3=btn(el,'solo','Показать отдельно',()=>{isolate(s);if(mobile.matches)panel(false)});
 s.ui=()=>{let ps=items(s),off=ps.every(p=>!p.obj.visible);
 el.classList.toggle('pick',s===selected);el.classList.toggle('off',off);
 let g=ps.every(p=>p.ghost);b2.classList.toggle('active',g);b3.classList.toggle('active',isolated===s);
 b1.innerHTML=icon(off?'eyeoff':'eye');b1.title=off?'Показать':'Скрыть';b2.title=g?'Сделать непрозрачным':'Сделать прозрачным';b3.title=isolated===s?'Отменить изоляцию':'Показать отдельно';
 };s.ui();return el
}
const normalize=s=>s.toLowerCase().replaceAll('ё','е');
function tree(){
 let q=normalize($('query').value.trim()),a=$('tree'),y=a.scrollTop;a.replaceChildren();
 for(let p of nodes)p.ui=null;
 for(let g of groups){
  g.ui=null;let own=normalize(g.n).includes(q);let set=own?g.items:g.items.filter(p=>normalize(p.n).includes(q));
  if(!set.length)continue;
  const e=document.createElement('section');e.append(row(g));if(g.open||q)for(let s of set)e.append(row(s));a.append(e)
 }
 if(!a.childElementCount)a.innerHTML='<p style="padding:14px;color:#627891">Совпадений нет</p>';
 a.scrollTop=y
}
function update(){
 for(let p of nodes){
  let active=has(selected,p);p.obj.visible=!p.hidden&&(!p.skin||!inside)&&(!isolated||has(isolated,p));
  p.obj.material=getMat(p,active);p.ui?.()
 }
 for(let g of groups)g.ui?.();
 show('selectbar',!!selected);show('isobar',!!isolated);
 cls('inside',inside);cls('section',cut);show('cuts',cut);
 if(selected){
  $('seltext').firstElementChild.textContent=move?'Перетащите в окне модели':selected.isGroup?'Узел · '+plural(selected.items.length,'деталь','детали','деталей'):selected.root.n;
  $('seltext').lastElementChild.textContent=selected.n;
  let hidden=items(selected).every(p=>!p.obj.visible);
  $('up').disabled=!!selected.isGroup;cls('only',isolated===selected);cls('ghost',items(selected).every(p=>p.ghost));cls('move',move);$('hide').innerHTML=icon(hidden?'eye':'eyeoff');$('hide').title=hidden?'Показать':'Скрыть';
  $('homepart').disabled=items(selected).every(p=>!p.delta.lengthSq())
 }
 host.classList.toggle('moving',move);request()
}
function panel(yes){
 show('side',yes);cls('toggle',yes);document.body.classList.toggle('panel',yes);document.body.classList.toggle('drawer-open',yes&&mobile.matches);$('toggle').setAttribute('aria-expanded',String(yes))
}
function select(s,follow=false){
 selected=s;move=false;
 if(s&&follow&&!$('side').hidden){
  $('query').value='';if(!s.isGroup)s.root.open=true;tree();
  s.el?.scrollIntoView({block:'nearest'})
 }
 update()
}
function vis(s){
 if(isolated&&!items(s).every(p=>has(isolated,p)))isolated=null;
 if(items(s).some(p=>p.skin))inside=false;
 for(let p of items(s))p.hidden=false
}
function toggleHide(s){
 if(!s)return;
 if(items(s).every(p=>!p.obj.visible)){vis(s);update();if(autoFit)fitAll()}
 else{for(let p of items(s))p.hidden=true;
 if(isolated&&!nodes.some(p=>has(isolated,p)&&!p.hidden))isolated=null;
 if(selected&&items(selected).every(p=>p.hidden))select(null);update()}
}
function toggleGhost(s){
 if(!s)return;let a=items(s);let to=!a.every(p=>p.ghost);for(let p of a)p.ghost=to;update()
}
function isolate(s){
 if(isolated===s){isolated=null;select(null)}
 else{vis(s);isolated=s;select(null)}
 update();fitAll()
}
function restore(){
 isolated=null;inside=false;for(let p of nodes){p.hidden=false;p.ghost=false}
 select(null);cut=false;update();fitAll()
}
function focus(s){if(!s)return;vis(s);update();autoFit=false;frame(items(s),1.21)}
function setSlider(id){$(id).style.setProperty('--f',+$(id).value / +$(id).max*100+'%')}
function nextExpl(){const e=anim?anim.b:expl;return e<79.5?80:e<119.5?120:0}
function syncExpl(){
 $('slider').value=Math.round(expl);setSlider('slider');txt('percent',Math.round(expl*100/120)+'%');
 $('explode').lastElementChild.textContent=nextExpl()===80?'Разобрать':nextExpl()===120?'Детали':'Собрать'
}
function stopSpin(){spin=false;cls('spin',false)}
function reset(){
 pointers.clear();
 stopSpin();anim=null;expl=0;selected=null;inside=false;move=false;cut=false;isolated=null;autoFit=true;cutaxis=1;sign=1;$('cutrange').value=50;setSlider('cutrange');$('query').value='';
 for(let g of groups)g.open=false;for(let p of nodes){p.hidden=false;p.ghost=false;p.delta.set(0,0,0)}
 orient(model.view);show('views',false);syncExpl();update();positionParts();tree();$('tree').scrollTop=0;fitAll()
}
function axisChoose(a){
 cutaxis=a;sign=camDir.getComponent(a)>0?-1:1;
 qa('[data-a]').forEach((b,j)=>b.classList.toggle('active',j===a));request()
}
function wires(){
 on('toggle',()=>panel($('side').hidden));on('mask',()=>panel(false));on('closepanel',()=>panel(false));
 on('help',()=>$('helpbox').showModal());qa('dialog').forEach(d=>{d.querySelector('.x').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d&&!(e.clientX>d.getBoundingClientRect().left&&e.clientX<d.getBoundingClientRect().right&&e.clientY>d.getBoundingClientRect().top&&e.clientY<d.getBoundingClientRect().bottom))d.close()})});
 on('fullscreen',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.());show('fullscreen',document.fullscreenEnabled&&window.self===window.top);
 document.onfullscreenchange=()=>{$('fullscreen').lastElementChild.textContent=document.fullscreenElement?'Свернуть':'На весь экран'};
 on('reset',reset);on('restore',restore);on('uniso',restore);
 on('explode',()=>{stopSpin();autoFit=true;anim={a:expl,b:nextExpl(),start:performance.now(),duration:matchMedia('(prefers-reduced-motion: reduce)').matches?1:820};syncExpl();request()});
 $('slider').oninput=e=>{anim=null;autoFit=true;expl=+e.target.value;syncExpl();positionParts()};
 $('query').oninput=()=>{tree();$('tree').scrollTop=0};
 on('inside',()=>{isolated=null;inside=!inside;select(null);fitAll()});
 on('section',()=>{cut=!cut;axisChoose(cutaxis);update();if(autoFit)fitAll()});on('cutclose',$('section').onclick);
 qa('[data-a]').forEach(b=>b.onclick=()=>axisChoose(+b.dataset.a));on('flip',()=>{sign*=-1;request()});
 $('cutrange').oninput=()=>{setSlider('cutrange');request()};
 on('up',()=>select(selected?.root,true));on('clear',()=>select(null));
 on('zoom',()=>focus(selected));on('only',()=>isolate(selected));on('hide',()=>toggleHide(selected));on('ghost',()=>toggleGhost(selected));
 on('move',()=>{move=!move;if(move){vis(selected);stopSpin()}update()});
 on('homepart',()=>{for(let p of items(selected))p.delta.set(0,0,0);positionParts();update()});
 on('plus',()=>zoomBy(1.23));on('minus',()=>zoomBy(1/1.23));on('fit',fitAll);on('spin',()=>{spin=!spin;last=0;cls('spin',spin);request()});
 on('viewsBtn',()=>show('views',$('views').hidden));
 for(let [name,a] of [['Исходный вид',null],['Спереди',[0,-1,0]],['Сзади',[0,1,0]],['Слева',[-1,0,0]],['Справа',[1,0,0]],['Сверху',[0,-.00001,1]],['Снизу',[0,-.00001,-1]]]){
  let e=btn($('views'),'',name,()=>{stopSpin();orient(a||model.view);show('views',false);fitAll()},'');e.textContent=name
 }
 document.addEventListener('keydown',e=>{
  if((e.target.tagName==='INPUT'&&e.code!=='Escape')||e.ctrlKey||e.altKey||e.metaKey||document.querySelector('dialog[open]'))return;
  switch(e.code){case'Escape':if(!$('views').hidden)show('views',false);else if(mobile.matches&&!$('side').hidden)panel(false);else if(selected)select(null);else if(isolated)restore();else if(cut)$('section').click();break;case'KeyR':reset();break;case'KeyF':selected?focus(selected):fitAll();break;case'KeyH':toggleHide(selected);break;case'KeyT':toggleGhost(selected);break;case'KeyI':if(selected)isolate(selected);else if(isolated)restore();break}
 });
 mobile.onchange=()=>panel(!mobile.matches);panel(!mobile.matches);
}
function zoomBy(mult,x=0,y=0){
 autoFit=false;let z=zoom;zoom=minmax(z*mult,.1,95);
 let k=(1/z-1/zoom)*span/h;center.addScaledVector(east,x*k).addScaledVector(north,-y*k);request()
}
function pick(e){
 let r=host.getBoundingClientRect(),nd=new T.Vector2((e.clientX-r.left)*2/w-1,1-(e.clientY-r.top)*2/h);cameraSet();scene.updateMatrixWorld(true);
 ray.setFromCamera(nd,camera);
 let a=ray.intersectObjects(nodes.filter(p=>p.obj.visible).map(p=>p.obj),false).filter(v=>(!cut||plane.distanceToPoint(v.point)>=0)&&(!v.object.material.clippingPlanes||v.object.material.clippingPlanes[0].distanceToPoint(v.point)>=0));
 let hit=a.find(h=>!h.object.material.transparent)||a[0];return hit?nodes[hit.object.userData.part]:null
}
function touches(){
 let dragging=false,pan=false;function info(){
  let [a,b]=pointers.values();return b?[(a.x+b.x)*.5,(a.y+b.y)*.5,Math.hypot(a.x-b.x,a.y-b.y)]:[a.x,a.y,0]
 }
 host.oncontextmenu=e=>e.preventDefault();
 host.onwheel=e=>{e.preventDefault();let r=host.getBoundingClientRect();zoomBy(Math.exp(-minmax(e.deltaY*(e.deltaMode?12:1),-260,260)*.00125),e.clientX-r.left-w*.5,e.clientY-r.top-h*.5)};
 host.onpointerdown=e=>{
  show('views',false);host.setPointerCapture(e.pointerId);stopSpin();pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,a:e.clientX,b:e.clientY});pan=e.button>0||e.shiftKey;dragging=pointers.size>1||pan
 };
 host.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return;let p=pointers.get(e.pointerId);
  if(!dragging&&Math.hypot(p.a-e.clientX,p.b-e.clientY)<4)return;
  dragging=true;autoFit=false;
  let [x,y,d]=info();p.x=e.clientX;p.y=e.clientY;let [xx,yy,dd]=info();
  let dx=xx-x,dy=yy-y;let dv=east.clone().multiplyScalar(dx*span/(h*zoom)).addScaledVector(north,-dy*span/(h*zoom));
  if(pointers.size>1||pan){center.sub(dv);if(d>4&&dd>4)zoomBy(dd/d)}
  else if(move&&selected){for(let p of items(selected))p.delta.add(dv);$('homepart').disabled=false;positionParts()}
  else{theta-=dx*.008;phi=minmax(phi+dy*.008,-1.5706,1.5706);dirs()}request()
 };
 host.onpointerup=e=>{
  if(!pointers.has(e.pointerId))return;pointers.delete(e.pointerId);
  if(!dragging&&!move){let p=pick(e);select(p,true)}request()
 };
 host.onpointercancel=host.onlostpointercapture=e=>{pointers.delete(e.pointerId);request()};
 host.ondblclick=e=>{let p=pick(e);if(p){select(p,true);focus(p)}else fitAll()}
}

// Only the selected assembly is requested. The site owns catalogue navigation.
async function start(){
 const slug=new URLSearchParams(location.search).get('model');
 if(!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))throw Error('Не указана модель');
 document.body.classList.toggle('embedded',window.self!==window.top);
 const [bytes]=await Promise.all([unpack('../models/'+slug+'.bin'),setup()]);
 parse(bytes);
 txt('title',model.title);txt('sub',model.sub);
 const info=plural(groups.length,'узел','узла','узлов')+'  ·  '+(model.packed?plural(nodes.length,'элемент','элемента','элементов'):plural(nodes.length,'деталь','детали','деталей'));
 txt('stats',info);txt('summary',info);
 document.title=model.title+' · ПРОМХОЛОД';
 host.setAttribute('aria-label',model.title);
 wires();touches();resize();reset();draw();
 show('pending',false);
 document.fonts.ready.then(fitAll);
}
start().catch(e=>{
 console.error(e);
 const box=$('pending');
 box.classList.add('error');
 box.textContent='Не удалось открыть модель.';
 const retry=document.createElement('button');
 retry.className='btn';retry.textContent='Загрузить ещё раз';retry.onclick=()=>location.reload();
 box.append(retry);
});
