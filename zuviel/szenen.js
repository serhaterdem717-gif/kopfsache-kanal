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
// ---------- Shots „Zu viel“
const ME='#9a8fb0',DK='#2b3043',WA1='#a39a92',WA2='#9a8a86';
function tall(X,Y,s,t,o={}){fig(X,Y,s,Object.assign({col:DK,mood:'flat',armL:0,armR:0},o),t);}
function crowd(t,k=0){[[140,1.25],[330,1.4],[750,1.4],[940,1.25]].forEach(([X,s],i)=>tall(X,1180,s,t,{look:X<540?0.6:-0.6,armL:k?0.9:0,armR:k?0.9:0}));}
function talkFx(X,Y,t,a=1){x.globalAlpha=a;['!','♪','?','!'].forEach((q,i)=>{const k=((t*1.2+i/4)%1);T(q,X+Math.cos(i*1.6)*(80+k*120),Y-60-k*160,60,'#d6cfe6');});x.globalAlpha=1;}
function slider(X,Y,v){rr(X-300,Y-14,600,28,14,'#2e3448');rr(X-300,Y-14,600*v,28,14,P.acc);x.beginPath();x.arc(X-300+600*v,Y,30,0,7);x.fillStyle='#e9ecf5';x.fill();T('🔊',X-360,Y,44,'#fff');}
const SH=[
 [0.0,(t,l)=>{bgDark(t);dust(t,25);fig(540,1150,1.15,{col:ME,mood:'soft',armL:2.4+Math.sin(t*6)*0.3,armR:2.5+Math.cos(t*6)*0.3},t);talkFx(540,880,t);},[1.1,1.0,0,0],'cut'],
 [W(2),(t,l)=>{bgDark(t);fig(540,1300,2.1,{col:ME,mood:'soft',armL:2.2+Math.sin(t*7)*0.3,armR:2.3},t);talkFx(540,820,t);},[1.0,1.1,0,-60],'zoom'],
 [W(5),(t,l)=>{bgDark(t);crowd(t,1);fig(540,1180,0.95,{col:ME,mood:'soft',armL:2.2,armR:2.2},t);},[1.25,1.0,0,0],'zoom'],
 [W(10),(t,l)=>{bgDark(t);crowd(t,1);fig(540,1180,0.95,{col:ME,mood:'flat',armL:lerp(2.2,0.4,eo(l/0.4)),armR:lerp(2.2,0.4,eo(l/0.4))},t);[[200,640,-1],[880,640,1]].forEach(([X,Y,d],i)=>{const s=back(cl((l-0.1-i*0.15)/0.3));x.save();x.translate(X,Y);x.scale(s,s);speech(0,0,300,110,'ZU VIEL!',48,'#3a4058','#e9ecf5',d);x.restore();});},[1.0,1.08,0,0],'cut'],
 [W(12),(t,l)=>{bgDark(t);const v=lerp(0.95,0.25,eo(l/0.9));slider(560,560,v);fig(540,1180,1.1,{col:ME,mood:'flat'},t);talkFx(540,880,t,v);},[1.05,1.0,0,0],'whip'],
 [W(15),(t,l)=>{bgDark(t);fig(540,1300,2.0,{col:ME,mood:'flat',armR:lerp(0,2.9,eo(l/0.35))},t);},[1.0,1.08,0,-60],'cut'],
 [W(18),(t,l)=>{bgDark(t);crowd(t);fig(540,1180,lerp(0.95,0.45,eo(l/0.7)),{col:ME,mood:'sad'},t);slam('KLEINER',t,W(18)+0.05,520,120,'#9aa1b8');},[1.0,1.06,0,0],'zoom'],
 [W(19),(t,l)=>{bgDark(t);crowd(t);x.globalAlpha=lerp(1,0.25,eo(l/0.9));fig(540,1180,0.45,{col:mixc(ME,'#5a5f70',l),mood:'sad'},t);x.globalAlpha=1;},[1.0,1.15,0,40],'cut'],
 [W(21),(t,l)=>{bgDark(t,0.4);const k=eo(l/0.5);rr(380,560,320,620,8,'#1a1d28');x.save();x.beginPath();x.rect(380,560,320,620);x.clip();const g=x.createLinearGradient(380,0,700,0);g.addColorStop(0,'rgba(220,190,150,0.8)');g.addColorStop(1,'rgba(220,190,150,0.3)');x.fillStyle=g;x.fillRect(380,560,320*k,620);x.restore();x.fillStyle='#2c3246';x.fillRect(380+320*k-12,560,24,620);
   const gl=x.createRadialGradient(540,900,10,540,900,700);gl.addColorStop(0,`rgba(220,190,150,${0.35*k})`);gl.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gl;x.fillRect(0,0,1080,1920);fig(540,1300,0.5,{col:ME,mood:'flat',look:0},t);},[1.1,1.0,0,0],'whip'],
 [W(23),(t,l)=>{bgDark(t,0.6);glowS(540,950,600,0.45);fig(300,1150,1.0,{col:WA1,mood:'soft',sit:1,look:0.7},t);fig(780,1150,1.0,{col:WA2,mood:'soft',sit:1,look:-0.7},t);fig(540,1180,0.85,{col:ME,mood:'flat'},t);},[1.12,1.0,0,0],'zoom'],
 [W(25),(t,l)=>{bgDark(t,0.6);glowS(540,950,600,0.45);fig(300,1150,1.0,{col:WA1,mood:'soft',sit:1,look:0.7},t);fig(780,1150,1.0,{col:WA2,mood:'soft',sit:1,look:-0.7},t);fig(540,1180,0.85,{col:ME,mood:'flat'},t);
   const a=t-W(27);if(a>-0.6){const sh=Math.max(0,(a-0.25))*1.6;x.save();x.translate(540,560);for(let i=0;i<7;i++){x.save();x.translate((i-3)*95+(i-3)*sh*80,sh*sh*(200+i*30));x.rotate(sh*(i-3)*0.4);x.globalAlpha=1-cl(sh);T('ZU VIEL'[i],0,0,130,'#9aa1b8');x.restore();}x.restore();x.globalAlpha=1;
     if(a>0.1){const k=eo((a-0.1)/0.15);x.strokeStyle=P.red;x.lineWidth=14;x.beginPath();x.moveTo(230,560);x.lineTo(lerp(230,850,k),560);x.stroke();}}},[1.0,1.06,0,0],'cut'],
 [W(29),(t,l)=>{bgDark(t,0.7);glowS(540,950,650,0.5);fig(330,1150,1.05,{col:WA1,mood:'soft',sit:1,look:0.8,armR:1.4},t);fig(700,1180,0.95,{col:ME,mood:'flat',look:-0.5},t);if(t>W(31)-0.2){const s=back(cl((t-W(31)+0.2)/0.3));x.save();x.translate(400,700);x.scale(s,s);speech(0,0,460,130,'Erzähl weiter!',50,'#e9ecf5','#1a1d28',1);x.restore();}},[1.1,1.0,0,0],'whip'],
 [W(31)+0.3,(t,l)=>{bgDark(t,0.7);const g=eo(l/0.8);glowS(540,950,700,0.55);fig(250,1150,0.9,{col:WA1,mood:'soft',sit:1,look:0.8},t);fig(830,1150,0.9,{col:WA2,mood:'soft',sit:1,look:-0.8},t);fig(540,1150,lerp(0.9,1.15,g),{col:mixc(ME,'#b4a4c4',g),mood:'soft',armL:lerp(0.3,2.4,g)+Math.sin(t*6)*0.3*g,armR:lerp(0.3,2.5,g)},t);talkFx(540,860,t,g);},[1.0,1.08,0,0],'zoom'],
 [W(33),(t,l)=>{bgDark(t,0.5);phone(540,700,0.95,()=>{T('Teilen mit…',0,-240,34,'#dfe3f0',800);['🫶  Beste Freundin','💬  Freund','🌙  Gruppe'].forEach((q,i)=>{const s=cl((t-W(33)-0.1-i*0.15)/0.2);x.globalAlpha=s;rr(-140,-150+i*150,280,110,30,'rgba(255,255,255,0.10)');T(q,0,-95+i*150,30,'#dfe3f0',800);x.globalAlpha=1;});});},[1.0,1.08,0,0],'whip'],
 [W(38),(t,l)=>{bgDark(t,0.5);dust(t,25);glowS(540,950,500,0.35);fig(540,1150,1.15,{col:ME,mood:'soft',armL:2.4+Math.sin(t*6)*0.3,armR:2.5+Math.cos(t*6)*0.3},t);talkFx(540,880,t);},[1.0,1.1,0,0],'cut'],
];
function glowS(X,Y,R,a){const g=x.createRadialGradient(X,Y,2,X,Y,R);g.addColorStop(0,`rgba(217,180,138,${a*0.6})`);g.addColorStop(1,'rgba(217,180,138,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);}
function overlay(t){progress(t);hookLine(['DU BIST NICHT','ZU VIEL…'],t,W(5)-0.05,250);
  if(t>W(5)&&t<W(29)){const a=cl((t-W(5))/0.3);x.globalAlpha=a;rr(190,60,700,70,35,'rgba(8,9,14,0.7)');T('…und woran du die Richtigen erkennst 👇',540,96,28,P.acc,800);x.globalAlpha=1;}}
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
