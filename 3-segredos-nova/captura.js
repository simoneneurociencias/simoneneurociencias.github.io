// Também é aberta direto no convite do teste /caixa-2027/ (convite -> cadastro -> Eduzz, sem passar pela página de vendas).
// Captura antes do checkout + prazo do presente (27/12/2026). Ligada na página oficial em 27/12/2026, com o ok da Simone.
// Mudou este arquivo? Subir o ?v= aqui no index.html e em /caixa-2027/index.html.
// Presente no topo da hero com cronômetro até o prazo; o botão de compra abre nome, e-mail e WhatsApp; grava na planilha e segue para a Eduzz já preenchida.
(function () {
  var PASTA = ((document.currentScript || {}).src || 'captura.js').replace(/captura\.js.*$/, '');
  var PRAZO = new Date('2027-02-20T23:59:59-03:00');
  var URL_LEADS = 'https://script.google.com/macros/s/AKfycbzOzLiS64c2E3Q0mwasd8GPw8rWm5bAvaAKuhiaiiQ-DF5IV7ZUROZSLB-RCkScIkPu/exec';
  var URL_AVISO = 'https://eduzz-entrega.simonecarneiro.workers.dev/cadastro'; // e-mail de aviso para a Simone + painel do funil
  var LOCAL = /^(localhost|127\.)/.test(location.hostname); // na prévia nada vai para a planilha
  var TX = {
    faixa: 'Garanta seu presente: <b>Minicurso Consultório Inteligente no WhatsApp</b>', prazo: 'Só até <u>20 de fevereiro</u>',
    bonus: '<b>Bônus até 20 de fevereiro:</b> Minicurso Consultório Inteligente no WhatsApp',
    titulo: 'Garanta o seu lugar',
    texto: 'Preencha para seguir ao pagamento.',
    presente: '<b>Bônus liberado até 20 de fevereiro</b>', presenteAlt: 'Minicurso Consultório Inteligente no WhatsApp', entrega: 'O bônus chega no seu e-mail 7 dias após a compra. ',
    nome: 'Nome', email: 'E-mail', whats: 'WhatsApp com DDD', botao: 'Ir para o pagamento',
    dados: 'Uso os seus dados na inscrição e para falar do webinário.',
    eNome: 'Escreva o seu nome.', eEmail: 'Confira o seu e-mail.', eWhats: 'Confira o número, com DDD.'
  };
  var vale = function () { return new Date() <= PRAZO; };
  var veio = {}, le = function () { try { veio = JSON.parse(sessionStorage.getItem('caixa_2027') || '{}') || {}; } catch (e) {} }; le();
  var origem = (window.CAPTURA_ORIGEM || new URLSearchParams(location.search).get('origem') || 'pagina').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);

  var css = document.createElement('style');
  // o bloco do presente mora DENTRO da hero (a página encaixa uma seção por tela); a foto cede o espaço
  css.textContent = '.hero.com-presente{flex-direction:column!important;align-items:center!important;padding-top:0!important}.hero.com-presente .hero-in{flex:1 0 auto}'
    + '#presente-topo{position:relative;z-index:3;display:flex;flex-wrap:wrap;gap:8px 26px;align-items:center;justify-content:center;width:100%;flex:none;padding:11px 14px 12px;overflow:hidden;text-decoration:none;text-align:center;color:#0a1620;background:linear-gradient(120deg,#b9915b,#e6cb95 50%,#b9915b);border-bottom:1px solid #f3dfb4;box-shadow:0 8px 24px rgba(0,0,0,.45);font:500 17px/1.28 Manrope,Arial,sans-serif}'
    + '#presente-topo::before{content:"";position:absolute;inset:0;width:34%;background:linear-gradient(100deg,transparent,rgba(255,252,240,.75),transparent);animation:pt-brilho 4.5s ease-in-out infinite}@keyframes pt-brilho{0%,45%{transform:translateX(-120%)}100%{transform:translateX(420%)}}'
    + '#presente-topo>*{position:relative}#presente-topo .pt-t b{font-weight:800}#presente-topo .pt-p{display:block;font-weight:600}#presente-topo u{text-decoration:none;font-weight:800}'
    + '#presente-topo .pt-r{display:flex;gap:7px;perspective:320px}#presente-topo .pt-c{display:block;width:58px}'
    + '#presente-topo .pt-n{position:relative;display:block;padding:5px 0;border-radius:9px;background:linear-gradient(#13293a 50%,#0a1a27 50%);border:1px solid rgba(240,205,130,.65);box-shadow:0 4px 10px rgba(0,0,0,.4);color:#ffe3a3;font:700 23px/1.2 Manrope,Arial;font-variant-numeric:tabular-nums}'
    + '#presente-topo .pt-n.vira{animation:pt-vira .5s cubic-bezier(.3,.7,.3,1.3)}@keyframes pt-vira{0%{transform:rotateX(-88deg)}100%{transform:none}}'
    + '#presente-topo .pt-c small{display:block;margin-top:3px;font:700 11.5px/1 Manrope,Arial;letter-spacing:.04em;text-transform:uppercase;color:#0a1620}'
    + '#presente-topo .pt-c:last-child .pt-n{background:linear-gradient(#c01a22 50%,#9c0f16 50%);border-color:#7d0a10;color:#fff}'
    + '@media(max-width:899px){.hero.com-presente .hero-in{flex:1 1 0;min-height:0}.hero.com-presente .hero-foto{min-height:0!important}}@media(min-width:641px) and (max-width:899px){.hero.com-presente{height:auto!important}.hero.com-presente .hero-in{flex:1 0 auto}.hero.com-presente .hero-foto{flex:none;height:320px}}@media(min-width:900px){.hero.com-presente{height:auto!important}.hero.com-presente .logo-3s{width:min(430px,58vh)!important}.hero.com-presente .marca-kicker{margin:20px 0 6px!important}.hero.com-presente .h1-logo{margin-top:0!important}.hero.com-presente .assinatura{margin-bottom:14px}.hero.com-presente .pill-data{margin-bottom:14px}.hero.com-presente .btn-ring{margin:20px 0 28px}.hero.com-presente .hero-foto{max-height:calc(100vh - 110px)}}@media(max-width:640px){#presente-topo{gap:6px;padding:8px 10px 9px;font-size:14.5px}#presente-topo .pt-n{font-size:20px;padding:3px 0}#presente-topo .pt-c{width:54px}}'
    + '@media(prefers-reduced-motion:reduce){#presente-topo::before,#presente-topo .pt-n.vira{animation:none}}'
    // cadastro: medidas e acabamento da janela de referência (campos escuros, borda fina, etiqueta pequena), nas cores da casa
    + '#captura{width:min(420px,calc(100vw - 28px));max-height:calc(100dvh - 20px);margin:auto;padding:20px 22px 16px;box-sizing:border-box;overflow:auto;color:#f3efe6;background:#04182a;border:1px solid rgba(222,174,72,.28);border-radius:22px;box-shadow:0 24px 70px rgba(0,0,0,.6);font:400 14px/1.4 Inter,Manrope,Arial,sans-serif}'
    + '#captura::backdrop{background:rgba(0,8,14,.8);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}#captura h2{margin:0 36px 1px 0;font:400 22px/1.2 "DM Serif Display",Georgia,serif;letter-spacing:0;text-transform:none;color:#f3efe6;text-align:left}#captura p{margin:0;font-size:13.5px;line-height:1.4;text-align:left;color:rgba(243,239,230,.72)}'
    + '#captura .pre{margin-top:11px;border:1px solid rgba(222,174,72,.75);border-radius:12px;overflow:hidden;box-shadow:0 0 22px -8px rgba(222,174,72,.7)}#captura .pre b{display:block;padding:5px 8px;background:linear-gradient(100deg,#d9a53c,#ffe7ab 50%,#d9a53c);color:#0a1f33;font-size:12.5px;line-height:1.3;font-weight:600;text-align:center}#captura .pre img{display:block;width:100%;height:auto}'
    + '#captura label{display:block;margin:10px 0 0;font:600 13px/1.4 Inter,Manrope,Arial,sans-serif;color:#e0c98f}'
    + '#captura input{display:block;width:100%;height:42px;box-sizing:border-box;margin:3px 0 0;padding:0 13px;border:1px solid rgba(243,239,230,.18);border-radius:11px;background-color:#020e1a;color:#f3efe6;font:400 16px Inter,Manrope,Arial,sans-serif;color-scheme:dark}#captura input::placeholder{color:rgba(243,239,230,.42)}'
    + '#captura [aria-invalid=true]{border-color:#ff9a86}#captura .err{color:#ffb3a3;font-size:12.5px}'
    + '#captura .ir{width:100%;height:45px;margin-top:14px;padding:0 16px;border:0;border-radius:100px;background:#deae48;color:#0a1620;font:600 15.5px Inter,Manrope,Arial,sans-serif;cursor:pointer}#captura .ir:disabled{opacity:.6}'
    + '#captura .x{position:absolute;top:8px;right:9px;width:42px;height:42px;border:0;background:none;color:rgba(243,239,230,.6);font-size:24px;line-height:1;cursor:pointer}#captura .dados{margin-top:8px;font-size:11.5px;line-height:1.35;text-align:center;color:rgba(243,239,230,.6)}'
    + '@media(min-width:900px){#captura input{font-size:15px}}@media(max-width:480px),(max-height:680px){#captura{padding:13px 18px 10px}#captura h2{font-size:20px}#captura .pre{margin-top:7px}#captura .pre b{padding:3px 8px;font-size:12px}#captura label{margin-top:9px;font-size:13px}#captura input{height:42px;margin-top:3px}#captura .ir{height:42px;margin-top:11px}#captura .dados{margin-top:6px;font-size:11px}#captura .x{top:2px;right:4px}}@media(min-width:481px) and (max-height:680px){#captura{width:400px}}'
    + '#captura input:focus{outline:0;border-color:#deae48;box-shadow:0 0 0 1px #deae48}'
    + '#captura :focus-visible:not(input),#presente-topo:focus-visible{outline:3px solid #f3cf73;outline-offset:2px}';
  var fonte = document.createElement('link'); fonte.rel = 'stylesheet'; fonte.href = 'https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;600&display=swap';
  document.head.append(fonte, css);

  // presente no topo da hero, com contagem real até o prazo; tocar abre a captura; some sozinho quando acaba
  var hero = document.querySelector('.hero'), cta = document.querySelector('.js-cta');
  if (vale() && hero && cta) {
    var fx = document.createElement('a'); fx.id = 'presente-topo'; fx.className = 'js-cta'; fx.href = cta.href;
    fx.innerHTML = '<span class="pt-t">' + TX.faixa + ' <span class="pt-p">' + TX.prazo + '</span></span><span class="pt-r" aria-hidden="true">'
      + ['dias', 'horas', 'min', 'seg'].map(function (n) { return '<span class="pt-c"><span class="pt-n"></span><small>' + n + '</small></span>'; }).join('') + '</span>';
    hero.insertBefore(fx, hero.firstChild); hero.classList.add('com-presente');
    var li = document.querySelector('.li-bonus'); if (li) li.innerHTML = TX.bonus;
    var pecas = fx.querySelectorAll('.pt-n');
    var anda = function () {
      var s = Math.floor((PRAZO - new Date()) / 1000);
      if (s < 0) { fx.remove(); hero.classList.remove('com-presente'); clearInterval(rel); return; }
      [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (v, i) {
        var x = (v < 10 ? '0' : '') + v, p = pecas[i]; if (p.textContent === x) return;
        if (i < 2) p.nextSibling.textContent = ['dia', 'hora'][i] + (v === 1 ? '' : 's');
        p.classList.remove('vira'); void p.offsetWidth; p.textContent = x; p.classList.add('vira'); // só vira a peça que mudou
      });
    };
    var rel = setInterval(anda, 1000); anda();
  }

  var dl = document.createElement('dialog'); dl.id = 'captura'; dl.setAttribute('aria-labelledby', 'cap-t');
  if (!dl.showModal) return; // navegador muito antigo: o botão segue direto para a Eduzz
  var campo = function (id, rot, extra) { return '<label for="' + id + '">' + rot + '</label><input id="' + id + '" ' + extra + '><p class="err" id="e-' + id + '" role="alert"></p>'; };
  dl.innerHTML = '<form novalidate><button type="button" class="x" aria-label="Fechar">×</button><h2 id="cap-t">' + TX.titulo + '</h2><p>' + TX.texto + '</p>'
    + (vale() ? '<div class="pre">' + TX.presente + '<img src="' + PASTA + 'bonus-faixa.webp?v=2" width="920" height="345" alt="' + TX.presenteAlt + '"></div>' : '')
    + campo('cap-nome', TX.nome, 'autocomplete="name" autocapitalize="words" maxlength="80"')
    + campo('cap-email', TX.email, 'type="email" autocomplete="email" inputmode="email" maxlength="120"')
    + campo('cap-whats', TX.whats, 'type="tel" autocomplete="tel-national" inputmode="tel" maxlength="20" placeholder="(00) 00000-0000"')
    + '<button class="ir">' + TX.botao + '</button><p class="dados">' + (vale() ? TX.entrega : '') + TX.dados + '</p></form>';
  document.body.appendChild(dl);
  var $ = function (id) { return document.getElementById(id); }, alvo = null, passa = false;
  ['cap-nome', 'cap-email', 'cap-whats'].forEach(function (id) { $(id).addEventListener('input', function () { this.removeAttribute('aria-invalid'); $('e-' + id).textContent = ''; }); }); // o aviso some quando a pessoa corrige
  dl.querySelector('.x').onclick = function () { dl.close(); };
  dl.addEventListener('click', function (e) { if (e.target === dl) dl.close(); });

  // antes do app.js: o toque abre a captura; o clique de verdade só acontece depois do cadastro
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.js-cta');
    if (!a || passa || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); e.stopPropagation(); alvo = a; le(); if (veio.nome && !$('cap-email').value) $('cap-nome').value = veio.nome; dl.showModal();
    dl.querySelector('.ir').disabled = false; $($('cap-nome').value ? 'cap-email' : 'cap-nome').focus();
  }, true);

  var tel = function () { var n = $('cap-whats').value.replace(/\D/g, '').replace(/^0+/, ''); return n.length > 11 && n.indexOf('55') === 0 ? n.slice(2) : n; };
  var DDD = ' 11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99 ';
  // número válido: DDD que existe, celular com 9 (ou fixo) e nada de 99999-9999 ou 1234-5678. Fora do Brasil: começar com +
  var telOk = function (w) {
    var bruto = $('cap-whats').value.trim();
    if (/^\+(?!\s*55)/.test(bruto)) return /^[1-9]\d{7,14}$/.test(w) && !/(\d)\1{6}/.test(w);
    return DDD.indexOf(' ' + w.slice(0, 2) + ' ') >= 0 && /^\d{2}(9\d{8}|[2-5]\d{7})$/.test(w) && !/(\d)\1{6}/.test(w.slice(2)) && !/12345678|87654321/.test(w);
  };
  // e-mail: formato certo + erros comuns de digitação (gmial, .con), com a sugestão da forma certa
  var TROCA = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com', 'gmaill.com': 'gmail.com', 'gmail.com.br': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.cm': 'gmail.com', 'hotmal.com': 'hotmail.com', 'hotmai.com': 'hotmail.com', 'hotmial.com': 'hotmail.com', 'hotnail.com': 'hotmail.com', 'hotmail.co': 'hotmail.com', 'outlok.com': 'outlook.com', 'outloo.com': 'outlook.com', 'yaho.com': 'yahoo.com', 'yaho.com.br': 'yahoo.com.br', 'iclod.com': 'icloud.com' };
  var emailErro = function (m) {
    if (!/^[a-z0-9](?:[a-z0-9._%+-]*[a-z0-9_+-])?@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(m) || m.indexOf('..') >= 0) return TX.eEmail;
    var p = m.split('@'), d = p[1].replace(/\.(con|cpm|vom|comm|coom)$/, '.com'); d = TROCA[d] || d;
    return d === p[1] ? '' : 'Confira o e-mail. Seria ' + p[0] + '@' + d + '?';
  };
  dl.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = $('cap-nome').value.trim().replace(/\s+/g, ' '), email = $('cap-email').value.trim().toLowerCase(), w = tel(), eM = emailErro(email), ruim = null;
    [['cap-nome', nome.length > 1, TX.eNome], ['cap-email', !eM, eM], ['cap-whats', telOk(w), TX.eWhats]].forEach(function (c) {
      $(c[0]).setAttribute('aria-invalid', !c[1]); $('e-' + c[0]).textContent = c[1] ? '' : c[2]; if (!c[1] && !ruim) ruim = $(c[0]);
    });
    if (ruim) { ruim.focus(); return; }
    dl.querySelector('.ir').disabled = true;
    var lead = { tipo: 'audio', audio: 'Captura 3 Segredos', isca: true, nome: nome, email: email, whatsapp: w, faturamento: '',
      origem: origem + ' · foi para o pagamento' + (veio.resumo ? ' · ' + veio.resumo : ''), indice: '', faixa: '', eixoFragil: '', visibilidade: '', previsibilidade: '', autovalor: '', data: new Date().toISOString() };
    var ig = (alvo.href.match(/utm_content=(\d{12,25})/) || [])[1] || '';
    var aviso = JSON.stringify({ nome: nome, email: email, whatsapp: w, origem: origem, bloqueios: veio.resumo || '', ig: ig });
    if (LOCAL) { console.log('[prévia] iria para a planilha:', JSON.stringify(lead)); console.log('[prévia] iria para o aviso:', aviso); }
    else fetch(URL_AVISO, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: aviso }).catch(function () {});
    if (!LOCAL) fetch(URL_LEADS, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(lead) }).catch(function () {});
    var u = new URL(alvo.href); u.searchParams.set('name', nome); u.searchParams.set('email', email); u.searchParams.set('phone', w); u.searchParams.set('cel', w);
    var antes = alvo.href; alvo.href = u.href; passa = true; alvo.click(); passa = false; alvo.href = antes;
  });
  // se a pessoa voltar da Eduzz, o botão funciona de novo
  addEventListener('pageshow', function () { dl.querySelector('.ir').disabled = false; });
})();
