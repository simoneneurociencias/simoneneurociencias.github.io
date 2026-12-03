/* dispara a seta quando a 2ª dobra fica visível (.vivo) e repete a cada 10 s */
(function(){
  var sec=document.querySelector('.sobre-evento');if(!sec)return;
  var svg=sec.querySelector('.se-seta-svg'),moeda=sec.querySelector('.se-cifrao');if(!svg)return;
  var mSvg=svg.cloneNode(true),mMoeda=moeda&&moeda.cloneNode(true);
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function inicia(){var ini=svg.querySelector('#ssIni');ini.beginElement();if(moeda)moeda.classList.add('on')}
  function roda(){
    svg.style.transition=(moeda?moeda.style.transition='opacity .6s':'','opacity .6s');svg.style.opacity=0;if(moeda)moeda.style.opacity=0;
    setTimeout(function(){
      var s=mSvg.cloneNode(true);s.style.transition='none';svg.replaceWith(s);svg=s;
      if(moeda){var m=mMoeda.cloneNode(true);moeda.replaceWith(m);moeda=m}
      inicia()},700)}
  function vai(){if(vai.foi)return;vai.foi=1;
    if(reduz){svg.pauseAnimations();svg.querySelector('#ssIni').beginElement();svg.setCurrentTime(9);if(moeda)moeda.classList.add('on');return}
    setTimeout(function(){inicia();setInterval(roda,10000)},1200)}
  if(sec.classList.contains('vivo'))vai();
  new MutationObserver(function(){if(sec.classList.contains('vivo'))vai()}).observe(sec,{attributes:true,attributeFilter:['class']});
})();
