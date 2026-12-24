const c=document.getElementById('c'),x=c.getContext('2d');const F='Inter';
const END=+(M.ENDE+1.6).toFixed(2);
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
// ---------- Szenen
// Sättigung der Welt: bunt -> grau -> langsam wieder etwas Farbe
function satW(t){if(t<M.T2+0.3)return 1;if(t<M.H)return 1-prog(t,M.T2+0.3,1.6);return 0.75*prog(t,M.H+0.3,M.CTA-M.H);}
function roomC(t){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#f2b880');g.addColorStop(0.55,'#c9745a');g.addColorStop(1,'#3b2a4a');x.fillStyle=g;x.fillRect(-100,-100,1280,2120);
  rr(640,260,320,380,20,'#7fc7e8');x.beginPath();x.arc(800,380,60,0,7);x.fillStyle='#ffe27a';x.fill();x.strokeStyle='#5a3a2a';x.lineWidth=16;x.strokeRect(640,260,320,380);
  rr(110,1040,120,140,18,'#a0522d');[[-40,-90],[0,-130],[40,-95]].forEach(([dx,dy])=>{x.beginPath();x.ellipse(170+dx,1040+dy*0.9,32,70,dx/80,0,7);x.fillStyle='#4caf50';x.fill();});
  rr(150,330,300,220,12,'#ffd166');rr(170,350,260,180,8,'#ef476f');
  rr(0,1180,1080,800,0,'#6d4c6a');}
function sad(t,X,Y,s,o={}){fig(X,Y,s,Object.assign({col:'#8b8fa3',mood:'calm'},o),t);}
function w1(t){roomC(t);}
function o1(t){sad(t,540,1020,1.15);}
function o2(t){sad(t,540,1020,1.15);const a=prog(t,M.T2+1.4,0.6);x.globalAlpha=a;T('…',540,700,140,'rgba(255,255,255,0.7)',900);x.globalAlpha=1;}
function o3(t){sad(t,540,1050,1.05);
  x.strokeStyle='#30333f';x.lineWidth=22;x.beginPath();x.arc(540,1050-136,105,Math.PI,0);x.stroke();rr(415,880,40,80,16,'#30333f');rr(625,880,40,80,16,'#30333f');
  const cols=['#ff6b6b','#ffd166','#4fd1c5','#a78bfa','#f472b6'];
  for(let i=0;i<9;i++){const k=((t-M.L1)*0.55+i/9)%1;const ang=i*2.1;const r=lerp(560,150,k);const nx=540+Math.cos(ang)*r,ny=820+Math.sin(ang)*r*0.8;
    const grey=cl((k-0.45)/0.35);x.globalAlpha=cl(k*4)*(1-cl((k-0.85)/0.15));x.fillStyle=mixc(cols[i%5],'#6e7180',grey);x.font='900 90px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText(i%2?'♪':'♫',nx,ny);}
  x.globalAlpha=1;}
function o4(t){sad(t,540,1180,0.95);
  phone(540,620,0.95,()=>{const a=prog(t,M.L2+0.1,0.3);x.globalAlpha=a;rr(-130,-140,260,200,26,'#2ecc71');T('🎉',0,-85,60,'#fff');T('Bestanden!',0,0,40,'#fff',900);x.globalAlpha=1;});
  const cols=['#ff6b6b','#ffd166','#4fd1c5','#a78bfa'];
  for(let i=0;i<40;i++){const k=((t-M.L2)*0.5+i/40)%1;const cx=(i*137)%1080,cy=lerp(200,1500,k);x.save();x.translate(cx,cy);x.rotate(t*3+i);x.fillStyle=mixc(cols[i%4],'#5e6170',cl((cy-700)/400));x.fillRect(-10,-5,20,10);x.restore();}}
function o5(t){const a=prog(t,M.L3,0.6);
  fig(lerp(180,330,a),1060,0.95,{col:'#f4a261',mood:'happy',arm:0.6},t);fig(lerp(900,750,a),1060,0.95,{col:'#e76f51',mood:'happy',arm:0.6},t);
  sad(t,540,1040,1.0);
  for(let i=0;i<5;i++){const k=((t-M.L3)*0.6+i/5)%1;const hx=420+i*60,hy=820-k*360;const g=cl((k-0.3)/0.4);x.save();x.translate(hx,hy);x.scale(0.55,0.55);x.globalAlpha=1-k;x.fillStyle=mixc('#ff5c7a','#6e7180',g);x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-90,-20,-50,-90,0,-45);x.bezierCurveTo(50,-90,90,-20,0,40);x.fill();x.restore();}x.globalAlpha=1;}
function w6(t){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#2a2d38');g.addColorStop(1,'#111218');x.fillStyle=g;x.fillRect(-100,-100,1280,2120);}
function o6(t){fig(540,1150,1.05,{col:'#8b8fa3',mood:'sad',sit:1},t);
  const ex=t>=M.W2;const bx=540,by=600;rr(bx-130,by-60,260,120,24,'#1b1d26');x.strokeStyle='#c9ccd8';x.lineWidth=10;x.strokeRect(bx-130,by-60,260,120);rr(bx+132,by-25,20,50,6,'#c9ccd8');
  const lvl=ex?0.08+0.04*Math.sin(t*6):0.35;x.fillStyle=ex?'#e63946':'#c9ccd8';x.fillRect(bx-118,by-48,236*lvl,96);
  if(!ex){x.globalAlpha=prog(t,M.W,0.4);T('UNDANKBAR',540,400,72,'#c9ccd8',900);x.strokeStyle='#e63946';x.lineWidth=12;x.beginPath();x.moveTo(300,400);x.lineTo(780,400);x.stroke();x.globalAlpha=1;}
  else{x.globalAlpha=prog(t,M.W2,0.4);T('ERSCHÖPFT',540,400,80,'#ffffff',900);x.globalAlpha=1;}}
function o7(t){fig(540,1150,1.05,{col:'#8b8fa3',mood:'calm',sit:1,arm:0.35},t);
  const a=prog(t,M.H+0.2,1.0),p=1+0.08*Math.sin(t*4);const g=x.createRadialGradient(660,960,5,660,960,1+420*a*p);g.addColorStop(0,'rgba(255,200,120,0.95)');g.addColorStop(0.25,'rgba(255,170,90,0.45)');g.addColorStop(1,'rgba(255,170,90,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);
  x.beginPath();x.arc(660,960,1+26*a*p,0,7);x.fillStyle='#fff1c9';x.fill();}
function o8(t){const a=prog(t,M.H2,0.8);const g=x.createRadialGradient(650,950,5,650,950,500);g.addColorStop(0,'rgba(255,190,110,0.35)');g.addColorStop(1,'rgba(255,190,110,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);
  fig(lerp(1150,760,a),1150,1.0,{col:'#f4a261',mood:'happy',sit:1,arm:0.2},t);fig(440,1150,1.05,{col:mixc('#8b8fa3','#d9a37a',prog(t,M.H2+0.8,1.5)),mood:prog(t,M.H2+1,0.5)>0.5?'happy':'calm',sit:1},t);}
function o9(t){phone(540,640,0.95,()=>{T('Teilen mit…',0,-240,34,'#fff',800);['💛','🫂','🌙'].forEach((q,i)=>{const s=cl((t-M.CTA-0.3-i*0.25)/0.3);x.globalAlpha=s;rr(-120,-150+i*150,240,110,30,'rgba(255,255,255,0.12)');T(q+'  Freund/in',0,-95+i*150,34,'#fff',800);x.globalAlpha=1;});});
  fig(540,1250,0.55,{col:'#d9a37a',mood:'happy',glow:0.4},t);}
function wD(t){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#3a3042');g.addColorStop(1,'#15121b');x.fillStyle=g;x.fillRect(-100,-100,1280,2120);}
const SC=[[0,w1,o1],[M.T2,w1,o2],[M.L1,w1,o3],[M.L2,w1,o4],[M.L3,w1,o5],[M.W,w6,o6],[M.H,w6,o7],[M.H2,wD,o8],[M.CTA,wD,o9]];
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
  x.save();x.translate(540+sx,960+sy);x.scale(z,z);x.translate(-540,-960);const sw=satW(t);x.filter=`saturate(${sw}) brightness(${lerp(0.7,1,sw)})`;SC[i][1](t);x.filter='none';SC[i][2](t);x.restore();

  // Blitz/Schwarzblende beim Szenenwechsel
  const f=Math.max(0,1-(t-t0)/0.35);if(i>0&&f>0){x.fillStyle=`rgba(0,0,0,${0.85*f})`;x.fillRect(0,0,1080,1920);}
  const vg=x.createRadialGradient(540,960,500,540,960,1200);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.55)');x.fillStyle=vg;x.fillRect(0,0,1080,1920);
  if(t>=M.H2-0.2){x.globalAlpha=prog(t,M.H2-0.2,0.5);rr(90,1590,900,120,30,'rgba(0,0,0,0.55)');T('Hilfe rund um die Uhr: Telefonseelsorge',540,1628,32,'#fff',800);T('0800 111 0 111 · kostenlos & anonym',540,1672,32,'#ffd59a',900);x.globalAlpha=1;}
  caption(t);T('KOPFSACHE',540,1790,26,'rgba(255,255,255,0.45)',800);}
