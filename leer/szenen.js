const c=document.getElementById('c'),x=c.getContext('2d');const F='Inter';
const END=+(M.ENDE+1.6).toFixed(2);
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
// ---------- Shots: [start, fn(t,lt), cam [z0,z1,px,py], übergang]
const SH=[
 [0.0,(t,l)=>{bgDark(t);dust(t);fig(540,1080+lerp(500,0,eo(l/0.5)),1.2,{mood:'flat'},t);slam('DEPRESSION',t,0.05,560,118);},[1.15,1.0,0,0],'cut'],
 [W(2),(t,l)=>{bgDark(t);dust(t);fig(540,1250,2.2,{mood:'sad',tear:1},t);},[1.0,1.12,0,-120],'zoom'],
 [W(4),(t,l)=>{bgDark(t);rain(t,0.35);cloud(540,520+Math.sin(t*2)*8,1.4);fig(540,1080,1.15,{mood:'sad'},t);},[1.05,1.0,0,0],'whip'],
 [W(5),(t,l)=>{bgDark(t);const a=eo(l/0.3);x.globalAlpha=1-a;cloud(540,520-a*200,1.4);x.globalAlpha=1;fig(540,1080,1.15,{mood:'flat',armL:lerp(0,1.3,ez(l/0.3)),armR:lerp(0,1.3,ez(l/0.3))},t);},[1.0,1.06,0,0],'cut'],
 [W(6),(t,l)=>{street(t,l*0.6);fig(540,1000,1.0,{mood:'flat',walk:1},t);},[1.25,1.0,0,0],'zoom'],
 [W(7),(t,l)=>{street(t,0.4+l*0.3);fig(540,1000,1.0,{mood:'flat',walk:1},t);x.save();x.translate(540,1000*1-60);x.strokeStyle=P.acc;x.lineWidth=6;x.setLineDash([12,12]);x.globalAlpha=prog(t,W(7),0.3);heartOutline();x.restore();},[1.0,1.6,0,180],'cut'],
 [W(9),(t,l)=>{street(t,0.7);const a=prog(t,W(9),0.9);x.fillStyle=`rgba(5,6,10,${0.6*a})`;x.fillRect(0,0,1080*a+200,1920);fig(540,1000,1.0,{mood:'flat',slump:a*0.6},t);},[1.0,1.08,0,0],'cut'],
 [W(10),(t,l)=>{bgDark(t);fig(540,1080,0.55,{mood:'flat'},t);slam('NICHTS',t,W(10),640,220,'#9aa1b8');},[1.2,1.0,0,0],'zoom'],
 [W(11),(t,l)=>{room(t);const d=back(l/0.35);fig(540,1080,1.1,{mood:'flat'},t);x.save();x.translate(540,1080-140*1.1-lerp(400,0,d));x.strokeStyle='#30364a';x.lineWidth=24;x.beginPath();x.arc(0,0,112,Math.PI,0);x.stroke();rr(-130,-20,44,84,16,'#30364a');rr(86,-20,44,84,16,'#30364a');x.restore();
   for(let i=0;i<8;i++){const k=cl((l-0.25)*1.4-i*0.05);const ang=-Math.PI/2+(i-3.5)*0.35;x.globalAlpha=cl(k*3)*(1-cl((k-0.8)/0.2));T(i%2?'♪':'♫',540+Math.cos(ang)*k*420,860+Math.sin(ang)*k*420,80,'#8f9bc4');}x.globalAlpha=1;},[1.05,1.15,0,-60],'whip'],
 [W(12)+0.5,(t,l)=>{room(t);fig(540,1080,1.1,{mood:'flat'},t);for(let i=0;i<8;i++){const fy=lerp(500+((i*67)%200),1160,eo(cl(l*1.6-i*0.06)));T(i%2?'♪':'♫',200+i*95,fy,80,'#5a6076');}},[1.15,1.05,0,0],'cut'],
 [W(13),(t,l)=>{room(t);fig(540,1250,2.1,{mood:'flat'},t);},[1.0,1.1,0,-80],'zoom'],
 [W(14),(t,l)=>{bgDark(t);dust(t);const sh=l<0.4?Math.sin(t*90)*8:0;phone(540+sh,780-lerp(900,0,eo(l/0.3)),1.0,()=>{rr(-130,-140,260,200,26,'#3d5a52');T('📩',0,-85,56,'#fff');T('Bestanden!',0,0,40,'#dfe6e2',900);});fig(540,1330,0.6,{mood:'flat',armR:0.4},t);},[1.1,1.0,0,0],'whip'],
 [W(15)+0.4,(t,l)=>{bgDark(t);phone(540,780,1.0,()=>{rr(-130,-140,260,200,26,'#3d5a52');T('Bestanden!',0,-40,40,'#dfe6e2',900);});for(let i=0;i<46;i++){const k=cl(l*1.3-(i%9)*0.02);const ang=(i/46)*7;const r=k*520;const cx=540+Math.cos(ang)*r,cy=780+Math.sin(ang)*r*0.7+k*k*600;x.save();x.translate(cx,cy);x.rotate(t*4+i);x.fillStyle=['#7a8299','#6b7186','#8c90a0'][i%3];x.globalAlpha=1-cl((k-0.7)/0.3);x.fillRect(-12,-6,24,12);x.restore();}x.globalAlpha=1;},[1.0,1.12,0,0],'cut'],
 [W(16),(t,l)=>{bgDark(t);phone(540,700,0.8,()=>{x.globalAlpha=1-prog(t,W(16),0.6)*0.8;rr(-130,-140,260,200,26,'#3d5a52');x.globalAlpha=1;});fig(540,1260,1.25,{mood:'flat',armR:0.5,look:0},t);},[1.0,1.15,0,-100],'cut'],
 [W(17),(t,l)=>{bgDark(t);dust(t);const a=eo(l/0.6);fig(lerp(-150,280,a),1080,1.0,{col:P.friend1,mood:'soft',walk:a<1?1:0},t);fig(lerp(1230,800,a),1080,1.0,{col:P.friend2,mood:'soft',walk:a<1?1:0},t);fig(540,1080,1.05,{mood:'flat'},t);},[1.15,1.0,0,0],'whip'],
 [W(19),(t,l)=>{bgDark(t);fig(360,1080,1.0,{col:P.friend1,mood:'soft',armR:2.2},t);fig(720,1080,1.0,{col:P.friend2,mood:'soft',armL:2.2},t);fig(540,1080,1.05,{mood:'flat'},t);
   for(let i=0;i<7;i++){const k=cl(l*1.1-i*0.08);heart(380+i*55,900-k*500,0.5*back(cl(k*3)),mixc('#b07a86','#565b6c',cl((k-0.25)/0.4)));}},[1.0,1.1,0,-40],'cut'],
 [W(21),(t,l)=>{bgDark(t);const a=prog(t,W(21),0.7);x.globalAlpha=1-a*0.8;fig(300,1080,0.9,{col:P.friend1,mood:'soft'},t);fig(780,1080,0.9,{col:P.friend2,mood:'soft'},t);x.globalAlpha=1;fig(540,1080,0.95,{mood:'flat'},t);},[1.1,0.85,0,0],'zoom'],
 [W(22),(t,l)=>{bgDark(t);fig(540,1250,1.1,{mood:'sad'},t);const a=t-W(23);if(a>0){const s=a<0.15?lerp(2.5,1,eo(a/0.15)):1;x.save();x.translate(540,520);x.rotate(-0.12);x.scale(s,s);x.strokeStyle=P.red;x.lineWidth=12;x.strokeRect(-330,-80,660,160);T('UNDANKBAR',0,6,104,P.red);x.restore();}},[1.0,1.06,0,0],'whip'],
 [W(25)+0.3,(t,l)=>{bgDark(t);fig(540,1250,1.1,{mood:'sad'},t);for(let i=0;i<9;i++){const k=eo(l/0.7);x.save();x.translate(540+(i-4)*80+(i-4)*k*90,520+k*(300+i*40)*((i%2)?1:0.7));x.rotate(-0.12+k*(i-4)*0.5);x.globalAlpha=1-k;x.fillStyle=P.red;x.fillRect(-36,-40,72,80);x.restore();}x.globalAlpha=1;},[1.06,1.0,0,0],'cut'],
 [W(26),(t,l)=>{bgDark(t);x.save();x.translate(540,860);x.beginPath();x.arc(0,0,560,0,7);x.fillStyle=P.fig;x.fill();for(let g=0;g<3;g++){x.save();x.translate([-170,120,-30][g],[-80,40,200][g]);x.rotate(t*(g%2?-0.6:0.5));x.fillStyle='#4d5265';for(let k=0;k<8;k++){x.rotate(Math.PI/4);x.fillRect(-18,-130,36,40);}x.beginPath();x.arc(0,0,100,0,7);x.fill();x.restore();}x.restore();},[0.9,1.05,0,0],'zoom'],
 [W(28),(t,l)=>{bgDark(t);x.save();x.translate(540,860);x.beginPath();x.arc(0,0,560,0,7);x.fillStyle=P.fig;x.fill();x.restore();const lvl=lerp(0.6,0.07,eo(l/0.8));const bl=lvl<0.12&&(t*3%1)<0.5;rr(300,760,440,200,30,'#1a1d28');x.strokeStyle=P.ink;x.lineWidth=12;x.strokeRect(300,760,440,200);rr(742,820,26,80,8,P.ink);x.fillStyle=lvl<0.2?(bl?'#5a2a2a':P.red):'#9aa1b8';x.fillRect(318,778,404*lvl,164);},[1.05,1.1,0,0],'cut'],
 [W(31),(t,l)=>{bgDark(t);dust(t,25);fig(540,1080,1.1,{mood:'sad',sit:eo(l/0.5),slump:0.8},t);slam('ERSCHÖPFT',t,W(31),470,130);},[1.1,1.0,0,0],'whip'],
 [W(32),(t,l)=>{bgDark(t);dust(t,25);fig(540,1080,1.1,{mood:'flat',sit:1,slump:0.6,look:0.6},t);const px=lerp(-60,690,eo(l/0.9))+Math.sin(t*6)*20,py=lerp(400,900,eo(l/0.9))+Math.cos(t*5)*25;glow(px,py,lerp(60,180,l),0.9);},[1.05,1.0,0,0],'zoom'],
 [W(35),(t,l)=>{bgDark(t,prog(t,W(35),1.5)*0.6);const g=prog(t,W(35),1.4);glow(690,1010,lerp(180,620,g),0.9);fig(540,1080,1.1,{col:mixc(P.fig,'#a39a92',g*0.6),mood:g>0.6?'soft':'flat',sit:1,slump:lerp(0.6,0.2,g),armR:0.9,look:0.4},t);},[1.0,1.08,0,0],'cut'],
 [W(37),(t,l)=>{bgDark(t,0.6);glow(640,1000,560,0.7);const a=eo(l/0.7);fig(lerp(1250,780,a),1080,1.05,{col:P.friend1,mood:'soft',walk:a<0.98?1:0},t);fig(440,1080,1.1,{col:mixc(P.fig,'#a39a92',0.6),mood:'soft',sit:1,slump:0.2},t);},[1.1,1.0,0,0],'whip'],
 [W(40),(t,l)=>{bgDark(t,0.6);glow(620,1000,560,0.75);fig(720,1080,1.05,{col:P.friend1,mood:'soft',sit:eo(l/0.4),armL:lerp(0,2.4,eo((l-0.3)/0.4))},t);fig(440,1080,1.1,{col:mixc(P.fig,'#a39a92',0.6),mood:'soft',sit:1,slump:lerp(0.2,0,l)},t);},[1.0,1.15,0,-60],'cut'],
 [W(42),(t,l)=>{bgDark(t,0.7);glow(580,980,700,0.8);fig(700,1080,1.0,{col:P.friend1,mood:'soft',sit:1,armL:2.4},t);fig(440,1080,1.05,{col:mixc(P.fig,'#b3a597',0.8),mood:'soft',sit:1,look:0.5},t);},[1.15,1.0,0,0],'zoom'],
 [W(43),(t,l)=>{bgDark(t,0.5);phone(540,660,0.95,()=>{T('Teilen mit…',0,-240,34,'#dfe3f0',800);['🩶','🫂','🌙'].forEach((q,i)=>{const s=cl((t-W(43)-0.2-i*0.2)/0.25);x.globalAlpha=s;rr(-120,-150+i*150,240,110,30,'rgba(255,255,255,0.10)');T(q+'  Freund/in',0,-95+i*150,34,'#dfe3f0',800);x.globalAlpha=1;});});
   for(let i=0;i<5;i++){const k=((t-W(43))*0.5+i/5)%1;heart(540+Math.sin(i*2+t)*200,620-k*500,0.4,`rgba(185,160,170,${1-k})`);}},[1.0,1.1,0,0],'whip'],
 [W(46),(t,l)=>{bgDark(t,0.5);glow(540,980,420,0.5);fig(540,1080,0.9,{col:mixc(P.fig,'#b3a597',0.8),mood:'soft',armR:lerp(0,2.6,eo(l/0.4))+Math.sin(t*8)*0.25*cl(l*3)},t);},[1.1,1.0,0,0],'cut'],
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
  if(t>=W(37)-0.2){x.globalAlpha=prog(t,W(37)-0.2,0.5);rr(90,1590,900,120,30,'rgba(0,0,0,0.6)');T('Hilfe rund um die Uhr: Telefonseelsorge',540,1628,32,'#e6e9f2',800);T('0800 111 0 111 · kostenlos & anonym',540,1672,32,P.warm,900);x.globalAlpha=1;}
  caption(t);T('KOPFSACHE',540,1790,26,'rgba(255,255,255,0.4)',800);}
