'use strict';
const menu=document.querySelector('.mobile-nav');
menu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.open=false}));
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary')?.focus()}});
