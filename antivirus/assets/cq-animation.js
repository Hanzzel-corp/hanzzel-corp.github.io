/* Public illustrative animation only. No private NCT engine, file access or network. */
(function mountHanzzelAnimation(doc,win){
  'use strict';
  const canvas=doc.getElementById('cq-canvas'), ctx=canvas.getContext('2d');
  const play=doc.getElementById('cq-play'), replay=doc.getElementById('cq-replay'), slider=doc.getElementById('cq-time'), clock=doc.getElementById('cq-clock'), caption=doc.getElementById('cq-caption'), phase=doc.getElementById('cq-phase');
  const duration=30, count=369;
  const strings={es:[["Núcleo geométrico","369 puntos ilustrativos · arquitectura de investigación"],["Evento desconocido","DEMO-001 · inspección ficticia; requiere confirmación"],["Tres memorias","Confirmación de ejemplo · memoria cíclica, estructural y de amenazas"],["Reconocimiento simulado","Repetición de DEMO-001 · aislamiento ilustrativo"],["Hanzzel Corp","Prototipo experimental · validación de producto pendiente"]],en:[["Geometric core","369 illustrative points · research architecture"],["Unknown event","DEMO-001 · fictional inspection; confirmation required"],["Three memories","Example confirmation · cyclic, structural and threat memory"],["Simulated recognition","DEMO-001 repeats · illustrative isolation"],["Hanzzel Corp","Experimental prototype · product validation pending"]]};
  const lang=()=>doc.documentElement.lang==='en'?'en':'es';
  const points=Array.from({length:count},(_,i)=>{const y=1-2*(i+.5)/count,r=Math.sqrt(1-y*y),a=i*Math.PI*(3-Math.sqrt(5));return [r*Math.cos(a),y,r*Math.sin(a)]});
  const edges=[];points.forEach((p,i)=>{const nearest=points.map((q,j)=>[j,(q[0]-p[0])**2+(q[1]-p[1])**2+(q[2]-p[2])**2]).filter(q=>q[0]!==i).sort((a,b)=>a[1]-b[1]).slice(0,3);nearest.forEach(([j])=>{if(i<j)edges.push([i,j])})});
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
  let t=0,playing=false,last=null,raf=0,W=960,H=540,dpr=1,prevPhase=-1,prevLang='';
  function label(){
    const l=lang(),k=t<6?0:t<12?1:t<20?2:t<26?3:4;
    if(k!==prevPhase||l!==prevLang){phase.textContent=strings[l][k][0];caption.textContent=strings[l][k][1];prevPhase=k;prevLang=l}
    play.textContent=playing?(l==='es'?'Pausar':'Pause'):(t>=duration?(l==='es'?'Reproducir otra vez':'Play again'):(l==='es'?'Reproducir':'Play'));
    slider.value=String(t);clock.textContent=`0:${String(Math.floor(t)).padStart(2,'0')} / 0:30`;
    slider.setAttribute('aria-valuetext',Math.floor(t)+' s');
  }
  function draw(){
    const w=W,h=H,cx=w*.53,cy=h*.49,R=Math.min(w*.28,h*.34),a=t*.37,b=.22+.13*Math.sin(t*.27),ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    const bg=ctx.createRadialGradient(cx,cy,R*.07,cx,cy,Math.max(w,h)*.74);bg.addColorStop(0,'#123343');bg.addColorStop(.45,'#071b2a');bg.addColorStop(1,'#030812');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    function line(x,y,x2,y2,color,width=1){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
    function orb(x,y,r,color,alpha=1){ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,Math.max(.25,r),0,Math.PI*2);ctx.fill();ctx.globalAlpha=1}
    function ring(x,y,rx,ry,color,width=1){ctx.beginPath();ctx.ellipse(x,y,Math.max(1,rx),Math.max(1,ry),0,0,Math.PI*2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
    function text(s,x,y,size,color,align='center'){ctx.font=`600 ${size}px system-ui,sans-serif`;ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(s,x,y)}
    for(let i=0;i<72;i++){let x=((i*137.51+t*(i%3+1)*3)%w+w)%w,y=(i*79.13)%h;orb(x,y,.65+(i%4)*.28,'#80ebff',.12+.14*(1+Math.sin(i+t*.8)))}
    for(let i=0;i<6;i++){let y=h*.78+i*h*.04;ring(cx,y,R*(1.35+i*.12),h*.025+i*2,'rgba(59,200,223,.12)')}
    for(let i=-6;i<=6;i++)line(cx+i*w*.035,h*.75,cx+i*w*.105,h,'rgba(80,180,208,.08)');
    function project(p){let x=p[0]*ca+p[2]*sa,z=-p[0]*sa+p[2]*ca,y=p[1]*cb-z*sb;z=p[1]*sb+z*cb;let k=3.4/(3.4-z);return [cx+x*R*k,cy+y*R*k,z,k]}
    const pp=points.map(project);
    const intro=smooth(t/3), response=smooth((t-12)/3), shield=smooth((t-20)/2);
    const glow=ctx.createRadialGradient(cx,cy,R*.08,cx,cy,R*1.45);glow.addColorStop(0,'rgba(54,235,255,.15)');glow.addColorStop(1,'rgba(0,180,220,0)');ctx.fillStyle=glow;ctx.fillRect(cx-R*1.5,cy-R*1.5,R*3,R*3);
    edges.forEach(([i,j])=>{let p=pp[i],q=pp[j],z=(p[2]+q[2])/2;line(p[0],p[1],q[0],q[1],`rgba(72,218,240,${(.06+.20*(z+1)/2)*(.45+.55*intro)})`,.75)});
    for(let k=0;k<3;k++){let prev=null;for(let i=0;i<=110;i++){let u=i*Math.PI*2/110,v=[Math.cos(u)*1.12,Math.sin(u)*Math.cos(k*1.05)*1.12,Math.sin(u)*Math.sin(k*1.05)*1.12],p=project(v);if(prev)line(prev[0],prev[1],p[0],p[1],`rgba(91,230,250,${.08+.18*(p[2]+1.12)/2.24})`,1.1);prev=p}}
    pp.map((p,i)=>[p,i]).sort((a,b)=>a[0][2]-b[0][2]).forEach(([p,i])=>{let active=(i%41===0||((i+Math.floor(t*11))%59===0));let bright=.24+.65*(p[2]+1)/2,rad=(active?2.6:1.35)*p[3]*Math.max(.8,Math.min(1.6,w/900));if(active){orb(p[0],p[1],rad*3,'#38d7fa',.085);orb(p[0],p[1],rad*1.8,'#38d7fa',.22)}orb(p[0],p[1],rad,active?'#d9ffff':'#59d8ea',bright)});
    if(t>=6&&t<20){let q=smooth((t-6)/5.5),x=w*.04+(cx-R*.94-w*.04)*q,y=cy-R*.32+Math.sin(t*1.9)*R*.06,fade=1-smooth((t-15)/5);for(let i=0;i<24;i++){let trail=i*R*.022;orb(x-trail,y+Math.sin(i*.85+t*4)*R*.035,Math.max(1,4-i*.12),'#ff7540',fade*(1-i/25)*.8)}orb(x,y,R*.11,'#ff5b32',fade*.15);orb(x,y,R*.047,'#ff9c62',fade);ring(x,y,R*.08,R*.08,`rgba(255,118,59,${fade*.8})`,2);if(t>10){let wave=(t-10)%1.8/1.8;ring(cx,cy,R*(.8+wave*.6),R*(.8+wave*.6),`rgba(255,152,74,${fade*(1-wave)*.55})`,2)}}
    if(response>0&&t<26){const opacity=response*(1-smooth((t-24)/2)), l=lang(),names=l==='es'?['Cíclica','Estructural','Amenazas']:['Cyclic','Structural','Threat'];for(let k=0;k<3;k++){let theta=-Math.PI/2+k*2*Math.PI/3+.15*Math.sin(t*.7),x=cx+Math.cos(theta)*R*1.48,y=cy+Math.sin(theta)*R*1.05;line(cx,cy,x,y,`rgba(244,185,92,${opacity*.34})`,2);let f=(t*.65+k/3)%1;orb(cx+(x-cx)*f,cy+(y-cy)*f,3.2,'#ffd191',opacity);orb(x,y,R*.18,'#081723',opacity*.96);ring(x,y,R*.18,R*.18,`rgba(102,232,244,${opacity*.85})`,1.6);ring(x,y,R*.14,R*.14,`rgba(255,185,94,${opacity*.6})`,1);text(String(k+1),x,y,Math.max(12,R*.15),'#e6feff');if(w>410)text(names[k],x,y+R*.25,Math.max(10,R*.10),'#d5f6fd')}}
    if(shield>0){let ripple=(t-20)%2/2;ring(cx,cy,R*1.16,R*1.16,`rgba(93,240,218,${shield*.8})`,2.5);ring(cx,cy,R*(1.16+ripple*.25),R*(1.16+ripple*.25),`rgba(93,240,218,${shield*(1-ripple)*.38})`,2)}
    if(t>=20&&t<25){let f=smooth((t-20)/3),x=w*.05+(cx-R*1.2-w*.05)*f,y=cy-R*.17;orb(x,y,7,'#ff9d57',1-smooth((t-23)/2));if(t>=23)ring(x,y,R*.14,R*.14,'rgba(105,237,210,.85)',2)}
    orb(cx,cy,R*.22,'#051421',.94);ring(cx,cy,R*.23,R*.23,'rgba(83,231,247,.7)',1.3);text('369',cx,cy-R*.034,Math.max(17,R*.25),'#dffeff');text('CQ',cx,cy+R*.13,Math.max(10,R*.105),'#7de2ee');
    text('SIMULACIÓN / SIMULATION',w*.035,h*.064,Math.max(9,Math.min(14,w*.024)),'#c7f9f9','left');text('DEMO-001',w*.965,h*.064,Math.max(9,Math.min(13,w*.022)),'#91b6c7','right');
  }
  function resize(){const b=canvas.getBoundingClientRect();W=Math.max(1,Math.round(b.width));H=Math.max(1,Math.round(b.height));dpr=Math.min(2,win.devicePixelRatio||1);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);draw()}
  function frame(now){if(!playing)return;if(last!==null)t=clamp(t+Math.min(.1,(now-last)/1000),0,duration);last=now;draw();label();if(t>=duration){playing=false;last=null;label();return}raf=win.requestAnimationFrame(frame)}
  function pause(){playing=false;last=null;if(raf)win.cancelAnimationFrame(raf);label()}
  function start(){if(playing)return;if(t>=duration)t=0;playing=true;last=null;label();raf=win.requestAnimationFrame(frame)}
  play.addEventListener('click',()=>playing?pause():start());replay.addEventListener('click',()=>{pause();t=0;draw();label();start()});
  slider.addEventListener('input',()=>{pause();t=clamp(Number(slider.value)||0,0,duration);draw();label()});
  doc.getElementById('lang').addEventListener('click',()=>{prevLang='';label();draw()});
  doc.addEventListener('visibilitychange',()=>{if(doc.hidden)pause()});
  if(win.ResizeObserver){new win.ResizeObserver(resize).observe(canvas)}else win.addEventListener('resize',resize);
  resize();label();
  return {count,edges:edges.length,draw,seek(v){pause();t=clamp(v,0,duration);draw();label()}};
})(document,window);
