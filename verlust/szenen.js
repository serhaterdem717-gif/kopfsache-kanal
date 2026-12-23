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
// ---------- Szenen
const HX=540,HY=900,HR=290;
function heartHand(R,t,grip){ // Herz hält eine Hand; grip 1=fest 0=los
  x.save();x.translate(-R*0.12,-R*0.42);x.fillStyle='#ff6b8a';x.beginPath();const r=R*0.17;x.moveTo(0,r);x.bezierCurveTo(-r*2,-r*0.3,-r*0.9,-r*2,0,-r*0.9);x.bezierCurveTo(r*0.9,-r*2,r*2,-r*0.3,0,r);x.fill();x.restore();
  const hx=lerp(R*0.12,R*0.5,1-grip),hy=-R*0.42;x.strokeStyle='#ffe066';x.lineWidth=R*0.05;x.lineCap='round';x.beginPath();x.moveTo(-R*0.02,hy);x.lineTo(hx-R*0.06,hy);x.stroke();
  x.beginPath();x.arc(hx,hy,R*0.07,0,7);x.fillStyle='#ffe066';x.fill();}
function scHook(t){const g=1-cl((t-0.6)/(M.T2+1.2-0.6));
  head(HX,HY,HR,{eyes:'open',mouth:t>M.T2?'sad':'flat',brow:0.6,sweat:t>M.T2,inner:(R,tt)=>heartHand(R,tt,ez(g))},t);
  if(t>M.T2)pill('ES WIRD PASSIEREN.',540,430,'#ff4d6d','#fff',52,pS(t,M.T2+0.2));}
function scP1(t){head(HX-170,HY+60,HR*0.8,{eyes:'open',mouth:'o',brow:0.7,inner:(R,tt)=>{ // Film im Kopf
    rr(-R*0.45,-R*0.8,R*0.9,R*0.55,10,'#0d0b1e');const n=Math.floor(cl((tt-M.P1B)/0.6,0,3));
    if(tt>M.P1B){const L=['Er ist genervt','Er will weg','ER GEHT.'];T(L[Math.min(2,n)],0,-R*0.52,R*(n>=2?0.13:0.1),n>=2?'#ff4d6d':'#fff',900);}
    else T('▶',0,-R*0.52,R*0.18,'#fff');}},t);
  const s=pS(t,M.P1+0.3);if(s>0){x.save();x.translate(800,HY-40);x.scale(s,s);rr(-160,-300,320,600,40,'#14112b');rr(-145,-285,290,570,30,'#221d45');T('Jonas',0,-235,32,'#fff',800);rr(-120,-160,120,80,24,'#7a5cff');T('ok.',-60,-120,34,'#fff',800);T('gelesen 21:04',0,250,22,'#9a93c9',700);x.restore();}
  if(t>M.P1B+1.4)pill('NUR 2 BUCHSTABEN',540,430,YEL,INK,46,pS(t,M.P1B+1.4));}
function scP2(t){head(HX,HY+200,HR*0.75,{eyes:'half',mouth:'sad',brow:0.8,sy:0.95,bob:0.5},t);
  const L=['Sorry!','Tut mir leid…','Sorry, war blöd','Entschuldige 🙏','Sorry nochmal'];
  L.forEach((q,i)=>{const s=pS(t,M.P2+0.4+i*0.45);bubble(q,i%2?720:360,370+i*95,380,s,i===4?YEL:'#fff',36);});
  if(t>M.P2B+0.6)pill('DU HAST NICHTS FALSCH GEMACHT',540,1330,'rgba(10,8,30,0.85)','#fff',34,pS(t,M.P2B+0.6));}
function scP3(t){const v=cl((t-M.P3B)/1.2);
  head(HX,HY,HR,{eyes:'open',mouth:v>0.3?'flat':'happy',brow:v>0.3?0.7:0,inner:(R,tt)=>{
    x.fillStyle='#ffd34d';x.beginPath();x.arc(R*0.05,-R*0.45,R*0.16,0,7);x.fill();
    const cx=lerp(-R*0.9,-R*0.05,ez(v));x.fillStyle='#6b6f8f';[[0,0,0.16],[0.16,0.04,0.13],[-0.15,0.05,0.12]].forEach(([dx,dy,r])=>{x.beginPath();x.arc(cx+dx*R,-R*0.55+dy*R,r*R,0,7);x.fill();});
    if(v>0.8&&(tt*4%1)<0.5){x.strokeStyle='#ffe066';x.lineWidth=R*0.03;x.beginPath();x.moveTo(cx,-R*0.42);x.lineTo(cx-R*0.06,-R*0.3);x.lineTo(cx+R*0.02,-R*0.3);x.lineTo(cx-R*0.04,-R*0.18);x.stroke();}}},t);
  pill('ALLES GUT 😊',540,430,'#3ddc84',INK,48,pS(t,M.P3+0.3));
  if(t>M.P3B+1.0)pill('…NOCH.',820,520,'#ff4d6d','#fff',44,pS(t,M.P3B+1.0));}
function scW(t){const g=cl((t-M.W2)/1.5);
  head(HX,HY,HR,{eyes:t>M.W2+1?'closed':'open',mouth:t>M.W2+1?'happy':'flat',brow:0.3,inner:(R,tt)=>heartHand(R,tt,ez(g))},t);
  pill('DU BIST NICHT SCHWIERIG',540,430,'rgba(255,255,255,0.95)',INK,46,pS(t,M.W+0.2));
  if(t>M.W2+0.8)pill('NÄHE DARF BLEIBEN',540,550,YEL,INK,52,pS(t,M.W2+0.8));}
function scCTA(t){T('Welches kennst du?',540,360,70,'#fff');
  [['📱','Kurze Antwort = Ende'],['🙏','Ständig Sorry'],['⛈️','Warten aufs Kaputtgehen']].forEach(([ic,l],i)=>{const s=pS(t,M.CTA+0.4+i*0.25);if(s<=0)return;x.save();x.translate(540,560+i*170);x.scale(s,s);rr(-420,-70,840,140,36,'rgba(255,255,255,0.1)');rr(-405,-55,110,110,28,[TEAL,PINK,'#7a5cff'][i]);T(String(i+1),-350,2,60,'#fff');T(ic+'  '+l,50,2,44,'#fff',800);x.restore();});
  pill('+ FOLGEN',540,1150,'#ff4d6d','#fff',48,pS(t,M.CTA+1.6));}
const SC=[[0,scHook,''],[M.P1,scP1,'KURZE ANTWORT = DAS ENDE'],[M.P2,scP2,'STÄNDIG SORRY'],[M.P3,scP3,'WARTEN, DASS ES KAPUTTGEHT'],[M.W,scW,''],[M.CTA,scCTA,'']];
// ---------- Untertitel Karaoke (4–5 Wörter, aktuelles Wort gelb)
const CH=[];{let cur=[];for(const w of WORDS){cur.push(w);if(cur.length>=4||/[.,?!:]$/.test(w[0])){CH.push(cur);cur=[];}}if(cur.length)CH.push(cur);}
function caption(t,cy){let ch=null;for(let k=0;k<CH.length;k++){const a=CH[k][0][1],b=k+1<CH.length?CH[k+1][0][1]:CH[k][CH[k].length-1][2]+0.4;if(t>=a-0.05&&t<b){ch=CH[k];break;}}if(!ch)return;
  let size=68;x.font=`900 ${size}px ${F}`;const sp=()=>x.measureText(' ').width;let ws=ch.map(w=>x.measureText(w[0]).width);let tot=ws.reduce((a,b)=>a+b,0)+sp()*(ch.length-1);
  while(tot>960&&size>40){size-=4;x.font=`900 ${size}px ${F}`;ws=ch.map(w=>x.measureText(w[0]).width);tot=ws.reduce((a,b)=>a+b,0)+sp()*(ch.length-1);}
  let X=540-tot/2;ch.forEach((w,i)=>{const on=t>=w[1]-0.03&&t<(i+1<ch.length?ch[i+1][1]:w[2]+0.3);if(on)rr(X-10,cy-size*0.62,ws[i]+20,size*1.24,12,YEL);
    x.lineWidth=11;x.strokeStyle='#000';x.lineJoin='round';x.textAlign='left';x.textBaseline='middle';if(!on)x.strokeText(w[0],X,cy);x.fillStyle=on?INK:'#fff';x.fillText(w[0],X,cy);X+=ws[i]+sp();});}
function bg(t,i){const g=x.createLinearGradient(0,0,0,1920);const night=false;g.addColorStop(0,night?'#2a1f6b':'#4a3596');g.addColorStop(1,night?'#0c0826':'#170f3d');x.fillStyle=g;x.fillRect(0,0,1080,1920);
  x.fillStyle='rgba(255,255,255,0.45)';for(let k=0;k<36;k++){const tw=0.5+0.5*Math.sin(t*2+k);x.globalAlpha=0.3+0.5*tw;x.beginPath();x.arc((k*263)%1080,(k*571)%1900,1.5+(k%3),0,7);x.fill();}x.globalAlpha=1;}
function draw(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;bg(t,i);
  const e=i>0?prog(t,SC[i][0]-0.05,0.4):1;
  if(e<1){x.save();x.translate(-1080*e,0);SC[i-1][1](t);x.restore();}
  x.save();x.translate(1080*(1-e),0);
  const z=1+0.025*Math.max(0,1-Math.abs(t-SC[i][0]-0.4)/0.4);x.translate(540,960);x.scale(z,z);x.translate(-540,-960);
  SC[i][1](t);x.restore();
  // Kopfzeile
  if(i>=1&&i<=3){pill(i+' / 3',540,140,YEL,INK,40,pS(t,SC[i][0]));T(SC[i][2],540,232,50,'#fff');}
  else if(i===0&&t>M.T3){pill('3 ANZEICHEN',540,160,YEL,INK,44,pS(t,M.T3));T('für Verlustangst',540,250,46,'#fff',800);}
  caption(t,1480);T('KOPFSACHE',540,1780,26,'rgba(255,255,255,0.5)',800);}
