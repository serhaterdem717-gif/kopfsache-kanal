// "Papas Hand": Weltpositionen -> Schritte rutschen nicht, weil die Schrittphase aus dem gelaufenen Weg kommt.
const ENDE=22,STOPP=13.2,AUF=15;
const vP=t=>K(t,[0,175],[1.05,175],[1.3,60],[1.8,60],[2.1,175],[3.5,175],[4.4,250],[9.4,240],[10.8,130],[12.2,85],[12.9,0],[17.3,0],[17.9,105],[18.5,105],[18.7,20],[19.4,20],[19.9,105]);
const luecke=t=>K(t,[0,190],[3.4,190],[4.9,470],[7,470],[10.9,520])+(t>10.9?430*cl((t-10.9)/2.1)*(2-1*cl((t-10.9)/2.1))-0:0)+(t>AUF?-600*ez((t-AUF)/1.35):0);
const sP=t=>K(t,[9,.85],[12,.8]),sK=t=>K(t,[3.4,.42],[4.6,.56],[7,.62],[7.9,.8],[10.8,.84],[11.6,.9]);
const AK=t=>K(t,[3.4,80],[3.9,125],[6.4,110],[7.2,85],[14.9,85],[15.05,160],[16.3,160],[16.6,85]);
const N=ENDE*120+2,PX=[0],KX=[190],PP=[.1],KP=[.3];
for(let i=1;i<N;i++){const t=i/120;PX[i]=PX[i-1]+vP(t)/120;KX[i]=PX[i]+luecke(t);PP[i]=PP[i-1]+abs(PX[i]-PX[i-1])/(340*sP(t));KP[i]=KP[i-1]+abs(KX[i]-KX[i-1])/(4*AK(t)*sK(t))}
const an=(a,t)=>a[cl(Math.round(t*120),0,N-1)],puls=(t,a,b,r=.18)=>ez((t-a)/r)*(1-ez((t-b)/r));
function papa(t){const st=puls(t,1.15,1.75),alt=K(t,[9,0],[12,1]),f={...F0,art:'papa',haar:'#5b3a26',x:an(PX,t),s:sP(t),ph:an(PP,t),geh:cl(vP(t)/90),grau:K(t,[5.5,0],[9.5,.45],[12,1]),lean:mix(.03,.27,alt),kt:mix(0,-.1,alt),A:mix(85,78,alt)};
 const w=puls(t,7.7,9.45,.25),trau=K(t,[9.5,0],[10.4,1],[15.9,1],[16.6,0]);
 f.py=K(t,[0,.9],[3.6,.9],[4.1,0],[9.8,0],[10.6,.9],[14.6,.7],[15.4,0],[17.2,0]);f.mk=mix(.8,-.55,trau);f.mo=max(w*.6,st*.45,puls(t,4,6.2)*.45);f.mb=1+.2*w;f.bi=mix(8,24,trau)+st*18;f.ba=mix(6,-8,trau)+st*18;f.auf=mix(1,.7,trau)+st*.35;f.ky=trau*10;
 if(w>.01)f.fern=[mix(20,205,w)+sin(t*13)*42*w,mix(285,-120,w)];
 const sto=ez((t-10.85)/.05);f.stock=sto;if(sto>.5)f.fern=[128+cos(f.ph*2*PI)*26*f.geh,238];
 const ber=puls(t,16.35,17.3,.2);f.auf+=ber*.4;f.bi+=ber*16;f.ba+=ber*16;if(t>16.7){f.mk=K(t,[16.7,-.2],[17.5,1]);f.tr=ez((t-17.2)/.5);f.py=K(t,[16.7,0],[17.3,-.15])}
 const s2=puls(t,18.55,19.15);f.hock=s2*48;f.lean+=s2*.22;f.auf+=s2*.4;f.mo=max(f.mo,s2*.5);if(t>19.3){f.auf=mix(f.auf,.06,ez((t-20.1)/.3));f.mo=.4*ez((t-19.4)/.4)}
 if(t>12.7&&t<16.3){f.ky+=sin(t*4)*7;f.lean+=sin(t*4)*.015}return f}
function kind(t){const v=abs(an(KX,t+.02)-an(KX,t-.02))/.04,s=sK(t),st=puls(t,1.1,1.65,.14),zur=t>=14.25&&t<16.75,f={...F0,x:an(KX,t),s,hs:K(t,[3.4,1.4],[7,1.25],[8,1.1],[11.5,1]),ph:an(KP,t),geh:cl(v/90),A:AK(t),d:zur?-1:1};
 f.lauf=max(puls(t,3.7,6.6,.4),puls(t,15.02,16.2,.2));f.lean=.04+f.lauf*.16+st*.62;f.hock=st*40;f.mk=.9;f.mo=max(st*.7,puls(t,2,6.7,.3)*.75);f.bi=8+st*22;f.ba=8+st*22;f.auf=1+st*.4;if(t<3.4){f.px=K(t,[1.7,.7],[2,-.5],[3,-.5],[3.4,.7]);f.py=K(t,[1.7,.2],[2,-.9],[3,-.9],[3.4,0])}
 if(f.lauf>.1&&t<8)f.fern=[70+sin(t*9)*40,mix(200,-150,f.lauf)];
 const teen=puls(t,7.1,11,.35);if(teen>.02){f.handy=cl(teen*1.2);f.far=teen;f.py=teen;f.mk=mix(f.mk,.05,teen);f.mo=0;f.auf=mix(1,.62,teen);f.kt=.13*teen;f.ba=mix(8,2,teen);f.nah=[mix(60,118,teen),mix(280,95,teen)]}
 if(t>=11.1){f.mk=K(t,[11.1,.1],[13.4,.1],[14.2,-.4]);f.mo=0;f.py=K(t,[13.3,0],[13.55,.8],[14.1,.8],[14.2,0]);f.kt=K(t,[13.3,0],[13.55,.14],[14.1,.14],[14.2,0]);const h=puls(t,13.3,14.1,.2);if(h>.01)f.nah=[mix(20,105,h),mix(285,120,h)]}
 if(zur){const sc=puls(t,14.3,15.9,.12);f.auf=1+.42*sc;f.bi=8+26*sc;f.ba=6+22*sc;f.mo=sc*.75;f.mk=mix(-.3,.8,ez((t-16.2)/.3))}
 if(t>=16.75){const s2=puls(t,18.65,19.2);f.px=K(t,[16.75,.2],[17.1,-.75],[21,-.75]);f.mk=.85;f.auf=1+s2*.4;f.bi=8+s2*24;f.ba=6+s2*20;f.mo=s2*.6;f.lean=-.02-s2*.12;f.tr=0;if(t>19.6)f.mo=.35}return f}
const S=[[0,'nah'],[3.75,'weit'],[9.55,'pg'],[10.85,'weit'],[13.25,'kg'],[14.62,'pg2'],[15.05,'lauf'],[16.55,'ende']];
function kamera(t,p,k){let n='nah',a=0;for(const s of S)if(t>=s[0]){n=s[1];a=s[0]}const u=t-a,m=(p.x+k.x)/2;
 if(n==='nah'){const z=1.27+u*.03;return[m,-480/z,z]}
 if(n==='pg'){const z=1.75+u*.12;return[p.x+90,-590,z]}
 if(n==='kg'){const z=1.6+u*.1;return[k.x+(t>14.25?-60:60),-640,z]}
 if(n==='pg2')return[p.x+60,-430,1.35];
 if(n==='ende'){const z=K(t,[16.55,1.34],[19,1.28],[22,1.2]);return[m,-480/z,z]}
 const z=min(1.12,800/(abs(k.x-p.x)+240));return[m,-480/z,z]}
function baum(x,i,t,far){const h=430+rnd(i)*170,voll=K(t,[9.8,1],[12.2,.0]),c=KF(t,[0,'#f2a9bd'],[3.4,'#f2a9bd'],[4.8,'#5fa35a'],[7.6,'#5fa35a'],[9.4,'#e08a35'],[12,'#b85a2a']);linie([x,8,x+6,-h],34,far);linie([x+4,-h*.6,x-90,-h*.92],16,far);linie([x+4,-h*.68,x+96,-h*1.02],16,far);
 if(voll>.02)for(let q=0;q<7;q++){const a=q/7*2*PI+i,r=q?105:0;X.fillStyle=q%2?c:farbe(c,'#ffffff',.13);X.beginPath();X.arc(x+cos(a)*r+sin(t*1.3+i)*5,-h-50+sin(a)*r*.75,(105+rnd(i*7+q)*30)*sqrt(voll),0,7);X.fill()}
 const sn=K(t,[12.2,0],[13,1]);if(sn>0){X.globalAlpha=sn;linie([x-88,-h*.92-8,x-20,-h*.69-6],8,'#fff');linie([x+94,-h*1.02-8,x+24,-h*.76-6],8,'#fff');X.globalAlpha=1}}
function draw(t){const p=papa(t),k=kind(t),halt=t<3.55||t>16.95;let hold=null;
 if(halt||t<3.8||t>16.6){hold=haltPunkt(p,k);const w=t<10?1-ez((t-3.5)/.28):ez((t-16.6)/.35);for(const f of[p,k]){const g=gelenke(f),frei=[g.W[0]+20*f.s*f.d,g.W[1]+285*f.s];if(w>.01)f[f===p?'nah':'fern']={welt:[mix(frei[0],hold[0],w),mix(frei[1],hold[1],w)]}}if(t>10&&k.fern){k.nah=null}}
 let[cx,cy,z]=kamera(t,p,k);const T=(q=1)=>X.setTransform(z,0,0,z,540-cx*z*q,1000-cy*z);
 X.setTransform(1,0,0,1,0,0);const warm=K(t,[15,0],[17.5,1]);let o=KF(t,[0,'#7cc3e8'],[4,'#4fb0ea'],[8,'#5a9fd0'],[9.5,'#c9774a'],[12,'#5d6b8c'],[14.8,'#46536f'],[17.5,'#e98f5c']),u=KF(t,[0,'#fde3d6'],[4,'#d9f1f7'],[8,'#ffe2a8'],[9.5,'#ffc98a'],[12,'#aab4c8'],[14.8,'#93a0b8'],[17.5,'#ffe0a3']);
 const g=X.createLinearGradient(0,0,0,1480);g.addColorStop(0,o);g.addColorStop(1,u);X.fillStyle=g;X.fillRect(0,0,W,H);
 const so=K(t,[0,1],[10,1],[12,.12],[15,.12],[17.5,1]),sy=K(t,[0,760],[5,560],[11,900],[15,1250],[18,960]);const sg=X.createRadialGradient(760,sy,40,760,sy,560);sg.addColorStop(0,`rgba(255,244,205,${.95*so})`);sg.addColorStop(.17,`rgba(255,236,180,${.55*so})`);sg.addColorStop(1,'rgba(255,230,170,0)');X.fillStyle=sg;X.fillRect(0,0,W,H);
 const schnee=K(t,[11.6,0],[13,1]);const bodenY=1000-cy*z;
 for(const[q,h,c1]of[[.12,330,.45],[.28,200,.25]]){X.fillStyle=farbe(KF(t,[0,'#8dbb7c'],[5,'#6fa866'],[9.5,'#b98a4a'],[12,'#8c94a8']),u,c1);X.beginPath();X.moveTo(0,H);for(let x=0;x<=1080;x+=20){const wx=x+cx*q*z;X.lineTo(x,bodenY-(h*.6+h*.4*sin(wx*.0042+q*9)+30*sin(wx*.011))*(.6+.4*z))}X.lineTo(1080,H);X.fill()}
 T();const l=cx-540/z-500,r=cx+540/z+500,dunkel=KF(t,[0,'#6e4c38'],[12,'#4a4452'],[17.5,'#6b4a44']);for(let i=floor(l/560);i<=r/560;i++)baum(i*560+rnd(i+50)*180+280,i+100,t,dunkel);
 const gras=farbe(KF(t,[0,'#79b765'],[5,'#5f9f55'],[9.5,'#b07a3c'],[12,'#a08a70']),'#f1f5fb',schnee),weg=farbe(KF(t,[0,'#e3c79b'],[9.5,'#d3a673'],[12,'#b7a693']),'#dde5f0',schnee);
 X.fillStyle=gras;X.fillRect(l,-26,r-l,1600);X.fillStyle=weg;X.fillRect(l,-6,r-l,120);X.fillStyle='rgba(0,0,0,.08)';X.fillRect(l,108,r-l,10);
 for(let i=floor(l/46);i<=r/46;i++){const x=i*46+rnd(i)*30,y=150+rnd(i+7)*420;linie([x,y,x+5,y-16-rnd(i)*14],5,schnee>.5?'rgba(150,165,190,.35)':'rgba(30,60,20,.22)');if(rnd(i+3)>.72){X.fillStyle=t<8.5?(rnd(i)>.5?'#fff':'#ffd75e'):'rgba(190,90,40,.55)';X.globalAlpha=1-schnee;X.beginPath();X.arc(x+5,y-22,8,0,7);X.fill();X.globalAlpha=1}}
 if(warm>0){X.globalAlpha=warm*.28;X.fillStyle='#ffb765';X.fillRect(l,-26,r-l,1600);X.globalAlpha=1}
 // Papa hinten, Kind vorn; Fußspuren im Schnee
 figur(p,t);figur(k,t);
 if(hold&&(t<3.5||t>16.95)){X.fillStyle=WH;X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.arc(hold[0],hold[1],20*max(.62,k.s),0,7);X.fill();X.stroke()}
 X.setTransform(1,0,0,1,0,0);
 for(let i=0;i<70;i++){const bl=t<4.4?K(t,[3.2,1],[4.4,0])*(i<26):t<11.9?puls(t,8.6,11.4,.7)*(i<34):schnee*K(t,[17,1],[22,.55]);if(bl<.03)continue;const sp=t>11.9?190+rnd(i)*150:130+rnd(i)*120,y=(rnd(i+20)*2000+t*sp)%2000-40,x=((rnd(i+90)*1300-cx*(.35+.3*rnd(i))*z+sin(t*1.6+i)*46)%1300+1300)%1300-110;X.globalAlpha=bl*.9;X.save();X.translate(x,y);if(t>11.9){X.fillStyle='#fff';X.beginPath();X.arc(0,0,5+rnd(i)*8,0,7);X.fill()}else{X.rotate(t*2+i);X.fillStyle=t<5?'#ffd3df':['#d9782c','#c2502a','#eab04a'][i%3];X.beginPath();X.ellipse(0,0,15,8,0,0,7);X.fill()}X.restore();X.globalAlpha=1}
 const kalt=puls(t,13.2,15,.15);if(kalt>.01){const v=X.createRadialGradient(540,900,350,540,900,1200);v.addColorStop(0,'rgba(15,22,45,0)');v.addColorStop(1,`rgba(15,22,45,${.7*kalt})`);X.fillStyle=v;X.fillRect(0,0,W,H)}
 const blitz=t>AUF+.05?exp(-(t-AUF-.05)*5)*.55:0;if(blitz>.01){X.fillStyle=`rgba(255,240,205,${blitz})`;X.fillRect(0,0,W,H)}
 const text=(s,y,g,al,f=WH)=>{if(al<.01)return;X.globalAlpha=al;X.font=g+'px Oswald';X.textAlign='center';X.lineJoin='round';X.lineWidth=g*.2;X.strokeStyle='rgba(12,16,26,.92)';X.strokeText(s,540,y);X.fillStyle=f;X.fillText(s,540,y);X.globalAlpha=1};
 const a1=1-ez((t-3.2)/.3);text('ER GING IMMER LANGSAMER.',330,82,a1);text('FÜR DICH.',476,132,a1,GOLD);
 for(const[a,b,s]of[[3.9,6.7,'DU BIST 9'],[7.3,9.4,'DU BIST 16'],[11,12.9,'DU BIST 34']])text(s,340,110,puls(t,a,b,.2));
 const e=ez((t-19.7)/.35);text('JETZT BIST DU DRAN.',340,118,e,GOLD)}
