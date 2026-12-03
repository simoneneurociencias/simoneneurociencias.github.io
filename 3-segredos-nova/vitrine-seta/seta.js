/* dispara a seta quando a 2ª dobra fica visível (.vivo) e repete a cada 10 s */
(function(){
  var sec=document.querySelector('.sobre-evento'),ini=document.getElementById('ssIni');if(!sec||!ini)return;
  var svg=sec.querySelector('.se-seta-svg'),moeda=sec.querySelector('.se-cifrao');
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function roda(){svg.setCurrentTime(0);ini.beginElement();if(moeda){moeda.classList.remove('on');void moeda.offsetWidth;moeda.classList.add('on')}}
  function vai(){if(vai.foi)return;vai.foi=1;
    if(reduz){svg.pauseAnimations();ini.beginElement();svg.setCurrentTime(9);if(moeda)moeda.classList.add('on');return}
    setTimeout(function(){roda();setInterval(roda,10000)},1200)}
  if(sec.classList.contains('vivo'))vai();
  new MutationObserver(function(){if(sec.classList.contains('vivo'))vai()}).observe(sec,{attributes:true,attributeFilter:['class']});
})();
