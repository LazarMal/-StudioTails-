'use strict';
(()=>{
const q=s=>document.querySelector(s), eq=q('#enquiry-dialog');
document.addEventListener('click',e=>{
 const en=e.target.closest('[data-enquire]');if(en){e.preventDefault();if(!eq.open)eq.showModal();}
 const close=e.target.closest('[data-close]');if(close){const d=document.getElementById(close.dataset.close);if(d?.open)d.close();}
});
eq?.addEventListener('click',e=>{if(e.target===eq){const r=eq.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)eq.close();}});
q('#enquiry-form')?.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.currentTarget));const body=`Name: ${v.first} ${v.last}\nCompany: ${v.company}\nEmail: ${v.email}\nPhone: ${v.phone}\nInterest: ${v.interest}\n\n${v.message}`;location.href='mailto:office@s-assembly.com?subject='+encodeURIComponent('S.A.C. enquiry / '+v.interest)+'&body='+encodeURIComponent(body);});
})();

/* V08.19 — on-demand UHD film tour. No panorama renderer or video download before opening. */
(()=>{
 const chapters=[
  {title:'Manufacturing',clip:'manufacturing',description:'Metal forming and profile production.'},
  {title:'Engineering',clip:'engineering',description:'Precision tooling and component machining.'},
  {title:'Window coverings',clip:'window-coverings',description:'Light and movement in everyday spaces.'}
 ];
 let dialog,video,description,buttons,status,current=0,opener;
 function create(){
  dialog=document.createElement('dialog');dialog.className='sac-film-tour';dialog.setAttribute('aria-labelledby','sac-film-tour-title');
  dialog.innerHTML='<header class="sac-tour-head"><div><span class="mono">[ S.A.C. / Film studies ]</span><h2 id="sac-film-tour-title">Video tour</h2></div><button type="button" class="sac-tour-close" aria-label="Close video tour">×</button></header><div class="sac-tour-screen"><video muted playsinline loop preload="none" disablepictureinpicture disableremoteplayback aria-label="Illustrative UHD film"></video><p class="sac-tour-status mono" role="status" hidden></p></div><div class="sac-tour-chapters" role="group" aria-label="Choose a film">'+chapters.map((s,i)=>'<button type="button" aria-pressed="false" data-film-chapter="'+i+'"><span class="mono">[0'+(i+1)+']</span><span>'+s.title+'</span></button>').join('')+'</div><div class="sac-tour-note"><p class="sac-tour-description"></p><p class="mono">Illustrative footage / not a recording of S.A.C. facilities.</p></div>';
  document.body.append(dialog);video=dialog.querySelector('video');video.muted=true;video.defaultMuted=true;video.controls=false;description=dialog.querySelector('.sac-tour-description');buttons=[...dialog.querySelectorAll('[data-film-chapter]')];status=dialog.querySelector('.sac-tour-status');
  const close=dialog.querySelector('.sac-tour-close');close.onclick=()=>dialog.close();
  buttons.forEach(b=>b.onclick=()=>select(Number(b.dataset.filmChapter)));
  video.addEventListener('loadedmetadata',()=>{if(!dialog.open)return;if(video.videoWidth<3840||video.videoHeight<2160){video.pause();video.removeAttribute('src');video.load();status.textContent='UHD source unavailable';status.hidden=false;}});
  video.addEventListener('playing',()=>{status.hidden=true;});
  video.addEventListener('error',()=>{if(dialog.open&&video.getAttribute('src')){status.textContent='Film unavailable. Choose another chapter.';status.hidden=false;}});
  dialog.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();opener?.focus({preventScroll:true});});
  document.addEventListener('visibilitychange',()=>{if(!dialog.open)return;if(document.hidden)video.pause();else if(video.getAttribute('src'))video.play().catch(()=>{});});
 }
 function select(i){
  current=Math.max(0,Math.min(chapters.length-1,i));const s=chapters[current];video.pause();video.poster='assets/'+s.clip+'-poster.webp';video.src='assets/'+s.clip+'.mp4';video.setAttribute('aria-label',s.title+' illustrative UHD film');description.textContent=s.description;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===current)));status.textContent='Loading film…';status.hidden=false;video.load();if(!document.hidden)video.play().catch(()=>{if(dialog.open&&video.getAttribute('src')){status.textContent='Select this chapter to retry.';status.hidden=false;}});
 }
 document.addEventListener('click',e=>{const launch=e.target.closest('[data-film-tour]');if(!launch)return;e.preventDefault();opener=launch;if(!dialog)create();if(!dialog.open)dialog.showModal();select(Number(launch.dataset.filmTour)||0);dialog.querySelector('.sac-tour-close').focus({preventScroll:true});});
})();
