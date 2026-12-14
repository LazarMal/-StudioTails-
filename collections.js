/* V08.3 — independent collection & product routes, reference P014/P016/P068. */
(()=>{'use strict';
const mediaClips=window.SACMediaPack.clips;
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const params=new URLSearchParams(location.search), key=params.get('system'), studio='https://lazarmal.github.io/SAC-Assembly-Product-Studio/';
const items={
 'venetian-blinds':{title:'Venetian blinds',sub:'Adjustable light and privacy',img:'34538305',hero:'34538313',video:'window-coverings',gallery:['blind-mechanism','36197104','clip:media-v0816/venetian-sunlight','35102521'],studio:'venetian.html',intro:'Adjustable horizontal slats offer a considered way to manage daylight and privacy. Explore the relationship between the slats, their operating mechanism and the architecture of the opening.',high:['Adjustable slat angle','Light and privacy','Finish and colour','Made-to-measure configuration'],parts:['Headrail','Slats','Lift and tilt mechanism','Ladder support','Bottom rail'],type:'venetian',cta:'38917'},
 'pleated-blinds':{title:'Pleated blinds',sub:'Soft texture and light control',img:'35131',hero:'38917',gallery:['35144','clip:media-v0816/fabric-textures','35130','24818'],intro:'Pleated textiles bring texture and filtered daylight into an interior. Discuss the desired fabric, fit and operating requirements for your project.',high:['Pleated textile','Material selection','Opening requirements','Project-specific options'],parts:['Upper profile','Pleated textile','Guiding system','Operating profile','Lower profile'],type:'pleated',cta:'9040'},
 'roller-blinds':{title:'Roller blinds',sub:'A discreet approach to window shading',img:'30710655',hero:'35649562',gallery:['35146','24791','clip:media-v0816/filtered-daylight','35120'],intro:'A roller system brings a clean, simple visual presence to an opening. Fabric, light transmission and mounting requirements can be considered together for the intended space.',high:['Discreet form','Fabric choices','Mounting requirements','Light management'],parts:['Mounting profile','Roller tube','Fabric','Operating system','Bottom bar'],type:'roller',cta:'34538305'},
 'idd-single':{title:'Inside Day Door — Single',sub:'Inset pleated screen / single panel',img:'12513489',hero:'35361404',gallery:['13872621','38918','24770','press-profile-close'],studio:'insect-door.html',variant:'Single',intro:'A single-panel pleated insect screen for an inset opening. Explore the digital configuration and confirm the required dimensions and installation details with S.A.C.',high:['Inset installation','Single panel','Pleated screen','Configuration preview'],parts:['Top guide','Pleated mesh','Operating profile','Side frame','Bottom guide'],type:'door',cta:'30710655'},
 'idd-double':{title:'Inside Day Door — Double',sub:'Inset pleated screen / double panel',img:'13872621',hero:'12513489',gallery:['35361404','38923','24775','24809'],studio:'insect-door.html',variant:'Double',intro:'A double-panel inset pleated insect screen. Explore the two-panel layout in Product Studio and confirm the final fit and project specifications with S.A.C.',high:['Inset installation','Double panel','Pleated screen','Configuration preview'],parts:['Top guide','Pleated mesh','Operating profiles','Side frames','Bottom guide'],type:'door',cta:'9040'},
 'odd-single':{title:'Outside Day Door — Single',sub:'Surface-mounted pleated screen / single panel',img:'35361404',hero:'13872621',gallery:['12513489','30710655','24773','press-profile-close'],studio:'odd-door.html',variant:'Single',intro:'A surface-mounted single-panel pleated insect screen. Explore the mounting arrangement and the available demonstration configurations in Product Studio.',high:['Surface mounting','Single panel','Pleated screen','Configuration preview'],parts:['Top guide','Pleated mesh','Operating profile','Side frame','Bottom guide'],type:'door',cta:'35649562'},
 'odd-double':{title:'Outside Day Door — Double',sub:'Surface-mounted pleated screen / double panel',img:'35102521',hero:'30710655',gallery:['35361404','38918','24779','24812'],studio:'odd-door.html',variant:'Double',intro:'A double-panel surface-mounted pleated insect screen. Explore the digital model and discuss the opening and mounting requirements with S.A.C.',high:['Surface mounting','Double panel','Pleated screen','Configuration preview'],parts:['Top guide','Pleated mesh','Operating profiles','Side frames','Bottom guide'],type:'door',cta:'12513489'}
};
const collections={
 'window-coverings':{title:'Window coverings',sub:'Considered systems for light, privacy and everyday comfort.',video:mediaClips.window,poster:'window-coverings-poster',intro:'Discover window covering systems that bring together considered materials, dependable engineering and the way daylight moves through a space. Explore the product families below and find the right approach for your opening.',list:['venetian-blinds','pleated-blinds','roller-blinds']},
 'insect-screen-doors':{title:'Insect screen doors',sub:'Made-to-measure insect protection for a connection to the outdoors.',video:mediaClips.insect,poster:'35361404',intro:'Our insect screen systems are designed around the opening and the way people move between inside and outside. Explore inset and surface-mounted pleated door configurations, and discuss the requirements of your project.',list:['idd-single','idd-double','odd-single','odd-double'],gallery:['13872621','35361404','12513489','clip:engineering','press-profile-close','35146','38923','30710655','9040','35649562','35147','24793','35130','clip:media-v0816/fabric-handling','10406128'],screens:true}
};
/* V08.9c — P007 Newsroom: full-width feature, two paired rows, full-width feature, final left card.
 * Geometry follows the captured 1363px FOX layout; article content and imagery remain S.A.C.
 */
if(key==='news'){
 const main=q('main.secondary');
 const entries=[
 ['Original insect screen door production begins in Serbia','Company news','7857523','https://www.keje.nl/en/inspiration-and-advice/keje-commences-production-of-original-insect-screen-doors-in-serbia','02.10.2025'],
 ['A closer look at made-to-measure insect screens','Product focus','13872621','insect-screen-doors'],
 ['The relationship between light, material and space','Design perspective','29973444','materials-finishes'],
 ['From materials to finished systems','Manufacturing','24742','manufacturing'],
 ['Precision in component design','Engineering','5584052','engineering-development'],
 ['Coordinating production and delivery','Partnerships','9594430','partner-solutions'],
 ['Discreet window protection','Product focus','30710655','window-screens']
 ];
 const css=document.createElement('style');css.textContent=`
 .secondary.sac-p007{padding-top:0!important;margin-top:0!important;--news-g:clamp(14px,1.467vw,40px);--news-gap:clamp(60px,7.33vw,210px)}
 .sac-p007 .p007-head{height:clamp(310px,28.03vw,760px);padding:clamp(155px,17.61vw,480px) var(--news-g) 0}
 .sac-p007 .p007-head h1{font-size:clamp(48px,6.235vw,170px);line-height:1;font-weight:400;letter-spacing:-.055em;margin:0}
 .sac-p007 .p007-feature{padding:0 var(--news-g) clamp(52px,5.94vw,165px)}
 .sac-p007 .p007-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:var(--news-g);row-gap:var(--news-gap);padding:var(--news-g) var(--news-g) clamp(100px,12vw,320px);background:#f0eee6}
 .sac-p007 .p007-card{display:block;min-width:0;color:inherit;text-decoration:none;align-self:start}
 .sac-p007 .p007-card.p007-full{grid-column:1/-1}
 .sac-p007 .p007-image{aspect-ratio:1.738;overflow:hidden;background:#e6e3d9}
 .sac-p007 .p007-full .p007-image{aspect-ratio:16/9}
 .sac-p007 .p007-image img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .55s cubic-bezier(.2,.65,.3,1)}
 .sac-p007 .p007-caption{display:flex;flex-direction:column;gap:clamp(7px,.73vw,20px);padding-top:clamp(12px,1.467vw,40px)}
 .sac-p007 .p007-full .p007-caption{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:var(--news-g);align-items:start}
 .sac-p007 .p007-meta{display:flex;align-items:baseline;flex-wrap:wrap;gap:5px 14px;font:clamp(10px,.8vw,17px)/1.3 var(--mono);text-transform:uppercase}
 .sac-p007 .p007-meta span+span{color:#77756a}
 .sac-p007 .p007-card h2{font-size:clamp(18px,1.467vw,39px);line-height:1.25;font-weight:400;letter-spacing:-.035em;margin:0}
 @media(hover:hover){.sac-p007 .p007-card:hover img{transform:scale(1.035)}.sac-p007 .p007-card:hover h2{text-decoration:underline;text-underline-offset:3px}}
 .sac-p007 .p007-card:focus-visible{outline:2px solid currentColor;outline-offset:4px}
 @media(max-width:700px){.sac-p007 .p007-head{height:270px;padding-top:145px}.sac-p007 .p007-feature{padding-bottom:44px}.sac-p007 .p007-grid{grid-template-columns:1fr;gap:44px;padding-bottom:90px}.sac-p007 .p007-full .p007-caption{display:flex}.sac-p007 .p007-image,.sac-p007 .p007-full .p007-image{aspect-ratio:4/3}}
 @media(prefers-reduced-motion:reduce){.sac-p007 .p007-image img{transition:none}}
 `;document.head.append(css);
 main.className='secondary sac-p007';
 const card=([title,type,id,route,date],full=false,priority=false)=>{
 const external=route.startsWith('https://');
 return '<a class="p007-card'+(full?' p007-full':'')+'" href="'+(external?route:'detail.html?system='+route)+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'><div class="p007-image"><img data-img="'+id+'" alt="" '+(priority?'loading="eager" fetchpriority="high"':'loading="lazy"')+' decoding="async"></div><div class="p007-caption"><div class="p007-meta"><span>'+type+'</span><span>'+(date||'Explore')+'</span></div><h2>'+title+'</h2></div></a>';
 };
 main.innerHTML='<section class="p007-head"><h1>Newsroom</h1></section><section class="p007-feature" aria-label="Featured story">'+card(entries[0],true,true)+'</section><section class="p007-grid" aria-label="More news and stories">'+entries.slice(1).map((entry,i)=>card(entry,i===4)).join('')+'</section>';
 document.title='S.A.C. — Newsroom';
 window.SACCollections={rendered:true};window.SACMedia.bind(main);
 qa('.p007-image img',main).forEach(im=>im.sizes=im.closest('.p007-full')?'100vw':'(max-width: 700px) 100vw, 48vw');
 return;
}
const partnerRoute=key==='partner-solutions',companyRoute=key==='systems'||key==='about';
const windowScreensRoute=key==='window-screens',shadingRoute=key==='shading-solutions',materialsRoute=key==='materials-finishes',storyRoute=key==='story';
if(!collections[key]&&!items[key]&&!partnerRoute&&!companyRoute&&!windowScreensRoute&&!shadingRoute&&!materialsRoute&&!storyRoute)return;
window.SACCollections={rendered:true};
const d=collections[key]||items[key],main=q('main.secondary'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const url=k=>'detail.html?system='+k;
const img=(id,alt='',more='')=>`<img data-img="${id}" alt="${alt}" loading="lazy" decoding="async" ${more}>`;
const section=(cl,html)=>{const el=document.createElement('section');el.className=cl;el.innerHTML=html;return el;};
const film=(name,cls='sac-col-video')=>`<video class="${cls}" poster="assets/${name}-poster.webp" data-clip="${name}" muted playsinline loop preload="none" disablepictureinpicture disableremoteplayback aria-label="Illustrative footage"></video>`;
const studioLink=(p,label='Open Product Studio ↗')=>p.studio?`<a class="tag" href="${studio+p.studio}" target="_blank" rel="noopener noreferrer">${label}</a>`:`<button class="tag" type="button" data-enquire>Enquire now ↗</button>`;
const arrows=(label)=>`<div class="arrows"><button type="button" data-prev aria-label="Previous ${label}">←</button><button type="button" data-next aria-label="Next ${label}">→</button></div>`;
function heading(title,sub,parent){return section('sac-col-heading padded',`<div class="mono sac-col-crumb"><a href="${parent?url(parent):'index.html'}">← ${parent?(parent==='window-coverings'?'Window coverings':'Insect screen doors'):'S.A.C.'}</a> / ${title}</div><div class="sac-col-heading-row"><h1>${title}</h1><p class="mono">${sub}</p><a href="#collection-overview" class="sac-col-down" aria-label="Scroll to overview">↓</a></div>`);}
function overview(copy){const s=section('sac-col-overview padded','<h2 class="mono">[Overview]</h2><p>'+copy+'</p>');s.id='collection-overview';return s;}
function gallery(ids){return section('sac-col-gallery padded',`<div class="sac-col-sectionhead"><h2>Gallery</h2>${arrows('image')}</div><div class="sac-col-rail" tabindex="0" role="region" aria-label="Gallery — drag, swipe or use arrow keys">${ids.map((id,i)=>`<figure class="${i%3===1?'narrow':''}">${id.startsWith('clip:')?film(id.slice(5)):img(id,'Illustrative architectural or material study')}</figure>`).join('')}</div><p class="mono sac-col-credit">[Illustrative photography and footage]</p>`);}
function initRail(s){let rail=q('.sac-col-rail',s),prev=q('[data-prev]',s),next=q('[data-next]',s),drag=null,suppress=false;const max=()=>Math.max(0,rail.scrollWidth-rail.clientWidth),clamp=v=>Math.max(0,Math.min(max(),v));const sync=()=>{prev.disabled=rail.scrollLeft<2;next.disabled=rail.scrollLeft>=max()-2;};function shift(n){rail.scrollTo({left:clamp(rail.scrollLeft+n*rail.clientWidth*.72),behavior:reduce.matches?'instant':'smooth'});}prev.onclick=()=>shift(-1);next.onclick=()=>shift(1);rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||max()<1)return;drag={id:e.pointerId,x:e.clientX,left:rail.scrollLeft,moved:false};suppress=false;});rail.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;if(!drag.moved&&Math.abs(e.clientX-drag.x)<6)return;if(!drag.moved){drag.moved=true;rail.setPointerCapture(e.pointerId);rail.classList.add('dragging');}e.preventDefault();rail.scrollLeft=clamp(drag.left+drag.x-e.clientX);});const stop=e=>{if(!drag||(e&&'pointerId'in e&&drag.id!==e.pointerId))return;const id=drag.id;suppress=drag.moved;drag=null;rail.classList.remove('dragging');if(rail.hasPointerCapture(id))rail.releasePointerCapture(id);if(suppress)setTimeout(()=>suppress=false,0);sync();};['pointerup','pointercancel','lostpointercapture'].forEach(t=>rail.addEventListener(t,stop));rail.addEventListener('pointerleave',e=>{if(drag&&!drag.moved)stop(e);});window.addEventListener('blur',stop);rail.addEventListener('dragstart',e=>e.preventDefault());rail.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopPropagation();}},true);rail.addEventListener('keydown',e=>{if(e.target===rail&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home'||e.key==='End')rail.scrollTo({left:e.key==='Home'?0:max(),behavior:'instant'});else shift(e.key==='ArrowRight'?1:-1);}});rail.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync);new ResizeObserver(sync).observe(rail);sync();}
function cta(id){return section('contact-hero sac-col-cta',img(id,'Illustrative architecture')+'<div class="contact-wash"></div><div class="contact-content"><h2>Let’s build what’s next.</h2><div><p>Explore the right system for your next project.</p><button class="tag light" type="button" data-enquire>Enquire now ↗</button></div></div>');}
function previewRow(k){const p=items[k];return `<a class="sac-col-row" href="${url(k)}"><h3>${p.title}</h3><div class="sac-col-rowphoto">${img(p.img,'Illustrative preview')}</div><span class="mono">${p.sub}</span><span class="sac-col-arrow" aria-hidden="true">→</span></a>`;}
function detailList(c){return section('sac-col-list','<div class="sac-col-listhead padded"><h2>Detailing</h2></div>'+c.list.map(previewRow).join('')+(c.screens?`<a class="sac-col-row" href="${url('window-screens')}"><h3>Window screens</h3><div class="sac-col-rowphoto">${img('30710655','Illustrative window')}</div><span class="mono">Discreet window protection</span><span class="sac-col-arrow" aria-hidden="true">→</span></a>`:''));}
function videoTour(title,photo,clip){
 const tour=section('sac-p015-tour padded','<div class="sac-p015-film-frame">'+film(clip)+'<div class="sac-p015-film-card"><h3 class="mono">[▪] '+title+'</h3><p>Illustrative production footage / not S.A.C. facilities.</p><button type="button" class="tag light" data-partner-film>Watch video ↗</button></div></div>');
 const dlg=document.createElement('dialog');dlg.className='sac-col-film-dialog';dlg.setAttribute('aria-label',title);dlg.innerHTML='<button type="button" class="film-close" aria-label="Close video">×</button>'+film(clip);document.body.append(dlg);const v=q('video',dlg),b=q('[data-partner-film]',tour);b.onclick=()=>{dlg.showModal();v.src='assets/'+clip+'.mp4';v.play().catch(()=>{});};q('button',dlg).onclick=()=>dlg.close();dlg.addEventListener('close',()=>{v.pause();v.removeAttribute('src');v.load();b.focus({preventScroll:true});});document.addEventListener('visibilitychange',()=>{if(dlg.open){if(document.hidden)v.pause();else v.play().catch(()=>{});}});
 return tour;
}
function virtualTour(scene,photo,title){
 const clip=scene===0?'media-v0816/aluminium-profiles':'media-v0816/profile-finishing';
 return `<article class="sac-col-experience-row padded"><div><span class="mono">[Production study]</span><h2>${scene===0?'Profile preparation':'Surface finishing'}</h2><p>Illustrative manufacturing footage</p></div><div class="sac-col-experience-media">${film(clip)}<div class="sac-col-experience-action"><button type="button" class="tag" data-film-tour="${scene===0?0:1}">Explore video tour ↗</button></div></div></article>`;
}
function collection(c){main.className='secondary sac-collection'+(c.screens?' sac-p016':'');const cover=section('sac-col-cover',c.video?film(c.video):img(c.poster,'Illustrative architecture','fetchpriority="high"'));cover.insertAdjacentHTML('beforeend','<span class="sac-col-cover-note mono">Illustrative media</span>');const children=[heading(c.title,c.sub),cover,overview(c.intro),detailList(c)];
 if(c.screens){
  children.push(gallery(c.gallery),videoTour('Assembly video study','press-work',mediaClips.insectMaterial));
  children.push(section('sac-col-experiences',virtualTour(0,'7857523','Machine shop 01')+virtualTour(2,'press-profile-close','Machine shop 02')));
 }
 main.replaceChildren(...children);
}
function diagram(p){const x=120,y=52,w=300,h=370;const line=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;let middle='';if(p.type==='venetian')middle=Array.from({length:13},(_,i)=>`<path d="M${x} ${y+36+i*23}h${w}l18 -11H${x+18}Z"/>`).join('');else if(p.type==='door')middle=Array.from({length:14},(_,i)=>line(x+i*22,y+24,x+i*22,y+h-20)).join('')+`<rect x="${x}" y="${y+24}" width="${w}" height="${h-44}"/>`;else if(p.type==='pleated')middle=Array.from({length:15},(_,i)=>`<path d="M${x} ${y+25+i*22}h${w}l12 -8H${x+12}Z"/>`).join('');else middle=`<rect x="${x}" y="${y+25}" width="${w}" height="${h-45}"/><path d="M${x} ${y+25}l18 -11h${w}"/>`;
const body=[`<rect x="${x-10}" y="${y-10}" width="${w+20}" height="30"/><path d="M${x-10} ${y-10}l18 -11h${w+20}v30l-18 11"/>`,middle,p.type==='door'?`<rect x="${x+(p.variant==='Double'?w/2-7:w-12)}" y="${y+18}" width="14" height="${h-36}"/>${p.variant==='Double'?`<rect x="${x+w/2+8}" y="${y+18}" width="14" height="${h-36}"/>`:""}`:`<path d="M${x+20} ${y+24}v${h-48}m${w-40} -${h-48}v${h-48}" stroke-dasharray="4 5"/><circle cx="${x+w+32}" cy="${y+25}" r="10"/><path d="M${x+w+32} ${y+35}v80"/>`,`<path d="M${x-10} ${y+20}v${h-40}m${w+20} -${h-40}v${h-40}"/>`,`<rect x="${x-10}" y="${y+h-20}" width="${w+20}" height="20"/><path d="M${x-10} ${y+h}l18 -11h${w+20}"/>`];return `<svg class="sac-col-diagram" viewBox="0 0 570 490" role="img" aria-label="Conceptual component diagram; not a technical drawing"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" transform="translate(45 10) skewY(-8)">${body.map((a,i)=>`<g data-layer="${i}">${a}</g>`).join('')}</g></svg>`;}
function anatomy(p){const el=section('sac-col-anatomy padded',`<div class="sac-col-anatomy-left"><div class="sac-col-parts" role="group" aria-label="Conceptual components">${p.parts.map((t,i)=>`<button type="button" data-part="${i}" aria-pressed="${i===0}">${t}</button>`).join('')}</div><div class="sac-col-spec"><div><span>System</span><span>${p.title}</span></div><div><span>Configuration</span><span>${p.variant||'Project-specific'}</span></div><div><span>Dimensions &amp; finish</span><span>Confirm with S.A.C.</span></div><div><span>Technical information</span><span>Request verified documentation</span></div></div></div><div class="sac-col-anatomy-right"><div class="sac-col-anatomy-head mono"><span>[Components &amp; dimensions]</span><span data-part-count>01 / 05</span></div>${diagram(p)}<p class="mono sac-col-credit">[Concept diagram / not to scale or a manufacturing drawing]</p></div>`);const bs=qa('[data-part]',el),layers=qa('[data-layer]',el);function activate(i){bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));layers.forEach((g,j)=>g.classList.toggle('active',i===j));q('[data-part-count]',el).textContent=String(i+1).padStart(2,'0')+' / 05';}bs.forEach((b,i)=>{b.onclick=()=>activate(i);b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')activate(i);});b.addEventListener('focus',()=>activate(i));});activate(0);return el;}

/* V08.12 — P068 Stage 10. P064 is a secondary visual reference for this
   stage-detail pattern. P068 captured anchors at 1363px:
   H1 20/304; Overview 20/1234; Highlights 20/1616; Gallery 20/2132;
   component list 20/3099; dimensions label 691/3107.
   Do not reproduce unloaded/empty screenshot regions as artificial whitespace. */
function product(p){
 main.className='secondary sac-collection sac-product sac-p068';
 const styles=document.createElement('style');styles.textContent=`
 .sac-p068{padding-top:0!important;--p068-g:clamp(14px,1.467vw,40px);--p068-title:clamp(30px,2.934vw,76px)}
 .sac-p068 .padded{padding-inline:var(--p068-g)}
 .sac-p068 .p068-heading{position:relative;height:clamp(245px,29.35vw,780px)}
 .sac-p068 .p068-heading .sac-col-crumb{top:calc(var(--head,72px) + 24px);left:var(--p068-g)}
 .sac-p068 .p068-heading h1{position:absolute;left:var(--p068-g);top:22.3vw;width:70%;max-width:720px;font-size:var(--p068-title);line-height:1.2;font-weight:400;letter-spacing:-.045em}
 .sac-p068 .sac-product-cover{height:auto;min-height:0;aspect-ratio:16/9}
 .sac-p068 .sac-product-frames{overflow:hidden}
 .sac-p068 .sac-product-frames img,.sac-p068 .sac-product-frames video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
 .sac-p068 .sac-product-controls{z-index:2;left:var(--p068-g);right:var(--p068-g);bottom:var(--p068-g)}
 .sac-p068 .sac-product-controls .arrows button{width:clamp(36px,2.94vw,70px);height:clamp(36px,2.94vw,70px)}
 .sac-p068 .sac-product-controls .tag,.sac-p068 .sac-col-watch{padding:12px 16px;font:11px/1.3 var(--mono);text-transform:uppercase}
 .sac-p068 .p068-overview{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--p068-g);align-items:start;padding-block:clamp(60px,4.94vw,135px) clamp(70px,8vw,190px);min-height:33.1vw}
 .sac-p068 .p068-overview-label{display:flex;flex-direction:column;align-items:flex-start;gap:28px}
 .sac-p068 .p068-overview h2,.sac-p068 .p068-related h2{font:12px/1.3 var(--mono);letter-spacing:0}
 .sac-p068 .p068-overview p{font-size:clamp(21px,1.83vw,46px);line-height:1.25;letter-spacing:-.035em;max-width:100%;margin:0}
 .sac-p068 .p068-overview-copy .mono{display:block;margin-top:22px}
 .sac-p068 .p068-highlights{min-height:37.85vw;padding-bottom:clamp(75px,9vw,200px)}
 .sac-p068 .p068-highlights h2,.sac-p068 .sac-col-sectionhead h2{font-size:var(--p068-title);font-weight:400;letter-spacing:-.045em;line-height:1.2}
 .sac-p068 .p068-highlights h2{margin-bottom:clamp(32px,3.8vw,90px)}
 .sac-p068 .p068-highlights dl{margin:0;border-bottom:1px dotted var(--line)}
 .sac-p068 .p068-highlights dl>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--p068-g);padding:clamp(14px,1.1vw,28px) 0;border-top:1px dotted var(--line)}
 .sac-p068 .p068-highlights dt,.sac-p068 .p068-highlights dd{margin:0;font:clamp(10px,.88vw,22px)/1.35 var(--mono);text-transform:uppercase}
 .sac-p068 .p068-highlights dt{font-weight:600}
 .sac-p068 .sac-col-gallery{padding-top:0;min-height:69vw;padding-bottom:clamp(70px,13vw,290px)}
 .sac-p068 .sac-col-sectionhead{padding-bottom:clamp(20px,2.5vw,56px)}
 .sac-p068 .sac-col-rail{gap:var(--p068-g)}
 .sac-p068 .sac-col-rail figure{flex-basis:74.3%;height:clamp(280px,45vw,1050px)}
 .sac-p068 .sac-col-rail figure.narrow{flex-basis:45%}
 .sac-p068 .sac-col-anatomy{border-top:1px dotted var(--line);grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--p068-g);padding-top:clamp(34px,3.2vw,85px);padding-bottom:clamp(80px,13vw,280px);min-height:64vw}
 .sac-p068 .sac-col-anatomy-left{justify-content:flex-start;gap:clamp(80px,13vw,260px)}
 .sac-p068 .sac-col-parts button{font-size:clamp(23px,2.2vw,55px);line-height:1.25;max-width:100%;overflow-wrap:anywhere}
 .sac-p068 .sac-col-spec{width:65.65%;max-width:100%}
 .sac-p068 .sac-col-spec>div{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;padding:12px 0;overflow-wrap:anywhere}
 .sac-p068 .sac-col-anatomy-head{padding-top:8px}
 .sac-p068 .sac-col-anatomy-right{min-width:0;align-self:start}
 .sac-p068 .sac-col-diagram{max-height:70svh;min-height:250px}
 .sac-p068 .p068-related{padding-block:clamp(55px,9vw,200px) clamp(80px,13vw,280px)}
 .sac-p068 .p068-related .sac-col-experience-row{padding-bottom:0;grid-template-columns:minmax(0,41%) minmax(0,1fr);gap:var(--p068-g)}
 .sac-p068 .p068-related .sac-col-experience-media{aspect-ratio:16/9}
 .sac-p068 .p068-related .sac-col-experience-media .tag{max-width:calc(100% - 24px);white-space:normal;text-align:center}
 .sac-p068 .sac-col-cta{height:68.4vw;max-height:1600px;min-height:480px}
 .sac-p068 .sac-col-cta .contact-content{padding:clamp(30px,4.4vw,100px) var(--p068-g);gap:var(--p068-g)}
 .sac-p068 .sac-col-cta .contact-content h2{font-size:var(--p068-title);line-height:1.2;max-width:39.6vw}
 .sac-p068 .sac-col-cta .contact-content p{font-size:clamp(15px,1.1vw,28px);max-width:24vw}
 .sac-p068 a:focus-visible,.sac-p068 button:focus-visible{outline:2px solid currentColor;outline-offset:3px}
 @media(max-width:700px){
  .sac-p068 .p068-heading{height:245px}.sac-p068 .p068-heading h1{top:auto;bottom:25px;width:calc(100% - 2*var(--p068-g))}
  .sac-p068 .sac-product-cover{height:60svh;min-height:320px;aspect-ratio:auto}
  .sac-p068 .p068-overview{grid-template-columns:1fr;gap:28px;min-height:0;padding-block:65px 80px}
  .sac-p068 .p068-highlights{min-height:0;padding-bottom:85px}
  .sac-p068 .p068-highlights dl>div{grid-template-columns:minmax(0,42%) minmax(0,1fr);gap:12px}
  .sac-p068 .sac-col-gallery{min-height:0;padding-bottom:85px}
  .sac-p068 .sac-col-rail figure{flex-basis:86%;height:68vw;min-height:220px}.sac-p068 .sac-col-rail figure.narrow{flex-basis:60%}
  .sac-p068 .sac-col-anatomy{grid-template-columns:1fr;min-height:0;gap:35px}
  .sac-p068 .sac-col-anatomy-left{gap:35px}.sac-p068 .sac-col-spec{width:100%}
  .sac-p068 .sac-col-diagram{max-height:none;min-height:0}
  .sac-p068 .p068-related .sac-col-experience-row{grid-template-columns:1fr;gap:24px}
  .sac-p068 .sac-col-cta{height:75svh;min-height:420px}
  .sac-p068 .sac-col-cta .contact-content h2,.sac-p068 .sac-col-cta .contact-content p{max-width:100%}
 }
 @media(prefers-reduced-motion:reduce){.sac-p068 .sac-col-diagram [data-layer]{transition:none}}
 `;document.head.append(styles);
 const parent=p.type==='door'?'insect-screen-doors':'window-coverings';
 const head=section('p068-heading padded','<div class="mono sac-col-crumb"><a href="'+url(parent)+'">← '+(p.type==='door'?'Insect screen doors':'Window coverings')+'</a></div><h1>'+p.title+'</h1>');
 const sources=p.video?[null,p.hero,p.img]:[p.hero,p.img];
 let current=0;
 const cover=section('sac-col-cover sac-product-cover','<div class="sac-product-frames">'+(p.video?film(p.video):img(sources[0],'Illustrative product setting','fetchpriority="high"'))+'</div><div class="sac-product-controls">'+arrows('view')+(p.video?'<button type="button" class="sac-col-watch mono">▪ Watch full video ▪</button>':studioLink(p,'Explore configuration ↗'))+'</div><span class="sac-col-cover-note mono">Illustrative media</span>');
 const frames=q('.sac-product-frames',cover);
 function select(i){
  current=(i+sources.length)%sources.length;
  qa('video',frames).forEach(v=>v.pause());
  frames.innerHTML=sources[current]===null?film(p.video):img(sources[current],'Illustrative view','fetchpriority="high"');
  window.SACMedia.bind(frames);qa('img',frames).forEach(im=>im.sizes='100vw');bindFilms(frames);
 }
 q('[data-prev]',cover).onclick=()=>select(current-1);
 q('[data-next]',cover).onclick=()=>select(current+1);
 if(p.video){
  const dlg=document.createElement('dialog');dlg.className='sac-col-film-dialog';dlg.setAttribute('aria-label','Product film');
  dlg.innerHTML='<button type="button" class="film-close" aria-label="Close film">×</button>'+film(p.video);document.body.append(dlg);
  const v=q('video',dlg),watch=q('.sac-col-watch',cover);
  watch.onclick=()=>{if(!dlg.open)dlg.showModal();v.src='assets/'+p.video+'.mp4';v.play().catch(()=>{});};
  q('button',dlg).onclick=()=>dlg.close();
  dlg.addEventListener('close',()=>{v.pause();v.removeAttribute('src');v.load();watch.focus({preventScroll:true});});
  document.addEventListener('visibilitychange',()=>{if(dlg.open){if(document.hidden)v.pause();else v.play().catch(()=>{});}});
 }
 const intro=section('p068-overview padded','<div class="p068-overview-label"><h2>[Overview]</h2><a class="tag" href="#product-dimensions">Product details ↘</a></div><div class="p068-overview-copy"><p>'+p.intro+'</p><span class="mono">'+p.sub+'</span></div>');intro.id='collection-overview';
 const labels={venetian:['Operation','Light control','Finish','Configuration'],pleated:['Textile','Materials','Fit','Options'],roller:['Form','Materials','Installation','Light control'],door:['Installation','Panel configuration','Mesh','Digital preview']}[p.type];
 const highlights=section('p068-highlights padded','<h2>Highlights</h2><dl><div><dt>System</dt><dd>'+p.title+'</dd></div>'+p.high.map((t,i)=>'<div><dt>'+labels[i]+'</dt><dd>'+t+'</dd></div>').join('')+'</dl>');
 const gal=gallery(p.gallery);
 const dimensions=anatomy(p);dimensions.id='product-dimensions';
 q('.sac-col-anatomy-head span',dimensions).textContent='[Dimensions and components]';
 const related=section('p068-related','<article class="sac-col-experience-row padded"><div><h2>['+(p.studio?'Product Studio / Interactive view':'Product information')+']</h2>'+(p.variant?'<p>Select '+p.variant.toLowerCase()+' door in the configurator.</p>':'')+'</div><div class="sac-col-experience-media">'+img(p.type==='door'?'34558615':p.type==='venetian'?'29973444':p.type==='pleated'?'36346072':'2372','Illustrative setting')+'<div class="sac-col-experience-action">'+studioLink(p,p.studio?'Explore 3D configuration ↗':'Request product details ↗')+'</div></div></article>');
 main.replaceChildren(head,cover,intro,highlights,gal,dimensions,related,cta(p.cta));
}
const filmStates=new Map();let observer=new IntersectionObserver(entries=>{entries.forEach(e=>{const s=filmStates.get(e.target);if(s)s.visible=e.isIntersecting;});syncFilms();},{threshold:.12});
function syncFilms(){for(const [v,s] of filmStates){if(!v.isConnected){observer.unobserve(v);filmStates.delete(v);continue;}if(!s.visible||document.hidden||q('dialog[open]')||reduce.matches||navigator.connection?.saveData){v.pause();continue;}if(s.failed)continue;if(!v.getAttribute('src'))v.src='assets/'+v.dataset.clip+'.mp4';v.play().catch(()=>{});}}
function bindFilms(root){qa('video[data-clip]',root).forEach(v=>{if(filmStates.has(v))return;v.controls=false;v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;const s={visible:false,failed:false};filmStates.set(v,s);observer.observe(v);v.addEventListener('error',()=>{s.failed=true;v.removeAttribute('src');v.load();},{once:true});});}

/* P015 Basecamp: heading, cover, overview, four numbered rows, gallery, video tour, footer. */
function partnerPage(){
 main.className='secondary sac-collection sac-p015';
 const rows=[
 ['Project requirements','Discuss the intended opening and the requirements of your project.',['Application','Dimensions','Configuration'],'38908429'],
 ['Materials & components','Consider material, finish and component requirements.',['Material selection','Operating requirements','Finish options'],'35109'],
 ['Engineering & development','Discuss the fit between design, functionality and assembly.',['System design','Technical information','Component requirements'],'9618131'],
 ['Manufacturing partnership','Discuss assembly, coordination and delivery requirements with S.A.C.',['Assembly','Order coordination','Partner enquiries'],'35383622']
 ];
 const blocks=section('sac-p015-rows',rows.map(([t,copy,bullets,id],i)=>'<article class="sac-p015-row"><div><span class="mono">[0'+(i+1)+']</span><h3>'+t+'</h3></div><div><p>'+copy+'</p><ul>'+bullets.map(b=>'<li>'+b+'</li>').join('')+'</ul></div><figure>'+img(id,t+' — illustrative image')+'</figure></article>').join(''));
 const tour=videoTour('Manufacturing video tour','7857523','manufacturing');
 main.replaceChildren(heading('Partner solutions','Made-to-measure solutions for European partners.'),section('sac-col-cover',film(mediaClips.partner)+'<span class="sac-col-cover-note mono">Illustrative media</span>'),overview('Discuss your requirements with S.A.C., from product selection and components to assembly and project coordination.'),blocks,gallery(['35118','24809','clip:media-v0816/colour-selection','24742','press-profile-close','35146']),tour);
 document.title='S.A.C. — Partner solutions';
}


/* V08.7b/c — P002 Filming / Our systems and P006 About. Dedicated route composition. */
function companyPage(){
 const about=key==='about';
 main.className='secondary sac-collection sac-company-page '+(about?'sac-p006':'sac-p002');
 const style=document.createElement('style');style.textContent=
 '.sac-company-page{--cp-g:clamp(14px,1.467vw,30px);--cp-title:clamp(30px,2.934vw,58px)}'+
 '.sac-company-page .padded{padding-inline:var(--cp-g)}'+
 '.sac-company-page .cp-hero{height:clamp(550px,66vw,1040px);position:relative;isolation:isolate;overflow:hidden;background:#3e4037;color:white}'+
 '.sac-company-page .cp-hero>img,.sac-company-page .cp-hero>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'+
 '.sac-company-page .cp-shade{position:absolute;inset:0;background:linear-gradient(0deg,#1119 0%,transparent 70%);pointer-events:none}'+
 '.sac-company-page .cp-title{position:absolute;left:var(--cp-g);bottom:20%;width:48%;font-size:var(--cp-title);line-height:1.2;letter-spacing:-.045em}'+
 '.sac-company-page .cp-scroll{position:absolute;left:var(--cp-g);bottom:var(--cp-g);color:white}'+
 '.sac-company-page .cp-note{position:absolute;right:var(--cp-g);bottom:var(--cp-g);font-size:10px;text-align:right;color:white}'+
 '.sac-company-page .cp-overview{padding-block:clamp(110px,15vw,280px) clamp(90px,9vw,170px)}'+
 '.sac-company-page .cp-overview h2,.sac-company-page .cp-label{font:12px/1.3 var(--mono);letter-spacing:0}'+
 '.sac-company-page .cp-overview p{margin:clamp(38px,5vw,90px) 0 0 50%;max-width:48%;font-size:clamp(23px,2.4vw,45px);line-height:1.2;letter-spacing:-.04em}'+
 '.sac-company-page .cp-benefits{display:grid;grid-template-columns:15.5% 1fr;gap:var(--cp-g);padding-block:clamp(40px,5vw,95px) clamp(90px,11vw,210px);border-top:1px solid var(--line)}'+
 '.sac-company-page .cp-benefit-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--cp-g)}'+
 '.sac-company-page .cp-benefit-grid article{border-top:1px dotted var(--line);padding-top:20px;min-height:clamp(200px,20vw,370px)}'+
 '.sac-company-page .cp-benefit-grid h3{font-size:clamp(22px,2.2vw,39px);margin:25px 0 18px;line-height:1.2}'+
 '.sac-company-page .cp-benefit-grid p,.sac-company-page .cp-copy p{font-size:clamp(15px,1.25vw,23px);line-height:1.4;max-width:420px}'+
 '.sac-company-page .cp-catalog{padding-bottom:clamp(90px,10vw,180px)}'+
 '.sac-company-page .cp-catalog>.cp-label{padding-bottom:clamp(35px,5vw,90px)}'+
 '.sac-company-page .cp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--line)}'+
 '.sac-company-page .cp-card{display:flex;flex-direction:column;position:relative;padding:var(--cp-g);background:var(--paper);min-width:0;gap:20px;transition:background .25s,color .25s}'+
 '.sac-company-page .cp-card h3{font-size:var(--cp-title);line-height:1.2}'+
 '.sac-company-page .cp-card figure{aspect-ratio:1.45;overflow:hidden;background:#e5e2d7}'+
 '.sac-company-page .cp-card img,.sac-company-page .cp-area img,.sac-company-page .cp-service img{transition:transform .55s cubic-bezier(.2,.7,.2,1)}'+
 '.sac-company-page .cp-card p{font-size:16px;line-height:1.4;max-width:80%}'+
 '.sac-company-page .cp-card .cp-link{display:flex;justify-content:space-between;align-items:center;font:12px/1.3 var(--mono)}'+
 '.sac-company-page .cp-stories{padding-block:clamp(75px,9vw,170px);border-top:1px solid var(--line)}'+
 '.sac-company-page .cp-stories h2,.sac-company-page .cp-section-title{font-size:var(--cp-title);line-height:1.2}'+
 '.sac-company-page .cp-story-layout{display:grid;grid-template-columns:1fr 1fr;gap:var(--cp-g);padding-top:45px}'+
 '.sac-company-page .cp-story-cover{aspect-ratio:1.1;overflow:hidden;align-self:start}'+
 '.sac-company-page .cp-story-row{display:grid;grid-template-columns:minmax(0,1fr) 28%;gap:12px;min-height:clamp(115px,12vw,220px);padding:12px 0;border-top:1px dotted var(--line)}'+
 '.sac-company-page .cp-story-row h3{font-size:clamp(18px,1.467vw,26px);line-height:1.25;margin-top:12px;letter-spacing:-.025em}'+
 '.sac-company-page .cp-story-row figure{aspect-ratio:1;overflow:hidden}'+
 '.sac-company-page .cp-people{padding-block:clamp(70px,10vw,190px)}'+
 '.sac-company-page .cp-people .cp-label{margin-bottom:35px}'+
 '.sac-company-page .cp-team-photo{height:clamp(260px,37vw,650px);overflow:hidden;margin-bottom:12px}'+
 '.sac-company-page .cp-areas{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(20px,3vw,56px) var(--cp-g);margin-top:35px}'+
 '.sac-company-page .cp-area figure{aspect-ratio:1;overflow:hidden;margin-bottom:15px}'+
 '.sac-company-page .cp-area h3{font-size:clamp(18px,1.467vw,26px);line-height:1.25;letter-spacing:-.03em}'+
 '.sac-company-page .cp-area .mono{display:block;margin-top:8px}'+
 '.sac-company-page .cp-services{padding-block:clamp(60px,8vw,155px)}'+
 '.sac-company-page .cp-services .sac-col-rail{gap:var(--cp-g)}'+
 '.sac-company-page .cp-service{display:block;position:relative;flex:0 0 72%;height:clamp(300px,43vw,760px);overflow:hidden;isolation:isolate;color:white;background:#252722}'+
 '.sac-company-page .cp-service img{position:absolute;inset:0;object-fit:cover}'+
 '.sac-company-page .cp-service:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#1119,transparent 85%);pointer-events:none}'+
 '.sac-company-page .cp-service div{position:absolute;z-index:1;inset:var(--cp-g);display:flex;flex-direction:column;justify-content:space-between;max-width:55%}'+
 '.sac-company-page .cp-service h3{font-size:clamp(26px,2.2vw,42px);line-height:1.25}'+
 '.sac-company-page .cp-service p{font-size:16px;line-height:1.4}'+
 '.sac-company-page .cp-history{padding-block:clamp(85px,10vw,190px);display:grid;grid-template-columns:42% 1fr;gap:var(--cp-g)}'+
 '.sac-company-page .cp-history figure{height:clamp(400px,57vw,1000px);overflow:hidden}'+
 '.sac-company-page .cp-copy{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:28px;padding-left:var(--cp-g)}'+
 '.sac-company-page .cp-values{display:grid;grid-template-columns:42% 1fr;gap:var(--cp-g);padding-block:clamp(100px,12vw,220px);border-block:1px solid var(--line)}'+
 '.sac-company-page .cp-values article{padding:28px 0;border-top:1px dotted var(--line)}'+
 '.sac-company-page .cp-values h3{font-size:clamp(25px,2.2vw,42px);line-height:1.2;margin-bottom:15px}'+
 '.sac-company-page .cp-values p{font-size:18px;line-height:1.4;max-width:520px}'+
 '.sac-company-page .cp-what{padding-block:clamp(60px,8vw,150px)}'+
 '.sac-company-page .cp-what .cp-label{margin-bottom:45px}'+
 '.sac-company-page .cp-what-row{display:grid;grid-template-columns:42% 1fr;gap:var(--cp-g);margin-bottom:var(--cp-g);background:#efede3;padding:var(--cp-g)}'+
 '.sac-company-page .cp-what-row figure{height:clamp(250px,34vw,590px);overflow:hidden}'+
 '@media(hover:hover){.sac-company-page .cp-card:hover{background:#171713;color:white}.sac-company-page .cp-card:hover img,.sac-company-page .cp-area:hover img,.sac-company-page .cp-service:hover img{transform:scale(1.035)}.sac-company-page .cp-story-row:hover h3{text-decoration:underline}}'+
 '@media(max-width:700px){.sac-company-page .cp-hero{height:72svh;min-height:480px}.sac-company-page .cp-title{width:90%;bottom:18%}.sac-company-page .cp-overview p{margin-left:0;max-width:100%}.sac-company-page .cp-benefits,.sac-company-page .cp-benefit-grid,.sac-company-page .cp-story-layout,.sac-company-page .cp-history,.sac-company-page .cp-values,.sac-company-page .cp-what-row{grid-template-columns:1fr}.sac-company-page .cp-benefit-grid article{min-height:0;padding-bottom:28px}.sac-company-page .cp-grid{grid-template-columns:1fr}.sac-company-page .cp-areas{grid-template-columns:repeat(2,minmax(0,1fr))}.sac-company-page .cp-service{flex-basis:88%}.sac-company-page .cp-service div{max-width:85%}.sac-company-page .cp-copy{padding-left:0;padding-block:24px}.sac-company-page .cp-history figure{height:65vw;min-height:260px}.sac-company-page .cp-note{font-size:9px;max-width:50%}}'+
 '@media(prefers-reduced-motion:reduce){.sac-company-page *{transition:none!important}}';
 document.head.append(style);
 const label=t=>'<h2 class="cp-label mono">['+t+']</h2>';
 const photo=(id,alt='Illustrative image')=>'<figure>'+img(id,alt)+'</figure>';
 const cap=[
 ['Window coverings','34538305','window-coverings','Considered systems for light, privacy and comfort.'],
 ['Insect screen doors','35361404','insect-screen-doors','Made-to-measure inset and surface-mounted solutions.'],
 ['Window screens','30710655','window-screens','Discreet protection designed around the opening.'],
 ['Shading solutions','35649562','shading-solutions','Architectural shading, materials and daylight.']
 ];
 const services=[
 ['Manufacturing','35383622','manufacturing','Assembly and production coordination.'],
 ['Engineering & development','38908429','engineering-development','Components, precision and system design.'],
 ['Materials & finishes','35125','materials-finishes','Explore colour, texture and finish.'],
 ['Partner solutions','10375904','partner-solutions','Discuss the requirements of your next project.']
 ];
 const areas=[
 ['Production & assembly','7857523','manufacturing','Assembly requirements'],
 ['System design','5584052','engineering-development','Design & development'],
 ['Material selection','38139755','materials-finishes','Material & finish'],
 ['Insect screen systems','12513489','insect-screen-doors','Product information'],
 ['Window coverings','34538313','window-coverings','Light & comfort'],
 ['Project coordination','9594430','partner-solutions','Partner enquiries'],
 ['Quality requirements','24742','manufacturing','Consistency & verification'],
 ['Configuration','15764116','systems','Digital product information'],
 ['Window protection','9040','window-screens','Opening requirements'],
 ['Shading applications','35102521','shading-solutions','Architecture & daylight']
 ];
 const title=about?'Built around people.<br>Designed for everyday life.':'Systems that shape the way<br>we live with light.';
 const hero=section('cp-hero',(about?film(mediaClips.about):img('36197104','Illustrative architecture and window coverings','fetchpriority="high"'))+'<div class="cp-shade"></div><h1 class="cp-title">'+title+'</h1><a class="cp-scroll mono" href="#company-overview">Scroll down ↓</a><span class="cp-note mono">Illustrative '+(about?'footage':'image')+'</span>');
 const intro=section('cp-overview padded',label('Overview')+'<p>'+(about?'Based in Zrenjanin, Serbia, S.A.C. Assembly brings together manufacturing, engineering and made-to-measure systems for European partners.':'Discover the relationships between daylight, privacy, insect protection and the architecture of an opening. Explore our product families and the options available for your project.')+'</p>');
 intro.id='company-overview';
 const benefits=section('cp-benefits padded',label('Key benefits')+'<div class="cp-benefit-grid">'+[
 ['Made to measure','Discuss the dimensions and requirements of the opening.'],['Considered materials','Explore colour, texture, light and operating requirements.'],['Connected systems','Consider installation, assembly and everyday use together.']
 ].map(([t,c],i)=>'<article><span class="mono">[0'+(i+1)+']</span><h3>'+t+'</h3><p>'+c+'</p></article>').join('')+'</div>');
 const catalog=section('cp-catalog','<div class="cp-label mono padded">[Product families]</div><div class="cp-grid">'+cap.map(([t,id,r,c])=>'<a class="cp-card" href="'+url(r)+'"><h3>'+t+'</h3>'+photo(id)+'<span class="cp-link">▪ View system <span>↗</span></span><p>'+c+'</p></a>').join('')+'</div>');
 const storiesData=[
 ['Original insect screen door production begins in Serbia','Company news','7857523','https://www.keje.nl/en/inspiration-and-advice/keje-commences-production-of-original-insect-screen-doors-in-serbia'],
 ['A closer look at made-to-measure insect screens','Product focus','13872621','insect-screen-doors'],
 ['The relationship between light, material and space','Design perspective','29973444','materials-finishes'],
 ['From materials to finished systems','Manufacturing','24742','manufacturing'],
 ['Precision in component design','Engineering','5584052','engineering-development']
 ];
 const stories=section('cp-stories padded','<div class="sac-col-sectionhead"><h2>News and stories</h2><a class="tag" href="'+url('news')+'">All news &amp; stories ↗</a></div><div class="cp-story-layout"><figure class="cp-story-cover">'+img('35121','Illustrative material and manufacturing study')+'</figure><div>'+storiesData.map(([t,c,id,r])=>'<a class="cp-story-row" href="'+(r.startsWith('https:')?r:url(r))+'"'+(r.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'')+'><div><span class="mono">'+c+'</span><h3>'+t+'</h3></div>'+photo(id)+'</a>').join('')+'</div></div>');
 const people=section('cp-people padded',(about?label('Who we are'):'')+'<figure class="cp-team-photo">'+img('media-v0816/aluminium-profiles-poster','Illustrative profile production; not S.A.C. personnel')+'</figure><p class="mono sac-col-credit">[Illustrative workplace / actual staff imagery pending]</p><h2 class="cp-label mono" style="margin-top:45px">[Our areas of work]</h2><div class="cp-areas">'+areas.slice(0,about?10:8).map(([t,id,r,c])=>'<a class="cp-area" href="'+url(r)+'">'+photo(id)+'<h3>'+t+'</h3><span class="mono">'+c+' ↗</span></a>').join('')+'</div>');
 const other=section('cp-services sac-col-gallery padded','<div class="sac-col-sectionhead"><h2>Other services</h2>'+arrows('service')+'</div><div class="sac-col-rail" tabindex="0" role="region" aria-label="Other services — drag, swipe or use arrow keys">'+services.map(([t,id,r,c])=>'<a class="cp-service" href="'+url(r)+'">'+img(id)+'<div><h3>'+t+'</h3><span class="mono">▪ View ↗</span><p>'+c+'</p></div></a>').join('')+'</div>');
 const history=section('cp-history padded',photo('press-work')+'<div class="cp-copy"><h2 class="cp-section-title">Our history</h2><p>Explore the story of S.A.C. Assembly and the development of original insect screen door production in Serbia.</p><a class="tag" href="'+url('story')+'">View our story ↗</a></div>');
 const values=section('cp-values padded',label('Our promise and values')+'<div>'+[
 ['Precision','Consider the requirements of every component and opening.'],['Partnership','Work together to understand product and project requirements.'],['Care','Consider quality, materials and the everyday experience of a system.']
 ].map(([t,c])=>'<article><h3>'+t+'</h3><p>'+c+'</p></article>').join('')+'</div>');
 const what=section('cp-what padded',label('What we do')+[...services,cap[0]].map(([t,id,r,c])=>'<a class="cp-what-row" href="'+url(r)+'"><div class="cp-copy"><h3 class="cp-section-title">'+t+'</h3><p>'+c+'</p><span class="mono">▪ Explore ↗</span></div>'+photo(id)+'</a>').join(''));
 if(about){
  /* V08.9b / P006 — statistics, central history, editorial text/image and pinned service media. */
  const strict=document.createElement('style');strict.textContent=`
   .sac-p006{--cp-g:clamp(14px,1.467vw,40px);--p006-title:clamp(30px,2.934vw,76px);padding-top:0!important}
   .sac-p006 .cp-hero{height:clamp(520px,79vw,1500px)}
   .sac-p006 .cp-title{top:52.7%;bottom:auto;width:48%;font-size:var(--p006-title)}
   .sac-p006 .cp-scroll{left:auto;right:var(--cp-g)}
   .sac-p006 .cp-note{right:auto;left:var(--cp-g);text-align:left}
   .sac-p006 .cp-overview{padding-block:clamp(70px,7.2vw,170px) clamp(110px,13vw,290px)}
   .sac-p006 .cp-overview p{margin:clamp(28px,3vw,70px) 0 0;max-width:100%;font-size:var(--p006-title);line-height:1.2;letter-spacing:-.045em}
   .sac-p006 .p006-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-bottom:1px dotted var(--line)}
   .sac-p006 .p006-stat{display:grid;grid-template-columns:minmax(0,1fr) 19%;gap:var(--cp-g);min-height:23.45vw;padding:var(--cp-g);border-top:1px dotted var(--line)}
   .sac-p006 .p006-stat:nth-child(odd){border-right:1px dotted var(--line)}
   .sac-p006 .p006-stat strong{font-size:clamp(44px,6.25vw,132px);font-weight:400;letter-spacing:-.07em;line-height:1}
   .sac-p006 .p006-stat p{margin-top:14px;max-width:360px;font:12px/1.3 var(--mono);text-transform:uppercase}
   .sac-p006 .p006-stat figure{aspect-ratio:1;overflow:hidden;margin:0}
   .sac-p006 .p006-history{position:relative;padding-block:clamp(100px,8.8vw,200px) clamp(90px,12vw,260px);isolation:isolate}
   .sac-p006 .p006-history:before{content:"";position:absolute;inset:0 auto 0 50%;border-left:1px dotted var(--line);z-index:-1}
   .sac-p006 .p006-history h2{text-align:center;font-size:var(--p006-title);margin:0 auto clamp(80px,11vw,240px);background:var(--paper);width:max-content;padding:0 16px}
   .sac-p006 .p006-history-chapter{display:grid;grid-template-columns:1fr 1fr;gap:var(--cp-g);align-items:center;min-height:clamp(420px,54vw,1050px)}
   .sac-p006 .p006-history-chapter figure{height:clamp(300px,43vw,820px);width:92%;overflow:hidden;margin:0}
   .sac-p006 .p006-history-copy{padding-left:clamp(20px,5vw,110px);display:flex;flex-direction:column;align-items:flex-start;gap:22px}
   .sac-p006 .p006-history-copy strong{font-size:clamp(64px,11vw,220px);font-weight:400;line-height:.9;letter-spacing:-.08em}
   .sac-p006 .p006-history-copy p{max-width:420px;font-size:clamp(18px,1.83vw,36px);line-height:1.25}
   .sac-p006 .p006-history-end{display:flex;justify-content:center;margin-top:clamp(55px,9vw,190px)}
   .sac-p006 .p006-history-end a{background:var(--paper)}
   .sac-p006 .p006-editorial{padding-block:clamp(80px,13.3vw,280px) clamp(75px,13.3vw,280px);display:grid;grid-template-columns:1fr 1fr;gap:var(--cp-g);align-items:start}
   .sac-p006 .p006-editorial p{font-size:clamp(21px,1.83vw,39px);line-height:1.25;letter-spacing:-.04em;max-width:100%}
   .sac-p006 .p006-editorial figure{grid-column:1/-1;margin:clamp(45px,5.6vw,120px) 0 0;aspect-ratio:1.82;overflow:hidden}
   .sac-p006 .p006-editorial figure img{height:100%;width:100%;object-fit:cover}
   .sac-p006 .p006-team{background:#efede3;padding-block:clamp(50px,5vw,110px) clamp(80px,7.3vw,170px)}
   .sac-p006 .p006-team-head{padding-bottom:clamp(35px,4.4vw,100px)}
   .sac-p006 .p006-team-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
   .sac-p006 .p006-team-card{display:flex;flex-direction:column;min-width:0;padding:var(--cp-g);border:1px dotted var(--line);border-right:0;border-bottom:0;background:transparent;transition:background .25s}
   .sac-p006 .p006-team-card:nth-child(4n){border-right:1px dotted var(--line)}
   .sac-p006 .p006-team-card figure{aspect-ratio:1;overflow:hidden;margin:0 0 12px}
   .sac-p006 .p006-team-card img{transition:transform .45s cubic-bezier(.2,.7,.2,1)}
   .sac-p006 .p006-team-card h3{display:flex;justify-content:space-between;gap:8px;font-size:clamp(18px,1.467vw,31px);letter-spacing:-.03em;line-height:1.25;border-bottom:1px dotted var(--line);padding:12px 0;min-height:3.66vw}
   .sac-p006 .p006-team-card p{font:11px/1.4 var(--mono);text-transform:uppercase;padding-top:10px}
   .sac-p006 .p006-team-note{padding-top:18px}
   .sac-p006 .p006-what-intro{padding-bottom:clamp(60px,6.9vw,160px)}
   .sac-p006 .p006-what{display:grid;grid-template-columns:1fr 1fr;gap:var(--cp-g);padding-bottom:clamp(55px,9vw,190px);align-items:start}
   .sac-p006 .p006-what-list{min-width:0}
   .sac-p006 .p006-what-item{display:grid;grid-template-columns:20px minmax(0,1fr);min-height:54.95vw;gap:var(--cp-g);border-top:1px dotted var(--line);padding:var(--cp-g) 0;align-content:start}
   .sac-p006 .p006-what-item .p006-index{writing-mode:vertical-rl;align-self:start;line-height:1}
   .sac-p006 .p006-what-item h3{font-size:clamp(25px,2.2vw,58px);letter-spacing:-.04em;line-height:1.25}
   .sac-p006 .p006-what-item p{font-size:clamp(14px,1.15vw,23px);line-height:1.4;max-width:320px;margin:12px 0 30px}
   .sac-p006 .p006-what-item a{display:inline-block}
   .sac-p006 .p006-what-mobile{display:none}
   .sac-p006 .p006-sticky{position:sticky;top:0;height: min(100svh,68.4vw);background:#252722;isolation:isolate;overflow:hidden}
   .sac-p006 .p006-sticky figure{position:absolute;inset:0;opacity:0;transform:scale(1.025);margin:0;transition:opacity .48s ease,transform .65s cubic-bezier(.2,.7,.2,1)}
   .sac-p006 .p006-sticky figure.active{opacity:1;transform:scale(1)}
   .sac-p006 .p006-sticky .mono{position:absolute;z-index:2;right:14px;bottom:14px;background:#15151399;color:white;padding:7px}
   .sac-p006 .sac-col-gallery{background:#efede3;padding-block:clamp(35px,5vw,105px)}
   .sac-p006 .sac-col-gallery .sac-col-rail figure{height:clamp(300px,46vw,880px)}
   @media(hover:hover){.sac-p006 .p006-team-card:hover img{transform:scale(1.04)}.sac-p006 .p006-team-card:hover{background:#e5e2d7}.sac-p006 .p006-what-item a:hover{text-decoration:underline}}
   @media(max-width:700px){
    .sac-p006 .cp-hero{height:78svh;min-height:440px}.sac-p006 .cp-title{top:auto;bottom:23%;width:90%}
    .sac-p006 .p006-stat{min-height:155px;grid-template-columns:minmax(0,1fr) 26%;gap:8px}.sac-p006 .p006-stat p{font-size:10px}
    .sac-p006 .p006-history:before{left:var(--cp-g)}.sac-p006 .p006-history h2{margin-left:0;text-align:left}
    .sac-p006 .p006-history-chapter,.sac-p006 .p006-editorial,.sac-p006 .p006-what{grid-template-columns:1fr;gap:24px}
    .sac-p006 .p006-history-chapter figure{width:100%;height:75vw}.sac-p006 .p006-history-copy{padding-left:0}
    .sac-p006 .p006-editorial figure{margin-top:10px;aspect-ratio:1.4}
    .sac-p006 .p006-team-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.sac-p006 .p006-team-card:nth-child(2n){border-right:1px dotted var(--line)}
    .sac-p006 .p006-what-item{min-height:0;padding-block:24px;gap:12px}
    .sac-p006 .p006-what-mobile{display:block;grid-column:2;aspect-ratio:4/3;overflow:hidden;margin-top:15px}
    .sac-p006 .p006-sticky{display:none}.sac-p006 .sac-col-gallery .sac-col-rail figure{height:68vw;min-height:240px}
   }
   @media(prefers-reduced-motion:reduce){.sac-p006 *{transition:none!important}}
  `;document.head.append(strict);
  // These are counts of the existing catalogue, not unverified factory capacity statistics.
  const statsData=[['4','Product families','34538305'],['3','Window covering types','34538313'],['7','Individual product pages','35146'],['4','Insect door configurations','12513489'],['2','Insect door mounting approaches','35361404'],['1','Interactive Product Studio','15764116']];
  const stats=section('p006-stats',statsData.map(([n,t,id])=>'<article class="p006-stat"><div><strong>'+n+'</strong><p>'+t+'</p></div>'+photo(id,'Illustrative catalogue image')+'</article>').join(''));
  const historical=section('p006-history padded','<h2>Our History</h2><article class="p006-history-chapter">'+photo('35383622','Illustrative production environment')+'<div class="p006-history-copy"><span class="mono">[02.10.2025 / Published company news]</span><strong>2025</strong><p>KeJe announces the start of production of original insect screen doors in Serbia.</p><a class="tag" href="https://www.keje.nl/en/inspiration-and-advice/keje-commences-production-of-original-insect-screen-doors-in-serbia" target="_blank" rel="noopener noreferrer">Read the announcement ↗</a></div></article><div class="p006-history-end"><a class="tag" href="'+url('story')+'">View our story ↗</a></div>');
  const editorial=(name,copy,id,extra='')=>section('p006-editorial padded '+extra,label(name)+'<p>'+copy+'</p>'+(id?photo(id,'Illustrative workplace or manufacturing image'):''));
  const promise=editorial('Our Promise and Values','Our approach brings together precision, dependable partnership and consideration for the way a system is made and used. We work with European partners to understand product requirements, materials and assembly, from the first component to the finished system.','9618131');
  const who=editorial('Who we are','Based in Zrenjanin, Serbia, S.A.C. Assembly connects manufacturing, engineering and made-to-measure product systems. Explore the different areas of work involved in the development, assembly and coordination of our window coverings and insect protection solutions.');
  const team=section('p006-team','<div class="p006-team-head padded"><h2 class="mono">Our team / areas of work</h2></div><div class="p006-team-grid">'+areas.map(([t,id,r,c])=>'<a class="p006-team-card" href="'+url(r)+'">'+photo(id,'Illustrative work area, not a staff portrait')+'<h3>'+t+' <span aria-hidden="true">+</span></h3><p>'+c+'</p></a>').join('')+'</div><p class="p006-team-note padded mono">[Illustrative areas of work / verified staff profiles pending]</p>');
  const whatIntro=editorial('What we do','We bring together product information, manufacturing, engineering and material selection for made-to-measure systems. Explore our areas of work and discover how they relate to the requirements of your next project.',null,'p006-what-intro');
  const work=[cap[0],...services];
  const workSection=section('p006-what padded','<div class="p006-what-list">'+work.map(([t,id,r,c],i)=>'<article class="p006-what-item" data-p006-index="'+i+'"><span class="mono p006-index">[0'+(i+1)+']</span><div><h3>'+t+'</h3><p>'+c+'</p><a class="mono" href="'+url(r)+'">▪ View ↗</a></div><figure class="p006-what-mobile">'+img(id,'Illustrative '+t)+'</figure></article>').join('')+'</div><div class="p006-sticky" aria-hidden="true">'+work.map(([t,id],i)=>'<figure class="'+(i===0?'active':'')+'">'+img(id,'')+'</figure>').join('')+'<span class="mono">Illustrative media</span></div>');
  main.replaceChildren(hero,intro,stats,historical,promise,who,team,whatIntro,workSection,gallery(['35118','24820','clip:media-v0816/architectural-living','press-profile-close','38917','4968690']),cta('34558615'));
  const workRows=qa('.p006-what-item',workSection),workFrames=qa('.p006-sticky figure',workSection);
  let pending=0,activeWork=0;
  function syncWork(){pending=0;const edge=innerHeight*.38;let n=0;for(let i=0;i<workRows.length;i++){if(workRows[i].getBoundingClientRect().top<=edge)n=i;}if(n!==activeWork){workFrames[activeWork].classList.remove('active');workFrames[n].classList.add('active');activeWork=n;}}
  function queueWork(){if(!pending)pending=requestAnimationFrame(syncWork);}
  window.addEventListener('scroll',queueWork,{passive:true});window.addEventListener('resize',queueWork,{passive:true});syncWork();
  qa('.p006-stat img',main).forEach(im=>im.sizes='(max-width:700px) 13vw, 10vw');
  qa('.p006-team-card img',main).forEach(im=>im.sizes='(max-width:700px) 48vw, 24vw');
  qa('.p006-history-chapter img,.p006-sticky img',main).forEach(im=>im.sizes='(max-width:700px) 100vw, 50vw');
  qa('.p006-editorial img,.p006-what-mobile img',main).forEach(im=>im.sizes='100vw');
 }
 else {
  /* V08.9a / P002 — correct layout from captured 1363px FOX geometry. */
  const strict=document.createElement('style');strict.textContent=`
   .sac-p002{--p002-u:calc(100vw / 1363);--cp-g:clamp(14px,1.467vw,40px);padding-top:0!important}
   .sac-p002 .cp-hero{height:clamp(540px,79vw,1500px)}
   .sac-p002 .cp-title{bottom:auto;top:52.6%;width:49.3%;font-size:clamp(34px,2.934vw,76px)}
   .sac-p002 .cp-scroll{left:auto;right:var(--cp-g)}
   .sac-p002 .cp-note{right:auto;left:var(--cp-g);text-align:left}
   .sac-p002 .cp-overview{padding-block:clamp(70px,7.5vw,180px) clamp(85px,9vw,210px)}
   .sac-p002 .cp-overview p,.sac-p002 .p002-facility-intro{margin:clamp(28px,3.1vw,76px) 0 0;max-width:100%;font-size:clamp(25px,2.934vw,72px);line-height:1.2;letter-spacing:-.045em}
   .sac-p002 .p002-benefits{display:grid;grid-template-columns:1fr 1fr;gap:var(--cp-g);border-top:1px dotted var(--line);padding-top:15px;padding-bottom:clamp(115px,18vw,390px)}
   .sac-p002 .p002-benefits ul{list-style:none;margin:0;padding:0}
   .sac-p002 .p002-benefits li{border-bottom:1px dotted var(--line);padding:clamp(13px,1.5vw,29px) 0;font:12px/1.3 var(--mono);text-transform:uppercase}
   .sac-p002 .p002-facilities{padding-bottom:clamp(60px,5vw,140px)}
   .sac-p002 .p002-facility-intro{margin-bottom:clamp(100px,12.7vw,270px)}
   .sac-p002 .p002-facility{display:grid;grid-template-columns:1fr 1fr;gap:var(--cp-g);border-top:1px dotted var(--line);padding:var(--cp-g) 0;align-items:start;min-height:32.1vw}
   .sac-p002 .p002-facility-copy{display:flex;flex-direction:column;align-items:flex-start;gap:14px}
   .sac-p002 .p002-facility h3{font-size:clamp(26px,2.2vw,58px);line-height:1.25;letter-spacing:-.035em;max-width:316px}
   .sac-p002 .p002-facility p{max-width:320px;font-size:clamp(14px,1.2vw,22px);line-height:1.35}
   .sac-p002 .p002-facility .mono:last-child{margin-top:12px}
   .sac-p002 .p002-facility figure{aspect-ratio:1.64;overflow:hidden;margin:0}
   .sac-p002 .p002-facility img{transition:transform .55s cubic-bezier(.2,.7,.2,1)}
   .sac-p002 .p002-news{padding-top:clamp(40px,4vw,95px);padding-bottom:clamp(95px,12vw,270px)}
   .sac-p002 .p002-news .sac-col-sectionhead{padding-bottom:clamp(45px,5.8vw,130px)}
   .sac-p002 .p002-news-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--cp-g);align-items:start;min-height:14vw;padding:var(--cp-g) 0;border-top:1px dotted var(--line)}
   .sac-p002 .p002-news-row:last-child{border-bottom:1px dotted var(--line)}
   .sac-p002 .p002-news-row h3{font-size:clamp(18px,1.467vw,36px);line-height:1.25;letter-spacing:-.035em}
   .sac-p002 .p002-news-row figure{width:66%;justify-self:end;aspect-ratio:1.38;overflow:hidden;margin:0}
   .sac-p002 .cp-people{padding-top:0;padding-bottom:clamp(75px,9vw,190px)}
   .sac-p002 .cp-team-photo{height:auto;aspect-ratio:1.51}
   .sac-p002 .cp-areas{margin-top:clamp(36px,5vw,100px);gap:clamp(15px,1.47vw,36px)}
   .sac-p002 .cp-area{border-bottom:1px dotted var(--line);padding-bottom:14px}
   .sac-p002 .cp-area figure{aspect-ratio:1}
   .sac-p002 .cp-services{display:flex;flex-direction:column;padding-top:clamp(30px,4vw,85px);padding-bottom:clamp(100px,12vw,260px)}
   .sac-p002 .cp-services .sac-col-sectionhead{display:contents}
   .sac-p002 .cp-services .sac-col-sectionhead h2{order:0;margin-bottom:28px}
   .sac-p002 .cp-services .sac-col-rail{order:1}
   .sac-p002 .cp-services .arrows{order:2;align-self:flex-end;margin-top:14px}
   .sac-p002 .cp-service{flex-basis:74.7%;height:clamp(340px,43vw,880px)}
   .sac-p002 .cp-service div{inset:auto auto 20px 20px;max-width:min(340px,70%);padding:24px;background:#242822b3;gap:20px}
   .sac-p002 .cp-service h3{font:12px/1.3 var(--mono);letter-spacing:0;text-transform:uppercase}
   .sac-p002 .cp-service p{order:1}
   .sac-p002 .cp-service .mono{order:2}
   @media(hover:hover) and (pointer:fine) and (min-width:701px){
    .sac-p002 .p002-news-row figure{opacity:0;clip-path:inset(9%);transform:scale(.94);transition:opacity .22s,clip-path .38s,transform .38s}
    .sac-p002 .p002-news-row:hover figure,.sac-p002 .p002-news-row:focus-visible figure{opacity:1;clip-path:inset(0);transform:none}
    .sac-p002 .p002-news-row:hover,.sac-p002 .p002-news-row:focus-visible{background:#f1f0e6}
    .sac-p002 .p002-news-row .mono{color:#99978e}.sac-p002 .p002-news-row:hover .mono,.sac-p002 .p002-news-row:focus-visible .mono{color:var(--ink)}
    .sac-p002 .p002-facility:hover img{transform:scale(1.035)}
   }
   @media(max-width:700px){
    .sac-p002 .cp-hero{height:78svh;min-height:440px}.sac-p002 .cp-title{top:auto;bottom:23%;width:90%}
    .sac-p002 .p002-benefits,.sac-p002 .p002-facility{grid-template-columns:1fr;gap:22px}
    .sac-p002 .p002-facility{padding-block:24px}.sac-p002 .p002-facility-intro{margin-bottom:60px}
    .sac-p002 .p002-news-row{grid-template-columns:minmax(0,1fr) 30%;gap:12px;padding-block:18px;min-height:0}
    .sac-p002 .p002-news-row>span:nth-child(2){display:none}.sac-p002 .p002-news-row h3{grid-column:1;grid-row:2}
    .sac-p002 .p002-news-row figure{width:100%;grid-column:2;grid-row:1/3;aspect-ratio:1}
    .sac-p002 .cp-service{flex-basis:88%;height:65vw;min-height:300px}.sac-p002 .cp-service div{padding:16px;inset:auto auto 12px 12px}
   }
   @media(prefers-reduced-motion:reduce){.sac-p002 *{transition:none!important}}
  `;document.head.append(strict);
  const benefitsStrict=section('p002-benefits padded',label('Key benefits')+'<ul>'+['Made-to-measure systems','Light and privacy control','Insect protection','Considered materials and finishes','European manufacturing partnerships'].map(t=>'<li>'+t+'</li>').join('')+'</ul>');
  const facilities=section('p002-facilities padded',label('Product families')+'<p class="p002-facility-intro">Explore S.A.C. window coverings, shading and insect protection systems, designed around the requirements of the opening and the architecture of the space.</p>'+cap.map(([t,id,r,c],i)=>'<a class="p002-facility" href="'+url(r)+'"><div class="p002-facility-copy"><span class="mono">[0'+(i+1)+']</span><h3>'+t+'</h3><p>'+c+'</p><span class="mono">▪ View ↗</span></div>'+photo(id,t+' — illustrative setting')+'</a>').join(''));
  const storiesStrict=section('p002-news padded','<div class="sac-col-sectionhead"><h2>News and Stories</h2><a class="tag" href="'+url('news')+'">All news &amp; stories ↗</a></div>'+storiesData.map(([t,c,id,r],i)=>'<a class="p002-news-row" href="'+(r.startsWith('https:')?r:url(r))+'"'+(r.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'')+'><span class="mono">'+(i===0?'02.10.2025':'Explore')+'</span><span class="mono">'+c+'</span><h3>'+t+'</h3>'+photo(id,'Illustrative editorial image')+'</a>').join(''));
  main.replaceChildren(hero,intro,benefitsStrict,facilities,storiesStrict,people,other,cta('36197104'));
  qa('.p002-facility img',main).forEach(im=>im.sizes='(max-width:700px) 100vw, 50vw');
  qa('.p002-news-row img',main).forEach(im=>im.sizes='(max-width:700px) 30vw, 16vw');
 }
 document.title='S.A.C. — '+(about?'About S.A.C.':'Our systems');
 qa('.cp-card img,.cp-what-row img,.cp-story-cover img',main).forEach(im=>im.sizes='(max-width: 700px) 100vw, 50vw');
 qa('.cp-area img',main).forEach(im=>im.sizes='(max-width: 700px) 48vw, 24vw');
 qa('.cp-story-row img',main).forEach(im=>im.sizes='(max-width: 700px) 28vw, 14vw');
 qa('.cp-service img',main).forEach(im=>im.sizes='(max-width: 700px) 88vw, 72vw');
 qa('.cp-hero img,.cp-team-photo img',main).forEach(im=>im.sizes='100vw');
}


/* V08.8a — Window screens / P017 Exterior Locations. Route-local composition. */
function windowScreensPage(){
 main.className='secondary sac-collection sac-p017';
 const style=document.createElement('style');style.textContent=`
 .sac-p017 .p017-options{padding-bottom:clamp(90px,10vw,180px)}
 .sac-p017 .p017-option{display:grid;grid-template-columns:minmax(0,24%) minmax(0,1fr);gap:var(--col-g);padding:var(--col-g) 0;border-top:1px dotted var(--line);align-items:start}
 .sac-p017 .p017-option h3{font-size:clamp(24px,2.2vw,42px);line-height:1.25;margin:0 0 20px;letter-spacing:-.035em}
 .sac-p017 .p017-option p{font-size:16px;line-height:1.4;max-width:280px}
 .sac-p017 .p017-option figure{height:clamp(290px,29vw,540px);overflow:hidden;margin:0}
 .sac-p017 .p017-option img{width:100%;height:100%;object-fit:cover}
 .sac-p017 .p017-option .tag{margin-top:24px}
 @media(max-width:700px){.sac-p017 .p017-option{grid-template-columns:1fr;padding-block:24px;gap:20px}.sac-p017 .p017-option figure{height:65vw;min-height:220px}}
 `;document.head.append(style);
 const rows=[['Frame options','Discuss the opening, installation and required frame finish.','9040','materials-finishes'],['Insect mesh','Consider visibility, ventilation and insect protection for the intended opening.','38923','insect-screen-doors']];
 const options=section('p017-options padded',rows.map(([t,c,id,route])=>'<article class="p017-option"><div><h3>'+t+'</h3><p>'+c+'</p><a class="tag" href="'+url(route)+'">Explore related systems ↗</a></div><figure>'+img(id,'Illustrative window or material context')+'</figure></article>').join(''));
 main.replaceChildren(heading('Window screens','Discreet protection for the architecture around it.'),section('sac-col-cover',img('30710655','Illustrative window setting','fetchpriority="high"')+'<span class="sac-col-cover-note mono">Illustrative media</span>'),overview('Discover made-to-measure window screen solutions designed around the opening, with consideration for frame fit, mesh and everyday use.'),options);
 document.title='S.A.C. — Window screens';
 qa('.p017-option img',main).forEach(im=>im.sizes='(max-width: 700px) 100vw, 75vw');
}


/* V08.8b — Shading solutions / P023 Set Lighting. Measured reference sequence. */
function shadingPage(){
 main.className='secondary sac-collection sac-p023';
 const style=document.createElement('style');style.textContent=`
 .sac-p023{--shade-h:clamp(30px,2.94vw,60px)}
 .sac-p023 .p023-title{height:clamp(260px,24vw,490px);display:flex;align-items:flex-end;padding-bottom:clamp(30px,4vw,76px);position:relative}
 .sac-p023 .p023-title h1{font-size:var(--shade-h);line-height:1.2;font-weight:400;letter-spacing:-.045em;margin:0 0 0 50.8%}
 .sac-p023 .p023-title .sac-col-down{position:absolute;right:var(--col-g);bottom:clamp(30px,4vw,76px)}
 .sac-p023 .sac-col-cover{margin-inline:var(--col-g);height:clamp(340px,56vw,960px);min-height:0}
 .sac-p023 .p023-intro{display:block;padding-block:clamp(75px,8.4vw,155px) clamp(45px,5vw,95px)}
 .sac-p023 .p023-intro p{margin:24px 0 0;max-width:100%;width:96%;font-size:clamp(22px,2.34vw,42px);line-height:1.24;letter-spacing:-.035em}
 .sac-p023 .sac-col-gallery{padding-block:clamp(65px,8vw,150px) clamp(65px,8.4vw,160px)}
 .sac-p023 .sac-col-rail{gap:var(--col-g)}
 .sac-p023 .sac-col-rail figure{flex-basis:75%;height:clamp(270px,44.6vw,790px)}
 .sac-p023 .sac-col-rail figure.narrow{flex-basis:45%}
 .sac-p023 .p023-details{padding-bottom:clamp(85px,10vw,190px)}
 .sac-p023 .p023-details h2,.sac-p023 .p023-stories h2{font-size:var(--shade-h);line-height:1.2;margin:0 0 clamp(42px,4.4vw,80px)}
 .sac-p023 .p023-detail{display:grid;grid-template-columns:1fr 1fr;gap:var(--col-g);padding:clamp(17px,1.7vw,32px) 0;border-top:1px dotted var(--line);align-items:start}
 .sac-p023 .p023-detail dt,.sac-p023 .p023-detail dd{font:12px/1.5 var(--mono);margin:0}
 .sac-p023 .p023-detail ul{padding:0 0 0 18px;margin:0;list-style:disc}
 .sac-p023 .p023-wide{padding-bottom:clamp(80px,10vw,190px)}
 .sac-p023 .p023-wide figure{height:clamp(320px,53vw,950px);margin:0;overflow:hidden}
 .sac-p023 .p023-wide img,.sac-p023 .p023-card img,.sac-p023 .p023-story img{width:100%;height:100%;object-fit:cover}
 .sac-p023 .p023-areas{padding-bottom:clamp(100px,13vw,240px)}
 .sac-p023 .p023-areas>h2{font:12px/1.3 var(--mono);margin-bottom:clamp(35px,5vw,95px)}
 .sac-p023 .p023-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--col-g)}
 .sac-p023 .p023-card{display:block;border-top:1px dotted var(--line);padding:12px 0 24px;min-width:0}
 .sac-p023 .p023-card figure{aspect-ratio:1;overflow:hidden;margin:0 0 12px}
 .sac-p023 .p023-card h3{display:flex;justify-content:space-between;gap:8px;font-size:clamp(18px,1.467vw,26px);font-weight:400;line-height:1.25}
 .sac-p023 .p023-card p{font:11px/1.5 var(--mono);margin-top:8px}
 .sac-p023 .p023-card img,.sac-p023 .p023-story img{transition:transform .55s cubic-bezier(.2,.7,.2,1)}
 .sac-p023 .p023-stories{padding-bottom:clamp(110px,13vw,240px)}
 .sac-p023 .p023-story{display:grid;grid-template-columns:minmax(0,24%) minmax(0,24%) minmax(0,24%) minmax(0,1fr);gap:var(--col-g);padding:12px 0;min-height:clamp(135px,14vw,250px);border-top:1px dotted var(--line);align-items:start}
 .sac-p023 .p023-story h3{font-size:clamp(18px,1.467vw,28px);line-height:1.25;font-weight:400}
 .sac-p023 .p023-story figure{height:clamp(110px,11vw,190px);overflow:hidden;margin:0}
 .sac-p023 a:focus-visible{outline:2px solid currentColor;outline-offset:3px}
 .sac-p023 .p023-stories{width:100%;min-width:0;max-width:100%;padding-inline:var(--col-g);overflow:clip}
 .sac-p023 .p023-stories .sac-col-sectionhead{padding-bottom:clamp(42px,5.8vw,110px)}
 .sac-p023 .p023-stories h2{margin:0}
 .sac-p023 .p023-story{color:var(--ink)}
 .sac-p023 .p023-story:last-child{border-bottom:1px dotted var(--line)}
 @media(min-width:701px){.sac-p023 .p023-story{grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--col-g);min-height:clamp(140px,14vw,270px);padding-block:clamp(12px,1.47vw,28px)}.sac-p023 .p023-story figure{width:66%;justify-self:end;height:auto;aspect-ratio:1.38}.sac-p023 .p023-story h3{letter-spacing:-.035em}}
 @media(hover:hover) and (pointer:fine) and (min-width:701px){.sac-p023 .p023-story figure{opacity:0;clip-path:inset(9%);transform:scale(.94);transition:opacity .22s,transform .38s,clip-path .38s}.sac-p023 .p023-story:hover figure,.sac-p023 .p023-story:focus-visible figure{opacity:1;clip-path:inset(0);transform:none}.sac-p023 .p023-story:hover,.sac-p023 .p023-story:focus-visible{background:#f1f0e6}.sac-p023 .p023-story>span{color:#89877e;transition:color .2s}.sac-p023 .p023-story:hover>span,.sac-p023 .p023-story:focus-visible>span{color:var(--ink)}}
 @media(hover:hover){.sac-p023 .p023-card:hover img{transform:scale(1.04)}}
 @media(prefers-reduced-motion:reduce){.sac-p023 .p023-story figure{transition:none!important}}
 @media(max-width:700px){.sac-p023 .p023-title{height:220px}.sac-p023 .p023-title h1{margin-left:0;padding-right:30px}.sac-p023 .sac-col-cover{height:62svh}.sac-p023 .p023-intro p{width:100%}.sac-p023 .sac-col-rail figure{flex-basis:86%;height:68vw}.sac-p023 .sac-col-rail figure.narrow{flex-basis:60%}.sac-p023 .p023-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.sac-p023 .p023-story{grid-template-columns:minmax(0,1fr) 30%;min-height:0;padding-block:18px;gap:10px}.sac-p023 .p023-story>span:first-child{grid-column:1}.sac-p023 .p023-story>span:nth-child(2){display:none}.sac-p023 .p023-story h3{grid-column:1;grid-row:2}.sac-p023 .p023-story figure{grid-column:2;grid-row:1/3;height:auto;aspect-ratio:1}.sac-p023 .p023-wide figure{height:65vw;min-height:240px}}
 @media(prefers-reduced-motion:reduce){.sac-p023 .p023-card img,.sac-p023 .p023-story img{transition:none}}

 /* V08.9e: P023 geometry from the 1363px capture. Desktop-only anchors;
    the screenshot has unrendered image panels, which retain their measured footprints. */
 @media(min-width:701px){
 .sac-p023{padding-top:0!important;--col-g:clamp(14px,1.467vw,40px)}
 .sac-p023 .p023-title{height:clamp(300px,33.31vw,930px);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--col-g);align-items:start;padding-top:22.3vw;padding-bottom:0}
 .sac-p023 .p023-title h1{grid-column:2;margin:0;max-width:39.62vw}
 .sac-p023 .p023-title .sac-col-down{top:22.3vw;bottom:auto}
 .sac-p023 .sac-col-cover{height:auto;aspect-ratio:16/9}
 .sac-p023 .p023-intro{min-height:47.03vw;padding-block:8.73vw clamp(50px,8.5vw,210px)}
 .sac-p023 .p023-intro p{width:100%;max-width:none;font-size:clamp(24px,2.567vw,70px);line-height:1.2;margin-top:1.65vw}
 .sac-p023 .p023-intro p+p{margin-top:3.3vw}
 .sac-p023 .sac-col-gallery{min-height:64.64vw;padding-top:0;padding-bottom:12.8vw}
 .sac-p023 .sac-col-gallery .sac-col-sectionhead{padding-bottom:2.7vw}
 .sac-p023 .sac-col-gallery .sac-col-rail{margin-right:calc(-1 * var(--col-g));padding-right:var(--col-g)}
 .sac-p023 .sac-col-rail figure{flex-basis:74.3%;height:45vw}
 .sac-p023 .sac-col-rail figure.narrow{flex-basis:45%}
 .sac-p023 .sac-col-credit{font-size:10px}
 .sac-p023 .p023-details{min-height:44.1vw;padding-bottom:12.8vw}
 .sac-p023 .p023-details h2{margin-bottom:4.4vw}
 .sac-p023 .p023-details dl{margin:0;border-bottom:1px dotted var(--line)}
 .sac-p023 .p023-detail{padding-block:1.47vw}
 .sac-p023 .p023-detail dt,.sac-p023 .p023-detail dd{font-size:clamp(10px,.88vw,24px);line-height:1.3;text-transform:uppercase}
 .sac-p023 .p023-detail dt{font-weight:600}
 .sac-p023 .p023-detail ul{padding:0;list-style:none}
 .sac-p023 .p023-detail li::before{content:"– "}
 .sac-p023 .p023-wide{padding-bottom:13vw}
 .sac-p023 .p023-wide figure{height:auto;aspect-ratio:1.82}
 .sac-p023 .p023-areas{padding:0 0 13vw}
 .sac-p023 .p023-areas>h2{padding-inline:var(--col-g);margin:0 0 5.88vw}
 .sac-p023 .p023-grid{gap:0}
 .sac-p023 .p023-card{padding:var(--col-g);border-top:1px dotted var(--line);border-right:1px dotted var(--line);min-height:31.4vw}
 .sac-p023 .p023-card:nth-child(4n){border-right:0}
 .sac-p023 .p023-card:nth-last-child(-n+4){border-bottom:1px dotted var(--line)}
 .sac-p023 .p023-card figure{margin-bottom:0}
 .sac-p023 .p023-card h3{font-size:clamp(18px,1.467vw,40px);min-height:3.67vw;padding:12px 0;border-bottom:1px dotted var(--line)}
 .sac-p023 .p023-card p{margin-top:10px}
 .sac-p023 .p023-tour{padding-bottom:13vw}
 .sac-p023 .p023-tour .sac-col-experience-row{grid-template-columns:minmax(0,41%) minmax(0,1fr);gap:var(--col-g);padding-bottom:0}
 .sac-p023 .p023-tour .sac-col-experience-media{aspect-ratio:16/9}
 .sac-p023 .p023-tour .sac-col-experience-action .tag{min-height:42px}
 .sac-p023 .p023-stories .sac-col-sectionhead{padding-bottom:5.87vw}
 .sac-p023 .p023-story{grid-template-columns:repeat(4,minmax(0,1fr));min-height:14.01vw;padding:var(--col-g) 0}
 .sac-p023 .p023-story h3{font-size:clamp(18px,1.467vw,40px);max-width:100%;line-height:1.25}
 .sac-p023 .p023-story:first-of-type{border-top:0}
 .sac-p023 .p023-story:last-child{border-bottom:0}
 .sac-p023 .sac-col-cta{height:68.4vw;min-height:480px;max-height:1600px}
 .sac-p023 .sac-col-cta .contact-content{padding:clamp(38px,4.4vw,100px) var(--col-g);gap:var(--col-g)}
 .sac-p023 .sac-col-cta .contact-content h2{font-size:var(--shade-h);max-width:39.62vw;line-height:1.2}
 .sac-p023 .sac-col-cta .contact-content p{font-size:clamp(15px,1.1vw,28px);max-width:24vw}
 }
 @media(max-width:700px){
 .sac-p023 .p023-title{height:240px}
 .sac-p023 .p023-areas{padding-inline:0}.sac-p023 .p023-areas>h2{padding-inline:var(--col-g)}
 .sac-p023 .p023-grid{gap:0}.sac-p023 .p023-card{padding:var(--col-g);border-right:1px dotted var(--line)}
 .sac-p023 .p023-card:nth-child(2n){border-right:0}
 .sac-p023 .p023-card h3{border-bottom:1px dotted var(--line);padding-bottom:12px}
 .sac-p023 .p023-story figure{width:100%}
 .sac-p023 .p023-tour .sac-col-experience-media{aspect-ratio:16/9}
 }
 .sac-p023 .p023-card{text-align:left;width:100%;font:inherit;color:inherit;background:transparent}
 .sac-p023 .p023-card:hover{background:#f0eee6}
 .sac-p023-dialog{box-sizing:border-box;position:fixed;inset:0 0 0 auto;margin:0;width:min(640px,100%);height:100%;max-height:none;max-width:100%;border:0;background:var(--paper);color:var(--ink);padding:clamp(24px,3vw,54px);overflow:auto}
 .sac-p023-dialog::backdrop{background:#15151388}
 .sac-p023-dialog .p023-dialog-close{display:block;margin-left:auto;font-size:32px;line-height:1}
 .sac-p023-dialog h2{font-size:clamp(32px,3vw,56px);margin:40px 0 20px}
 .sac-p023-dialog p{font-size:18px;line-height:1.4;margin-bottom:24px}
 .sac-p023-dialog figure{aspect-ratio:4/3;overflow:hidden;margin:35px 0 0}
 `;document.head.append(style);
 const head=section('p023-title padded','<h1>Shading solutions</h1><a class="sac-col-down" href="#collection-overview" aria-label="Scroll to overview">↓</a>');
 const cover=section('sac-col-cover',film(mediaClips.shading)+'<span class="sac-col-cover-note mono">Illustrative media</span>');
 const intro=section('sac-col-overview p023-intro padded','<h2 class="mono">[Overview]</h2><p>Architectural shading brings together light, privacy, texture and the way a space is used.</p><p>Explore interior shading systems and discuss materials, dimensions, installation and finish with S.A.C. for the intended opening.</p>');intro.id='collection-overview';
 const details=section('p023-details padded','<h2>Details</h2><dl>'+[
 ['Systems',['Venetian blinds','Pleated blinds','Roller blinds']],['Materials',['Fabric and light transmission','Colour and surface finish','Component requirements']],['Project requirements',['Opening dimensions','Mounting and operation','Confirm specifications with S.A.C.']]
 ].map(([t,ls])=>'<div class="p023-detail"><dt>'+t+'</dt><dd><ul>'+ls.map(v=>'<li>'+v+'</li>').join('')+'</ul></dd></div>').join('')+'</dl>');
 const wide=(id,alt)=>section('p023-wide padded','<figure>'+(id.startsWith('clip:')?film(id.slice(5)):img(id,alt))+'</figure>');
 const areas=[
 ['Venetian blinds','34538305','venetian-blinds','Slat angle and daylight'],['Pleated blinds','38917','pleated-blinds','Texture and filtered light'],['Roller blinds','35649562','roller-blinds','Discreet shading'],['Materials & finishes','35109','materials-finishes','Colour and finish'],['Window coverings','34538313','window-coverings','Interior light control'],['Engineering & development','15764116','engineering-development','Fit and component design'],['Window screens','30710655','window-screens','Opening protection'],['Partner solutions','10375904','partner-solutions','Project coordination']
 ];
 const cards=section('p023-areas','<h2>[Explore our systems]</h2><div class="p023-grid">'+areas.map(([t,id,route,c],i)=>'<button type="button" class="p023-card" data-p023-area="'+i+'" aria-haspopup="dialog"><figure>'+img(id,'Illustrative system or material')+'</figure><h3>'+t+' <span aria-hidden="true">+</span></h3><p>'+c+'</p></button>').join('')+'</div>');
 const stories=[
 ['Company news','02.10.2025','Original insect screen door production begins in Serbia','7857523','https://www.keje.nl/en/inspiration-and-advice/keje-commences-production-of-original-insect-screen-doors-in-serbia'],
 ['Product focus','Explore','A closer look at made-to-measure insect screens','13872621','insect-screen-doors'],
 ['Design perspective','Explore','The relationship between light, material and space','29973444','materials-finishes'],
 ['Manufacturing','Explore','From materials to finished systems','24742','manufacturing'],
 ['Engineering','Explore','Precision in component design','5584052','engineering-development']
 ];
 const news=section('p023-stories padded','<div class="sac-col-sectionhead"><h2>News and Stories</h2></div>'+stories.map(([type,date,t,id,route])=>{const external=route.startsWith('https://');return '<a class="p023-story" href="'+(external?route:url(route))+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'><span class="mono">'+date+'</span><span class="mono">'+type+'</span><h3>'+t+'</h3><figure>'+img(id,'Illustrative editorial image')+'</figure></a>';}).join(''));
 const end=cta('40907');q('h2',end).textContent='Shape the light around you.';
 main.replaceChildren(head,cover,intro,gallery(['35102521','2372','clip:media-v0816/venetian-sunlight','35146','24791','35131','24818','9040']),details,wide('clip:media-v0816/architectural-living','Illustrative architecture and daylight'),cards,wide('36197104','Illustrative light and shadow study'),section('p023-tour','<article class="sac-col-experience-row padded"><div><h2 class="mono">Daylight in motion</h2></div><div class="sac-col-experience-media">'+film(mediaClips.about)+'<div class="sac-col-experience-action"><button type="button" class="tag" data-film-tour="2">Explore video tour ↗</button></div></div></article>'),news,end);

 const dialog=document.createElement('dialog');dialog.className='sac-p023-dialog';dialog.setAttribute('aria-labelledby','p023-dialog-title');
 dialog.innerHTML='<button type="button" class="p023-dialog-close" aria-label="Close details">×</button><span class="mono">[Explore our systems]</span><h2 id="p023-dialog-title"></h2><p></p><a class="tag">View system ↗</a><figure><img alt="Illustrative system" decoding="async"></figure>';
 document.body.append(dialog);
 q('.p023-dialog-close',dialog).addEventListener('click',()=>dialog.close());
 qa('[data-p023-area]',cards).forEach(button=>button.addEventListener('click',()=>{
 const [t,id,route,c]=areas[Number(button.dataset.p023Area)];q('h2',dialog).textContent=t;q('p',dialog).textContent=c;q('a',dialog).href=url(route);
 const image=q('img',dialog);image.removeAttribute('srcset');delete image.dataset.bound;image.dataset.img=id;window.SACMedia.bind(dialog);image.sizes='(max-width:700px) 100vw, 560px';
 dialog.showModal();q('.p023-dialog-close',dialog).focus();
 }));
 document.title='S.A.C. — Shading solutions';
 qa('.p023-card img',main).forEach(im=>im.sizes='(max-width: 700px) 48vw, 24vw');
 qa('.p023-story img',main).forEach(im=>im.sizes='(max-width: 700px) 30vw, 16vw');
 qa('.p023-wide img',main).forEach(im=>im.sizes='100vw');
}


/* V08.9d — P031 Sign Shop. Dedicated materials route.
 * Desktop anchors from captured 1363px DOM: H1 692/304, Overview 20/1286,
 * Gallery 20/1724, Details 20/2605, News 20/4858, CTA title 20/6161.
 * Internal Details media placement is a provisional reconstruction; P031 has no usable screenshot.
 */
function materialsPage(){
 main.className='secondary sac-collection sac-p031';
 const style=document.createElement('style');style.textContent=`
 .sac-p031{padding-top:0!important;--mat-g:clamp(14px,1.467vw,40px);--mat-h:clamp(30px,2.935vw,76px)}
 .sac-p031 .padded{padding-inline:var(--mat-g)}
 .sac-p031 .p031-heading{position:relative;height:clamp(270px,29.27vw,760px);padding-top:clamp(190px,22.3vw,580px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--mat-g);align-items:start}
 .sac-p031 .p031-heading h1{grid-column:2;font-size:var(--mat-h);line-height:1.2;letter-spacing:-.045em;max-width:39.62vw;font-weight:400}
 .sac-p031 .p031-heading a{position:absolute;right:var(--mat-g);top:clamp(190px,22.3vw,580px);font-size:20px}
 .sac-p031 .sac-col-cover{height:auto;min-height:0;aspect-ratio:16/9;margin-inline:var(--mat-g)}
 .sac-p031 .p031-intro{display:block;min-height:42.63vw;padding-top:10.49vw;padding-bottom:clamp(70px,8vw,180px)}
 .sac-p031 .p031-intro h2{font:12px/1.3 var(--mono);letter-spacing:0}
 .sac-p031 .p031-intro p{font-size:clamp(23px,2.2vw,56px);line-height:1.25;letter-spacing:-.035em;margin:clamp(18px,1.7vw,40px) 0 0;max-width:96%}
 .sac-p031 .sac-col-gallery{min-height:64.64vw;padding-block:0 clamp(75px,9vw,210px)}
 .sac-p031 .sac-col-sectionhead{align-items:center;gap:14px;padding-bottom:clamp(20px,2.05vw,45px)}
 .sac-p031 .sac-col-sectionhead h2,.sac-p031 .p031-details>h2{font-size:var(--mat-h);line-height:1.2;letter-spacing:-.045em;font-weight:400}
 .sac-p031 .sac-col-rail{gap:var(--mat-g)}
 .sac-p031 .sac-col-rail figure{flex-basis:75%;height:clamp(300px,44.5vw,1100px)}
 .sac-p031 .sac-col-rail figure.narrow{flex-basis:45%}
 .sac-p031 .p031-details{min-height:165.3vw;padding-bottom:clamp(90px,11.5vw,260px)}
 .sac-p031 .p031-details>h2{margin-bottom:clamp(32px,3.3vw,80px)}
 .sac-p031 .p031-spec{margin:0;border-bottom:1px dotted var(--line)}
 .sac-p031 .p031-spec-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--mat-g);border-top:1px dotted var(--line);padding:clamp(16px,1.47vw,40px) 0;align-items:start}
 .sac-p031 .p031-spec-row dt,.sac-p031 .p031-spec-row dd{font:12px/1.5 var(--mono);text-transform:uppercase;margin:0}
 .sac-p031 .p031-spec-row ul{margin:0;padding-left:15px;list-style:disc}
 .sac-p031 .p031-spec-row a{display:inline-block;text-decoration:underline;text-underline-offset:3px}
 .sac-p031 .p031-detail-media{margin:clamp(60px,10vw,220px) 0 0;aspect-ratio:1.82;overflow:hidden}
 .sac-p031 .p031-detail-media img{width:100%;height:100%;object-fit:cover}
 .sac-p031 .p031-news{min-height:95.6vw;padding-bottom:clamp(120px,14vw,320px)}
 .sac-p031 .p031-news .sac-col-sectionhead{padding-bottom:clamp(45px,5.87vw,145px)}
 .sac-p031 .p031-news-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--mat-g);min-height:clamp(140px,14.01vw,350px);padding:clamp(10px,.88vw,24px) 0;border-top:1px dotted var(--line);align-items:start}
 .sac-p031 .p031-news-row:last-child{border-bottom:1px dotted var(--line)}
 .sac-p031 .p031-news-row h3{font-size:clamp(18px,1.467vw,37px);line-height:1.25;letter-spacing:-.035em;font-weight:400}
 .sac-p031 .p031-news-row figure{width:66%;aspect-ratio:1.38;justify-self:end;overflow:hidden;margin:0}
 .sac-p031 .p031-news-row img{width:100%;height:100%;object-fit:cover}
 .sac-p031 .p031-news-row:focus-visible{outline:2px solid currentColor;outline-offset:3px}
 .sac-p031 .sac-col-cta{height:clamp(530px,65vw,1400px);min-height:0}
 @media(hover:hover) and (pointer:fine) and (min-width:701px){
 .sac-p031 .p031-news-row figure{opacity:0;clip-path:inset(9%);transform:scale(.94);transition:opacity .22s,clip-path .38s,transform .38s}
 .sac-p031 .p031-news-row:hover figure,.sac-p031 .p031-news-row:focus-visible figure{opacity:1;clip-path:inset(0);transform:none}
 .sac-p031 .p031-news-row:hover,.sac-p031 .p031-news-row:focus-visible{background:#f1f0e6}
 .sac-p031 .p031-news-row .mono{color:#99978e}.sac-p031 .p031-news-row:hover .mono,.sac-p031 .p031-news-row:focus-visible .mono{color:var(--ink)}
 }
 @media(max-width:700px){
 .sac-p031 .p031-heading{height:240px;padding-top:145px;grid-template-columns:1fr}.sac-p031 .p031-heading h1{grid-column:1;max-width:calc(100% - 28px)}.sac-p031 .p031-heading a{top:145px}
 .sac-p031 .sac-col-cover{height:60svh;aspect-ratio:auto}
 .sac-p031 .p031-intro,.sac-p031 .sac-col-gallery,.sac-p031 .p031-details,.sac-p031 .p031-news{min-height:0}
 .sac-p031 .p031-intro{padding-block:65px 90px}.sac-p031 .sac-col-gallery{padding-bottom:90px}
 .sac-p031 .sac-col-rail figure{flex-basis:86%;height:68vw;min-height:240px}.sac-p031 .sac-col-rail figure.narrow{flex-basis:60%}
 .sac-p031 .p031-spec-row{grid-template-columns:1fr;gap:12px}
 .sac-p031 .p031-detail-media{aspect-ratio:4/3;margin-top:60px}.sac-p031 .p031-details{padding-bottom:85px}
 .sac-p031 .p031-news-row{grid-template-columns:minmax(0,1fr) 30%;min-height:0;gap:12px;padding-block:18px}.sac-p031 .p031-news-row>span:nth-child(2){display:none}.sac-p031 .p031-news-row h3{grid-column:1;grid-row:2}.sac-p031 .p031-news-row figure{width:100%;grid-column:2;grid-row:1/3;aspect-ratio:1}
 .sac-p031 .sac-col-cta{height:75svh;min-height:420px}
 }
 @media(prefers-reduced-motion:reduce){.sac-p031 .p031-news-row figure{transition:none}}
 `;document.head.append(style);
 const head=section('p031-heading padded','<h1>Materials &amp; finishes</h1><a href="#collection-overview" aria-label="Scroll to overview">↓</a>');
 const cover=section('sac-col-cover',film(mediaClips.materials)+'<span class="sac-col-cover-note mono">Illustrative media</span>');
 const intro=section('sac-col-overview p031-intro padded','<h2>[Overview]</h2><p>Explore the relationship between material, light, texture and finish.</p><p>Discuss the appropriate textiles, components, colour and surface options for your made-to-measure window covering or insect protection project with S.A.C.</p>');intro.id='collection-overview';
 const galleryIds=['35127','clip:media-v0816/fabric-textures','35144','35131','24740','24735','24784','24749','24779','24773','24770','24775','24786','35147','24807','24797','24818','24812','35120'];
 const gallerySection=gallery(galleryIds);
 const materialRows=[
 ['Materials',['Textiles and fabric selection','Insect mesh requirements','Profiles and components']],
 ['Colour families',['Colour selection','Surface and texture studies','Confirm available finishes for your system']],
 ['Finish options',['Light transmission and privacy','Frame and profile finishes','Project-specific requirements']]
 ];
 const details=section('p031-details padded','<h2>Details</h2><dl class="p031-spec">'+materialRows.map(([t,ls])=>'<div class="p031-spec-row"><dt>'+t+'</dt><dd><ul>'+ls.map(v=>'<li>'+v+'</li>').join('')+'</ul></dd></div>').join('')+'<div class="p031-spec-row"><dt>Material library</dt><dd><a href="https://lazarmal.github.io/3Knights/materials.html?direction=neutral" target="_blank" rel="noopener noreferrer">Explore material library ↗</a></dd></div></dl><figure class="p031-detail-media">'+img('35109','Illustrative fabric, wood and stone samples')+'</figure><figure class="p031-detail-media">'+film('media-v0816/colour-selection')+'</figure>');
 const storiesData=[
 ['Original insect screen door production begins in Serbia','Company news','7857523','https://www.keje.nl/en/inspiration-and-advice/keje-commences-production-of-original-insect-screen-doors-in-serbia','02.10.2025'],
 ['A closer look at made-to-measure insect screens','Product focus','13872621','insect-screen-doors'],
 ['The relationship between light, material and space','Design perspective','29973444','shading-solutions'],
 ['From materials to finished systems','Manufacturing','24742','manufacturing'],
 ['Precision in component design','Engineering','5584052','engineering-development']
 ];
 const news=section('p031-news padded','<div class="sac-col-sectionhead"><h2>News and Stories</h2></div>'+storiesData.map(([t,c,id,r,date])=>{const external=r.startsWith('https://');return '<a class="p031-news-row" href="'+(external?r:url(r))+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'><span class="mono">'+(date||'Explore')+'</span><span class="mono">'+c+'</span><h3>'+t+'</h3><figure>'+img(id,'Illustrative editorial image')+'</figure></a>';}).join(''));
 const end=cta('35125');q('h2',end).textContent='Consider every detail.';q('p',end).textContent='Discuss materials, colours and finishes for your next project.';
 main.replaceChildren(head,cover,intro,gallerySection,details,news,end);
 document.title='S.A.C. — Materials & finishes';
 qa('.p031-news-row img',main).forEach(im=>im.sizes='(max-width: 700px) 30vw, 16vw');
 qa('.p031-detail-media img',main).forEach(im=>im.sizes='100vw');
}


/* V08.10 — P050 Timeline. Full-viewport horizontal chapters, year navigation,
   measured year/copy geometry at 1363 x 936. Images and motion are provisional
   because the archived FOX capture is covered by its loader. */
function storyPage(){
 main.className='secondary sac-collection sac-p050';
 const chapters=[
 {year:'2024',date:'16 September 2024',title:'The beginning',copy:'S.A.C. Assembly Company is established in Zrenjanin, Serbia.',images:['35383622','9618131'],source:'https://www.companywall.rs/firma/sac-assembly-company/MMxCLWKWY',sourceLabel:'Company registration'},
 {year:'2025',date:'2 October 2025',title:'Production begins',copy:'KeJe announces that the first original insect screen doors are coming off the S.A.C. production line in Serbia.',images:['12513489','35361404'],source:'https://www.keje.nl/en/inspiration-and-advice/keje-commences-production-of-original-insect-screen-doors-in-serbia',sourceLabel:'KeJe announcement'},
 {year:'2026',date:'2026',title:'The next chapter',copy:'S.A.C. announces plans for a new production facility and a broader range of products, including pleated blinds.',images:['38908429','15764116'],source:'https://nl.linkedin.com/in/kevin-dolman-a9424831',sourceLabel:'Expansion announcement'}
 ];
 const style=document.createElement('style');style.textContent=`

 /* V08.10.1 — reserve real layout space for text, year and year navigation.
    No full-viewport absolute offsets inside the shorter image rail. */
 .sac-p050{padding:0!important;margin:0!important;width:100%;max-width:100%;min-width:0;--tl-g:clamp(14px,1.467vw,40px);--tl-head:var(--head,72px);--tl-tab:44px;--tl-tail:clamp(12px,2.4svh,28px)}
 .sac-p050 .p050-visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
 .sac-p050 .p050-timeline,.sac-p050 .p050-stage{position:relative;width:100%;max-width:100%;min-width:0}
 .sac-p050 .p050-stage{background:var(--paper);display:grid;grid-template-rows:minmax(0,1fr) var(--tl-tab) var(--tl-tail)}
 .sac-p050 .p050-top{position:absolute;top:calc(var(--tl-head) + 12px);left:var(--tl-g);right:var(--tl-g);z-index:4;display:flex;justify-content:space-between;align-items:center;pointer-events:none}
 .sac-p050 .p050-top a{pointer-events:auto;text-decoration:none}
 .sac-p050 .p050-top a:hover{text-decoration:underline}
 .sac-p050 .p050-rail{display:flex;align-items:stretch;width:100%;max-width:100%;min-width:0;min-height:0;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;scroll-behavior:auto;touch-action:pan-x pan-y;cursor:grab}
 .sac-p050 .p050-rail::-webkit-scrollbar{display:none}
 .sac-p050 .p050-rail.dragging,.sac-p050 .p050-rail.dragging *{cursor:grabbing;user-select:none}
 .sac-p050 .p050-chapter{box-sizing:border-box;flex:0 0 100%;width:100%;min-width:0;min-height:0;position:relative;display:grid;grid-template-rows:minmax(220px,42svh) auto;gap:clamp(14px,2svh,26px);padding:calc(var(--tl-head) + 44px) var(--tl-g) 12px;isolation:isolate;scroll-snap-align:start}
 .sac-p050 .p050-visual{position:relative;min-width:0;min-height:0}
 .sac-p050 .p050-caption{display:grid;grid-template-columns:minmax(0,30%) minmax(0,1fr);align-items:end;gap:var(--tl-g);min-width:0;padding-bottom:4px}
 .sac-p050 .p050-year{font-size:min(18.342vw,27svh,400px);line-height:1;font-weight:400;letter-spacing:-.075em;margin:0;white-space:nowrap;pointer-events:none;min-width:0;padding:0 .06em .035em 0}
 .sac-p050 .p050-copy{min-width:0;max-width:480px;overflow-wrap:anywhere;align-self:end}
 .sac-p050 .p050-copy h3{font-size:clamp(18px,1.467vw,31px);font-weight:400;line-height:1.25;margin:0 0 8px;letter-spacing:-.03em}
 .sac-p050 .p050-copy p{font-size:clamp(15px,1.17vw,24px);line-height:1.35;margin:0 0 10px}
 .sac-p050 .p050-copy .p050-source{display:inline-block;font:11px/1.4 var(--mono);text-decoration:underline;text-underline-offset:3px}
 .sac-p050 .p050-copy .p050-date{display:block;margin-bottom:8px}
 .sac-p050 .p050-image{position:absolute;overflow:hidden;margin:0;background:#eeece3;pointer-events:none}
 .sac-p050 .p050-image img{display:block;width:100%;height:100%;object-fit:cover;filter:grayscale(100%);user-select:none;-webkit-user-drag:none}
 .sac-p050 .p050-image-main{left:42.5%;top:0;width:47.8%;height:91%;z-index:1}
 .sac-p050 .p050-image-small{left:17.3%;top:23%;width:23.2%;height:57%;z-index:2}
 .sac-p050 .p050-chapter:nth-child(2n) .p050-image-main{left:46%;top:0;width:43%}
 .sac-p050 .p050-chapter:nth-child(2n) .p050-image-small{left:21%;top:30%;width:23%}
 .sac-p050 .p050-image-note{position:absolute;right:0;bottom:0;z-index:4;font-size:10px}
 .sac-p050 .p050-years{box-sizing:border-box;display:grid;grid-template-columns:repeat(var(--tl-count),minmax(0,1fr));border-top:1px dotted var(--line);border-bottom:1px dotted var(--line);height:var(--tl-tab);width:100%;min-width:0;z-index:5;background:var(--paper)}
 .sac-p050 .p050-years button{min-width:0;border:0;border-right:1px dotted var(--line);font:14px/1 var(--sans,Arial,sans-serif);background:transparent;color:var(--ink);transition:background .22s,color .22s}
 .sac-p050 .p050-years button:last-child{border-right:0}
 .sac-p050 .p050-years button[aria-current=true]{background:var(--ink);color:var(--paper)}
 .sac-p050 .p050-years button:focus-visible,.sac-p050 .p050-rail:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
 .sac-p050 .p050-bottom{height:var(--tl-tail)}
 @media(min-width:901px) and (min-height:761px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){
 .sac-p050 .p050-timeline{height:calc(100svh + var(--tl-travel,0px))}
 .sac-p050 .p050-stage{position:sticky;top:0;height:100svh}
 .sac-p050 .p050-rail{scroll-snap-type:none}
 .sac-p050 .p050-chapter{grid-template-rows:minmax(0,1fr) auto}
 }
 @media(max-width:900px){
 .sac-p050 .p050-chapter{grid-template-rows:minmax(210px,36svh) auto;gap:14px}
 .sac-p050 .p050-caption{grid-template-columns:minmax(0,1fr);gap:12px}
 .sac-p050 .p050-year{grid-row:1;font-size:min(24vw,160px)}
 .sac-p050 .p050-copy{grid-row:2;max-width:520px}
 .sac-p050 .p050-image-main,.sac-p050 .p050-chapter:nth-child(2n) .p050-image-main{left:30%;top:0;width:70%;height:87%}
 .sac-p050 .p050-image-small,.sac-p050 .p050-chapter:nth-child(2n) .p050-image-small{left:0;top:20%;width:39%;height:55%}
 .sac-p050 .p050-copy h3{font-size:22px}
 }
 @media(prefers-reduced-motion:reduce){.sac-p050 *{scroll-behavior:auto!important;transition:none!important}}
 `;document.head.append(style);
 const timeline=section('p050-timeline','<div class="p050-stage"><div class="p050-top mono"><a href="'+url('about')+'">← About S.A.C.</a><span>[Our history]</span></div><div class="p050-rail" tabindex="0" role="region" aria-label="Company timeline. Scroll, swipe, drag or use arrow keys.">'+chapters.map((c,i)=>'<article class="p050-chapter" id="p050-'+c.year+'" aria-labelledby="p050-year-'+c.year+'"><div class="p050-visual"><figure class="p050-image p050-image-main">'+img(c.images[0],'Illustrative image, not an archival company photograph',i===0?'fetchpriority="high"':'')+'</figure><figure class="p050-image p050-image-small">'+img(c.images[1],'Illustrative material or production context')+'</figure><span class="p050-image-note mono">Illustrative images</span></div><div class="p050-caption"><div class="p050-copy"><span class="p050-date mono">['+c.date+']</span><h3>'+c.title+'</h3><p>'+c.copy+'</p><a class="p050-source" href="'+c.source+'" target="_blank" rel="noopener noreferrer">'+c.sourceLabel+' ↗</a></div><h2 class="p050-year" id="p050-year-'+c.year+'">'+c.year+'</h2></div></article>').join('')+'</div><div class="p050-years" role="group" aria-label="Select year">'+chapters.map((c,i)=>'<button type="button" data-p050-year="'+i+'" aria-controls="p050-'+c.year+'" aria-current="'+(i===0)+'">'+c.year+'</button>').join('')+'</div><div class="p050-bottom"></div></div>');
 timeline.style.setProperty('--tl-count',String(chapters.length));
 const h=document.createElement('h1');h.className='p050-visually-hidden';h.textContent='Our story';
 main.replaceChildren(h,timeline);
 document.title='S.A.C. — Our story';
 const rail=q('.p050-rail',timeline),buttons=qa('[data-p050-year]',timeline);
 const mode=matchMedia('(min-width:901px) and (min-height:761px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 let raf=0,drag=null,suppress=false;
 const max=()=>Math.max(0,rail.scrollWidth-rail.clientWidth);
 const clamp=x=>Math.max(0,Math.min(max(),x));
 const start=()=>timeline.getBoundingClientRect().top+window.scrollY;
 function updateYears(){const active=Math.max(0,Math.min(chapters.length-1,Math.round(rail.scrollLeft/Math.max(1,rail.clientWidth))));buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===active)));}
 function sync(){raf=0;if(mode.matches)rail.scrollLeft=clamp(window.scrollY-start());updateYears();}
 function queue(){if(!raf)raf=requestAnimationFrame(sync);}
 function measure(){timeline.style.setProperty('--tl-travel',(mode.matches?max():0)+'px');queue();}
 function move(x,smooth=false){x=clamp(x);const behavior=smooth&&!reduce.matches?'smooth':'instant';if(mode.matches){window.scrollTo({top:start()+x,behavior});}else{rail.scrollTo({left:x,behavior});}queue();}
 buttons.forEach((b,i)=>b.addEventListener('click',()=>move(i*rail.clientWidth,true)));
 rail.addEventListener('keydown',e=>{if(e.target!==rail)return;const i=Math.round(rail.scrollLeft/Math.max(1,rail.clientWidth));if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();move((e.key==='Home'?0:e.key==='End'?chapters.length-1:i+(e.key==='ArrowRight'?1:-1))*rail.clientWidth,true);}});
 rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('a,button'))return;drag={id:e.pointerId,x:e.clientX,left:rail.scrollLeft,moved:false};suppress=false;});
 rail.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;if(!drag.moved&&Math.abs(e.clientX-drag.x)<6)return;if(!drag.moved){drag.moved=true;rail.setPointerCapture(e.pointerId);rail.classList.add('dragging');}e.preventDefault();move(drag.left+drag.x-e.clientX);});
 function stop(e){if(!drag||(e&&'pointerId'in e&&drag.id!==e.pointerId))return;const state=drag;drag=null;suppress=state.moved;rail.classList.remove('dragging');if(rail.hasPointerCapture(state.id))rail.releasePointerCapture(state.id);if(state.moved&&!mode.matches)move(Math.round(rail.scrollLeft/Math.max(1,rail.clientWidth))*rail.clientWidth,true);if(suppress)setTimeout(()=>suppress=false,0);}
 ['pointerup','pointercancel','lostpointercapture'].forEach(t=>rail.addEventListener(t,stop));
 rail.addEventListener('pointerleave',e=>{if(drag&&!drag.moved)stop(e);});
 rail.addEventListener('dragstart',e=>e.preventDefault());
 rail.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopPropagation();}},true);
 window.addEventListener('blur',stop);
 rail.addEventListener('scroll',updateYears,{passive:true});
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',measure,{passive:true});mode.addEventListener?.('change',measure);new ResizeObserver(measure).observe(rail);measure();
 qa('.p050-image-main img',main).forEach(im=>im.sizes='(max-width:900px) 64vw, 48vw');
 qa('.p050-image-small img',main).forEach(im=>im.sizes='(max-width:900px) 35vw, 24vw');
}

if(storyRoute)storyPage();else if(materialsRoute)materialsPage();else if(shadingRoute)shadingPage();else if(windowScreensRoute)windowScreensPage();else if(companyRoute)companyPage();else if(partnerRoute)partnerPage();else if(collections[key])collection(d);else product(d);
if(!partnerRoute&&!companyRoute&&!windowScreensRoute&&!shadingRoute&&!materialsRoute&&!storyRoute)document.title='S.A.C. — '+d.title;window.SACMedia.bind(main);qa('.sac-col-cover img,.sac-col-gallery img,.sac-col-film-frame img',main).forEach(im=>im.sizes='(max-width: 700px) 100vw, 100vw');qa('.sac-col-rowphoto img',main).forEach(im=>im.sizes='(max-width: 700px) 22vw, 16vw');qa('.sac-col-experience-media img',main).forEach(im=>im.sizes='(max-width: 700px) 100vw, 57vw');qa('.sac-col-gallery',main).forEach(initRail);bindFilms(main);document.addEventListener('visibilitychange',syncFilms);reduce.addEventListener?.('change',syncFilms);new MutationObserver(syncFilms).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
})();
