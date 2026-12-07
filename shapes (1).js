/* flowers, bouquets and the envelope — all drawn out of code characters */
var RAMP=".,:;-~+*=ovxczjtf1l(/\\|)?{}[]8&$%#@",GR=['#1f8a3b','#2fc25b','#57e07f'];
var PAL={
 l:['#ff2d87','#ff6fb0','#d7f06a','#7a0a3a'],R:['#d4142d','#ff3b4d','#d7e36a','#6b0a14'],W:['#eadfd2','#ffffff','#c9df7a','#a08a7a'],Y:['#f2c200','#ffe066','#9fcf4a','#a37a00'],B:['#8a1448','#c23a82','#d7e36a','#400a22'],M:['#c026d3','#ee7df7','#d7e36a','#600a6a'],
 r:['#c4102f','#e8445f','#ffc2d1'],p:['#e0508a','#ff9cc2','#fff0f5'],o:['#e8590c','#ff9248','#ffe3c2'],y:['#f2b705','#ffe066','#fff7cc'],m:['#a8186b','#e0409a','#ffc2e4'],
 d:['#ffffff','#efe9ff','#ffd23f'],s:['#ffc61a','#ff9f1a','#4a2308'],c:['#3b5bff','#7a93ff','#fff2a8'],
 t:['#ff3b6b','#ff8fa8','#ffd166'],u:['#9b2fd6','#d58cff','#fff0a8'],q:['#ff7a1a','#ffb066','#ffe28a'],
 v:['#a78bfa','#c4b5fd','#6d28d9'],b:['#ffffff','#e9e4ff','#fff3b0']};
var LILY={l:1,R:1,W:1,Y:1,B:1,M:1},TULIP={t:1,u:1,q:1};

/* ---------- colour + character shading (like an image turned into code) ---------- */
function shade(c,t){var q=Math.round(cl(t)*5),k=c+q;if(SC[k])return SC[k];var f=.55+.1*q,r=parseInt(c.substr(1,2),16),g=parseInt(c.substr(3,2),16),b=parseInt(c.substr(5,2),16);
  function h(v){v=Math.min(255,Math.round(v*f));return (v<16?'0':'')+v.toString(16)}return SC[k]='#'+h(r)+h(g)+h(b)}
function chr(t){var L=RAMP.length;return RAMP[Math.min(L-1,Math.max(0,Math.floor(t*L*.88+Math.random()*L*.14)))]}

/* ---------- flowers & bouquets made of code characters, in scan-line rows ---------- */
function make(S,o){
  var g=S/(o.f||DETAIL),gx=g*.62,M={};
  function put(a,b,c,t){t=t==null?.6:t;var i=Math.round(a/gx),j=Math.round(b/g);M[i+','+j]={x:i*gx,y:j*g,c:shade(c,t),ch:chr(t)}}
  function ln(a,b,c,d,col,t){var n=Math.hypot(c-a,d-b)/(g*.5);for(var k=0;k<=n;k++)put(a+(c-a)*k/n,b+(d-b)*k/n,col,t)}
  function el(cx,cy,rx,ry,rot,col){var m=Math.max(rx,ry),co=Math.cos(rot),si=Math.sin(rot);for(var y=-m;y<=m;y+=g)for(var a=-m;a<=m;a+=gx){var u=a*co+y*si,v=-a*si+y*co;if(u*u/(rx*rx)+v*v/(ry*ry)<=1){var vein=Math.abs(v)<ry*.13;col?put(cx+a,cy+y,col,.8+.15*Math.random()):put(cx+a,cy+y,vein?'#8ff5a8':GR[Math.random()*3|0],vein?.95:.3+Math.random()*.45)}}}
  function lily(cx,cy,R,p){var rot=Math.random()*1.05,k,a,y;
    for(var pass=0;pass<2;pass++)for(k=pass;k<6;k+=2){var an=rot+k*Math.PI/3,co=Math.cos(an),si=Math.sin(an);
      for(y=-R;y<=R;y+=g)for(a=-R;a<=R;a+=gx){var u=a*co+y*si,v=-a*si+y*co,t=u/R;if(t<0||t>1)continue;
        var w=R*.27*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.04)),.75)*(1-.2*t),av=Math.abs(v);if(av>w)continue;var c,tn;
        if(t<.12){c=p[2];tn=.9}else if(av<w*.14&&t<.8){c=p[2];tn=.55+.35*(1-t)}else if(av>w*.8){c=p[1];tn=.95}else if(Math.random()<.08&&t>.15){c=p[3];tn=.3}else{c=t<.5?p[1]:p[0];tn=(pass?.5:.35)+.45*t}
        put(cx+a,cy+y,c,tn)}}
    for(k=0;k<6;k++){var sa=rot+k*Math.PI/3+Math.PI/6,tx=cx+Math.cos(sa)*R*.6,ty=cy+Math.sin(sa)*R*.6;ln(cx,cy,tx,ty,'#d8e060',.85);put(tx,ty,'#ff7a1a',1);put(tx+gx,ty,'#ff7a1a',.9)}}
  function hd(cx,cy,R,t){var p=PAL[t],y,a,r,an,c,tn,lim;
    if(LILY[t]){lily(cx,cy,R,p);return}
    if(t=='b'){for(y=-R*1.3;y<=R*1.3;y+=g)for(a=-R*1.3;a<=R*1.3;a+=gx)if(Math.hypot(a,y)<=R*1.3&&Math.random()<.3)put(cx+a,cy+y,p[Math.random()*3|0],.75+Math.random()*.25);return}
    if(t=='v'){for(y=-R*1.9;y<=R*.5;y+=g)for(a=-R*.45;a<=R*.45;a+=gx){var u=a/(R*.4),v=(y+R*.7)/(R*1.2);if(u*u+v*v<=1&&((Math.floor(y/g)+Math.floor(a/gx))%2==0||Math.random()<.3))put(cx+a,cy+y,p[Math.random()*3|0],.5+Math.random()*.5)}return}
    if(TULIP[t]){var P3=[[-.42,-.05,.42,.88],[0,-.18,.42,.95],[.42,-.05,.42,.88]];
      for(y=-R*1.15;y<=R;y+=g)for(a=-R;a<=R;a+=gx){var u2=a/R,v2=y/R,hit=-1;P3.forEach(function(q,i){var du=(u2-q[0])/q[2],dv=(v2-q[1])/q[3];if(du*du+dv*dv<=1)hit=i});
        if(hit>=0)put(cx+a,cy+y,v2<-.62?p[2]:(v2<-.1?p[1]:p[0]),hit==1?.9:.62)}return}
    for(y=-R;y<=R;y+=g)for(a=-R;a<=R;a+=gx){r=Math.hypot(a,y)/R;an=Math.atan2(y,a);
      if(LILY[t]){lim=.3+.7*Math.pow(Math.abs(Math.cos(3*an+.5)),.7);var sn=Math.abs(Math.sin(3*an+.5));
        if(r<.2){c=p[2];tn=.9}else if(sn<.18&&r<.8){c=p[2];tn=.6+.3*(1-r)}else if(Math.random()<.07){c=p[3];tn=.35}else{c=r<.5?p[1]:p[0];tn=.35+.6*r}}
      else if(t=='d'){lim=.45+.55*Math.pow(Math.abs(Math.cos(6*an)),1.4);c=r<.24?p[2]:r<.6?p[1]:p[0];tn=r<.24?.5:.95-.3*r;if(r>.3&&Math.abs(Math.cos(6*an))<.12)lim=-1}
      else if(t=='s'){lim=.62+.38*Math.pow(Math.abs(Math.cos(9*an)),.6);c=r<.4?p[2]:(r<.55?p[1]:p[0]);tn=r<.4?.35+.6*Math.random():.9-.35*r}
      else if(t=='c'){lim=.4+.6*Math.pow(Math.abs(Math.cos(8*an)),.8);c=r<.25?p[2]:(r<.6?p[1]:p[0]);tn=.55+.4*r}
      else{lim=.9+.1*Math.cos((t=='p'?8:5)*an);var sp=(((r*3.2+an/3.1416)%1)+1)%1;c=r<.18?p[2]:sp<.5?p[0]:p[1];tn=((sp<.07||Math.abs(sp-.5)<.05)?.18:(sp<.5?.9:.45)-.25*r)}
      if(r<=lim)put(cx+a,cy+y,c,tn)}
    if(LILY[t])for(var k=0;k<6;k++){var a2=k*1.047+.5,tx=cx+Math.cos(a2)*R*.72,ty=cy+Math.sin(a2)*R*.72;ln(cx,cy,tx,ty,'#ffa23a',.9);put(tx,ty,'#ff6a00',1)}}
  if(o.one){ln(0,-.5*S,S*.03,0,GR[1],.5);ln(S*.015,-.4*S,S*.03,0,GR[2],.6);el(-.14*S,-.2*S,.12*S,.04*S,-.6);el(.14*S,-.14*S,.12*S,.04*S,.6);hd(0,-.5*S,.28*S,'l')}
  else{
    var B=o.b,a,y;
    B.h.forEach(function(h){ln(h[0]*S,h[1]*S,0,-.02*S,GR[1],.5)});
    B.lv.forEach(function(l){el(l[0]*S,l[1]*S,(l[3]||.14)*S,.047*S,l[2])});
    if(B.blades)for(var k=0;k<9;k++){var ang=-1+k*.25,len=(.3+.06*Math.cos(ang*2))*S;el(Math.sin(ang)*len/2,-Math.cos(ang)*len/2,len/2,.028*S,Math.atan2(-Math.cos(ang),Math.sin(ang)))}
    if(B.w)for(y=-.3*S;y<=0;y+=g){var hw2=S*.27*(-y/(.3*S));for(a=-hw2;a<=hw2;a+=gx){var rib=y<-.12*S&&y>-.16*S;put(a,y,rib?B.rib:(((Math.round(a/gx)+Math.round(y/g))&3)?B.w[0]:B.w[1]),rib?.95:.45)}}
    if(B.w){ln(-.27*S,-.3*S,0,0,B.w[0],.95);ln(.27*S,-.3*S,0,0,B.w[0],.95);el(-.06*S,-.14*S,.06*S,.03*S,-.5,B.rib);el(.06*S,-.14*S,.06*S,.03*S,.5,B.rib)}
    B.h.forEach(function(h){hd(h[0]*S,h[1]*S,h[2]*S,h[3])});
  }
  var out=[];for(var k2 in M)out.push(M[k2]);return out;
}
function place(pts,S,by){return pts.map(function(p){return {x:W/2+p.x,y:by+p.y,c:p.c,ch:p.ch,o:cl(-p.y/(S*.8))*.7+Math.random()*.3}})}
var LV1=[[-.46,-.3,-.5,.16],[.46,-.3,.5,.16],[-.3,-.64,-1],[.3,-.64,1],[-.4,-.12,-.3],[.4,-.12,.3]];
var ONE={h:[[-.34,-.36,.22,'l'],[.3,-.52,.23,'l'],[-.02,-.2,.21,'l'],[.4,-.2,.1,'l']],lv:[[-.42,-.12,-.5,.17],[.44,-.1,.5,.17]],blades:1};
var BQ={
 A:{h:[[-.38,-.42,.16,'Y'],[-.2,-.62,.14,'W'],[.28,-.64,.12,'Y'],[.36,-.46,.15,'B'],[0,-.58,.2,'R'],[-.4,-.2,.13,'Y'],[.38,-.2,.12,'B'],[-.2,-.34,.21,'M'],[.2,-.3,.22,'W'],[-.02,-.18,.18,'W']],lv:[[-.3,-.3,-.9,.14],[.3,-.28,.9,.14]],blades:1},
 B:{h:[[-.32,-.44,.19,'r'],[.32,-.44,.19,'r'],[-.12,-.58,.2,'l'],[.16,-.56,.2,'l'],[-.28,-.28,.2,'p'],[.28,-.28,.2,'r'],[0,-.38,.2,'r'],[-.04,-.2,.16,'m']],lv:[[-.46,-.3,-.5,.15],[.46,-.3,.5,.15],[-.12,-.7,-1.2,.1],[.2,-.69,1.1,.1]],w:['#4a3d66','#241d33'],rib:'#f2b705'},
 C:{h:[[0,-.7,.1,'o'],[-.3,-.54,.17,'Y'],[.3,-.52,.17,'W'],[-.08,-.52,.12,'c'],[.12,-.56,.1,'c'],[-.38,-.32,.17,'l'],[.04,-.38,.13,'p'],[.34,-.3,.15,'M'],[-.2,-.3,.16,'o'],[.2,-.22,.12,'r'],[-.4,-.18,.1,'d']],lv:[[-.46,-.2,-.5,.17],[.46,-.2,.5,.17],[-.2,-.62,-1,.14],[.22,-.64,1,.14],[-.3,-.12,-.4,.15],[.3,-.1,.4,.15]],w:['#2fa85a','#1f7a3c'],rib:'#ff6b9d'},
 M:{h:[[-.25,-.55,.14,'v'],[.25,-.55,.14,'v'],[0,-.6,.14,'v'],[-.3,-.4,.19,'l'],[.3,-.4,.19,'M'],[0,-.5,.18,'q'],[-.15,-.28,.15,'p'],[.17,-.28,.15,'m'],[-.42,-.22,.12,'t'],[.42,-.22,.12,'u']],lv:LV1,w:['#ffd6e4','#f2a0be'],rib:'#c4b5fd'}
};

/* ---------- the envelope: every part keeps its own letters; the states share keys so parts glide ---------- */
var EK={};
function envModel(S){
  EK={};var g=S/(DETAIL*.76),gx=g*.62,ew=S*.98,eh=ew*.64,hw=ew/2,hh=eh/2,vl=eh*.58,vy=-hh+vl,cw=ew*.84,chh=eh*.9,ct0=-hh+eh*.06,cx=W/2,cy=H*.36,R=eh*.11,
    D=Math.min(chh*.74,cy+ct0-16),T=[],U=[],V=[];
  CLIP=[[cx-hw,cy-hh],[cx,cy-hh+vl],[cx+hw,cy-hh],[cx+hw,cy+hh],[cx-hw,cy+hh]];
  function rec(k,col,tone,a,b,c,cd){var e=EK[k]||(EK[k]={ch:chr(tone),c:shade(col,tone)});
    T.push({k:k,x:cx+a[0],y:cy+a[1],c:e.c,ch:e.ch,hide:a[2],cd:cd,o:Math.random()*.9});U.push({k:k,x:cx+b[0],y:cy+b[1],c:e.c,ch:e.ch,hide:b[2],cd:cd,o:0});V.push({k:k,x:cx+c[0],y:cy+c[1],c:e.c,ch:e.ch,hide:c[2],cd:cd,o:0})}
  var i,j,X,Y,vline,above,inH,ky,oy,cov;
  for(j=Math.ceil(-hh/g);j*g<=hh;j++)for(i=Math.ceil(-hw/gx);i*gx<=hw;i++){
    X=i*gx;Y=j*g;vline=-hh+(1-Math.abs(X)/hw)*vl;above=Y<vline;ky=i+'_'+j;oy=-2*hh-Y;cov=Math.abs(X)<cw/2;
    var u=X/R,v=-(Y-vy)/R-.2;inH=Math.pow(u*u+v*v-1,3)-u*u*v*v*v<=0&&Math.abs(u)<1.4;
    if(inH)rec('h'+ky,'#ff1744',.95,[X,Y,0],[X,oy,0],[X,oy,cov&&oy>ct0-D?1:0]);
    if(!above){var ed=Math.abs(X)>hw-gx*1.5||Y>hh-g*1.5||Y-vline<g*1.4;rec('b'+ky,ed?'#ffd1e0':'#c2185b',ed?.95:.35+Math.random()*.1,[X,Y,inH?1:0],[X,Y,0],[X,Y,0])}
    else{
      if(!inH){var fe=Y<-hh+g*1.5||vline-Y<g*1.6;rec('f'+ky,fe?'#ffc2dc':'#f06292',fe?.95:.5+Math.random()*.1,[X,Y,0],[X,oy,0],[X,oy,cov&&oy>ct0-D?1:0])}
      rec('k'+ky,'#8a1450',.3,[X,Y,1],[X,Y,cov&&Y>ct0?1:0],[X,Y,cov&&Y>ct0-D?1:0])}
  }
  for(j=0;j*g<=chh;j++)for(i=Math.ceil(-cw/2/gx);i*gx<=cw/2;i++){
    X=i*gx;var y0=ct0+j*g,bd=Math.abs(X)>cw/2-gx*1.5||j==0||y0>ct0+chh-g*1.5,line=j%3==1&&j>3&&Math.abs(X)<cw/2*(.55+.4*((j*7)%5)/5);
    rec('c'+i+'_'+j,bd?'#fff4e6':(line?'#f0a9c0':'#efe2d4'),bd?.95:(line?.9:.74),[X,y0,1],[X,y0,0],[X,y0-D,0],1)}
  return {T:T,U:U,V:V};
}

