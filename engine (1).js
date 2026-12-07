/* the pool of letters that pulls itself from shape to shape, plus the render loop */
var cv=$('#c'),x=cv.getContext('2d');
var W,H,DPR=1,mg=8,gw=8,gs=10,P=[],SH={},cur='',AT={},SC={},STAG=1100,DUR=1900,CLIP=null,frozen=null,endT=0,frozenAt=0,bloom=null;

/* ---------- one pool of letters that pulls itself from shape to shape ---------- */
function newP(){var x0=rnd(0,W),y0=rnd(0,H);return {x:x0,y:y0,a:0,c:'#ff5c9a',ch:'0',fx:x0,fy:y0,fc:'#ff5c9a',fch:'0',fa:0,tx:x0,ty:y0,tc:'#ff5c9a',tch:'0',ta:0,t0:0,o:0,px:0,py:0,dur:1,st:0,k:null,cd:false}}
function snap(p){p.fx=p.x;p.fy=p.y;p.fc=p.c;p.fch=p.ch;p.fa=p.a}
function to(name,instant,keyed,dur){
  var tg=SH[name];if(!tg)return;cur=name;var now=performance.now(),mx=0;
  if(keyed){
    var byK={},kk={};P.forEach(function(p){if(p.k)byK[p.k]=p});
    tg.forEach(function(t){kk[t.k]=1;var p=byK[t.k];if(p){snap(p);p.tx=t.x;p.ty=t.y;p.tc=t.c;p.tch=t.ch;p.ta=t.hide?0:1;p.cd=t.cd}});
    P.forEach(function(p){if(!p.k||!kk[p.k]){snap(p);p.tx=p.x;p.ty=p.y;p.tc=p.c;p.tch=p.ch;p.ta=0}p.o=0;p.t0=now;p.px=0;p.py=0;p.dur=ms(dur||DUR);p.st=0;mx=Math.max(mx,p.dur)});
    endT=now+mx+80;frozen=null;return}
  while(P.length<tg.length)P.push(newP());
  var src=P.slice().sort(function(a,b){return a.x-b.x}),tgs=tg.slice().sort(function(a,b){return a.x-b.x}),n=tgs.length,used=new Set();
  for(var i=0;i<n;i++){var p=src[Math.floor(i*src.length/n)],t=tgs[i];used.add(p);snap(p);p.tx=t.x;p.ty=t.y;p.tc=t.c;p.tch=t.ch;p.ta=t.hide?0:1;p.o=t.o;p.k=t.k||null;p.cd=!!t.cd}
  src.forEach(function(p){if(!used.has(p)){snap(p);p.tx=p.x+rnd(-30,30);p.ty=p.y+rnd(10,H*.12);p.tc=p.c;p.tch=p.ch;p.ta=0;p.o=Math.random();p.k=null;p.cd=false}});
  P.forEach(function(p){p.t0=now;var dx=p.tx-p.fx,dy=p.ty-p.fy,k=rnd(-.18,.18);p.px=-dy*k;p.py=dx*k;p.dur=instant?1:ms(DUR);p.st=instant?0:ms(STAG);mx=Math.max(mx,p.st*p.o+p.dur)});
  endT=now+mx+80;frozen=null;
}
function glyph(ch,c){
  var k=ch+c,g=AT[k];if(!g){var w=Math.ceil(gw*DPR),h=Math.ceil(gs*DPR),cc=document.createElement('canvas');cc.width=w;cc.height=h;var t=cc.getContext('2d');t.font=(mg*DPR)+'px ui-monospace,Menlo,Consolas,monospace';t.textAlign='center';t.textBaseline='middle';t.fillStyle=c;t.fillText(ch,w/2,h/2+.5);g=AT[k]=cc}
  return g;
}
function drawP(c,p){if(c.globalAlpha!==p.a)c.globalAlpha=p.a;c.drawImage(glyph(p.ch,p.c),p.x-gw/2,p.y-gs/2,gw,gs)}
function drawCard(c){ /* card letters are hidden behind the envelope's front pocket */
  var any=false;for(var i=0;i<P.length;i++)if(P[i].cd&&P[i].a>=.03){any=true;break}if(!any||!CLIP)return;
  c.save();c.beginPath();c.rect(0,0,W,H);c.moveTo(CLIP[0][0],CLIP[0][1]);for(var k=1;k<CLIP.length;k++)c.lineTo(CLIP[k][0],CLIP[k][1]);c.closePath();c.clip('evenodd');
  for(var j=0;j<P.length;j++)if(P[j].cd&&P[j].a>=.03)drawP(c,P[j]);c.restore();
}

/* ---------- stars + render loop ---------- */
var ST=[];for(var si=0;si<120;si++)ST.push({x:Math.random(),y:Math.random(),r:rnd(.5,1.5),s:rnd(.4,1.6),o:Math.random()*6});
function stars(t){
  ST.forEach(function(s,i){var a=.2+.8*Math.abs(Math.sin(t/1000*s.s+s.o));x.globalAlpha=a*.8;x.fillStyle='#fff';var X=s.x*W,Y=s.y*H;x.fillRect(X,Y,s.r,s.r);
    if(i<8){x.strokeStyle='#fff';x.lineWidth=.6;var L=5+7*a;x.beginPath();x.moveTo(X-L,Y);x.lineTo(X+L,Y);x.moveTo(X,Y-L);x.lineTo(X,Y+L);x.stroke()}});
  x.globalAlpha=1;
}
function loop(now){
  x.clearRect(0,0,W,H);stars(now);
  if(now>endT){
    if(!frozen){frozen=document.createElement('canvas');frozen.width=W*DPR;frozen.height=H*DPR;var f=frozen.getContext('2d');f.setTransform(DPR,0,0,DPR,0,0);
      P.forEach(function(p){p.x=p.tx;p.y=p.ty;p.a=p.ta;p.c=p.tc;p.ch=p.tch;snap(p);if(p.a>=.03&&!p.cd)drawP(f,p)});drawCard(f);f.globalAlpha=1;
      bloom=document.createElement('canvas');bloom.width=Math.max(8,W/6|0);bloom.height=Math.max(8,H/6|0);bloom.getContext('2d').drawImage(frozen,0,0,bloom.width,bloom.height);frozenAt=now}
    x.drawImage(frozen,0,0,W,H);
    x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.6*cl((now-frozenAt)/900);x.drawImage(bloom,0,0,W,H);x.restore();
  }else{
    for(var i=0;i<P.length;i++){var p=P[i],e=ease(cl((now-p.t0-p.o*p.st)/p.dur)),s=Math.sin(Math.PI*e);
      p.x=p.fx+(p.tx-p.fx)*e+p.px*s;p.y=p.fy+(p.ty-p.fy)*e+p.py*s;p.a=p.fa+(p.ta-p.fa)*e;
      if(e>.5){p.c=p.tc;p.ch=p.tch}else{p.c=p.fc;p.ch=p.fch}
      if(p.a>=.03&&!p.cd)drawP(x,p)}
    drawCard(x);x.globalAlpha=1;
  }
  requestAnimationFrame(loop);
}

/* ---------- layout ---------- */
function layout(){
  W=innerWidth;H=innerHeight;DPR=Math.min(window.devicePixelRatio||1,2);cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';x.setTransform(DPR,0,0,DPR,0,0);
  var S=Math.min(W*.84,H*.46,500),S1=Math.min(W*.95,H*.5,560),top=H*.075;
  mg=Math.max(6,S/DETAIL*1.25);gw=mg*.9;gs=mg*1.25;AT={};
  SH.one=place(make(S,{b:ONE}),S,top+S*.8);
  ['A','B','C','M'].forEach(function(k){SH[k]=place(make(S,{b:BQ[k]}),S,top+S*.8)});
  var em=envModel(S);SH.T=em.T;SH.U=em.U;SH.V=em.V;SH.X=[];
}

