/* dispara a seta quando a 2ª dobra fica visível (.vivo) */
(function(){
  var sec=document.querySelector('.sobre-evento'),ini=document.getElementById('ssIni');if(!sec||!ini)return;
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function vai(){if(vai.foi)return;vai.foi=1;
    if(reduz){var s=sec.querySelector('.se-seta-svg');s.pauseAnimations();ini.beginElement();s.setCurrentTime(9);return}
    setTimeout(function(){ini.beginElement()},900)}
  if(sec.classList.contains('vivo'))vai();
  new MutationObserver(function(){if(sec.classList.contains('vivo'))vai()}).observe(sec,{attributes:true,attributeFilter:['class']});
})();
