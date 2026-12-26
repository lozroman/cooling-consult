// Geometry from the site's direct-drive, open crossflow model.
window.CCEquipmentFactories=window.CCEquipmentFactories||{};
window.CCEquipmentFactories.crossflow=function(THREE){
'use strict';
const root=new THREE.Group(),V=(...v)=>new THREE.Vector3(...v);
const ids=['casing','frame','louvers','hotbasins','nozzles','fill','drift','fan','drive','basin','piping','services'];
const groups={},nozzlePoints=[];
let rotor,shaft;
const mat=(c,metal=.25,rough=.5,op=1)=>{const m=new THREE.MeshStandardMaterial({color:c,metalness:metal,roughness:rough,side:THREE.DoubleSide,transparent:op<1,opacity:op,depthWrite:op===1});m.color.convertSRGBToLinear();return m};
const M={panelBlue:mat(0x6593b5,.18,.52),frameBlue:mat(0x245574,.18,.52),steel:mat(0xa8b5b4,.58,.4),light:mat(0xd4deda,.4,.5),dark:mat(0x3e4d4b,.35,.55),black:mat(0x27332f,.3,.6),fill:mat(0x5b6866,.15,.65),drift:mat(0x8fa6a2,.25,.5),hot:mat(0xc8412b,.25,.4),cold:mat(0x1f6fb2,.3,.38),aux:mat(0x23a7c5,.3,.4),water:mat(0x47aecd,.05,.22,.48),hotwater:mat(0xd98360,.03,.25,.48)};
function add(g,o,tag=''){g.add(o);o.userData.tag=tag;return o}
function box(g,s,p,m=M.steel,tag=''){const o=new THREE.Mesh(new THREE.BoxGeometry(...s),m);o.position.set(...p);return add(g,o,tag)}
function cyl(g,r,h,p,m=M.steel,axis='y',r2=r,n=24,tag=''){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r2,h,n),m);o.position.set(...p);if(axis==='x')o.rotation.z=Math.PI/2;if(axis==='z')o.rotation.x=Math.PI/2;return add(g,o,tag)}
function rod(g,a,b,r,m=M.steel,n=12,tag=''){const u=V(...a),v=V(...b),o=cyl(g,r,u.distanceTo(v),u.clone().add(v).multiplyScalar(.5).toArray(),m,'y',r,n,tag);o.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize());return o}
function beam(g,a,b,w,h,m=M.steel,tag=''){const u=V(...a),v=V(...b),o=box(g,[w,u.distanceTo(v),h],u.clone().add(v).multiplyScalar(.5).toArray(),m,tag);o.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize());return o}
function ring(g,r,t,p,m=M.steel,axis='y',tag=''){const o=new THREE.Mesh(new THREE.TorusGeometry(r,t,6,64),m);o.position.set(...p);if(axis==='y')o.rotation.x=Math.PI/2;if(axis==='x')o.rotation.y=Math.PI/2;return add(g,o,tag)}
function flange(g,p,r,axis='z',m=M.steel){cyl(g,r,.045,p,m,axis);for(let i=0;i<8;i++){const t=i*Math.PI/4,q=p.slice(),a=Math.cos(t)*r*.76,b=Math.sin(t)*r*.76;if(axis==='z'){q[0]+=a;q[1]+=b;q[2]+=.035}else if(axis==='y'){q[0]+=a;q[2]+=b;q[1]+=.035}else{q[1]+=a;q[2]+=b;q[0]+=.035}cyl(g,.016,.025,q,M.dark,axis,.016,6)}}
function pathCurve(points){const c=new THREE.CurvePath();for(let i=1;i<points.length;i++)c.add(new THREE.LineCurve3(V(...points[i-1]),V(...points[i])));return c}
function pipe(g,points,r,m){const c=pathCurve(points);add(g,new THREE.Mesh(new THREE.TubeGeometry(c,Math.max(20,points.length*10),r,12,false),m));return c}
function plateShape(g,shape,y,m,tag=''){const geo=new THREE.ExtrudeGeometry(shape,{depth:.045,bevelEnabled:false,curveSegments:16});geo.rotateX(-Math.PI/2);const o=new THREE.Mesh(geo,m);o.position.y=y;return add(g,o,tag)}
function rectangle(x0,z0,x1,z1){const s=new THREE.Shape();s.moveTo(x0,z0);s.lineTo(x1,z0);s.lineTo(x1,z1);s.lineTo(x0,z1);s.closePath();return s}
function makeStructure(){
 const g=groups.frame;
 for(const x of [-2.65,2.65]){box(g,[.20,.22,4.7],[x,.12,0],M.dark);for(const z of [-1.8,1.8]){box(g,[.5,.06,.48],[x,.035,z]);for(const a of [-.16,.16])cyl(g,.025,.07,[x+a,.08,z],M.dark,'y',.025,6)}}
 for(const x of [-3.32,-1.5,1.5,3.32])for(const z of [-2.02,0,2.02]){box(g,[.085,3.95,.09],[x,2.23,z]);if(z!==0)for(const y of [.8,3.92])box(g,[.18,.15,.15],[x,y,z])}
 for(const y of [.8,3.88,4.28]){for(const z of [-2.02,2.02])box(g,[6.72,.11,.085],[0,y,z]);for(const x of [-3.32,-1.5,1.5,3.32])box(g,[.09,.11,4.04],[x,y,0])}
 for(const x of [-1.5,1.5])for(const z of [-2.02,2.02])beam(g,[x,.84,z],[0,3.87,z],.045,.045,M.steel,z>0?'front':'');
 const c=groups.casing;
 for(const side of [-1,1]){const z=side*2.08,tag=side>0?'front':'';for(let i=0;i<6;i++){const x=-2.82+i*1.13;box(c,[1.11,3.24,.045],[x,2.55,z],M.panelBlue,tag);for(const y of [1.0,2.1,3.0,4.08])for(const xx of [-.49,.49])cyl(c,.018,.022,[x+xx,y,z+side*.032],M.steel,'z',.018,6,tag)}
 box(c,[.85,1.42,.06],[0,1.92,z+side*.04],M.frameBlue,tag);for(const y of [1.45,2.37])box(c,[.09,.10,.08],[-.4,y,z+side*.08],M.steel,tag);rod(c,[.29,1.78,z+side*.10],[.29,2.05,z+side*.10],.018,M.steel,10,tag);}
 for(const x of [-3.4,3.4])box(c,[.05,.35,4.20],[x,4.15,0],M.panelBlue);
 const deck=rectangle(-1.52,-2.1,1.52,2.1),hole=new THREE.Path();hole.absarc(0,0,1.30,0,Math.PI*2,true);deck.holes.push(hole);plateShape(c,deck,4.30,M.panelBlue,'deck');
 for(const x of [-3.35,3.35])for(const z of [-1.68,1.68]){const eye=ring(c,.075,.019,[x,4.4,z],M.steel,'z');eye.userData.tag=''}

}
function makeBasins(){
 const b=groups.basin;box(b,[6.8,.09,4.2],[0,.27,0],M.steel);
 for(const side of [-1,1]){box(b,[.07,.58,4.22],[side*3.37,.57,0],M.panelBlue,side>0?'right':'');box(b,[6.8,.58,.07],[0,.57,side*2.07],M.panelBlue,side>0?'front':'');box(b,[6.9,.07,.12],[0,.86,side*2.09],M.steel,side>0?'front':'');box(b,[.12,.07,4.2],[side*3.4,.86,0],M.steel,side>0?'right':'')}
 for(const sign of [-1,1]){const o=box(b,[3.2,.045,4.0],[sign*1.72,.40,0],M.light);o.rotation.z=sign*.045}
 box(b,[6.5,.013,3.98],[0,.65,0],M.water,'water');
 box(b,[.95,.15,.75],[0,.37,1.38],M.dark);for(let x=-.43;x<=.44;x+=.09)rod(b,[x,.76,1.05],[x,.76,1.87],.008,M.steel,6);for(let z=1.05;z<=1.9;z+=.09)rod(b,[-.43,.76,z],[.43,.76,z],.008,M.steel,6);
 for(const side of [-1,1]){const x=side*2.38,g=groups.hotbasins;const shape=rectangle(x-.82,-1.96,x+.82,1.96);
  for(let i=0;i<3;i++)for(let j=0;j<7;j++){const nx=x+(i-1)*.54,nz=(j-3)*.55,hole=new THREE.Path();hole.absarc(nx,-nz,.043,0,2*Math.PI,true);shape.holes.push(hole);nozzlePoints.push([nx,3.98,nz])}
  plateShape(g,shape,4.04,M.steel);
  for(const xx of [x-.83,x+.83])box(g,[.06,.28,3.98],[xx,4.2,0],M.light);
  for(const zz of [-1.98,1.98])box(g,[1.72,.28,.06],[x,4.2,zz],M.light,zz>0?'frontRim':'');
  box(g,[1.60,.01,3.88],[x,4.21,0],M.hotwater,'water');
  for(const zz of [-1.99,1.99])box(g,[1.78,.045,.09],[x,4.355,zz],M.steel);
 }
 for(const p of nozzlePoints){const g=groups.nozzles;ring(g,.053,.012,[p[0],4.09,p[2]],M.black);cyl(g,.045,.10,[p[0],4.0,p[2]],M.dark,'y',.032,12);rod(g,[p[0],3.98,p[2]],[p[0],3.88,p[2]],.007,M.dark,6);cyl(g,.077,.012,[p[0],3.88,p[2]],M.dark,'y',.057,12)}
}
function corrugatedSheet(x0,x1,z){const pos=[],idx=[];const ny=30,nx=11;for(let j=0;j<=ny;j++){const y=.99+j*2.81/ny;for(let i=0;i<=nx;i++){const x=x0+(x1-x0)*i/nx;pos.push(x,y,z+.023*Math.sin(i*Math.PI+j*Math.PI*.57))}}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;idx.push(a,b,a+1,b,b+1,a+1)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();return geo}
function makeFill(){for(const side of [-1,1]){const g=groups.fill,x=side*2.38;for(let j=0;j<43;j++)add(g,new THREE.Mesh(corrugatedSheet(x-.75,x+.75,-1.88+j*.0895),M.fill));for(const z of [-1.92,0,1.92])for(const y of [.98,2.37,3.81])box(g,[1.58,.04,.045],[x,y,z],M.dark);for(const xx of [x-.77,x+.77])for(const z of [-1.93,1.93])box(g,[.04,2.87,.04],[xx,2.39,z],M.dark);
 const d=groups.drift;for(let j=0;j<32;j++){const z=-1.85+j*.12,pts=[[side*1.58,z],[side*1.50,z+.045],[side*1.42,z-.025],[side*1.34,z+.03]];for(let k=1;k<pts.length;k++){const a=pts[k-1],b=pts[k],o=box(d,[Math.hypot(a[0]-b[0],a[1]-b[1]),2.84,.012],[(a[0]+b[0])/2,2.4,(a[1]+b[1])/2],M.drift);o.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0])}}
 for(const y of [.95,3.85])box(d,[.28,.06,4.0],[side*1.46,y,0],M.steel);for(const z of [-1.97,1.97])box(d,[.26,2.94,.05],[side*1.46,2.4,z],M.steel);
 const l=groups.louvers;for(let i=0;i<20;i++){const o=box(l,[.24,.025,4.0],[side*3.35,1.02+i*.145,0],M.light,side>0?'right':'left');o.rotation.z=side*-.50}for(const z of [-2.0,0,2.0])box(l,[.08,3.0,.065],[side*3.42,2.4,z],M.steel,side>0?'right':'left');}}
function bladeGeometry(){const pos=[],idx=[],nr=15,nc=9;for(let j=0;j<=nr;j++){const t=j/nr,r=.22+.97*t,chord=.23+.14*Math.sin(t*Math.PI),pitch=.63-.38*t;for(let i=0;i<=nc;i++){const u=i/nc-.5,z=u*chord;const camber=.045*Math.sin((u+.5)*Math.PI);pos.push(r,Math.sin(pitch)*z+camber,Math.cos(pitch)*z+.08*t*t)}}for(let j=0;j<nr;j++)for(let i=0;i<nc;i++){const a=j*(nc+1)+i,b=a+nc+1;idx.push(a,b,a+1,b,b+1,a+1)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();return geo}
function makeFan(){const g=groups.fan;
 const profile=[[1.37,4.32],[1.31,4.4],[1.27,4.54],[1.27,5.06],[1.30,5.12]].map(p=>new THREE.Vector2(...p));add(g,new THREE.Mesh(new THREE.LatheGeometry(profile,80),M.panelBlue),'shroud');
 for(const y of [4.34,5.1])ring(g,1.31,.035,[0,y,0],M.steel,'y','shroud');
 rotor=new THREE.Group();rotor.position.y=4.84;g.add(rotor);rotor.userData.dynamic=true;
 cyl(rotor,.235,.19,[0,0,0],M.steel);cyl(rotor,.18,.08,[0,.13,0],M.dark);
 const bg=bladeGeometry();for(let i=0;i<7;i++){const o=new THREE.Mesh(bg,M.light);o.rotation.y=i*Math.PI*2/7;rotor.add(o);const a=i*Math.PI*2/7;cyl(rotor,.022,.04,[.18*Math.cos(a),.11,.18*Math.sin(a)],M.dark,'y',.022,6)}
 for(let i=1;i<=8;i++)ring(g,i*.153,.004,[0,5.135,0],M.dark,'y','guard');for(let i=0;i<16;i++){const a=i*Math.PI/8;rod(g,[.10*Math.cos(a),5.14,.10*Math.sin(a)],[1.26*Math.cos(a),5.14,1.26*Math.sin(a)],.005,M.dark,6,'guard')}
 const d=groups.drive;
 // Two bridge channels span the outlet and bear on four posts on the solid fan deck.
 for(const x of [-.26,.26]){
  for(const y of [5.255,5.365])box(d,[.09,.015,3.48],[x,y,0],M.dark,'bridge');
  box(d,[.014,.095,3.48],[x+Math.sign(x)*.038,5.31,0],M.dark,'bridge');
  for(const z of [-1.70,1.70]){
   box(d,[.24,.045,.22],[x,4.365,z],M.steel,'bridge');
   box(d,[.075,.865,.075],[x,4.82,z],M.dark,'bridge');
   for(const dx of [-.08,.08])cyl(d,.019,.035,[x+dx,4.405,z],M.dark,'y',.019,6,'bridge');
  }
 }
 for(const z of [-1.70,1.70])box(d,[.62,.07,.065],[0,5.31,z],M.dark,'bridge');
 // Annular mounting flange: real opening for the coaxial shaft, not a solid disk.
 const fp=[[.075,5.375],[.35,5.375],[.35,5.415],[.075,5.415],[.075,5.375]].map(p=>new THREE.Vector2(...p));
 add(d,new THREE.Mesh(new THREE.LatheGeometry(fp,64),M.steel),'motor-flange');
 for(const x of [-.26,.26])for(const z of [-.17,.17])cyl(d,.022,.055,[x,5.43,z],M.dark,'y',.022,6,'motor-flange');
 cyl(d,.235,.09,[0,5.46,0],M.dark,'y',.235,48,'motor-housing');
 cyl(d,.22,.49,[0,5.75,0],M.dark,'y',.22,48,'motor-housing');
 for(let i=0;i<28;i++){
  const a=i*Math.PI*2/28,o=box(d,[.035,.445,.012],[.232*Math.cos(a),5.75,.232*Math.sin(a)],M.dark,'motor-housing');
  o.rotation.y=-a;
 }
 cyl(d,.245,.085,[0,6.04,0],M.dark,'y',.245,48,'motor-housing');
 ring(d,.232,.012,[0,6.083,0],M.steel,'y','motor-housing');
 box(d,[.17,.19,.15],[.265,5.77,0],M.dark,'motor-terminal');
 cyl(d,.035,.04,[.265,5.77,.095],M.black,'z',.035,12,'motor-terminal');
 // Shaft runs through the clear centre of the guard and flange into the fan hub.
 shaft=rod(d,[0,4.94,0],[0,5.51,0],.06,M.steel,24,'direct-shaft');
 cyl(d,.09,.07,[0,4.99,0],M.steel,'y',.09,32,'direct-shaft');

}
function makePipes(){const g=groups.piping;const inlet=[[0,4.73,3.35],[0,4.73,2.65]];pipe(g,inlet,.12,M.hot);flange(g,inlet[0],.205,'z');
 for(const side of [-1,1]){const p=[[0,4.73,2.65],[side*2.38,4.73,2.65],[side*2.38,4.73,1.13],[side*2.38,4.26,1.13]];pipe(g,p,.105,M.hot);flange(g,[side*2.38,4.73,2.20],.17,'z');for(const z of [1.5,2.02]){box(g,[.25,.05,.25],[side*2.38,4.40,z],M.steel);rod(g,[side*2.38,4.42,z],[side*2.38,4.63,z],.025,M.steel)}}
 const cold=[[0,.54,1.40],[0,.54,3.12]];pipe(g,cold,.15,M.cold);flange(g,cold[1],.24,'z');
 const s=groups.services;pipe(s,[[-4.05,.73,1.2],[-2.92,.73,1.2]],.045,M.aux);flange(s,[-4.03,.73,1.2],.085,'x');cyl(s,.09,.15,[-3.47,.73,1.2],M.steel,'x');rod(s,[-3.04,.74,1.2],[-2.55,.70,1.2],.012,M.steel);const float=new THREE.Mesh(new THREE.SphereGeometry(.12,16,10),M.light);float.position.set(-2.5,.70,1.2);s.add(float);
 pipe(s,[[3.02,.78,-1.3],[3.7,.78,-1.3],[3.7,.18,-1.3]],.058,M.aux);flange(s,[3.7,.18,-1.3],.10,'y');
 for(const [z,y] of [[-.9,.32],[-.25,.50]]){pipe(s,[[-3.05,y,z],[-3.9,y,z]],.038,M.aux);cyl(s,.062,.14,[-3.63,y,z],M.steel,'x');rod(s,[-3.63,y,z],[-3.63,y+.14,z],.014,M.steel);box(s,[.20,.025,.035],[-3.63,y+.16,z],M.frameBlue);flange(s,[-3.9,y,z],.076,'x')}
}
// Merge static pieces that share a material and visibility role; keep the fan rotor separate.
function compact(g){const buckets=new Map();for(const o of [...g.children]){if(!o.isMesh||o.isInstancedMesh)continue;const key=o.material.uuid+'|'+(o.userData.tag||'');if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(o)}for(const list of buckets.values()){if(list.length<2)continue;let count=0;for(const o of list)count+=o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count;const pos=new Float32Array(count*3),nor=new Float32Array(count*3),uv=new Float32Array(count*2);let at=0;for(const o of list){o.updateMatrix();const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry,p=geo.attributes.position,n=geo.attributes.normal,t=geo.attributes.uv,normal=new THREE.Matrix3().getNormalMatrix(o.matrix);for(let i=0;i<p.count;i++){V(p.getX(i),p.getY(i),p.getZ(i)).applyMatrix4(o.matrix).toArray(pos,at*3);V(n.getX(i),n.getY(i),n.getZ(i)).applyMatrix3(normal).normalize().toArray(nor,at*3);if(t){uv[at*2]=t.getX(i);uv[at*2+1]=t.getY(i)}at++}if(geo!==o.geometry)geo.dispose();g.remove(o)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));add(g,new THREE.Mesh(geo,list[0].material),list[0].userData.tag)}}

const panels=[];
for(const id of ids){
  const group=new THREE.Group();
  group.name=id;
  groups[id]=group;
  root.add(group);
}
makeStructure();makeBasins();makeFill();makeFan();makePipes();
for(const id of ids){
  const group=groups[id];
  compact(group);
  group.traverse(o=>{
    if((['casing','basin','frame'].includes(id)&&o.userData.tag==='front') ||
       (id==='louvers'&&o.userData.tag==='right'))panels.push(o);
  });
}
root.userData.setCutaway=on=>panels.forEach(p=>{p.visible=!on});
return root;
};
