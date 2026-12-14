/* V08.20: two genuine 8192 × 4096 stock panoramas. No video, no low-resolution fallback. */
(()=>{'use strict';
const q=s=>document.querySelector(s),dlg=q('#tour-dialog'),canvas=q('#tour-canvas'),launch=q('#tour-launch');
if(!dlg||!canvas||!launch)return;
const viewport=q('#tour-viewport'),tray=q('#tour-thumbnails'),loading=q('#tour-loading'),err=q('#tour-error'),status=q('#tour-status'),slider=q('#tour-zoom');
const base='https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/';
const scenes=[{id:'machine_shop_01',name:'Machine shop 01',thumb:'assets/tour-photo-thumb-0.webp'},{id:'machine_shop_02',name:'Machine shop 02',thumb:'assets/tour-photo-thumb-2.webp'}];
let gl,program,buffer,texture=[],uniform={},active=0,requested=0,controller,token=0,raf=0,yaw=0,pitch=0,fov=65,ty=0,tp=0,tf=65,hasImage=false,points=new Map(),pinch=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
/* Two 4096 × 4096 textures retain the full 8K panorama even on GPUs with a 4096 texture limit. */
const fs='precision highp float;uniform vec2 res;uniform float yaw,pitch,fov;uniform sampler2D leftPano,rightPano;const float PI=3.14159265358979;void main(){vec2 uv=(gl_FragCoord.xy-.5*res)/res.y*2.;float z=1./tan(fov*PI/360.);vec3 d=normalize(vec3(uv,z));d=vec3(d.x,d.y*cos(pitch)+d.z*sin(pitch),d.z*cos(pitch)-d.y*sin(pitch));d=vec3(d.x*cos(yaw)+d.z*sin(yaw),d.y,d.z*cos(yaw)-d.x*sin(yaw));vec2 st=vec2(fract(atan(d.x,d.z)/(2.*PI)+.5),.5-asin(clamp(d.y,-1.,1.))/PI);if(st.x<.5)gl_FragColor=texture2D(leftPano,vec2(st.x*2.,st.y));else gl_FragColor=texture2D(rightPano,vec2((st.x-.5)*2.,st.y));}';
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
function init(){
 gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false});
 if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096)throw Error('This device cannot render the full 8K panorama.');
 program=gl.createProgram();const v=shader(gl.VERTEX_SHADER,vs),f=shader(gl.FRAGMENT_SHADER,fs);gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Panorama renderer could not start.');gl.deleteShader(v);gl.deleteShader(f);gl.useProgram(program);
 buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);for(const k of ['res','yaw','pitch','fov','leftPano','rightPano'])uniform[k]=gl.getUniformLocation(program,k);gl.uniform1i(uniform.leftPano,0);gl.uniform1i(uniform.rightPano,1);
}
function release(){if(!gl)return;for(const t of texture)gl.deleteTexture(t);texture=[];hasImage=false;}
function upload(im){
 release();const tile=document.createElement('canvas');tile.width=4096;tile.height=4096;const ctx=tile.getContext('2d',{alpha:false});if(!ctx)throw Error('Image decoding is unavailable.');
 for(let i=0;i<2;i++){ctx.drawImage(im,i*4096,0,4096,4096,0,0,4096,4096);const t=gl.createTexture();texture.push(t);gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tile);if(gl.getError()!==gl.NO_ERROR){release();throw Error('Insufficient graphics memory for the 8K panorama.');}}
 tile.width=tile.height=1;hasImage=true;
}
function decode(blob){return new Promise((ok,no)=>{const url=URL.createObjectURL(blob),im=new Image();im.onload=()=>{URL.revokeObjectURL(url);ok(im)};im.onerror=()=>{URL.revokeObjectURL(url);no(Error('Panorama could not be decoded.'))};im.src=url;});}
async function getImage(s,signal){
 for(const url of ['assets/tour-hd/'+s.id+'.jpg',base+s.id+'.jpg']){
  if(signal.aborted)throw Error('Cancelled');
  try{const r=await fetch(url,{signal,mode:'cors',credentials:'omit'});if(!r.ok)throw Error('Unavailable');const im=await decode(await r.blob());if(im.naturalWidth!==8192||im.naturalHeight!==4096)throw Error('Not the original 8K source');return im;}
  catch(e){if(signal.aborted)throw e;}
 }
 throw Error('The original 8K image could not be loaded. Please retry. No lower-quality image is substituted.');
}
function draw(){if(!hasImage||!dlg.open||!gl||gl.isContextLost())return;
 const w0=Math.max(1,canvas.clientWidth),h0=Math.max(1,canvas.clientHeight),dpr=Math.min(devicePixelRatio||1,2.5,Math.sqrt(6500000/(w0*h0)));
 const w=Math.max(1,Math.round(w0*dpr)),h=Math.max(1,Math.round(h0*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 gl.viewport(0,0,w,h);gl.useProgram(program);gl.uniform2f(uniform.res,w,h);gl.uniform1f(uniform.yaw,yaw);gl.uniform1f(uniform.pitch,pitch);gl.uniform1f(uniform.fov,fov);gl.drawArrays(gl.TRIANGLES,0,6);slider.value=String(Math.round(fov));
}
function animate(){raf=0;if(!dlg.open||document.hidden)return;const delta=Math.abs(ty-yaw)+Math.abs(tp-pitch)+Math.abs(tf-fov),a=reduced.matches?1:.3;yaw+=(ty-yaw)*a;pitch+=(tp-pitch)*a;fov+=(tf-fov)*a;if(delta<.002){yaw=ty;pitch=tp;fov=tf;}draw();if(delta>.002&&!reduced.matches)raf=requestAnimationFrame(animate);}
function update(){if(!raf)raf=requestAnimationFrame(animate);}
function zoom(n){tf=clamp(tf+n,40,95);update();}
function reset(){ty=0;tp=0;tf=65;update();}
function showError(e){loading.classList.remove('show');err.hidden=false;err.querySelector('p').textContent=e.message||String(e);status.textContent='8K panorama / unavailable';}
function mark(){tray.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('active',i===active);b.setAttribute('aria-pressed',String(i===active));});q('#tour-count').textContent=String(active+1).padStart(2,'0')+' / 02';}
async function select(i){
 requested=i;controller?.abort();const request=new AbortController();controller=request;const t=++token;err.hidden=true;loading.classList.add('show');status.textContent='Loading original 8K panorama…';
 const timer=setTimeout(()=>request.abort(),45000);
 try{if(!program||!gl||gl.isContextLost())init();const im=await getImage(scenes[i],request.signal);if(t!==token||!dlg.open)return;upload(im);active=i;yaw=ty=0;pitch=tp=0;fov=tf=65;mark();status.textContent='Illustrative / '+scenes[i].name+' / 8192 × 4096 / not S.A.C.';loading.classList.remove('show');draw();}
 catch(e){if(t===token&&dlg.open)showError(request.signal.aborted?Error('The 8K download timed out. Try again.'):e);}
 finally{clearTimeout(timer);}
}
function open(){if(dlg.open)return;dlg.showModal();if(!tray.childElementCount)for(let i=0;i<scenes.length;i++){const s=scenes[i],b=document.createElement('button');b.type='button';b.dataset.scene=String(i);b.setAttribute('aria-label',s.name);b.innerHTML='<img alt="" src="'+s.thumb+'"><span>'+s.name+'</span>';tray.append(b);}mark();q('#tour-full').hidden=!viewport.requestFullscreen;select(active);canvas.focus({preventScroll:true});}
launch.addEventListener('click',open);
tray.addEventListener('click',e=>{const b=e.target.closest('[data-scene]');if(b)select(Number(b.dataset.scene));});
q('#tour-retry').onclick=()=>select(requested);q('#tour-reset').onclick=reset;q('#tour-minus').onclick=()=>zoom(7);q('#tour-plus').onclick=()=>zoom(-7);slider.oninput=()=>{tf=Number(slider.value);update();};
q('#tour-full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await viewport.requestFullscreen();}catch{}};
canvas.addEventListener('pointerdown',e=>{points.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);if(points.size===2){const [a,b]=points.values();pinch=Math.hypot(a.x-b.x,a.y-b.y);}});
canvas.addEventListener('pointermove',e=>{const old=points.get(e.pointerId);if(!old)return;points.set(e.pointerId,{x:e.clientX,y:e.clientY});if(points.size===2){const [a,b]=points.values(),d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)zoom((pinch-d)*.09);pinch=d;return;}if(points.size!==1)return;const speed=.0045*tf/65;ty-=(e.clientX-old.x)*speed;tp=clamp(tp+(e.clientY-old.y)*speed,-Math.PI/2+.02,Math.PI/2-.02);update();});
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{points.delete(e.pointerId);pinch=0;});
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY*.03);},{passive:false});
canvas.addEventListener('keydown',e=>{switch(e.key){case 'ArrowLeft':ty-=.15;break;case 'ArrowRight':ty+=.15;break;case 'ArrowUp':tp=clamp(tp+.15,-1.55,1.55);break;case 'ArrowDown':tp=clamp(tp-.15,-1.55,1.55);break;case '+':zoom(-7);break;case '-':zoom(7);break;default:return;}e.preventDefault();update();});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();program=null;texture=[];hasImage=false;if(dlg.open)showError(Error('Graphics context lost. Retry after closing other heavy tabs.'));});
canvas.addEventListener('webglcontextrestored',()=>{program=null;if(dlg.open)select(requested);});
if(window.ResizeObserver)new ResizeObserver(()=>{if(dlg.open)update();}).observe(canvas);else addEventListener('resize',update);
dlg.addEventListener('close',()=>{token++;controller?.abort();if(raf)cancelAnimationFrame(raf);raf=0;points.clear();release();if(document.fullscreenElement===viewport)document.exitFullscreen().catch(()=>{});launch.focus({preventScroll:true});});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else if(dlg.open&&!document.hidden)update();});
})();
