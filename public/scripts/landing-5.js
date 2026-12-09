{
const list=document.querySelector('#skills [role=tablist]');
if(list){const tabs=[...list.querySelectorAll('[role=tab]')];
const pick=(t,f)=>{tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on});if(f)t.focus()};
list.addEventListener('click',e=>{const t=e.target.closest('[role=tab]');if(t)pick(t)});
list.addEventListener('keydown',e=>{const i=tabs.indexOf(document.activeElement);if(i<0)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();pick(tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length],true)}});}
document.getElementById('skills')?.addEventListener('click',e=>{const b=e.target.closest('.sk-try');if(!b)return;if(window.mapidAsk)window.mapidAsk(b.dataset.q);else location.href='/playground?ask='+encodeURIComponent(b.dataset.q)+'#agent'});
}