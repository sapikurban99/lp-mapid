{
const list=document.querySelector('#sources [role=tablist]');
if(list){const tabs=[...list.querySelectorAll('[role=tab]')],PER=10,sec=document.getElementById('sources');
const q=document.getElementById('ds-q');
// One group per tab: its rows, count badge, empty message and pager.
const groups=tabs.map(b=>{const p=document.getElementById(b.getAttribute('aria-controls'));const rows=[...p.querySelectorAll('.ds-row')];rows.forEach(r=>{r.dataset.q=r.textContent.replace(/\s+/g,' ').toLowerCase()});
const nav=document.createElement('nav');nav.className='ds-pager';nav.setAttribute('aria-label','Pages');nav.hidden=true;p.appendChild(nav);
return{n:b.querySelector('span'),rows,empty:p.querySelector('.ds-empty'),nav,page:1,hits:rows}});
const render=g=>{const total=g.hits.length,pages=Math.max(1,Math.ceil(total/PER));if(g.page>pages)g.page=pages;const s=(g.page-1)*PER,e=Math.min(s+PER,total);
g.rows.forEach(r=>{r.hidden=true});g.hits.forEach((r,i)=>{r.hidden=i<s||i>=e});
if(pages<2){g.nav.hidden=true;g.nav.innerHTML='';return}
g.nav.hidden=false;let h='<p class="ds-pinfo">Showing '+(s+1)+'-'+e+' of '+total+'</p><div class="ds-pbtns"><button type="button" data-pg="prev"'+(g.page===1?' disabled':'')+'>Prev</button>';
for(let i=1;i<=pages;i++)h+='<button type="button" class="ds-pnum" data-pg="'+i+'"'+(i===g.page?' aria-current="page"':'')+'>'+i+'</button>';
g.nav.innerHTML=h+'<button type="button" data-pg="next"'+(g.page===pages?' disabled':'')+'>Next</button></div>'};
let reg='all';const apply=()=>{const w=q?q.value.trim().toLowerCase().split(/\s+/).filter(Boolean):[];groups.forEach(g=>{g.hits=g.rows.filter(r=>(reg==='all'||r.dataset.reg===reg)&&w.every(x=>r.dataset.q.includes(x)));g.page=1;g.n.textContent=g.hits.length;if(g.empty)g.empty.hidden=g.hits.length>0;render(g)})};
groups.forEach(g=>g.nav.addEventListener('click',e=>{const b=e.target.closest('button[data-pg]');if(!b||b.disabled)return;const v=b.dataset.pg;g.page=v==='prev'?g.page-1:v==='next'?g.page+1:+v;render(g);const top=(q?q.closest('.ds-search'):list).getBoundingClientRect().top+window.scrollY-96;window.scrollTo({top,behavior:'smooth'})}));
const pick=(t,f)=>{tabs.forEach((b,i)=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on;if(on&&groups[i].page!==1){groups[i].page=1;render(groups[i])}});if(f)t.focus()};
list.addEventListener('click',e=>{const t=e.target.closest('[role=tab]');if(t)pick(t)});
list.addEventListener('keydown',e=>{const i=tabs.indexOf(document.activeElement);if(i<0)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();pick(tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length],true)}});
if(q)q.addEventListener('input',apply); const segs=[...sec.querySelectorAll('.ds-seg button[data-reg]')];segs.forEach(b=>b.addEventListener('click',()=>{reg=b.dataset.reg;segs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));apply()})); apply();}
}
