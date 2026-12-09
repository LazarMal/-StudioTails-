'use strict';const $=s=>document.querySelector(s),slug=new URLSearchParams(location.search).get('system')||'manufacturing';const sets={
'window-coverings':['Window coverings','Window covering systems that bring together considered materials, dependable engineering and the way daylight moves through a space.',['neutral-blinds','stock-window','stock-light','neutral-roller-screen','stock-interior'],['Venetian blinds','Pleated blinds','Roller blinds','Made-to-measure options']],
'insect-screen-doors':['Insect screen doors','Insect protection designed around everyday movement and the connection between inside and outside.',['neutral-courtyard-screen','screen-production','stock-mesh','forest-warm-interior'],['Inside Day Door','Outside Day Door','Pleated systems','Custom dimensions']],
'window-screens':['Window screens','Discreet, made-to-measure screen solutions for the architecture around them.',['stock-mesh','neutral-courtyard-screen','neutral-roller-screen','stock-window'],['Frame options','Insect mesh','Made-to-measure systems']],
'shading-solutions':['Shading solutions','Architectural shading systems designed to shape the atmosphere of a space.',['desert-shading','stock-light','stock-interior','stock-space'],['Interior shading','Colour and finish','Partner solutions']],
'manufacturing':['Manufacturing','S.A.C. Assembly brings together people, components and processes with the aim of delivering flexible, reliable made-to-measure production for European partners.',['production','stock-manufacturing','stock-press','stock-quality','stock-assembly'],['Assembly','Quality and consistency','Partner manufacturing','Logistics and coordination']],
'engineering-development':['Engineering & development','A considered approach to product functionality, component development and system design.',['stock-engineering','stock-development','cnc-component','stock-craft','stock-quality'],['Product development','Components','System design']],
'materials-finishes':['Materials & finishes','Explore the relationship between material, light, texture and performance.',['stock-materials','stock-fabric','stock-material-detail','stock-design','stock-light'],['Materials','Colour families','Finish options']],
'partner-solutions':['Partner solutions','Made-to-measure solutions for wholesalers, distributors and project developers across Europe.',['stock-partnership','stock-partners','stock-logistics','stock-assembly'],['Private label','Product information','Partner enquiries']]};sets.story=['Our story','A European manufacturing company built around people, precision and made-to-measure systems.',['production','stock-manufacturing','stock-assembly','stock-partners'],['A new beginning','Production in motion','Building what’s next']];sets.news=['News and stories','Explore our manufacturing developments and product perspectives.',['production','neutral-courtyard-screen','stock-light','stock-press','stock-craft'],['Production in Serbia','Made-to-measure insect screens','Light, material and space']];sets.about=['About S.A.C.','Based in Zrenjanin, Serbia, S.A.C. Assembly brings together manufacturing expertise, thoughtful engineering and made-to-measure solutions for the European market.',['production','stock-assembly','stock-partners','neutral-blinds'],['Manufacturing','Engineering & development','European partnerships']];sets.systems=['Our systems','Discover our range of window coverings, insect protection and made-to-measure solutions for modern spaces.',['neutral-blinds','neutral-courtyard-screen','neutral-roller-screen','desert-shading'],['Window coverings','Insect screen doors','Window screens','Shading solutions']];const x=sets[slug]||sets.manufacturing;
const editorialPages={"window-coverings":{"feature":"34538313","gallery":["38917","35146","35144","29973444","blind-mechanism"],"cta":"34538305"},"insect-screen-doors":{"feature":"12513489","gallery":["13872621","38918","35147","35130"],"cta":"35361404"},"window-screens":{"feature":"30710655","gallery":["9040","38923","35146","24793"],"cta":"35102521"},"shading-solutions":{"feature":"35102521","gallery":["29973444","40919","light-textile","30710655"],"cta":"35649562"},"manufacturing":{"feature":"35383622","gallery":["press-profile-close","7857523","35146","24809","9594430"],"cta":"35121"},"engineering-development":{"feature":"38908429","gallery":["5584052","15764116","9618131","35122","35118"],"cta":"4968690"},"materials-finishes":{"feature":"35109","gallery":["35127","24793","35144","35131","24740","24735","24784","24749","24779","24773","24770","24775","24786","35147","35130","24818","24791","24809","24797"],"cta":"24820"},"partner-solutions":{"feature":"10375904","gallery":["7857523","9594430","5584052","38139755"],"cta":"40907"},"story":{"feature":null,"gallery":["9618131","press-work","35125","7857523"],"cta":"13872621"},"news":{"feature":null,"gallery":["7857523","35121","35649562","5584052"],"cta":"34538313"},"about":{"feature":null,"gallery":["35383622","10375904","35125","38917"],"cta":"35109"},"systems":{"feature":null,"gallery":["34538305","35361404","9040","35649562"],"cta":"36197104"}};
const mediaPlan=editorialPages[slug]||editorialPages.manufacturing;
if(mediaPlan.feature){$('#secondary-feature').hidden=false;$('#secondary-feature img').dataset.img=mediaPlan.feature;if(!['manufacturing','engineering-development'].includes(slug)){$('#secondary-feature .tour-launch').hidden=true;$('#secondary-feature .tour-note').hidden=true;}}else{$('#secondary-feature img').removeAttribute('data-img');}
document.title='S.A.C. — '+x[0];$('#title').textContent=x[0];$('#crumb').textContent=x[0];$('#description').textContent=x[1];
$('.secondary-cta img').dataset.img=mediaPlan.cta;
const galleryTitle=$('.secondary-gallery .news-head h2');if(['insect-screen-doors','window-screens'].includes(slug)){galleryTitle.textContent='Architectural & assembly context';}else if(slug==='materials-finishes'){galleryTitle.textContent='Material & texture studies';}
$('#gallery').innerHTML=mediaPlan.gallery.map(a=>`<img data-img="${a}" alt="${x[0]} editorial illustration" loading="lazy" decoding="async">`).join('');
$('#accordions').innerHTML=x[3].map(t=>`<details><summary>${t}<span>+</span></summary><p>Contact S.A.C. for verified specifications, availability, dimensions and partner options for ${t.toLowerCase()}.</p></details>`).join('');window.SACMedia.bind();// Free mouse drag, native touch/trackpad, keyboard and arrow-button navigation.
{
 const rail=$('#gallery'),prev=$('#gallery-prev'),next=$('#gallery-next');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let drag=null,frame=0;
 const max=()=>Math.max(0,rail.scrollWidth-rail.clientWidth);
 const clamp=x=>Math.max(0,Math.min(max(),x));
 const sync=()=>{frame=0;prev.disabled=rail.scrollLeft<=1;next.disabled=rail.scrollLeft>=max()-1;};
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync);};
 const move=direction=>rail.scrollTo({left:clamp(rail.scrollLeft+direction*rail.clientWidth*.7),behavior:reduce.matches?'instant':'smooth'});
 rail.tabIndex=0;rail.setAttribute('role','region');rail.setAttribute('aria-label',x[0]+' gallery. Drag, swipe or use arrow keys to browse.');
 rail.querySelectorAll('img').forEach(img=>img.draggable=false);
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);
 rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}else if(e.key==='Home'||e.key==='End'){e.preventDefault();rail.scrollTo({left:e.key==='Home'?0:max(),behavior:reduce.matches?'instant':'smooth'});}});
 rail.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0||max()<=1||drag)return;
  e.preventDefault();rail.focus({preventScroll:true});rail.scrollTo({left:rail.scrollLeft,behavior:'instant'});
  drag={id:e.pointerId,x:e.clientX,left:rail.scrollLeft};rail.classList.add('dragging');rail.setPointerCapture(e.pointerId);
 });
 rail.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;e.preventDefault();rail.scrollLeft=clamp(drag.left+drag.x-e.clientX);});
 function stop(e){if(!drag||(e&&'pointerId' in e&&e.pointerId!==drag.id))return;const id=drag.id;drag=null;rail.classList.remove('dragging');if(rail.hasPointerCapture(id))rail.releasePointerCapture(id);sync();}
 for(const event of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(event,stop);
 window.addEventListener('blur',stop);rail.addEventListener('dragstart',e=>e.preventDefault());
 rail.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
 if('ResizeObserver' in window)new ResizeObserver(schedule).observe(rail);sync();
}


const related=[['manufacturing','Manufacturing','Production & assembly','stock-manufacturing'],['engineering-development','Engineering & development','Precision & design','stock-engineering'],['materials-finishes','Materials & finishes','Colour & texture','stock-materials'],['window-coverings','Window coverings','Light & comfort','stock-window'],['insect-screen-doors','Insect screen doors','Inside & outside','neutral-courtyard-screen'],['window-screens','Window screens','Discreet protection','stock-mesh'],['shading-solutions','Shading solutions','Architecture & light','stock-light'],['partner-solutions','Partner solutions','Logistics & coordination','stock-partners'],['story','Our story','Company perspective','production'],['about','About S.A.C.','Company','stock-assembly'],['systems','Our systems','Product families','neutral-blinds']];
const newsroom=[['story','Original insect screen door production begins in Serbia','Company news','production','https://www.keje.nl/en/inspiration-and-advice/keje-commences-production-of-original-insect-screen-doors-in-serbia'],['insect-screen-doors','A closer look at made-to-measure insect screens','Product focus','neutral-courtyard-screen'],['materials-finishes','The relationship between light, material and space','Design perspective','stock-light'],['manufacturing','From materials to finished systems','Manufacturing','stock-press'],['engineering-development','Precision in component design','Engineering','stock-craft'],['partner-solutions','Coordinating production and delivery','Partnerships','stock-logistics']];
const choices=slug==='systems'?related.filter(r=>['window-coverings','insect-screen-doors','window-screens','shading-solutions'].includes(r[0])):slug==='about'?related.filter(r=>['story','manufacturing','engineering-development','partner-solutions'].includes(r[0])):slug==='news'?newsroom:related.filter(r=>r[0]!==slug).sort((a,b)=>{const group=['manufacturing','engineering-development','materials-finishes','partner-solutions'];return Number(group.includes(b[0])===group.includes(slug))-Number(group.includes(a[0])===group.includes(slug))}).slice(0,6);
$('#related-title').textContent=slug==='news'?'News and stories':'Explore more';
const relatedMedia={"manufacturing":["7857523","35383622","press-profile-close","24809"],"engineering-development":["5584052","38908429","9618131","35122"],"materials-finishes":["4968690","38139755","35120","35118","35122","24807"],"window-coverings":["34538305","blind-light","34538313","35649562"],"insect-screen-doors":["35361404","13872621","12513489","38918"],"window-screens":["38923","9040","30710655","35102521"],"shading-solutions":["36197104","29973444","35649562","light-detail"],"partner-solutions":["9594430","7857523","10375904","38139755"],"story":["9618131","35125","7857523"],"about":["10375904","34558615","35383622"],"systems":["35125","34558615","38917"]};
const editorialNews=["7857523", "13872621", "29973444", "24742", "5584052", "9594430"];
const usedImages=new Set([mediaPlan.feature,mediaPlan.cta,...mediaPlan.gallery]);
function relatedImage(r,i){const pool=[...(slug==='news'?[editorialNews[i]]:[]),...(relatedMedia[r[0]]||[]),'35122','35118','24807','35120','24797','40907'].filter(Boolean);const result=pool.find(id=>!usedImages.has(id));if(!result)return '';usedImages.add(result);return result;}
$('#related-list').innerHTML=choices.map((r,i)=>`<a class="news-row" href="${r[4]||'detail.html?system='+r[0]}" ${r[4]?'target="_blank" rel="noopener"':''}><span class="news-label">${slug==='news'&&i===0?'02.10.2025':'Explore'}</span><span class="news-label news-time">${r[2]}</span><h3>${r[1]}</h3><img data-img="${relatedImage(r,i)}" alt="${r[1]} illustration" loading="lazy"></a>`).join('');window.SACMedia.bind($('#related-list'));

if(['manufacturing','engineering-development','window-coverings'].includes(slug)){
 const block=$('#detail-motion'),video=$('#detail-video'),name=slug==='manufacturing'?'manufacturing':slug==='engineering-development'?'engineering':'window-coverings';
 block.hidden=false;video.poster='assets/'+name+'-poster.webp';video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;video.controls=false;video.disablePictureInPicture=true;video.disableRemotePlayback=true;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
 function syncVideo(){const shouldPlay=visible&&!document.hidden&&!document.querySelector('dialog[open]')&&!reduced.matches&&!navigator.connection?.saveData;if(!shouldPlay){video.pause();return}if(!video.getAttribute('src'))video.src='assets/'+name+'.mp4';video.play().catch(()=>{});}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;syncVideo()},{threshold:.18}).observe(video);document.addEventListener('visibilitychange',syncVideo);reduced.addEventListener?.('change',syncVideo);new MutationObserver(syncVideo).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 video.addEventListener('error',()=>{video.removeAttribute('src');video.load()},{once:true});
}

/* V08.0.1 — Production Services reference, recording 0759 at 00:16–00:30. */
if(slug==='manufacturing'){
 const main=$('main.secondary');
 main.classList.add('capability-v08');
 const make=(cls,html)=>{const el=document.createElement('section');el.className=cls;el.innerHTML=html;return el;};
 const film=(name,label)=>'<video class="cap08-film" data-film="'+name+'" poster="assets/'+name+'-poster.webp" muted playsinline loop preload="none" disablepictureinpicture disableremoteplayback aria-label="'+label+'"></video><div class="cap08-shade" aria-hidden="true"></div>';
 const hero=make('cap08-hero',film('manufacturing','Illustrative metal forming footage')+'<div class="cap08-mid"><h1>Manufacturing</h1></div><div class="cap08-bottom mono"><span>Made-to-measure systems<br>for European partners.</span><a href="#manufacturing-overview">Scroll down</a></div>');
 const overview=make('cap08-overview',film('engineering','Illustrative engineering footage')+'<div class="cap08-mid"><span class="mono">[Overview]</span><p>S.A.C. Assembly brings together people, components and processes with the aim of delivering flexible, reliable made-to-measure production for European partners. From insect protection to window coverings, our focus is on considered materials, system design and consistent assembly.</p></div><span class="cap08-credit mono">Illustrative stock footage / not S.A.C. facilities</span>');
 overview.id='manufacturing-overview';
 const cards=[
 ['Insect screen systems','press-profile-close','insect-screen-doors','Explore made-to-measure insect protection and door systems.'],
 ['Engineering & development','38908429','engineering-development','Discover our approach to components and system design.'],
 ['Window coverings','34538313','window-coverings','Explore systems for light, privacy and everyday comfort.'],
 ['Materials & finishes','35109','materials-finishes','Explore colour, texture and material studies.'],
 ['Window screens','30710655','window-screens','Discover discreet protection for modern spaces.'],
 ['Partner solutions','10375904','partner-solutions','Find out how we can work together on made-to-measure systems.']
 ];
 const catalog=make('cap08-catalog','<div class="cap08-grid">'+cards.map(([t,img,route,copy])=>'<a class="cap08-card" href="detail.html?system='+route+'"><h2>'+t+'</h2><img data-img="'+img+'" alt="'+t+' — illustrative image" loading="lazy" decoding="async" sizes="(max-width: 700px) 46vw, 24vw"><span class="cap08-view mono">▪ View</span><p>'+copy+'</p></a>').join('')+'</div>');
 catalog.setAttribute('aria-label','Manufacturing capabilities');
 // Production Services overview is a landing page, not a generic product detail.
 // Retain the shared footer and global dialogs; the dedicated routes hold galleries and tour.
 for(const sel of ['.secondary-crumb','.secondary-intro','#secondary-feature','.secondary-gallery','#detail-motion','.secondary-details','.secondary-contact','.related-news','.secondary-cta']){
  const node=$(sel);if(node){node.hidden=true;node.querySelectorAll('img').forEach(im=>{im.removeAttribute('src');im.removeAttribute('srcset');});}
 }
 main.prepend(hero,overview,catalog);
 window.SACMedia.bind(main);
 catalog.querySelectorAll('img').forEach(im=>im.sizes='(max-width: 700px) 46vw, 24vw');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), films=[...main.querySelectorAll('.cap08-film')], visible=new Set();
 function syncFilms(){
  for(const v of films){const on=visible.has(v)&&!document.hidden&&!document.querySelector('dialog[open]')&&!reduced.matches&&!navigator.connection?.saveData;
   if(!on){v.pause();continue;}if(!v.getAttribute('src'))v.src='assets/'+v.dataset.film+'.mp4';v.play().catch(()=>{});
  }
 }
 const observer=new IntersectionObserver(entries=>{entries.forEach(e=>e.isIntersecting?visible.add(e.target):visible.delete(e.target));syncFilms();},{threshold:.15});
 films.forEach(v=>{v.muted=true;v.defaultMuted=true;v.controls=false;v.loop=true;v.playsInline=true;observer.observe(v);});
 document.addEventListener('visibilitychange',syncFilms);reduced.addEventListener?.('change',syncFilms);
 new MutationObserver(syncFilms).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
}
