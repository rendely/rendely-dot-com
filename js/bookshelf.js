import { books } from './books.js';

const stage = document.querySelector('#shelf-stage');
const shelves = document.querySelector('#shelves');
const dialog = document.querySelector('#book-dialog');
const spread = document.querySelector('#open-book');
const front = document.querySelector('.flying-cover');
const left = document.querySelector('.left-page');
const closeButton = document.querySelector('#close-book');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const buttons = [], covers = [];
let selected = -1, phase = 'idle', animations = [], sceneAPI;

function makeCover(book, index) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 768;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = book.color; ctx.fillRect(0, 0, 768, 768);
  const binding = ctx.createLinearGradient(0,0,68,0);
  binding.addColorStop(0,'#00000030'); binding.addColorStop(.45,'#00000005'); binding.addColorStop(.6,'#ffffff18'); binding.addColorStop(1,'#ffffff00');
  ctx.fillStyle=binding;ctx.fillRect(0,0,68,768);
  ctx.fillStyle=book.ink;ctx.font='58px Arial';ctx.fillText(book.category.toUpperCase(),65,80,540);
  ctx.font='24px Arial';ctx.textAlign='right';ctx.fillText(`0${index+1}`,714,69);ctx.textAlign='left';
  // Simple geometric print motifs make each volume recognizable without relying on color alone.
  ctx.save();ctx.globalAlpha=.72;ctx.strokeStyle=book.ink;ctx.lineWidth=3;
  ctx.translate(388,250);
  if(index===0){for(let i=0;i<5;i++){ctx.save();ctx.rotate(Math.PI/4);ctx.strokeRect(-92-i*18,-92-i*18,184+i*36,184+i*36);ctx.restore();}}
  if(index===1){for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(-84+i*34,0,92,0,Math.PI*2);ctx.stroke();}}
  if(index===2){for(let i=0;i<6;i++){ctx.strokeRect(-132+i*21,-105+i*15,200,165);}}
  if(index===3){for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-146,-98+i*43);ctx.lineTo(-55,-44+i*26);ctx.lineTo(26,-96+i*22);ctx.lineTo(143,-126+i*35);ctx.stroke();}}
  if(index===4){for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(0,0,145,35+i*19,-.35,0,Math.PI*2);ctx.stroke();}}
  if(index===5){for(let i=0;i<6;i++){ctx.save();ctx.rotate(i*Math.PI/6);ctx.strokeRect(-115,-115,230,230);ctx.restore();}}
  if(index===6){for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(0,0,35+i*22,Math.PI*.15,Math.PI*1.85);ctx.stroke();}}
  if(index===7){for(let i=0;i<5;i++){const r=65+i*23;ctx.beginPath();for(let j=0;j<6;j++){const a=Math.PI/3*j-Math.PI/2;const x=Math.cos(a)*r,y=Math.sin(a)*r;if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();ctx.stroke();}}
  ctx.restore();
  ctx.font='500 78px Arial';ctx.fillStyle=book.ink;
  const words=book.title.split(' '), lines=[];let line='';
  for(const word of words){const test=line?`${line} ${word}`:word;if(ctx.measureText(test).width>635&&line){lines.push(line);line=word;}else line=test;}lines.push(line);
  lines.forEach((text,i)=>ctx.fillText(text,65,685-(lines.length-1-i)*84));
  ctx.globalAlpha=.5;ctx.fillRect(65,729,645,1);
  return canvas;
}
books.forEach((book,i)=>{
  const cover=makeCover(book,i);covers.push(cover);
  const button=document.createElement('button');button.type='button';button.className='shelf-book';button.style.setProperty('--book-color',book.color);button.setAttribute('aria-label',`Open book: ${book.title}`);button.setAttribute('aria-haspopup','dialog');
  const img=document.createElement('img');img.src=cover.toDataURL();img.alt='';img.width=img.height=768;button.append(img);
  button.addEventListener('click',()=>openBook(i));
  button.addEventListener('pointerenter',()=>sceneAPI?.hover(i));button.addEventListener('pointerleave',()=>sceneAPI?.hover(-1));
  button.addEventListener('focus',()=>sceneAPI?.hover(i));button.addEventListener('blur',()=>sceneAPI?.hover(-1));
  buttons.push(button);
});

// A little visitor moves between volumes, without interfering with the book controls.
const squirrel = document.createElement('span');
squirrel.className = 'shelf-squirrel';
squirrel.setAttribute('aria-hidden', 'true');
squirrel.innerHTML = `<svg viewBox="0 0 80 110" xmlns="http://www.w3.org/2000/svg">
  <path d="M53 103c17 1 21-6 17-9 0 6-7 5-12 4" fill="#8f492a" stroke="#633521" stroke-width="2"/>
  <path d="M27 100c0-13 5-20 13-20s13 7 13 20v4H27Z" fill="#a85a32" stroke="#633521" stroke-width="2"/>
  <ellipse cx="40" cy="95" rx="8" ry="9" fill="#f5d9b1"/>
  <path d="M18 35C4 31 3 14 14 9c7-3 15 3 16 13M62 35c14-4 15-21 4-26-7-3-15 3-16 13" fill="#8f492a" stroke="#633521" stroke-width="2"/>
  <path d="M15 29c-5-5-4-13 1-15 4-1 8 3 9 9M65 29c5-5 4-13-1-15-4-1-8 3-9 9" fill="#e5a58a"/>
  <path d="M10 46C10 25 22 17 40 17s30 8 30 29c0 17-13 25-30 25S10 63 10 46Z" fill="#a85a32" stroke="#633521" stroke-width="2"/>
  <path d="M18 49c0-9 10-14 22-8 12-6 22-1 22 8 0 11-10 17-22 17S18 60 18 49Z" fill="#f5d9b1"/>
  <ellipse cx="27" cy="40" rx="3" ry="4" fill="#33251e"/><ellipse cx="53" cy="40" rx="3" ry="4" fill="#33251e"/>
  <circle cx="28" cy="39" r="1" fill="white"/><circle cx="54" cy="39" r="1" fill="white"/>
  <path d="M36 49q4-4 8 0-1 4-4 4t-4-4Zm4 4q0 5-5 5m5-5q0 5 5 5" fill="#633521" stroke="#633521" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="21" cy="49" r="3" fill="#eaa794" opacity=".7"/><circle cx="59" cy="49" r="3" fill="#eaa794" opacity=".7"/>
</svg>`;
stage.append(squirrel);
let lastSquirrelBook = -1, squirrelAnimation;
function hideSquirrel() {
  squirrelAnimation?.cancel();
  squirrelAnimation = null;
  squirrel.hidden = true;
}
hideSquirrel();
function squirrelVisit() {
  if (phase !== 'idle' || document.hidden) return;
  hideSquirrel();
  let index = Math.floor(Math.random() * buttons.length);
  if (buttons.length > 1 && index === lastSquirrelBook) index = (index + 1 + Math.floor(Math.random() * (buttons.length - 1))) % buttons.length;
  lastSquirrelBook = index;
  const book = buttons[index].getBoundingClientRect();
  const bounds = stage.getBoundingClientRect();
  const size = Math.min(52, book.width * .24);
  const height = size * 110 / 80;
  const angle = Math.random() * 90 - 45;
  const radians = angle * Math.PI / 180;
  const sin = Math.sin(radians), cos = Math.cos(radians);
  const top = book.top - bounds.top;
  const left = book.left - bounds.left;
  const halfWidth = (size * cos + height * Math.abs(sin)) / 2;
  const halfHeight = (height * cos + size * Math.abs(sin)) / 2;
  // Keep the torso and tail below the cover's top edge, even when tilted.
  const bodyCorners = [[27,80],[53,80],[27,104],[53,104],
    [53,94],[72,94],[53,105],[72,105]];
  const bodyTop = Math.min(...bodyCorners.map(([x,y]) =>
    (x - 40) * size / 80 * sin + (y - 55) * height / 110 * cos));
  const peekCenterY = top - bodyTop + .5;
  const hiddenCenterY = top + halfHeight + 2;
  const travel = (hiddenCenterY - peekCenterY) / cos;
  // Local up is the head direction: (sin(angle), -cos(angle)).
  // Both positions lie on that axis, so there is no sideways drift.
  const dx = travel * sin;
  const minX = left + halfWidth + Math.max(dx, 0) + 1;
  const maxX = left + book.width - halfWidth + Math.min(dx, 0) - 1;
  const peekCenterX = minX + Math.random() * (maxX - minX);
  const x = peekCenterX - dx - size / 2;
  const y = hiddenCenterY - height / 2;
  const peekX = peekCenterX - size / 2;
  const peekY = peekCenterY - height / 2;
  squirrel.style.width = `${size}px`;
  squirrel.hidden = false;
  const hiddenPose = `translate(${x}px, ${y}px) rotate(${angle}deg)`;
  const peekPose = `translate(${peekX}px, ${peekY}px) rotate(${angle}deg)`;
  squirrelAnimation = squirrel.animate([
    { transform: hiddenPose, offset: 0, easing: 'cubic-bezier(.22,.68,.3,1)' },
    { transform: peekPose, offset: .23 },
    { transform: peekPose, offset: .77, easing: 'cubic-bezier(.55,0,.8,.45)' },
    { transform: hiddenPose, offset: 1 },
  ], { duration: reducedMotion.matches ? 0 : 2400, easing: 'linear', fill: 'both' });
  squirrelAnimation.onfinish = hideSquirrel;
}
setInterval(squirrelVisit, 5000);
document.addEventListener('visibilitychange', hideSquirrel);
window.addEventListener('resize', hideSquirrel);

const desktopLayout = matchMedia('(min-width: 1000px)');
const phoneLayout = matchMedia('(max-width: 600px)');
function arrangeShelves(){
  const perRow = desktopLayout.matches ? 4 : 2;
  shelves.replaceChildren();
  buttons.forEach((button, i)=>{
    if(i % perRow === 0){const row=document.createElement('div');row.className='shelf-row';shelves.append(row);}
    shelves.lastElementChild.append(button);
  });
  sceneAPI?.layout();
}
arrangeShelves();
desktopLayout.addEventListener('change', arrangeShelves);

function animate(element,frames,options){const animation=element.animate(frames,{fill:'both',easing:'cubic-bezier(.22,.75,.2,1)',...options});animations.push(animation);return animation;}
function cancelAnimations(){animations.forEach(a=>a.cancel());animations=[];}
function sourceTransform(){
  const source=buttons[selected].getBoundingClientRect();
  const target=spread.getBoundingClientRect();
  const x=target.left+target.width*.75;
  const y=target.top+target.height/2;
  return `translate(${source.left+source.width/2-x}px, ${source.top+source.height/2-y}px) scale(${source.width/(target.width/2)}, ${source.height/target.height})`;
}
async function openBook(index){
  if(phase!=='idle')return;
  hideSquirrel();
  phase='opening';selected=index;const book=books[index];
  document.querySelector('#book-title').textContent=book.title;
  document.querySelector('#book-description').textContent=book.description;
  document.querySelector('#book-category').textContent=`VOL. 0${index+1} / ${book.category}`;
  document.querySelector('#preview-category').textContent=book.category;
  const preview=document.querySelector('#preview-image');preview.src=book.image;preview.alt=book.title;
  document.querySelector('#book-link').href=book.url;
  const linkLabels = {Launch:'Read article', Talk:'Watch video', 'Field notes':'Read article', 'AI Video':'Watch video', Podcast:'Listen to podcast', 'About me':'View profile', Game:'Play game'};
  document.querySelector('#book-link').innerHTML=`${linkLabels[book.category] || 'Open link'} <span aria-hidden="true">↗</span>`;
  document.querySelector('#flying-cover-image').src=covers[index].toDataURL();
  spread.classList.remove('settled');
  document.body.classList.add('reading');dialog.showModal();
  dialog.scrollTop=0;
  if(phoneLayout.matches){
    buttons[index].classList.add('taken');sceneAPI?.select(index);
    const animation=animate(spread,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:reducedMotion.matches?0:350});
    try{await animation.finished;}catch{return;}
    if(phase==='opening'){phase='open';spread.classList.add('settled');}
    return;
  }
  const origin=sourceTransform();
  buttons[index].classList.add('taken');sceneAPI?.select(index);
  const duration=reducedMotion.matches?0:620;
  animate(spread,[{transform:origin},{transform:'none'}],{duration});
  animate(front,[{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}],{duration:reducedMotion.matches?0:650,delay:reducedMotion.matches?0:300});
  animate(left,[{transform:'rotateY(180deg)'},{transform:'rotateY(0deg)'}],{duration:reducedMotion.matches?0:650,delay:reducedMotion.matches?0:300});
  const finalAnimation=animations.at(-1);
  try{await finalAnimation.finished;}catch{return;}
  if(phase==='opening'){phase='open';spread.classList.add('settled');}
}
async function closeBook(){
  if(phase==='idle'||phase==='closing')return;
  phase='closing';spread.classList.remove('settled');
  if(phoneLayout.matches){
    cancelAnimations();
    const animation=animate(spread,[{opacity:1},{opacity:0}],{duration:reducedMotion.matches?0:180});
    try{await animation.finished;}catch{return;}
    const previous=selected;dialog.close();document.body.classList.remove('reading');buttons[previous].classList.remove('taken');selected=-1;sceneAPI?.select(-1);cancelAnimations();phase='idle';buttons[previous].focus({preventScroll:true});
    return;
  }
  const current={spread:getComputedStyle(spread).transform,front:getComputedStyle(front).transform,left:getComputedStyle(left).transform};
  cancelAnimations();
  const origin=sourceTransform();const duration=reducedMotion.matches?0:400;
  animate(front,[{transform:current.front},{transform:'rotateY(0deg)'}],{duration});
  animate(left,[{transform:current.left},{transform:'rotateY(180deg)'}],{duration});
  const last=animate(spread,[{transform:current.spread},{transform:origin}],{duration:reducedMotion.matches?0:550,delay:reducedMotion.matches?0:240});
  try{await last.finished;}catch{return;}
  const previous=selected;dialog.close();document.body.classList.remove('reading');buttons[previous].classList.remove('taken');selected=-1;sceneAPI?.select(-1);cancelAnimations();phase='idle';buttons[previous].focus({preventScroll:true});
}
closeButton.addEventListener('click',closeBook);
dialog.addEventListener('cancel',event=>{event.preventDefault();closeBook();});
dialog.addEventListener('click',event=>{if(event.target===dialog||event.target.classList.contains('reading-space'))closeBook();});
// Native modal semantics keep keyboard focus on the close control and the destination link.
dialog.addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  const link=document.querySelector('#book-link');
  if(event.shiftKey&&document.activeElement===closeButton){event.preventDefault();link.focus();}
  else if(!event.shiftKey&&document.activeElement===link){event.preventDefault();closeButton.focus();}
});

async function initThree(){
  const THREE=await import('../vendor/three/three.module.min.js');
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.domElement.className='shelf-canvas';renderer.domElement.setAttribute('aria-hidden','true');stage.prepend(renderer.domElement);
  const scene=new THREE.Scene();const camera=new THREE.OrthographicCamera(0,1,1,0,.1,3000);camera.position.z=1000;
  scene.add(new THREE.AmbientLight(0xffffff,2.3));
  const light=new THREE.DirectionalLight(0xfff9eb,2);light.position.set(-300,800,900);scene.add(light);
  const objects=books.map((book,i)=>{
    const group=new THREE.Group();
    const paper=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0xe1ddce,roughness:1}));group.add(paper);
    const coverTexture=new THREE.CanvasTexture(covers[i]);coverTexture.colorSpace=THREE.SRGBColorSpace;coverTexture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    const face=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:coverTexture}));face.position.z=8;group.add(face);
    const back=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:book.color,roughness:.9}));back.position.z=-3;group.add(back);
    const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=128;const ctx=shadowCanvas.getContext('2d');const gradient=ctx.createRadialGradient(64,64,12,64,64,64);gradient.addColorStop(0,'#22281c50');gradient.addColorStop(1,'#22281c00');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
    const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false}));shadow.position.z=-20;scene.add(shadow);
    scene.add(group);return{group,paper,face,back,shadow,baseY:0};
  });
  const shelfMeshes=[];
  let hovered=-1,frame=0;
  function draw(){renderer.render(scene,camera);}
  function update(){
    frame=0;let moving=false;
    objects.forEach((object,i)=>{const target=object.baseY+(hovered===i&&selected<0?5:0);const delta=target-object.group.position.y;object.group.position.y+=reducedMotion.matches?delta:delta*.2;if(Math.abs(delta)>.05)moving=true;});draw();if(moving)frame=requestAnimationFrame(update);
  }
  function requestDraw(){if(!frame)frame=requestAnimationFrame(update);}
  function layout(){
    const bounds=stage.getBoundingClientRect();renderer.setSize(bounds.width,bounds.height,false);camera.right=bounds.width;camera.top=bounds.height;camera.updateProjectionMatrix();
    buttons.forEach((button,i)=>{const rect=button.getBoundingClientRect(),object=objects[i],size=button.offsetWidth;object.group.position.set(rect.left-bounds.left+rect.width/2,bounds.height-(rect.top-bounds.top)-rect.height/2,20);object.baseY=object.group.position.y;object.paper.scale.set(size-3,size-3,10);object.face.scale.set(size,size,1);object.back.scale.set(size+1,size+1,2);object.shadow.scale.set(size*1.45,size*.45,1);object.shadow.position.set(object.group.position.x+7,object.baseY-size*.47,-20);});
    while(shelfMeshes.length < shelves.children.length){const mesh=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0xc9ccbf,roughness:.85}));scene.add(mesh);shelfMeshes.push(mesh);}
    shelfMeshes.forEach((mesh,i)=>{mesh.visible=i<shelves.children.length;if(!mesh.visible)return;const rect=shelves.children[i].getBoundingClientRect();mesh.scale.set(rect.width-20,7,18);mesh.position.set(bounds.width/2,bounds.height-(rect.bottom-bounds.top)+3.5,4);});draw();
  }
  const observer=new ResizeObserver(layout);observer.observe(stage);
  sceneAPI={layout,hover(index){hovered=index;requestDraw();},select(index){objects.forEach((object,i)=>{object.group.visible=i!==index;object.shadow.visible=i!==index;});requestDraw();}};
  renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();stage.classList.remove('webgl-ready');renderer.domElement.style.visibility='hidden';});
  renderer.domElement.addEventListener('webglcontextrestored',()=>{renderer.domElement.style.visibility='';layout();stage.classList.add('webgl-ready');});
  layout();stage.classList.add('webgl-ready');if(selected>=0)sceneAPI.select(selected);
}
initThree().catch(error=>{console.info('Using the accessible bookshelf fallback.',error.message);stage.querySelector('canvas')?.remove();stage.classList.remove('webgl-ready');});
