/* soft romantic piano, generated live in the browser (no audio file needed) */
/* ---------- soft romantic piano (original, generated live: no audio file needed) ---------- */
var AC=null,bus,master,WAVE,mT=null,mOn=false,nextT=0,mStep=0,BEAT=60/MUSIC_BPM;
var CHORDS=[[60,[0,4,7,11]],[57,[0,3,7,10]],[53,[0,4,7,11]],[55,[0,4,7,9]],[60,[0,4,7,11]],[52,[0,3,7,10]],[53,[0,4,7,11]],[55,[0,4,7,9]]];
var MEL=[[[76,2],[79,1],[77,1]],[[76,2],[72,2]],[[77,2],[76,1],[74,1]],[[74,3],[71,1]],[[72,1],[76,1],[79,2]],[[83,2],[79,2]],[[81,1],[79,1],[77,2]],[[79,2],[74,2]]];
var ARP=[0,2,4,2,6,4,2,1];
function mtof(m){return 440*Math.pow(2,(m-69)/12)}
function pn(t,m,d,v){t+=rnd(-.008,.012);v*=rnd(.92,1.08);var o=AC.createOscillator(),g=AC.createGain();o.setPeriodicWave(WAVE);o.frequency.value=mtof(m);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(v*.32,t+.4);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.05)}
function bar(t,n){
  var c=CHORDS[n],r=c[0],iv=c[1],tones=[r,r+iv[1],r+iv[2],r+iv[3],r+12,r+12+iv[1],r+12+iv[2]];
  pn(t,r-24,BEAT*4,.2);pn(t,r-12,BEAT*3.4,.08);
  for(var i=0;i<8;i++)pn(t+i*BEAT/2,tones[ARP[i]],BEAT*2.4,.045+(i%2?0:.014));
  var b=0;MEL[n].forEach(function(q){pn(t+b*BEAT,q[0],q[1]*BEAT*1.8,.11);pn(t+b*BEAT,q[0]-12,q[1]*BEAT*1.4,.03);b+=q[1]})
}
function sched(){while(nextT<AC.currentTime+.8){bar(nextT,mStep%8);nextT+=4*BEAT;mStep++}}
function startMusic(){
  var AX=window.AudioContext||window.webkitAudioContext;if(!AX)return;
  if(!AC){AC=new AX();master=AC.createGain();master.gain.value=0;master.connect(AC.destination);bus=AC.createGain();
    WAVE=AC.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.55,.28,.14,.08,.05,.03,.015]));
    var lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3400;lp.Q.value=.5;bus.connect(lp);lp.connect(master);
    var dl=AC.createDelay(1),fb=AC.createGain(),dg=AC.createGain();dl.delayTime.value=BEAT*.75;fb.gain.value=.28;dg.gain.value=.22;lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(dg);dg.connect(master);
    var len=AC.sampleRate*3,ir=AC.createBuffer(2,len,AC.sampleRate);for(var ch=0;ch<2;ch++){var d=ir.getChannelData(ch);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.4)}
    var cv2=AC.createConvolver();cv2.buffer=ir;var rg=AC.createGain();rg.gain.value=.55;lp.connect(cv2);cv2.connect(rg);rg.connect(master)}
  if(AC.resume)AC.resume();if(!mOn){nextT=AC.currentTime+.15;mStep=0}
  mOn=true;sched();clearInterval(mT);mT=setInterval(sched,250);
  master.gain.cancelScheduledValues(AC.currentTime);master.gain.setValueAtTime(master.gain.value,AC.currentTime);master.gain.linearRampToValueAtTime(MUSIC_VOL,AC.currentTime+3);
  $('#mu').textContent='♪ music on';
}
function stopMusic(){window.__muted=true;mOn=false;if(AC){master.gain.cancelScheduledValues(AC.currentTime);master.gain.setValueAtTime(master.gain.value,AC.currentTime);master.gain.linearRampToValueAtTime(0,AC.currentTime+.6);setTimeout(function(){if(!mOn){clearInterval(mT);if(AC.suspend)AC.suspend()}},800)}$('#mu').textContent='♪ music off'}
$('#mu').onclick=function(){mOn?stopMusic():startMusic()};
document.addEventListener('pointerdown',function first(e){if(e.target.closest('#mu'))return;document.removeEventListener('pointerdown',first);if(!mOn&&!window.__muted)startMusic()});

