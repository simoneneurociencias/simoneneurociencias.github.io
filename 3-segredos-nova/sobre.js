(function(){var s=document.querySelector('.sobre-evento');if(!s)return;function liga(){s.classList.add('vivo')}
function confere(){var r=s.getBoundingClientRect();if(r.top<innerHeight*.75&&r.bottom>innerHeight*.25)liga()}
addEventListener('scroll',confere,{passive:true});addEventListener('load',function(){setTimeout(confere,300)});setTimeout(confere,800)})();
