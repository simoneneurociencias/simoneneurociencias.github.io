(function(){var s=document.getElementById('faixa-ouro');if(!s)return;
function liga(){if(s.classList.contains('vivo'))return;s.classList.add('vivo');
var c=s.querySelector('.fo-conta');if(!c)return;var ate=+c.dataset.ate,t0=null;c.textContent="0";
function passo(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);c.textContent=Math.round(ate*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(passo)}
setTimeout(function(){requestAnimationFrame(passo)},500)}
function confere(){var r=s.getBoundingClientRect();if(r.top<innerHeight*.7&&r.bottom>innerHeight*.3)liga()}
if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){e.forEach(function(x){if(x.isIntersecting){liga();o.disconnect()}})},{threshold:.35}).observe(s)}
addEventListener('scroll',confere,{passive:true});addEventListener('load',function(){setTimeout(confere,300)});setTimeout(confere,800)})();
