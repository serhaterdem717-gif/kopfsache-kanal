// Mindcorner-Stil: Splitscreen Ohne/Mit Overthinking. M = Marken, WORDS = Wörter (vom Builder eingesetzt)
const c=document.getElementById('c'),x=c.getContext('2d');
const F='Inter';
const END=+(M.ENDE+1.2).toFixed(2);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ez=v=>{v=cl(v);return v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2;};
const prog=(t,t0,d=.35)=>ez((t-t0)/d);
const popS=(t,t0)=>{const v=cl((t-t0)/.32);if(v<=0)return 0;return v<1?1+0.18*Math.sin(v*Math.PI)*(1-v)+ (v-1)*0+ (1-Math.pow(1-v,3))-1+0:1;};
function pS(t,t0){const v=cl((t-t0)/.3);if(v<=0)return 0;const e=1-Math.pow(1-v,3);return e+0.15*Math.sin(v*Math.PI);}
function rr(X,Y,W,H,R,fill){x.beginPath();x.roundRect(X,Y,W,H,R);x.fillStyle=fill;x.fill();}
function txt(t,X,Y,size,col,w=800,al='center'){x.font=`${w} ${size}px ${F}`;x.fillStyle=col;x.textAlign=al;x.textBaseline='middle';x.fillText(t,X,Y);}
function pill(t,cx,cy,bg,fg,size,s=1){if(s<=0)return;x.save();x.translate(cx,cy);x.scale(s,s);x.font=`800 ${size}px ${F}`;const w=x.measureText(t).width+size*1.4;rr(-w/2,-size*0.85,w,size*1.7,size*0.85,bg);txt(t,0,2,size,fg,800);x.restore();}
function battery(X,Y,p,col){rr(X,Y,190,62,31,'rgba(10,8,30,0.75)');x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(X+22,Y+17,62,28);x.fillStyle='#fff';x.fillRect(X+84,Y+25,6,12);x.fillStyle=col;x.fillRect(X+26,Y+21,54*p/100,20);txt(Math.round(p)+'%',X+142,Y+32,30,'#fff',700);}
function head(px,py,s,mood,t,eyesClosed){x.save();x.translate(px,py);x.scale(s,s);
  x.beginPath();x.arc(0,0,62,0,7);x.fillStyle='#f2c6a0';x.fill();
  x.beginPath();x.arc(0,-16,65,Math.PI*1.03,Math.PI*1.97);x.fillStyle='#3a2a2a';x.fill();
  x.fillStyle='#1b1240';x.strokeStyle='#1b1240';x.lineWidth=5;x.lineCap='round';
  const blink=(t%3.7)<0.12;
  if(eyesClosed||blink){x.beginPath();x.arc(-20,6,9,0.1*Math.PI,0.9*Math.PI);x.moveTo(29,8);x.arc(20,6,9,0.1*Math.PI,0.9*Math.PI);x.stroke();}
  else if(mood==='wide'){x.beginPath();x.arc(-20,6,10,0,7);x.arc(20,6,10,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-17,3,3,0,7);x.arc(23,3,3,0,7);x.fill();}
  else {x.beginPath();x.arc(-20,6,7,0,7);x.arc(20,6,7,0,7);x.fill();}
  if(mood!=='happy'){x.beginPath();x.moveTo(-34,-14);x.lineTo(-10,-8);x.moveTo(34,-14);x.lineTo(10,-8);x.stroke();}
  x.fillStyle='rgba(255,110,130,0.45)';x.beginPath();x.arc(-38,24,10,0,7);x.arc(38,24,10,0,7);x.fill();
  x.beginPath();
  if(mood==='happy')x.arc(0,24,14,0.15*Math.PI,0.85*Math.PI);else if(mood==='wide'){x.ellipse(0,38,9,12,0,0,7);x.fillStyle='#1b1240';x.fill();x.beginPath();}else x.arc(0,46,14,Math.PI*1.15,Math.PI*1.85);
  x.stroke();
  if(mood==='sweat'||mood==='wide'){x.fillStyle='#8fd3ff';x.beginPath();x.moveTo(56,-20);x.quadraticCurveTo(70,0,56,6);x.quadraticCurveTo(44,0,56,-20);x.fill();}
  x.restore();}
function body(px,py,s,col){x.save();x.translate(px,py);x.scale(s,s);rr(-72,0,144,190,64,col);x.restore();}
function bubble(t,cx,cy,w,s,bg='#ffffff',fg='#1b1240',size=34){if(s<=0)return;x.save();x.translate(cx,cy);x.scale(s,s);x.font=`700 ${size}px ${F}`;
  const lines=wrap(t,w-50,size);const h=lines.length*size*1.25+36;rr(-w/2,-h/2,w,h,28,bg);
  x.beginPath();x.arc(-w/2+40,h/2+16,12,0,7);x.arc(-w/2+18,h/2+38,7,0,7);x.fillStyle=bg;x.fill();
  lines.forEach((l,i)=>txt(l,0,-h/2+18+size*0.65+i*size*1.25,size,fg,700));x.restore();}
function wrap(t,w,size){x.font=`700 ${size}px ${F}`;const ws=t.split(' ');const L=[];let cur='';for(const q of ws){const tr=cur?cur+' '+q:q;if(x.measureText(tr).width>w&&cur){L.push(cur);cur=q;}else cur=tr;}if(cur)L.push(cur);return L;}
function phone(X,Y,W,H){rr(X,Y,W,H,36,'#14112b');rr(X+12,Y+12,W-24,H-24,28,'#221d45');rr(X+W/2-50,Y+20,100,14,7,'#14112b');}
function msgOut(t,X,Y,W,s,col='#7a5cff'){if(s<=0)return;x.save();x.globalAlpha=cl(s);x.font=`600 30px ${F}`;const L=wrap(t,W-40,30);const h=L.length*38+30;rr(X,Y,W,h,24,col);L.forEach((l,i)=>txt(l,X+20,Y+34+i*38,30,'#fff',600,'left'));x.restore();return h;}
// ---------- Räume
function roomBG(Y,H,mood){const g=x.createLinearGradient(0,Y,0,Y+H);
  const P={day:['#4a3fb0','#2b2380'],dim:['#2c2470','#18123f'],night:['#231c5c','#0f0b2e']}[mood];g.addColorStop(0,P[0]);g.addColorStop(1,P[1]);x.fillStyle=g;x.fillRect(0,Y,1080,H);
  x.fillStyle='rgba(0,0,0,0.18)';x.fillRect(0,Y+H-130,1080,130);}
function windowAt(X,Y,night){rr(X,Y,200,220,10,'#e9e4ff');const wg=x.createLinearGradient(0,Y,0,Y+220);wg.addColorStop(0,night?'#1a1850':'#7d8cff');wg.addColorStop(1,night?'#2b2370':'#ffb36b');x.fillStyle=wg;x.fillRect(X+10,Y+10,180,200);
  if(night){x.fillStyle='#fff';[[40,50],[120,40],[150,110],[70,150]].forEach(([a,b])=>{x.beginPath();x.arc(X+a,Y+b,3,0,7);x.fill();});x.beginPath();x.arc(X+140,Y+70,22,0,7);x.fillStyle='#ffe9a8';x.fill();}
  else{x.beginPath();x.arc(X+100,Y+200,40,Math.PI,0);x.fillStyle='#ffd36b';x.fill();}x.fillStyle='#e9e4ff';x.fillRect(X+95,Y+10,10,200);}
// ---------- Panels: Szene n, ok = true (ohne) / false (mit), lt = Zeit, Y,H
function hookScene(ok,Y,H,t){roomBG(Y,H,ok?'day':'dim');windowAt(800,Y+110,!ok);
  body(380,Y+H-330,1,ok?'#4fd1c5':'#3aa69c');head(380,Y+H-410,1,ok?'happy':'sad',t);
  if(!ok){x.fillStyle='rgba(120,130,170,0.55)';[0,1,2].forEach(i=>{const a=t*1.5+i*2;x.beginPath();x.arc(520+Math.cos(a)*30+i*40,Y+H-520-i*50+Math.sin(a)*10,26-i*4,0,7);x.fill();});}
}
function s1Scene(ok,Y,H,t){roomBG(Y,H,ok?'day':'dim');
  body(230,Y+H-300,0.95,ok?'#4fd1c5':'#3aa69c');head(230,Y+H-380,0.95,ok?(t>M.S1A+2.6?'happy':'neutral'):(t>M.S1B?'sweat':'neutral'),t);
  const PX=430,PY=Y+70,PW=520,PH=H-140;phone(PX,PY,PW,PH);
  txt('Lena',PX+PW/2,PY+70,32,'#fff',800);
  const msg='Hey, hast du morgen Lust auf Kino? 🍿';
  if(ok){const ta=M.S1A+0.7,n=Math.floor(cl((t-ta)/1.2)*msg.length);const sent=t>M.S1A+2.1;
    if(!sent){rr(PX+30,PY+PH-110,PW-60,70,35,'#36306a');txt(msg.slice(0,n)+(t%0.8<0.4?'|':''),PX+55,PY+PH-75,26,'#fff',600,'left');}
    else{const s=pS(t,M.S1A+2.1);msgOut(msg,PX+120,PY+PH-260,PW-150,s);txt('✓✓ Gesendet',PX+PW-40,PY+PH-110,24,'#9be7c4',700,'right');}
    pill('ABGESCHICKT ✓',PX+PW/2,Y+H-40,'#1f8f5a','#fff',30,pS(t,M.S1A+2.4));
  } else {
    const ta=M.S1B; const drafts=['Hey, hast du morgen Lust auf Kino? 🍿','Hey :) hättest du vielleicht Lust…','Hi! Nur falls du Zeit hast, aber kein Stress…','Hey, wollte nur fragen ob…'];
    let k=0,shown='';if(t>ta){const cyc=1.25;const lt=t-ta;k=Math.floor(lt/cyc);const ph=(lt%cyc)/cyc;const d=drafts[k%drafts.length];
      shown=ph<0.55?d.slice(0,Math.floor(ph/0.55*d.length)):d.slice(0,Math.floor((1-(ph-0.55)/0.45)*d.length));}
    rr(PX+30,PY+PH-110,PW-60,70,35,'#36306a');x.save();x.beginPath();x.rect(PX+40,PY+PH-110,PW-80,70);x.clip();txt(shown+(t%0.8<0.4?'|':''),PX+55,PY+PH-75,26,'#fff',600,'left');x.restore();
    const cnt=t<ta?0:(t<M.S1C?Math.min(13,1+Math.floor((t-ta)/1.25)*2+Math.floor((t-ta)*1.6)):14);
    if(t>ta){pill('ENTWURF '+Math.max(1,cnt)+'/14',PX+PW/2,PY+PH/2-10,'#c2416b','#fff',36,pS(t,ta+0.2));txt('🗑️',PX+PW/2,PY+PH/2+80,60,'#fff',400);}
    pill('NOCH NICHT GESENDET',PX+PW/2,Y+H-40,'rgba(255,255,255,0.92)','#1b1240',28,pS(t,M.S1C));
  }}
function s2Scene(ok,Y,H,t){roomBG(Y,H,ok?'day':'dim');
  const PX=600,PY=Y+70,PW=400,PH=H-140;phone(PX,PY,PW,PH);txt('Lena',PX+PW/2,PY+70,30,'#fff',800);
  msgOut('Hey, hast du morgen Lust auf Kino? 🍿',PX+70,PY+130,PW-100,1);txt('Gelesen 14:02',PX+PW-35,PY+290,22,'#b9b3e6',600,'right');
  body(150,Y+H-230,0.75,ok?'#4fd1c5':'#3aa69c');
  if(ok){head(150,Y+H-293,0.75,t>M.S2A?'happy':'neutral',t);
    bubble('Ist bestimmt gerade beschäftigt 🙂',400,Y+190,360,pS(t,M.S2A+0.2));
    pill('ENTSPANNT',300,Y+H-40,'#1f8f5a','#fff',30,pS(t,M.S2A+1.2));
  } else {head(150,Y+H-293,0.75,t>M.S2C?'wide':(t>M.S2B?'sweat':'neutral'),t);
    bubble('Ist er sauer?',400,Y+140,300,pS(t,M.S2B+0.1),'#ffe066');
    bubble('Hab ich was Falsches gesagt?',410,Y+265,340,pS(t,M.S2C+0.1),'#ffb3c7');
    bubble('Was, wenn er mich nicht mehr mag?',410,Y+410,340,pS(t,M.S2D+0.1),'#ff8fa8');
    // Panik-Balken
    const pv=t<M.S2B?0:cl((t-M.S2B)/(M.S3-M.S2B-0.6))*87;
    if(t>M.S2B){rr(PX,Y+H-70,PW,40,20,'rgba(10,8,30,0.7)');rr(PX+6,Y+H-64,(PW-12)*pv/100,28,14,'#ff4d6d');txt('PANIK '+Math.round(pv)+'%',PX+PW/2,Y+H-50,24,'#fff',800);}
  }}
function s3Scene(ok,Y,H,t){roomBG(Y,H,'night');windowAt(820,Y+90,true);
  // Bett
  rr(120,Y+H-260,620,46,14,'#8a5a3a');rr(110,Y+H-360,34,260,8,'#6e4428');rr(720,Y+H-300,34,200,8,'#6e4428');rr(150,Y+H-330,170,64,32,'#e8e4ff');
  rr(230,Y+H-320,500,74,37,ok?'#5a44c9':'#4a3aa8');
  head(240,Y+H-345,0.6,ok?'happy':'wide',t,ok);
  // Uhr
  rr(820,Y+H-250,170,70,12,'#0d0b1e');txt(ok?'23:10':(t>M.S3B?'03:12':'23:10'),905,Y+H-215,40,'#ff5a5a',800);
  if(ok){const z=t*1.2;['Z','z','z'].forEach((q,i)=>{const a=((z+i*0.5)%1.5)/1.5;x.globalAlpha=cl(1-a)*cl((t-M.S3A)/0.5);txt(q,330+i*40+a*30,Y+H-420-a*120-i*30,48-i*8,'#fff',800);x.globalAlpha=1;});
    pill('EINGESCHLAFEN',430,Y+120,'#1f8f5a','#fff',32,pS(t,M.S3A+1.3));
  } else {
    if(t>M.S3C){const s=pS(t,M.S3C);bubble('Klassenfahrt 2020: „Du auch!“ zum Kellner 😬',470,Y+170,560,s,'#ffffff','#1b1240',30);
      x.save();x.translate(760,Y+330);x.rotate(t*3);txt('↻',0,0,60,'#ffe066',900);x.restore();}
    if(t>M.S3D){const n=Math.floor(8+(t-M.S3D)*9);pill('WIEDERHOLUNG '+Math.min(n,37)+'×',470,Y+H-40,'#c2416b','#fff',30,pS(t,M.S3D));}
    else if(t>M.S3B)pill('03:12 – HELLWACH',470,Y+H-40,'rgba(255,255,255,0.92)','#1b1240',28,pS(t,M.S3B));
  }}
const SC=[{t0:0,f:hookScene,title:'',bat:[90,14]},{t0:M.S1,f:s1Scene,title:'NACHRICHT SCHREIBEN',bat:[88,12]},{t0:M.S2,f:s2Scene,title:'GELESEN. KEINE ANTWORT.',bat:[86,8]},{t0:M.S3,f:s3Scene,title:'NACHTS IM BETT',bat:[84,3]}];
const PA={Y:250,H:640},PB={Y:1060,H:640};
function panel(P,ok,t){x.save();x.beginPath();x.roundRect(40,P.Y,1000,P.H,36);x.clip();
  let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k].t0)i=k;
  const e=i>0?prog(t,SC[i].t0-0.05,0.4):1;
  if(e<1&&i>0){x.save();x.translate(-1080*e,0);SC[i-1].f(ok,P.Y,P.H,t);x.restore();}
  x.save();x.translate(1080*(1-e),0);SC[i].f(ok,P.Y,P.H,t);x.restore();
  // Label + Akku
  pill(ok?'OHNE OVERTHINKING':'MIT OVERTHINKING',250,P.Y+50,ok?'#1f8f5a':'#c2416b','#fff',28);
  const b0=i>0?SC[i-1].bat:SC[0].bat,b1=SC[i].bat;const bv=b0[ok?0:1]+(b1[ok?0:1]-b0[ok?0:1])*e;
  battery(820,P.Y+20,bv,ok?'#3ddc84':'#ff4d6d');
  x.restore();}
// ---------- Untertitel (1–3 Wörter)
const CH=[];{let cur=[];for(const w of WORDS){cur.push(w);if(cur.length>=3||/[.,?!:]$/.test(w[0])){CH.push(cur);cur=[];}}if(cur.length)CH.push(cur);}
function caption(t,cy){let ch=null;for(let k=0;k<CH.length;k++){const a=CH[k][0][1],b=k+1<CH.length?CH[k+1][0][1]:CH[k][CH[k].length-1][2]+0.4;if(t>=a-0.05&&t<b){ch=CH[k];break;}}
  if(!ch)return;const s=ch.map(w=>w[0]).join(' ');x.font=`900 74px ${F}`;let size=74;while(x.measureText(s).width>980&&size>40){size-=4;x.font=`900 ${size}px ${F}`;}
  x.lineWidth=14;x.strokeStyle='#000';x.lineJoin='round';x.textAlign='center';x.textBaseline='middle';x.strokeText(s,540,cy);x.fillStyle='#fff';x.fillText(s,540,cy);}
// ---------- Schluss-Karten
function endCards(t){const g=x.createRadialGradient(540,900,100,540,900,1100);g.addColorStop(0,'#3a2f90');g.addColorStop(1,'#0e0b24');x.fillStyle=g;x.fillRect(0,0,1080,1920);
  if(t<M.HELP){body(540,1080,1.3,'#4fd1c5');head(540,975,1.3,'happy',t);
    // Schild
    const s=pS(t,M.END2);if(s>0){x.save();x.translate(540,1150);x.scale(s,s);x.beginPath();x.moveTo(0,-110);x.lineTo(95,-70);x.quadraticCurveTo(90,60,0,120);x.quadraticCurveTo(-90,60,-95,-70);x.closePath();x.fillStyle='#ffe066';x.fill();txt('🛡️',0,0,90,'#fff',400);x.restore();}
    pill('KEINE SCHWÄCHE',540,560,'#ffe066','#1b1240',58,pS(t,M.END+0.6));
    pill('DEIN KOPF ÜBERTREIBT NUR',540,1420,'rgba(255,255,255,0.95)','#1b1240',40,pS(t,M.END2));
  } else if(t<M.CTA){
    pill('DU BIST NICHT ALLEIN 🖤',540,500,'#ffe066','#1b1240',52,pS(t,M.HELP+0.2));
    const s=pS(t,M.HELP+1.5);if(s>0){x.save();x.translate(540,900);x.scale(s,s);rr(-430,-190,860,380,40,'rgba(10,8,30,0.85)');
      txt('Sprich mit jemandem:',0,-110,40,'#b9b3e6',700);txt('Telefonseelsorge',0,-30,58,'#fff',900);txt('0800 111 0 111',0,60,72,'#ffe066',900);txt('kostenlos · anonym · rund um die Uhr',0,140,32,'#b9b3e6',600);x.restore();}
  } else {
    txt('Welche Situation',540,440,72,'#fff',900);txt('kennst du?',540,530,72,'#ffe066',900);
    [['1','💬 Nachricht'],['2','👀 Gelesen'],['3','🌙 Nachts']].forEach(([n,l],i)=>{const s=pS(t,M.CTA+1.4+i*0.35);if(s<=0)return;x.save();x.translate(540,760+i*210);x.scale(s,s);rr(-380,-80,760,160,40,'rgba(255,255,255,0.1)');rr(-360,-60,120,120,30,['#4fd1c5','#ff9f43','#c2416b'][i]);txt(n,-300,2,70,'#fff',900);txt(l,40,2,52,'#fff',800);x.restore();});
    pill('+ FOLGEN',540,1460,'#ff4d6d','#fff',48,pS(t,M.CTA+3));
  }}
function draw(t){x.fillStyle='#0e0b24';x.fillRect(0,0,1080,1920);
  if(t>=M.END-0.05){const e=prog(t,M.END-0.05,0.4);endCards(t);if(e<1){x.save();x.globalAlpha=1-e;x.fillStyle='#0e0b24';x.fillRect(0,0,1080,1920);x.restore();}
    caption(t,1640);txt('KOPFSACHE',540,1790,26,'rgba(255,255,255,0.5)',800);return;}
  // Kopfzeile
  let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k].t0)i=k;
  if(i===0){const s=pS(t,0.05);x.save();x.translate(540,140);x.scale(s,s);txt('ALLTAG MIT & OHNE',0,-38,56,'#fff',900);txt('OVERTHINKING',0,34,68,'#ffe066',900);x.restore();}
  else{pill('SITUATION '+i,540,105,'#ff4d6d','#fff',30,pS(t,SC[i].t0));txt(SC[i].title,540,185,50,'#fff',900);}
  // Punch-Zoom bei Szenenwechsel
  const z=1+0.03*Math.max(0,1-Math.abs(t-SC[i].t0-0.4)/0.4);x.save();x.translate(540,960);x.scale(z,z);x.translate(-540,-960);
  panel(PA,true,t);panel(PB,false,t);x.restore();
  // mittlerer Streifen
  x.fillStyle='rgba(255,255,255,0.15)';x.fillRect(80,975,920,4);
  caption(t,975);
  txt('KOPFSACHE',540,1770,26,'rgba(255,255,255,0.5)',800);
}
