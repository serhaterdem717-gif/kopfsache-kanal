const c=document.getElementById('c'),x=c.getContext('2d');const F='Inter';
const END=+(M.ENDE+1.4).toFixed(2);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));const ez=v=>{v=cl(v);return v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2;};
const lerp=(a,b,v)=>a+(b-a)*v;const prog=(t,t0,d=.4)=>ez((t-t0)/d);
function rr(X,Y,W,H,R,f){x.beginPath();x.roundRect(X,Y,W,H,R);x.fillStyle=f;x.fill();}
function T(t,X,Y,s,col,w=900){x.font=`${w} ${s}px ${F}`;x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y);}
const WARM='#e8b27a',NOW='#3a4470',ACC='#f0b070';
// Figur: o={col, mood:'sad'|'happy'|'laugh'|'calm', arm:0..1 (rechte Hand heben), sit, glow, eyes}
function fig(X,Y,s,o,t){x.save();x.translate(X,Y);x.scale(s,s);const col=o.col||NOW;
  if(o.glow){x.shadowColor=WARM;x.shadowBlur=60*o.glow;}
  // Körper
  rr(-70,-40,140,o.sit?150:230,70,col);
  // Beine
  if(!o.sit){rr(-55,170,40,110,20,col);rr(15,170,40,110,20,col);}
  // Arme
  x.strokeStyle=col;x.lineWidth=34;x.lineCap='round';x.beginPath();x.moveTo(-62,0);x.lineTo(-95,o.sit?80:120);
  const a=o.arm||0;x.moveTo(62,0);x.lineTo(lerp(95,120,a),lerp(o.sit?80:120,-150,a));x.stroke();
  // Kopf
  const by=Math.sin(t*2.2)*4;x.beginPath();x.arc(0,-130+by,92,0,7);x.fillStyle=col;x.fill();x.shadowBlur=0;
  const fc=o.col===WARM?'#5a2a00':'#d9def7';x.fillStyle=fc;x.strokeStyle=fc;x.lineWidth=9;x.lineCap='round';
  const blink=(t%3.3)<0.12;const m=o.mood||'sad';
  if(m==='laugh'||blink||o.eyes==='closed'){x.beginPath();x.arc(-32,-140+by,14,1.1*Math.PI,1.9*Math.PI);x.moveTo(46,-140+by);x.arc(32,-140+by,14,1.1*Math.PI,1.9*Math.PI);x.stroke();}
  else{x.beginPath();x.arc(-32,-140+by,11,0,7);x.arc(32,-140+by,11,0,7);x.fill();}
  x.beginPath();if(m==='sad')x.arc(0,-75+by,24,1.2*Math.PI,1.8*Math.PI);else if(m==='laugh'){x.arc(0,-112+by,30,0.05*Math.PI,0.95*Math.PI);x.closePath();x.fill();x.beginPath();}else if(m==='happy')x.arc(0,-108+by,26,0.15*Math.PI,0.85*Math.PI);else{x.moveTo(-18,-95+by);x.lineTo(18,-95+by);}
  x.stroke();x.restore();}
function room(warm){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,mixc('#141a33','#5a3a2a',warm));g.addColorStop(1,mixc('#070912','#2a160e',warm));x.fillStyle=g;x.fillRect(-100,-100,1280,2120);}
function mixc(a,b,v){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return 'rgb('+A.map((q,i)=>Math.round(lerp(q,B[i],cl(v)))).join(',')+')';}
function rain(t,X,Y,W,H,a=0.5){x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();x.strokeStyle=`rgba(170,190,255,${a})`;x.lineWidth=3;for(let i=0;i<60;i++){const rx=X+((i*97)%W),ry=Y+((i*173+t*900)%(H+80))-40;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-6,ry+38);x.stroke();}x.restore();}
function windowFrame(X,Y,W,H,t,warm=0){x.fillStyle=mixc('#0b1530','#3a2410',warm);x.fillRect(X,Y,W,H);
  for(let i=0;i<14;i++){x.fillStyle=`rgba(255,210,120,${0.25+0.25*Math.sin(t*1.5+i)})`;x.fillRect(X+30+(i*71)%(W-60),Y+H-70-(i*37)%140,14,22);}
  rain(t,X,Y,W,H,0.35);x.strokeStyle='#2a3155';x.lineWidth=22;x.strokeRect(X,Y,W,H);x.beginPath();x.moveTo(X+W/2,Y);x.lineTo(X+W/2,Y+H);x.stroke();}
function particles(t,col,n=30){for(let i=0;i<n;i++){const px=(i*331+t*20*(1+i%3))%1080,py=(i*577-t*40*(1+i%2))%1920;x.globalAlpha=0.25+0.25*Math.sin(t*3+i);x.beginPath();x.arc(px,(py+1920)%1920,2+i%3,0,7);x.fillStyle=col;x.fill();}x.globalAlpha=1;}
function phone(X,Y,s,draw){x.save();x.translate(X,Y);x.scale(s,s);x.shadowColor='rgba(120,160,255,0.6)';x.shadowBlur=60;rr(-170,-320,340,640,44,'#0c0e18');x.shadowBlur=0;rr(-152,-300,304,600,32,'#1b2244');draw();x.restore();}
// ---------- Szenen: [start, fn]
function s1(t,l){room(0);rain(t,0,0,1080,1920,0.12);
  // Bett + sitzende Figur, Handy leuchtet
  rr(120,1300,840,110,30,'#1d2340');rr(120,1240,840,80,30,'#2b3460');
  fig(540,1150,1.0,{sit:1,mood:'sad',arm:0.25},t);
  phone(540,560,0.85,()=>{T('Chat',0,-250,32,'#9aa6dd',800);
    x.globalAlpha=1-prog(t,0.9,0.8);x.beginPath();x.arc(0,-60,90,0,7);x.fillStyle='#8f97c9';x.fill();rr(-90,40,180,140,60,'#8f97c9');x.globalAlpha=1;
    T('zuletzt online: vor 3 Monaten',0,240,22,'#7c86b8',700);});}
function s2(t,l){room(0.25*prog(t,M.T2+0.6,1));
  // Foto: zwei Personen, die andere verblasst, du leuchtest
  const v=prog(t,M.T2+0.5,1.0);x.save();x.translate(540,780);x.rotate(-0.04);rr(-380,-430,760,860,24,'#f3ecdf');rr(-345,-395,690,700,10,mixc('#2b3460','#6b4a2a',v));
  x.globalAlpha=1-v*0.85;fig(150,250,0.95,{col:'#8f97c9',mood:'happy'},t);x.globalAlpha=1;
  fig(-130,250,0.95,{col:v>0.3?WARM:'#8f97c9',mood:'laugh',glow:v},t);T('du, damals',0,370,40,'#3a3326',800);x.restore();}
function s3(t,l){room(0.6);particles(t,'#ffd59a',40);
  fig(540,1050,1.5,{col:WARM,mood:'laugh',glow:0.6,arm:0.15},t);
}
function s4(t,l){room(0.7);const up=(t-M.M2)*45;
  // Wolken
  for(let i=0;i<5;i++){x.fillStyle='rgba(255,240,220,0.18)';x.beginPath();x.ellipse((i*260+t*30)%1300-100,300+i*260+up*0.3,170,60,0,0,7);x.fill();}
  // Ballons
  [[-60,'#b98a8a'],[0,'#c9b48a'],[60,'#8ab3ad']].forEach(([dx,col],i)=>{const bx=540+dx*1.8,by=420-up+i*-30;x.strokeStyle='rgba(255,255,255,0.6)';x.lineWidth=3;x.beginPath();x.moveTo(bx,by+80);x.lineTo(600,760-up);x.stroke();x.beginPath();x.ellipse(bx,by,70,86,0,0,7);x.fillStyle=col;x.fill();});
  fig(600,1000-up,1.1,{col:WARM,mood:'happy',glow:0.8,arm:1},t);}
function s5(t,l){room(0.55);
  // Spiegel
  rr(300,380,480,880,240,'#2a2030');rr(320,400,440,840,220,'#43334a');
  const v=prog(t,M.M3+0.4,0.8);fig(540,1000,0.95,{col:WARM,mood:'happy',glow:v},t);
  // Herz
  const b=(1+0.12*Math.sin(t*7))*v;x.save();x.translate(540,1040);x.scale(b*0.8,b*0.8);x.fillStyle='#ff5c7a';x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-90,-20,-50,-90,0,-45);x.bezierCurveTo(50,-90,90,-20,0,40);x.fill();x.restore();}
function s6(t,l){const v=prog(t,M.W2+0.8,1.6);room(v*0.6);
  windowFrame(190,260,700,860,t,v*0.6);
  // Spiegelung = warme Version
  x.globalAlpha=0.35+0.45*prog(t,M.W+0.3,1);fig(540,820,0.85,{col:WARM,mood:'happy',glow:0.7,arm:prog(t,M.W2+0.2,0.8)},t);x.globalAlpha=1;
  // du von hinten (ohne Gesicht): dunkle Silhouette
  x.save();x.translate(540,1250);x.scale(0.95,0.95);x.shadowColor='rgba(150,170,255,0.7)';x.shadowBlur=30;rr(-70,-40,140,180,70,'#0d1120');x.beginPath();x.arc(0,-130,92,0,7);x.fillStyle='#0d1120';x.fill();x.shadowBlur=0;
  const a=prog(t,M.W2+0.4,0.8);x.strokeStyle='#0d1120';x.lineWidth=34;x.lineCap='round';x.beginPath();x.moveTo(62,0);x.lineTo(lerp(95,90,a),lerp(120,-330,a));x.stroke();x.restore();
  if(v>0){const g=x.createRadialGradient(540,700,10,540,700,900*v);g.addColorStop(0,`rgba(255,190,110,${0.5*v})`);g.addColorStop(1,'rgba(255,190,110,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);}}
function s7(t,l){room(0.5);particles(t,'#ffd59a',30);
  phone(540,660,0.95,()=>{T('Teilen mit…',0,-240,34,'#fff',800);
    ['💛','🫂','🌙'].forEach((q,i)=>{const s=cl((t-M.CTA-0.3-i*0.25)/0.3);x.globalAlpha=s;rr(-120,-150+i*150,240,110,30,'rgba(255,255,255,0.12)');T(q+'  Freund/in',0,-95+i*150,34,'#fff',800);x.globalAlpha=1;});});
  fig(540,1250,0.55,{col:WARM,mood:'happy',glow:0.6},t);}
const SC=[[0,s1],[M.T2,s2],[M.M1,s3],[M.M2,s4],[M.M3,s5],[M.W,s6],[M.CTA,s7]];
// Unterschnitte für ständige Abwechslung: Zoomstufen innerhalb einer Szene
const SUB=[];WORDS.forEach((w,i)=>{if(i%2===0)SUB.push(w[1]);});
// ---------- Untertitel: 1–3 Wörter, aktuelles Wort orange, Pop
const CH=[];{let cur=[];for(const w of WORDS){cur.push(w);if(cur.length>=3||/[.,?!:…]$/.test(w[0])){CH.push(cur);cur=[];}}if(cur.length)CH.push(cur);}
function caption(t){let ch=null,k0=0;for(let k=0;k<CH.length;k++){const a=CH[k][0][1],b=k+1<CH.length?CH[k+1][0][1]:CH[k][CH[k].length-1][2]+0.5;if(t>=a-0.05&&t<b){ch=CH[k];k0=a;break;}}if(!ch)return;
  const pop=1+0.04*Math.max(0,1-(t-k0)/0.2);let size=92;x.font=`900 ${size}px ${F}`;const sp=x.measureText(' ').width;let ws=ch.map(w=>x.measureText(w[0]).width);let tot=ws.reduce((a,b)=>a+b,0)+sp*(ch.length-1);
  while(tot>960&&size>50){size-=6;x.font=`900 ${size}px ${F}`;ws=ch.map(w=>x.measureText(w[0]).width);tot=ws.reduce((a,b)=>a+b,0)+sp*(ch.length-1);}
  x.save();x.translate(540,1490);x.scale(pop,pop);let X=-tot/2;ch.forEach((w,i)=>{const on=t>=w[1]-0.03;x.lineWidth=14;x.strokeStyle='#000';x.lineJoin='round';x.textAlign='left';x.textBaseline='middle';x.strokeText(w[0],X,0);x.fillStyle=on&&t<(i+1<ch.length?ch[i+1][1]:w[2]+0.4)?ACC:(on?'#fff':'rgba(255,255,255,0.55)');x.fillText(w[0],X,0);X+=ws[i]+sp;});x.restore();}
function draw(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const t0=SC[i][0];
  // ständige Kamera: Push-in + Stoß bei jedem Wortpaar + leichtes Wackeln
  let last=0;for(const s of SUB)if(t>=s)last=s;const kick=Math.max(0,1-(t-last)/0.25);
  const z=1.0+0.07*cl((t-t0)/3.5)+0.012*kick;const sx=Math.sin(t*0.9)*5,sy=Math.cos(t*0.7)*4;
  const mem=(i>=1&&i<=4);x.save();if(mem)x.filter='saturate(0.35) sepia(0.35) brightness(0.78) blur(1px)';x.translate(540+sx,960+sy);x.scale(z,z);x.translate(-540,-960);SC[i][1](t);x.restore();x.filter='none';
  if(mem){for(let k=0;k<1400;k++){x.fillStyle=`rgba(255,255,255,${Math.random()*0.06})`;x.fillRect(Math.random()*1080,Math.random()*1920,2,2);}x.fillStyle='rgba(20,15,10,0.18)';x.fillRect(0,0,1080,1920);}
  // Blitz/Schwarzblende beim Szenenwechsel
  const f=Math.max(0,1-(t-t0)/0.35);if(i>0&&f>0){x.fillStyle=`rgba(0,0,0,${0.85*f})`;x.fillRect(0,0,1080,1920);}
  const vg=x.createRadialGradient(540,960,500,540,960,1200);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.55)');x.fillStyle=vg;x.fillRect(0,0,1080,1920);
  caption(t);T('KOPFSACHE',540,1790,26,'rgba(255,255,255,0.45)',800);}
