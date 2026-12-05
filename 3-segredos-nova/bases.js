(function(){var bx=document.querySelector('.bf-bloco');if(!bx)return;var c=bx.querySelector('.bf-cv'),un=bx.querySelector('.bf-un'),x=c.getContext('2d'),W,H,dpr=window.devicePixelRatio||1,Q=[],k=0,vis=false,rodando=false;
var calmo=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function rs(){W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
function alvo(){var r=bx.getBoundingClientRect(),u=un.getBoundingClientRect();return{x:u.left-r.left+u.width/2,y:u.top-r.top+u.height/2}}
function f(){if(!vis){rodando=false;return}x.clearRect(0,0,W,H);var a=alvo();
if(Math.random()<.5){var col=Math.floor(Math.random()*3),sx=W*(col*2+1)/6+(Math.random()-.5)*W/6,sy=20+Math.random()*Math.max(10,a.y-60);Q.push({sx:sx,sy:sy,t:0,v:.006+Math.random()*.008,cx:sx+(a.x-sx)*.2,cy:a.y+10})}
Q=Q.filter(function(p){p.t+=p.v;var t=p.t,mt=1-t,px=mt*mt*p.sx+2*mt*t*p.cx+t*t*a.x,py=mt*mt*p.sy+2*mt*t*p.cy+t*t*a.y;x.fillStyle='rgba(243,220,168,'+(.15+.7*t)+')';x.beginPath();x.arc(px,py,1+t*1.4,0,7);x.fill();if(t>=1)k=8;return t<1});
if(k>0){k--;un.classList.add('brilha')}else un.classList.remove('brilha');requestAnimationFrame(f)}
rs();addEventListener('resize',rs);
if('IntersectionObserver' in window){new IntersectionObserver(function(e){e.forEach(function(en){vis=en.isIntersecting;if(vis){bx.classList.add('on');if(!calmo&&!rodando){rodando=true;rs();f()}}})},{threshold:.25}).observe(bx)}else{bx.classList.add('on')}
})();
