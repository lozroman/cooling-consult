/* Canvas 2D fallback. It uses the same scene graph, camera and meshes as the WebGL renderer. */
class SoftwareRenderer{
 constructor(canvas){
  this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:true});if(!this.ctx)throw Error('Canvas 2D unavailable');
  this.shadowMap={enabled:false};this.capabilities={getMaxAnisotropy:()=>1};this.clippingPlanes=[];this.textures=new WeakMap();this.software=true;this.zoomRatio=1;
  this.projection=new THREE.Matrix4();this.viewProjection=new THREE.Matrix4();this.nm=new THREE.Matrix3();this.colors=new WeakMap();this.workSize=0
 }
 setPixelRatio(r){this.zoomRatio=r}
 setClearColor(){}
 setSize(w,h){this.width=w;this.height=h}
 getTexture(im){
  if(this.textures.has(im))return this.textures.get(im);
  const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);
  const result={w:c.width,h:c.height,data:ctx.getImageData(0,0,c.width,c.height).data};this.textures.set(im,result);return result
 }
 parts(w,h){
  if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;this.img=this.ctx.createImageData(w,h);this.depth=new Float32Array(w*h)}
  if(!this.img){this.img=this.ctx.createImageData(w,h);this.depth=new Float32Array(w*h)}
  this.img.data.fill(0);this.depth.fill(Infinity)
 }
 basicColor(m){
  if(!this.colors.has(m)){const c=m.color.clone().convertLinearToSRGB();this.colors.set(m,[c.r*255,c.g*255,c.b*255])}return this.colors.get(m)
 }
 render(scene,camera){
  const scale=Math.min(1.2,this.zoomRatio,1140/this.width,960/this.height);const w=Math.max(2,Math.round(this.width*scale)),h=Math.max(2,Math.round(this.height*scale));this.parts(w,h);
  this.viewProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  const dir=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,2).normalize(),key=new THREE.Vector3(-.44,-.64,.72).normalize(),half=dir.clone().add(key).normalize();
  const meshes=allMeshes.filter(m=>m.visible);const opaque=meshes.filter(m=>!m.material.transparent),trans=meshes.filter(m=>m.material.transparent);
  const depth=m=>m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld).dot(dir);
  const zorder=new Map(trans.map(m=>[m,depth(m)]));trans.sort((a,b)=>zorder.get(a)-zorder.get(b));
  for(const m of opaque.concat(trans))this.renderMesh(m,w,h,dir,key,half);
  this.ctx.putImageData(this.img,0,0);
  if(!iso){this.ctx.save();this.ctx.globalCompositeOperation='destination-over';
   const xy=(x,y)=>{const a=new THREE.Vector3(x,y,.012).applyMatrix4(this.viewProjection);return [(a.x+1)*w*.5,(1-a.y)*h*.5]};
   const center=xy(0,0),x=xy(3.2,0),y=xy(0,1.48);this.ctx.save();this.ctx.transform(x[0]-center[0],x[1]-center[1],y[0]-center[0],y[1]-center[1],center[0],center[1]);
   const grad=this.ctx.createRadialGradient(0,0,.2,0,0,1);grad.addColorStop(0,'rgba(40,60,55,.24)');grad.addColorStop(.64,'rgba(55,74,63,.12)');grad.addColorStop(1,'rgba(60,77,64,0)');
   this.ctx.fillStyle=grad;this.ctx.fillRect(-1,-1,2,2);this.ctx.restore();
   this.ctx.strokeStyle='rgba(115,142,128,.15)';this.ctx.lineWidth=.65;this.ctx.beginPath();
   for(let i=-16;i<=16;i+=.5){let a=xy(i,-16),b=xy(i,16);this.ctx.moveTo(...a);this.ctx.lineTo(...b);a=xy(-16,i);b=xy(16,i);this.ctx.moveTo(...a);this.ctx.lineTo(...b)}this.ctx.stroke();this.ctx.restore()
  }
 }
 renderMesh(m,w,h,dir,key,half){
  const G=m.geometry,M=m.material,pos=G.attributes.position.array,norm=G.attributes.normal.array,uv=G.attributes.uv.array,ix=G.index.array,nv=pos.length/3,buffer=this.img.data,D=this.depth;
  const E=this.projection.multiplyMatrices(this.viewProjection,m.matrixWorld).elements,N=this.nm.getNormalMatrix(m.matrixWorld).elements,WM=m.matrixWorld.elements;
  if(nv>this.workSize){this.workSize=nv;this.work=new Float32Array(nv*5)}
  const a=this.work,plane=this.clippingPlanes[0],col=this.basicColor(M),texture=M.map&&M.map.image?this.getTexture(M.map.image):null;
  const transparent=M.transparent,opacity=M.opacity,metal=M.metalness||0;let allCut=!!plane;
  for(let i=0,j=0;i<pos.length;i+=3,j+=5){const x=pos[i],y=pos[i+1],z=pos[i+2];
   a[j]=(E[0]*x+E[4]*y+E[8]*z+E[12]+1)*w*.5;a[j+1]=(1-E[1]*x-E[5]*y-E[9]*z-E[13])*h*.5;a[j+2]=E[2]*x+E[6]*y+E[10]*z+E[14];
   const vx=norm[i]/127,vy=norm[i+1]/127,vz=norm[i+2]/127;let nx=N[0]*vx+N[3]*vy+N[6]*vz,ny=N[1]*vx+N[4]*vy+N[7]*vz,nz=N[2]*vx+N[5]*vy+N[8]*vz;
   if(nx*dir.x+ny*dir.y+nz*dir.z<0){nx=-nx;ny=-ny;nz=-nz}
   const lam=Math.max(0,nx*key.x+ny*key.y+nz*key.z),sp=Math.max(0,nx*half.x+ny*half.y+nz*half.z);
   a[j+3]=.61+.38*lam+.11*Math.max(0,.68*nx+.32*ny+.55*nz)+(.07+.18*metal)*Math.pow(sp,18);
   if(plane){const pn=plane.normal;a[j+4]=(WM[0]*x+WM[4]*y+WM[8]*z+WM[12])*pn.x+(WM[1]*x+WM[5]*y+WM[9]*z+WM[13])*pn.y+(WM[2]*x+WM[6]*y+WM[10]*z+WM[14])*pn.z+plane.constant;if(a[j+4]>=0)allCut=false}
  }
  if(allCut)return;
  for(let f=0;f<ix.length;f+=3){
   const ia=ix[f],ib=ix[f+1],ic=ix[f+2],aa=ia*5,bb=ib*5,cc=ic*5,x0=a[aa],y0=a[aa+1],x1=a[bb],y1=a[bb+1],x2=a[cc],y2=a[cc+1];
   const dx1=x1-x0,dy1=y1-y0,dx2=x2-x0,dy2=y2-y0,det=dx1*dy2-dx2*dy1;if(Math.abs(det)<.045)continue;
   const xmin=Math.max(0,Math.ceil(Math.min(x0,x1,x2)-.5)),xmax=Math.min(w-1,Math.floor(Math.max(x0,x1,x2)-.5)),ymin=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),ymax=Math.min(h-1,Math.floor(Math.max(y0,y1,y2)-.5));if(xmin>xmax||ymin>ymax)continue;
   const uz=(a[bb+2]-a[aa+2]),vz=a[cc+2]-a[aa+2],ul=a[bb+3]-a[aa+3],vl=a[cc+3]-a[aa+3];const z0=a[aa+2],l0=a[aa+3];
   const c0=a[aa+4],c1=a[bb+4],c2=a[cc+4];if(plane&&c0<0&&c1<0&&c2<0)continue;const clip=plane&&(c0<0||c1<0||c2<0);
   const ud=dy2/det,vd=-dy1/det,ue=-dx2/det,ve=dx1/det;const U0=(xmin+.5-x0)*ud+(ymin+.5-y0)*ue,V0=(xmin+.5-x0)*vd+(ymin+.5-y0)*ve;
   for(let y=ymin,uu=U0,vv=V0;y<=ymax;y++,uu+=ue,vv+=ve){
    for(let x=xmin,u=uu,v=vv;x<=xmax;x++,u+=ud,v+=vd){if(u<-.00001||v<-.00001||u+v>1.00001)continue;let pi=y*w+x;const z=z0+u*uz+v*vz;if(z>=D[pi])continue;if(clip&&c0+u*(c1-c0)+v*(c2-c0)<0)continue;
     const l=l0+u*ul+v*vl;let rr=col[0],gg=col[1],bb0=col[2];
     if(texture){const tx=(uv[ia*2]+u*(uv[ib*2]-uv[ia*2])+v*(uv[ic*2]-uv[ia*2]))/65535,ty=(uv[ia*2+1]+u*(uv[ib*2+1]-uv[ia*2+1])+v*(uv[ic*2+1]-uv[ia*2+1]))/65535;
      const ti=(Math.min(texture.h-1,Math.max(0,Math.floor((1-ty)*texture.h)))*texture.w+Math.min(texture.w-1,Math.max(0,Math.floor(tx*texture.w))))*4;rr*=texture.data[ti]/255;gg*=texture.data[ti+1]/255;bb0*=texture.data[ti+2]/255}
     const b=pi*4;if(!transparent){D[pi]=z;buffer[b]=rr*l;buffer[b+1]=gg*l;buffer[b+2]=bb0*l;buffer[b+3]=255}
     else{const dstA=buffer[b+3]/255,newA=opacity+dstA*(1-opacity),mix=dstA*(1-opacity)/newA;buffer[b]=rr*l*(1-mix)+buffer[b]*mix;buffer[b+1]=gg*l*(1-mix)+buffer[b+1]*mix;buffer[b+2]=bb0*l*(1-mix)+buffer[b+2]*mix;buffer[b+3]=newA*255}
    }
   }
  }
 }
}

'use strict';
const $=id=>document.getElementById(id);
const icons={
 cube:'<path d="m3 7 9-5 9 5v10l-9 5-9-5z"/><path d="m3 7 9 5 9-5m-9 5v10"/>',
 layers:'<path d="m2 8 10-5 10 5-10 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 focus:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/><circle cx="12" cy="12" r="3"/>',
 tag:'<path d="M3 4h8l10 10-7 7L3 10z"/><circle cx="7.5" cy="8" r="1"/>',
 cut:'<path d="M3 16 15 3l6 5L9 21zM2 12l3 2m4-8 3 2m4 8 3 2"/><path stroke-dasharray="2 3" d="M5 22 22 3"/>',
 full:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.8 9.5a2.5 2.5 0 1 1 4.1 2c-1.6 1-1.9 1.4-1.9 2.5m0 2.8v.1"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>', che:'<path d="m9 5 7 7-7 7"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
 isolate:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/><path d="m7.5 10 4.5-2.5 4.5 2.5v5l-4.5 2.5-4.5-2.5z"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="2.7"/>',
 eyeoff:'<path d="M3 3l18 18M10 5.3c5.1-1.2 9.2 3 12 6.7a21 21 0 0 1-3.4 3.8M6.1 6.8A21 21 0 0 0 2 12s4 7 10 7a10 10 0 0 0 4.7-1.2"/>',
 reset:'<path d="M3 6v5h5"/><path d="M3.3 10a8.6 8.6 0 1 1 .8 7"/>',
 pointer:'<path d="m5 3 4 17 3.6-6.3L19 11z"/>',
 fan:'<circle cx="12" cy="12" r="2"/><path d="M12 9c-1-6 2-8 5-6 2 2 0 4-2 7m0 2c6-1 8 2 6 5-2 2-4 0-7-2m-2 0c1 6-2 8-5 6-2-2 0-4 2-7m0-2c-6 1-8-2-6-5 2-2 4 0 7 2"/>',
 coil:'<path d="M3 5h18v14H3zM6 7v10m3-10v10m3-10v10m3-10v10m3-10v10"/>',
 circuit:'<path d="M4 5h10v5h6v9H9v-5H4z"/><circle cx="4" cy="5" r="2" fill="currentColor"/><circle cx="20" cy="19" r="2" fill="currentColor"/>',
 water:'<path d="M12 2s-6.5 7.1-6.5 12a6.5 6.5 0 1 0 13 0C18.5 9.2 12 2 12 2zM9 14.5c0 1.5 1 3 2.7 3.4"/>',
 panel:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M7.5 6h9v4h-9zM8 14h1m3 0h1m3 0h1"/>',
 frame:'<path d="m3 7 9-4 9 4m-18 0v11l9 3 9-3V7M3 7l9 4 9-4m-9 4v10"/>',
 tank:'<path d="M5 8h14c4 0 4 8 0 8H5C1 16 1 8 5 8zm2 0v8m10-8v8M6 16v3m12-3v3"/>'
};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24">'+(icons[k]||icons.cube)+'</svg>'}
document.querySelectorAll('[data-i]').forEach(x=>x.outerHTML=icon(x.dataset.i));
const dom={scene:$('scene'),canvas:$('canvas'),tree:$('tree')};
const systemIcons={frame:'frame',air:'fan',coils:'coil',A:'circuit',B:'circuit',evap:'tank',water:'water',control:'panel'};
const pack=JSON.parse($('data').textContent);const source=pack.meta;
const list=source.nodes,by=new Map(list.map(n=>[n.id,n]));const root=list[0];
for(const n of list){n.kids=[];n.childMeshes=[];n.parent=by.get(n.p);if(n.parent)n.parent.kids.push(n)}
const openNodes=new Set(),hidden=new Set(),alphas=new Map();let selected=root.id,iso=null,expl=0,labelsOn=true,section=false,cutAxis='y',cutPercent=50,ready3D=false,camName='Аксонометрия';
const demos={fan:'unit.air.row1.f2',comp:'unit.A.comp.c1',valve:'unit.A.valves.eev',gauge:'unit.A.inst.hp',evap:'unit.evap'};
const initialAz=Math.atan2(-9.8,-5.7),initialEl=.485;
let W=1,H=1,az=initialAz,el=initialEl,span=7,target,renderer,scene,cam,model,matCache,allMeshes=[],sectionPlane,floor,grid,shadowBlob,groundShadow,envTarget;
let raf=0,tween=null,customView=false,planeBox=null,shadowNeeds=true;
const normalize=s=>s.toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[–—−]/g,'-').replace(/(^|[-\s])а(?=$|[-\s0-9])/g,'$1a').replace(/(^|[-\s])в(?=$|[-\s0-9])/g,'$1b');
function within(id,ancestor){return id===ancestor||id.startsWith(ancestor+'.')}
function ancestors(n){const a=[];while(n){a.unshift(n);n=n.parent}return a}
function actuallyHidden(n){for(let t=n;t;t=t.parent)if(hidden.has(t.id))return true;return false}
function drawer(on){document.body.classList.toggle('drawer',on);$('catalogBtn').setAttribute('aria-expanded',String(on))}
$('catalogBtn').onclick=()=>drawer(!document.body.classList.contains('drawer'));$('closecat').onclick=$('dismiss').onclick=()=>drawer(false);
$('help').onclick=()=>$('guide').showModal();$('closeGuide').onclick=()=>$('guide').close();
$('guide').onclick=e=>{if(e.target===$('guide')){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close()}};
function pct(id,x,max=100){$(id).value=x;$(id).style.setProperty('--pct',(100*x/max)+'%')}
function msg(s){const t=$('toast');t.textContent=s;t.hidden=false;clearTimeout(msg.timer);msg.timer=setTimeout(()=>{t.hidden=true},1650)}
function treeRow(n,depth,search){
 const e=document.createElement('div');e.className='trow'+(depth===0?' top':'')+(n.id===selected?' sel':'')+(actuallyHidden(n)?' off':'')+(iso&&!within(n.id,iso)&&!within(iso,n.id)?' out':'');
 e.setAttribute('role','treeitem');e.setAttribute('aria-level',String(depth+1));e.setAttribute('aria-selected',String(n.id===selected));e.dataset.id=n.id;e.style.setProperty('--depth',depth);
 if(n.kids.length&&!search){
  const decl=document.createElement('button');const expanded=openNodes.has(n.id);decl.className='decl'+(expanded?' open':'');decl.setAttribute('aria-label',(expanded?'Свернуть ':'Раскрыть ')+n.t);decl.innerHTML=icon('che');e.setAttribute('aria-expanded',String(expanded));
  decl.onclick=()=>{if(expanded)openNodes.delete(n.id);else openNodes.add(n.id);renderTree()};e.append(decl)
 }else{const q=document.createElement('span');q.className='pinleaf';q.textContent=search?'':'·';e.append(q)}
 const name=document.createElement('button');name.className='rname';
 if(n.parent===root)name.innerHTML=icon(systemIcons[n.id.split('.')[1]]);
 const label=document.createElement('span');label.textContent=n.t;
 if(search){const path=document.createElement('small');path.className='searchPath';path.textContent=ancestors(n).slice(1,-1).map(z=>z.c||z.t).slice(-3).join(' › ')+(n.c?'  ·  '+n.c:'');label.append(path)}
 name.append(label);name.title=n.c?n.t+' · '+n.c:n.t;
 name.onclick=()=>{
  if(ready3D&&treeRow.last===n.id&&performance.now()-treeRow.when<330){treeRow.last=null;isolate(n.id);return}
  treeRow.last=n.id;treeRow.when=performance.now();if(n.kids.length&&!search)openNodes.add(n.id);sel(n.id,false)
 };e.append(name);
 const eye=document.createElement('button');eye.className='treevis';eye.setAttribute('aria-label',(actuallyHidden(n)?'Показать ':'Скрыть ')+n.t);eye.title=eye.getAttribute('aria-label');eye.innerHTML=icon(actuallyHidden(n)?'eyeoff':'eye');eye.onclick=()=>toggleHide(n.id);e.append(eye);return e
}
function renderTree(scroll=false){
 const q=normalize($('search').value.trim());$('clrSearch').hidden=!q;
 const top=dom.tree.scrollTop,f=document.createDocumentFragment();let count=0;
 function add(n,d){f.append(treeRow(n,d,false));count++;if(openNodes.has(n.id))for(const k of n.kids)add(k,d+1)}
 if(q){const terms=q.split(/\s+/);for(const n of list.slice(1)){const nm=normalize(n.t+' '+n.c+' '+n.id);if(terms.every(t=>nm.includes(t))){f.append(treeRow(n,0,true));count++}}}
 else root.kids.forEach(n=>add(n,0));
 if(!count){const d=document.createElement('div');d.className='noresults';d.textContent='Детали с таким названием не найдены.';f.append(d)}
 dom.tree.replaceChildren(f);dom.tree.scrollTop=top;
 if(scroll){const el=dom.tree.querySelector('.sel');if(el){const b=el.getBoundingClientRect(),a=dom.tree.getBoundingClientRect();if(b.bottom>a.bottom)dom.tree.scrollTop+=b.bottom-a.bottom+3;else if(b.top<a.top)dom.tree.scrollTop-=a.top-b.top+3}}
}
$('search').oninput=()=>renderTree();$('clrSearch').onclick=()=>{$('search').value='';renderTree();$('search').focus()};
function inspector(){
 const n=by.get(selected),isRoot=n===root,crumb=$('crumb');crumb.replaceChildren();
 const parents=ancestors(n).slice(0,-1).slice(-2);
 if(parents.length){parents.forEach((v,i)=>{if(i){let sep=document.createElement('span');sep.textContent='›';crumb.append(sep)}const b=document.createElement('button');b.textContent=v===root?'Вся модель':v.t;b.onclick=()=>sel(v.id,true);crumb.append(b)})}
 else{const x=document.createElement('span');x.textContent='Обзор сборки';crumb.append(x)}
 $('parttitle').textContent=isRoot?'Чиллер в сборе':n.t;$('partcode').textContent=n.c;$('partcode').hidden=!n.c;
 const desc=n.d||(n.kids.length?'Входит позиций: '+n.kids.length+'.':'');$('idesc').textContent=desc;$('idesc').hidden=!desc;
 $('rootInfo').hidden=!isRoot;$('actions').hidden=isRoot;
 $('isolate').querySelector('span').textContent=iso===n.id?'Вся модель':'Изолировать';const hide=actuallyHidden(n);$('hide').innerHTML=icon(hide?'eye':'eyeoff')+'<span>'+(hide?'Показать':'Скрыть')+'</span>';
 let al=alphas.get(n.id)||0;pct('alpha',al,95);$('av').textContent=al+'%';
 document.querySelectorAll('[data-demo]').forEach(b=>b.classList.toggle('active',iso===demos[b.dataset.demo]));
 $('viewstamp').textContent=iso?'Отдельно · '+by.get(iso).t:(expl?'Разборка · '+expl+'%':(section?'Разрез модели':(camName==='Аксонометрия'?'Общий вид':camName)));
}
function sel(id,reveal=true){
 if(!by.has(id))return;selected=id;const n=by.get(id);
 if(iso&&!within(id,iso)&&ready3D){iso=n===root?null:id;restoreAncestors(n);positionParts();appearance();refreshClip(true);customView=false;fitTo(iso||root.id,true)}
 if(reveal){ancestors(n).slice(0,-1).forEach(i=>openNodes.add(i.id));if($('search').value)$('search').value=''}
 renderTree(reveal);inspector();if(ready3D)appearance()
}
function restoreAncestors(n){for(const v of ancestors(n))hidden.delete(v.id)}
function toggleHide(id){
 const n=by.get(id);if(actuallyHidden(n)){restoreAncestors(n);for(const h of [...hidden])if(within(h,id))hidden.delete(h)}else hidden.add(id);
 const out=iso&&actuallyHidden(by.get(iso));if(out)iso=null;
 if(ready3D){positionParts();appearance();if(out){customView=false;refreshClip(true);fitTo(root.id,true)}}renderTree();inspector()
}
function isolate(id,fromDemo=false){
 if(!ready3D)return;
 if(id===root.id||(!fromDemo&&iso===id)){iso=null;restoreAncestors(root);if(!fromDemo)sel(id,false)}
 else{iso=id;restoreAncestors(by.get(id));for(const h of [...hidden])if(within(h,id))hidden.delete(h);sel(id,true)}
 if(!iso){camName='Аксонометрия'}
 customView=false;positionParts();appearance();refreshClip(true);inspector();renderTree(true);fitTo(iso||root.id,true);if(innerWidth<=760)drawer(false)
}
$('isolate').onclick=()=>isolate(selected);$('hide').onclick=()=>toggleHide(selected);
$('alpha').oninput=e=>{const a=Number(e.target.value);if(a)alphas.set(selected,a);else alphas.delete(selected);pct('alpha',a,95);$('av').textContent=a+'%';if(ready3D)appearance()};
function studioEnvironment(){
 const panels=[[.65,.18,.72,1.15],[-.65,-.50,.65,.7],[-.18,.88,.25,.52]];
 const faces=Array.from({length:6},(_,face)=>{
  const c=document.createElement('canvas');c.width=c.height=64;const cx=c.getContext('2d'),im=cx.createImageData(64,64);
  for(let y=0;y<64;y++)for(let x=0;x<64;x++){
   const u=2*(x+.5)/64-1,v=1-2*(y+.5)/64,dir=[[1,v,-u],[-1,v,u],[u,1,-v],[u,-1,v],[u,v,1],[-u,v,-1]][face];const len=Math.hypot(...dir),d=dir.map(a=>a/len);
   let light=.28+.22*Math.max(d[2],0)+.07*Math.max(d[1],0);
   for(const p of panels){const norm=Math.hypot(p[0],p[1],p[2]),dp=(p[0]*d[0]+p[1]*d[1]+p[2]*d[2])/norm;light+=p[3]*Math.pow(Math.max(0,dp),10)}
   const b=Math.min(255,255*Math.pow(light,.48)),ix=(y*64+x)*4;im.data[ix]=b*.97;im.data[ix+1]=b;im.data[ix+2]=Math.min(255,b*1.02);im.data[ix+3]=255
  }cx.putImageData(im,0,0);return c
 });const tex=new THREE.CubeTexture(faces);tex.encoding=THREE.sRGBEncoding;tex.needsUpdate=true;
 try{const pg=new THREE.PMREMGenerator(renderer);envTarget=pg.fromCubemap(tex);scene.environment=envTarget.texture;pg.dispose();tex.dispose()}catch(e){scene.environment=tex}
}
let mbase={};
function usemat(key,a=0,highlight=false){
 const id=key+'|'+a+'|'+Number(highlight);if(matCache.has(id))return matCache.get(id);
 const m=mbase[key].clone();if(a){m.transparent=true;m.opacity=1-a/100;m.depthWrite=false}
 if(highlight){m.color.lerp(new THREE.Color(.045,.43,.33),.13);m.emissive.setRGB(.012,.065,.044)}
 matCache.set(id,m);return m
}
function propagation(){
 for(const n of list){n.inScope=!iso||within(n.id,iso);n.ownHidden=hidden.has(n.id)||(n.parent&&n.parent.ownHidden)||false;
  n.alphaFactor=(n.parent?n.parent.alphaFactor:1)*(1-(alphas.get(n.id)||0)/100);
  n.drawn=n.inScope&&!n.ownHidden;
 }
}
function appearance(){
 if(!ready3D)return;propagation();
 for(const n of list){const a=Math.min(98,Math.round((1-n.alphaFactor)*100));const high=selected!==root.id&&within(n.id,selected)&&selected!==iso;
  for(const m of n.childMeshes){m.visible=n.drawn;m.material=usemat(m.userData.materialKey,a,high);m.renderOrder=a?2:0;m.castShadow=!a&&n.drawn}
 }
 shadowNeeds=true;requestDraw()
}
function positionParts(){
 if(!ready3D)return;const t=expl/100;
 for(const n of list){const move=t&&(!iso||within(n.id,iso)&&n.id!==iso)?t:0;n.obj.position.set(n.l[0]+n.e[0]*move,n.l[1]+n.e[1]*move,n.l[2]+n.e[2]*move)}
 model.updateMatrixWorld(true);shadowNeeds=true;requestDraw()
}
function fitBounds(id,project=false,dir=null){
 const bb=new THREE.Box3(),right=project?new THREE.Vector3(0,0,1).cross(dir).normalize():null,up=project?dir.clone().cross(right).normalize():null;
 let left=Infinity,bot=Infinity,front=Infinity,r=-Infinity,top=-Infinity,back=-Infinity,found=false;
 const v=new THREE.Vector3();
 for(const m of allMeshes){if(!m.visible||!within(m.userData.node.id,id))continue;const b=m.geometry.boundingBox,mw=m.matrixWorld;found=true;
  for(let k=0;k<8;k++){v.set(k&1?b.max.x:b.min.x,k&2?b.max.y:b.min.y,k&4?b.max.z:b.min.z).applyMatrix4(mw);
   if(project){const x=v.dot(right),y=v.dot(up),z=v.dot(dir);left=Math.min(left,x);r=Math.max(r,x);bot=Math.min(bot,y);top=Math.max(top,y);front=Math.min(front,z);back=Math.max(back,z)}
   else bb.expandByPoint(v)
  }
 }
 if(!found)return null;
 if(!project)return bb;
 return {w:r-left,h:top-bot,up,ctr:right.multiplyScalar((r+left)/2).add(up.clone().multiplyScalar((top+bot)/2)).add(dir.clone().multiplyScalar((back+front)/2))}
}
function direction(a=az,e=el){return new THREE.Vector3(Math.cos(e)*Math.cos(a),Math.cos(e)*Math.sin(a),Math.sin(e))}
function fitTo(id,animate=false,newDir=null){
 if(!ready3D)return;tween=null;
 const a=newDir?newDir[0]:az,e=newDir?newDir[1]:el,dir=direction(a,e);let ext=fitBounds(id,true,dir);
 if(!ext&&id!==root.id)ext=fitBounds(iso||root.id,true,dir);if(!ext)return;
 const aspect=Math.max(.15,W/H),mobile=innerWidth<=760,wt=mobile?.90:.89,ht=(H>550?.78:H>420?.73:.66);
 const newspan=Math.max(.026,ext.w/aspect/wt,ext.h/ht,Math.max(ext.w,ext.h)*.14);
 const newtarget=ext.ctr.addScaledVector(ext.up,(mobile?.042:.056)*newspan);
 if(animate){let da=((a-az+Math.PI*3)%(Math.PI*2))-Math.PI;tween={st:performance.now(),dt:300,a0:az,a1:az+da,e0:el,e1:e,h0:span,h1:newspan,p0:target.clone(),p1:newtarget};requestDraw()}
 else{az=a;el=e;span=newspan;target.copy(newtarget);requestDraw()}
}
function cameraStep(){
 const d=direction();cam.position.copy(target).addScaledVector(d,Math.max(14,span*2));cam.up.set(0,0,1);cam.lookAt(target);const ar=W/H;cam.left=-.5*span*ar;cam.right=.5*span*ar;cam.top=span*.5;cam.bottom=-span*.5;cam.updateProjectionMatrix();cam.updateMatrixWorld(true)
}
function refreshClip(bounds=false){
 if(!ready3D)return;if(!section){renderer.clippingPlanes=[];requestDraw();return}
 if(bounds||!planeBox)planeBox=fitBounds(iso||root.id);if(!planeBox)return;
 const lo=planeBox.min[cutAxis],hi=planeBox.max[cutAxis],pos=lo+(hi-lo)*cutPercent/100;
 const sign=cutAxis==='y'?1:-1;sectionPlane.normal.set(0,0,0);sectionPlane.normal[cutAxis]=sign;sectionPlane.constant=-sign*pos;
 renderer.clippingPlanes=[sectionPlane];requestDraw()
}
function changeSection(on){
 section=on;$('cut').classList.toggle('active',on);$('cut').setAttribute('aria-pressed',String(on));$('sectionrow').hidden=!on;refreshClip(true);inspector();if(ready3D)resize()
}
$('cut').onclick=()=>changeSection(!section);$('closeplane').onclick=()=>changeSection(false);$('axis').onchange=e=>{cutAxis=e.target.value;refreshClip(true)};
$('plane').oninput=e=>{cutPercent=Number(e.target.value);pct('plane',cutPercent);$('pv').textContent=cutPercent+'%';refreshClip()};
$('explode').oninput=e=>{if(!ready3D)return;expl=Number(e.target.value);pct('explode',expl);$('ev').textContent=expl+'%';positionParts();refreshClip(true);if(!customView)fitTo(iso||root.id,false);inspector()};
function resetAll(){
 if(!ready3D)return;hidden.clear();alphas.clear();iso=null;expl=0;selected=root.id;customView=false;camName='Аксонометрия';
 $('search').value='';openNodes.clear();pct('explode',0);$('ev').textContent='0%';cutPercent=50;cutAxis='y';$('axis').value='y';pct('plane',50);$('pv').textContent='50%';
 positionParts();appearance();changeSection(false);inspector();renderTree();fitTo(root.id,true,[initialAz,initialEl]);drawer(false)
}
$('reset').onclick=resetAll;
document.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>{
 if(!ready3D)return;const key=b.dataset.demo,id=demos[key];
 if(iso===id){resetAll();return}
 section=false;changeSection(false);expl=0;pct('explode',0);$('ev').textContent='0%';
 for(const h of [...hidden])if(within(h,id)||within(id,h))hidden.delete(h);
 for(const a of [...alphas.keys()])if(within(a,id)||within(id,a))alphas.delete(a);
 isolate(id,true);openNodes.add(id);renderTree(true);
 const d=key==='valve'?[Math.atan2(-1,-.50),.40]:key==='gauge'?[Math.atan2(-1,-.15),.13]:key==='fan'?[initialAz,.83]:key==='evap'?[Math.atan2(-1,-.72),.30]:[Math.atan2(-1,-.55),.32];
 fitTo(id,true,d);drawer(false)
});
function setCam(k){
 const dirs={iso:[initialAz,initialEl],front:[-Math.PI/2,.055],back:[Math.PI/2,.105],top:[-Math.PI/2,Math.PI/2-.0001],end:[Math.PI,.025]};
 camName={iso:'Аксонометрия',front:'Сервисная сторона',back:'Со стороны воды',top:'Вид сверху',end:'Торец со шкафом'}[k];customView=false;fitTo(iso||root.id,true,dirs[k]);inspector()
}
$('views').onclick=()=>{$('viewMenu').hidden=!$('viewMenu').hidden;$('views').setAttribute('aria-expanded',String(!$('viewMenu').hidden))};
document.querySelectorAll('[data-camera]').forEach(b=>b.onclick=()=>{$('viewMenu').hidden=true;$('views').setAttribute('aria-expanded','false');setCam(b.dataset.camera)});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#viewMenu,#views')){$('viewMenu').hidden=true;$('views').setAttribute('aria-expanded','false')}});
function focusSel(force=false){if(!ready3D)return;customView=false;fitTo(force?(iso||root.id):selected,true)}
$('fit').onclick=()=>focusSel(true);$('focus').onclick=()=>focusSel(false);
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){msg('Полный экран недоступен в этом окне')}};
$('tags').onclick=()=>{labelsOn=!labelsOn;$('tags').classList.toggle('active',labelsOn);$('tags').setAttribute('aria-pressed',String(labelsOn));requestDraw()};
const marks=[
 {id:'unit.air.row2.f7',at:[0,0,.158],name:'Вентилятор',code:'F–07',dx:.085,dy:-.12},
 {id:'unit.A.comp.c1',at:[0,-.151,.36],name:'Компрессор',code:'КМ–A1',dx:-.12,dy:.12},
 {id:'unit.coils.m4.n',at:[.30,-.755,1.975],name:'Конденсатор',code:'CD–B2',dx:.075,dy:.045}
];
const svgNS='http://www.w3.org/2000/svg';
function addMarks(){
 for(const m of marks){
  const button=document.createElement('button');button.className='label';button.innerHTML='<b>'+m.code+'</b>'+m.name;button.onclick=()=>{sel(m.id,true);if(innerWidth<=760)drawer(true)};$('labels').append(button);m.button=button;
  const line=document.createElementNS(svgNS,'polyline');line.setAttribute('fill','none');const dot=document.createElementNS(svgNS,'circle');dot.setAttribute('r','2.8');$('leaders').append(line,dot);m.line=line;m.dot=dot
 }
}
function drawMarks(){
 const on=labelsOn&&!iso&&!section&&expl===0&&selected===root.id,ls=$('labels'),ll=$('leaders');ls.style.display=ll.style.display=on?'':'none';if(!on)return;
 const cp=new THREE.Vector3();const rightReserved=W<500?44:54;
 for(const m of marks){
  const node=by.get(m.id);cp.fromArray(m.at);node.obj.localToWorld(cp);cp.project(cam);
  const x=(cp.x+1)*W/2,y=(1-cp.y)*H/2;
  const show=!node.ownHidden&&x>0&&x<W&&y>65&&y<H-12&&camName!=='Со стороны воды'&&camName!=='Торец со шкафом';
  m.button.hidden=!show;m.line.style.display=m.dot.style.display=show?'':'none';if(!show)continue;
  const w=m.button.offsetWidth||75,h=m.button.offsetHeight||20;let bx=x+m.dx*W+(m.dx<0?-w:0),labelY=y+m.dy*H-h*.5;
  bx=Math.max(9,Math.min(W-w-(labelY<182?rightReserved:10),bx));labelY=Math.max(W<500?87:91,Math.min(H-h-39,labelY));
  m.button.style.left=Math.round(bx)+'px';m.button.style.top=Math.round(labelY)+'px';
  const ex=m.dx>0?bx:bx+w,ey=labelY+h*.5,join=ex+(m.dx>0?-7:7);
  m.line.setAttribute('points',x.toFixed(1)+','+y.toFixed(1)+' '+join.toFixed(1)+','+ey.toFixed(1)+' '+ex.toFixed(1)+','+ey.toFixed(1));m.dot.setAttribute('cx',x);m.dot.setAttribute('cy',y)
 }
}
function requestDraw(){if(!ready3D||raf)return;raf=requestAnimationFrame(draw)}
function draw(now){
 raf=0;if(!ready3D)return;
 if(tween){const t=Math.min(1,(now-tween.st)/tween.dt),k=t*t*(3-2*t);
  az=tween.a0+(tween.a1-tween.a0)*k;el=tween.e0+(tween.e1-tween.e0)*k;span=tween.h0+(tween.h1-tween.h0)*k;target.lerpVectors(tween.p0,tween.p1,k);if(t===1)tween=null}
 cameraStep();const groundVisible=!iso;grid.visible=groundVisible;floor.visible=groundVisible;shadowBlob.visible=groundVisible;
 if(shadowNeeds&&renderer.shadowMap.enabled){renderer.shadowMap.needsUpdate=true;shadowNeeds=false}
 renderer.render(scene,cam);drawMarks();if(tween)requestDraw()
}
function resize(){
 if(!ready3D)return;const b=dom.scene.getBoundingClientRect();const w=Math.max(1,Math.round(b.width)),h=Math.max(1,Math.round(b.height));
 const change=w!==W||h!==H;W=w;H=h;renderer.setSize(W,H,false);if(change&&!customView)fitTo(iso||root.id,false);requestDraw()
}
function installPointer(){
 const c=dom.canvas,ray=new THREE.Raycaster(),pn=new THREE.Vector2(),pts=new Map();let down=null,moved=false,downButton=0,two=false,pinch=null,tapTime=0,tapID=null;
 function rayAt(x,y){const b=c.getBoundingClientRect();pn.set((x-b.left)/b.width*2-1,-((y-b.top)/b.height)*2+1);ray.setFromCamera(pn,cam)}
 function pick(x,y){
  rayAt(x,y);const candidates=allMeshes.filter(m=>m.visible);const hits=ray.intersectObjects(candidates,false).filter(h=>!section||sectionPlane.distanceToPoint(h.point)>-.0003);
  const found=hits.find(h=>h.object.userData.node.alphaFactor>.43)||hits[0];return found?found.object.userData.node.id:null
 }
 function pan(dx,dy){const mat=cam.matrixWorld,rx=new THREE.Vector3().setFromMatrixColumn(mat,0),uy=new THREE.Vector3().setFromMatrixColumn(mat,1);target.addScaledVector(rx,-dx*span/H).addScaledVector(uy,dy*span/H)}
 function stopTween(){tween=null;customView=true}
 function pinchInfo(){const p=[...pts.values()];return [Math.hypot(p[1].x-p[0].x,p[1].y-p[0].y),(p[0].x+p[1].x)/2,(p[0].y+p[1].y)/2]}
 c.addEventListener('contextmenu',e=>e.preventDefault());
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);c.focus({preventScroll:true});pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===1){two=false;moved=false;down=[e.clientX,e.clientY];downButton=e.button}else if(pts.size===2){two=true;moved=true;pinch=pinchInfo();stopTween()}c.classList.add('drag')});
 c.addEventListener('pointermove',e=>{const prev=pts.get(e.pointerId);if(!prev)return;const dx=e.clientX-prev.x,dy=e.clientY-prev.y;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2){const next=pinchInfo();if(pinch&&pinch[0]>2&&next[0]>2){span=Math.max(.018,Math.min(32,span*pinch[0]/next[0]));pan(next[1]-pinch[1],next[2]-pinch[2])}pinch=next;requestDraw();return}
  if(!down||two)return;if(!moved&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<3)return;
  moved=true;stopTween();if(downButton===2||downButton===1||e.shiftKey)pan(dx,dy);else{az-=dx*.006;el=Math.max(-1.51,Math.min(1.5705,el+dy*.006))}
  requestDraw()
 });
 function end(e,abort){
  if(!pts.has(e.pointerId))return;const wasTap=!two&&!moved&&downButton===0&&!abort;pts.delete(e.pointerId);if(!pts.size){c.classList.remove('drag');down=null}
  if(pts.size<2)pinch=null;if(!wasTap)return;const id=pick(e.clientX,e.clientY);
  if(id){const now=performance.now();if(tapID===id&&now-tapTime<340){isolate(id);tapID=null;tapTime=0}
   else{tapID=id;tapTime=now;sel(id,true);if(e.pointerType==='touch'&&innerWidth<=760)drawer(true)}
  }else if(!iso)sel(root.id,false)
 }
 c.addEventListener('pointerup',e=>end(e,false));c.addEventListener('pointercancel',e=>end(e,true));
 c.addEventListener('wheel',e=>{e.preventDefault();stopTween();const before=span;span=Math.max(.018,Math.min(32,span*Math.exp(Math.max(-1,Math.min(1,e.deltaY*(e.deltaMode===1?.036:.00135))))));const b=c.getBoundingClientRect(),nx=(e.clientX-b.left-W*.5)/H,ny=(H*.5-e.clientY+b.top)/H;
  const rx=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),uy=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1);target.addScaledVector(rx,nx*(before-span)).addScaledVector(uy,ny*(before-span));requestDraw()
 },{passive:false});
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if($('guide').open)return;if(document.body.classList.contains('drawer')){drawer(false);return}
  if(!$('viewMenu').hidden){$('viewMenu').hidden=true;return}
  if(document.activeElement===$('search')&&$('search').value){$('search').value='';renderTree();return}
  if(iso||section||expl||selected!==root.id||hidden.size||alphas.size)resetAll();return
 }
 if(!ready3D||e.ctrlKey||e.altKey||e.metaKey||$('guide').open||['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName))return;
 if(e.code==='KeyF')focusSel(false);if(selected===root.id)return;
 if(e.code==='KeyI')isolate(selected);if(e.code==='KeyH')toggleHide(selected);if(e.code==='KeyT'){const x=alphas.get(selected)?0:70;if(x)alphas.set(selected,x);else alphas.delete(selected);inspector();appearance()}
});
async function init(){
 renderTree();inspector();$('count').textContent=(list.length-1)+' поз.';pct('plane',50);
 try{renderer=new THREE.WebGLRenderer({canvas:dom.canvas,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(error){renderer=new SoftwareRenderer(dom.canvas)}
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));renderer.setClearColor(0,0);renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.03;
 renderer.shadowMap.enabled=!renderer.software;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
 scene=new THREE.Scene();cam=new THREE.OrthographicCamera(-1,1,1,-1,.008,140);target=new THREE.Vector3(0,0,1.2);sectionPlane=new THREE.Plane();matCache=new Map();
 if(!renderer.software)studioEnvironment();
 const hemi=new THREE.HemisphereLight(0xfffaf1,0x899aa0,.90);hemi.position.set(0,0,1);scene.add(hemi);
 const sun=new THREE.DirectionalLight(0xfff6df,2.1);sun.position.set(-4,-6,9);sun.target.position.set(0,0,.88);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
 Object.assign(sun.shadow.camera,{left:-5.8,right:5.8,top:5.4,bottom:-5.4,near:.3,far:23});sun.shadow.normalBias=.009;sun.shadow.bias=-.00015;scene.add(sun,sun.target);
 const soft=new THREE.DirectionalLight(0xe4f0ff,.8);soft.position.set(4,-2,3.8);scene.add(soft);
 const rim=new THREE.DirectionalLight(0xeef9ff,1.2);rim.position.set(2,5,7);scene.add(rim);
 grid=new THREE.GridHelper(34,68,0xacbcb1,0xb7c7bd);grid.rotation.x=Math.PI/2;grid.position.z=.006;grid.material.transparent=true;grid.material.opacity=.31;grid.material.depthWrite=false;scene.add(grid);
 floor=new THREE.Mesh(new THREE.PlaneGeometry(32,32),new THREE.ShadowMaterial({opacity:.16}));floor.position.z=.017;floor.receiveShadow=true;floor.renderOrder=-2;scene.add(floor);
 const shc=document.createElement('canvas');shc.width=shc.height=128;const ctx=shc.getContext('2d');const grad=ctx.createRadialGradient(64,64,9,64,64,64);grad.addColorStop(0,'rgba(39,61,55,.38)');grad.addColorStop(.63,'rgba(55,74,63,.22)');grad.addColorStop(1,'rgba(58,79,67,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
 shadowBlob=new THREE.Mesh(new THREE.PlaneGeometry(7.7,3.65),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shc),transparent:true,opacity:.66,depthWrite:false}));shadowBlob.position.z=.009;shadowBlob.renderOrder=-3;scene.add(shadowBlob);
 const loader=new THREE.TextureLoader(),waitTex=[];
 for(const [k,m] of Object.entries(source.mats)){
  const co=new THREE.Color('#'+m.color).convertSRGBToLinear();const mat=new THREE.MeshStandardMaterial({color:co,metalness:m.metal,roughness:m.rough,side:THREE.DoubleSide,envMapIntensity:.74});
  if(m.tex){waitTex.push(new Promise((resolve,reject)=>{const tx=loader.load(pack.tex[m.tex],resolve,undefined,reject);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());mat.map=tx;mat.roughness=.69;mat.metalness=.025}))}
  mbase[k]=mat
 }
 const response = await fetch('/assets/training/chiller/geometry.bin.gz');
 if (!response.ok) throw new Error('Не удалось загрузить геометрию модели.');
 const bytes = new Uint8Array(await response.arrayBuffer());
 const raw = bytes[0] === 0x1f && bytes[1] === 0x8b
  ? window.fflate.gunzipSync(bytes).buffer
  : bytes.buffer;
 const geos=source.geos.map(g=>{
  const n=g.n,off=g.o;const qp=new Uint16Array(raw,off[0],n*3),norm=new Int8Array(raw,off[1],n*3),uv=new Uint16Array(raw,off[2],n*2);const ix=n<65536?new Uint16Array(raw,off[3],g.f):new Uint32Array(raw,off[3],g.f);
  const pp=new Float32Array(n*3);for(let i=0;i<pp.length;i++)pp[i]=qp[i]/65535*g.s[i%3]+g.b[i%3];
  const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(pp,3));gg.setAttribute('normal',new THREE.BufferAttribute(norm,3,true));gg.setAttribute('uv',new THREE.BufferAttribute(uv,2,true));gg.setIndex(new THREE.BufferAttribute(ix,1));gg.computeBoundingBox();gg.computeBoundingSphere();return gg
 });
 model=new THREE.Group();scene.add(model);
 for(const n of list){
  n.obj=new THREE.Group();n.obj.scale.fromArray(n.s);n.obj.position.fromArray(n.l);n.obj.name=n.id;(n.parent?n.parent.obj:model).add(n.obj);
  for(const [gid,k] of n.g){const m=new THREE.Mesh(geos[gid],usemat(k));m.userData.node=n;m.userData.materialKey=k;m.castShadow=true;m.receiveShadow=true;n.obj.add(m);n.childMeshes.push(m);allMeshes.push(m)}
 }
 await Promise.all(waitTex);
 ready3D=true;positionParts();appearance();addMarks();installPointer();resize();fitTo(root.id,false);new ResizeObserver(resize).observe(dom.scene);
 requestAnimationFrame(()=>{draw(performance.now());$('loading').hidden=true;document.documentElement.dataset.ready='true'});
}
init().catch(err=>{console.error(err);$('loading').hidden=true;$('fallback').hidden=false;$('fallbackImg').src='/assets/img/equipment/chiller.webp?v=20261209';document.documentElement.dataset.ready='fallback'});
