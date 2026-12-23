// KOPF-WELT – eigener Kopfsache-Stil. M = Marken, WORDS = Wörter
const c=document.getElementById('c'),x=c.getContext('2d');const F='Inter';
const END=+(M.ENDE+1.2).toFixed(2);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));const ez=v=>{v=cl(v);return v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2;};
const prog=(t,t0,d=.35)=>ez((t-t0)/d);const lerp=(a,b,v)=>a+(b-a)*v;
function pS(t,t0){const v=cl((t-t0)/.3);if(v<=0)return 0;return 1-Math.pow(1-v,3)+0.15*Math.sin(v*Math.PI);}
function rr(X,Y,W,H,R,f){x.beginPath();x.roundRect(X,Y,W,H,R);x.fillStyle=f;x.fill();}
function T(t,X,Y,s,col,w=900,al='center'){x.font=`${w} ${s}px ${F}`;x.fillStyle=col;x.textAlign=al;x.textBaseline='middle';x.fillText(t,X,Y);}
function pill(t,cx,cy,bg,fg,size,s=1){if(s<=0)return;x.save();x.translate(cx,cy);x.scale(s,s);x.font=`900 ${size}px ${F}`;const w=x.measureText(t).width+size*1.3;rr(-w/2,-size*.85,w,size*1.7,size*.85,bg);T(t,0,2,size,fg);x.restore();}
const YEL='#ffe066',TEAL='#4fd1c5',INK='#1b1240',PINK='#ff8fa8';
function mix(a,b,v){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return 'rgb('+A.map((q,i)=>Math.round(lerp(q,B[i],v))).join(',')+')';}
// ---------- der Kopf
function head(cx,cy,R,o,t){const col=o.col||TEAL;x.save();x.translate(cx,cy+Math.sin(t*2)*6*(o.bob??1));x.rotate(o.rot||0);x.scale(o.sx||1,o.sy||1);
  x.beginPath();x.ellipse(0,R*0.95,R*0.8,R*0.12,0,0,7);x.fillStyle='rgba(0,0,0,0.25)';x.fill();
  x.beginPath();x.arc(0,0,R,0,7);x.fillStyle=col;x.fill();
  if(o.inner){x.save();x.beginPath();x.arc(0,-R*0.2,R*0.7,Math.PI,0);x.closePath();x.clip();x.fillStyle='#1d1550';x.fillRect(-R,-R,2*R,R);o.inner(R,t);x.restore();
    x.strokeStyle='rgba(0,0,0,0.25)';x.lineWidth=R*0.03;x.beginPath();x.arc(0,-R*0.2,R*0.7,Math.PI,0);x.stroke();}
  const ey=R*0.18,ex=R*0.29,er=R*0.08;x.fillStyle=INK;x.strokeStyle=INK;x.lineCap='round';x.lineWidth=R*0.035;
  const blink=(t%3.9)<0.12;const eyes=blink&&o.eyes!=='closed'?'closed':(o.eyes||'open');
  if(eyes==='closed'){x.beginPath();x.arc(-ex,ey,er,0.1*Math.PI,0.9*Math.PI);x.moveTo(ex+er,ey);x.arc(ex,ey,er,0.1*Math.PI,0.9*Math.PI);x.stroke();}
  else{x.beginPath();x.arc(-ex,ey,er,0,7);x.arc(ex,ey,er,0,7);x.fill();if(eyes==='half'){x.fillStyle=col;x.fillRect(-ex-er*1.3,ey-er*1.3,er*2.6,er*1.25);x.fillRect(ex-er*1.3,ey-er*1.3,er*2.6,er*1.25);x.beginPath();x.moveTo(-ex-er,ey);x.lineTo(-ex+er,ey);x.moveTo(ex-er,ey);x.lineTo(ex+er,ey);x.stroke();}
    else{x.fillStyle='#fff';x.beginPath();x.arc(-ex+er*.35,ey-er*.35,er*.3,0,7);x.arc(ex+er*.35,ey-er*.35,er*.3,0,7);x.fill();}}
  x.beginPath();const bm=o.brow||0;x.moveTo(-ex-er*1.6,ey-er*2.2+bm*R*0.06);x.lineTo(-ex+er*1.2,ey-er*2.2-bm*R*0.02);x.moveTo(ex+er*1.6,ey-er*2.2+bm*R*0.06);x.lineTo(ex-er*1.2,ey-er*2.2-bm*R*0.02);if(o.brow!==undefined)x.stroke();
  x.fillStyle='rgba(255,110,130,0.5)';x.beginPath();x.arc(-R*0.46,R*0.38,R*0.09,0,7);x.arc(R*0.46,R*0.38,R*0.09,0,7);x.fill();
  x.beginPath();const m=o.mouth||'flat';
  if(m==='happy')x.arc(0,R*0.36,R*0.13,0.15*Math.PI,0.85*Math.PI);else if(m==='sad')x.arc(0,R*0.6,R*0.13,1.15*Math.PI,1.85*Math.PI);else if(m==='o'){x.ellipse(0,R*0.5,R*0.06,R*0.09,0,0,7);x.fill();x.beginPath();}else if(m==='yawn'){x.ellipse(0,R*0.5,R*0.1,R*0.14,0,0,7);x.fillStyle='#5a1a3a';x.fill();x.beginPath();}else{x.moveTo(-R*0.1,R*0.5);x.lineTo(R*0.1,R*0.5);}
  x.stroke();
  if(o.sweat){x.fillStyle='#8fd3ff';x.beginPath();x.moveTo(R*0.82,-R*0.1);x.quadraticCurveTo(R*0.93,R*0.06,R*0.82,R*0.1);x.quadraticCurveTo(R*0.71,R*0.06,R*0.82,-R*0.1);x.fill();}
  x.restore();}
function hand(X,Y,r,col='#38b3a8'){x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=col;x.fill();}
function bigBattery(cx,cy,w,p,col){const h=w*0.48;rr(cx-w/2,cy-h/2,w,h,w*0.08,'#fff');rr(cx-w/2+w*0.05,cy-h/2+w*0.05,w*0.9,h-w*0.1,w*0.05,'#1d1550');rr(cx+w/2,cy-h*0.2,w*0.06,h*0.4,4,'#fff');
  rr(cx-w/2+w*0.07,cy-h/2+w*0.07,(w*0.86)*p/100,h-w*0.14,w*0.04,col);T(Math.round(p)+'%',cx,cy,w*0.22,'#fff');}
function bubble(t,cx,cy,w,s,bg='#fff',size=34){if(s<=0)return;x.save();x.translate(cx,cy);x.scale(s,s);x.font=`800 ${size}px ${F}`;const ws=t.split(' ');const L=[];let cur='';for(const q of ws){const tr=cur?cur+' '+q:q;if(x.measureText(tr).width>w-50&&cur){L.push(cur);cur=q;}else cur=tr;}L.push(cur);
  const h=L.length*size*1.25+36;rr(-w/2,-h/2,w,h,28,bg);L.forEach((l,i)=>T(l,0,-h/2+18+size*.65+i*size*1.25,size,INK,800));x.restore();}
// ---------- Szenen (je: f(t) zeichnet ohne Hintergrund)
const HX=540,HY=900,HR=290;
function scHook(t){const p=lerp(40,5,cl((t-0.2)/(M.T2-0.2)));
  head(HX,HY,HR,{eyes:t>M.T2?'half':'open',mouth:t>M.T2?'sad':'flat',brow:0.3,inner:(R)=>bigBattery(0,-R*0.42,R*0.62,p,p<15?'#ff4d6d':'#ffb347')},t);
  // Warnung + niemand sieht es
  const s=pS(t,0.15);if(s>0){x.save();x.translate(540,380);x.scale(s,s);T('AKKU LEER',0,0,104,(t*3%1<0.5||t>M.T2)?'#ff4d6d':'#fff');x.restore();}
  if(t>M.T2){const v=prog(t,M.T2,0.4);x.globalAlpha=v;[[150,1150],[930,1150]].forEach(([X,Y],k)=>{head(X,Y,90,{eyes:'open',mouth:'happy',col:k?'#a9c7ff':'#ffb86b',bob:1},t+k);});x.globalAlpha=1;bubble('Alles gut bei dir? 😊',250,1300,330,pS(t,M.T2+0.3),'#fff',30);}
  pill('KEINER SIEHT ES',540,510,YEL,INK,60,pS(t,M.T2+0.35));}
function scP1(t){const g=cl((t-M.P1B-0.2)/1.4);const box=g>0;
  const squash=box?lerp(1,0.86,ez(g)):1;
  head(HX,HY+ (box?40*ez(g):0),HR,{eyes:box?'half':'open',mouth:box?'sad':'flat',brow:box?0.8:0.2,sweat:box,sy:squash,sx:2-squash,bob:box?0:1},t);
  // Hände + Objekt
  const oy=HY-HR-60-(box?-20:0);hand(HX-180,oy+40,40);hand(HX+180,oy+40,40);
  if(!box){const s=pS(t,M.P1+0.3);if(s>0){x.save();x.translate(HX,oy);x.scale(s,s);rr(-110,-70,220,140,14,'#fff');x.strokeStyle='#c9c4ef';x.lineWidth=8;x.beginPath();x.moveTo(-110,-70);x.lineTo(0,10);x.lineTo(110,-70);x.stroke();x.restore();}}
  else{const w=lerp(220,560,ez(g)),h=lerp(140,380,ez(g));x.save();x.translate(HX,oy-h/2+70);rr(-w/2,-h/2,w,h,16,'#c9844a');x.fillStyle='#b06f38';x.fillRect(-w/2,-h*0.08,w,h*0.16);T('1 MAIL',0,-h*0.25,lerp(30,70,ez(g)),'#5a3410');x.restore();
    pill('= 20 KG',HX+300,HY-120,YEL,INK,44,pS(t,M.P1B+1.4));}}
function scP2(t){const dark=1;
  // Kissen
  rr(HX-380,HY+150,760,170,85,'#e8e4ff');rr(HX-380,HY+250,760,200,40,'#5a44c9');
  const rot=-0.12;
  head(HX,HY+40,HR*0.92,{rot:rot,eyes:'half',mouth:'flat',brow:0.4,bob:0.3,inner:(R,tt)=>{ // flimmernder Fernseher
    rr(-R*0.42,-R*0.78,R*0.84,R*0.5,12,'#0d0b1e');for(let i=0;i<60;i++){const a=Math.sin(i*91.7+Math.floor(tt*12)*13.3)*0.5+0.5;x.fillStyle=`rgba(255,255,255,${a*0.7})`;x.fillRect(-R*0.38+(i%10)*R*0.076,-R*0.74+Math.floor(i/10)*R*0.07,R*0.07,R*0.06);}
    x.strokeStyle='#ffe066';x.lineWidth=5;x.beginPath();x.moveTo(-R*0.1,-R*0.28);x.lineTo(-R*0.18,-R*0.2);x.moveTo(R*0.1,-R*0.28);x.lineTo(R*0.18,-R*0.2);x.stroke();}},t);
  // Uhr
  rr(760,330,240,96,16,'#0d0b1e');T('01:47',880,380,60,'#ff5a5a');
  // Fernbedienung
  const s=pS(t,M.P2B+0.6);if(s>0){x.save();x.translate(230,430);x.scale(s,s);x.rotate(-0.2);rr(-55,-130,110,260,30,'#2c2850');const pr=(t-M.P2B-1.2)%1<0.3&&t>M.P2B+1.2;x.beginPath();x.arc(0,-70,34,0,7);x.fillStyle=pr?'#ff2e4d':'#ff4d6d';x.fill();T('AUS',0,-70,22,'#fff');[0,1,2].forEach(i=>{rr(-35,-10+i*45,70,28,10,'#4a4580');});x.restore();
    if(t>M.P2B+1.4)pill('GEHT NICHT ✗',230,610,'#ff4d6d','#fff',32,pS(t,M.P2B+1.4));}}
function scP3(t){const v=cl((t-M.P3-1.0)/1.6);const col=mix(TEAL,'#ff5a5a',ez(v));
  head(HX,HY,HR,{col:col,eyes:'open',mouth:v>0.5?'sad':'flat',brow:v>0.3?-0.6:0,bob:v>0.5?0:1},t);
  if(v>0.6){for(let i=0;i<3;i++){const a=((t*0.9+i*0.33)%1);x.globalAlpha=cl(1-a)*0.8;x.beginPath();x.arc(HX-120+i*120,HY-HR-30-a*160,30+a*40,0,7);x.fillStyle='#e9e4ff';x.fill();x.globalAlpha=1;}}
  // Kleinigkeit: umgekippte Tasse
  const s=pS(t,M.P3+0.4);if(s>0){x.save();x.translate(220,HY+330);x.scale(s,s);x.rotate(1.2);rr(-50,-60,100,120,18,'#fff');x.restore();x.beginPath();x.ellipse(300,HY+380,110,24,0,0,7);x.fillStyle='#f6f2e8';x.fill();}
  // Puffer-Balken
  if(t>M.P3B){const pv=lerp(18,0,cl((t-M.P3B)/2));rr(240,HY+430,600,60,30,'rgba(10,8,30,0.7)');rr(246,HY+436,588*pv/100,48,24,YEL);T('PUFFER '+Math.round(pv)+'%',540,HY+460,32,'#fff');}}
function scP4(t){head(HX+170,HY+60,HR*0.8,{eyes:'open',mouth:'o',brow:0.6,inner:(R,tt)=>{['?','?','?'].forEach((q,i)=>{const a=tt*1.5+i*2.1;T(q,Math.cos(a)*R*0.3,-R*0.5+Math.sin(a*1.3)*R*0.12,R*0.22,[YEL,PINK,'#a9c7ff'][i]);});}},t);
  // Buchseite
  const s=pS(t,M.P4+0.2);if(s>0){x.save();x.translate(290,HY-40);x.scale(s,s);x.rotate(-0.06);rr(-210,-280,420,560,18,'#fffaf0');for(let i=0;i<9;i++){const y=-220+i*55;const hl=i===4;if(hl){rr(-180,y-20,360,40,8,'rgba(255,224,102,0.85)');}rr(-170,y-8,hl?320:(i%3===2?220:340),16,8,hl?'#7a5a00':'#c9c4dd');}x.restore();}
  const n=t<M.P4+0.8?0:Math.min(3,1+Math.floor((t-M.P4-0.8)/0.7));if(n>0)pill(n+'× GELESEN',290,HY+300,'#ff4d6d','#fff',40,pS(t,M.P4+0.8));
  if(t>M.P4B+0.4)pill('…WAS STAND DA?',540,430,YEL,INK,46,pS(t,M.P4B+0.4));}
function scP5(t){head(HX-170,HY+60,HR*0.8,{eyes:'half',mouth:'sad',brow:0.5,inner:(R,tt)=>{const b=1+0.08*Math.sin(tt*5);x.save();x.translate(0,-R*0.42);x.scale(b,b);x.fillStyle='#ff6b8a';x.beginPath();x.moveTo(0,R*0.18);x.bezierCurveTo(-R*0.36,-R*0.05,-R*0.16,-R*0.36,0,-R*0.16);x.bezierCurveTo(R*0.16,-R*0.36,R*0.36,-R*0.05,0,R*0.18);x.fill();x.restore();}},t);
  // Handy
  const s=pS(t,M.P5+0.2);if(s>0){x.save();x.translate(800,HY-30);x.scale(s,s);rr(-170,-320,340,640,40,'#14112b');rr(-155,-305,310,610,30,'#221d45');T('Gruppe 🎉',0,-250,30,'#fff',800);
    rr(-130,-200,240,80,22,'#36306a');T('Heute 19 Uhr?',-10,-160,26,'#fff',700);
    if(t>M.P5+1.6){rr(-110,-90,250,110,22,'#7a5cff');T('Sorry, schaff’s',15,-55,26,'#fff',700);T('heute nicht 😔',15,-20,26,'#fff',700);}
    x.restore();}
  if(t>M.P5B)pill('NICHT WEIL DU SIE NICHT MAGST',540,430,YEL,INK,38,pS(t,M.P5B));
  if(t>M.P5B+0.6){rr(80,1210,190,62,31,'rgba(10,8,30,0.75)');x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(102,1227,62,28);x.fillStyle='#ff4d6d';x.fillRect(106,1231,5,20);T('3%',220,1241,30,'#fff',700);}}
function scW(t){const p=lerp(5,70,cl((t-M.W-0.5)/(M.HELP-M.W-0.5)));
  rr(HX-380,HY+180,760,150,75,'#e8e4ff');
  head(HX,HY+20,HR,{eyes:'closed',mouth:'happy',bob:0.5,inner:(R)=>bigBattery(0,-R*0.42,R*0.62,p,p<30?'#ffb347':'#3ddc84')},t);
  pill('KEIN CHARAKTERFEHLER',540,400,'rgba(255,255,255,0.95)',INK,46,pS(t,M.W+0.3));
  pill('PAUSE = NOTWENDIG',540,520,YEL,INK,58,pS(t,M.W2+0.2));}
function scHelp(t){head(HX,HY+250,HR*0.6,{eyes:'open',mouth:'happy'},t);
  const s=pS(t,M.HELP+0.3);if(s>0){x.save();x.translate(540,560);x.scale(s,s);rr(-440,-200,880,400,40,'rgba(10,8,30,0.85)');T('Sprich mit jemandem 🖤',0,-120,44,YEL);T('Hausarzt · Therapie',0,-40,40,'#fff',800);T('Telefonseelsorge',0,40,40,'#b9b3e6',700);T('0800 111 0 111',0,120,66,YEL);x.restore();}}
function scCTA(t){T('Welches Anzeichen',540,330,70,'#fff');T('kennst du?',540,420,70,YEL);
  [['📦','Kleines = riesig'],['📺','Kopf geht nicht aus'],['🔥','Kein Puffer'],['📖','3× lesen'],['📵','Treffen absagen']].forEach(([ic,l],i)=>{const s=pS(t,M.CTA+0.8+i*0.25);if(s<=0)return;x.save();x.translate(540,560+i*150);x.scale(s,s);rr(-400,-62,800,124,34,'rgba(255,255,255,0.1)');rr(-385,-48,96,96,26,[TEAL,'#ff9f43','#ff4d6d','#7a5cff',PINK][i]);T(String(i+1),-337,2,54,'#fff');T(ic+'  '+l,40,2,44,'#fff',800);x.restore();});
  pill('+ FOLGEN',540,1360,'#ff4d6d','#fff',48,pS(t,M.CTA+2.4));}
const SC=[[0,scHook,''],[M.P1,scP1,'KLEINES FÜHLT SICH RIESIG AN'],[M.P2,scP2,'MÜDE, ABER KEIN ABSCHALTEN'],[M.P3,scP3,'KLEINIGKEITEN = EXPLOSION'],[M.P4,scP4,'NICHTS BLEIBT HÄNGEN'],[M.P5,scP5,'TREFFEN ABSAGEN'],[M.W,scW,''],[M.HELP,scHelp,''],[M.CTA,scCTA,'']];
// ---------- Untertitel Karaoke (4–5 Wörter, aktuelles Wort gelb)
const CH=[];{let cur=[];for(const w of WORDS){cur.push(w);if(cur.length>=4||/[.,?!:]$/.test(w[0])){CH.push(cur);cur=[];}}if(cur.length)CH.push(cur);}
function caption(t,cy){let ch=null;for(let k=0;k<CH.length;k++){const a=CH[k][0][1],b=k+1<CH.length?CH[k+1][0][1]:CH[k][CH[k].length-1][2]+0.4;if(t>=a-0.05&&t<b){ch=CH[k];break;}}if(!ch)return;
  let size=68;x.font=`900 ${size}px ${F}`;const sp=()=>x.measureText(' ').width;let ws=ch.map(w=>x.measureText(w[0]).width);let tot=ws.reduce((a,b)=>a+b,0)+sp()*(ch.length-1);
  while(tot>960&&size>40){size-=4;x.font=`900 ${size}px ${F}`;ws=ch.map(w=>x.measureText(w[0]).width);tot=ws.reduce((a,b)=>a+b,0)+sp()*(ch.length-1);}
  let X=540-tot/2;ch.forEach((w,i)=>{const on=t>=w[1]-0.03&&t<(i+1<ch.length?ch[i+1][1]:w[2]+0.3);if(on)rr(X-10,cy-size*0.62,ws[i]+20,size*1.24,12,YEL);
    x.lineWidth=11;x.strokeStyle='#000';x.lineJoin='round';x.textAlign='left';x.textBaseline='middle';if(!on)x.strokeText(w[0],X,cy);x.fillStyle=on?INK:'#fff';x.fillText(w[0],X,cy);X+=ws[i]+sp();});}
function bg(t,i){const g=x.createLinearGradient(0,0,0,1920);const night=i===2;g.addColorStop(0,night?'#2a1f6b':'#4a3596');g.addColorStop(1,night?'#0c0826':'#170f3d');x.fillStyle=g;x.fillRect(0,0,1080,1920);
  x.fillStyle='rgba(255,255,255,0.45)';for(let k=0;k<36;k++){const tw=0.5+0.5*Math.sin(t*2+k);x.globalAlpha=0.3+0.5*tw;x.beginPath();x.arc((k*263)%1080,(k*571)%1900,1.5+(k%3),0,7);x.fill();}x.globalAlpha=1;}
function draw(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;bg(t,i);
  const e=i>0?prog(t,SC[i][0]-0.05,0.4):1;
  if(e<1){x.save();x.translate(-1080*e,0);SC[i-1][1](t);x.restore();}
  x.save();x.translate(1080*(1-e),0);
  const z=1+0.025*Math.max(0,1-Math.abs(t-SC[i][0]-0.4)/0.4);x.translate(540,960);x.scale(z,z);x.translate(-540,-960);
  SC[i][1](t);x.restore();
  // Kopfzeile
  if(i>=1&&i<=5){pill(i+' / 5',540,140,YEL,INK,40,pS(t,SC[i][0]));T(SC[i][2],540,232,50,'#fff');}
  else if(i===0&&t>M.T3){pill('5 ANZEICHEN',540,160,YEL,INK,44,pS(t,M.T3));T('für mentale Erschöpfung',540,250,46,'#fff',800);}
  caption(t,1480);T('KOPFSACHE',540,1780,26,'rgba(255,255,255,0.5)',800);}
