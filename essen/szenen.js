const c=document.getElementById('c'),x=c.getContext('2d');const F='Inter';
const END=+(M.ENDE+1.2).toFixed(2);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));const ez=v=>{v=cl(v);return v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2;};
const eo=v=>{v=cl(v);return 1-Math.pow(1-v,3);};const back=v=>{v=cl(v);const s=1.7;return 1+(s+1)*Math.pow(v-1,3)+s*Math.pow(v-1,2);};
const lerp=(a,b,v)=>a+(b-a)*v;const prog=(t,t0,d=.4)=>ez((t-t0)/d);
function rr(X,Y,W,H,R,f){x.beginPath();x.roundRect(X,Y,W,H,R);x.fillStyle=f;x.fill();}
function T(s,X,Y,size,col,w=900){x.font=`${w} ${size}px ${F}`;x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';x.fillText(s,X,Y);}
function mixc(a,b,v){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return 'rgb('+A.map((q,i)=>Math.round(lerp(q,B[i],cl(v)))).join(',')+')';}
// gedämpfte Palette
const P={bg1:'#1c2130',bg2:'#0b0d14',fig:'#7d8397',figD:'#5d6274',friend1:'#9a8a86',friend2:'#8a8f9e',ink:'#d7dbea',acc:'#b9c6ff',warm:'#d9b48a',red:'#b84a4a'};
// ---------- Figur mit Bewegung
// o: col, mood(sad|flat|soft), walk(0/1), sit(0..1), slump(0..1), armL/armR (Winkel, 0=hängend), look(-1..1), tear, s(cale)
function fig(X,Y,s,o,t){x.save();x.translate(X,Y);x.scale(s,s);const col=o.col||P.fig;const sit=o.sit||0,sl=o.slump||0,w=o.walk||0;
  const breath=1+0.02*Math.sin(t*2.2);const bob=w?Math.abs(Math.sin(t*7))*-10:0;x.translate(0,bob+sit*90);
  x.strokeStyle=col;x.lineCap='round';x.lineJoin='round';
  // Beine
  x.lineWidth=36;const sw=w?Math.sin(t*7)*0.55:0;
  [[-28,sw],[28,-sw]].forEach(([dx,a])=>{x.beginPath();x.moveTo(dx,170);if(sit>0.01){x.lineTo(dx+lerp(0,95,sit),lerp(280,175,sit));x.lineTo(dx+lerp(0,110,sit),lerp(280,280-0,sit));}else{x.lineTo(dx+Math.sin(a)*110,170+Math.cos(a)*110);}x.stroke();});
  // Körper
  x.save();x.translate(0,60);x.rotate(sl*0.18);x.scale(1,breath-sl*0.05);x.beginPath();x.roundRect(-72,-110,144,240,70);x.fillStyle=col;x.fill();x.restore();
  // Arme
  x.lineWidth=32;const aL=(o.armL||0)+(w?-sw*0.8:0)+Math.sin(t*1.7)*0.04,aR=(o.armR||0)+(w?sw*0.8:0)-Math.sin(t*1.9)*0.04;
  x.beginPath();x.moveTo(-60,-20);x.lineTo(-60-Math.sin(aL)*140,-20+Math.cos(aL)*140);x.moveTo(60,-20);x.lineTo(60+Math.sin(aR)*140,-20+Math.cos(aR)*140);x.stroke();
  // Kopf
  const hx=(o.look||0)*14,hy=-140+sl*40+Math.sin(t*2.2)*3;x.save();x.translate(hx+sl*10,hy);x.rotate(sl*0.25+(o.tilt||0));
  x.beginPath();x.arc(0,0,92,0,7);x.fillStyle=col;x.fill();
  const fc='#1a1d28';x.fillStyle=fc;x.strokeStyle=fc;x.lineWidth=9;const blink=(t%3.7)<0.12;const m=o.mood||'flat';
  if(blink||m==='closed'){x.beginPath();x.moveTo(-44,-8);x.lineTo(-20,-8);x.moveTo(20,-8);x.lineTo(44,-8);x.stroke();}
  else{x.beginPath();x.arc(-32+(o.look||0)*8,-8,10,0,7);x.arc(32+(o.look||0)*8,-8,10,0,7);x.fill();
    if(m==='sad'||m==='flat'){x.beginPath();x.moveTo(-52,-26);x.lineTo(-16,-38);x.moveTo(52,-26);x.lineTo(16,-38);x.lineWidth=6;x.stroke();x.lineWidth=9;}}
  x.beginPath();if(m==='sad')x.arc(0,58,24,1.2*Math.PI,1.8*Math.PI);else if(m==='soft')x.arc(0,24,22,0.2*Math.PI,0.8*Math.PI);else{x.moveTo(-20,40);x.lineTo(20,40);}x.stroke();
  if(o.tear){const ty=((t*0.9)%1);x.globalAlpha=1-ty;x.fillStyle=P.acc;x.beginPath();x.ellipse(-34,10+ty*70,7,11,0,0,7);x.fill();x.globalAlpha=1;}
  x.restore();x.restore();}
// ---------- Hintergründe
function bgDark(t,a=0){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,mixc(P.bg1,'#2a2430',a));g.addColorStop(1,P.bg2);x.fillStyle=g;x.fillRect(-300,-300,1680,2520);}
function dust(t,n=40,col='rgba(190,200,230,'){for(let i=0;i<n;i++){const px=(i*331+t*14*(1+i%3))%1080,py=((i*577-t*22*(1+i%2))%1920+1920)%1920;x.globalAlpha=0.15+0.15*Math.sin(t*2+i);x.beginPath();x.arc(px,py,2+i%3,0,7);x.fillStyle=col+'1)';x.fill();}x.globalAlpha=1;}
function rain(t,a=0.25){x.strokeStyle=`rgba(160,175,215,${a})`;x.lineWidth=3;for(let i=0;i<70;i++){const rx=(i*97)%1180-50,ry=((i*173+t*1100)%2000)-60;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-8,ry+44);x.stroke();}}
function street(t,pan){bgDark(t);for(let L=0;L<3;L++){const sp=[0.25,0.55,1][L],col=['#202536','#262c40','#2f3549'][L],hb=[900,1000,1100][L];
  for(let i=-1;i<9;i++){const bw=180+((i*53+L*31)%90),bx=((i*230+L*70)-pan*sp*600)%2070-300,bh=300+((i*97+L*41)%420);x.fillStyle=col;x.fillRect(bx,hb-bh,bw,bh+900);
    for(let wy=hb-bh+40;wy<hb-40;wy+=70)for(let wx=bx+25;wx<bx+bw-30;wx+=55){const on=((wx*7+wy*3)|0)%5===0;x.fillStyle=on?'rgba(210,190,150,0.35)':'rgba(0,0,0,0.25)';x.fillRect(wx,wy,22,32);}}}
  x.fillStyle='#151824';x.fillRect(-300,1160,1680,900);x.fillStyle='#22273a';for(let i=0;i<12;i++){x.fillRect(((i*180)-pan*800)%2160-200,1230,90,10);}}
function room(t){bgDark(t);rr(640,280,300,360,16,'#141a2a');x.strokeStyle='#2c3348';x.lineWidth=16;x.strokeRect(640,280,300,360);x.beginPath();x.moveTo(790,280);x.lineTo(790,640);x.stroke();
  x.save();x.beginPath();x.rect(648,288,284,344);x.clip();rain(t,0.3);x.restore();x.fillStyle='#161a26';x.fillRect(-300,1180,1680,900);}
// große Schlagwörter
function slam(word,t,t0,y=420,size=150,col=P.ink){const a=t-t0;if(a<0)return;const s=a<0.18?lerp(2.2,1,eo(a/0.18)):1+0.015*Math.sin(a*8);x.save();x.translate(540,y);x.scale(s,s);x.globalAlpha=cl(a/0.08);
  x.font=`900 ${size}px ${F}`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=18;x.strokeStyle='#000';x.lineJoin='round';x.strokeText(word,0,0);x.fillStyle=col;x.fillText(word,0,0);x.restore();x.globalAlpha=1;}
function heart(X,Y,s,col){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-90,-20,-50,-90,0,-45);x.bezierCurveTo(50,-90,90,-20,0,40);x.fill();x.restore();}
function phone(X,Y,s,draw){x.save();x.translate(X,Y);x.scale(s,s);x.shadowColor='rgba(150,170,230,0.35)';x.shadowBlur=50;rr(-170,-320,340,640,44,'#0c0e18');x.shadowBlur=0;rr(-152,-300,304,600,32,'#1d2233');draw();x.restore();}
function cloud(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#4a5066';[[-70,10,60],[0,-20,80],[70,10,60],[0,30,70]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill();});x.restore();}
const W=k=>WORDS[k][1];

// ---------- gemeinsame Helfer: Hook-Zeile, Fortschritt, Sprechblase, Chat
function hookLine(lines,t,until,y=300){if(t>until+0.3)return;const a=1-cl((t-until)/0.3);x.globalAlpha=a;const h=lines.length*96+50;rr(70,y-50,940,h,34,'rgba(8,9,14,0.78)');lines.forEach((ln,i)=>{const s=i===0&&t<0.15?lerp(1.25,1,t/0.15):1;x.save();x.translate(540,y+20+i*96);x.scale(s,s);T(ln,0,0,ln.length>22?62:74,i===lines.length-1&&lines.length>1?P.acc:'#f2f4fa',900);x.restore();});x.globalAlpha=1;}
function progress(t){x.fillStyle='rgba(255,255,255,0.18)';x.fillRect(0,0,1080,10);x.fillStyle=P.acc;x.fillRect(0,0,1080*cl(t/END),10);}
function speech(X,Y,w,h,txt,size,col='#e9ecf5',tc='#1a1d28',tail=1){rr(X-w/2,Y-h/2,w,h,h/2.4,col);x.beginPath();x.moveTo(X-20*tail,Y+h/2-4);x.lineTo(X-46*tail,Y+h/2+38);x.lineTo(X+12*tail,Y+h/2-4);x.fillStyle=col;x.fill();T(txt,X,Y+2,size,tc,900);}
function chat(X,Y,txt,me,size=34){x.font=`800 ${size}px ${F}`;const w=Math.min(560,x.measureText(txt).width+60);rr(me?X-w:X,Y-34,w,68,30,me?'#56607e':'#2e3448');x.fillStyle='#eef0f7';x.textAlign=me?'right':'left';x.textBaseline='middle';x.fillText(txt,me?X-30:X+30,Y+2);}
function dots(X,Y,t){rr(X,Y-30,120,60,28,'#2e3448');for(let i=0;i<3;i++){x.beginPath();x.arc(X+32+i*28,Y+Math.sin(t*9+i)*6,8,0,7);x.fillStyle='#c9cee0';x.fill();}}
// ---------- Shots „Essen-Foto“
const HER='#b9968c',HIM='#8796b4';
function plate(X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);x.beginPath();x.ellipse(0,0,190,120,0,0,7);x.fillStyle='#d9d6ce';x.fill();x.beginPath();x.ellipse(0,0,140,85,0,0,7);x.fillStyle='#c4bfb4';x.fill();
  x.strokeStyle='#c9a46a';x.lineWidth=10;x.lineCap='round';for(let i=0;i<9;i++){x.beginPath();x.arc(-50+(i%3)*50,-20+Math.floor(i/3)*20,30,i,i+3);x.stroke();}x.fillStyle='#a0483e';[[-30,-10],[30,5],[0,25]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,14,0,7);x.fill();});
  x.strokeStyle='rgba(220,225,240,0.45)';x.lineWidth=7;for(let k=0;k<3;k++){x.beginPath();for(let j=0;j<20;j++){const yy=-110-j*9,xx=-50+k*50+Math.sin(j*0.6+t*4+k)*14;j?x.lineTo(xx,yy):x.moveTo(xx,yy);}x.stroke();}x.restore();}
function photoMsg(X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);rr(-150,-130,300,260,26,'#2e3448');x.save();x.beginPath();x.roundRect(-136,-116,272,232,18);x.clip();x.fillStyle='#4a4250';x.fillRect(-136,-116,272,232);plate(0,10,0.62,t);x.restore();x.restore();}
function bgW(t){bgDark(t,0.75);}
const SH=[
 [0.0,(t,l)=>{bgW(t);dust(t,25);const sh=l<0.5?Math.sin(t*80)*7:0;fig(540,1180,1.05,{col:HER,mood:'flat',armR:2.0},t);phone(650+sh,930,0.55,()=>{rr(-130,-120,260,150,24,'#3a4058');T('📷 Foto',0,-45,34,'#eef0f7',800);});},[1.1,1.0,0,0],'cut'],
 [W(4),(t,l)=>{bgW(t);photoMsg(540,880,lerp(0.4,1.6,back(l/0.4)),t);},[1.0,1.06,0,0],'zoom'],
 [W(7),(t,l)=>{bgW(t);plate(540,900,2.2,t);},[1.0,1.15,0,0],'zoom'],
 [W(9),(t,l)=>{bgW(t);const k=eo(l/0.6);plate(lerp(540,-600,k),980,2.0,t);slam('ES GEHT',t,W(9),640,120,'#e6e9f2');slam('NICHT',t,W(11),820,200,P.acc);},[1.0,1.0,0,0],'cut'],
 [W(12),(t,l)=>{bgW(t);const k=eo(l/0.5);plate(540,900,lerp(1.2,0.0,k),t);heartOutline2(540,880,lerp(0,3.2,back(cl((l-0.2)/0.5))),'#b07a86');},[1.0,1.1,0,0],'cut'],
 [W(14),(t,l)=>{bgW(t);x.fillStyle='#000';x.fillRect(538,0,4,1920);fig(270,1150,0.85,{col:HIM,mood:'soft',armR:2.3,look:0.6},t);plate(260,1290,0.55,t);rr(330,760,60,100,10,'#0c0e18');fig(810,1150,0.85,{col:HER,mood:'flat',armR:2.0,look:-0.6},t);rr(690,840,60,100,10,'#0c0e18');
   const k=eo(l/0.6);x.strokeStyle='rgba(210,190,160,0.7)';x.lineWidth=5;x.setLineDash([14,12]);x.beginPath();x.moveTo(360,800);x.quadraticCurveTo(540,560,lerp(360,720,k),lerp(800,880,k));x.stroke();x.setLineDash([]);},[1.08,1.0,0,0],'whip'],
 [W(17),(t,l)=>{bgW(t);fig(540,1200,1.15,{col:HIM,mood:'soft',armR:1.9,look:0.3},t);const s=back(cl(l/0.35));x.save();x.translate(690,640);x.scale(s,s);rr(-210,-120,420,240,110,'#e9ecf5');[[-170,150,30],[-215,200,18]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle='#e9ecf5';x.fill();});fig(-70,40,0.35,{col:HER,mood:'soft'},t);heart(80,-10,0.9,'#b07a86');x.restore();},[1.0,1.1,0,-40],'zoom'],
 [W(21),(t,l)=>{bgW(t);phone(540,860,1.3,()=>{photoMsg(60,-140,0.6,t);chat(140,40,'Bist du da?',true,30);if(l>0.4)dots(-130,140,t);});},[1.05,1.0,0,0],'cut'],
 [W(24),(t,l)=>{bgW(t);phone(540,860,1.0,()=>{photoMsg(60,-140,0.6,t);});const a=t-W(25);if(a>0){const s=a<0.15?lerp(2.4,1,eo(a/0.15)):1;x.save();x.translate(540,560);x.rotate(-0.08);x.scale(s,s);rr(-430,-120,860,240,24,'#3a4058');x.strokeStyle=P.acc;x.lineWidth=8;x.strokeRect(-430,-120,860,240);T('VERBINDUNGS-',0,-40,72,P.acc);T('ANGEBOT',0,50,72,P.acc);x.restore();}},[1.0,1.08,0,0],'whip'],
 [W(28)+0.5,(t,l)=>{bgW(t);const k=eo(l/0.6);fig(300,1150,1.0,{col:HIM,mood:'soft',armR:lerp(0,1.6,k)},t);fig(780,1150,1.0,{col:HER,mood:'flat',armL:lerp(0,1.6,eo((l-0.4)/0.4)),look:-0.5},t);glow(540,960,lerp(60,300,cl((l-0.6)/0.4)),0.6);},[1.1,1.0,0,0],'cut'],
 [W(29),(t,l)=>{bgW(t);fig(330,1150,1.0,{col:HIM,mood:'soft',armR:1.7},t);rr(420,880,60,100,10,'#0c0e18');const k=eo(l/0.5);fig(750,1150,1.0,{col:HER,mood:k>0.5?'soft':'flat',look:lerp(0.8,-0.8,k)},t);},[1.0,1.08,0,0],'zoom'],
 [W(32),(t,l)=>{bgW(t);glow(540,950,500,0.5);fig(400,1150,1.0,{col:HIM,mood:'soft',armR:1.2},t);fig(680,1150,1.0,{col:HER,mood:'soft',armL:1.2,look:-0.6},t);for(let i=0;i<5;i++){const k=((t-W(32))*0.7+i/5)%1;heart(460+i*40,880-k*400,0.45,`rgba(176,122,134,${1-k})`);}},[1.05,1.0,0,0],'cut'],
 [W(33),(t,l)=>{bgW(t);const yrs=['2026','2030','2040','2060'];const k=Math.min(3,Math.floor(l*4));T(yrs[k],540,560,140,'#e6e9f2',900);const g=k/3;fig(430,1150,1.0,{col:mixc(HIM,'#a9aab0',g),mood:'soft',armR:1.1,slump:g*0.3},t);fig(650,1150,1.0,{col:mixc(HER,'#b0aaa8',g),mood:'soft',armL:1.1,slump:g*0.3},t);},[1.0,1.08,0,0],'whip'],
 [W(37),(t,l)=>{bgW(t);phone(540,860,1.3,()=>{photoMsg(60,-150,0.55,t);chat(-130,60,'lecker',false,40);if(t>W(41)-0.15){const k=eo((t-W(41)+0.15)/0.2);x.strokeStyle=P.red;x.lineWidth=10;x.beginPath();x.moveTo(-140,62);x.lineTo(lerp(-140,90,k),62);x.stroke();}});},[1.05,1.12,0,0],'cut'],
 [W(41)+0.15,(t,l)=>{bgW(t);phone(540,860,1.3,()=>{photoMsg(60,-150,0.55,t);const k=cl(l*3);x.globalAlpha=k;chat(-140,40,'Sieht mega aus 😍',false,30);if(l>0.35)chat(-140,130,'Wie war dein Tag?',false,30);x.globalAlpha=1;});},[1.12,1.0,0,0],'zoom'],
 [W(43),(t,l)=>{bgW(t);phone(540,760,1.0,()=>{T('Teilen mit…',0,-240,34,'#dfe3f0',800);['💌  Er','🫶  Freundin','💬  Gruppe'].forEach((q,i)=>{const s=cl((t-W(43)-0.1-i*0.15)/0.2);x.globalAlpha=s;rr(-125,-150+i*150,250,110,30,'rgba(255,255,255,0.10)');T(q,0,-95+i*150,34,'#dfe3f0',800);x.globalAlpha=1;});});},[1.0,1.08,0,0],'whip'],
 [W(47),(t,l)=>{bgW(t);dust(t,25);const sh=l>0.6?Math.sin(t*80)*7:0;fig(540,1180,1.05,{col:HER,mood:'soft',armR:2.0},t);phone(650+sh,930,0.55,()=>{dots(-60,-50,t);});},[1.0,1.1,0,0],'cut'],
];
function heartOutline2(X,Y,s,col){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-90,-20,-50,-90,0,-45);x.bezierCurveTo(50,-90,90,-20,0,40);x.fill();x.restore();}
function overlay(t){progress(t);hookLine(['ER SCHICKT DIR EIN FOTO','VON SEINEM ESSEN…'],t,W(9)-0.05,250);
  if(t>W(9)&&t<W(37)){const a=cl((t-W(9))/0.3);x.globalAlpha=a;rr(240,60,600,70,35,'rgba(8,9,14,0.7)');T('…und was du antworten solltest 👇',540,96,30,P.acc,800);x.globalAlpha=1;}}
function heartOutline(){x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-90,-20,-50,-90,0,-45);x.bezierCurveTo(50,-90,90,-20,0,40);x.stroke();}
function glow(X,Y,R,a){const g=x.createRadialGradient(X,Y,2,X,Y,R);g.addColorStop(0,`rgba(235,205,160,${a})`);g.addColorStop(0.2,`rgba(217,180,138,${a*0.45})`);g.addColorStop(1,'rgba(217,180,138,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);x.beginPath();x.arc(X,Y,R*0.06,0,7);x.fillStyle=`rgba(255,240,215,${a})`;x.fill();}
// ---------- Untertitel: 1–3 Wörter, aktuelles Wort orange, Pop
const CH=[];{let cur=[];for(const w of WORDS){cur.push(w);if(cur.length>=3||/[.,?!:…]$/.test(w[0])){CH.push(cur);cur=[];}}if(cur.length)CH.push(cur);}
function caption(t){let ch=null,k0=0;for(let k=0;k<CH.length;k++){const a=CH[k][0][1],b=k+1<CH.length?CH[k+1][0][1]:CH[k][CH[k].length-1][2]+0.5;if(t>=a-0.05&&t<b){ch=CH[k];k0=a;break;}}if(!ch)return;
  const pop=1+0.04*Math.max(0,1-(t-k0)/0.2);let size=92;x.font=`900 ${size}px ${F}`;const sp=x.measureText(' ').width;let ws=ch.map(w=>x.measureText(w[0]).width);let tot=ws.reduce((a,b)=>a+b,0)+sp*(ch.length-1);
  while(tot>960&&size>50){size-=6;x.font=`900 ${size}px ${F}`;ws=ch.map(w=>x.measureText(w[0]).width);tot=ws.reduce((a,b)=>a+b,0)+sp*(ch.length-1);}
  x.save();x.translate(540,1490);x.scale(pop,pop);let X=-tot/2;ch.forEach((w,i)=>{const on=t>=w[1]-0.03;x.lineWidth=14;x.strokeStyle='#000';x.lineJoin='round';x.textAlign='left';x.textBaseline='middle';x.strokeText(w[0],X,0);x.fillStyle=on&&t<(i+1<ch.length?ch[i+1][1]:w[2]+0.4)?ACC:(on?'#fff':'rgba(255,255,255,0.55)');x.fillText(w[0],X,0);X+=ws[i]+sp;});x.restore();}
const ACC=P.acc;
function draw(t){let i=0;for(let k=0;k<SH.length;k++)if(t>=SH[k][0])i=k;const [t0,fn,cam,tr]=SH[i];const t1=i+1<SH.length?SH[i+1][0]:END;const l=(t-t0)/Math.max(0.3,t1-t0);
  x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,1080,1920);
  const z=lerp(cam[0],cam[1],ez(l)),py=cam[3]*ez(l),sx=Math.sin(t*1.3)*6,sy=Math.cos(t*1.1)*5;
  const a=t-t0;let ox=0,zt=1;if(i>0&&tr==='whip'&&a<0.2)ox=(1-eo(a/0.2))*700;if(i>0&&tr==='zoom'&&a<0.22)zt=lerp(1.35,1,eo(a/0.22));
  x.save();x.translate(540+sx+ox,960+sy+py);x.scale(z*zt,z*zt);x.translate(-540,-960);fn(t,l);x.restore();
  if(i>0&&tr==='whip'&&a<0.2){x.fillStyle=`rgba(200,210,240,${0.18*(1-a/0.2)})`;for(let k=0;k<14;k++)x.fillRect(0,k*140+((t*900)%140),1080,6);}
  if(i>0&&a<0.12&&tr!=='whip'){x.fillStyle=`rgba(0,0,0,${0.6*(1-a/0.12)})`;x.fillRect(0,0,1080,1920);}
  const vg=x.createRadialGradient(540,960,450,540,960,1200);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.6)');x.fillStyle=vg;x.fillRect(0,0,1080,1920);
  if(typeof overlay==='function')overlay(t);
  caption(t);T('KOPFSACHE',540,1790,26,'rgba(255,255,255,0.4)',800);}
