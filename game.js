(() => {
 const canvas=document.getElementById('game'),ctx=canvas.getContext('2d');
 const $=id=>document.getElementById(id);
 const scoreEl=$('score'),bestEl=$('best'),speedEl=$('speed'),overlay=$('overlay'),titleEl=$('overlayTitle'),textEl=$('overlayText'),startBtn=$('startBtn'),pauseBtn=$('pauseBtn'),steer=$('steer');
 const W=360,H=620, road={x:42,w:276}, lanes=[82,147,213,278];
 let state='ready',last=0,elapsed=0,score=0,best=Number(localStorage.getItem('dc-best')||0),speed=1,spawn=0,traffic=[],particles=[],sound=true,audioCtx=null;
 const player={x:180,y:510,w:34,h:58,target:180,tilt:0};
 bestEl.textContent=best+' m';
 function beep(freq=220,dur=.08){if(!sound)return;try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=freq;o.type='square';g.gain.value=.035;o.connect(g);g.connect(audioCtx.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+dur);o.stop(audioCtx.currentTime+dur)}catch(e){}}
 function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function drawCar(x,y,color,playerCar=false){
   // Pixel-art top-down car, with a dark outline, windows, lights and tires.
   rect(x-16,y-25,32,52,'#171b20');rect(x-19,y-17,5,13,'#202329');rect(x+14,y-17,5,13,'#202329');rect(x-19,y+11,5,13,'#202329');rect(x+14,y+11,5,13,'#202329');
   rect(x-13,y-27,26,54,color);rect(x-10,y-23,20,7,shade(color,28));rect(x-11,y-14,22,16,'#24313b');rect(x-9,y-12,18,12,'#607b8b');rect(x-12,y+5,24,14,color);rect(x-9,y+19,6,3,'#ffe9a0');rect(x+3,y+19,6,3,'#ffe9a0');
   rect(x-12,y-25,5,3,'#fff4c7');rect(x+7,y-25,5,3,'#fff4c7');
   if(playerCar){rect(x-3,y-8,6,4,'#b8d7e9');rect(x-10,y+8,20,3,shade(color,-30))}
 }
 function shade(hex,amt){let n=parseInt(hex.slice(1),16),r=Math.max(0,Math.min(255,(n>>16)+amt)),g=Math.max(0,Math.min(255,((n>>8)&255)+amt)),b=Math.max(0,Math.min(255,(n&255)+amt));return `rgb(${r},${g},${b})`}
 function roadDraw(t){
   rect(0,0,W,H,'#626b70');rect(0,0,road.x,H,'#535b60');rect(road.x+road.w,0,W-road.x-road.w,H,'#535b60');
   // road shoulders and asphalt
   rect(road.x,0,road.w,H,'#777d80');rect(road.x+4,0,road.w-8,H,'#555b60');
   for(let y=-30;y<H;y+=30){let yy=(y+(t*1.5)%30);rect(road.x+5,yy,3,14,'#d5d0b4');rect(road.x+road.w-8,yy,3,14,'#d5d0b4')}
   for(let x of [114,180,246])for(let y=-60;y<H;y+=70){let yy=(y+(t*speed*1.7)%70);rect(x-2,yy,4,34,'#c4c4b7')}
   // verge detail
   for(let y=-20;y<H;y+=48){let yy=(y+(t*.8)%48);rect(13,yy,15,3,'#697276');rect(333,yy+20,13,3,'#697276')}
 }
 function draw(t){ctx.clearRect(0,0,W,H);roadDraw(t);traffic.forEach(c=>drawCar(c.x,c.y,c.color));drawCar(player.x,player.y,'#e7e8e4',true);
   particles.forEach(p=>{ctx.globalAlpha=p.life;rect(p.x,p.y,3,3,'#ffcf6d');ctx.globalAlpha=1});
   // subtle HUD strip
   rect(0,0,W,25,'#17202b');ctx.fillStyle='#d8e4f4';ctx.font='bold 10px monospace';ctx.fillText('HIGHWAY 01',12,16);ctx.fillStyle='#9fb0c4';ctx.fillText('KM/H '+Math.round(65*speed),W-72,16);
 }
 function spawnCar(){let lane=lanes[Math.floor(Math.random()*lanes.length)],colors=['#2676d8','#d84d45','#e4b83f','#353b43','#4b9a6b','#e7e7e0'];traffic.push({x:lane+(Math.random()*8-4),y:-45,w:34,h:54,color:colors[Math.floor(Math.random()*colors.length)],v:(2.4+Math.random()*1.5)*speed})}
 function reset(){traffic=[];particles=[];elapsed=0;score=0;speed=1;spawn=0;player.x=180;player.target=180;player.y=510;steer.value=50;scoreEl.textContent='0 m';speedEl.textContent='1.0×'}
 function start(){reset();state='playing';overlay.classList.add('hidden');pauseBtn.hidden=false;last=performance.now();beep(440,.1);requestAnimationFrame(loop)}
 function end(){state='over';pauseBtn.hidden=true;best=Math.max(best,Math.floor(score));localStorage.setItem('dc-best',best);bestEl.textContent=best+' m';titleEl.innerHTML='GAME<br><span>OVER</span>';textEl.textContent=`You drove ${Math.floor(score)} metres. Try to beat your record!`;startBtn.innerHTML='DRIVE AGAIN <b>↻</b>';overlay.classList.remove('hidden');beep(90,.35)}
 function loop(now){if(state!=='playing')return;let dt=Math.min((now-last)/16.67,2);last=now;elapsed+=dt;score+=dt*.42*speed;speed=1+Math.min(score/260,2.2);spawn+=dt;if(spawn>Math.max(24,62-score/30)){spawn=0;spawnCar()}
   player.x+=(player.target-player.x)*Math.min(.22*dt,1);player.x=Math.max(road.x+24,Math.min(road.x+road.w-24,player.x));player.tilt=(player.target-player.x)*.015;
   traffic.forEach(c=>c.y+=c.v*dt);traffic=traffic.filter(c=>c.y<H+70);
   for(let c of traffic){if(Math.abs(c.x-player.x)<27&&Math.abs(c.y-player.y)<40){end();draw(elapsed);return}}
   scoreEl.textContent=Math.floor(score)+' m';speedEl.textContent=speed.toFixed(1)+'×';draw(elapsed);requestAnimationFrame(loop)
 }
 function setTargetFromSlider(){player.target=lanes[0]+(Number(steer.value)/100)*(lanes[3]-lanes[0])}
 steer.addEventListener('input',setTargetFromSlider);
 window.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a'){e.preventDefault();player.target=Math.max(lanes[0],player.target-65);steer.value=Math.max(0,Number(steer.value)-25)}if(e.key==='ArrowRight'||e.key==='d'){e.preventDefault();player.target=Math.min(lanes[3],player.target+65);steer.value=Math.min(100,Number(steer.value)+25)}if(e.key===' '&&state==='playing')togglePause()});
 let dragging=false;canvas.addEventListener('pointerdown',e=>{dragging=true;canvas.setPointerCapture(e.pointerId);movePointer(e)});canvas.addEventListener('pointermove',e=>{if(dragging)movePointer(e)});canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);
 function movePointer(e){let r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W;player.target=Math.max(road.x+24,Math.min(road.x+road.w-24,x));steer.value=Math.round((player.target-lanes[0])/(lanes[3]-lanes[0])*100)}
 function togglePause(){if(state==='playing'){state='paused';pauseBtn.textContent='▶';titleEl.innerHTML='PAUSED';textEl.textContent='Take a breath, then get back on the road.';startBtn.innerHTML='RESUME <b>▶</b>';overlay.classList.remove('hidden')}else if(state==='paused'){state='playing';overlay.classList.add('hidden');pauseBtn.textContent='Ⅱ';last=performance.now();requestAnimationFrame(loop)}}
 startBtn.addEventListener('click',()=>{if(state==='paused')togglePause();else start()});pauseBtn.addEventListener('click',togglePause);$('soundBtn').addEventListener('click',()=>{sound=!sound;$('soundBtn').textContent=sound?'♫':'♪';beep(440)});
 reset();draw(0);
})();