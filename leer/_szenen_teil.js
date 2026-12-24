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
