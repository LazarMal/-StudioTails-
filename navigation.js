'use strict';
(()=>{
 const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
 const header=q('#header'), shade=q('.nav-shade'), home=!!q('#hero');
 const current=new URLSearchParams(location.search).get('system');
 const cinematic=home||['manufacturing','engineering-development','systems','about'].includes(current);
 const desktop=matchMedia('(min-width:951px)');
 header.innerHTML=`<a aria-label="S.A.C. Assembly home" class="brand" href="${home?'#top':'index.html'}"><img alt="S.A.C." class="official-brand-logo logo-on-dark" height="583" src="assets/sac-logo.png" width="1861"><img alt="S.A.C." class="official-brand-logo logo-on-light" height="583" src="assets/sac-logo-on-light.png" width="1861"></a><nav aria-label="Main navigation" id="desktop-nav"></nav><div class="header-actions"><button aria-label="Search" class="search-toggle" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"></circle><path d="m15 15 5 5"></path></svg></button><button class="contact-link" data-enquire type="button">Contact</button><button aria-expanded="false" aria-controls="mega" aria-label="Menu" id="menu-toggle" type="button"><i></i><i></i></button></div><div class="mega" hidden id="mega"><div class="mega-links" id="mega-links"></div><div class="mega-latest"><div class="mono">[Explore S.A.C.]</div><div id="mega-cards"></div></div>`;
 document.body.insertAdjacentHTML('beforeend',`<dialog class="search-dialog" id="search-dialog"><div class="dialog-top"><span class="mono">[Search S.A.C.]</span><button aria-label="Close" data-close="search-dialog" type="button">×</button></div><input aria-label="Search site" id="search-field" placeholder="What are you looking for?" type="search"><div id="search-results"></div></dialog>`);
 const mega=q('#mega'), toggle=q('#menu-toggle'), search=q('#search-dialog');
 const hover=matchMedia('(hover:hover) and (pointer:fine)');
 let active=-1, timer, focusReturn=null;
 let previewActive=null;
 const parentGroups={ 'venetian-blinds':0,'pleated-blinds':0,'roller-blinds':0,'idd-single':1,'idd-double':1,'odd-single':1,'odd-double':1,'systems':4 };
 function link(o,content=o.title,cls=''){
   if(o.action)return `<button type="button" ${cls?`class="${cls}"`:''} data-${o.action}>${content}</button>`;
   return `<a ${cls?`class="${cls}"`:''} href="${pageHref(o)}" ${o.url?'target="_blank" rel="noopener noreferrer"':''} ${!o.url&&current===slugOf(o)?'aria-current="page"':''}>${content}</a>`;
 }
 q('#desktop-nav').innerHTML=nav.map((n,i)=>`<button type="button" data-nav="${i}" aria-controls="mega" aria-expanded="false" ${(parentGroups[current]===i||n.links.some(o=>!o.url&&!o.action&&slugOf(o)===current))?'class="nav-group-current"':''}>${n.name}</button>`).join('');
 const triggers=qa('[data-nav]',header);
 function open(i){
   clearTimeout(timer); if(active===i&&!mega.hidden)return;
   active=i; header.classList.add('open'); header.classList.remove('hide');
   mega.hidden=false;shade.hidden=false;toggle.setAttribute('aria-expanded',String(i===-2));
   triggers.forEach((b,j)=>b.setAttribute('aria-expanded',String(j===i)));
   const groups=i===-2?nav:[nav[i]];
   q('#mega-links').innerHTML=groups.map(n=>`<div><span class="mono">[${n.name}]</span>${n.links.map(o=>link(o)).join('')}</div>`).join('');
   const cards=(i===-2?[products[1],products[0]]:nav[i].links.filter(o=>o.img).slice(0,2));
   q('#mega-cards').innerHTML=cards.map(o=>link(o,`<img data-img="${o.navImg||o.img}" alt="" decoding="async"><span>${o.title}</span>`,'mega-card')).join('');
   window.SACMedia.bind(mega);
   previewActive=null;
   if(i>=0){
     const links=qa('#mega-links a,#mega-links button');
     links.forEach((el,j)=>{
       const item=nav[i].links[j];
       if(!item?.img)return;
       const preview=()=>{
         if(!desktop.matches||active!==i||previewActive===item)return;
         previewActive=item;
         const remaining=cards.filter(o=>o!==item).slice(0,1);
         q('#mega-cards').innerHTML=[item,...remaining].map(o=>link(o,`<img data-img="${o.navImg||o.img}" alt="" decoding="async"><span>${o.title}</span>`,'mega-card')).join('');
         window.SACMedia.bind(mega);
       };
       el.addEventListener('mouseenter',preview);
       el.addEventListener('focus',preview);
     });
   }
 }
 function close(restore=false){
   clearTimeout(timer);active=-1;header.classList.remove('open');mega.hidden=true;shade.hidden=true;
   toggle.setAttribute('aria-expanded','false');triggers.forEach(b=>b.setAttribute('aria-expanded','false'));
   if(restore&&focusReturn?.isConnected)focusReturn.focus();focusReturn=null;
 }
 triggers.forEach(b=>{
   const i=+b.dataset.nav;
   b.addEventListener('mouseenter',()=>{if(hover.matches&&desktop.matches){focusReturn=b;open(i)}});
   b.addEventListener('focus',()=>{if(active>=0){focusReturn=b;open(i)}});
   b.addEventListener('click',e=>{focusReturn=b;if(active===i){if(e.detail===0||!hover.matches)close();}else open(i)});
   b.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();focusReturn=b;open(i);q('#mega-links a,#mega-links button')?.focus()}});
 });
 toggle.addEventListener('click',()=>{focusReturn=toggle;active===-2?close():open(-2)});
 header.addEventListener('mouseleave',()=>{if(hover.matches&&desktop.matches&&active>=0)timer=setTimeout(()=>{if(!header.contains(document.activeElement)||!header.querySelector(':focus-visible'))close()},180)});
 header.addEventListener('mouseenter',()=>clearTimeout(timer));
 header.addEventListener('focusin',()=>header.classList.remove('hide'));
 header.addEventListener('focusout',()=>setTimeout(()=>{if(!header.contains(document.activeElement)&&!header.matches(':hover'))close()},0));
 shade.addEventListener('click',()=>close());
 function renderSearch(){
   const query=q('#search-field').value.trim().toLowerCase();
   const found=registry.filter(o=>!query||`${o.title} ${o.text||''} ${(o.items||[]).join(' ')}`.toLowerCase().includes(query));
   q('#search-results').innerHTML=found.length?found.map(o=>link(o)).join(''):'<p>No matching pages. Try “screens”, “materials” or “manufacturing”.</p>';
 }
 q('.search-toggle').addEventListener('click',()=>{close();renderSearch();if(!search.open)search.showModal();q('#search-field').focus()});
 q('#search-field').addEventListener('input',renderSearch);
 // Dismiss navigation before shared.js opens the enquiry or tour dialog.
 document.addEventListener('click',e=>{
   if(e.target.closest('#mega a,#mega button,#search-results a,#search-results button,[data-enquire],[data-film-tour],#header .brand')){
      close();if(search.open)search.close();
   }
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active!==-1)close(true)});
 // Identical scroll-direction treatment; only the home hero has transparent header.
 let prev=window.scrollY,acc=0,raf=0;
 function scroll(){raf=0;const y=window.scrollY,delta=y-prev;const hero=home?q('#hero'):q('.cp-hero,.cap08-hero,.eng-hero');
   const heroBottom=hero?hero.getBoundingClientRect().bottom:innerHeight-y;
   header.classList.toggle('solid',!cinematic||heroBottom<=header.offsetHeight);
   if(y<90||matchMedia('(prefers-reduced-motion: reduce)').matches){header.classList.remove('hide');acc=0}
   else if(!header.classList.contains('open')&&!header.querySelector(':focus-visible')&&!q('.story-rail.dragging')&&!document.querySelector('dialog[open]')){
     if(Math.sign(delta)!==Math.sign(acc))acc=0;acc+=delta;
     if(acc>45){header.classList.add('hide');acc=0}else if(acc<-24){header.classList.remove('hide');acc=0}
   }
   prev=y;
 }
 window.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(scroll)},{passive:true});
 window.addEventListener('resize',()=>{scroll()},{passive:true});
 desktop.addEventListener?.('change',()=>{close();scroll()});
 hover.addEventListener?.('change',()=>close());
 window.addEventListener('pageshow',()=>{close();header.classList.remove('hide');prev=window.scrollY;acc=0;scroll()});
 scroll();
})();
