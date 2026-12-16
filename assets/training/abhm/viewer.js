'use strict';
const PI=Math.PI, clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n)),mix=(a,b,t)=>a+(b-a)*t,
 dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],plus=(a,b,s=1)=>[a[0]+s*b[0],a[1]+s*b[1],a[2]+s*b[2]],
 norm=a=>Math.hypot(...a), unit=a=>a.map(v=>v/norm(a)), lerp=(a,b,r)=>a.map((v,i)=>mix(v,b[i],r)),zero=()=>[0,0,0],
 fmt=n=>n.toLocaleString('ru-RU').replace(/(?<=\d)(?=(\d{3})+$)/g,' '),
 az0=-.54,el0=.305, rad=PI/180, trunc=(v,n=1)=>+v.toFixed(n),normStr=s=>s.toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();
const byId=id=>document.getElementById(id);
function basis(az,el){
 const a=Math.sin(az),b=Math.cos(az),c=Math.sin(el),d=Math.cos(el);
 return [[b,a,0],[-a*c,b*c,d],[a*d,-b*d,c]];
}
const bbox=()=>[1e9,1e9,1e9,-1e9,-1e9,-1e9];
function bounds(b,x,y,z){
 if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(z<b[2])b[2]=z;
 if(x>b[3])b[3]=x;if(y>b[4])b[4]=y;if(z>b[5])b[5]=z;
}
async function loadGeometry(){
 const file=document.getElementById('geometry').href;
 if(typeof DecompressionStream!=='function')throw Error('Для распаковки модели откройте страницу в новой версии Chrome, Edge, Safari или Firefox.');
 const response=await fetch(file);
 if(!response.ok||!response.body)throw Error('Не удалось загрузить данные. Проверьте соединение и обновите страницу.');
 return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
function buildModel(binary){
 const length=new DataView(binary).getUint32(0,true);
 const info=JSON.parse(new TextDecoder().decode(new Uint8Array(binary,4,length)));
 let offset=4+length;
 const meshes=info.geos.map(([n,k,x,y,z,dx,dy,dz])=>{
   const coords=new Uint16Array(binary,offset,n*3),norms=new Int16Array(binary,offset+n*6,n*3),tri=new Uint16Array(binary,offset+n*12,k);
   offset+=n*12+k*2;
   return {n,k,x,y,z,dx:dx/65535,dy:dy/65535,dz:dz/65535,coords,norms,tri}
 });
 const buf=new ArrayBuffer(info.nV*20),vf=new Float32Array(buf),vs=new Int16Array(buf),idx=new Uint32Array(3*info.nT);
 const nodes=new Map(),roots=[],parts=[],tracks=info.tracks.map(t=>Float32Array.from(t,x=>x*1e-6));
 const addNode=(key,name,parent=null,part=false)=>{
   const nd={key,name,parent,part,kids:[],ids:[],offset:zero(),search:normStr(key+' '+name),level:parent?parent.level+1:0};
   nodes.set(key,nd);(parent?parent.kids:roots).push(nd);return nd;
 };
 for(const key of Object.keys(info.assemblies).sort()){
    addNode(key,info.assemblies[key],key.includes('.')?nodes.get(key.slice(0,-3)):null);
 }
 let v=0,t=0;
 for(const row of info.parts){
   const [key,name,mi,mat,track,X,Y,Z,a,b,c,d,e,f,g,h,l]=row;
   const {n,k,x,y,z,dx,dy,dz,coords:P,norms:N,tri}=meshes[mi], id=parts.length,bb=bbox();
   const par=nodes.get(key),nd=addNode('@'+id,name,par,true);
   const item={id,nd,mat,parent:par,gid:+key.slice(0,2),track,bb,first:t,len:k,va:v,n,delta:zero(),hidden:false,opacity:1,sel:false,alpha:1};
   parts.push(item);nd.obj=item;
   for(let q=nd;q;q=q.parent)q.ids.push(id);
   for(let j=0;j<n;j++){
     let u=P[j]*dx+x,w=P[j+n]*dy+y,r=P[j+n+n]*dz+z;
     const j5=(v+j)*5;
     const A=vf[j5]=a*u+b*w+c*r+X,B=vf[j5+1]=d*u+e*w+f*r+Y,C=vf[j5+2]=g*u+h*w+l*r+Z;
     bounds(bb,A,B,C);
     u=N[j];w=N[j+n];r=N[j+n+n];
     vs[2*j5+6]=clamp(Math.round(a*u+b*w+c*r),-32767,32767);
     vs[2*j5+7]=clamp(Math.round(d*u+e*w+f*r),-32767,32767);
     vs[2*j5+8]=clamp(Math.round(g*u+h*w+l*r),-32767,32767);
     vs[2*j5+9]=id;
   }
   for(let j=0;j<k;j++)idx[t+j]=tri[j]+v;
   v+=n;t+=k;
   item.center=[(bb[3]+bb[0])*.5,(bb[4]+bb[1])*.5,(bb[5]+bb[2])*.5];
   item.half=[(bb[3]-bb[0])*.5,(bb[4]-bb[1])*.5,(bb[5]-bb[2])*.5];item.radius=norm(item.half);
 }
 if(offset!==binary.byteLength||v!==info.nV||t!==3*info.nT)throw Error('Часть геометрии не загрузилась');
 return {nodes,roots,parts,tracks,materials:info.materials,buf,vf,vs,idx}
}
const sectionTypes=[
 {name:'Поперечный',plane:'YZ',n:[1,0,0],dir:-1,p:-1.1315,az:-1.011,el:.26},
 {name:'Продольный',plane:'XZ',n:[0,1,0],dir:-1,p:-.1185,az:-.337,el:.283},
 {name:'Горизонтальный',plane:'XY',n:[0,0,1],dir:1,p:1.1805,az:-.28,el:1.135},
 {name:'Наклонный',plane:'∠',n:[0,0,1],dir:1,p:0,az:-.60,el:.43}
];
class Scene{
 constructor(model){
   Object.assign(this,model);
   this.table=new Float32Array(256*20*3*4);this.revision=0;this.quality=1;this.reset();
   for(const p of this.parts){
     const m=this.materials[p.mat],j=p.id*4+20480;
     // Exact coincidences in the source are resolved in depth space only.
     // The face coordinates, section plane and all assembly offsets are unchanged.
     const name=p.nd.name;
     const seat=name==='Центральная косынка';
     const washer=/^Шайба(?:\.|$)/.test(name)&&p.gid>=4&&p.gid<=7;
     p.depthBias=name==='Проточка'?.000038:washer?.000025:seat?.000021:0;
     this.table.set(m.slice(1,5),j);this.table.set([m[5],m[6],p.depthBias,0],j+20480);
   }
 }
 reset(){
   this.mode='basic';this.stage=0;this.ghost=.18;this.sel=null;
   this.cut=0;this.dir=-1;this.pos=-1.1315;this.tilt=25;this.turn=-32;
   this.az=az0;this.el=el0;this.scale=1;this.target=[0,0,1.55];this.autofit=true;
   for(const nd of this.nodes.values())nd.offset.fill(0);
   for(const p of this.parts){p.sel=false;p.hidden=false;p.opacity=1}
   this.update();
 }
 choose(nd){
   if(this.sel)for(const id of this.sel.ids)this.parts[id].sel=false;
   this.sel=nd;
   if(nd)for(const id of nd.ids)this.parts[id].sel=true;
 }
 update(){
   this.orbit=null;this.revision++;
   let h=0,trans=0,marks=0;
   const j=Math.floor(clamp(this.stage,0,99.999999))*3,k=clamp(this.stage-j/3,0,1),t=this.table;
   const shifts=this.tracks.map(a=>[mix(a[j],a[j+3],k),mix(a[j+1],a[j+4],k),mix(a[j+2],a[j+5],k)]);
   let ground=true;this.depthReach=0;
   for(const p of this.parts){
     const a=shifts[p.track],d=p.delta;
     d[0]=a[0];d[1]=a[1];d[2]=a[2];
     for(let q=p.nd;q;q=q.parent){
        const o=q.offset;d[0]+=o[0];d[1]+=o[1];d[2]+=o[2];
        if(p.gid===1&&(o[0]||o[1]||o[2]))ground=false;
     }
     p.alpha=p.hidden?0:p.opacity;
     if(this.mode==='ghost'&&(p.gid===2||p.gid===3))p.alpha*=p.nd.name.includes('Обечайка вакуумная')?this.ghost:Math.min(1,this.ghost*1.72);
     if(!p.alpha){h++;if(p.gid===1)ground=false}
     else if(p.alpha<.999)trans++;
     if(p.alpha>0){
       if(p.sel)marks++;
       const x=p.center[0]+d[0],y=p.center[1]+d[1],z=p.center[2]+d[2]-1.6;
       this.depthReach=Math.max(this.depthReach,Math.sqrt(x*x+y*y+z*z)+p.radius)
     }
     const m=p.id*4;t[m]=d[0];t[m+1]=d[1];t[m+2]=d[2];t[m+3]=p.sel?-p.alpha:p.alpha;
   }
   this.h=h;this.trans=trans;this.ground=ground;
   this.marked=marks>0&&marks<this.parts.length-h;
   if(!this.marked&&marks>0)for(const id of this.sel.ids)t[id*4+3]=Math.abs(t[id*4+3]);
   this.plane=[0,0,0,-1];
   if(this.mode==='cut'){
     const n=this.cutNormal();this.plane=[...n.map(x=>x*this.dir),-this.pos*this.dir];
   }
 }
 cutNormal(){return this.cut===3?basis(this.turn*rad,this.tilt*rad)[2]:sectionTypes[this.cut].n}
 slice(idx){
   const s=sectionTypes[idx]; this.mode='cut';this.stage=0;this.cut=idx;this.dir=s.dir;this.pos=idx===3?dot(this.cutNormal(),[0,0,1.6]):s.p;
   this.az=s.az;this.el=s.el;this.update();
 }
 range(n,ids=null){
   let lo=1e6,hi=-1e6;
   const a=Math.abs(n[0]),b=Math.abs(n[1]),c=Math.abs(n[2]);
   for(const p of this.parts){
     if(p.hidden||ids&&!ids.has(p.id))continue;
     const u=dot(n,p.center)+dot(n,p.delta),w=a*p.half[0]+b*p.half[1]+c*p.half[2];
     lo=Math.min(lo,u-w);hi=Math.max(hi,u+w);
   }
   return hi>lo?[lo,hi]:[-1,1]
 }
 // Keep the pivot in model space. Compute it from visible geometry only after
 // a geometry/section change, never from the screen projection of the current yaw.
 envelope(){
   if(this.orbit)return this.orbit;
   const box=bbox(),clip=this.mode==='cut',n=this.plane;
   const pts=[];
   const put=(x,y,z)=>{bounds(box,x,y,z);pts.push(x,y,z)};
   for(const p of this.parts){
     if(!p.alpha)continue;
     const b=p.bb,d=p.delta;
     let x0=b[0]+d[0],x1=b[3]+d[0],y0=b[1]+d[1],y1=b[4]+d[1],z0=b[2]+d[2],z1=b[5]+d[2];
     if(clip){
       if(this.cut===0){if(this.dir>0)x1=Math.min(x1,this.pos);else x0=Math.max(x0,this.pos)}
       if(this.cut===1){if(this.dir>0)y1=Math.min(y1,this.pos);else y0=Math.max(y0,this.pos)}
       if(this.cut===2){if(this.dir>0)z1=Math.min(z1,this.pos);else z0=Math.max(z0,this.pos)}
       if(x1<x0||y1<y0||z1<z0)continue;
     }
     if(clip&&this.cut===3){
       // An oblique section adds intersection points on the twelve box edges.
       const pts8=[],distance=[];
       for(let j=0;j<8;j++){
          const a=[j&1?x1:x0,j&2?y1:y0,j&4?z1:z0];
          const da=dot(a,n)+n[3];pts8.push(a);distance.push(da);
          if(da<=0)put(a[0],a[1],a[2]);
          for(const k of [1,2,4])if(j&k){
             const z=j^k,db=distance[z];
             if(da*db<0){const t=da/(da-db),b=pts8[z];put(mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t))}
          }
       }
     }else{
       // Two opposite corners suffice for an axis-aligned box.
       put(x0,y0,z0);put(x1,y1,z1)
     }
   }
   if(!pts.length)return null;
   const xc=(box[0]+box[3])*.5,yc=(box[1]+box[4])*.5;
   let radius=.0003,high=-1e9,low=1e9;
   const tilt=Math.tan(el0);
   const profile=[];
   for(let j=0;j<pts.length;j+=3){
      let dx=Math.abs(pts[j]-xc),dy=Math.abs(pts[j+1]-yc),z0=pts[j+2],z1=z0;
      if(!clip||this.cut!==3){
         j+=3;dx=Math.max(dx,Math.abs(pts[j]-xc));dy=Math.max(dy,Math.abs(pts[j+1]-yc));z1=pts[j+2]
      }
      const reach=Math.hypot(dx,dy);
      radius=Math.max(radius,reach);
      low=Math.min(low,z0-tilt*reach);high=Math.max(high,z1+tilt*reach);
      profile.push(reach,z0,z1);
   }
   const zc=(low+high)*.5,pivot=[xc,yc,zc];
   // Keep only the upper envelope of the radial support function.
   let hull=[];
   const tuples=[];
   for(let i=0;i<profile.length;i+=3)tuples.push([profile[i],Math.max(zc-profile[i+1],profile[i+2]-zc)]);
   tuples.sort((a,b)=>b[0]-a[0]);
   let biggest=-1;
   for(const a of tuples)if(a[1]>biggest){biggest=a[1];hull.push(a)}
   return this.orbit={pivot,radius,hull,vertical:(high-low)*.5*Math.cos(el0)};
 }

 frame(W,H,padding,focus=null,force=false){
   const axes=basis(this.az,this.el),[r,u,v]=axes,n=this.plane;
   const left=padding[0],top=padding[1],rw=Math.max(50,W-left-padding[2]),rh=Math.max(50,H-top-padding[3]);
   if(force&&focus){
     // An explicit close-up stays locked to the selected object's 3D centre.
     const b=bbox();
     for(const id of focus.ids){
       const p=this.parts[id],d=p.delta,bb=p.bb;
       bounds(b,bb[0]+d[0],bb[1]+d[1],bb[2]+d[2]);bounds(b,bb[3]+d[0],bb[4]+d[1],bb[5]+d[2]);
     }
     if(b[0]<=b[3]){
       this.target=[0,1,2].map(j=>(b[j]+b[j+3])*.5);
       const size=axis=>{let support=.0003;
         for(const id of focus.ids){
            const p=this.parts[id];
            const w=Math.abs(dot(axis,p.center)+dot(axis,p.delta)-dot(axis,this.target))+Math.abs(axis[0])*p.half[0]+Math.abs(axis[1])*p.half[1]+Math.abs(axis[2])*p.half[2];
            if(w>support)support=w;
         }
         return 2*support;
       };
       this.scale=clamp(.895*Math.min(rw/size(r),rh/size(u)),3,120000);
     }
   }else if(this.autofit){
     const ob=this.envelope();
     if(ob){
       this.target=ob.pivot.slice();
       // Fixed magnification throughout a turn. Allow extra vertical headroom
       // beyond the control strip for steep angles, without zooming in on end views.
       const base=Math.min(.974*rw/(2*ob.radius),.982*rh/(2*Math.max(.0003,ob.vertical)));
       let reach=.0003;
       const s=Math.abs(Math.sin(this.el)),c=Math.abs(Math.cos(this.el));
       for(const t of ob.hull)reach=Math.max(reach,t[0]*s+t[1]*c);
       const limit=(rh*.5+Math.max(0,Math.min(top,padding[3])*.40))/reach;
       this.scale=clamp(Math.min(base,limit),3,120000)
     }
   }
   const sx=left+rw*.5,sy=top+rh*.5;
   const center=plus(plus(this.target,r,(W/2-sx)/this.scale),u,(sy-H/2)/this.scale);
   const zHalf=Math.max(.001,this.depthReach+.01+Math.abs(dot(v,plus(this.target,[0,0,1.6],-1))));
   return {w:W,h:H,scale:this.scale,axes,center,sx,sy,zHalf,ground:this.ground?this.parts[0].delta[2]:-100,plane:this.plane,section:this.mode==='cut'}
 }
}


const vertexSource=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in uint index;
uniform sampler2D state;
uniform vec3 rhs,topAxis,eye,center;
uniform vec2 zoom;
uniform float zHalf;
uniform vec4 clipper;
uniform int pass;
out vec3 N;
out float section;
flat out vec4 paint;
flat out vec4 params;
flat out int which;
void main(){
 int i=int(index);
 ivec2 uv=ivec2(i%256,i/256);
 vec4 d=texelFetch(state,uv,0);
 bool show=abs(d.w)>.0001 && ((abs(d.w)<.999)==(pass==1));
 if(!show){ gl_Position=vec4(3.,3.,3.,1.);return; }
 vec3 p=point+d.xyz;
 section=dot(p,clipper.xyz)+clipper.w;
 p-=center;
 vec4 surfaceData=texelFetch(state,uv+ivec2(0,40),0);
 gl_Position=vec4(dot(p,rhs)*zoom.x,dot(p,topAxis)*zoom.y,-(dot(p,eye)+surfaceData.z)/zHalf,1.);
 N=normal;
 paint=texelFetch(state,uv+ivec2(0,20),0);
 params=vec4(surfaceData.xy,abs(d.w),step(d.w,-.00001));
 which=i+1+(d.w<0.?8192:0);
}`;
const fragmentSource=`#version 300 es
precision highp float;
precision highp int;
uniform vec3 rhs,topAxis,eye,center;
uniform vec4 clipper;
in vec3 N;
in float section;
flat in vec4 paint;
flat in vec4 params;
flat in int which;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 attrib;
vec2 octa(vec3 v){
 v/=max(dot(abs(v),vec3(1)),.00001);
 v.xy=v.z<0.?(1.-abs(v.yx))*mix(vec2(-1),vec2(1),step(vec2(0),v.xy)):v.xy;
 return v.xy*.5+.5;
}
float panel(float v,float width,float blur){return 1.-smoothstep(width,width+blur,abs(v));}
float pos(float v){return max(v,0.);}
vec3 coat(vec3 n,float variation){
 float mt=paint.w,rough=params.x;
 vec3 c=paint.xyz;
 bool blue=c.r<.018 && c.b>.09 && c.g>.045 && c.g<.195;
 if(blue)c*=vec3(.88,1.12,1.19);
 float nv=clamp(dot(n,eye),0.,1.);
 vec3 R=reflect(-eye,n);
 float h=dot(R,topAxis),a=dot(R,rhs),e=dot(R,eye);
 vec3 key=normalize(eye*.9+vec3(-.25,-.21,1.10)-rhs*.58);
 float diffuse=.305+.22*n.z+.655*pos(dot(n,key))+.25*pos(dot(n,normalize(rhs+.20*eye+vec3(0.,0.,.6))));
 diffuse+=.11*pos(-n.z);
 vec3 sky=mix(vec3(.82,.93,1.05),vec3(1.,.993,.98),.5+.5*n.z);
 // Integrate narrow highlights over the projected normal footprint on
 // bolts, tubes and flanges. Do not spread the silhouette into the background.
 float q=rough*rough+.096*variation;
 float energy=1.-.39*variation;
 float broad=panel(R.z-.88,.033,.08+q*2.85)*smoothstep(-.35,.55,h);
 float strip=panel(h-.19,.021,.055+q*1.52)*smoothstep(-.12,.6,e+.12*a);
 float side=panel(a+.84,.027,.06+1.5*q)*panel(h-.19,.45,.37);
 float edge=panel(a-.94,.013,.04+q)*panel(h,.25,.30);
 float flash=pow(pos(dot(R,normalize(eye-.73*rhs+topAxis*.85))),max(18.,18./(rough+.24*variation)));
 float back=pow(pos(dot(R,normalize(vec3(.26,.26,1.)))),25.-10.*variation);
 float foot=panel(h+.71,.047,.12+q)*smoothstep(-.68,.37,e);
 vec3 specColor=mix(vec3(.034),c,mt*.86+.086);
 float sheen=(.09+.91*pow(1.-nv,4.))*(.4+.6*smoothstep(-.95,.58,R.z));
 float env=.14+.25*R.z+.16*smoothstep(-.15,.66,h);
 float light=env+energy*(.44*broad+.56*strip+.54*side+.78*edge+.31*foot+flash*1.26+back*1.26);
 vec3 color=c*sky*diffuse*(1.025-.49*mt)+specColor*light;
 color+=vec3(.77,.925,1.)*(.19*sheen+.24*pow(broad,2.)+.057*strip+.086*side+.12*edge+.006*foot+.27*back+.48*flash)*(1.-rough)*energy*(blue?.83:1.);
 if(blue){color.r*=.51;color.g*=.998; color.b*=1.02;}
 color+=c*params.y;
 color=pow(max(color,vec3(0.)),vec3(.465));
 color=min(color,vec3(.78))+.22*(1.-exp(-max(vec3(0),color-.78)*4.54545));
 return color;
}
void main(){
 float variation=smoothstep(.04,1.16,length(fwidth(N)));
#ifdef SECTION
 if(section>0.)discard;
#endif
 bool cut=!gl_FrontFacing && dot(clipper.xyz,eye)>.0001;
 vec3 n=normalize(N);
 if(!gl_FrontFacing)n=-n;
 if(cut)n=clipper.xyz;
 vec3 col=cut?vec3(1.,.49,.148):coat(n,variation);
 if(params.w>.5)col=mix(col,vec3(1.,.62,.078),.34);
 float alpha=params.z;
 if(alpha<.999)alpha+=min(.14,1.-alpha)*pow(1.-clamp(dot(n,eye),0.,1.),3.);
 int ident=which+(cut?16384:0);
 albedo=vec4(col,alpha);
 attrib=vec4(octa(vec3(dot(n,rhs),dot(n,topAxis),dot(n,eye))),float(ident%256)/255.,float(ident/256)/255.);
}`;
const quadSource=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(2.*uv-1.,0.,1.);
}`;
const compositeSource=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D image0,attr0,depth0,image1,attr1,depth1;
uniform vec3 rhs,topAxis,eye,center;
uniform vec2 size;
uniform vec4 clipper;
uniform float scale,ground,dpr,zHalf;
uniform int useGhost,outline;
in vec2 uv;
out vec4 outPixel;
vec3 dec(vec2 e){
 e=e*2.-1.;
 vec3 v=vec3(e,1.-abs(e.x)-abs(e.y));
 v.xy-=clamp(-v.z,0.,1.)*mix(vec2(-1.),vec2(1.),step(vec2(0.),v.xy));
 return normalize(v);
}
float visibility(vec3 n,float z){
 // Four fixed, complementary patterns in a 2x2 cell. Together they sample
 // the same disk at every frame. There is no random rotation or temporal history.
 const mat2 stepAngle=mat2(-.737368879,.675490294,-.675490294,-.737368879);
 const vec2 seeds[4]=vec2[4](vec2(1.,0.),vec2(-.210373,.977621),vec2(-.921765,-.387750),vec2(.565541,-.824721));
 ivec2 pix=ivec2(gl_FragCoord.xy);
 int k=(pix.x&1)+((pix.y&1)<<1);
 vec2 d=seeds[k];
 float R=clamp(scale*.172,15.*dpr,58.*dpr);
 float occ=0.,ww=0.;
 for(int i=0;i<14;i++){
   float t=(float(i)+.39)/14.;
   vec2 offset=round((1.38+R*t*t)*d);
   float dz=(z-texture(depth0,uv+offset/size).r)*(2.*zHalf*scale);
   vec3 dif=vec3(offset,dz);
   float len=length(dif);
   float w=1.-smoothstep(.078*R,1.48*R,len);
   float hemi=max(0.,dot(n,dif)/max(.4,len)-.107);
   occ+=hemi*w;
   ww+=1.-smoothstep(.078*R,1.48*R,length(offset));
   d=stepAngle*d;
 }
 return 1.-clamp(occ*1.78/max(ww,1.),0.,.54);
}
vec3 sky(vec3 org){
 vec2 p=uv-.5;
 float vignette=dot(p,p);
 vec3 c=mix(vec3(.962,.977,.987),vec3(.872,.912,.94),min(1.,vignette*1.38+.17*uv.y));
 if(ground>-30.&&eye.z>.005){
   vec3 w=org+eye*((ground-org.z)/eye.z);
   vec2 box=abs(w.xy+vec2(.01,.055));
   vec2 q=box-vec2(1.965,.808);
   float d=length(max(q,0.))+min(0.,max(q.x,q.y));
   float a=length(max(abs(w.xy+vec2(-.05,.05))-vec2(1.69,.55),0.));
   float s=.17*exp(-max(0.,d)*13.)+.125*exp(-a*a*3.1);
   s+=.125*exp(-abs(q.y)*28.)*(1.-smoothstep(-.1,.10,q.x));
   s+=.06*exp(-abs(q.x)*23.)*(1.-smoothstep(-.1,.10,q.y));
   s*=smoothstep(.008,.20,eye.z)*(1.-smoothstep(-.12,.07,dot(clipper,vec4(w,1.))));
   c*=vec3(1.)-s*vec3(1.,.86,.75);
 }
 return c;
}
bool selected(sampler2D a,vec2 xy){return (int(texture(a,xy).a*255.+.5)&32)>0;}
float border(sampler2D a){
 float b=0.;
 for(int i=0;i<8;i++){
   vec2 offset=vec2(cos(float(i)*.7854),sin(float(i)*.7854));
   if(selected(a,uv+offset*1.6*dpr/size))b=1.;
 }
 return b;
}
void main(){
 vec2 screen=(uv-.5)*size/scale;
 vec3 org=center+rhs*screen.x+topAxis*screen.y;
 vec4 al=texture(image0,uv);
 float z=texture(depth0,uv).r;
 vec3 col;
 bool marked=false;
 if(al.a==0.)col=sky(org);
 else{
   vec4 m=texture(attr0,uv);
   vec3 n=dec(m.xy);
   marked=(int(m.w*255.+.5)&32)>0;
   float ao=(int(m.w*255.+.5)&64)>0?1.:visibility(n,z);
   col=al.rgb*mix(vec3(.065,.098,.13),vec3(1.),ao);
 }
 if(useGhost==1 && texture(depth1,uv).r<z){
   vec4 gc=texture(image1,uv);
   col=mix(col,gc.rgb,gc.a);
   marked=marked||selected(attr1,uv);
 }
 if(outline==1 && !marked){
   float b=border(attr0);
   if(useGhost==1)b=max(b,border(attr1));
   col=mix(col,vec3(1.,.59,.05),b*.965);
 }
 outPixel=vec4(col,1.);
}`;


const resolveSource=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
in vec2 uv;
uniform sampler2D picture;
uniform vec2 sourceSize,displaySize;
out vec4 outPixel;
// Integrate the covered area of each source texel across a display pixel.
// Pairing adjacent coefficients lets hardware bilinear interpolation do two
// weights at once. Integer 2x2 and 3x3 cases reduce to exact box filtering.
void kernel(float mid,float ratio,float dim,out vec3 loc,out vec3 weight){
 float width=clamp(ratio,1.,4.);
 float start=mid-width*.5;
 float i=floor(start),f=start-i;
 vec4 v=clamp(vec4(f+width)-vec4(0.,1.,2.,3.),0.,1.);
 v.x-=f;
 float w4=max(0.,f+width-4.);
 weight=vec3(v.x+v.y,v.z+v.w,w4);
 loc=(i+vec3(.5,2.5,4.5)+vec3(v.y/max(weight.x,.00001),v.w/max(weight.y,.00001),0.))/dim;
 weight/=width;
}
void main(){
 vec2 ratio=sourceSize/displaySize;
 vec2 mid=gl_FragCoord.xy*ratio;
 vec3 x,y,wx,wy;
 kernel(mid.x,ratio.x,sourceSize.x,x,wx);
 kernel(mid.y,ratio.y,sourceSize.y,y,wy);
 vec3 c=vec3(0.);
 for(int j=0;j<3;j++){
   if(wy[j]>.00001){
     vec3 line=textureLod(picture,vec2(x.x,y[j]),0.).rgb*wx.x;
     if(wx.y>.00001)line+=textureLod(picture,vec2(x.y,y[j]),0.).rgb*wx.y;
     if(wx.z>.00001)line+=textureLod(picture,vec2(x.z,y[j]),0.).rgb*wx.z;
     c+=line*wy[j];
   }
 }
 outPixel=vec4(c,1.);
}
`;

function gpuView(surface,S,gl){
 const g=gl;
 const shader=(type,source)=>{
   const sh=g.createShader(type);g.shaderSource(sh,source);g.compileShader(sh);
   if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));
   return sh
 };
 function program(vs,fs){
   const p=g.createProgram(),v=shader(g.VERTEX_SHADER,vs),f=shader(g.FRAGMENT_SHADER,fs);
   g.attachShader(p,v);g.attachShader(p,f);g.linkProgram(p);
   if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));
   g.deleteShader(v);g.deleteShader(f);
   const u={};
   for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){
     const name=g.getActiveUniform(p,i).name;u[name]=g.getUniformLocation(p,name)
   }
   return {p,u}
 }
 const solidShader=program(vertexSource,fragmentSource);
 const sectionShader=program(vertexSource,fragmentSource.replace('#version 300 es','#version 300 es\n#define SECTION 1'));
 const post=program(quadSource,compositeSource),resolve=program(quadSource,resolveSource);
 const vao=g.createVertexArray();
 g.bindVertexArray(vao);
 function buffer(type,arr){
    const b=g.createBuffer();g.bindBuffer(type,b);g.bufferData(type,arr,g.STATIC_DRAW);return b
 }
 const verts=buffer(g.ARRAY_BUFFER,new Uint8Array(S.buf));
 g.enableVertexAttribArray(0);g.enableVertexAttribArray(1);g.enableVertexAttribArray(2);
 g.vertexAttribPointer(0,3,g.FLOAT,false,20,0);
 g.vertexAttribPointer(1,3,g.SHORT,true,20,12);
 g.vertexAttribIPointer(2,1,g.UNSIGNED_SHORT,20,18);
 const elems=buffer(g.ELEMENT_ARRAY_BUFFER,S.idx);
 g.bindVertexArray(null);
 function tex(w,h,form,mode,type,data){
   const t=g.createTexture();
   g.bindTexture(g.TEXTURE_2D,t);
   for(const a of [g.TEXTURE_MAG_FILTER,g.TEXTURE_MIN_FILTER])g.texParameteri(g.TEXTURE_2D,a,g.NEAREST);
   for(const a of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,a,g.CLAMP_TO_EDGE);
   g.texImage2D(g.TEXTURE_2D,0,form,w,h,0,mode,type,data);
   return t
 }
 g.activeTexture(g.TEXTURE0+7);
 const state=tex(256,60,g.RGBA32F,g.RGBA,g.FLOAT,S.table);
 const fbs=[null,null];
 let w=0,h=0,ghost=false;
 function dispose(i){
   if(!fbs[i])return;
   for(const t of fbs[i].tx)g.deleteTexture(t);
   g.deleteFramebuffer(fbs[i].fb);fbs[i]=null
 }
 function target(i,W,H){
   g.activeTexture(g.TEXTURE0);
   const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);
   const tx=[tex(W,H,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,null),tex(W,H,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,null),
             tex(W,H,g.DEPTH_COMPONENT24,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null)];
   tx.forEach((t,j)=>g.framebufferTexture2D(g.FRAMEBUFFER,j===2?g.DEPTH_ATTACHMENT:g.COLOR_ATTACHMENT0+j,g.TEXTURE_2D,t,0));
   g.drawBuffers([g.COLOR_ATTACHMENT0,g.COLOR_ATTACHMENT1]);
   if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('Не удалось создать буфер изображения');
   fbs[i]={fb,tx}
 }
 const uniforms=(obj,f)=>{
   const u=obj.u;g.useProgram(obj.p);
   g.uniform3fv(u.rhs,f.axes[0]);g.uniform3fv(u.topAxis,f.axes[1]);g.uniform3fv(u.eye,f.axes[2]);g.uniform3fv(u.center,f.center);if(u.clipper!=null)g.uniform4fv(u.clipper,f.plane);g.uniform1f(u.zHalf,f.zHalf);
 };
 const small=()=>Math.min(innerWidth,innerHeight)<600;
 const maxDim=Math.min(7168,g.getParameter(g.MAX_TEXTURE_SIZE),g.getParameter(g.MAX_RENDERBUFFER_SIZE));
 let displayW=0,displayH=0,antialias=null,seen=-1;
 function makeResolveBuffer(){
   if(antialias){
     g.deleteTexture(antialias.texture);g.deleteFramebuffer(antialias.fb);antialias=null;
   }
   g.activeTexture(g.TEXTURE0+6);
   const texture=tex(w,h,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,null);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
   const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);
   g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,texture,0);
   if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('Не удалось выделить буфер сглаживания');
   antialias={fb,texture};
 }
 function prepare(f,print){
   // Sampling density is a function of display geometry and explicit user
   // preference only. Dragging, animation and idle views take identical paths.
   const density=clamp(devicePixelRatio||1,1,3.5);
   const mobile=small(),level=print?2:S.quality;
   const pixels=(mobile?[2.1,3.75,5.25]:[3.35,6.6,9.7])[level]*1e6;
   const base=Math.min(density,Math.sqrt(pixels/(f.w*f.h)),maxDim/f.w,maxDim/f.h);
   const limit=Math.min(Math.sqrt(pixels/(f.w*f.h)),maxDim/f.w,maxDim/f.h);
   const desired=[Math.max(1.40,base),Math.max(2.5,1.30*base),Math.max(3.75,1.75*base)][level];
   const resolution=Math.min(desired,limit);
   const W=Math.max(2,Math.round(f.w*resolution)),H=Math.max(2,Math.round(f.h*resolution));
   const width=print?W:Math.min(W,Math.max(2,Math.round(f.w*base)));
   const height=print?H:Math.min(H,Math.max(2,Math.round(f.h*base)));
   ghost=S.trans>0;
   if(w!==W||h!==H){
      w=W;h=H;
      dispose(0);dispose(1);makeResolveBuffer();target(0,w,h);
   }
   if(width!==displayW||height!==displayH){
      displayW=width;displayH=height;
      if(surface.width!==width)surface.width=width;
      if(surface.height!==height)surface.height=height;
   }
   if(ghost&&!fbs[1])target(1,w,h);
   return resolution
 }
 function draw(f,print=false){
   const dpr=prepare(f,print);
   if(g.isContextLost())return;
   g.viewport(0,0,w,h);
   if(seen!==S.revision){
     g.activeTexture(g.TEXTURE0+7);g.bindTexture(g.TEXTURE_2D,state);
     g.texSubImage2D(g.TEXTURE_2D,0,0,0,256,20,g.RGBA,g.FLOAT,S.table.subarray(0,20480));seen=S.revision;
   }
   g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.depthFunc(g.LESS);g.depthMask(true);
   g.disable(g.DITHER);g.clearColor(0,0,0,0);
   const geom=f.section?sectionShader:solidShader;
   if(f.section)g.disable(g.CULL_FACE);else g.enable(g.CULL_FACE);
   g.bindVertexArray(vao);uniforms(geom,f);
   g.uniform2f(geom.u.zoom,2*f.scale/f.w,2*f.scale/f.h);g.uniform1i(geom.u.state,7);
   const r=f.axes[0],u=f.axes[1],halfX=.5*f.w/f.scale,halfY=.5*f.h/f.scale,cr=dot(f.center,r),cu=dot(f.center,u);
   const rx=Math.abs(r[0]),ry=Math.abs(r[1]),ux=Math.abs(u[0]),uy=Math.abs(u[1]),uz=Math.abs(u[2]);
   const plane=f.plane,p0=Math.abs(plane[0]),p1=Math.abs(plane[1]),p2=Math.abs(plane[2]);
   for(let j=0;j<(ghost?2:1);j++){
     g.bindFramebuffer(g.FRAMEBUFFER,fbs[j].fb);
     g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform1i(geom.u.pass,j);
     let a=-1,b=0;
     const flush=()=>{if(a>=0)g.drawElements(g.TRIANGLES,b-a,g.UNSIGNED_INT,a*4);a=-1};
     for(const p of S.parts){
       if(!p.alpha||(j===0?p.alpha<.999:p.alpha>=.999))continue;
       // Conservative frustum and section bounds only, without size thresholds.
       const c=p.center,d=p.delta,l=p.half;
       if(f.section&&dot(plane,c)+dot(plane,d)+plane[3]>l[0]*p0+l[1]*p1+l[2]*p2+.00001)continue;
       if(f.scale>300){
         if(Math.abs(dot(r,c)+dot(r,d)-cr)>halfX+l[0]*rx+l[1]*ry+.00001||
            Math.abs(dot(u,c)+dot(u,d)-cu)>halfY+l[0]*ux+l[1]*uy+l[2]*uz+.00001)continue;
       }
       if(a>=0&&p.first-b>3400)flush();
       if(a===-1)a=p.first;
       b=p.first+p.len;
     }
     flush();
   }
   g.bindVertexArray(null);g.disable(g.CULL_FACE);g.disable(g.DEPTH_TEST);
   const direct=(w===displayW&&h===displayH);
   g.bindFramebuffer(g.FRAMEBUFFER,direct?null:antialias.fb);
   uniforms(post,f);
   const t=post.u;
   for(let j=0;j<2;j++){
     const fb=fbs[j&&ghost?1:0];
     for(let k=0;k<3;k++){
        g.activeTexture(g.TEXTURE0+3*j+k);g.bindTexture(g.TEXTURE_2D,fb.tx[k]);g.uniform1i(t[['image','attr','depth'][k]+j],3*j+k)
     }
   }
   g.uniform2f(t.size,w,h);g.uniform1f(t.dpr,dpr);g.uniform1f(t.scale,f.scale*dpr);
   g.uniform1f(t.ground,f.ground);g.uniform1i(t.useGhost,ghost?1:0);g.uniform1i(t.outline,S.marked?1:0);
   g.drawArrays(g.TRIANGLES,0,3);
   if(!direct){
     g.bindFramebuffer(g.FRAMEBUFFER,null);
     g.viewport(0,0,displayW,displayH);g.useProgram(resolve.p);
     g.activeTexture(g.TEXTURE0+6);g.bindTexture(g.TEXTURE_2D,antialias.texture);
     g.uniform1i(resolve.u.picture,6);g.uniform2f(resolve.u.sourceSize,w,h);
     g.uniform2f(resolve.u.displaySize,displayW,displayH);
     g.drawArrays(g.TRIANGLES,0,3);
   }
 }
 const px=new Uint8Array(4);
 function pick(x,y,front=false){
   const i=clamp(Math.floor(w*x),0,w-1),k=clamp(Math.floor(h*(1-y)),0,h-1);
   for(const j of ghost?(front?[1,0]:[0,1]):[0]){
     if(!fbs[j])continue;
     g.bindFramebuffer(g.READ_FRAMEBUFFER,fbs[j].fb);g.readBuffer(g.COLOR_ATTACHMENT1);
     g.readPixels(i,k,1,1,g.RGBA,g.UNSIGNED_BYTE,px);g.bindFramebuffer(g.READ_FRAMEBUFFER,null);
     const a=((px[2]+px[3]*256)&8191)-1;
     if(a>=0)return S.parts[a]
   }
   return null;
 }
 return {draw,pick,gl:true}
}

// The same indexed meshes can also be inspected if a WebGL context is unavailable.

function cpuView(surface,S){
 const ctx=surface.getContext('2d',{alpha:false});
 if(!ctx)throw Error('Для просмотра откройте файл в отдельном окне браузера.');
 const P=S.vf,N=S.vs,T=S.idx,mx=Math.max(...S.parts.map(p=>p.n));
 const X=new Float32Array(mx),Y=new Float32Array(mx),Z=new Float32Array(mx),D=new Float32Array(mx);
 const pal=S.materials.map(m=>[255*Math.pow(m[1],.46),255*Math.pow(m[2],.46),255*Math.pow(m[3],.46),m[4],m[6]]);
 let w,h,pic,rgba,depth,ids,alphaids,ad,ac;
 const temp=document.createElement('canvas'),tmp=temp.getContext('2d',{alpha:false});
 const samples=new Int32Array(mx);
 const normalColors=new Uint32Array(mx);
 let stamp=0;
 const pack=(r,g,b)=>0xff000000|(Math.min(255,b)<<16)|(Math.min(255,g)<<8)|Math.min(255,r);
 function init(W,H,transparent){
    if(w!==W||h!==H){
       w=W;h=H;temp.width=w;temp.height=h;pic=tmp.createImageData(w,h);
       rgba=new Uint32Array(pic.data.buffer);depth=new Float32Array(w*h);ids=new Uint16Array(w*h);ad=ac=alphaids=null
    }
    if(transparent&&!ad){ad=new Float32Array(w*h);ac=new Uint32Array(w*h);alphaids=new Uint16Array(w*h)}
    if(ad){ad.fill(-100);alphaids.fill(0)}
    depth.fill(-100);ids.fill(0)
 }
 function draw(f,print=false){
   const level=print?2:S.quality;
   const dpr=clamp(devicePixelRatio||1,1,3.5);
   const ratio=Math.min([1.2,Math.max(dpr,2),Math.max(dpr,2.7)][level],Math.sqrt([1.65e6,3.2e6,5.1e6][level]/(f.w*f.h)),5900/f.w,5900/f.h);
   init(Math.max(2,Math.round(f.w*ratio)),Math.max(2,Math.round(f.h*ratio)),S.trans);
   const sw=print?w:Math.min(w,Math.round(f.w*dpr)),sh=print?h:Math.min(h,Math.round(f.h*dpr));
   if(surface.width!==sw)surface.width=sw;
   if(surface.height!==sh)surface.height=sh;
   const [R,U,E]=f.axes,scale=f.scale*ratio,cx=w*.5,cy=h*.5,C=f.center,L=f.plane,section=f.section;
   const source=unit(plus(plus([-.2,-.18,.95],E,.98),R,-.48)),dir=dot(L,E)>0;
   const r0=R[0]*scale,r1=R[1]*scale,r2=R[2]*scale,u0=U[0]*-scale,u1=U[1]*-scale,u2=U[2]*-scale;
   const e0=E[0],e1=E[1],e2=E[2];
   for(let y=0;y<h;y++){
     const a=y/h;rgba.fill(pack(230+a*9,239+a*6,245+a*5),y*w,(y+1)*w)
   }
   if(f.ground>-10&&e2>.01){
      for(let y=0;y<h;y++){
        const dy=(cy-y)/scale,z=(f.ground-C[2]-dy*U[2])/e2,x0=C[0]+dy*U[0]+z*e0,y0=C[1]+dy*U[1]+z*e1;
        const x1=(x0*R[0]+y0*R[1]),y1=(x0*U[0]+y0*U[1]);if(Math.abs(y1)>3.4)continue;
        for(let x=0;x<w;x++){
          const dx=(x-cx)/scale,xw=x0+dx*R[0],yw=y0+dx*R[1];if(xw*L[0]+yw*L[1]+f.ground*L[2]+L[3]>0)continue;
          const vx=Math.max(0,Math.abs(xw)-1.9),vy=Math.max(0,Math.abs(yw+.03)-.8);
          const val=Math.max(0,1-1.6*Math.sqrt(vx*vx+vy*vy));if(val>0){
            const s=62*val*val*val;rgba[y*w+x]=pack(230+y/h*9-s,239+y/h*6-s*.87,245+y/h*5-s*.73)
          }
        }
      }
   }
   for(const p of S.parts){
     if(p.alpha<.00001)continue;
     const ghost=p.alpha<.999,buf=ghost?ac:rgba,db=ghost?ad:depth,map=ghost?alphaids:ids;
     const d=p.delta,b=p.center,g=p.half,ox=d[0]-C[0],oy=d[1]-C[1],oz=d[2]-C[2];
     const bx=b[0]+ox,by=b[1]+oy,bz=b[2]+oz;
     const px=bx*r0+by*r1+bz*r2,py=bx*u0+by*u1+bz*u2;
     if(Math.abs(px)>cx+p.radius*scale||Math.abs(py)>cy+p.radius*scale)continue;
     const dist=dot(L,b)+dot(L,d)+L[3],half=Math.abs(L[0])*g[0]+Math.abs(L[1])*g[1]+Math.abs(L[2])*g[2];
     if(dist>half)continue;
     const split=section&&dist>-half,off=dot(d,L)+L[3];
     const base=p.va,n=p.n;
     for(let j=0,k=base*5;j<n;j++,k+=5){
       let a=P[k]+ox,b=P[k+1]+oy,c=P[k+2]+oz;
       X[j]=cx-.5+a*r0+b*r1+c*r2;Y[j]=cy-.5+a*u0+b*u1+c*u2;Z[j]=a*e0+b*e1+c*e2+p.depthBias;
       if(split)D[j]=P[k]*L[0]+P[k+1]*L[1]+P[k+2]*L[2]+off
     }
     const material=pal[p.mat],index=p.id+1,fin=p.first+p.len;
     // Reuse the smooth corner normals of the Blender meshes. A projected
     // face interpolates three prelit samples instead of flashing a flat facet.
     const highlight=S.marked&&p.sel;
     stamp+=2;
     if(stamp>2000000000){samples.fill(0);stamp=2}
     for(let j=p.first;j<fin;j+=3){
       const a=T[j]-base,b=T[j+1]-base,c=T[j+2]-base;
       if(split&&D[a]>0&&D[b]>0&&D[c]>0)continue;
       const xa=X[a],xb=X[b],xc=X[c],ya=Y[a],yb=Y[b],yc=Y[c];
       const abx=xb-xa,aby=yb-ya,acx=xc-xa,acy=yc-ya,den=abx*acy-acx*aby;
       if((!section&&den>=0)||Math.abs(den)<1e-8)continue;
       const lx=Math.max(0,Math.ceil(Math.min(xa,xb,xc))),hx=Math.min(w-1,Math.floor(Math.max(xa,xb,xc)));
       if(lx>hx)continue;
       const ly=Math.max(0,Math.ceil(Math.min(ya,yb,yc))),hy=Math.min(h-1,Math.floor(Math.max(ya,yb,yc)));
       if(ly>hy)continue;
       const back=den>0,s=1/den,du=acy*s,dv=-aby*s,za=Z[a],zu=Z[b]-za,zv=Z[c]-za;
       let color=0,rb=0,gb=0,bb=0,rc=0,gc=0,bc=0,shade=false;
       let ta=a,tb=b,tc=c;
       if(Y[ta]>Y[tb]){let tmp=ta;ta=tb;tb=tmp}
       if(Y[tb]>Y[tc]){let tmp=tb;tb=tc;tc=tmp}
       if(Y[ta]>Y[tb]){let tmp=ta;ta=tb;tb=tmp}
       const x0=X[ta],x1=X[tb],x2=X[tc],y0=Y[ta],y1=Y[tb],y2=Y[tc];
       const rate=(x2-x0)/(y2-y0),left=y0===y1?0:(x1-x0)/(y1-y0),right=y2===y1?0:(x2-x1)/(y2-y1);
       for(let y=ly;y<=hy;y++){
         const A=x0+rate*(y-y0),B=y<y1?x0+left*(y-y0):x1+right*(y-y1);
         const lower=Math.max(lx,Math.ceil(Math.min(A,B)-.0001)),upper=Math.min(hx,Math.floor(Math.max(A,B)+.0001));
         if(upper<lower)continue;
         let u=((lower-xa)*acy-(y-ya)*acx)*s,v=((y-ya)*abx-(lower-xa)*aby)*s;
         for(let x=lower,i=y*w+lower;x<=upper;x++,i++,u+=du,v+=dv){
           if(u<-.00001||v<-.00001||u+v>1.00001)continue;
           const z=za+zu*u+zv*v;
           if(z<=db[i])continue;
           if(split&&D[a]+(D[b]-D[a])*u+(D[c]-D[a])*v>0)continue;
           if(!color){
             const flag=stamp+(back?1:0);
             for(let entry=0;entry<3;entry++){
               const ix=entry===0?a:entry===1?b:c;
               if(samples[ix]===flag)continue;
               const q=(base+ix)*10+6,side=back?-1/32767:1/32767;
               const nx=N[q]*side,ny=N[q+1]*side,up=N[q+2]*side;
               const l=nx*source[0]+ny*source[1]+up*source[2],face=Math.min(1,Math.abs(nx*e0+ny*e1+up*e2));
               const refl=2*face*up-e2;
               const diffuse=.58+.16*up+Math.max(0,l)*.34+.25*material[4]+.08*refl;
               const spec=(.28+.72*material[3])*(74*Math.max(0,1-2.95*Math.abs(refl-.8))+36*Math.max(0,1-5.3*Math.abs(refl-.03))+23*(1-face));
               let red=material[0]*diffuse+spec*.77,green=material[1]*diffuse+spec*.92,blue=material[2]*diffuse+spec;
               if(back&&dir){red=255;green=125;blue=38}
               if(highlight){red=.58*red+107;green=.58*green+63;blue=.58*blue+8}
               normalColors[ix]=pack(red,green,blue);
               samples[ix]=flag
             }
             color=normalColors[a];
             const colB=normalColors[b],colC=normalColors[c];
             shade=color!==colB||color!==colC;
             if(shade){
               rb=(colB&255)-(color&255);rc=(colC&255)-(color&255);
               gb=((colB>>>8)&255)-((color>>>8)&255);gc=((colC>>>8)&255)-((color>>>8)&255);
               bb=((colB>>>16)&255)-((color>>>16)&255);bc=((colC>>>16)&255)-((color>>>16)&255);
             }
           }
           buf[i]=shade?pack((color&255)+rb*u+rc*v+.5,((color>>>8)&255)+gb*u+gc*v+.5,((color>>>16)&255)+bb*u+bc*v+.5):color;db[i]=z;map[i]=index
         }
       }
     }
   }
   for(let k=w*2+2;k<w*h-2*w-2;k++){
     if(ids[k]){
        const z=depth[k]+1.6/scale;
        let cnt=(depth[k-2]>z)+(depth[k+2]>z)+(depth[k-2*w]>z)+(depth[k+2*w]>z);
        if(cnt>0){
          const c=rgba[k],fac=1-.079*cnt;rgba[k]=pack((c&255)*fac,((c>>8)&255)*fac,((c>>16)&255)*fac)
        }
     }
     if(S.trans&&alphaids[k]&&ad[k]>depth[k]){
        const a=S.parts[alphaids[k]-1].alpha,c=ac[k],d=rgba[k];
        rgba[k]=pack(mix(d&255,c&255,a),mix((d>>8)&255,(c>>8)&255,a),mix((d>>16)&255,(c>>16)&255,a))
     }
   }
   if(w===sw&&h===sh)ctx.putImageData(pic,0,0);
   else {
      tmp.putImageData(pic,0,0);
      ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
      ctx.drawImage(temp,0,0,sw,sh)
   }
 }
 function pick(x,y,front=false){
    const j=clamp(Math.floor(y*h),0,h-1)*w+clamp(Math.floor(x*w),0,w-1);
    const id=front?alphaids?.[j]||ids[j]:ids[j]||alphaids?.[j];
    return S.parts[id-1]||null
 }
 return {draw,pick,gl:false}
}


const drawings={
 cube:'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5m-9 5v10',
 layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5',
 explode:'M3 5.5 12 2l9 3.5L12 9z M3 12l9 3.5 9-3.5M3 18l9 3.5 9-3.5 M12 9v2M12 15.5v2',
 section:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10 M2 15l20-6M6 17l1-2m3 4 2-5m3 4 2-6',
 tilt:'M3 17 10 3l11 4-7 14z M2 12h20',
 ghost:'M3 3h12v12H3z M9 9h12v12H9z M9 12l3-3m0 6 3-3',
 reload:'M3 6v5h5M3.3 11a9 9 0 1 1 2.4 7.3',
 camera:'M4 6.5h3l2-3h6l2 3h3c1.1 0 2 .9 2 2V18c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V8.5c0-1.1.9-2 2-2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0z',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M9 9a3 3 0 1 1 4.7 2.5c-1.1.8-1.7 1-1.7 2.5m0 3v.1',
 full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 exit:'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6',
 side:'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM9 4v16m7-11-3 3 3 3',
 search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0zM16 16l5 5',
 eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0z',
 eyeOff:'M3 3l18 18M10 5.2c.7-.1 1.3-.2 2-.2 6.5 0 10 7 10 7s-.9 1.8-2.7 3.6 M6 7c-2.6 2-4 5-4 5s3.5 7 10 7c2.4 0 4.5-1 6-2 M9.8 9.8a3.1 3.1 0 0 0 4.4 4.4',
 half:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M9 12h6',
 fit:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M7 8h10v8H7z',
 focus:'M2 12h4m12 0h4M12 2v4m0 12v4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0z M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0z',
 hand:'M7 13V6a1.6 1.6 0 0 1 3.2 0v4-6a1.6 1.6 0 0 1 3.2 0v6-5a1.6 1.6 0 0 1 3.2 0v6-3a1.6 1.6 0 0 1 3.2 0v7c0 4-2.4 7-6.8 7-3 0-5-1.2-6.5-3l-4-5a1.7 1.7 0 0 1 2.3-2.4L7 14z',
 move:'M2 12h20M12 2v20M9 5l3-3 3 3M5 9l-3 3 3 3m14-6 3 3-3 3M9 19l3 3 3-3',
 view:'M3 7l8-5 10 4v11l-8 5-10-4z M3 7l10 4 8-5m-8 5v11',
 rotate:'M5 8C1 10 1 14 5 16s10 2.5 14 0 4-6 0-8M2 7l4 1-1 4M12 3v18',
 tag:'M2 3h10l10 10-9 9L2 11zM8 7a1 1 0 1 1-2 0 1 1 0 1 1 2 0z',
 mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0z M12 6v4',
 solo:'M12 3 4 7.5v9L12 21l8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9 M3 5V2h3m12 0h3v3M3 19v3h3m12 0h3v-3',
 flip:'M3 8h18l-4-4M21 16H3l4 4',
 play:'M6 4l13 8-13 8z',pause:'M8 5v14m8-14v14',end:'M4 5l11 7-11 7zM19 5v14',prev:'M20 5 9 12l11 7zM5 5v14',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',up:'M6 15l6-6 6 6',right:'M9 6l6 6-6 6',x:'M5 5l14 14m0-14L5 19',dot:'M12 5l7 7-7 7-7-7z'
};
function icon(k){return '<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="'+drawings[k]+'"/></svg>'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const descriptions=[
'',
'Лонжероны и траверсы образуют раму. Два ложемента поддерживают нижний корпус.',
'В корпусе низкого давления находятся испаритель и абсорбер.',
'В корпусе высокого давления находятся генератор и конденсатор.',
'Вода-хладагент испаряется под вакуумом и отбирает тепло у воды внутри 208 трубок.',
'Раствор бромида лития поглощает пар из испарителя. Оборотная вода в 208 трубках отводит выделившееся тепло.',
'Горячая вода проходит по 112 трубкам. Часть воды из раствора испаряется, и концентрация бромида лития растёт.',
'Водяной пар отдаёт тепло оборотной воде и конденсируется на поверхности 112 трубок.',
'Три пары патрубков для охлаждаемой, оборотной и греющей воды.',
'Соединяет водяные камеры абсорбера и конденсатора.',
'Подаёт воду из поддона испарителя к системе орошения трубного пучка.',
'Подаёт разбавленный раствор из абсорбера в генератор через теплообменник.',
'Горячий концентрированный раствор подогревает разбавленный раствор на пути к генератору.',
'Водяной контур хладагента включает отвод конденсата, дроссель и линию рециркуляции.',
'Две линии связывают генератор и абсорбер. По ним проходят разбавленный и концентрированный растворы.',
'Отводит из машины газы, которые не конденсируются вместе с водяным паром.',
'Смотровые окна, уровнемеры, вакуумметры и преобразователи для контроля параметров машины.',
'Откройте подузел «Дверь и пульт» и скройте его, чтобы рассмотреть аппаратуру внутри шкафа.',
'Силовые кабели и сигнальные линии датчиков.',
'Фасадная и паспортная таблички демонстрационной модели.'
];
const views=[['Общий вид',az0,el0],['Спереди',0,0],['Слева',-PI/2,0],['Справа',PI/2,0],['Сзади',PI,0],['Сверху',0,PI/2],['Снизу',0,-PI/2]];
const actionKeys=[['Home','Вписать модель в окно'],['F','Приблизить выбранный объект'],['H','Скрыть или вернуть выбранное'],['I','Изолировать или показать все объекты'],['G','Сдвинуть выбранный объект'],['Esc','Выйти из сдвига или снять выделение'],['R','Восстановить начальное состояние']];
function handlers(S,renderer,canvas){
 const $=byId,$a=s=>Array.from(document.querySelectorAll(s)),el=document.querySelector('main');
 const ws=$('workspace'),tree=$('list'),drawer=matchMedia('(max-width:900px)'),coarse=matchMedia('(pointer:coarse)');
 const on=(id,fn)=>$(id).addEventListener('click',fn);
 const toggle=(id,yes)=>{$(id).classList.toggle('active',!!yes);$(id).setAttribute('aria-pressed',String(!!yes))};
 let open=new Set(),searchLimit=160,move=false,pan=false,labels=false,spin=false,playing=false,going=1,request=0,toastTimer,tipTimer,last=0;
 let frame=null,iso=null,pointers=new Map(),gesture=null,dragged=false,down=null,prevHit=null,prevTime=0;
 const displayName=nd=>nd.part?nd.name.replace(/\.(\d{3})$/,' · $1'):nd.name;
 function notify(message){
   clearTimeout(toastTimer);$('toast').hidden=false;$('toast').textContent=message;
   toastTimer=setTimeout(()=>$('toast').hidden=true,2400)
 }
 function slider(id,val){
   const b=$(id);if(val!==undefined)b.value=val;
   b.style.setProperty('--range',(100*(+b.value-+b.min)/(+b.max-+b.min||1))+'%');
 }
 function input(id,fn){$(id).addEventListener('input',e=>{slider(id);fn(+e.target.value)})}
 function queue(){
   if(!request)request=requestAnimationFrame(loop)
 }
 function stop(){
   spin=false;playing=false;toggle('spin',false);playLabel();last=0;
 }
 function playLabel(){
   $('play').innerHTML=icon(playing?'pause':'play');$('play').title=playing?'Пауза':S.stage>=99.99?'Собрать':'Разобрать';
   $('end').innerHTML=icon(S.stage>=99.99?'prev':'end');$('end').title=S.stage>=99.99?'Собрать':'Полная разборка';
   $('end').setAttribute('aria-label',$('end').title)
 }
 function loop(now){
   request=0;
   const dt=last?Math.min(.18,(now-last)/1000):0;last=now;
   if(playing){
     S.stage=clamp(S.stage+going*dt*20,0,100);
     if((S.stage===100&&going>0)||(S.stage===0&&going<0)){playing=false;playLabel()}
     S.update();spreadLabel()
   }
   if(spin)S.az+=dt*.26;
   render();
   if(spin||playing)queue()
 }
 function padding(){
   const w=ws.clientWidth,h=ws.clientHeight,phone=w<=600,sm=innerHeight<=535;
   let t=$('modes').offsetTop+$('modes').offsetHeight+(sm?4:11);
   const b=h-$('bottom').offsetTop+(sm?3:10),side=innerWidth<=735?9:Math.min(89,w*.086);
   if(phone&&!sm&&h>450)t+=36;
   const l=labels?Math.min(178,w*.16):w>=740?44:phone?8:16;
   return [l,t,Math.max(side,l),b]
 }
 function render(print=false){
   if(!ws.clientWidth||!ws.clientHeight)return;
   frame=S.frame(ws.clientWidth,ws.clientHeight,padding());
   try{renderer.draw(frame,print)}
   catch(error){
      if(print||S.quality===0||!renderer.gl)throw error;
      S.quality=0;qualityStatus();renderer.draw(frame,false);
      notify('Не хватило видеопамяти. Включено стандартное качество.')
   }
   orient(frame);mark(frame);
   const blk=S.h===S.parts.length||S.mode==='cut'&&!S.parts.some(p=>p.alpha&&dot(frame.plane,p.center)+dot(frame.plane,p.delta)+frame.plane[3]<p.radius);
   $('blank').hidden=!blk
 }
 function changed(){S.update();queue()}
 function fit(nd=null){
    if(nd){
      S.frame(ws.clientWidth,ws.clientHeight,padding(),nd,true);S.autofit=false
    }else S.autofit=true;
    queue()
 }
 function pose(i){
    stop();const view=views[i];S.az=view[1];S.el=view[2];$('poseName').textContent=view[0];closePoses();fit()
 }
 function orient(f){
   const ax=$('axes'),cols=['#d05d4f','#1f997c','#3076be'],map=[[2,3],[1,4],[6,5]];
   let h='',arr=[];
   for(let j=0;j<3;j++){
    for(let s=-1;s<2;s+=2){
     const x=54+s*f.axes[0][j]*37,y=54-s*f.axes[1][j]*37,z=s*f.axes[2][j];
     const k=map[j][s>0?1:0];
     let a='<line x1="54" y1="54" x2="'+x+'" y2="'+y+'" stroke="'+cols[j]+'" stroke-width="'+(s>0?1.8:1.2)+'" opacity="'+(s>0?.95:.38)+'"/>';
     a+='<g data-axis="'+k+'"><title>'+views[k][0]+'</title><circle cx="'+x+'" cy="'+y+'" r="'+(s>0?10:4.7)+'" fill="'+(s>0?cols[j]:'#f9fbfc')+'" stroke="'+cols[j]+'" stroke-width="1"/>';
     if(s>0)a+='<text x="'+x+'" y="'+(y+.6)+'" text-anchor="middle" dominant-baseline="middle">'+('XYZ'[j])+'</text>';
     arr.push([z,a+'</g>'])
    }
   }
   ax.innerHTML=arr.sort((a,b)=>a[0]-b[0]).map(a=>a[1]).join('')
 }
 $('axes').addEventListener('click',e=>{const g=e.target.closest('[data-axis]');if(g)pose(+g.dataset.axis)});
 const markCtx=document.createElement('canvas').getContext('2d');
 function mark(f){
   const box=$('markers');if(!labels){if(box.firstChild)box.innerHTML='';return}
   const [r,u]=f.axes,items=[[],[]],cell=f.w<610?24:29,sm=f.w<610;
   const inside=S.mode==='ghost'||S.mode==='cut'||S.stage>18||!S.parts[150].alpha||!S.parts[185].alpha;
   const anchors=inside?[
     ['07','Конденсатор',1786,[-.65,0,2.77],0],['06','Генератор',1425,[.24,0,2.34],1],
     ['04','Испаритель',308,[-.57,-.31,1.10],0],['05','Абсорбер',846,[.37,.32,1.13],1]]:
     [['03','Корпус ВД',185,[-.88,-.48,2.85],0],['02','Корпус НД',150,[-1.23,-.68,1.27],0],
      ['16.08','Вакуумметры',3923,[-.33,-.83,1.69],1],['09','Перемычка',2224,[-2.52,.316,2.30],0]];
   if(!sm||!inside)anchors.push(['17','Шкаф управления',4636,[1.34,-1.06,1.63],1],['10','Насос хладагента',2289,[-1.18,-.78,.40],0]);
   if(!sm)anchors.push(['12','Теплообменник',2549,[.348,-.985,.57],1],['11','Насос раствора',2429,[-.38,-.8,.398],0]);
   const t=padding()[1]+10,b=f.h-padding()[3]-10;
   if(b-t<cell){box.innerHTML='';return}
   markCtx.font='700 '+(sm?10:12)+'px Inter, Arial';
   for(let [key,str,id,p,side] of anchors){
     const obj=S.parts[id];if(!obj.alpha)continue;
     p=plus(p,obj.delta);
     if(S.mode==='cut'){
       const diff=dot(p,S.plane)+S.plane[3];
       if(S.cut===0&&['04','05','06','07'].includes(key))p[0]=clamp(S.pos,-1.88,1.88);
       if(dot(p,S.plane)+S.plane[3]>.0001)continue;
     }
     p=plus(p,f.center,-1);
     let x=f.w/2+dot(r,p)*f.scale,y=f.h/2-dot(u,p)*f.scale;
     if(x<0||x>f.w||y<0||y>f.h)continue;
     if(S.mode!=='cut'&&Math.cos(S.az)<-.25)side=1-side;
     const w=markCtx.measureText(str).width+18;
     items[side].push({x,y,key,str,w})
   }
   let h='';
   for(let k=0;k<2;k++){
     const a=items[k].sort((a,b)=>a.y-b.y).slice(0,Math.floor((b-t)/cell)+1);
     let prev=t-cell;
     a.forEach(({x,y,key,str,w},i)=>{
        let Y=clamp(y,prev+cell,b-(a.length-1-i)*cell);prev=Y;
        const X=k===0?(sm?9:20):f.w-w-(sm?9:70),end=X+(k===0?w:0),c=S.sel?.key===key?'#dc8307':'#087b94';
        h+='<path d="M'+end+' '+Y+' L'+(end+(k? -11:11))+' '+Y+' L'+x+' '+y+'" stroke="'+c+'" stroke-width="1.25" fill="none"/><circle cx="'+x+'" cy="'+y+'" r="3.5" fill="'+c+'" stroke="white" stroke-width="1.4"/>';
        h+='<g data-ref="'+key+'"><rect x="'+X+'" y="'+(Y-(cell-4)*.5)+'" width="'+w+'" height="'+(cell-4)+'" rx="6" fill="white" stroke="#bfd3dd" fill-opacity="0.95"/><text x="'+(X+9)+'" y="'+(Y+.5)+'" dominant-baseline="middle">'+str+'</text></g>'
     })
   }
   box.innerHTML=h
 }
 $('markers').onclick=e=>{const g=e.target.closest('[data-ref]');if(g)select(S.nodes.get(g.dataset.ref),true)};
 const cnt=(n,a='объект',b='объекта',c='объектов')=>fmt(n)+' '+((n%100>=11&&n%100<=14)?c:n%10===1?a:n%10>1&&n%10<5?b:c);
 function showPanel(opened=true){
   if(drawer.matches){el.classList.toggle('drawer',opened);el.classList.remove('closed')}
   else{el.classList.toggle('closed',!opened);el.classList.remove('drawer')}
   queue()
 }
 on('panelOn',()=>showPanel(true));on('panelOff',()=>showPanel(false));on('backdrop',()=>showPanel(false));
 function panelList(findSel=false){
    const val=normStr($('find').value),qs=val.split(' '),rows=[],old=tree.scrollTop;
    $('clear').hidden=!val;$('slash').hidden=!!val;
    let matches=0;
    const matchesNode=nd=>qs.every(word=>nd.search.includes(word));
    const treeRows=(nd)=>{
      let k=rows.length,isMatch=!!val&&matchesNode(nd);
      if(isMatch)matches++;
      rows.push(nd);
      if(!nd.part&&(open.has(nd.key)||val))for(const ch of nd.kids)treeRows(ch);
      if(val&&!isMatch&&rows.length===k+1)rows.pop()
    };
    S.roots.forEach(treeRows);
    let html=val?'<div class="listinfo">'+(matches?'Найдено объектов — '+fmt(matches):'Совпадений нет. Введите название, например «насос», или номер узла.')+'</div>':'';
    const list=val?rows.slice(0,searchLimit):rows;
    for(const nd of list){
       const expanded=val||open.has(nd.key),count=nd.ids.reduce((s,j)=>s+(!S.parts[j].hidden?1:0),0),some=count>0&&count<nd.ids.length;
       const name=esc(displayName(nd)),key=nd.key,info=nd.part?name:key+' · '+name,show=count?'Скрыть':'Показать';
       html+='<div class="row '+(nd.level?'sub':'primary')+(expanded?' open':'')+(nd===S.sel?' on':'')+(!count?' off':'')+'" style="--level:'+nd.level+'" data-key="'+key+'" title="'+info+'">';
       html+=nd.part?'<span class="leaf">'+icon('dot')+'</span>':'<button class="expand" aria-label="'+(expanded?'Свернуть ':'Раскрыть ')+name+'" aria-expanded="'+!!expanded+'">'+icon('right')+'</button>';
       html+='<button class="select">'+(nd.part?'':'<small>'+key+'</small>')+'<span>'+name+'</span></button>';
       html+='<button class="eye'+(some?' mixed':'')+'" aria-label="'+show+' '+name+'" title="'+show+'">'+icon(some?'half':count?'eye':'eyeOff')+'</button></div>'
    }
    if(val&&rows.length>list.length)html+='<button class="moreRows">Показать ещё</button>';
    tree.innerHTML=html;tree.scrollTop=old;
    if(findSel&&S.sel)tree.querySelector('.row.on')?.scrollIntoView({block:'nearest'});
    $('counts').textContent=S.h?'Видно '+fmt(S.parts.length-S.h)+' из '+fmt(S.parts.length):cnt(S.parts.length);
    $('reveal').disabled=!S.h&&!S.trans
 }
 $('find').oninput=()=>{tree.scrollTop=0;searchLimit=160;panelList()};
 on('clear',()=>{$('find').value='';panelList();$('find').focus()});
 tree.addEventListener('click',e=>{
    if(e.target.closest('.moreRows')){searchLimit+=200;panelList();return}
    const row=e.target.closest('.row');if(!row)return;
    const nd=S.nodes.get(row.dataset.key);
    if(e.target.closest('.eye')){visibility(nd);return}
    if(e.target.closest('.expand')){
       if($('find').value){$('find').value='';for(let p=nd;p;p=p.parent)open.add(p.key);panelList();tree.querySelector('[data-key="'+nd.key+'"]')?.scrollIntoView({block:'center'});return}
       if(open.has(nd.key))open.delete(nd.key);else open.add(nd.key);panelList();return
    }
    select(nd,false)
 });
 function select(nd,locate=false){
    stop();
    if(move&&nd!==S.sel)setMove(false);
    clearTimeout(toastTimer);$('toast').hidden=true;
    S.choose(nd);el.classList.toggle('selected',!!nd);
    if(nd){
       if(locate){
          $('find').value='';for(let a=nd.parent;a;a=a.parent)open.add(a.key)
       }
       if(drawer.matches){showPanel(false);$('find').blur()}
       else if(el.classList.contains('closed'))showPanel(true)
    }
    changed();inspect();panelList(locate);
    if(nd&&S.mode==='basic'&&[4,5,6,7].includes(+nd.key.slice(0,2))&&!S.h&&S.parts[150].alpha===1&&S.parts[185].alpha===1){
      notify('Узел внутри корпуса. Нажмите «Изолировать» или «Прозрачность».')
    }
 }
 function rootOf(nd){while(nd.parent)nd=nd.parent;return nd}
 function inspect(){
   const nd=S.sel;$('inspector').hidden=!nd;if(!nd)return;
   const n=nd.ids.length,key=nd.part?nd.parent.key:nd.key;
   $('kind').textContent=(nd.part?'Деталь':nd.parent?'Подузел '+key:'Узел '+key)+(nd.part?'  ·  '+key:'  /  '+cnt(n));
   $('partName').textContent=displayName(nd);
   let path=[];
   for(let p=nd.parent;p;p=p.parent)path.unshift('<button data-nd="'+p.key+'">'+esc(p.name)+'</button>');
   $('path').innerHTML=path.join('<span>›</span>');
   $('partInfo').textContent=nd.part?S.materials[nd.obj.mat][0]:!nd.parent?descriptions[+nd.key]:nd.name==='Теплообменные трубки'?fmt(n)+' полых трубок':nd.kids.some(d=>!d.part)?'В составе есть вложенные узлы.':'';
   const hidden=nd.ids.every(j=>S.parts[j].hidden),only=iso?.node===nd;
   $('hide').innerHTML=icon(hidden?'eye':'eyeOff')+'<span>'+(hidden?'Показать':'Скрыть')+'</span>';
   $('isolate').innerHTML=icon(only?'layers':'solo')+'<span>'+(only?'Вернуть всё':'Изолировать')+'</span>';toggle('isolate',only);
   const opacity=100-Math.round(100*S.parts[nd.ids[0]].opacity);slider('opacity',opacity);
   $('transPct').textContent=nd.ids.every(j=>Math.abs(S.parts[j].opacity-S.parts[nd.ids[0]].opacity)<.001)?opacity+'%':'Разная';
   shifts();
 }
 $('path').onclick=e=>{const a=e.target.closest('[data-nd]');if(a)select(S.nodes.get(a.dataset.nd),true)};
 function visibility(nd){
   if(!nd)return;
   const show=nd.ids.every(j=>S.parts[j].hidden);
   nd.ids.forEach(j=>S.parts[j].hidden=!show);
   if(show&&S.autofit===false)fit();
   changed();inspect();panelList()
 }
 function showAll(clearTrans=false){
   for(const p of S.parts){p.hidden=false;if(clearTrans)p.opacity=1}
   if(clearTrans&&S.mode==='ghost'){S.mode='basic';modes()}
   iso=null;changed();fit();inspect();panelList()
 }
 function isolate(){
   const nd=S.sel;if(!nd)return;
   clearTimeout(toastTimer);$('toast').hidden=true;stop();setMove(false);
   if(iso?.node===nd){
     const prev=iso;
     S.parts.forEach((p,i)=>{p.hidden=prev.hidden[i];p.opacity=prev.opac[i]});
     S.az=prev.az;S.el=prev.el;S.mode=prev.mode;S.stage=prev.stage;
     iso=null;$('poseName').textContent=prev.caption;modes();changed();fit();inspect();panelList();return
   }
   if(!iso)iso={node:nd,caption:$('poseName').textContent,hidden:S.parts.map(p=>p.hidden),opac:S.parts.map(p=>p.opacity),az:S.az,el:S.el,stage:S.stage,mode:S.mode};
   iso.node=nd;
   for(const p of S.parts){p.hidden=!p.sel;if(p.sel)p.opacity=1}
   S.mode='basic';S.stage=0;S.az=az0;S.el=el0;
   if(nd.key.startsWith('17')||nd.key==='16.08'){S.az=-.18;S.el=.105}
   if(nd.key==='17.06.01'){S.az=0;S.el=0}
   $('poseName').textContent='Общий вид';
   modes();changed();fit();inspect();panelList();
 }
 function focus(){
   if(!S.sel)return;
   stop();
   for(const i of S.sel.ids)S.parts[i].hidden=false;
   const gid=+rootOf(S.sel).key;
   if(gid>=4&&gid<=7&&S.mode==='basic'&&S.parts[gid<6?150:185].alpha>=.999){S.mode='ghost';modes()}
   changed();fit(S.sel);inspect();panelList()
 }
 function setMove(to){
    move=to&&!!S.sel;toggle('move',move);$('positions').hidden=!move;
    if(move){pan=false;toggle('pan',false);stop()}
    canvas.classList.toggle('moving',move);canvas.classList.toggle('panning',pan);
    queue()
 }
 function shifts(){if(S.sel)['mx','my','mz'].forEach((id,j)=>$(id).value=trunc(S.sel.offset[j]*1000))}
 ['mx','my','mz'].forEach((id,j)=>$(id).onchange=e=>{
   if(!S.sel)return;
   S.sel.offset[j]=clamp(+e.target.value||0,-10000,10000)/1000;shifts();changed()
 });
 on('zero',()=>{if(S.sel){S.sel.offset.fill(0);shifts();changed();fit()}});
 on('move',()=>setMove(!move));on('isolate',isolate);on('hide',()=>visibility(S.sel));on('focus',focus);
 on('unpick',()=>select(null));on('reveal',()=>showAll(true));
 input('opacity',v=>{if(S.sel){S.sel.ids.forEach(i=>S.parts[i].opacity=1-v/100);$('transPct').textContent=v+'%';changed();$('reveal').disabled=!S.trans&&!S.h}});
 function spreadLabel(){
   slider('spread',S.stage);$('percent').textContent=Math.round(S.stage)+'%';
 }
 function cutLabels(){
   const i=S.cut;
   $('axis').textContent=['X','Y','Z','D'][i];
   const [lo,hi]=S.range(S.cutNormal());
   const range=$('slicePos');range.min=Math.floor(lo*1000);range.max=Math.ceil(hi*1000);
   S.pos=clamp(S.pos,lo,hi);
   slider('slicePos',S.pos*1000);$('at').value=trunc(S.pos*1000);
   $('angles').hidden=i!==3;
   slider('turn',S.turn);slider('tilt',S.tilt);
   $('turnval').textContent=S.turn+'°';$('tiltval').textContent=S.tilt+'°';
   for(const a of $a('[data-slice]')){
     const q=+a.dataset.slice===i;a.classList.toggle('active',q);a.setAttribute('aria-pressed',String(q))
   }
 }
 function modes(){
   for(const b of $a('[data-mode]')){
     const active=b.dataset.mode===S.mode;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))
   }
   $('adjust').hidden=S.mode==='basic';$('disasm').hidden=S.mode!=='explode';
   $('sectionbox').hidden=S.mode!=='cut';$('shells').hidden=S.mode!=='ghost';
   if(S.mode==='cut')cutLabels();spreadLabel();playLabel();
   slider('hullOpacity',trunc(100*(1-S.ghost),0));$('hullPct').textContent=$('hullOpacity').value+'%';
 }
 function setMode(name){
    stop();setMove(false);closePoses();
    if(iso){
       const old=iso;iso=null;
       S.parts.forEach((p,i)=>{p.hidden=old.hidden[i];p.opacity=old.opac[i]})
    }
    const before=S.mode;
    S.mode=name;S.stage=0;S.autofit=true;
    if(name==='cut')S.slice(0);
    else if(name==='explode'){S.az=-.425;S.el=.40;going=1;playing=true;last=0}
    else if(before==='cut'||before==='explode'||name==='basic'){S.az=az0;S.el=el0}
    if(name==='ghost'&&S.ghost>=.99)S.ghost=.18;
    $('poseName').textContent=name==='cut'?'Поперёк':'Общий вид';
    modes();changed();inspect();panelList()
 }
 for(const b of $a('[data-mode]'))b.onclick=()=>setMode(b.dataset.mode);
 for(const b of $a('[data-slice]'))b.onclick=()=>{
    stop();S.slice(+b.dataset.slice);$('poseName').textContent=b.querySelector('span').textContent;
    cutLabels();changed();fit()
 };
 function changeSection(v){S.autofit=false;S.pos=v*.001;$('at').value=trunc(v);changed()}
 input('slicePos',changeSection);
 $('at').onchange=e=>{let v=clamp(+e.target.value||0,+$('slicePos').min,+$('slicePos').max);slider('slicePos',v);changeSection(v)};
 function tilt(which,val){
    const ref=[0,0,1.56],offset=S.pos-dot(S.cutNormal(),ref);S[which]=val;S.pos=dot(S.cutNormal(),ref)+offset;
    cutLabels();changed()
 }
 input('turn',v=>tilt('turn',v));input('tilt',v=>tilt('tilt',v));
 on('flip',()=>{
    stop();S.dir*=-1;
    const n=S.cutNormal(),v=basis(S.az,S.el)[2],b=plus(v,n,-2*dot(n,v));
    S.az=Math.atan2(b[0],-b[1]);S.el=Math.asin(clamp(b[2],-1,1));
    S.autofit=true;changed()
 });
 input('hullOpacity',v=>{S.ghost=1-v*.01;$('hullPct').textContent=v+'%';changed();$('reveal').disabled=!S.trans&&!S.h});
 input('spread',v=>{stop();S.stage=v;S.autofit=true;spreadLabel();playLabel();changed()});
 on('play',()=>{
    if(playing){stop();queue();return}
    if(S.stage>=99.99)going=-1;if(S.stage<=.01)going=1;
    playing=true;last=0;S.autofit=true;playLabel();queue()
 });
 on('end',()=>{stop();S.stage=S.stage>=99.99?0:100;going=S.stage>0?-1:1;S.autofit=true;playLabel();spreadLabel();changed()});
 on('names',()=>{labels=!labels;toggle('names',labels);queue()});
 on('spin',()=>{spin=!spin;last=0;toggle('spin',spin);if(spin)$('poseName').textContent='Ракурс';queue()});
 on('fit',()=>{stop();fit()});
 on('pan',()=>{pan=!pan;setMove(false);toggle('pan',pan);canvas.classList.toggle('panning',pan)});
 function closePoses(){$('poses').hidden=true;$('posebtn').setAttribute('aria-expanded','false')}
 $('poses').innerHTML=views.map((v,i)=>'<button data-view="'+i+'">'+v[0]+'</button>').join('');
 $('poses').onclick=e=>{const b=e.target.closest('[data-view]');if(b)pose(+b.dataset.view)};
 on('posebtn',()=>{$('poses').hidden=!$('poses').hidden;$('posebtn').setAttribute('aria-expanded',String(!$('poses').hidden))});
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.views'))closePoses()});
 function graphics(opened){
   $('graphicPanel').hidden=!opened;
   $('graphicBtn').setAttribute('aria-expanded',String(opened))
 }
 function qualityStatus(){
   $('qualityTag').textContent=['SD','HD','HQ'][S.quality];
   const options=$a('[data-quality]');
   for(const b of options)b.setAttribute('aria-pressed',String(S.quality===+b.dataset.quality));
   const label=options[S.quality].querySelector('b').textContent;
   $('graphicBtn').title='Качество графики · '+label;
   $('graphicBtn').setAttribute('aria-label','Качество графики · '+label)
 }
 on('graphicBtn',()=>graphics($('graphicPanel').hidden));
 on('graphicClose',()=>{graphics(false);$('graphicBtn').focus()});
 for(const b of $a('[data-quality]'))b.onclick=()=>{
   S.quality=+b.dataset.quality;qualityStatus();graphics(false);queue()
 };
 document.addEventListener('pointerdown',e=>{if(!$('graphicPanel').hidden&&!e.target.closest('#graphicPicker'))graphics(false)});
 qualityStatus();
 function restart(){
   stop();pan=false;setMove(false);labels=false;iso=null;toggle('names',false);toggle('pan',false);
   S.reset();open.clear();$('find').value='';$('poseName').textContent='Общий вид';$('toast').hidden=true;
   tree.scrollTop=0;el.classList.remove('selected','drawer');inspect();modes();panelList();queue()
 }
 on('restart',restart);on('showEmpty',restart);
 $('keys').innerHTML=actionKeys.map(([a,b])=>'<kbd>'+a+'</kbd><span>'+b+'</span>').join('');
 on('guide',()=>{stop();$('manual').showModal()});
 on('dismiss',()=>$('manual').close());
 $('manual').addEventListener('click',e=>{if(e.target===$('manual')&&e.target.getBoundingClientRect){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close()}});
 if(!document.fullscreenEnabled)$('full').hidden=true;
 on('full',async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
   catch(_){notify('Полноэкранный режим недоступен в этом окне')}
 });
 document.addEventListener('fullscreenchange',()=>{$('full').innerHTML=icon(document.fullscreenElement?'exit':'full');$('full').title=document.fullscreenElement?'Свернуть':'На весь экран';queue()});
 on('capture',async()=>{
    stop();$('capture').disabled=true;
    try{
       render(true);
       const c=document.createElement('canvas'),s=Math.min(1,3200/Math.max(canvas.width,canvas.height));
       c.width=Math.floor(canvas.width*s);c.height=Math.floor(canvas.height*s);
       const ctx=c.getContext('2d');ctx.drawImage(canvas,0,0,c.width,c.height);
       if(labels){
          const xml='<svg xmlns="http://www.w3.org/2000/svg" width="'+c.width+'" height="'+c.height+'" viewBox="0 0 '+frame.w+' '+frame.h+'"><style>text{font:bold '+(frame.w<610?10:12)+'px Arial,sans-serif;fill:#112f41}</style>'+$('markers').innerHTML+'</svg>';
          const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml);
          await img.decode();ctx.drawImage(img,0,0)
       }
       const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error();
       const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Promholod_ABHM_'+S.mode+'.png';
       document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
    }catch(_){notify('В этом окне не удалось сохранить снимок. Откройте страницу в браузере.')}
    finally{$('capture').disabled=false;queue()}
 });
 function zoom(k,x=frame?.sx,y=frame?.sy){
   if(!frame)return;
   const scale=clamp(S.scale*k,3,120000),diff=1/S.scale-1/scale;
   S.target=plus(plus(S.target,frame.axes[0],(x-frame.sx)*diff),frame.axes[1],(frame.sy-y)*diff);
   S.scale=scale;S.autofit=false;queue()
 }
 on('more',()=>zoom(1.3));on('less',()=>zoom(1/1.3));
 function point(e){
   const b=canvas.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]
 }
 function pick(p,alt){
   if(!frame)return;
   return renderer.pick(p[0]/frame.w,p[1]/frame.h,alt)
 }
 function hideTip(){clearTimeout(tipTimer);$('tip').hidden=true}
 function hover(e,p){
   hideTip();if(e.pointerType==='touch'||spin||playing||move||drawer.matches||coarse.matches)return;
   tipTimer=setTimeout(()=>{
     const obj=pick(p,e.altKey);if(!obj||pointers.size)return;
     const tip=$('tip');tip.hidden=false;
     tip.innerHTML='<span>'+esc(rootOf(obj.nd).name)+' · '+obj.parent.key+'</span>'+esc(displayName(obj.nd));
     tip.style.left=clamp(p[0]+13,8,frame.w-tip.offsetWidth-9)+'px';
     tip.style.top=clamp(p[1]+16,8,frame.h-tip.offsetHeight-9)+'px'
   },350)
 }
 canvas.onpointerleave=hideTip;
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.addEventListener('wheel',e=>{
    e.preventDefault();hideTip();stop();
    zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?20:1)*.00145,-.5,.5)),...point(e))
 },{passive:false});
 const pair=()=>{
   const [a,b]=Array.from(pointers.values());return {mid:lerp(a,b,.5),dist:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))}
 };
 function translateView(dx,dy){
   S.autofit=false;S.target=plus(plus(S.target,frame.axes[0],-dx/S.scale),frame.axes[1],dy/S.scale)
 }
 canvas.addEventListener('pointerdown',e=>{
   if(!frame)return;
   hideTip();stop();closePoses();canvas.setPointerCapture(e.pointerId);
   const p=point(e);pointers.set(e.pointerId,p);
   if(pointers.size===1){
     down={p,pan:pan||e.button!==0||e.shiftKey,button:e.button,alt:e.altKey,time:performance.now()};dragged=false;gesture=null;
     canvas.classList.add('drag')
   }else if(pointers.size===2){dragged=true;gesture=pair()}
 });
 canvas.addEventListener('pointermove',e=>{
   const p=point(e),q=pointers.get(e.pointerId);
   if(!q){hover(e,p);return}
   if(pointers.size===1&&!dragged&&down&&Math.hypot(p[0]-down.p[0],p[1]-down.p[1])<(e.pointerType==='touch'?3:1.6))return;
   pointers.set(e.pointerId,p);dragged=true;
   const dx=p[0]-q[0],dy=p[1]-q[1];
   if(pointers.size>1){
      const ps=pair();
      if(gesture){zoom(ps.dist/gesture.dist,...ps.mid);translateView(ps.mid[0]-gesture.mid[0],ps.mid[1]-gesture.mid[1])}
      gesture=ps
   }else if(down?.pan){
      translateView(dx,dy)
   }else if(move&&S.sel){
      S.autofit=false;S.sel.offset=plus(plus(S.sel.offset,frame.axes[0],dx/S.scale),frame.axes[1],-dy/S.scale).map(v=>clamp(v,-10,10));shifts();S.update()
   }else{
      const rate=PI/clamp(frame.w*.605,360,660);
      S.az-=dx*rate;S.el=clamp(S.el+dy*rate*.94,-PI*.5,PI*.5);
      if($('poseName').textContent!=='Ракурс')$('poseName').textContent='Ракурс'
   }
   queue()
 });
 function pointerEnd(e,click){
    if(!pointers.has(e.pointerId))return;
    const p=point(e);pointers.delete(e.pointerId);
    if(pointers.size>0){gesture=null;return}
    canvas.classList.remove('drag');
    if(click&&down&&!dragged&&down.button===0&&!move){
       const obj=pick(p,down.alt),now=performance.now();
       if(obj&&now-prevTime<340&&prevHit===obj.id){select(obj.nd,true);focus();prevTime=0}
       else{select(obj?.nd||null,true);prevHit=obj?.id;prevTime=now}
    }
    down=null
 }
 canvas.onpointerup=e=>pointerEnd(e,true);
 canvas.onpointercancel=canvas.onlostpointercapture=e=>pointerEnd(e,false);
 document.addEventListener('keydown',e=>{
   if($('manual').open||e.altKey||e.ctrlKey||e.metaKey)return;
   if(e.target.tagName==='INPUT'){
     if(e.key==='Escape'){if(e.target===$('find')){$('find').value='';panelList()}e.target.blur()}
     if(e.key==='Enter')e.target.blur();
     return
   }
   if(e.code==='Escape'){
      if(!$('graphicPanel').hidden){graphics(false);$('graphicBtn').focus()}
      else if(!$('poses').hidden)closePoses();
      else if(el.classList.contains('drawer'))showPanel(false);
      else if(move)setMove(false);
      else if(S.sel)select(null);
      else if(iso)showAll();
      else stop()
   }else if(e.code==='Slash'){showPanel(true);$('find').focus()}
   else if(e.code==='KeyR')restart();
   else if(e.code==='Home')fit();
   else if(e.code==='KeyF')focus();
   else if(e.code==='KeyH')visibility(S.sel);
   else if(e.code==='KeyI')isolate();
   else if(e.code==='KeyG')setMove(!move);
   else if(e.code==='Equal'||e.code==='NumpadAdd')zoom(1.25);
   else if(e.code==='Minus'||e.code==='NumpadSubtract')zoom(.8);
   else return;e.preventDefault()
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else queue()});
 window.addEventListener('resize',()=>{if(!drawer.matches)el.classList.remove('drawer');else el.classList.remove('closed');queue()});
 new ResizeObserver(()=>queue()).observe(ws);
 modes();panelList();render();$('load').hidden=true;
 if(!renderer.gl)notify('Программная отрисовка 3D. Для плавного вращения включите WebGL 2.');
}


async function start(){
 for(const i of document.querySelectorAll('i[data-i]'))i.innerHTML=icon(i.dataset.i);
 const content=await loadGeometry();
 const m=buildModel(content),S=new Scene(m);
 let canvas=byId('model'),renderer;
 try{
    // Edge coverage is integrated explicitly from supersampled offscreen textures.
    const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:false,stencil:false,depth:false,powerPreference:'high-performance'});
    if(gl)renderer=gpuView(canvas,S,gl)
 }catch(problem){
    console.warn('Переход к программной визуализации',problem);
    const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement
 }
 if(!renderer)renderer=cpuView(canvas,S);
 if(renderer.gl){
   canvas.addEventListener('webglcontextlost',ev=>{
      ev.preventDefault();byId('loadmsg').textContent='Восстанавливаем отображение модели';byId('load').hidden=false
   });
   canvas.addEventListener('webglcontextrestored',()=>{
      const newRenderer=gpuView(canvas,S,canvas.getContext('webgl2'));Object.assign(renderer,newRenderer);
      byId('load').hidden=true;window.dispatchEvent(new Event('resize'))
   })
 }
 handlers(S,renderer,canvas)
}
start().catch(e=>{
 console.error(e);
 document.querySelector('.loader').hidden=true;
 byId('loadmsg').textContent='Не удалось открыть модель';
 byId('loaderr').textContent=e.message||'Обновите страницу или откройте её в другом браузере.'
});


