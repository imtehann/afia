/* small helpers used by every other script */
var $=function(s){return document.querySelector(s)},rnd=function(a,b){return a+Math.random()*(b-a)},cl=function(v){return Math.max(0,Math.min(1,v))},ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
var K=(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)?0.01:1,ms=function(v){return v*K};
