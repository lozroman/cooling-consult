(()=>{
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const stories=$$('.story'),search=$('#q'),jump=$('#jump'),empty=$('#empty'),clear=$('#clear'),counter=$('#count');
const norm=x=>x.toLowerCase().replace(/ё/g,'е').replace(/([0-9])[,\.](?=\d)/g,'$1_').replace(/[^a-zа-я0-9_]+/gi,' ').trim();
const data=stories.map(el=>norm(el.textContent+' '+el.dataset.keywords+' '+el.querySelector('h2').textContent+' '+el.querySelector('.meta').innerText));
function filter(){
 let terms=norm(search.value).split(/\s+/).filter(Boolean),n=0;
 stories.forEach((s,i)=>{const match=terms.every(t=>data[i].includes(t));s.hidden=!match;if(match)n++});
 counter.textContent=n+' '+(n==1?'кейс':n>1&&n<5?'кейса':'кейсов');empty.hidden=n!==0;clear.hidden=!search.value
}
function reset(){search.value='';filter();search.focus({preventScroll:true})}
search.addEventListener('input',filter);
search.addEventListener('keydown',e=>{if(e.key=='Escape')reset();if(e.key=='Enter'){search.blur();stories.find(s=>!s.hidden)?.scrollIntoView()}});
clear.onclick=reset;$('#showall').onclick=reset;
jump.value='';jump.onchange=()=>{let target=document.getElementById(jump.value);if(!target)return;search.value='';filter();jump.value='';jump.blur();location.hash=target.id;target.scrollIntoView()};
window.addEventListener('hashchange',()=>{let el=document.getElementById(location.hash.slice(1));if(el?.matches('.story[hidden]')){search.value='';filter();el.scrollIntoView()}});
let big=$('#big'),stage=$('#stage'),art=$('#art'),active=null,scale=1,tx=0,ty=0;
function limit(a,l,h){return Math.min(h,Math.max(l,a))}
function pose(z=scale,x=tx,y=ty){
 scale=limit(z,1,6);let h=stage.clientHeight*(scale-1)/2,w=stage.clientWidth*(scale-1)/2;
 tx=limit(x,-w,w);ty=limit(y,-h,h);art.style.transform='translate('+tx+'px,'+ty+'px) scale('+scale+')';$('#zreset').textContent=Math.round(100*scale)+'%';stage.style.cursor=scale>1?'grab':'zoom-in'
}
function zoom(z,x=stage.clientWidth/2,y=stage.clientHeight/2){
 let f=limit(z,1,6)/scale;pose(z,tx*f+(x-stage.clientWidth/2)*(1-f),ty*f+(y-stage.clientHeight/2)*(1-f))
}
function frame(){
 const el=active.slides[active.i],v=el.querySelector('.visual'),pic=v.firstElementChild.cloneNode(true);
 if(pic.tagName==='IMG')pic.loading='eager';
 art.replaceChildren(pic);$('#ftitle').textContent=el.querySelector('b').textContent;
 $('#ftext strong').textContent=(active.i+1)+' / '+active.slides.length;$('#ftext span').textContent=el.querySelector('.sidenote p').textContent;
 pose(1,0,0)
}
function step(n){active.show(active.i+n);frame()}
const onscreen=el=>{for(let p of el.querySelectorAll('.visual.model:not(.loaded)')){
 const im=p.firstElementChild;
 if(im.naturalWidth&&im.naturalHeight){
 p.classList.add('loaded');let w=im.naturalWidth/im.naturalHeight;
 if(Math.abs(w-p.clientWidth/p.clientHeight)>.045){
 p.style.setProperty('--extra','url("'+im.src+'")');
 im.style.maskImage='linear-gradient(to right,transparent,#000 4%,#000 96%,transparent),linear-gradient(to bottom,transparent,#000 5%,#000 95%,transparent)';
 im.style.maskComposite='intersect';
 }
 }else im.addEventListener('load',()=>onscreen(el),{once:true})
}}
for(let gallery of $$('.gallery')){
 let slides=[...gallery.querySelectorAll('.shot')],buttons=[...gallery.querySelectorAll('.dot')];
 let g={i:0,slides,show(n){
  let j=(n+slides.length)%slides.length;slides.forEach((s,i)=>{s.hidden=i!==j;buttons[i].setAttribute('aria-current',i===j?'true':'false')});this.i=j;
  onscreen(slides[j])
 }};
 slides.forEach((s,i)=>{
  buttons[i].onclick=()=>g.show(i);const v=s.querySelector('.visual');
  v.onclick=()=>{if(Date.now()<cooldown)return;active=g;document.body.classList.add('hasdialog');big.showModal();frame()};
 });
 let origin=null,cooldown=0;
 gallery.querySelector('.frames').addEventListener('touchstart',e=>{origin=e.touches.length===1?e.touches[0]:null},{passive:true});
 gallery.querySelector('.frames').addEventListener('touchend',e=>{if(!origin)return;let dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.6){cooldown=Date.now()+420;g.show(g.i+(dx<0?1:-1))}origin=null},{passive:true});
 gallery.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>g.show(g.i+Number(b.dataset.dir)));
 gallery.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;e.preventDefault();
 g.show(e.key==='Home'?0:e.key==='End'?slides.length-1:g.i+(e.key==='ArrowRight'?1:-1));if(e.target.closest('.dot'))buttons[g.i].focus({preventScroll:true});else if(e.target.closest('.shot'))slides[g.i].querySelector('.visual').focus({preventScroll:true})});
 onscreen(slides[0])
}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
$('#minus').onclick=()=>zoom(scale/1.5);$('#plus').onclick=()=>zoom(scale*1.5);$('#zreset').onclick=()=>pose(1,0,0);
for(let d of $$('dialog')){
 d.querySelector('.quit').onclick=()=>d.close();
 d.addEventListener('close',()=>{document.body.classList.remove('hasdialog'); if(d===big){art.replaceChildren();if(!document.activeElement?.closest('.gallery'))active?.slides[active.i].querySelector('button').focus({preventScroll:true})}});
 d.addEventListener('click',e=>{if(e.target!==d)return;let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)d.close()})
}
big.addEventListener('keydown',e=>{
 const m={ArrowRight:()=>step(1),ArrowLeft:()=>step(-1),'+':()=>zoom(scale*1.4),'=':()=>zoom(scale*1.4),'-':()=>zoom(scale/1.4),'0':()=>pose(1,0,0)};
 if(m[e.key]){e.preventDefault();m[e.key]()}
});
function xy(e){let r=stage.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
stage.addEventListener('wheel',e=>{e.preventDefault();zoom(scale*Math.exp(-e.deltaY*.0017),...xy(e))},{passive:false});
let fingers=new Map(),start=null,span=0,drag=false;
function dist(){let [a,b]=fingers.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
stage.onpointerdown=e=>{
 stage.setPointerCapture(e.pointerId);fingers.set(e.pointerId,xy(e));
 if(fingers.size===1){start=[e.clientX,e.clientY,tx,ty];drag=false}
 if(fingers.size===2){span=dist();drag=true}
};
stage.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return;fingers.set(e.pointerId,xy(e));
 if(fingers.size===2){let n=dist(),[a,b]=fingers.values();if(span)zoom(scale*n/span,(a[0]+b[0])/2,(a[1]+b[1])/2);span=n;return}
 if(!start)return;let dx=e.clientX-start[0],dy=e.clientY-start[1];
 if(Math.hypot(dx,dy)>6)drag=true;
 if(scale>1&&drag)pose(scale,start[2]+dx,start[3]+dy)
};
stage.onpointercancel=()=>{fingers.clear();start=null};
stage.onpointerup=e=>{
 fingers.delete(e.pointerId);if(!start)return;
 if(fingers.size){start=null;return}
 let dx=e.clientX-start[0],dy=e.clientY-start[1];
 if(!drag)zoom(scale===1?2.3:1,...xy(e));else if(scale===1&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)step(dx<0?1:-1);
 start=null
};
window.addEventListener('resize',()=>{if(big.open)pose()});
filter()
})();
