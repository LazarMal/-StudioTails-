(()=>{'use strict';
const $=s=>document.querySelector(s), canvas=$('#tour-canvas'), dlg=$('#tour-dialog');if(!canvas||!dlg)return;
let real=true;
let imported=false, importedURLs=[];
// V08.15c — two actual photographs, not four rotations of two photographs.
let scenes=[{p:0,y:0,name:'Machine shop 01'},{p:1,y:0,name:'Machine shop 02'},{p:2,y:0,name:'Anniversary lounge'},{p:3,y:0,name:'Decor shop'},{p:4,y:0,name:'Glasshouse interior'},{p:5,y:0,name:'Lythwood lounge'},{p:6,y:0,name:'Poly Haven studio'}];
const hdNames=['machine_shop_01','machine_shop_02','anniversary_lounge','decor_shop','glasshouse_interior','lythwood_lounge','poly_haven_studio'];
const hdBase='https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/';
let hdRequests=new Set(),trayReady=false;
const hdEnabled=()=>location.protocol!=='file:'&&!navigator.connection?.saveData;
async function hdImage(i){
 const name=hdNames[i];if(!name||!hdEnabled())throw Error('HD source not available');
 // Prefer self-hosted copies when the production media pack is installed.
 for(const url of ['assets/tour-hd/'+name+'.jpg',hdBase+name+'.jpg']){
  if(!dlg.open)throw Error('Tour closed');
  const controller=new AbortController();hdRequests.add(controller);
  const timer=setTimeout(()=>controller.abort(),18000);
  let objectURL;
  try{
   const response=await fetch(url,{signal:controller.signal});
   if(!response.ok||!response.headers.get('content-type')?.startsWith('image/'))throw Error('HD image unavailable');
   objectURL=URL.createObjectURL(await response.blob());
   const im=await imageLoad(objectURL);
   if(im.width<3840||Math.abs(im.width/im.height-2)>.05)throw Error('HD image geometry invalid');
   return im;
  }catch(e){if(!dlg.open)throw e;}
  finally{clearTimeout(timer);if(objectURL)URL.revokeObjectURL(objectURL);hdRequests.delete(controller);}
 }
 throw Error('HD source unavailable');
}
let gl,program,uniform={},texture,ctx,renderCanvas=canvas,lastImage=null,software=false,ready=false,active=0,custom=false,src=null,cache=[],images=[],yaw=0,pitch=0,fov=75,ty=0,tp=0,tf=75,raf=0,loadID=0,drag=null,pointers=new Map(),pinch=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const fs=`precision highp float;uniform vec2 res;uniform float yaw,pitch,fov;uniform sampler2D pano;const float PI=3.14159265359;void main(){vec2 uv=(gl_FragCoord.xy-.5*res)/res.y*2.;float z=1./tan(fov*PI/360.);vec3 d=normalize(vec3(uv,z));d=vec3(d.x,d.y*cos(pitch)+d.z*sin(pitch),d.z*cos(pitch)-d.y*sin(pitch));d=vec3(d.x*cos(yaw)+d.z*sin(yaw),d.y,d.z*cos(yaw)-d.x*sin(yaw));vec2 st=vec2(fract(atan(d.x,d.z)/(2.*PI)+.5),.5-asin(clamp(d.y,-1.,1.))/PI);gl_FragColor=texture2D(pano,st);}`;
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
function enableSoftware(){if(software&&ctx)return;let c=document.createElement('canvas');c.className='tour-software';c.setAttribute('aria-hidden','true');canvas.after(c);ctx=c.getContext('2d',{alpha:false});if(!ctx){c.remove();throw Error('Canvas unavailable');}renderCanvas=c;software=true;ready=true;}
function init(){try{initGL();}catch(e){console.warn('360: using canvas fallback',e);enableSoftware();}}
function initGL(){gl=canvas.getContext('webgl',{alpha:false,antialias:false});if(!gl)throw Error('WebGL unavailable');program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);for(const k of ['res','yaw','pitch','fov','pano'])uniform[k]=gl.getUniformLocation(program,k);texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);ready=true;}
function imageLoad(url){return new Promise((resolve,reject)=>{if(!url)return reject(Error('Panorama source missing'));const im=new Image();const timer=setTimeout(()=>reject(Error('Panorama load timed out')),10000);im.onload=()=>{clearTimeout(timer);resolve(im)};im.onerror=()=>{clearTimeout(timer);reject(Error('Panorama image could not be decoded'))};im.src=url;});}
// Data URL is deliberately first: file:// images may load successfully but be rejected by WebGL or canvas as cross-origin.
function loadReal(i){if(window.SAC_REAL_PANORAMAS?.[i])return imageLoad(window.SAC_REAL_PANORAMAS[i]);return new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='assets/tour-real-'+i+'.js';const timeout=setTimeout(()=>{script.remove();reject(Error('Photo panorama timed out — use Import 360°'))},15000);script.onload=()=>{clearTimeout(timeout);const url=window.SAC_REAL_PANORAMAS?.[i];if(window.SAC_REAL_PANORAMAS)delete window.SAC_REAL_PANORAMAS[i];script.remove();imageLoad(url).then(resolve,reject)};script.onerror=()=>{clearTimeout(timeout);script.remove();reject(Error('Photo panorama missing — extract the full ZIP before opening'))};document.head.append(script);});}
function getImage(i){
 if(!images[i]){
  const pending=imported?loadReal(i):hdImage(i).catch(e=>{if(!dlg.open||i>1)throw e;return loadReal(i)});
  const entry=pending.catch(e=>{if(images[i]===entry)images[i]=null;throw e});
  images[i]=entry;
 }
 return images[i];
}
function readSoftware(im){const c=document.createElement('canvas');c.width=Math.min(4096,im.width);c.height=Math.round(c.width*im.height/im.width);const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,c.width,c.height);src={w:c.width,h:c.height,data:x.getImageData(0,0,c.width,c.height).data};}
function setImage(im){if(!software){try{if(gl.isContextLost())throw Error('WebGL context lost');let input=im,max=gl.getParameter(gl.MAX_TEXTURE_SIZE);if(im.width>max||im.height>max){const c=document.createElement('canvas');const scale=Math.min(max/im.width,max/im.height);c.width=Math.floor(im.width*scale);c.height=Math.floor(im.height*scale);c.getContext('2d').drawImage(im,0,0,c.width,c.height);input=c;}gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,input);const error=gl.getError();if(error!==gl.NO_ERROR)throw Error('WebGL texture error '+error);}catch(e){console.warn('360: texture fallback',e);enableSoftware();}}if(software)readSoftware(im);lastImage=im;}
function showError(e){loading.classList.remove('show');const box=$('#tour-error');box.hidden=false;box.querySelector('p').textContent='The panorama could not be opened. Try again, or choose a different view.';box.querySelector('small').textContent=e?.message||String(e);status.textContent='360° view / loading error';}
function clearError(){$('#tour-error').hidden=true;}
const loading=$('#tour-loading'),status=$('#tour-status'),tray=$('#tour-thumbnails'),hot=$('#world-hotspots');
function buildTray(){tray.innerHTML=scenes.map((s,i)=>`<button data-scene="${i}" aria-label="${s.name}" title="${s.name}">${imported||i<2?`<img src="${imported?importedURLs[s.p]:'assets/tour-photo-thumb-'+(s.p*2)+'.webp'}" alt="">`:''}<span>${i+1}</span><small>${s.name}</small></button>`).join('');}
// Thumbnail images are not created until the visitor actually opens the tour.
function selection(){tray.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('active',!custom&&i===active);b.setAttribute('aria-pressed',String(!custom&&i===active))});$('#tour-count').textContent=custom?'Imported':`${String(active+1).padStart(2,'0')} / ${String(scenes.length).padStart(2,'0')}`;}
function hotspot(){hot.replaceChildren();/* Independent stock viewpoints are not a mapped physical route. Use the scene selector rather than misleading spatial links. */}
function projectHotspot(){const b=hot.firstElementChild;if(!b)return;const a=scenes[active].y+.36, elev=-.27,dx=Math.sin(a)*Math.cos(elev),dy=Math.sin(elev),dz=Math.cos(a)*Math.cos(elev),x=dx*Math.cos(yaw)-dz*Math.sin(yaw),z0=dz*Math.cos(yaw)+dx*Math.sin(yaw),y=dy*Math.cos(pitch)-z0*Math.sin(pitch),z=z0*Math.cos(pitch)+dy*Math.sin(pitch),k=canvas.clientHeight/2/Math.tan(fov*Math.PI/360);const px=canvas.clientWidth/2+k*x/z,py=canvas.clientHeight/2-k*y/z;const visible=z>0&&px>30&&px<canvas.clientWidth-30&&py>40&&py<canvas.clientHeight-130;b.hidden=!visible;if(visible)b.style.transform=`translate(${px}px,${py}px) translate(-50%,-50%)`;}
async function select(i,initial=false){const token=++loadID;i=(i+scenes.length)%scenes.length;clearError();loading.classList.add('show');loading.querySelector('span').textContent='Loading';hot.replaceChildren();try{const im=await getImage(scenes[i].p);if(token!==loadID||!dlg.open)return;setImage(im);active=i;custom=false;yaw=ty=scenes[i].y;pitch=tp=0;fov=tf=75;selection();hotspot();status.textContent=(imported?'Imported panorama / ':'Independent panorama demo — not S.A.C. / ')+scenes[i].name+' / '+im.width+' × '+im.height;draw();loading.classList.remove('show');}catch(e){if(token!==loadID||!dlg.open)return;showError(e);}}
function drawSoftware(w,h){if(!src)return;const out=ctx.createImageData(w,h),d=out.data,sd=src.data,sw=src.w,sh=src.h,cz=Math.cos(yaw),sz=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),z=1/Math.tan(fov*Math.PI/360),inv=2/h;let k=0;for(let y=0;y<h;y++){const yy=(h/2-y)*inv,y2=yy*cp+z*sp,z2=z*cp-yy*sp;for(let x=0;x<w;x++){const xx=(x-w/2)*inv,dx=xx*cz+z2*sz,dz=z2*cz-xx*sz,l=Math.sqrt(xx*xx+yy*yy+z*z);let u=(Math.atan2(dx,dz)/(2*Math.PI)+.5)*sw,v=(.5-Math.asin(Math.max(-1,Math.min(1,y2/l)))/Math.PI)*sh;let sx=(Math.floor(u)+sw)%sw,sy=Math.max(0,Math.min(sh-1,Math.floor(v))),j=(sy*sw+sx)*4;d[k++]=sd[j];d[k++]=sd[j+1];d[k++]=sd[j+2];d[k++]=255;}}ctx.putImageData(out,0,0);}
function draw(){if(!ready||!dlg.open||!lastImage)return;const cw=Math.max(1,canvas.clientWidth),ch=Math.max(1,canvas.clientHeight),dpr=Math.min(devicePixelRatio||1,software?1:2.5,Math.sqrt((software?1200000:6500000)/(cw*ch))),w=Math.max(1,Math.min(software?1600:4096,Math.round(cw*dpr))),h=Math.max(1,Math.round(w*ch/cw));if(renderCanvas.width!==w||renderCanvas.height!==h){renderCanvas.width=w;renderCanvas.height=h;}if(software)drawSoftware(w,h);else{gl.viewport(0,0,w,h);gl.useProgram(program);gl.uniform2f(uniform.res,w,h);for(const [k,v] of Object.entries({yaw,pitch,fov}))gl.uniform1f(uniform[k],v);gl.uniform1i(uniform.pano,0);gl.drawArrays(gl.TRIANGLES,0,6);}projectHotspot();$('#tour-zoom').value=Math.round(fov);}
function animate(){raf=0;if(!dlg.open||document.hidden)return;const diff=Math.abs(ty-yaw)+Math.abs(tp-pitch)+Math.abs(tf-fov);let a=software||reduced.matches?1:.27;yaw+=(ty-yaw)*a;pitch+=(tp-pitch)*a;fov+=(tf-fov)*a;if(diff<.002){yaw=ty;pitch=tp;fov=tf;}draw();if(diff>.002&&!software)raf=requestAnimationFrame(animate);}
function update(){if(!raf)raf=requestAnimationFrame(animate);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}function zoom(n){tf=clamp(tf+n,35,100);update();}function turn(dir){if(dir==='left')ty-=.18;if(dir==='right')ty+=.18;if(dir==='up')tp=clamp(tp+.15,-1.4,1.4);if(dir==='down')tp=clamp(tp-.15,-1.4,1.4);update();}
window.startTour=(scene=active)=>{try{
 clearError();if(!ready)init();
 if(!trayReady){buildTray();trayReady=true;}
 select(Number.isInteger(scene)&&scene>=0&&scene<scenes.length?scene:active,true);
 canvas.focus({preventScroll:true});
}catch(e){showError(e);}};
$('#tour-retry').onclick=()=>window.startTour();
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();try{enableSoftware();if(lastImage){readSoftware(lastImage);draw();}}catch(err){showError(err);}});

canvas.addEventListener('pointerdown',e=>{pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY};if(pointers.size===2){const [a,b]=[...pointers.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y);}});
canvas.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){const [a,b]=[...pointers.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)zoom((pinch-d)*.09);pinch=d;return;}if(!drag){drag={x:e.clientX,y:e.clientY};return;}const speed=.0045*tf/75;ty-=(e.clientX-drag.x)*speed;tp=clamp(tp+(e.clientY-drag.y)*speed,-1.4,1.4);drag={x:e.clientX,y:e.clientY};update();});for(const n of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(n,e=>{pointers.delete(e.pointerId);drag=null;pinch=0;});
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY*.035);},{passive:false});canvas.addEventListener('keydown',e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();turn(e.key.slice(5).toLowerCase());});
$('#tour-reset').onclick=()=>{ty=custom?0:scenes[active].y;tp=0;tf=75;update();};$('#tour-minus').onclick=()=>zoom(8);$('#tour-plus').onclick=()=>zoom(-8);$('#tour-zoom').oninput=e=>{tf=+e.target.value;update();};dlg.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>turn(b.dataset.turn));$('#tour-prev').onclick=()=>select(active-1);$('#tour-next').onclick=()=>select(active+1);tray.onclick=e=>{const b=e.target.closest('[data-scene]');if(b)select(+b.dataset.scene);};hot.onclick=e=>{const b=e.target.closest('[data-jump]');if(b)select(+b.dataset.jump);};$('#tour-tray').onclick=e=>{tray.hidden=!tray.hidden;e.currentTarget.setAttribute('aria-expanded',String(!tray.hidden));};$('#tour-full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('#tour-viewport').requestFullscreen();}catch{}};
$('#panorama-input').onchange=async e=>{
 const files=Array.from(e.target.files).slice(0,8);if(!files.length||!ready)return;
 const token=++loadID;clearError();loading.classList.add('show');loading.querySelector('span').textContent='Importing panoramas';
 const urls=[],newScenes=[];try{
 for(const file of files){
 const url=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('Could not read panorama'));reader.readAsDataURL(file)});
 const im=await imageLoad(url);if(token!==loadID||!dlg.open)return;
 if(Math.abs(im.width/im.height-2)>.05||im.width<3840)throw Error(file.name+': use a 2:1 panorama, minimum 3840 × 1920.');
 urls.push(url);newScenes.push({p:urls.length-1,y:0,name:file.name.replace(/\.[^.]+$/,'').replace(/[<>"'&]/g,'').slice(0,100)||'Panorama '+urls.length});
 }
 // Commit the selection only after all images have passed validation.
 imported=true;real=true;importedURLs=urls;scenes=newScenes;images=[];window.SAC_REAL_PANORAMAS=Object.fromEntries(urls.map((u,i)=>[i,u]));active=0;custom=false;buildTray();await select(0,true);
 }catch(err){if(token===loadID)status.textContent=err.message||'Unable to load panorama';}finally{if(token===loadID)loading.classList.remove('show');e.target.value='';}
};
new ResizeObserver(()=>{if(dlg.open)update();}).observe(canvas);dlg.addEventListener('close',()=>{
 loadID++;for(const request of hdRequests)request.abort();hdRequests.clear();if(raf)cancelAnimationFrame(raf);raf=0;pointers.clear();drag=null;
 if(!imported){images=[];lastImage=null;src=null;
  if(gl&&!software&&!gl.isContextLost()){gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));}
 }
 if(document.fullscreenElement=== $('#tour-viewport'))document.exitFullscreen().catch(()=>{});
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else if(dlg.open&&!document.hidden)update();});

/* V08.15c: simple, click-to-explore panorama UI. Preserve native close and keyboard/pinch controls. */
const tourStyle=document.createElement('style');
tourStyle.textContent=`
#tour-dialog .tour-toolbar [data-turn],#tour-dialog #tour-prev,#tour-dialog #tour-next,#tour-dialog #tour-reset,#tour-dialog .tour-upload,#tour-dialog .tool-divider{display:none}
#tour-dialog .tour-toolbar{display:flex;justify-content:center;gap:10px;padding:6px 12px}
#tour-dialog .tour-toolbar button{flex:0 0 44px;min-height:44px}
#tour-dialog .tour-toolbar input[type=range]{width:min(100px,24vw)}
#tour-dialog .tour-thumbnails{justify-content:flex-start;padding:8px;overflow-x:auto} #tour-dialog .tour-thumbnails button{position:relative;background:#242424;color:#fff} #tour-dialog .tour-thumbnails button small{position:absolute;inset:auto 3px 3px;font-size:10px;line-height:1.1;background:#111b;padding:3px;text-align:left}
#tour-dialog .tour-thumbnails button{flex:0 0 116px;height:66px;border-radius:0}
#tour-dialog .tour-label{max-width:calc(100% - 86px);white-space:normal}
#tour-dialog .spatial-hotspot{min-width:48px;min-height:48px}
#tour-dialog .spatial-hotspot span{font-size:36px;line-height:1}
#tour-dialog .tour-bottom{background:linear-gradient(transparent,#111b)}
`;
document.head.append(tourStyle);

})();
