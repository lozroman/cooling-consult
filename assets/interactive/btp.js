
"use strict";
const $=s=>document.getElementById(s),all=s=>[...document.querySelectorAll(s)],PI=Math.PI;
const paths={
panel:'M4 3H20Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 4 3M9 3V21',
search:'M18 10A7 7 0 1 1 4 10A7 7 0 1 1 18 10M16 15L21 20',
eye:'M2 12Q12 -3 22 12Q12 27 2 12M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
off:'M3 3L21 21M9 5Q17 4 22 12L19 16M5 8L2 12Q7 21 15 18M10 10Q8 14 14 14',
x:'M5 5L19 19M5 19L19 5',arrow:'M9 6L15 12L9 18',reset:'M4 5V11H10M4 10A8.3 8.3 0 1 1 6 18',
cube:'M12 2L21 7V17L12 22L3 17V7ZM3 7L12 12L21 7M12 12V22M7 5L16 10',
fit:'M9 4H4V9M15 4H20V9M4 15V20H9M20 15V20H15M8 8H16V16H8Z',
focus:'M3 9V3H9M15 3H21V9M3 15V21H9M21 15V21H15M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
full:'M8 3H3V8M16 3H21V8M3 16V21H8M21 16V21H16',pic:'M8 6L10 3H14L16 6H21V20H3V6ZM16 13A4 4 0 1 0 8 13A4 4 0 1 0 16 13',
plus:'M4 12H20M12 4V20',minus:'M4 12H20',spin:'M7 18Q1 17 2 12Q4 6 15 8L20 10M16 5L21 10L15 12M21 14Q20 19 11 19M12 16L9 19L12 22',
split:'M12 3L20 7L12 11L4 7ZM3 12L12 16L21 12M3 17L12 21L21 17',
cut:'M3 6H20V18H3ZM7 21L16 3M10 18H20M12 15L19 8M15 18L20 13',
flip:'M3 8H21L17 4M21 16H3L7 20',glass:'M3 3H16V16H3ZM8 8H21V21H8ZM8 12L12 8M9 16L16 9M13 16L16 13',
help:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M9 9Q9 6 12 6.5Q16 7 14 10L12 12V13M12 17V17.1'
};
function icon(k){return '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'}
all('[data-icon]').forEach(x=>{x.insertAdjacentHTML('afterbegin',icon(x.dataset.icon));if(x.title)x.setAttribute('aria-label',x.title)});
const canvas=$('scene'),stage=$('stage'),pi=PI;
const min=(a,b)=>a.map((v,i)=>Math.min(v,b[i])),max=(a,b)=>a.map((v,i)=>Math.max(v,b[i])),sum=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,b)=>a.map(v=>v*b),sub=(a,b)=>sum(a,mul(b,-1)),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),fmt=n=>n.toLocaleString('ru-RU');
const isSmall=()=>matchMedia('(max-width:900px)').matches;
let soft=null,gl,H,W,groups=[],nodes=[],parts=[],mats,numTriangles,allIds=[],current=null,solo=null,sections=false,cutAxis=0,inverse=1,plane=[0,0,0,1],picking=false,angle=Math.atan(.5),pitch=.385,center=[1300,400,960],width=3650,boom=0,spin=false,auto=true,ready=false,need=false,spinT=0,viewId='iso',gpu,ground,lookup,shadow,state,slab,texw,ratio=1;
function menu(on){$('side').classList.toggle('off',!on);$('shade').hidden=!isSmall()||!on;$('panel').setAttribute('aria-pressed',String(on))}
menu(!isSmall());
$('panel').onclick=()=>menu($('side').classList.contains('off'));
$('shade').onclick=$('closemenu').onclick=()=>menu(false);
$('help').onclick=()=>$('guide').showModal();$('closehelp').onclick=()=>$('guide').close();
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{menu(false)}};
const head=`#version 300 es
precision highp float;
precision highp int;
uniform vec3 X,Y,Z,C;
uniform vec2 K;
vec4 project(vec3 p){
 vec3 v=p-C;
 return vec4(dot(X,v)*K.x,dot(Y,v)*K.y,-dot(Z,v)*0.00018,1.);
}`;
const vertex=head+`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float ao;
layout(location=3) in uint id;
uniform highp sampler2D info;
uniform float boom;
uniform int pass;
uniform vec4 clip;
out vec3 N;
out float shade,edge;
flat out vec4 paint;
flat out float selected,rough;
flat out uint number;
void main(){
 int i=int(id);
 vec4 d=texelFetch(info,ivec2(i,1),0);
 if(d.w<.5 || (pass==0 && d.w>1.5) || (pass==1 && d.w<1.5)){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec3 pos=point+d.xyz*boom;
 gl_Position=project(pos);
 paint=texelFetch(info,ivec2(i,0),0);
 vec4 control=texelFetch(info,ivec2(i,2),0);
 selected=control.x;rough=control.y;
 N=normal;shade=ao;edge=dot(clip,vec4(pos,1.));number=id+1u;
}`;
const frag=`#version 300 es
precision highp float;
precision highp int;
in vec3 N;
in float shade,edge;
flat in vec4 paint;
flat in float selected,rough;
flat in uint number;
uniform vec3 X,Y,Z;
uniform int pass;
out vec4 outColor;
float panel(vec3 r, vec3 a, float size, float blur){
 float d=dot(r,normalize(a)); return smoothstep(1.-size-blur,1.-size+blur,d);
}
void main(){
 if(edge<0.)discard;
 if(pass==2){outColor=vec4(float(number&255u),float(number>>8u),0.,255.)/255.;return;}
 vec3 n=normalize(N);if(dot(n,Z)<0.)n=-n;
 float metal=paint.a;
 float facing=clamp(dot(n,Z),0.,1.);
 vec3 color=paint.rgb;
 float fresnel=pow(1.-facing,3.8);
 vec3 reflection=reflect(-Z,n);
 vec3 key=normalize(vec3(-.57,-.61,.78));
 vec3 fill=normalize(vec3(.85,-.46,.4));
 vec3 rim=normalize(vec3(.23,.82,.62));
 float diff=.59+.18*n.z+.34*max(0.,dot(n,key))+.18*max(0.,dot(n,fill))+.15*max(0.,dot(n,rim));
 vec3 r=reflection;
 float env=.4*smoothstep(-.4,.85,r.z)+.28*panel(r,key,.12,rough*.35)+.14*panel(r,fill,.15,.13)+.26*panel(r,rim,.15,.19);
 float band=.19*(1.-smoothstep(.0,.32,abs(r.z-.19)))+.26*panel(r,vec3(-.48,.57,.45),.06,.07);
 float spec=pow(max(0.,dot(r,key)),10.)*.24+pow(max(0.,dot(r,fill)),22.)*.28+pow(max(0.,dot(r,rim)),18.)*.25;
 float vertical=pow(max(0.,dot(n,X)*.48+dot(n,Z)*.877),26.)*(1.-abs(n.z));
 float rect=panel(r,normalize(Z*.31-X*.52+Y*.77),.08,.085);
 vec3 c=color*mix(diff,.51+env+band+.24*diff,metal*.85);
 c+=(spec+rect*.12+band*.1+vertical*.14)*(1.-rough)*mix(vec3(1.),color,metal*.58);
 c+=vec3(.78,.89,1.)*fresnel*(.14+.09*metal);
 c*=mix(.99,1.025,shade)*pow(shade,1.02);
 if(selected>.5)c=mix(c,vec3(.0,.75,.66),.34)+vec3(.03,.24,.21)*fresnel;
 if(pass==1){outColor=vec4(mix(c,vec3(.45,.75,.81),.34),.125+.19*fresnel);return;}
 outColor=vec4(c,1.);
}`;
function program(a,b){
 let p=gl.createProgram();for(const [type,src] of [[gl.VERTEX_SHADER,a],[gl.FRAGMENT_SHADER,b]]){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(p,s);gl.deleteShader(s)
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 let loc={};for(const k of ['X','Y','Z','C','K','info','clip','boom','pass','map','opacity'])loc[k]=gl.getUniformLocation(p,k);
 return {p,loc}
}
function buffer(slot,data,size,type,integer=false){
 let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);gl.enableVertexAttribArray(slot);
 if(integer)gl.vertexAttribIPointer(slot,size,type,0,0);else gl.vertexAttribPointer(slot,size,type,true,0,0)
}
function texture(slot,width,height,data,type){
 const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(gl.TEXTURE_2D,t);
 for(let [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,type?gl.LINEAR:gl.NEAREST],[gl.TEXTURE_MAG_FILTER,type?gl.LINEAR:gl.NEAREST]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 gl.texImage2D(gl.TEXTURE_2D,0,type?gl.R8:gl.RGBA32F,width,height,0,type?gl.RED:gl.RGBA,type?gl.UNSIGNED_BYTE:gl.FLOAT,data);return t
}
let roots=[],byGroup=[],hasTrans=false,fullIndex,quickIndex,fastTimer=0,quick=false,spans=[];
function activity(){
 quick=true;clearTimeout(fastTimer);
 fastTimer=setTimeout(()=>{quick=false;request()},145)
}
function ranges(){
 spans=[];
 let last;
 for(let i=0;i<parts.length;i++){
  if(!visible(i)){last=null;continue}
  const a=parts[i];
  if(!last){last=[a.first,0,a.quickFirst,0];spans.push(last)}
  last[1]+=a.len;last[3]+=a.quickLen;
 }
}
function geometry(useQuick){
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,useQuick?quickIndex:fullIndex);
 for(const a of spans){
  const k=useQuick?2:0;
  gl.drawElements(gl.TRIANGLES,a[k+1],gl.UNSIGNED_INT,a[k]*4)
 }
}
function item(l,name,parent){let obj={l,name,parent,ids:[],children:[],index:nodes.length,open:false};nodes.push(obj);if(parent)parent.children.push(obj);else roots.push(obj);return obj}
function make(data){
 let v=new DataView(data),length=v.getUint32(0,true);
 const desc=JSON.parse(new TextDecoder().decode(new Uint8Array(data,4,length)));let o=length+4;
 const shapes=desc.shapes.map(([n,m,lod,...k])=>{
  const q=new Uint16Array(data.slice(o,o+6*n));o+=6*n;
  const z=new Int8Array(data,o,3*n);o+=3*n;
  const f=new Uint16Array(data.slice(o,o+2*m));o+=2*m;
  const p=new Float32Array(3*n);for(let i=0;i<3*n;i++)p[i]=q[i]*k[3+i%3]/65535+k[i%3];
  const f2=lod?new Uint16Array(data.slice(o,o+2*lod)):f;o+=2*lod;
  return {p,z,n,m,f,f2}
 });
 let nv=0,nf=0,nsmall=0;for(let a of desc.parts){nv+=shapes[a[4]].n;nf+=shapes[a[4]].m;nsmall+=shapes[a[4]].f2.length}
 const pos=new Float32Array(nv*3),nor=new Int8Array(nv*3),id=new Uint16Array(nv),idx=new Uint32Array(nf),shortIndex=new Uint32Array(nsmall);
 const ao=new Uint8Array(data,o,nv);o+=nv;
 groups=desc.groups;mats=desc.materials;groups.forEach(([n,c])=>{let g=item(0,n,null);g.color='#'+c;byGroup.push(new Map())});
 let nv0=0,nf0=0,sf0=0;
 desc.parts.forEach(([g,s,name,m,k,...t],j)=>{
  const {p,z,n,m:len,f,f2}=shapes[k];let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
  for(let i=0;i<p.length;i+=3){let x=p[i],y=p[i+1],w=p[i+2];
   for(let r=0;r<3;r++){
    let e=r*4,u=t[e]*x+t[e+1]*y+t[e+2]*w+t[e+3],a=nv0*3+i+r;
    lo[r]=Math.min(lo[r],u);hi[r]=Math.max(hi[r],u);pos[a]=u;
    nor[a]=clamp(Math.round(t[e]*z[i]+t[e+1]*z[i+1]+t[e+2]*z[i+2]),-127,127);
   }
  }
  for(let i=0;i<len;i++)idx[nf0+i]=nv0+f[i];for(let i=0;i<f2.length;i++)shortIndex[sf0+i]=nv0+f2[i];id.fill(j,nv0,nv0+n);nv0+=n;nf0+=len;
  let subs=byGroup[g];if(!subs.has(s))subs.set(s,item(1,s,roots[g]));
  const leaf=item(2,name,subs.get(s));for(let a=leaf;a;a=a.parent)a.ids.push(j);
  parts.push({leaf,lo,hi,vertex:nv0-n,vertices:n,first:nf0-len,len,quickFirst:sf0,quickLen:f2.length,d:t.slice(12),m,show:true,ghost:false});sf0+=f2.length;allIds.push(j)
 });
 numTriangles=nf/3;texw=parts.length;state=new Float32Array(texw*12);
 for(let [i,x] of parts.entries()){let mat=mats[x.m];state.set(mat.slice(1,5),4*i);state.set(x.d,(texw+i)*4);state[(2*texw+i)*4+1]=mat[5]}
 if(!gl){soft=canvasViewer(pos,nor,ao,idx,shortIndex);return}
 slab=gl.createVertexArray();gl.bindVertexArray(slab);
 buffer(0,pos,3,gl.FLOAT);buffer(1,nor,3,gl.BYTE);buffer(2,ao,1,gl.UNSIGNED_BYTE);buffer(3,id,1,gl.UNSIGNED_SHORT,true);
 quickIndex=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,quickIndex);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,shortIndex,gl.STATIC_DRAW);
 fullIndex=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,fullIndex);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);
 gl.bindVertexArray(null);lookup=texture(0,texw,3,state,false);shadow=texture(1,512,320,new Uint8Array(data,o,512*320),true);
 gpu=program(vertex,frag);
 ground=program(head+`
 out vec2 uv;
 void main(){uv=vec2(gl_VertexID%2,gl_VertexID/2);gl_Position=project(vec3(-685.+4070.*uv.x,-871.875+2543.75*uv.y,-.24));}`,
 `#version 300 es
 precision highp float;
 in vec2 uv;uniform sampler2D map;uniform float opacity;out vec4 outColor;
 void main(){float a=texture(map,uv).r;outColor=vec4(.105,.175,.21,a*opacity);}`);
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
}
function axes(){
 let a=angle,p=pitch,c=Math.cos,s=Math.sin;
 return [[c(a),s(a),0],[-s(a)*s(p),c(a)*s(p),c(p)],[s(a)*c(p),-c(a)*c(p),s(p)]]
}
function basis(shader,xyz){
 const l=shader.loc;gl.useProgram(shader.p);
 gl.uniform3fv(l.X,xyz[0]);gl.uniform3fv(l.Y,xyz[1]);gl.uniform3fv(l.Z,xyz[2]);gl.uniform3fv(l.C,center);gl.uniform2f(l.K,2/width,2*W/(width*H));return l
}
function draw(pick=false){
 if(!ready)return;
 let xyz=axes();
 if(soft){soft.render(xyz);axis(xyz);return}
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
 gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 if(!pick&&!solo&&xyz[2][2]>.01&&roots[13].ids.some(visible)){
  gl.enable(gl.BLEND);gl.depthMask(false);let l=basis(ground,xyz);gl.uniform1i(l.map,1);
  gl.uniform1f(l.opacity,.56*(1.-boom)*Math.min(1,xyz[2][2]*8)*(sections?.25:1));gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.depthMask(true);
 }
 gl.disable(gl.BLEND);let l=basis(gpu,xyz);gl.uniform1i(l.info,0);gl.uniform1f(l.boom,boom);gl.uniform4fv(l.clip,plane);gl.uniform1i(l.pass,pick?2:0);
 gl.bindVertexArray(slab);geometry(!pick&&(quick||spin)&&width/W>.7);
 if(!pick&&hasTrans){gl.depthMask(false);gl.enable(gl.BLEND);gl.uniform1i(l.pass,1);geometry(!pick&&(quick||spin)&&width/W>.7);gl.disable(gl.BLEND);gl.depthMask(true)}
 gl.bindVertexArray(null);
 if(!pick)axis(xyz)
}
function request(){if(!ready||need)return;need=true;requestAnimationFrame(t=>{need=false;if(spin){angle+=Math.min(50,t-(spinT||t))*.00028;spinT=t;change('');if(auto)fit(false);request()}draw()})}
function axis(xyz){
 const [x,y,z]=xyz;
 $('axis').innerHTML=[0,1,2].sort((a,b)=>z[a]-z[b]).map(i=>{
  let c=['#c05044','#00887c','#356bb1'][i],u=x[i]*34,v=-y[i]*34;
  if(u*u+v*v<42)return '';
  return '<path d="M0 0L'+u+' '+v+'" stroke="'+c+'" stroke-width="1.8"/><circle cx="'+u+'" cy="'+v+'" r="9" fill="'+c+'"/><text x="'+u+'" y="'+(v+3.6)+'" fill="white" text-anchor="middle" font-weight="600" font-size="10">'+('XYZ'[i])+'</text>'
 }).join('')+'<circle cx="0" cy="0" r="3" fill="#466070"/>'
}
function visible(i){return parts[i].show&&(!solo||solo.ids.includes(i))}
function change(id){if(viewId===id)return;viewId=id;all('[data-v]').forEach(x=>x.classList.toggle('active',x.dataset.v===id))}
function stop(){spin=false;spinT=0;$('spin').classList.remove('active')}
function update(){
 ranges();
 hasTrans=false;let shown=0;const hit=current?new Set(current.ids):null;
 for(const [i,p] of parts.entries()){
  let on=visible(i);
  if(on){shown++;hasTrans=hasTrans||p.ghost}
  state[(i+texw)*4+3]=on?(p.ghost?2:1):0;state[(i+texw*2)*4]=hit&&hit.has(i)&&solo!==current?1:0
 }
 if(gl){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,lookup);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,texw,3,gl.RGBA,gl.FLOAT,state);}
 $('shown').textContent=fmt(shown)+' из '+fmt(parts.length)+' объектов';
 $('restore').disabled=shown===parts.length&&!hasTrans&&!solo;
 $('info').hidden=!current;
 if(current){
  $('up').hidden=!current.parent;$('up').textContent=current.parent?.name||'';
  $('selection').textContent=current.name;$('selection').title=current.name;
  $('only').classList.toggle('active',solo===current);$('only').querySelector('span').textContent=solo===current?'Все узлы':'Отдельно';
  $('only').title=solo===current?'Показать всю сборку':'Показать отдельно';
  $('ghost').classList.toggle('active',current.ids.every(i=>parts[i].ghost))
 }
 tree();request()
}
function visibleBounds(ids=allIds,includeHidden=false){
 let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
 for(const i of ids)if(includeHidden||visible(i)){
  const a=parts[i],d=mul(a.d,boom);
  lo=min(lo,sum(a.lo,d));hi=max(hi,sum(a.hi,d))
 }
 return lo[0]>hi[0]?[[0,0,0],[2750,800,2000]]:[lo,hi]
}
function fit(doDraw=true,ids=allIds){
 let [x,y,z]=axes(),low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity];
 for(let i of ids){
  if(!visible(i))continue;
  const p=parts[i],mid=sum(mul(sum(p.lo,p.hi),.5),mul(p.d,boom)),r=mul(sub(p.hi,p.lo),.5);
  for(const [j,a] of [x,y,z].entries()){
   let m=dot(mid,a),d=Math.abs(a[0])*r[0]+Math.abs(a[1])*r[1]+Math.abs(a[2])*r[2];
   low[j]=Math.min(low[j],m-d);high[j]=Math.max(high[j],m+d)
  }
 }
 if(!Number.isFinite(low[0]))return;
 let b=mul(sum(low,high),.5),w=W/ratio,h=H/ratio;
 let t=w<620?62:70,bt=($('lower').offsetHeight||46)+(w<620?25:32);
 let r=w<620?41:55,l=w<620?8:17;
 if(h<450){t=48;bt=Math.min(bt,62)}
 width=clamp(Math.max((high[0]-low[0])*w/(w-r-l),(high[1]-low[1])*w/Math.max(100,h-t-bt))*1.032,8,40000);
 b[0]+=(r-l)*width/(2*w);b[1]+=(t-bt)*width/(2*w);
 center=sum(sum(mul(x,b[0]),mul(y,b[1])),mul(z,b[2]));auto=(ids===allIds);
 if(doDraw)request()
}
function preset(id){stop();let v={iso:[Math.atan(.49),.395],front:[0,0],right:[pi/2,0],top:[0,pi/2],back:[pi,0]};[angle,pitch]=v[id];change(id);fit()}
function resize(){
 let b=canvas.getBoundingClientRect();if(!b.width||!b.height)return;
 ratio=Math.min(2.2,Math.max(1.25,devicePixelRatio),Math.sqrt(4.5e6/(b.width*b.height)));
 if(soft)ratio=Math.min(ratio,Math.sqrt(1500000/(b.width*b.height)));
 W=canvas.width=Math.floor(b.width*ratio);H=canvas.height=Math.floor(b.height*ratio);if(gl)gl.viewport(0,0,W,H);if(auto)fit();else request()
}
function pick(x,y){
 let b=canvas.getBoundingClientRect(),data=new Uint8Array(4),a=clamp(Math.floor((x-b.left)*W/b.width),0,W-1),k=clamp(H-1-Math.floor((y-b.top)*H/b.height),0,H-1);
 if(soft)return soft.selectAt(a,H-1-k);
 gl.enable(gl.SCISSOR_TEST);gl.scissor(a,k,1,1);gl.disable(gl.DITHER);draw(true);gl.readPixels(a,k,1,1,gl.RGBA,gl.UNSIGNED_BYTE,data);gl.disable(gl.SCISSOR_TEST);gl.enable(gl.DITHER);request();
 let i=data[0]+256*data[1]-1;return parts[i]?.leaf||null
}
function select(n,viaTree=false){
 current=n;
 if(n&&viaTree){
  if(!n.ids.some(visible)){if(solo&&!n.ids.some(i=>solo.ids.includes(i)))solo=null;for(let i of n.ids)parts[i].show=true}
  if(isSmall())menu(false)
 }
 update();updatePlane()
}
function setVisible(n,on){
 if(!n)return;
 if(on&&solo&&!n.ids.some(i=>solo.ids.includes(i)))solo=null;
 n.ids.forEach(i=>parts[i].show=on);
 if(!on&&current&&!current.ids.some(visible))current=null;
 if(solo&&!solo.ids.some(visible)){solo=null;auto=true}
 update();updatePlane();if(auto&&on)fit()
}
function restore(){
 for(let p of parts){p.show=true;p.ghost=false}
 solo=null;current=null;update();updatePlane();fit()
}
function isolate(){
 if(!current)return;
 stop();
 solo=solo===current?null:current;
 if(solo)solo.ids.forEach(i=>parts[i].show=true);
 update();updatePlane();fit()
}
function focus(){
 stop();if(!current)return fit();if(!current.ids.some(visible))setVisible(current,true);
 fit(true,current.ids)
}
function tree(){
 let q=$('search').value.toLowerCase().trim(),box=$('tree'),y=box.scrollTop;
 let fragment=document.createDocumentFragment(),nShown=0;
 function add(n,inherited=false){
  let match=!q||inherited||n.name.toLowerCase().includes(q);
  if(!match&&!n.ids.some(i=>parts[i].leaf.name.toLowerCase().includes(q)||parts[i].leaf.parent.name.toLowerCase().includes(q)))return;
  let on=n.ids.some(visible),expanded=n.open||q&&!match;
  let div=document.createElement('div');div.className='branch l'+n.l+(current===n?' focused':'')+(on?'':' off')+(expanded?' expanded':'')+(n.ids.every(i=>parts[i].ghost)?' ghost':'');nShown++;
  if(n.children.length){
   let a=document.createElement('button');a.innerHTML=icon('arrow');a.title=expanded?'Свернуть':'Раскрыть';a.className='toggle';a.setAttribute('aria-expanded',String(!!expanded));a.onclick=()=>{n.open=!expanded;tree()};div.append(a)
  }
  let label=document.createElement('button');label.className='name';label.title=n.name;
  if(n.l===0){let s=document.createElement('i');s.className='swatch';s.style.background=n.color;label.append(s)}
  label.append(document.createTextNode(n.name));label.onclick=ev=>{let repeat=current===n;select(n,true);if(repeat&&ev.detail>1)focus();else if(auto)fit()};
  label.ondblclick=focus;div.append(label);
  let e=document.createElement('button');e.innerHTML=icon(on?'eye':'off');e.className='eye';e.title=(on?'Скрыть • ':'Показать • ')+n.name;e.setAttribute('aria-label',e.title);e.onclick=()=>setVisible(n,!on);div.append(e);
  fragment.append(div);
  if(expanded)n.children.forEach(t=>add(t,match))
 }
 roots.forEach(n=>add(n));box.replaceChildren(fragment);if(!nShown)box.innerHTML='<div id="empty">Ничего не найдено</div>';box.scrollTop=y
}
function slider(el){el.style.setProperty('--p',el.value*100/el.max+'%')}
function updatePlane(){
 let [lo,hi]=visibleBounds(),j=cutAxis,t=lo[j]+(hi[j]-lo[j])*(+$('cut').value/1000);
 plane=[0,0,0,1];if(sections){plane[j]=-inverse;plane[3]=t*inverse}
 $('mm').value=Math.round(t)+' мм';slider($('cut'));
 $('invert').classList.toggle('active',inverse<0);
 all('[data-dir]').forEach(b=>b.classList.toggle('active',+b.dataset.dir===j));request()
}
function toggleSection(on){sections=on;$('section').classList.toggle('active',on);$('cutbox').hidden=!on;updatePlane();if(auto)fit()}
function explode(a){activity();boom=+a/100;$('amount').value=a;$('pct').value=a+' %';slider($('amount'));$('explode').classList.toggle('active',boom>0);updatePlane();if(auto)fit();else request()}
function reset(){
 stop();parts.forEach(p=>{p.ghost=false;p.show=true});solo=current=null;cutAxis=0;inverse=1;$('cut').value=500;$('search').value='';nodes.forEach(n=>n.open=false);
 toggleSection(false);explode(0);update();preset('iso');$('tree').scrollTop=0
}
function shift(dx,dy){
 const [x,y]=axes();center=sum(center,mul(sum(mul(x,-dx),mul(y,dy)),width*ratio/W));auto=false;request()
}
function zoom(delta,x,y){
 activity();
 stop();const b=canvas.getBoundingClientRect(),k=clamp(width*Math.exp(delta),7,25000),d=width-k;
 let [u,v]=axes();
 if(x!=null)center=sum(center,sum(mul(u,(x-b.left-b.width/2)*d/b.width),mul(v,(b.top+b.height/2-y)*d/b.width)));
 auto=false;width=k;request()
}
function controls(){
 let touches=new Map(),start=null,drag=false,prev=null,clickStamp=0;
 canvas.oncontextmenu=e=>e.preventDefault();
 function pair(){let [a,b]=[...touches.values()];return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]}
 canvas.onpointerdown=e=>{
  stop();canvas.setPointerCapture(e.pointerId);let p=[e.clientX,e.clientY];touches.set(e.pointerId,p);
  if(touches.size===1){start=p;drag=false}else{drag=true;prev=pair()}
  canvas.classList.add('moving')
 };
 canvas.onpointermove=e=>{
  let p=touches.get(e.pointerId);if(!p)return;
  let x=e.clientX,y=e.clientY;touches.set(e.pointerId,[x,y]);
  if(touches.size>=2){let q=pair();if(prev){shift(q[0]-prev[0],q[1]-prev[1]);zoom(Math.log(Math.max(4,prev[2])/Math.max(4,q[2])),q[0],q[1])}prev=q;return}
  if(!drag&&Math.hypot(x-start[0],y-start[1])>3)drag=true;
  if(!drag)return;
  let dx=x-p[0],dy=y-p[1];activity();
  if(e.buttons===2||e.buttons===4||e.shiftKey)shift(dx,dy);
  else{angle-=dx*.007;pitch=clamp(pitch+dy*.007,-pi/2,pi/2);auto=false;if(viewId)change('');request()}
 };
 function end(e){
  if(!touches.has(e.pointerId))return;touches.delete(e.pointerId);prev=null;
  if(touches.size===0){canvas.classList.remove('moving');
   if(!drag&&e.type==='pointerup'&&e.button===0){
    let n=pick(e.clientX,e.clientY),now=performance.now(),twice=n&&n===current&&now-clickStamp<380;
    select(n);if(twice)focus();clickStamp=now
   }
  }
 }
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=end;
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(clamp(e.deltaY*(e.deltaMode===1?.036:.0013),-.55,.55),e.clientX,e.clientY)},{passive:false});
 $('plus').onclick=()=>zoom(-.29);$('minus').onclick=()=>zoom(.29);
 $('fit').onclick=()=>{stop();fit()};
 $('spin').onclick=()=>{spin=!spin;spinT=0;$('spin').classList.toggle('active',spin);request()};
 $('amount').oninput=e=>explode(e.target.value);$('explode').onclick=()=>explode(boom>0?0:100);
 $('section').onclick=()=>toggleSection(!sections);$('nocut').onclick=()=>toggleSection(false);$('cut').oninput=updatePlane;
 $('invert').onclick=()=>{inverse=-inverse;updatePlane()};
 all('[data-dir]').forEach(b=>b.onclick=()=>{cutAxis=+b.dataset.dir;updatePlane()});
 all('[data-v]').forEach(b=>b.onclick=()=>preset(b.dataset.v));
 $('search').oninput=()=>{tree();$('tree').scrollTop=0};
 $('reset').onclick=reset;$('restore').onclick=restore;$('focus').onclick=focus;
 $('only').onclick=isolate;$('cancel').onclick=()=>{select(null);if(auto)fit()};
 $('ghost').onclick=()=>{if(current){let on=!current.ids.every(i=>parts[i].ghost);current.ids.forEach(i=>parts[i].ghost=on);update()}};
 $('hide').onclick=()=>setVisible(current,false);
 $('up').onclick=()=>{if(current?.parent)select(current.parent)};
 window.addEventListener('keydown',e=>{
  if(e.target.matches('input')||$('guide').open)return;
  let k=e.code;
  if(k==='Escape'){if(current)select(null);else if(sections)toggleSection(false);else if(solo)restore();else stop()}
  if(k==='KeyR'&&!e.ctrlKey&&!e.metaKey)reset();
  if(k==='KeyF'&&!e.ctrlKey&&!e.metaKey)focus();
  if(k==='KeyH'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(e.altKey)restore();else setVisible(current,false)}
 });
 $('picture').onclick=()=>{
  stop();draw();const a=document.createElement('canvas');a.width=W;a.height=H;const ctx=a.getContext('2d');ctx.fillStyle='#f4f7f9';ctx.fillRect(0,0,W,H);ctx.drawImage(canvas,0,0);
  a.toBlob(blob=>{let link=document.createElement('a');link.download='Module_view.png';link.href=URL.createObjectURL(blob);link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000)})
 }
}
function fallback(e){
 console.warn(e);$('loading').hidden=true;$('fallback').hidden=false;
 $('fallback').querySelector('img').src='../img/model-btp.webp';
 $('message').textContent='Не удалось отобразить 3D-модель. Обновите страницу, чтобы повторить загрузку.';
 menu(false)
}
async function start(){
 try{
  gl=canvas.getContext('webgl2',{alpha:true,antialias:true,depth:true,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});

  const response=await fetch('../models/btp.bin');
  if(!response.ok)throw Error('HTTP '+response.status);
  const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
  const pack=await new Response(stream).arrayBuffer();$('status').textContent='Сборка узлов…';await new Promise(r=>requestAnimationFrame(r));
  make(pack);ready=true;controls();update();resize();new ResizeObserver(resize).observe(stage);
  $('loading').hidden=true;
  if(soft)return;
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback('context lost')});
  canvas.addEventListener('webglcontextrestored',()=>location.reload())
 }catch(e){fallback(e)}
}
// Software rendering uses the same indexed meshes, materials, transforms and cuts.
// Keep only one part's projected vertices and reuse the per-pixel buffers.
function canvasViewer(pos,nor,ao,indices,coarse){
 const ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx)throw Error('Canvas 2D');
 let image,depth,ids,under;
 const length=parts.reduce((max,p)=>Math.max(max,p.vertices),0);
 const [x,y,z,cut,light,shiny]=Array.from({length:6},()=>new Float32Array(length));
 function render(xyz){
  const [u,v,w]=xyz,scale=W/width;
  if(!image||image.width!==W||image.height!==H){
   image=ctx.createImageData(W,H);depth=new Float32Array(W*H);
   ids=new Uint16Array(W*H);under=null;
  }
  const pixels=image.data;
  depth.fill(-Infinity);ids.fill(0);pixels.fill(0);
  const low=!solo||quick||spin,mesh=low?coarse:indices;
  // Render opaque geometry first, then composite the closest transparent surface.
  for(let pass=0;pass<=(hasTrans?1:0);pass++){
   if(pass){under??=new Uint8ClampedArray(pixels.length);under.set(pixels)}
   for(let id=0;id<parts.length;id++){
    if(state[(id+texw)*4+3]!==pass+1)continue;
    const p=parts[id],base=p.vertex,count=p.vertices;
    const dx=p.d[0]*boom,dy=p.d[1]*boom,dz=p.d[2]*boom;
    const ox=dx-center[0],oy=dy-center[1],oz=dz-center[2];
    const off=plane[3]+dx*plane[0]+dy*plane[1]+dz*plane[2];
    const [,red,green,blue,metal,rough]=mats[p.m];
    let left=W,right=0,top=H,bottom=0;
    for(let i=0,k=base*3;i<count;i++,k+=3){
     const a=pos[k]+ox,b=pos[k+1]+oy,c=pos[k+2]+oz;
     const xx=W*.5+scale*(a*u[0]+b*u[1]+c*u[2]),yy=H*.5-scale*(a*v[0]+b*v[1]+c*v[2]);
     x[i]=xx;y[i]=yy;z[i]=a*w[0]+b*w[1]+c*w[2];
     left=Math.min(left,xx);right=Math.max(right,xx);top=Math.min(top,yy);bottom=Math.max(bottom,yy);
     if(sections)cut[i]=off+pos[k]*plane[0]+pos[k+1]*plane[1]+pos[k+2]*plane[2];
     const nx=nor[k]/127,ny=nor[k+1]/127,nz=nor[k+2]/127;
     const front=nx*w[0]+ny*w[1]+nz*w[2],side=front<0?-1:1;
     const key=side*(-.50*nx-.55*ny+.67*nz);
     const fill=side*(.81*nx-.44*ny+.39*nz);
     const shade=ao[base+i]/255;
     light[i]=shade*(.58+.21*side*nz+.40*Math.max(0,key)+.18*Math.max(0,fill));
     const dot=2*key*Math.abs(front)-(-.50*w[0]-.55*w[1]+.67*w[2]);
     const edge=1-Math.min(1,Math.abs(front));
     shiny[i]=shade*((1-rough)*Math.pow(Math.max(0,Math.min(1,dot)),16)*.44+(.09+.2*metal)*edge*edge);
    }
    if(right<0||left>=W||bottom<0||top>=H)continue;
    const start=low?p.quickFirst:p.first,end=start+(low?p.quickLen:p.len);
    const selected=state[(id+texw*2)*4]>0;
    const tint=selected?.36:pass?.28:0;
    const r=red*255*(1-tint),g=green*255*(1-tint),b=blue*255*(1-tint);
    for(let i=start;i<end;i+=3){
     const a=mesh[i]-base,j=mesh[i+1]-base,k=mesh[i+2]-base;
     if(sections&&cut[a]<0&&cut[j]<0&&cut[k]<0)continue;
     const ax=x[a],ay=y[a],bx=x[j],by=y[j],cx=x[k],cy=y[k];
     const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-.5)),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx)-.5));
     if(x1<x0)continue;
     const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy)-.5)),y1=Math.min(H-1,Math.floor(Math.max(ay,by,cy)-.5));
     if(y1<y0)continue;
     const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
     if(Math.abs(det)<.00001)continue;
     const ua=(by-cy)/det,ub=(cy-ay)/det,va=(cx-bx)/det,vb=(ax-cx)/det;
     for(let row=y0;row<=y1;row++){
      let m=ua*(x0+.5-cx)+va*(row+.5-cy),n=ub*(x0+.5-cx)+vb*(row+.5-cy);
      for(let col=x0,index=row*W+x0;col<=x1;col++,index++,m+=ua,n+=ub){
       const l=1-m-n;
       if(m<0||n<0||l<0)continue;
       const zz=z[a]*m+z[j]*n+z[k]*l;
       if(zz<=depth[index]||(sections&&cut[a]*m+cut[j]*n+cut[k]*l<0))continue;
       depth[index]=zz;ids[index]=id+1;
       const lum=m*light[a]+n*light[j]+l*light[k],s=255*(m*shiny[a]+n*shiny[j]+l*shiny[k]);
       const q=index*4;
       pixels[q]=r*lum+s;pixels[q+1]=g*lum+s+185*tint;pixels[q+2]=b*lum+s+169*tint;pixels[q+3]=255;
       if(pass){
        if(!under[q+3])pixels[q+3]=86;
        else for(let h=q;h<q+3;h++)pixels[h]=.65*under[h]+.35*pixels[h];
       }
      }
     }
    }
   }
  }
  ctx.putImageData(image,0,0);
 }
 return {render,selectAt(col,row){return parts[(ids?.[row*W+col]||0)-1]?.leaf||null}};
}

start();

