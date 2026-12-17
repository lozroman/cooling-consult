(()=>{
'use strict';
const home=document.getElementById('cc-list');
if(!home)return;
const g=(s,ctx=document)=>ctx.querySelector(s),all=(s,ctx=document)=>Array.from(ctx.querySelectorAll(s));
let term=g('#kw'),reset=g('#reset'),status=g('#hits'),empty=g('#empty'),archive=g('.archive'),tabs=all('[data-tab]'),blocks=all('[data-group]'),total=0;
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/³/g,'3').replace(/[^\p{Letter}\p{Number}]+/gu,' ').trim();
const data=blocks.map(el=>{let group=el.dataset.group;let items=all('[data-search-item]',el).map(a=>{total++;return {a,t:norm(a.textContent+' '+(a.dataset.words||''))}});return {el,group,items}});
let chosen='all';
const match=(s,w)=>s.includes(w)||(w.length>4&&s.includes(w.replace(/(иями|ами|ями|ьями|ого|ению|ения|ению|ание|ных|ыми|ами|ые|ах|ев|ов|ей|ом|ям|ым|ий|ая|ия|ое|ю|ы|а|у|е|и|я|ь)$/u,'')));
function filter(){
 let q=norm(term.value).split(' ').filter(Boolean),hits=0,old=0;
 for(const {el,group,items} of data){
  let n=0,visible=chosen==='all'||group===chosen;
  for(const {a,t} of items){let ok=visible&&q.every(w=>match(t,w));a.hidden=!ok;if(ok)n++}
  el.hidden=!n;hits+=n;if(group==='archive')old+=n;
 }
 for(const a of tabs){if(a.dataset.tab===chosen)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 reset.hidden=!term.value;archive.hidden=!old;
 status.textContent='Найдено материалов: '+hits+' из '+total;status.hidden=!term.value||!hits;empty.hidden=hits>0;
}
function save(){history.replaceState({key:term.value,tab:chosen,y:scrollY},'',location.href)}
if('scrollRestoration'in history)history.scrollRestoration='manual';
term.addEventListener('input',()=>{filter();save()});
reset.addEventListener('click',()=>{term.value='';filter();term.focus();save()});
g('#clear-all').addEventListener('click',()=>{term.value='';chosen='all';history.replaceState(null,'','#all');filter();term.focus();save()});
tabs.forEach(t=>t.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();chosen=t.dataset.tab;history.replaceState(null,'','#'+chosen);filter();save()}));
document.addEventListener('click',e=>{
 let a=e.target.closest('a');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;
 let v=a.getAttribute('href')||'';
 if(v==='#top'){e.preventDefault();scrollTo(0,0);return}
 if(v==='#all'&&!a.dataset.tab){e.preventDefault();chosen='all';term.value='';filter();history.replaceState(null,'','#all');scrollTo(0,0);return}
 if(a.hasAttribute('data-search-item'))save();

});
function route(restored){
 let hash=location.hash.slice(1);
 
 const s=history.state;
 let byHash=tabs.find(a=>a.dataset.tab===hash);
 let old=blocks.find(b=>b.id===hash);
 chosen=byHash?hash:old?old.dataset.group:(restored&&s?.tab)||'all';
 term.value=restored&&s?s.key||'':term.value;
 filter();
 if(restored&&s&&s.y!==undefined)window.scrollTo(0,s.y);
 else if(old) old.scrollIntoView();
 else if(byHash)window.scrollTo(0,0);
}
window.addEventListener('popstate',()=>route(true));
window.addEventListener('pageshow',e=>{if(e.persisted)route(true)});
route(true);
})();
