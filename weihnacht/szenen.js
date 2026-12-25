const c=document.getElementById('c'),x=c.getContext('2d');const F='Inter';
const END=+(M.ENDE+1.4).toFixed(2);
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
// ---------- Weihnachts-Helfer
function snow(t,n=90,a=0.7){for(let i=0;i<n;i++){const sx=((i*131+Math.sin(t*0.8+i)*30+t*12)%1180)-50,sy=((i*233+t*(60+i%5*25))%2000)-40;x.globalAlpha=a*(0.4+0.6*((i%7)/7));x.beginPath();x.arc(sx,sy,2+i%4,0,7);x.fillStyle='#dfe4f2';x.fill();}x.globalAlpha=1;}
function lights(t,y=120,on=1){x.strokeStyle='#2c3246';x.lineWidth=4;x.beginPath();for(let i=0;i<=20;i++){const lx=-40+i*58,ly=y+Math.sin(i*0.9)*30;i?x.lineTo(lx,ly):x.moveTo(lx,ly);}x.stroke();
  const cols=['#b89a6a','#8a96b8','#a8848c','#8fa59a'];for(let i=0;i<20;i++){const lx=-11+i*58,ly=y+20+Math.sin(i*0.9+0.45)*30;const k=cl(on*20-i);const fl=0.65+0.35*Math.sin(t*3+i*1.7);
    x.globalAlpha=k*fl;const g=x.createRadialGradient(lx,ly,1,lx,ly,40);g.addColorStop(0,cols[i%4]);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(lx-40,ly-40,80,80);x.globalAlpha=1;x.beginPath();x.ellipse(lx,ly,9,13,0,0,7);x.fillStyle=k>0.5?cols[i%4]:'#30364a';x.fill();}}
function polaroid(X,Y,rot,s,kind,t){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.shadowColor='rgba(0,0,0,0.5)';x.shadowBlur=30;rr(-170,-200,340,400,10,'#cfccc4');x.shadowBlur=0;rr(-150,-180,300,290,4,'#4a4a5a');
  x.save();x.beginPath();x.rect(-150,-180,300,290);x.clip();const cs=['#9a8a86','#8a8f9e','#9b9082','#868ea0'];const n=2+kind%3;for(let i=0;i<n;i++){fig(-100+i*(200/(n-1||1)),40,0.42,{col:cs[(i+kind)%4],mood:'soft',armR:i===0?2.2:0},t);}x.restore();
  x.restore();}
function windowHouse(t,X,Y,W,H,inside,glowA=0.6){x.fillStyle='#1b1f2c';x.fillRect(X-60,Y-60,W+120,H+160);
  x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();const g=x.createLinearGradient(0,Y,0,Y+H);g.addColorStop(0,`rgba(150,118,82,${glowA})`);g.addColorStop(1,`rgba(90,66,50,${glowA})`);x.fillStyle='#14161f';x.fillRect(X,Y,W,H);x.fillStyle=g;x.fillRect(X,Y,W,H);inside();x.restore();
  x.strokeStyle='#2c3246';x.lineWidth=18;x.strokeRect(X,Y,W,H);x.beginPath();x.moveTo(X+W/2,Y);x.lineTo(X+W/2,Y+H);x.moveTo(X,Y+H/2);x.lineTo(X+W,Y+H/2);x.stroke();
  x.fillStyle='#e6e9f2';x.globalAlpha=0.8;x.fillRect(X-30,Y+H+10,W+60,22);x.globalAlpha=1;}
function family(t,cx,cy,s,hug){const cs=['#9a8a86','#8a8f9e','#9b9082','#868ea0'];[-1.5,-0.5,0.5,1.5].forEach((k,i)=>fig(cx+k*130*s*(hug?0.75:1),cy+(i%2)*20*s,s*(i===3?0.7:0.95),{col:cs[i],mood:'soft',armL:hug&&i>0?2.1:0,armR:hug&&i<3?2.1:0},t));}
function table(t,cx,cy,s,empty){x.save();x.translate(cx,cy);x.scale(s,s);rr(-420,-20,840,40,14,'#3a3445');rr(-380,20,30,220,8,'#2e2a38');rr(350,20,30,220,8,'#2e2a38');
  for(let i=0;i<4;i++){const px=-300+i*200;const isE=i===empty;if(!isE)fig(px,-170,0.6,{col:['#9a8a86','#8a8f9e','#9b9082','#868ea0'][i],mood:'soft',sit:1},t);
    x.fillStyle=isE?'#4a4558':'#2e2a38';rr(px-55,-60,110,24,6,x.fillStyle);rr(px-55,-260,20,200,6,isE?'#4a4558':'#2e2a38');}
  // Kerzen + Teller
  for(let i=0;i<4;i++){x.beginPath();x.ellipse(-300+i*200,-28,50,12,0,0,7);x.fillStyle='#55506a';x.fill();}
  x.restore();}
function bgNight(t,a=0){bgDark(t,a);}
const SH=[
 [0.0,(t,l)=>{bgNight(t);lights(t,110,1);snow(t,60,0.4);for(let i=0;i<5;i++){const k=eo(cl((l*1.6)-i*0.14));polaroid(lerp(i%2?1400:-320,180+i*180,k),lerp(1500,620+(i%3)*260,k),(i%2?-1:1)*(0.12+i*0.04),0.9,i,t);}},[1.12,1.0,0,0],'cut'],
 [W(2),(t,l)=>{bgNight(t);snow(t,40,0.3);polaroid(540,800,-0.05+Math.sin(t)*0.01,2.1,1,t);const f=t-W(2);if(f<0.15){x.fillStyle=`rgba(230,235,245,${0.5*(1-f/0.15)})`;x.fillRect(0,0,1080,1920);}},[1.0,1.1,0,0],'zoom'],
 [W(3),(t,l)=>{bgNight(t);for(let i=0;i<7;i++){const k=back(cl(l*2.5-i*0.25));if(k<=0)continue;polaroid(250+(i*233)%620,520+(i*157)%600,(i%2?-1:1)*0.2,0.8*k,i,t);}},[1.08,1.0,0,0],'cut'],
 [W(6),(t,l)=>{bgNight(t);phone(540,780,1.25,()=>{x.save();x.beginPath();x.rect(-152,-300,304,600);x.clip();const off=(t*260)%360;for(let i=-1;i<4;i++){x.save();x.translate(0,-200+i*360-off);x.scale(0.75,0.75);polaroid(0,60,0,1,i+3,t);x.restore();}x.restore();});},[1.0,1.1,0,0],'whip'],
 [W(7),(t,l)=>{room(t);snow(t,20,0.2);rr(140,1180,800,120,30,'#20253a');fig(540,1090,1.0,{mood:'flat',sit:1,armR:2.0,look:0.3},t);rr(640,820,70,120,12,'#0c0e18');const g=x.createRadialGradient(675,860,5,675,860,260);g.addColorStop(0,'rgba(170,185,230,0.35)');g.addColorStop(1,'rgba(170,185,230,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);},[1.15,1.0,0,0],'cut'],
 [W(9),(t,l)=>{bgNight(t);fig(540,1300,2.3,{mood:'sad',look:0.4},t);const g=x.createRadialGradient(760,1000,5,760,1000,600);g.addColorStop(0,'rgba(170,185,230,0.35)');g.addColorStop(1,'rgba(170,185,230,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);},[1.0,1.1,0,-60],'zoom'],
 [W(12),(t,l)=>{room(t);fig(540,1100,lerp(1.0,0.45,eo(l/0.8)),{mood:'sad',sit:1},t);slam('EINSAMER',t,W(12)+0.05,520,130,'#9aa1b8');},[1.0,0.9,0,0],'cut'],
 [W(15),(t,l)=>{street(t,l*0.4);snow(t,90,0.6);},[1.2,1.0,0,0],'whip'],
 [W(16),(t,l)=>{bgNight(t);snow(t,70,0.5);windowHouse(t,170,420,740,700,()=>{table(t,540,950,0.75,-1);});},[1.1,1.0,0,0],'zoom'],
 [W(17),(t,l)=>{bgNight(t);lights(t,260,l*1.4);lights(t,760,l*1.4-0.4);lights(t,1260,l*1.4-0.8);snow(t,40,0.3);},[1.0,1.08,0,0],'cut'],
 [W(18),(t,l)=>{bgNight(t);snow(t,70,0.5);windowHouse(t,170,300,740,700,()=>{family(t,540,780,0.8,l>0.3);});fig(540,1420,0.75,{mood:'flat'},t);},[1.05,1.0,0,0],'whip'],
 [W(20),(t,l)=>{bgNight(t);snow(t,80,0.6);windowHouse(t,170,300,740,700,()=>{family(t,540,780,0.8,true);});x.save();x.translate(540,1350);x.scale(1.3,1.3);x.shadowColor='rgba(170,185,235,0.8)';x.shadowBlur=40;rr(-72,-50,144,240,70,'#0d1120');x.beginPath();x.arc(0,-140,92,0,7);x.fillStyle='#0d1120';x.fill();x.restore();},[1.12,1.0,0,0],'cut'],
 [W(23),(t,l)=>{bgNight(t,0.2);snow(t,60,0.5);windowHouse(t,90,200,900,900,()=>{family(t,540,800,1.0,true);});x.save();x.translate(560,1040);x.shadowColor='rgba(170,185,235,0.8)';x.shadowBlur=40;x.fillStyle='#0d1120';x.beginPath();x.ellipse(0,0,90,110,0,0,7);x.fill();rr(-40,90,80,400,30,'#0d1120');x.restore();},[1.0,1.12,0,0],'zoom'],
 [W(25),(t,l)=>{bgNight(t);table(t,540,1050,1.05,2);const g=x.createRadialGradient(640,860,10,640,860,360);g.addColorStop(0,'rgba(200,205,230,0.28)');g.addColorStop(1,'rgba(200,205,230,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);},[1.0,1.35,100,-80],'cut'],
 [W(27),(t,l)=>{bgNight(t);snow(t,110,0.7);rr(240,1180,600,30,10,'#3a3445');rr(270,1210,24,140,6,'#2e2a38');rr(786,1210,24,140,6,'#2e2a38');rr(240,1080,600,24,8,'#3a3445');fig(540,1030,1.0,{mood:'sad',sit:1,slump:0.5},t);},[1.15,1.0,0,0],'whip'],
 [W(32),(t,l)=>{bgNight(t,0.15);snow(t,lerp(110,20,l),0.5);fig(540,1150,1.4,{mood:'flat',sit:1,look:0,tilt:-0.15},t);},[1.0,1.08,0,-50],'cut'],
 [W(35),(t,l)=>{bgNight(t,0.25);snow(t,20,0.3);fig(540,1150,1.1,{mood:'soft',sit:1},t);slam('NICHTS FALSCH',t,W(35),520,110,'#e6e9f2');},[1.08,1.0,0,0],'zoom'],
 [W(37),(t,l)=>{bgNight(t);snow(t,50,0.4);for(let r=0;r<4;r++)for(let c=0;c<3;c++){const X=110+c*310,Y=220+r*330;x.fillStyle='#1b1f2c';x.fillRect(X-20,Y-20,260,250);x.fillStyle='rgba(140,120,95,0.45)';x.fillRect(X,Y,220,210);fig(X+110,Y+120,0.38,{mood:'flat',sit:(r+c)%2},t);}},[1.25,1.0,0,0],'zoom'],
 [W(41),(t,l)=>{bgNight(t,0.3);for(let r=0;r<4;r++)for(let c=0;c<3;c++){const X=110+c*310,Y=220+r*330;x.fillStyle='#1b1f2c';x.fillRect(X-20,Y-20,260,250);x.fillStyle='rgba(150,125,95,0.55)';x.fillRect(X,Y,220,210);fig(X+110,Y+120,0.38,{mood:'soft',sit:(r+c)%2},t);}
   const k=eo(l/0.8);x.strokeStyle='rgba(220,195,150,0.55)';x.lineWidth=4;x.beginPath();for(let r=0;r<4;r++)for(let c=0;c<3;c++){const X=220+c*310,Y=300+r*330;if(c<2){x.moveTo(X,Y);x.lineTo(lerp(X,X+310,k),Y);}if(r<3){x.moveTo(X,Y);x.lineTo(X,lerp(Y,Y+330,k));}}x.stroke();},[1.0,1.06,0,0],'cut'],
 [W(43),(t,l)=>{bgNight(t,0.3);snow(t,30,0.3);const sh=l<0.3?Math.sin(t*90)*8:0;phone(540+sh,800-lerp(900,0,eo(l/0.3)),1.1,()=>{const a=prog(t,W(43)+0.25,0.3);x.globalAlpha=a;rr(-135,-150,270,190,26,'#3a4058');T('Frohe Weihnachten 🤍',0,-95,26,'#e6e9f2',800);T('Ich denk an dich.',0,-45,30,'#e6e9f2',900);x.globalAlpha=1;});},[1.1,1.0,0,0],'whip'],
 [W(45),(t,l)=>{bgNight(t,0.5);const g=prog(t,W(45),1.2);glow(600,960,lerp(100,600,g),0.75);fig(540,1100,1.1,{col:mixc(P.fig,'#a39a92',g*0.6),mood:g>0.4?'soft':'flat',armR:1.9},t);rr(600,800,70,120,12,'#0c0e18');},[1.0,1.1,0,-40],'zoom'],
 [W(49),(t,l)=>{bgNight(t,0.5);lights(t,110,1);phone(540,700,0.95,()=>{T('Teilen mit…',0,-240,34,'#dfe3f0',800);['🤍','🫂','🎄'].forEach((q,i)=>{const s=cl((t-W(49)-0.1-i*0.15)/0.2);x.globalAlpha=s;rr(-120,-150+i*150,240,110,30,'rgba(255,255,255,0.10)');T(q+'  Freund/in',0,-95+i*150,34,'#dfe3f0',800);x.globalAlpha=1;});});snow(t,40,0.4);},[1.05,1.0,0,0],'cut'],
];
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
  caption(t);T('KOPFSACHE',540,1790,26,'rgba(255,255,255,0.4)',800);}
