import { books } from './books.js';

const stage = document.querySelector('#shelf-stage');
const shelves = document.querySelector('#shelves');
const dialog = document.querySelector('#book-dialog');
const spread = document.querySelector('#open-book');
const front = document.querySelector('.flying-cover');
const left = document.querySelector('#open-book > .left-page');
const right = document.querySelector('#open-book > .right-page');
const turningPage = document.querySelector('#turning-page');
const turningFront = turningPage.querySelector('.turning-front');
const turningBack = turningPage.querySelector('.turning-back');
const bookPager = document.querySelector('#book-pager');
const pagerTabs = document.querySelector('#pager-tabs');
const pagePrev = document.querySelector('#page-prev');
const pageNext = document.querySelector('#page-next');
const closeButton = document.querySelector('#close-book');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const buttons = [], covers = [];
let selected = -1, activeEntry = 0, phase = 'idle', turning = false, turnAnimation = null, animations = [], sceneAPI;
const LINK_LABELS = {Launch:'Read article', Talk:'Watch video', 'Field notes':'Read article', 'AI Video':'Watch video', Podcast:'Listen to podcast', 'About me':'View profile', Game:'Play game'};
const bookEntries = (book) => book.items?.length ? book.items : [book];
const formatPageNum = (n) => String(n).padStart(2, '0');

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
  if(book.items?.length>1){ctx.save();ctx.font='24px Arial';ctx.textAlign='right';ctx.globalAlpha=.78;ctx.fillText(`${book.items.length} TITLES`,710,685);ctx.restore();}
  ctx.globalAlpha=.5;ctx.fillRect(65,729,645,1);
  return canvas;
}
books.forEach((book,i)=>{
  const cover=makeCover(book,i);covers.push(cover);
  const entries=bookEntries(book);
  const button=document.createElement('button');button.type='button';button.className='shelf-book';button.style.setProperty('--book-color',book.color);button.setAttribute('aria-label',entries.length>1?`Open book: ${book.title} (${entries.length} titles)`:`Open book: ${book.title}`);button.setAttribute('aria-haspopup','dialog');
  const img=document.createElement('img');img.src=cover.toDataURL();img.alt='';img.width=img.height=768;button.append(img);
  button.addEventListener('click',()=>openBook(i));
  button.addEventListener('pointerenter',()=>setHoveredBook(i));button.addEventListener('pointerleave',()=>setHoveredBook(-1));
  button.addEventListener('focus',()=>setHoveredBook(i));button.addEventListener('blur',()=>setHoveredBook(-1));
  buttons.push(button);
});

// A little visitor grabs a book's edge with two paws, pulls up to peek, casts a soft shadow, then hides in reverse.
const SQUIRREL_DURATION = 2400;
const squirrelBack = document.createElement('div');
squirrelBack.className = 'shelf-squirrel-back';
squirrelBack.setAttribute('aria-hidden', 'true');
const squirrel = document.createElement('span');
squirrel.className = 'shelf-squirrel';
squirrel.innerHTML = `<svg viewBox="0 0 80 116" xmlns="http://www.w3.org/2000/svg">
  <path d="M27 64c-1 14-2 28-3 51h32c-1-23-2-37-3-51Z" fill="#a85a32" stroke="#633521" stroke-width="2" stroke-linejoin="round"/>
  <path d="M32 68c-1 12-1 26 0 44h16c1-18 1-32 0-44Z" fill="#f5d9b1"/>
  <ellipse cx="40" cy="72" rx="12" ry="4.5" fill="#633521" opacity=".2"/>
  <path d="M18 35C4 31 3 14 14 9c7-3 15 3 16 13M62 35c14-4 15-21 4-26-7-3-15 3-16 13" fill="#8f492a" stroke="#633521" stroke-width="2"/>
  <path d="M15 29c-5-5-4-13 1-15 4-1 8 3 9 9M65 29c5-5 4-13-1-15-4-1-8 3-9 9" fill="#e5a58a"/>
  <path d="M10 46C10 25 22 17 40 17s30 8 30 29c0 17-13 25-30 25S10 63 10 46Z" fill="#a85a32" stroke="#633521" stroke-width="2"/>
  <path d="M18 49c0-9 10-14 22-8 12-6 22-1 22 8 0 11-10 17-22 17S18 60 18 49Z" fill="#f5d9b1"/>
  <ellipse cx="27" cy="40" rx="3" ry="4" fill="#33251e"/><ellipse cx="53" cy="40" rx="3" ry="4" fill="#33251e"/>
  <circle cx="28" cy="39" r="1" fill="white"/><circle cx="54" cy="39" r="1" fill="white"/>
  <path d="M36 49q4-4 8 0-1 4-4 4t-4-4Zm4 4q0 5-5 5m5-5q0 5 5 5" fill="#633521" stroke="#633521" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="21" cy="49" r="3" fill="#eaa794" opacity=".7"/><circle cx="59" cy="49" r="3" fill="#eaa794" opacity=".7"/>
</svg>`;
squirrelBack.append(squirrel);

const PAW_SVG = `<svg viewBox="0 0 28 24" xmlns="http://www.w3.org/2000/svg">
  <path d="M4 5c0-3 5-4 10-4s10 1 10 4v8c0 4-3 6-5 4.5-1 3-4 4-5 4s-4-1-5-4C7 19 4 17 4 13Z" fill="#a85a32" stroke="#633521" stroke-width="2" stroke-linejoin="round"/>
  <path d="M5.5 5.5C6 3.5 10 2.5 14 2.5s8 1 8.5 3c-3.5-1-13.5-1-17 0Z" fill="#8f492a" opacity=".65"/>
  <path d="M10.5 12.5 10.2 17.2m7.3-4.7.3 4.7" stroke="#633521" stroke-width="1.6" stroke-linecap="round"/>
  <ellipse cx="14" cy="8.5" rx="5.5" ry="2.2" fill="#c27447" opacity=".45"/>
</svg>`;

const squirrelFront = document.createElement('div');
squirrelFront.className = 'shelf-squirrel-front';
squirrelFront.setAttribute('aria-hidden', 'true');
const squirrelShadowClip = document.createElement('div');
squirrelShadowClip.className = 'shelf-squirrel-shadow';
const headShadow = document.createElement('span');
headShadow.className = 'squirrel-head-shadow';
const pawShadows = [0, 1].map(() => {
  const el = document.createElement('span');
  el.className = 'squirrel-paw-shadow';
  return el;
});
squirrelShadowClip.append(headShadow, ...pawShadows);
const squirrelPaws = [0, 1].map(() => {
  const el = document.createElement('span');
  el.className = 'shelf-squirrel-paw';
  el.innerHTML = PAW_SVG;
  return el;
});
squirrelFront.append(squirrelShadowClip, ...squirrelPaws);
stage.append(squirrelBack, squirrelFront);

let lastSquirrelBook = -1, squirrelActiveBook = -1, hoveredBook = -1, squirrelVisits = 0, squirrelAnimations = [];
function syncSquirrelLift() {
  const lifted = squirrelActiveBook >= 0 && squirrelActiveBook === hoveredBook && selected < 0;
  squirrelBack.classList.toggle('lifted', lifted);
  squirrelFront.classList.toggle('lifted', lifted);
}
function setHoveredBook(index) {
  hoveredBook = index;
  sceneAPI?.hover(index);
  syncSquirrelLift();
}
function hideSquirrel() {
  squirrelAnimations.forEach(a => a.cancel());
  squirrelAnimations = [];
  squirrelActiveBook = -1;
  squirrelBack.classList.remove('lifted');
  squirrelFront.classList.remove('lifted');
  squirrelBack.hidden = true;
  squirrelFront.hidden = true;
}
hideSquirrel();

function squirrelVisit() {
  if (phase !== 'idle' || document.hidden || reducedMotion.matches) return;
  hideSquirrel();
  let index = Math.floor(Math.random() * buttons.length);
  if (buttons.length > 1 && index === lastSquirrelBook) index = (index + 1 + Math.floor(Math.random() * (buttons.length - 1))) % buttons.length;
  lastSquirrelBook = index;
  squirrelActiveBook = index;

  const btn = buttons[index];
  const w = btn.offsetWidth, h = btn.offsetHeight;
  let bookLeft = 0, bookTop = 0, node = btn;
  while (node && node !== stage) {
    bookLeft += node.offsetLeft;
    bookTop += node.offsetTop;
    node = node.offsetParent;
  }

  for (const layer of [squirrelBack, squirrelFront]) {
    layer.style.left = `${bookLeft}px`;
    layer.style.top = `${bookTop}px`;
    layer.style.width = `${w}px`;
    layer.style.height = `${h}px`;
  }

  const size = Math.min(52, w * .24);
  const height = size * 116 / 80;
  const scale = size / 80;
  const pawW = size * .35;
  const pawH = pawW * 24 / 28;

  // Favor peeking around the top corners; occasionally peek straight over the top edge.
  const roll = Math.random();
  const mode = squirrelVisits === 0
    ? (roll < .5 ? 'top-left' : 'top-right')
    : (roll < .4 ? 'top-left' : roll < .8 ? 'top-right' : 'top');
  squirrelVisits++;

  let angle, anchorX, anchorY, neckSvgY, pawsSpec, shadowSpec;
  if (mode === 'top-left') {
    angle = -(27 + Math.random() * 5);
    anchorX = size * .14;
    anchorY = size * .05;
    neckSvgY = 82;
    pawsSpec = [
      { x: 0, y: size * .39, angle: -95 },
      { x: size * .52, y: 0, angle: 7 },
    ];
    shadowSpec = { cx: size * .32, cy: size * .22, w: size * 1.45, h: size * 1.05, angle: -28 };
  } else if (mode === 'top-right') {
    angle = 27 + Math.random() * 5;
    anchorX = w - size * .14;
    anchorY = size * .05;
    neckSvgY = 82;
    pawsSpec = [
      { x: w, y: size * .39, angle: 95 },
      { x: w - size * .52, y: 0, angle: -7 },
    ];
    shadowSpec = { cx: w - size * .26, cy: size * .22, w: size * 1.45, h: size * 1.05, angle: 28 };
  } else {
    angle = Math.random() * 20 - 10;
    const margin = Math.min(w * .36, size * .95);
    anchorX = margin + Math.random() * Math.max(0, w - margin * 2);
    anchorY = 0;
    neckSvgY = 84;
    pawsSpec = [
      { x: anchorX - size * .42, y: 0, angle: -7 },
      { x: anchorX + size * .42, y: 0, angle: 7 },
    ];
    shadowSpec = { cx: anchorX + size * .08, cy: size * .15, w: size * 1.55, h: size * .85, angle: angle * .4 };
  }

  const rad = angle * Math.PI / 180;
  const sin = Math.sin(rad), cos = Math.cos(rad);
  // Position SVG center (40, 58) so the neck point (40, neckSvgY) lands at (anchorX, anchorY).
  const neckLocalY = (neckSvgY - 58) * scale;
  const peekCenterX = anchorX + neckLocalY * sin;
  const peekCenterY = anchorY - neckLocalY * cos;

  // Slide down along the squirrel's neck axis (-sin, cos) until every SVG point is hidden behind the book.
  const boundsPts = [[3, 6], [77, 6], [3, 72], [77, 72], [24, 115], [56, 115]];
  let travel = 0;
  for (const [sx, sy] of boundsPts) {
    const lx = (sx - 40) * scale, ly = (sy - 58) * scale;
    const px = peekCenterX + lx * cos - ly * sin;
    const py = peekCenterY + lx * sin + ly * cos;
    if (py < 2) travel = Math.max(travel, (2 - py) / cos);
    if (px < 2 && -sin > .05) travel = Math.max(travel, (2 - px) / (-sin));
    if (px > w - 2 && sin > .05) travel = Math.max(travel, (px - (w - 2)) / sin);
  }
  travel += 3;

  const headPose = (shift, tiltOffset = 0) => {
    const cx = peekCenterX - shift * sin;
    const cy = peekCenterY + shift * cos;
    return `translate(${cx - size / 2}px, ${cy - height / 2}px) rotate(${angle + tiltOffset}deg)`;
  };
  const lookTilt = mode === 'top-left' ? 3.5 : mode === 'top-right' ? -3.5 : (angle > 0 ? -3 : 3);

  squirrel.style.width = `${size}px`;
  headShadow.style.width = `${shadowSpec.w}px`;
  headShadow.style.height = `${shadowSpec.h}px`;

  squirrelBack.hidden = false;
  squirrelFront.hidden = false;
  syncSquirrelLift();

  const opts = { duration: SQUIRREL_DURATION, easing: 'linear', fill: 'both' };

  // 1. Head + neck pull up after paws grab, settle with a curious micro-tilt, then duck back first.
  const headAnim = squirrel.animate([
    { transform: headPose(travel), offset: 0 },
    { transform: headPose(travel), offset: .12, easing: 'cubic-bezier(.22,.72,.28,1)' },
    { transform: headPose(-2.5, lookTilt * .25), offset: .26, easing: 'ease-out' },
    { transform: headPose(0), offset: .31, easing: 'ease-in-out' },
    { transform: headPose(.6, lookTilt), offset: .52, easing: 'ease-in-out' },
    { transform: headPose(0, lookTilt * .3), offset: .71, easing: 'cubic-bezier(.55,0,.8,.45)' },
    { transform: headPose(travel), offset: .86 },
    { transform: headPose(travel), offset: 1 },
  ], opts);
  squirrelAnimations.push(headAnim);

  // 2. Subtle cast shadow on the book cover synced with the head peeking out.
  const shTx = shadowSpec.cx - shadowSpec.w / 2;
  const shTy = shadowSpec.cy - shadowSpec.h / 2;
  const shadowTransform = (sx, sy, dx = 0, dy = 0) =>
    `translate(${shTx + dx}px, ${shTy + dy}px) rotate(${shadowSpec.angle}deg) scale(${sx}, ${sy})`;
  squirrelAnimations.push(headShadow.animate([
    { opacity: 0, transform: shadowTransform(.55, .45), offset: 0 },
    { opacity: 0, transform: shadowTransform(.55, .45), offset: .13, easing: 'cubic-bezier(.22,.68,.3,1)' },
    { opacity: 1, transform: shadowTransform(1.03, 1.03), offset: .27, easing: 'ease-in-out' },
    { opacity: .95, transform: shadowTransform(1, 1), offset: .33, easing: 'ease-in-out' },
    { opacity: 1, transform: shadowTransform(1.02, 1.02, lookTilt * .25, .6), offset: .52, easing: 'ease-in-out' },
    { opacity: .95, transform: shadowTransform(1, 1), offset: .71, easing: 'cubic-bezier(.55,0,.8,.45)' },
    { opacity: 0, transform: shadowTransform(.55, .45), offset: .85 },
    { opacity: 0, transform: shadowTransform(.55, .45), offset: 1 },
  ], opts));

  // 3. Two tiny paws reach over the edge first (slightly staggered), grip as he pulls up, then release last.
  pawsSpec.forEach((paw, idx) => {
    const pawEl = squirrelPaws[idx];
    const pawShEl = pawShadows[idx];
    pawEl.style.width = `${pawW}px`;
    const tx = paw.x - pawW / 2;
    const ty = paw.y - pawH * .18;
    const pawPose = (sx, sy) => `translate(${tx}px, ${ty}px) rotate(${paw.angle}deg) scale(${sx}, ${sy})`;

    const enterDelay = idx === 0 ? 0 : .035;
    const exitEnd = idx === 0 ? 1 : .965;
    const exitStart = exitEnd - .12;

    squirrelAnimations.push(pawEl.animate([
      { opacity: 0, transform: pawPose(.82, .12), offset: 0 },
      ...(enterDelay > 0 ? [{ opacity: 0, transform: pawPose(.82, .12), offset: enterDelay }] : []),
      { opacity: 1, transform: pawPose(.94, .45), offset: enterDelay + .025, easing: 'cubic-bezier(.2,.85,.35,1)' },
      { opacity: 1, transform: pawPose(1.04, 1.08), offset: enterDelay + .095, easing: 'ease-out' },
      { opacity: 1, transform: pawPose(1, 1), offset: enterDelay + .13 },
      { opacity: 1, transform: pawPose(1.04, .95), offset: .24, easing: 'ease-in-out' },
      { opacity: 1, transform: pawPose(1.02, .98), offset: .71, easing: 'ease-out' },
      { opacity: 1, transform: pawPose(1, 1), offset: exitStart, easing: 'cubic-bezier(.55,0,.8,.45)' },
      { opacity: 1, transform: pawPose(.92, .38), offset: exitEnd - .025 },
      { opacity: 0, transform: pawPose(.82, .12), offset: exitEnd },
      ...(exitEnd < 1 ? [{ opacity: 0, transform: pawPose(.82, .12), offset: 1 }] : []),
    ], opts));

    // Tiny contact shadow right beneath each paw's fingers, clipped to the book cover.
    const pawRad = paw.angle * Math.PI / 180;
    const fingerX = paw.x - (pawH * .52) * Math.sin(pawRad) + 1.5;
    const fingerY = paw.y + (pawH * .52) * Math.cos(pawRad) + 2;
    const shW = pawW * 1.25, shH = pawH * .9;
    pawShEl.style.width = `${shW}px`;
    pawShEl.style.height = `${shH}px`;
    const pawShPose = (s) =>
      `translate(${fingerX - shW / 2}px, ${fingerY - shH / 2}px) rotate(${paw.angle}deg) scale(${s})`;

    squirrelAnimations.push(pawShEl.animate([
      { opacity: 0, transform: pawShPose(.45), offset: 0 },
      ...(enterDelay > 0 ? [{ opacity: 0, transform: pawShPose(.45), offset: enterDelay }] : []),
      { opacity: .9, transform: pawShPose(1.04), offset: enterDelay + .10 },
      { opacity: 1, transform: pawShPose(1.06), offset: .24 },
      { opacity: .95, transform: pawShPose(1), offset: exitStart },
      { opacity: 0, transform: pawShPose(.45), offset: exitEnd },
      ...(exitEnd < 1 ? [{ opacity: 0, transform: pawShPose(.45), offset: 1 }] : []),
    ], opts));
  });

  headAnim.onfinish = hideSquirrel;
}
function startSquirrelVisits() {
  setTimeout(() => {
    squirrelVisit();
    setInterval(squirrelVisit, 3000);
  }, 2000);
}
if (document.readyState === 'complete') startSquirrelVisits();
else window.addEventListener('load', startSquirrelVisits, { once: true });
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
function fillLeftPage(pageEl, book, entry, entryIndex, total){
  pageEl.querySelector('.page-kicker').textContent=total>1?`${entry.category} ${formatPageNum(entryIndex+1)} / ${formatPageNum(total)}`:entry.category;
  const img=pageEl.querySelector('.preview-image');img.src=entry.image;img.alt=entry.title;
  pageEl.querySelector('.image-caption').innerHTML=total>1?`From the ${book.title} collection<br>Matthew Rendely`:'From the collection of<br>Matthew Rendely';
  pageEl.querySelector('.page-number').textContent=formatPageNum(entryIndex*2+1);
}
function fillRightPage(pageEl, book, bookIndex, entry, entryIndex, total){
  pageEl.querySelector('.page-kicker').textContent=total>1?`VOL. ${formatPageNum(bookIndex+1)} / ${book.title} · ${entryIndex+1} of ${total}`:`VOL. ${formatPageNum(bookIndex+1)} / ${entry.category}`;
  pageEl.querySelector('.book-title').textContent=entry.title;
  pageEl.querySelector('.book-description').textContent=entry.description;
  const link=pageEl.querySelector('.visit-link');
  if(link.tagName==='A')link.href=entry.url;
  link.innerHTML=`${LINK_LABELS[entry.category]||'Open link'} <span aria-hidden="true">↗</span>`;
  pageEl.querySelector('.page-number').textContent=formatPageNum(entryIndex*2+2);
}
function syncSpreadEdges(entryIndex, total){
  spread.classList.toggle('has-prev', total>1 && entryIndex>0);
  spread.classList.toggle('has-next', total>1 && entryIndex<total-1);
}
function updatePagerState(entryIndex, total){
  pagerTabs.querySelectorAll('.pager-tab').forEach((tab,i)=>tab.setAttribute('aria-selected',String(i===entryIndex)));
  pagePrev.disabled=entryIndex<=0;
  pageNext.disabled=entryIndex>=total-1;
}
function renderPager(book, entryIndex){
  const entries=bookEntries(book);
  if(entries.length<=1){bookPager.hidden=true;pagerTabs.replaceChildren();return;}
  bookPager.hidden=false;
  pagerTabs.replaceChildren(...entries.map((item,i)=>{
    const tab=document.createElement('button');tab.type='button';tab.className='pager-tab';tab.setAttribute('role','tab');tab.setAttribute('aria-selected',String(i===entryIndex));
    const num=document.createElement('span');num.className='pager-tab-num';num.textContent=formatPageNum(i+1);
    const label=document.createElement('span');label.textContent=item.title;
    tab.append(num,label);
    tab.addEventListener('click',()=>turnToEntry(i));
    return tab;
  }));
  updatePagerState(entryIndex,entries.length);
}
function cancelTurnAnimation(){
  turnAnimation?.cancel();turnAnimation=null;turningPage.hidden=true;turning=false;
}
async function turnToEntry(targetIndex){
  if(phase!=='open'||turning||selected<0)return;
  const book=books[selected], entries=bookEntries(book);
  if(targetIndex<0||targetIndex>=entries.length||targetIndex===activeEntry)return;
  const fromIndex=activeEntry, fromEntry=entries[fromIndex], toEntry=entries[targetIndex];
  activeEntry=targetIndex;
  updatePagerState(targetIndex,entries.length);
  syncSpreadEdges(targetIndex,entries.length);
  if(reducedMotion.matches){
    fillLeftPage(left,book,toEntry,targetIndex,entries.length);
    fillRightPage(right,book,selected,toEntry,targetIndex,entries.length);
    return;
  }
  if(phoneLayout.matches){
    turning=true;
    const fadeOut=spread.animate([{opacity:1},{opacity:.2}],{duration:110,easing:'ease-in',fill:'both'});
    try{await fadeOut.finished;}catch{fadeOut.cancel();turning=false;return;}
    fadeOut.cancel();
    if(phase!=='open'){turning=false;return;}
    fillLeftPage(left,book,toEntry,targetIndex,entries.length);
    fillRightPage(right,book,selected,toEntry,targetIndex,entries.length);
    const fadeIn=spread.animate([{opacity:.2},{opacity:1}],{duration:160,easing:'ease-out',fill:'both'});
    try{await fadeIn.finished;}catch{}
    fadeIn.cancel();
    turning=false;
    return;
  }
  turning=true;
  const forward=targetIndex>fromIndex;
  if(forward){
    fillRightPage(turningFront,book,selected,fromEntry,fromIndex,entries.length);
    fillLeftPage(turningBack,book,toEntry,targetIndex,entries.length);
    fillRightPage(right,book,selected,toEntry,targetIndex,entries.length);
    turningPage.hidden=false;
    turnAnimation=turningPage.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}],{duration:520,easing:'cubic-bezier(.22,.75,.2,1)',fill:'both'});
  }else{
    fillRightPage(turningFront,book,selected,toEntry,targetIndex,entries.length);
    fillLeftPage(turningBack,book,fromEntry,fromIndex,entries.length);
    fillLeftPage(left,book,toEntry,targetIndex,entries.length);
    turningPage.hidden=false;
    turnAnimation=turningPage.animate([{transform:'rotateY(-180deg)'},{transform:'rotateY(0deg)'}],{duration:520,easing:'cubic-bezier(.22,.75,.2,1)',fill:'both'});
  }
  try{await turnAnimation.finished;}catch{cancelTurnAnimation();return;}
  if(phase==='open'){
    if(forward)fillLeftPage(left,book,toEntry,targetIndex,entries.length);
    else fillRightPage(right,book,selected,toEntry,targetIndex,entries.length);
  }
  cancelTurnAnimation();
}
async function openBook(index){
  if(phase!=='idle')return;
  hideSquirrel();
  phase='opening';selected=index;activeEntry=0;cancelTurnAnimation();
  const book=books[index], entries=bookEntries(book), firstEntry=entries[0];
  entries.forEach(item=>{const preload=new Image();preload.src=item.image;});
  fillLeftPage(left,book,firstEntry,0,entries.length);
  fillRightPage(right,book,index,firstEntry,0,entries.length);
  syncSpreadEdges(0,entries.length);
  renderPager(book,0);
  document.querySelector('#flying-cover-image').src=covers[index].toDataURL();
  spread.classList.remove('settled');
  bookPager.classList.toggle('revealing',!phoneLayout.matches&&!reducedMotion.matches&&entries.length>1);
  document.body.classList.add('reading');dialog.showModal();
  dialog.scrollTop=0;
  if(phoneLayout.matches){
    buttons[index].classList.add('taken');sceneAPI?.select(index);
    const animation=animate(spread,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:reducedMotion.matches?0:350});
    try{await animation.finished;}catch{return;}
    if(phase==='opening'){phase='open';spread.classList.add('settled');bookPager.classList.remove('revealing');}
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
  if(phase==='opening'){phase='open';spread.classList.add('settled');bookPager.classList.remove('revealing');}
}
async function closeBook(){
  if(phase==='idle'||phase==='closing')return;
  phase='closing';spread.classList.remove('settled');cancelTurnAnimation();
  bookPager.classList.add('revealing');
  if(phoneLayout.matches){
    cancelAnimations();
    const animation=animate(spread,[{opacity:1},{opacity:0}],{duration:reducedMotion.matches?0:180});
    try{await animation.finished;}catch{return;}
    const previous=selected;dialog.close();bookPager.hidden=true;spread.classList.remove('has-prev','has-next');document.body.classList.remove('reading');buttons[previous].classList.remove('taken');selected=-1;sceneAPI?.select(-1);cancelAnimations();phase='idle';buttons[previous].focus({preventScroll:true});
    return;
  }
  const current={spread:getComputedStyle(spread).transform,front:getComputedStyle(front).transform,left:getComputedStyle(left).transform};
  cancelAnimations();
  const origin=sourceTransform();const duration=reducedMotion.matches?0:400;
  animate(front,[{transform:current.front},{transform:'rotateY(0deg)'}],{duration});
  animate(left,[{transform:current.left},{transform:'rotateY(180deg)'}],{duration});
  const last=animate(spread,[{transform:current.spread},{transform:origin}],{duration:reducedMotion.matches?0:550,delay:reducedMotion.matches?0:240});
  try{await last.finished;}catch{return;}
  const previous=selected;dialog.close();bookPager.hidden=true;spread.classList.remove('has-prev','has-next');document.body.classList.remove('reading');buttons[previous].classList.remove('taken');selected=-1;sceneAPI?.select(-1);cancelAnimations();phase='idle';buttons[previous].focus({preventScroll:true});
}
pagePrev.addEventListener('click',()=>turnToEntry(activeEntry-1));
pageNext.addEventListener('click',()=>turnToEntry(activeEntry+1));
closeButton.addEventListener('click',closeBook);
dialog.addEventListener('cancel',event=>{event.preventDefault();closeBook();});
dialog.addEventListener('click',event=>{if(event.target===dialog||event.target.classList.contains('reading-space'))closeBook();});
// Native modal semantics keep keyboard focus inside the open book and support arrow-key page turns.
dialog.addEventListener('keydown',event=>{
  if(event.key==='ArrowRight'&&phase==='open'&&selected>=0&&bookEntries(books[selected]).length>1){event.preventDefault();turnToEntry(activeEntry+1);return;}
  if(event.key==='ArrowLeft'&&phase==='open'&&selected>=0&&bookEntries(books[selected]).length>1){event.preventDefault();turnToEntry(activeEntry-1);return;}
  if(event.key!=='Tab')return;
  const focusables=[...dialog.querySelectorAll('a[href], button:not(:disabled)')].filter(el=>!el.closest('[hidden]'));
  if(!focusables.length)return;
  const first=focusables[0], last=focusables.at(-1);
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
});

async function initThree(){
  const THREE=await import('../vendor/three/three.module.min.js');
  const darkMode=matchMedia('(prefers-color-scheme: dark)');
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.domElement.className='shelf-canvas';renderer.domElement.setAttribute('aria-hidden','true');stage.prepend(renderer.domElement);
  const scene=new THREE.Scene();const camera=new THREE.OrthographicCamera(0,1,1,0,.1,3000);camera.position.z=1000;
  const ambient=new THREE.AmbientLight(0xffffff,2.3);scene.add(ambient);
  const light=new THREE.DirectionalLight(0xfff9eb,2);light.position.set(-300,800,900);scene.add(light);
  const paperMat=new THREE.MeshStandardMaterial({color:0xe1ddce,roughness:1});
  const shelfMat=new THREE.MeshStandardMaterial({color:0xc9ccbf,roughness:.85});
  const objects=books.map((book,i)=>{
    const group=new THREE.Group();
    const paper=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),paperMat);group.add(paper);
    const coverTexture=new THREE.CanvasTexture(covers[i]);coverTexture.colorSpace=THREE.SRGBColorSpace;coverTexture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    const face=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:coverTexture}));face.position.z=8;group.add(face);
    const back=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:book.color,roughness:.9}));back.position.z=-3;group.add(back);
    const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=128;const ctx=shadowCanvas.getContext('2d');const gradient=ctx.createRadialGradient(64,64,12,64,64,64);gradient.addColorStop(0,'#12161088');gradient.addColorStop(1,'#12161000');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
    const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false,opacity:.6}));shadow.position.z=-20;scene.add(shadow);
    scene.add(group);return{group,paper,face,back,shadow,baseY:0};
  });
  const shelfMeshes=[];
  let hovered=-1,frame=0;
  function draw(){renderer.render(scene,camera);}
  function syncTheme(){
    const isDark=darkMode.matches;
    ambient.intensity=isDark?1.75:2.3;
    light.color.setHex(isDark?0xffe8c8:0xfff9eb);
    light.intensity=isDark?1.85:2;
    paperMat.color.setHex(isDark?0xb5b09f:0xe1ddce);
    shelfMat.color.setHex(isDark?0x2b332e:0xc9ccbf);
    objects.forEach(object=>{object.shadow.material.opacity=isDark?1:.6;});
    draw();
  }
  function update(){
    frame=0;let moving=false;
    objects.forEach((object,i)=>{const target=object.baseY+(hovered===i&&selected<0?5:0);const delta=target-object.group.position.y;object.group.position.y+=reducedMotion.matches?delta:delta*.2;if(Math.abs(delta)>.05)moving=true;});draw();if(moving)frame=requestAnimationFrame(update);
  }
  function requestDraw(){if(!frame)frame=requestAnimationFrame(update);}
  function layout(){
    const bounds=stage.getBoundingClientRect();renderer.setSize(bounds.width,bounds.height,false);camera.right=bounds.width;camera.top=bounds.height;camera.updateProjectionMatrix();
    buttons.forEach((button,i)=>{const rect=button.getBoundingClientRect(),object=objects[i],size=button.offsetWidth;object.group.position.set(rect.left-bounds.left+rect.width/2,bounds.height-(rect.top-bounds.top)-rect.height/2,20);object.baseY=object.group.position.y;object.paper.scale.set(size-3,size-3,10);object.face.scale.set(size,size,1);object.back.scale.set(size+1,size+1,2);object.shadow.scale.set(size*1.45,size*.45,1);object.shadow.position.set(object.group.position.x+7,object.baseY-size*.47,-20);});
    while(shelfMeshes.length < shelves.children.length){const mesh=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),shelfMat);scene.add(mesh);shelfMeshes.push(mesh);}
    shelfMeshes.forEach((mesh,i)=>{mesh.visible=i<shelves.children.length;if(!mesh.visible)return;const rect=shelves.children[i].getBoundingClientRect();mesh.scale.set(rect.width-20,7,18);mesh.position.set(bounds.width/2,bounds.height-(rect.bottom-bounds.top)+3.5,4);});draw();
  }
  const observer=new ResizeObserver(layout);observer.observe(stage);
  darkMode.addEventListener('change',syncTheme);
  sceneAPI={layout,hover(index){hovered=index;requestDraw();},select(index){objects.forEach((object,i)=>{object.group.visible=i!==index;object.shadow.visible=i!==index;});requestDraw();}};
  renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();stage.classList.remove('webgl-ready');renderer.domElement.style.visibility='hidden';});
  renderer.domElement.addEventListener('webglcontextrestored',()=>{renderer.domElement.style.visibility='';layout();syncTheme();stage.classList.add('webgl-ready');});
  layout();syncTheme();stage.classList.add('webgl-ready');if(selected>=0)sceneAPI.select(selected);
}
initThree().catch(error=>{console.info('Using the accessible bookshelf fallback.',error.message);stage.querySelector('canvas')?.remove();stage.classList.remove('webgl-ready');});
