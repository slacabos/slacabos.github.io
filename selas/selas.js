'use strict';
function canvasSize(canvas) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const scale = Math.min(2, devicePixelRatio);
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale,scale);
  return {ctx,w,h};
}

// Two fans of fine lines, echoing the folded ribbon on the icon.
function silk() {
  const {ctx,w,h} = canvasSize(document.querySelector('#silk'));
  for (const right of [false,true]) {
    ctx.save();
    if (right) {ctx.translate(w,0);ctx.scale(-1,1);}
    ctx.scale(w/1440,h/560);
    const narrow = w < 851;
    if (narrow) {ctx.translate(0,325);ctx.scale(1,.35);}
    const shade = ctx.createLinearGradient(0,0,620,0);
    shade.addColorStop(0,right?'#9282e5':'#fc8761');
    shade.addColorStop(.32,right?'#83d5cf':'#fdb08a');
    shade.addColorStop(.66,right?'#a9ffd0':'#ffdf92');
    shade.addColorStop(1,'transparent');
    ctx.strokeStyle = shade;
    ctx.lineWidth = w<780?2:1;
    ctx.globalCompositeOperation = 'lighter';
    for(let i=0;i<86;i++){
      const t=i/85, m=right?1-t:t;
      ctx.globalAlpha=.12+.38*Math.pow(Math.sin(t*10),4);
      ctx.beginPath();
      ctx.moveTo(-50,100+260*m);
      ctx.bezierCurveTo(135,470-530*m,215,25+310*m,350,290+105*m);
      ctx.bezierCurveTo(440,470+100*m,500,290+170*m,680,395);
      ctx.stroke();
    }
    ctx.restore();
  }
}

const audio = document.querySelector('audio');
const demo = document.querySelector('.demo');
const statusLine = document.querySelector('[role=status]');
const rows = [...document.querySelectorAll('.track')];
let current;
function stamp(seconds) {
  const n = Math.round(seconds);
  return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
}
function paint(row,progress) {
  const {ctx,w,h} = canvasSize(row.canvas);
  const data = peaks[row.id];
  const count = Math.min(data.length,Math.floor(w/3));
  for(let i=0;i<count;i++){
    const height = Math.max(2,data[Math.floor(i*data.length/count)]*h/100);
    ctx.fillStyle = i/count<progress?'#ffc39a':'#837d88';
    ctx.fillRect(i*w/count,(h-height)/2,2,height);
  }
}
function update() {
  for (const row of rows) {
    const active = current===row, playing = active && !audio.paused;
    const progress = active && audio.duration ? audio.currentTime/audio.duration : 0;
    row.classList.toggle('playing',playing);
    row.trigger.setAttribute('aria-label',(playing?'Pause ':'Play ')+row.trackTitle);
    row.querySelector('time').textContent = active && !audio.ended ? stamp(audio.currentTime) : row.duration;
    row.seek.value = progress*100;
    row.seek.setAttribute('aria-valuetext',active ? stamp(audio.currentTime) : '0:00');
    paint(row,progress);
  }
  const playing = current===rows[0] && !audio.paused;
  demo.classList.toggle('playing',playing);
  demo.querySelector('span').textContent = playing?'Pause demo':'Play demo';
}
function toggle(row,fraction) {
  statusLine.textContent='';
  if(current===row && !audio.paused && fraction===undefined) return audio.pause();
  if(current!==row) {
    audio.pause();
    current=row;
    audio.src=row.url;
  }
  if(fraction!==undefined) {
    const seek=()=>{if(current===row) audio.currentTime=fraction*audio.duration;};
    if(audio.readyState) seek();
    else audio.addEventListener('loadedmetadata',seek,{once:true});
  }
  audio.play().catch(error=>{
    if(error.name!=='AbortError') statusLine.textContent='Could not play the recording. Please try again.';
  });
}
rows.forEach((link,index)=>{
  const row=document.createElement('div');
  row.className='track';
  row.url=link.href;
  row.id=link.getAttribute('href').split('/').pop().split('.')[0];
  row.trackTitle=link.querySelector('strong').textContent;
  row.duration=link.querySelector('time').textContent;
  row.trigger=document.createElement('button');
  row.trigger.append(link.querySelector('i'),link.querySelector('strong'));
  row.trigger.onclick=()=>toggle(row);
  const wave=document.createElement('div');
  wave.className='wave';
  row.canvas=document.createElement('canvas');
  row.seek=document.createElement('input');
  row.seek.type='range';
  row.seek.step='0.1';
  row.seek.setAttribute('aria-label','Seek in '+row.trackTitle);
  row.seek.oninput=()=>toggle(row,row.seek.value/100);
  wave.append(row.canvas,row.seek);
  row.append(row.trigger,link.querySelector('span'),wave,link.querySelector('time'));
  link.replaceWith(row);
  rows[index]=row;
});
demo.onclick=event=>{event.preventDefault();toggle(rows[0]);};
for(const event of ['timeupdate','play','pause','ended','loadedmetadata']) audio.addEventListener(event,update);

const shapes = [x=>1-(1-x)**2, x=>.5+Math.sign(x-.5)*Math.max(0,Math.abs(x-.5)-.08)/.84,
  x=>Math.abs(2*x-1), x=>x**2.3, x=>x*x*(3-2*x)];
const colours = ['#ffb387','#9ad9b7','#c4acf5','#9acbff','#ffdc86'];
const curves = [...document.querySelectorAll('.curves div')].map((card,index)=>{
  const canvas=document.createElement('canvas');
  const colour=colours[index];
  card.style.setProperty('--ink',colour);
  card.querySelector('p').before(canvas);
  canvas.tabIndex=0;
  canvas.setAttribute('role','slider');
  canvas.setAttribute('aria-label',card.querySelector('strong').textContent+' example');
  let t=[.63,.5,.72,.8,.42][index];
  function draw(){
    const {ctx,w,h}=canvasSize(canvas);
    const x=u=>8+(w-16)*u, y=u=>h-8-(h-16)*shapes[index](u);
    ctx.strokeStyle='#ffffff12';
    for(let i=0;i<=8;i++){
      ctx.beginPath();ctx.moveTo(x(i/8),8);ctx.lineTo(x(i/8),h-8);
      ctx.moveTo(8,8+i*(h-16)/8);ctx.lineTo(w-8,8+i*(h-16)/8);ctx.stroke();
    }
    ctx.strokeStyle=ctx.fillStyle=colour;ctx.lineWidth=2;ctx.beginPath();
    for(let i=0;i<=100;i++) ctx.lineTo(x(i/100),y(i/100));
    ctx.stroke();ctx.shadowColor=colour;ctx.shadowBlur=10;
    ctx.beginPath();ctx.arc(x(t),y(t),5,0,Math.PI*2);ctx.fill();
    canvas.setAttribute('aria-valuenow',Math.round(t*100));
    canvas.setAttribute('aria-valuetext',Math.round(t*100)+'% input, '+Math.round(shapes[index](t)*100)+'% response');
  }
  function move(v){t=Math.min(1,Math.max(0,v));draw();}
  canvas.onpointerdown=canvas.onpointermove=e=>move((e.clientX-canvas.getBoundingClientRect().left-8)/(canvas.clientWidth-16));
  canvas.onkeydown=e=>{
    const values={ArrowLeft:t-.05,ArrowRight:t+.05,ArrowDown:t-.05,ArrowUp:t+.05,Home:0,End:1};
    if(Object.hasOwn(values,e.key)){e.preventDefault();move(values[e.key]);}
  };
  return draw;
});
function layout(){silk();update();curves.forEach(draw=>draw());}
window.addEventListener('resize',layout);
layout();
