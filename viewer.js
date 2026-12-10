const links=[...document.querySelectorAll('.artwork')];
const dialog=document.querySelector('dialog');
let current=0;
function show(i){current=(i+links.length)%links.length;const image=dialog.querySelector('img');image.src=links[current].href;image.alt=links[current].querySelector('img')?.alt || links[current].getAttribute('aria-label');}
links.forEach((a,i)=>a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();show(i);dialog.showModal()});
dialog.querySelector('[data-close]').onclick=()=>dialog.close();
dialog.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>show(current+Number(b.dataset.step)));
dialog.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1))}};
