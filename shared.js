'use strict';
(()=>{
const q=s=>document.querySelector(s), eq=q('#enquiry-dialog'),tour=q('#tour-dialog');
document.addEventListener('click',e=>{
 const launch=e.target.closest('[data-tour]'); if(launch){e.preventDefault();if(!tour.open)tour.showModal();window.startTour?.(launch.hasAttribute('data-tour-scene')?Number(launch.dataset.tourScene):undefined);}
 const en=e.target.closest('[data-enquire]');if(en){e.preventDefault();if(!eq.open)eq.showModal();}
 const close=e.target.closest('[data-close]');if(close){const d=document.getElementById(close.dataset.close);if(d?.open)d.close();}
});
eq?.addEventListener('click',e=>{if(e.target===eq){const r=eq.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)eq.close();}});
q('#enquiry-form')?.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.currentTarget));const body=`Name: ${v.first} ${v.last}\nCompany: ${v.company}\nEmail: ${v.email}\nPhone: ${v.phone}\nInterest: ${v.interest}\n\n${v.message}`;location.href='mailto:office@s-assembly.com?subject='+encodeURIComponent('S.A.C. enquiry / '+v.interest)+'&body='+encodeURIComponent(body);});
})();
