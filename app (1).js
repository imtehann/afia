/* screens, buttons, the locked page and the envelope sequence */
window.addEventListener('error',function(){if($('#oops'))return;var d=document.createElement('div');d.id='oops';d.style.cssText='position:fixed;bottom:8px;left:8px;right:8px;z-index:99;font:12px monospace;color:#ff8fb3;text-align:center';d.textContent='something went wrong loading this \u2014 please refresh the page \u2661';document.body.appendChild(d)});
function mk(tag,txt,cls){var e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;return e}
function renderLetter(){
  var a=$('#paper');a.appendChild(mk('h2',LETTER.title));LETTER.paras.forEach(function(t){a.appendChild(mk('p',t))});a.appendChild(mk('p',LETTER.sig,'sig'));
  var b=mk('button','\u21bb read it again');b.id='again';b.onclick=function(){location.reload()};a.appendChild(b);
  a.querySelectorAll('h2,p,#again').forEach(function(p,i){p.style.setProperty('--i',i)});
}
/* ---------- quotes + navigation ---------- */
var bq=0,last=-1,FEAT=[0,2,8],NM=['A','B','C'];
function say(i){last=i;var q=$('#q');q.classList.add('o');setTimeout(function(){q.textContent=Q[i];q.classList.remove('o')},250)}
function slide(d){bq=(bq+d+3)%3;to(NM[bq]);say(FEAT[bq]);document.querySelectorAll('#dots i').forEach(function(e,k){e.classList.toggle('on',k==bq)})}
function go(n){
  document.querySelectorAll('.sc').forEach(function(s,i){s.classList.toggle('on',i+1==n)});
  if(n==2){bq=0;to('A');say(0)}
  if(n==3)to('M');
  if(n==4){to('T');setTimeout(function(){$('#open').classList.add('show')},ms(DUR+STAG+1200))}
}
document.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){go(+b.dataset.go)}});
$('#prev').onclick=function(){slide(-1)};$('#next').onclick=function(){slide(1)};
var sx=null;
$('#s2').addEventListener('pointerdown',function(e){sx=e.clientX});
$('#s2').addEventListener('pointerup',function(e){if(sx==null)return;var d=e.clientX-sx;sx=null;if(e.target.closest('button'))return;
  if(Math.abs(d)>40)slide(d<0?1:-1);else{var i;do{i=Math.random()*Q.length|0}while(i==last);say(i)}});
$('#f').onsubmit=function(e){e.preventDefault();var f=$('#f');
  if($('#pw').value.trim().toLowerCase()==PASSWORD)go(4);
  else{$('#err').textContent='not quite — it’s the name of the girl i love.';f.classList.remove('sh');void f.offsetWidth;f.classList.add('sh')}};

/* the envelope stays made of code: flap lifts, the letter slides slowly out, then the letter fades in on the same dark sky */
$('#open').onclick=function(){
  var L=$('#letter'),T=[],done=0;$('#open').classList.remove('show');
  function fin(){if(done)return;done=1;T.forEach(clearTimeout);to('X');L.classList.add('on')}
  to('U',0,1,2800);
  T.push(setTimeout(function(){to('V',0,1,5600)},ms(3200)));
  T.push(setTimeout(fin,ms(9800)));
  $('#s4').onclick=function(e){if(!e.target.closest('button'))fin()};
};
renderLetter();

var ti=0;
(function type(){$('#code').textContent=SNIP.slice(0,ti++);if(ti<=SNIP.length)setTimeout(type,ms(55))})();

var rt,lastW=innerWidth,lastH=innerHeight;
window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){var w=innerWidth,h=innerHeight;if(w==lastW&&Math.abs(h-lastH)<220)return;lastW=w;lastH=h;layout();to(cur,1)},300)});
function start(){window.__ok=1;layout();to('one');requestAnimationFrame(loop)}
if(document.readyState!='loading')start();else document.addEventListener('DOMContentLoaded',start);