// Contador "Restam apenas N chances no momento", dentro do card, colado embaixo de "Bônus para os 20 primeiros inscritos" (Simone 28/12/2026).
// O número vem do robô de entrega (GET /bonus), que conta as compras pagas. Sem resposta, o contador não aparece: nunca mostrar número inventado.
// Usado na página de vendas e no convite de /caixa-2027/. Mudou este arquivo? Subir o ?v= nos dois index.html.
(function () {
  var URL_BONUS = 'https://eduzz-entrega.simonecarneiro.workers.dev/bonus', TOTAL = 20, pedido;
  var calmo = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var css = document.createElement('style');
  css.textContent = '.vagas{display:block;box-sizing:border-box;width:100%;margin:0;padding:11px 10px 13px;border:0;border-radius:0;background:#04182a;color:#f3efe6;font:500 17px/1.3 Manrope,Inter,Arial,sans-serif;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '.vagas .vg-l{display:flex;align-items:center;justify-content:center;gap:9px}.vagas .vg-n{display:inline-block;min-width:1.5em;padding:2px 7px;border-radius:9px;background:linear-gradient(100deg,#d9a53c,#ffe7ab 50%,#d9a53c);color:#0a1f33;font-size:29px;font-weight:800;line-height:1.15;font-variant-numeric:tabular-nums}'
    + '.vagas .vg-n.vira{animation:vg-vira .42s cubic-bezier(.3,.7,.3,1.4)}@keyframes vg-vira{0%{transform:perspective(260px) rotateX(-85deg)}100%{transform:none}}'
    + '.vagas .vg-p{display:flex;justify-content:center;gap:4px;margin-top:10px}.vagas i{flex:0 1 12px;height:12px;border-radius:50%;background:#deae48;transition:background .35s,transform .35s,box-shadow .35s}.vagas i.foi{background:rgba(243,239,230,.2);transform:scale(.72)}'
    + '.vagas i.agora{animation:vg-pulsa 1.6s ease-in-out infinite}@keyframes vg-pulsa{50%{box-shadow:0 0 0 4px rgba(222,174,72,.28)}}.vagas:focus-visible{outline:3px solid #f3cf73;outline-offset:-4px}'
    // página de vendas: a faixa dourada encosta no contador e a imagem do card sobe por cima dele
    + '.bonus-prazo.com-vagas{margin-bottom:0;padding-bottom:10px}.bonus-prazo+.vagas{margin-bottom:-16px;padding-bottom:29px}'
    + '@media(max-width:400px){.vagas{font-size:15.5px}.vagas .vg-n{font-size:25px}}@media(prefers-reduced-motion:reduce){.vagas *{animation:none!important;transition:none!important}}';
  document.head.appendChild(css);

  // alvo: a frase "Bônus para os 20 primeiros inscritos"; o contador entra logo depois dela
  window.vagasBonus = function (alvo) {
    var ja = function () { return alvo.parentNode.querySelector('.vagas'); };
    if (!alvo || ja()) return;
    pedido = pedido || fetch(URL_BONUS).then(function (r) { return r.json(); });
    pedido.then(function (b) {
      var restam = b.restam;
      if (b.aberto === false || !(restam >= 1 && restam <= TOTAL) || ja()) return;
      var bt = document.createElement('button'), um = restam === 1, tempo;
      bt.type = 'button'; bt.className = 'vagas';
      bt.setAttribute('aria-label', (um ? 'Resta apenas 1 chance' : 'Restam apenas ' + restam + ' chances') + ' no momento');
      bt.innerHTML = '<span class="vg-l" aria-hidden="true"><span>' + (um ? 'Resta<br>apenas' : 'Restam<br>apenas') + '</span><b class="vg-n"></b><span>' + (um ? 'chance' : 'chances') + '<br>no momento</span></span><span class="vg-p" aria-hidden="true">' + new Array(TOTAL + 1).join('<i></i>') + '</span>';
      alvo.insertAdjacentElement('afterend', bt); alvo.classList.add('com-vagas');
      var n = bt.querySelector('.vg-n'), pts = bt.querySelectorAll('i');
      var mostra = function (v) {
        n.textContent = v; n.classList.remove('vira'); void n.offsetWidth; n.classList.add('vira');
        pts.forEach(function (p, i) { p.className = i >= v ? 'foi' : i === v - 1 && v === restam ? 'agora' : ''; });
      };
      // conta de 20 até o número real, sempre em cerca de 1,8 s; tocar repete
      var toca = function () {
        clearInterval(tempo);
        if (calmo) return mostra(restam);
        var v = TOTAL; mostra(v);
        if (v > restam) tempo = setInterval(function () { mostra(--v); if (v <= restam) clearInterval(tempo); }, Math.max(110, Math.min(600, 1800 / (TOTAL - restam))));
      };
      bt.addEventListener('click', toca); mostra(restam);
      if (window.IntersectionObserver) { var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { o.disconnect(); toca(); } }, { threshold: .8 }); o.observe(bt); }
    }).catch(function () {});
  };
  window.vagasBonus(document.querySelector('.bonus-prazo'));
})();
