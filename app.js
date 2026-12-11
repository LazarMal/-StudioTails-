'use strict';
const homeClips=window.SACMediaPack.clips;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
function bindImages(root=document){window.SACMedia.bind(root)}
const photo=(n,alt='',lazy=true)=>`<img data-img="${n}" alt="${alt}" ${lazy?'loading="lazy" decoding="async"':'fetchpriority="high"'}>`;
const stories=[{date:'2024',title:'A new beginning',text:'S.A.C. Assembly was established in Serbia with a focus on made-to-measure systems and European manufacturing partnerships.',img:'media-v0816/aluminium-profiles-poster'},{date:'2025',title:'Production in motion',text:'Original pleated insect screen door production began in Serbia, strengthening the partnership with KeJe.',img:'press-work'},{date:'Today',title:'Building what’s next',text:'A continued focus on window coverings, insect protection, engineering and flexible manufacturing.',img:'38908429'}];
function openDialog(id){const d=$('#'+id);if(!d.open)d.showModal()}
const heroShots=[homeClips.home+"-poster"];const motionShots=["35649562","35131","34538313","24735","2372","light-detail"];
function makeFrames(el,shots){el.innerHTML=shots.map((n,i)=>`<div class="hero-frame ${i===0?'active':''}">${photo(n,'Conceptual architecture',i!==0)}</div>`).join('');bindImages(el)}
makeFrames($('#hero-frames'),heroShots);makeFrames($('#film-stage'),motionShots);let filmI=0,filmTimer=null;
function setFrame(el,i){$$('.hero-frame',el).forEach((f,j)=>f.classList.toggle('active',j===i))}
// P009 contains a single native looping hero video. Keep one static poster if video is unavailable.
// Main film: continuous two-clip architectural motion loop. Only the dialog close button remains.
const filmVideo=document.createElement('video');filmVideo.playsInline=true;filmVideo.defaultMuted=true;filmVideo.muted=true;filmVideo.controls=false;filmVideo.disablePictureInPicture=true;filmVideo.disableRemotePlayback=true;filmVideo.preload='none';filmVideo.hidden=true;$('#film-stage').append(filmVideo);const playlist=[homeClips.window,homeClips.filmDetail];let filmClip=0,filmFailures=0;
function stillSequence(){filmVideo.hidden=true;clearInterval(filmTimer);if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;filmTimer=setInterval(()=>{if(document.hidden)return;filmI=(filmI+1)%motionShots.length;setFrame($('#film-stage'),filmI)},4200);}
function nextFilm(){if(!$('#film-dialog').open)return;filmVideo.src='assets/'+playlist[filmClip]+'.mp4';filmVideo.load();}
filmVideo.addEventListener('canplay',()=>{if(!$('#film-dialog').open||document.hidden)return;filmVideo.play().then(()=>{filmVideo.hidden=false;clearInterval(filmTimer);}).catch(()=>{});});
filmVideo.addEventListener('error',()=>{if(!$('#film-dialog').open)return;filmFailures++;if(filmFailures<playlist.length){filmClip=(filmClip+1)%playlist.length;nextFilm()}else stillSequence()});
filmVideo.addEventListener('ended',()=>{filmClip=(filmClip+1)%playlist.length;nextFilm()});
$('#play-film').onclick=()=>{filmI=0;filmClip=0;filmFailures=0;setFrame($('#film-stage'),0);openDialog('film-dialog');syncHero();stillSequence();nextFilm()};
$('#film-dialog').addEventListener('close',()=>{clearInterval(filmTimer);filmVideo.pause();filmVideo.hidden=true;filmVideo.removeAttribute('src');filmVideo.load();syncHero()});
document.addEventListener('visibilitychange',()=>{if(!$('#film-dialog').open)return;if(document.hidden)filmVideo.pause();else if(filmVideo.readyState>=2)filmVideo.play().catch(()=>{});});
const rail=$('#story-rail');rail.innerHTML=stories.map(s=>`<article class="story-card">${photo(s.img,s.title,true)}<div class="story-text"><h3>${s.title}</h3><p>${s.text}</p></div></article>`).join('');$('#story-dates').innerHTML=stories.map((s,i)=>`<button data-date="${i}" class="${i===0?'active':''}">${s.date}</button>`).join('');let storyI=0,drag=null;const cards=$$('.story-card'),reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');rail.tabIndex=0;rail.setAttribute('aria-label','Company timeline. Use arrow keys or drag to explore.');
// Free pixel-for-pixel mouse drag. No snap on release, native touch momentum.
let railFrame=0;const clampStory=x=>Math.max(0,Math.min(maxStoryScroll(),x));
function maxStoryScroll(){return Math.max(0,rail.scrollWidth-rail.clientWidth)}
function cardTarget(i){return i===cards.length-1?maxStoryScroll():clampStory(cards[i].offsetLeft-cards[0].offsetLeft)}
function nearestStory(){return cards.reduce((best,c,i)=>Math.abs(cardTarget(i)-rail.scrollLeft)<Math.abs(cardTarget(best)-rail.scrollLeft)?i:best,0)}
function syncStory(){railFrame=0;storyI=nearestStory();$$('[data-date]').forEach((b,j)=>{b.classList.toggle('active',storyI===j);b.setAttribute('aria-current',String(storyI===j))});$$('[data-story]').forEach(b=>b.disabled=+b.dataset.story<0?rail.scrollLeft<=2:rail.scrollLeft>=maxStoryScroll()-2)}
function moveStory(i){i=Math.max(0,Math.min(cards.length-1,i));rail.scrollTo({left:cardTarget(i),behavior:reducedMotion.matches?'instant':'smooth'});}
rail.addEventListener('scroll',()=>{if(!railFrame)railFrame=requestAnimationFrame(syncStory)},{passive:true});
$$('[data-story]').forEach(b=>b.onclick=()=>moveStory(nearestStory()+(+b.dataset.story)));$$('[data-date]').forEach(b=>b.onclick=()=>moveStory(+b.dataset.date));
rail.addEventListener('keydown',e=>{if(e.target!==rail)return;if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();moveStory(e.key==='Home'?0:e.key==='End'?cards.length-1:nearestStory()+(e.key==='ArrowRight'?1:-1))}});
rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||maxStoryScroll()<1)return;e.preventDefault();rail.scrollTo({left:rail.scrollLeft,behavior:'instant'});drag={x:e.clientX,left:rail.scrollLeft,id:e.pointerId};rail.classList.add('dragging');rail.setPointerCapture(e.pointerId);});
rail.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;e.preventDefault();rail.scrollLeft=clampStory(drag.left+drag.x-e.clientX);});
function endDrag(e){if(!drag||(e&&'pointerId'in e&&e.pointerId!==drag.id))return;const id=drag.id;drag=null;rail.classList.remove('dragging');if(rail.hasPointerCapture(id))rail.releasePointerCapture(id);syncStory();}
for(const n of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(n,endDrag);
rail.addEventListener('dragstart',e=>e.preventDefault());window.addEventListener('blur',endDrag);window.addEventListener('resize',syncStory,{passive:true});new ResizeObserver(syncStory).observe(rail);syncStory();
// V08.18: selected existing full-width slots use motion; geometry and sticky behavior are unchanged.
const productFilms={0:'window-coverings',3:'media-v0816/architectural-living'};
$('#product-stack').innerHTML=products.map((o,i)=>`<article class="product-panel"><div class="product-head"><div><span class="mono">[0${i+1}]</span><h3>${o.title}</h3></div><p>${o.text}</p><a class="view" href="${o.url||'detail.html?system='+slugOf(o)}">View</a></div><div class="product-media">${productFilms[i]?`<video class="editorial-motion" data-editorial-clip="${productFilms[i]}" poster="assets/${productFilms[i]}-poster.webp" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback aria-label="${o.title} illustrative footage"></video>`:photo(o.img,o.title)}</div></article>`).join('');
$('#service-list').innerHTML=services.map((o,i)=>`<article class="service-row ${i===0?'active':''}" data-service="${i}"><span class="mono">[0${i+1}]</span><h3>${o.title}</h3><p>${o.text}</p><a class="view" href="${o.url||'detail.html?system='+slugOf(o)}">View</a>${`<div class="mobile-service-media">${photo(o.img,o.title).replace('<img','<img class="mobile-service-image"')}</div>`}</article>`).join('');$('#service-picture').innerHTML=services.map((o,i)=>`<div class="service-layer ${i===0?'active':''}">${photo(o.img,o.title,false)}</div>`).join('');
$('#news-list').innerHTML=news.slice(0,5).map(o=>`<${o.url?'a':'button'} class="news-row" ${o.url?`href="${o.url}" target="_blank" rel="noopener"`:`data-detail="${idOf(o.detail)}" style="width:100%;text-align:left"`}><span class="news-label">${o.date}</span><span class="news-label news-time">${o.type}</span><h3>${o.title}</h3>${photo(o.img,o.title)}</${o.url?'a':'button'}>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-detail]');if(b)detail(registry[+b.dataset.detail]);});
// V08.11b — a single scroll-driven state for the sticky capability media.
const panels=$$('.product-panel'),rows=$$('.service-row'),layers=$$('#service-picture .service-layer');
const desktopMotion=matchMedia('(min-width:801px) and (prefers-reduced-motion:no-preference)');
let revealTimer=0,serviceI=-1,ticking=false;
function setService(idx){
 if(idx===serviceI||!layers[idx])return;
 const previous=serviceI;serviceI=idx;clearTimeout(revealTimer);
 rows.forEach((r,i)=>r.classList.toggle('active',i===idx));
 layers.forEach((layer,i)=>{
  layer.classList.toggle('previous',desktopMotion.matches&&i===previous&&previous!==idx);
  layer.classList.toggle('active',i===idx);
 });
 revealTimer=setTimeout(()=>layers.forEach(l=>l.classList.remove('previous')),720);
 $('#service-count').textContent=`[${String(idx+1).padStart(2,'0')} / ${String(rows.length).padStart(2,'0')}]`;
}
function scrollUpdate(){
 ticking=false;
 if(!rows.length)return;
 const edge=innerHeight*.52;
 let idx=0;
 for(let i=0;i<rows.length;i++){if(rows[i].getBoundingClientRect().top<=edge)idx=i;}
 setService(idx);
}
function queueScroll(){if(!ticking){ticking=true;requestAnimationFrame(scrollUpdate);}}
window.addEventListener('scroll',queueScroll,{passive:true});
window.addEventListener('resize',queueScroll,{passive:true});
desktopMotion.addEventListener?.('change',()=>{layers.forEach(l=>l.classList.remove('previous'));queueScroll();});
rows.forEach((row,i)=>row.addEventListener('focusin',()=>setService(i)));
bindImages();scrollUpdate();
$$('.story-card img').forEach(im=>im.sizes='(max-width:800px) 87vw, 75vw');
$$('.product-media img').forEach(im=>im.sizes='100vw');
$$('.service-layer img').forEach(im=>im.sizes='50vw');
$$('.mobile-service-media img').forEach(im=>im.sizes='100vw');
$$('#news-list img').forEach(im=>im.sizes='(max-width:800px) 105px, 16vw');

// P009: one muted, control-free hero video. All play/pause decisions use one state.
const heroVideo=document.createElement('video');
heroVideo.className='hero-video';heroVideo.muted=true;heroVideo.defaultMuted=true;
heroVideo.loop=true;heroVideo.playsInline=true;heroVideo.controls=false;
heroVideo.disablePictureInPicture=true;heroVideo.disableRemotePlayback=true;
heroVideo.preload='none';heroVideo.poster='assets/'+homeClips.home+'-poster.webp';
heroVideo.setAttribute('aria-hidden','true');
$('#hero-frames').append(heroVideo);
let heroVisible=false,heroFailed=false,heroPlayingRequest=false;
function heroAllowed(){
 return heroVisible&&!heroFailed&&!document.hidden&&!document.querySelector('dialog[open]')&&!reducedMotion.matches&&!navigator.connection?.saveData;
}
function syncHero(){
 if(!heroAllowed()){heroVideo.pause();return;}
 if(!heroVideo.getAttribute('src'))heroVideo.src='assets/'+homeClips.home+'.mp4';
 if(!heroVideo.paused||heroPlayingRequest)return;
 heroPlayingRequest=true;
 heroVideo.play().then(()=>{if(!heroAllowed())heroVideo.pause();}).catch(()=>{}).finally(()=>{heroPlayingRequest=false;});
}
function failHero(){
 if(heroFailed)return;heroFailed=true;heroVideo.pause();heroVideo.classList.remove('ready');
 heroVideo.removeAttribute('src');heroVideo.load();
}
heroVideo.addEventListener('loadedmetadata',()=>{
 if(heroVideo.videoWidth<1280||heroVideo.videoHeight<720)failHero();
});
heroVideo.addEventListener('playing',()=>{
 if(heroAllowed())heroVideo.classList.add('ready');else heroVideo.pause();
});
heroVideo.addEventListener('error',failHero);
const heroObserver=new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting&&entry.intersectionRatio>.05;syncHero();},{threshold:[0,.05,.1]});
heroObserver.observe($('#hero'));
document.addEventListener('visibilitychange',syncHero);
reducedMotion.addEventListener?.('change',syncHero);
navigator.connection?.addEventListener?.('change',syncHero);
new MutationObserver(syncHero).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
window.addEventListener('pageshow',syncHero);

// Keep the previous layout and eliminate only extra home motion / clipping.
const homeMotionStyle=document.createElement('style');
homeMotionStyle.textContent=`
/* V08.11b — P009 motion, scoped to homepage */
#top #hero-frames .hero-frame img{transform:none;transition:none}
#top .product-media:after{display:none}
#top .story-rail{scroll-snap-type:none!important;overscroll-behavior-x:contain}
#top .story-rail:focus-visible{outline:2px solid var(--ink);outline-offset:-2px}
@media(min-width:801px) and (prefers-reduced-motion:no-preference){
 #top .product-panel:not(:last-child){position:sticky;top:min(0px,calc(100svh - 56.27vw))}
 #top .product-panel:last-child{position:relative;top:auto}
}
@media(max-width:800px),(prefers-reduced-motion:reduce){
 #top .product-panel{position:relative;top:auto}
}
@media(prefers-reduced-motion:reduce){
 html{scroll-behavior:auto}
 #top .service-sticky .service-layer{animation:none!important;transition:none!important}
}
`;
document.head.append(homeMotionStyle);

(()=>{const clips=[...document.querySelectorAll('video[data-editorial-clip]')],visible=new Set(),failed=new WeakSet();function sync(){for(const v of clips){if(!visible.has(v)||document.hidden||document.querySelector('dialog[open]')||reducedMotion.matches||navigator.connection?.saveData){v.pause();continue;}if(failed.has(v))continue;if(!v.getAttribute('src'))v.src='assets/'+v.dataset.editorialClip+'.mp4';v.play().catch(()=>{});}}const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target);}sync();},{threshold:.25});for(const v of clips){v.muted=true;v.defaultMuted=true;v.controls=false;v.addEventListener('error',()=>{failed.add(v);v.removeAttribute('src');v.load();},{once:true});io.observe(v);}document.addEventListener('visibilitychange',sync);reducedMotion.addEventListener?.('change',sync);new MutationObserver(sync).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});})();
