// Figuren-Baukasten: Gelenke, Gesicht, Haare. Maße gelten für Größe s=1, Boden = y 0, d = Blickrichtung (1 rechts, -1 links).
const X=document.getElementById('c').getContext('2d'),W=1080,H=1920,WH='#f7f4ec',INK='#10141d',GOLD='#f3bb4d',PI=Math.PI,{sin,cos,abs,min,max,hypot,sqrt,exp,floor}=Math;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ez=x=>{x=cl(x);return x*x*(3-2*x)},rnd=i=>{const v=sin(i*127.1+11.7)*43758.5453;return v-floor(v)};
const K=(t,...p)=>{if(t<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(t<p[i][0])return mix(p[i-1][1],p[i][1],ez((t-p[i-1][0])/(p[i][0]-p[i-1][0])));return p[p.length-1][1]};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),farbe=(a,b,k)=>{const p=hex(a),q=hex(b);return '#'+p.map((v,i)=>Math.round(mix(v,q[i],k)).toString(16).padStart(2,'0')).join('')};
const KF=(t,...p)=>{if(t<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(t<p[i][0])return farbe(p[i-1][1],p[i][1],ez((t-p[i-1][0])/(p[i][0]-p[i-1][0])));return p[p.length-1][1]};
function linie(p,w,c){X.strokeStyle=c;X.lineWidth=w;X.lineCap=X.lineJoin='round';X.beginPath();X.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)X.lineTo(p[i],p[i+1]);X.stroke()}
function glied(ax,ay,bx,by,l,wahl,w=32){let D=hypot(bx-ax,by-ay)||1;const m=2*l-2;if(D>m){bx=ax+(bx-ax)*m/D;by=ay+(by-ay)*m/D;D=m}const h=sqrt(max(0,l*l-D*D/4)),ox=(by-ay)/D*h,oy=-(bx-ax)/D*h,mx0=(ax+bx)/2,my0=(ay+by)/2,k=wahl(ox,oy)>=wahl(-ox,-oy)?1:-1,mx=mx0+ox*k,my=my0+oy*k;
 for(const[e,c]of[[w+12,INK],[w,WH]]){X.strokeStyle=c;X.lineWidth=e;X.lineCap=X.lineJoin='round';X.beginPath();X.moveTo(ax,ay);X.lineTo(mx+(ax-mx)*.12,my+(ay-my)*.12);X.quadraticCurveTo(mx,my,mx+(bx-mx)*.12,my+(by-my)*.12);X.lineTo(bx,by);X.stroke()}return[bx,by]}
const hand=(x,y)=>{X.fillStyle=WH;X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.arc(x,y,23,0,7);X.fill();X.stroke()};
const F0={x:0,y:0,s:1,hs:1,d:1,ph:0,A:85,geh:1,lauf:0,hock:0,lean:0,kt:0,ky:0,bi:6,ba:4,auf:1,px:.8,py:0,mk:.5,mo:0,mb:1,tr:0,nah:null,fern:null,stock:0,handy:0,far:0,grau:0,art:'kind',haar:'#4a2f22'};
function fuss(p,A,lift){p=p-floor(p);if(p<.5)return[mix(A,-A,p*2),0];const q=(p-.5)*2;return[mix(-A,A,ez(q)),sin(q*PI)*lift]}
// Gelenkpunkte in Welt-Koordinaten (für "Hand halten")
function gelenke(f){const wipp=abs(sin(f.ph*2*PI))*(10+f.lauf*26)*f.geh,hy=-340+f.hock-wipp+8*f.geh,hx=0,nx=sin(f.lean)*265*f.d,ny=hy-cos(f.lean)*265;return{hx,hy,nx,ny,sx:nx,sy:ny+36,W:[f.x+nx*f.s,f.y+(ny+36)*f.s]}}
function haltPunkt(a,b){const A=gelenke(a).W,B=gelenke(b).W,ra=330*a.s,rb=330*b.s,L=hypot(A[0]-B[0],A[1]-B[1]),R=.93*(ra+rb),k=ra/(ra+rb);return[mix(A[0],B[0],k),mix(A[1],B[1],k)+.25*sqrt(max(0,R*R-L*L))]}
function figur(f,t){const g=gelenke(f),d=f.d;X.save();X.translate(f.x,f.y);X.scale(f.s,f.s);
 const loc=p=>p.welt?[(p.welt[0]-f.x)/f.s,(p.welt[1]-f.y)/f.s]:[g.sx+p[0]*d,g.sy+p[1]];
 const arm=(p,ph)=>{const sw=cos(ph*2*PI)*(95+f.lauf*60)*f.geh,z=p?loc(p):[g.sx+(sw+12)*d,g.sy+288-abs(sw)*.18-f.lauf*110];return glied(g.sx,g.sy,z[0],z[1],165,(ox,oy)=>z[1]<g.sy-20?oy+ox*d*.6:oy-ox*d*1.1,30)};
 const bein=ph=>{const[a,l]=fuss(ph,f.A*(.25+.75*f.geh)*(f.geh>.02?1:0),46+f.lauf*110),fx=a*f.geh*d+(1-f.geh)*(ph===f.ph?-38:38),e=glied(g.hx,g.hy,fx,-14-l*f.geh,180,ox=>ox*d,34);for(const[w,c]of[[40,INK],[28,WH]])linie([e[0],e[1],e[0]+36*d,e[1]+1],w,c)};
 X.fillStyle='rgba(20,20,40,.22)';X.beginPath();X.ellipse(0,8,150,17,0,0,7);X.fill();
 bein(f.ph+.5);const hf=arm(f.fern,f.ph);if(f.stock>.02){X.globalAlpha=f.stock;linie([hf[0]-34*d,hf[1]-8,hf[0]+4*d,hf[1]-14,hf[0]+26*d,-4],24,INK);linie([hf[0]-34*d,hf[1]-8,hf[0]+4*d,hf[1]-14,hf[0]+26*d,-4],13,'#8a5a34');X.globalAlpha=1}hand(...hf);
 bein(f.ph);for(const[w,c]of[[54,INK],[42,WH]]){X.strokeStyle=c;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(g.hx,g.hy);X.quadraticCurveTo(-sin(f.lean)*70*d,(g.hy+g.ny)/2,g.nx,g.ny);X.stroke()}
 const kx=g.nx+(sin(f.lean)*50+sin(f.kt)*85)*d,ky=g.ny-70-60*f.hs+f.ky;linie([g.nx,g.ny,kx,ky+60],34,WH);
 if(f.art==='kind'){const w=sin(t*7)*14*f.geh;for(const[b,c]of[[44,INK],[32,'#e2483f']]){linie([g.nx-34,g.ny+2,g.nx+34,g.ny+2],b,c);linie([g.nx-20*d,g.ny+6,g.nx-(78+f.lauf*40)*d,g.ny+44-f.lauf*40+w,g.nx-(120+f.lauf*70)*d,g.ny+(84-f.lauf*90)-w],b-8,c)}}
 kopf(kx,ky,f,t);
 const hn=arm(f.nah,f.ph+.5);if(f.handy>.02){X.save();X.translate(hn[0]+8*d,hn[1]-26);X.rotate(-.35*d);X.scale(f.handy,f.handy);X.fillStyle='rgba(120,200,255,.25)';X.beginPath();X.arc(-20*d,-20,95,0,7);X.fill();X.fillStyle='#1b2333';X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.roundRect(-24,-52,48,88,10);X.fill();X.stroke();X.fillStyle='#8fd6ff';X.fillRect(-16,-42,32,66);X.restore()}hand(...hn);X.restore()}
function kopf(x,y,p,t){const d=p.d;X.save();X.translate(x,y);X.rotate(p.kt*d);X.scale(p.hs,p.hs);const haar=farbe(p.haar,'#d9dce2',p.grau);
 X.fillStyle=WH;X.strokeStyle=INK;X.lineWidth=8;X.beginPath();X.arc(0,0,132,0,7);X.fill();X.stroke();
 X.fillStyle=haar;X.lineWidth=7;
 if(p.art==='papa'){X.beginPath();X.arc(0,0,134,PI*1.02,PI*1.98);X.quadraticCurveTo(60*d,-92,-10*d,-84);X.quadraticCurveTo(-80*d,-80,d>0?-134:134,-8);if(d<0){X.beginPath();X.arc(0,0,134,PI*1.02,PI*1.98);X.quadraticCurveTo(80,-80,10,-84);X.quadraticCurveTo(-60,-92,-134,-8)}X.closePath();X.fill();X.stroke()}
 else{X.beginPath();X.arc(0,0,134,PI*1.1,PI*1.9);X.quadraticCurveTo(70,-86,40,-72);X.lineTo(14,-96);X.lineTo(-20,-70);X.lineTo(-48,-96);X.quadraticCurveTo(-90,-80,-127,-41);X.closePath();X.fill();X.stroke();X.beginPath();X.moveTo(-24,-130);X.quadraticCurveTo(-30*d,-190,40*d,-182);X.quadraticCurveTo(10*d,-160,26,-130);X.fill();X.stroke();X.fillRect(-26,-136,52,12)}
 const bl=(t*.31+(p.art==='papa'?.35:.7))%1<.035&&p.auf>.4?.08:1,a=max(.04,p.auf*bl),gx=p.px*30*d,gy=p.py*12;
 for(const s of[-1,1]){const ex=s*42+gx,ey=-6+gy*.6;if(a<.2){X.strokeStyle=INK;X.lineWidth=9;X.lineCap='round';X.beginPath();X.arc(ex,ey+(p.mk>0?12:-8),22,p.mk>0?PI*1.12:PI*.12,p.mk>0?PI*1.88:PI*.88);X.stroke()}
  else{X.fillStyle='#fff';X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.ellipse(ex,ey,27,33*a,0,0,7);X.fill();X.stroke();X.save();X.clip();const pu=a>1.25?11:16;X.fillStyle=INK;X.beginPath();X.arc(ex+p.px*10*d,ey+gy*1.3,pu,0,7);X.fill();X.fillStyle='#fff';X.beginPath();X.arc(ex+p.px*10*d+5,ey+gy*1.3-6,5,0,7);X.fill();X.restore()}
  X.strokeStyle=farbe('#10141d','#8d929c',p.grau);X.lineWidth=11;X.lineCap='round';X.beginPath();X.moveTo(s*20+gx,-52-p.bi+gy*.4);X.quadraticCurveTo(s*44+gx,-62-(p.bi+p.ba)/2+gy*.4,s*68+gx,-50-p.ba+gy*.4);X.stroke();
  if(p.grau>.5){X.globalAlpha=(p.grau-.5)*1.1;X.lineWidth=5;X.strokeStyle='#9a958c';X.beginPath();X.arc(ex,ey+30,24,PI*.2,PI*.8);X.stroke();X.globalAlpha=1}}
 const mx=gx*1.05,my=66+gy*.6,w=38*p.mb;X.strokeStyle=INK;
 if(p.mo>.12){const o=p.mo*44;X.fillStyle='#4a1016';X.lineWidth=7;X.beginPath();X.moveTo(mx-w,my-p.mk*10);X.quadraticCurveTo(mx,my-(p.mk>.4?0:o*.75),mx+w,my-p.mk*10);X.quadraticCurveTo(mx+w*.7,my+o,mx,my+o);X.quadraticCurveTo(mx-w*.7,my+o,mx-w,my-p.mk*10);X.closePath();X.fill();X.stroke();X.save();X.clip();X.fillStyle='#ff7a78';X.beginPath();X.ellipse(mx,my+o+6,w*.65,o*.45,0,0,7);X.fill();X.restore()}
 else{X.lineWidth=9;X.beginPath();X.moveTo(mx-w,my-p.mk*12);X.quadraticCurveTo(mx,my+p.mk*30,mx+w,my-p.mk*12);X.stroke()}
 if(p.art==='papa'){X.fillStyle=haar;X.lineWidth=5;X.beginPath();X.moveTo(mx,my-30);X.quadraticCurveTo(mx+34,my-40,mx+56,my-10);X.quadraticCurveTo(mx+26,my-6,mx,my-16);X.quadraticCurveTo(mx-26,my-6,mx-56,my-10);X.quadraticCurveTo(mx-34,my-40,mx,my-30);X.fill();X.stroke()}
 if(p.mk>.5){X.globalAlpha=.45*cl((p.mk-.5)*3);X.fillStyle='#ff8d86';for(const s of[-1,1]){X.beginPath();X.ellipse(s*80+gx*.6,40,20,12,0,0,7);X.fill()}X.globalAlpha=1}
 if(p.tr>.02)for(const s of[-1,1]){const q=(t*.7+(s>0?.4:0))%1,yy=26+q*90;X.globalAlpha=p.tr*cl(q*6)*cl((1-q)*5);X.fillStyle='#5db7ff';X.beginPath();X.moveTo(s*48+gx,yy-20);X.quadraticCurveTo(s*48+gx+15,yy+4,s*48+gx,yy+13);X.quadraticCurveTo(s*48+gx-15,yy+4,s*48+gx,yy-20);X.fill();X.globalAlpha=1}
 if(p.far>.05){X.globalAlpha=cl(p.far);X.strokeStyle=INK;X.lineWidth=30;X.beginPath();X.arc(0,-4,142,PI*1.06,PI*1.94);X.stroke();X.strokeStyle=GOLD;X.lineWidth=18;X.stroke();X.fillStyle=GOLD;X.strokeStyle=INK;X.lineWidth=7;X.beginPath();X.roundRect(-112*d-27,-40,54,90,24);X.fill();X.stroke();X.globalAlpha=1}X.restore()}
