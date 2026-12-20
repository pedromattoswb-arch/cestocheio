(function () {
  var ic = function (e) { return '<i class="qi" aria-hidden="true">' + e + '</i>'; };
  var Q = [
    { k: 'quem', t: 'Para quantas pessoas você cozinha?', o: [['1', 'Só para mim', '🙋'], ['2', 'Para 2 pessoas', '👫'], ['4', 'Para 3 ou 4 pessoas', '👨‍👩‍👧'], ['5', 'Para 5 ou mais', '👨‍👩‍👧‍👦']] },
    { k: 'usa', t: 'Hoje, o que mais sai da sua air fryer?', o: [['bat', 'Batata frita', '🍟'], ['fra', 'Frango', '🍗'], ['req', 'Reaquecer comida', '🔁'], ['nada', 'Quase nada, ela fica parada', '😶']] },
    { k: 'dor', t: 'O que mais pesa na hora de cozinhar?', o: [['ideia', 'Não saber o que fazer hoje', '🤔'], ['tempo', 'Não saber o tempo e a temperatura', '🌡️'], ['pressa', 'A pressa do dia a dia', '⏰'], ['compra', 'Esquecer o que comprar', '🛒']] },
    { k: 't1', quiz: 1, t: 'Mito ou verdade: encher bem o cesto economiza tempo.', o: [['mito', 'Mito', '🙅'], ['verdade', 'Verdade', '👍']], ok: 'mito', fb: ['Isso! Cesto cheio demais não deixa o ar circular: a comida fica murcha e demora mais.', 'É mito: cesto cheio demais não deixa o ar circular. Melhor duas levas rápidas do que uma murcha.'] },
    { k: 't2', quiz: 1, t: 'Para adaptar uma receita de forno na air fryer, você…', o: [['menos', 'Diminui cerca de 20 °C e um quarto do tempo', '⬇️'], ['igual', 'Usa a mesma temperatura e o mesmo tempo', '🟰']], ok: 'menos', fb: ['Certo! A air fryer é um forno pequeno e mais forte: tire cerca de 20 °C e um quarto do tempo.', 'Na air fryer, tire cerca de 20 °C e um quarto do tempo: ela é um forno pequeno e mais forte.'] },
    { k: 'quer', t: 'O que você mais quer fazer nela?', o: [['almoco', 'Almoço e jantar de verdade', '🍽️'], ['lanche', 'Lanches e petiscos', '🥟'], ['leve', 'Comida mais leve', '🥗'], ['doce', 'Doces e bolos', '🍰']] }
  ];
  var A = {}, step = 0, root = $('#qz'), acertos = 0;
  function head() { return '<div class="qh"><button id="qb" aria-label="Voltar"' + (step ? '' : ' style="visibility:hidden"') + '>‹</button><b>Cesto Cheio</b><span>' + Math.round(step / Q.length * 100) + '%</span></div><div class="pg"><i style="width:' + (step / Q.length * 100) + '%"></i></div>'; }
  function next() { step++; if (step < Q.length) ask(); else load(); window.scrollTo(0, 0); }
  function ask() {
    var q = Q[step];
    root.innerHTML = head() + (step === 0 ? '<div class="qint"><img src="/assets/img/p_cest_1.webp" alt="" width="90" height="104"><p><b>Oi! Eu sou o Cestinho.</b> Responda 6 perguntas rápidas e eu monto o cardápio da sua air fryer.</p></div><div class="qstrip"><img src="/assets/img/frango_s.webp" alt=""><img src="/assets/img/paodequeijo_s.webp" alt=""><img src="/assets/img/brownie_s.webp" alt=""></div>' : '') + '<h1>' + q.t + '</h1><p class="qs">' + (q.quiz ? 'Toque na resposta que você acha certa.' : 'Toque na opção que mais combina com a sua cozinha.') + '</p><div class="opts">' + q.o.map(function (o) { return '<button type="button" data-v="' + o[0] + '">' + ic(o[2]) + '<span>' + o[1] + '</span></button>'; }).join('') + '</div><div id="fb"></div>';
    $$('.opts button').forEach(function (b) {
      b.onclick = function () {
        var v = b.getAttribute('data-v'); A[q.k] = v;
        if (!q.quiz) { b.classList.add('pick'); setTimeout(next, 260); return; }
        var ok = v === q.ok; if (ok) acertos++;
        $$('.opts button').forEach(function (x) { x.disabled = true; var xv = x.getAttribute('data-v'); if (xv === q.ok) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        $('#fb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? 'Acertou' : 'Quase') + '</b><p>' + q.fb[ok ? 0 : 1] + '</p><button class="btn full" id="nx" type="button">Próxima pergunta →</button></div>';
        $('#nx').onclick = next; $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
    });
    var bk = $('#qb'); if (bk) bk.onclick = function () { if (step) { step--; ask(); } };
  }
  function load() {
    root.innerHTML = '<div class="ld"><div class="spin"></div><p id="lt">Separando receitas para a sua casa…</p></div>';
    var m = ['Conferindo tempo e temperatura…', 'Montando o seu cardápio…'], k = 0; var t = setInterval(function () { if ($('#lt') && m[k]) $('#lt').textContent = m[k++]; }, 950);
    setTimeout(function () { clearInterval(t); result(); window.scrollTo(0, 0); }, 3000);
  }
  function result() {
    var pes = { '1': 'só para você', '2': 'para 2 pessoas', '4': 'para a família', '5': 'para a casa cheia' }[A.quem] || 'para a sua casa';
    var foco = { almoco: ['Almoço e jantar', ['Frango a passarinho', 'Coxa e sobrecoxa douradinha', 'Picanha na air fryer', 'Tilápia grelhada com ervas']], lanche: ['Lanches e petiscos', ['Coxinha de frango sem fritar', 'Pastel de forno', 'Anéis de cebola', 'Bolinho de arroz']], leve: ['Leves e fit', ['Frango fit com limão e ervas', 'Salmão com aspargos', 'Chips de abobrinha', 'Hambúrguer de lentilha']], doce: ['Doces e sobremesas', ['Brownie de chocolate', 'Churros de forno', 'Bolo de cenoura', 'Petit gâteau']] }[A.quer] || ['Almoço e jantar', ['Frango a passarinho']];
    var dor = { ideia: ['Decidir em 1 minuto', 'Em "Tenho em casa" você digita o que tem na geladeira e o app mostra o que dá para fazer. No Completo, o cardápio da semana já vem pronto.'], tempo: ['Tempo e temperatura em cada receita', 'Toda receita diz os minutos e os graus, e o timer avisa quando está pronto. No Completo, a tabela tem 30 alimentos e o conversor adapta receitas de forno.'], pressa: ['Receitas de até 20 minutos', 'A maioria das receitas fica pronta em menos de 20 minutos, com 3 passos curtos.'], compra: ['Lista de compras em um toque', 'Os ingredientes vão direto para a lista, que você manda no WhatsApp. No Completo, a semana inteira vira lista.'] }[A.dor];
    var usa = A.usa === 'nada' ? ['A air fryer vai trabalhar', 'Começar com receitas de 10 a 15 minutos é o jeito mais fácil de a air fryer sair do canto.'] : A.usa === 'req' ? ['Muito além de reaquecer', 'Ela faz almoço completo: frango com batata e cenoura sai em 30 minutos numa leva só.'] : null;
    var fph = { almoco: ['frango', 'picanha', 'batata'], lanche: ['coxinha', 'pizza', 'paodequeijo'], leve: ['tilapia', 'legumes', 'marmita'], doce: ['brownie', 'doces', 'cafe'] }[A.quer] || ['frango', 'batata', 'brownie'];
    var h = '<div class="res"><div class="rph"><img class="big" src="/assets/img/' + fph[0] + '.webp" alt=""><img src="/assets/img/' + fph[1] + '_s.webp" alt=""><img src="/assets/img/' + fph[2] + '_s.webp" alt=""><span class="afb">🔥 Tudo na air fryer</span></div><p class="eye">Seu cardápio</p><h1>Cozinhando ' + esc(pes) + ', comece por <em>' + esc(foco[0]) + '</em></h1>' +
      '<div class="rc"><b>4 receitas para esta semana</b><p>' + foco[1].map(esc).join(' · ') + '</p></div>' +
      [dor, usa].filter(Boolean).map(function (x) { return '<div class="rc"><b>' + x[0] + '</b><p>' + x[1] + '</p></div>'; }).join('') +
      '<div class="rc"><b>Você acertou ' + acertos + ' de 2 no teste rápido</b><p>' + (acertos === 2 ? 'Você já entende a sua air fryer. Agora é ter as receitas certas na mão.' : 'Essas dicas aparecem no app com o Cestinho, dentro das receitas.') + '</p></div></div>';
    if (C.vt) h += '<h2 class="vt">Veja o Cesto Cheio em ação</h2><p class="vsub">Chega de perguntar "o que eu faço hoje?": em menos de 2 minutos você vê como escolher a receita, ligar o timer e montar a lista da semana.</p><div class="vsl" id="vsl"></div><div class="vbar"><p id="vw">▶ Dê o play: o seu plano aparece aqui embaixo quando o vídeo chegar em 75%.</p><div class="pg"><i id="vp" style="width:0"></i></div></div>';
    else h += '<a class="btn full" href="#planos" id="vpl">Ver os planos</a>';
    root.innerHTML = h; $('#off').hidden = !!C.vt;
    if (C.vt) {
      $('#vsl').innerHTML = '<vturb-smartplayer id="vid-' + C.vt.id + '" style="display:block;margin:0 auto;width:100%"></vturb-smartplayer>';
      loadJs('https://scripts.converteai.net/' + C.vt.conta + '/players/' + C.vt.id + '/v4/player.js');
      var done = false, show = function () { if (done) return; done = true; $('#off').hidden = false; var w = $('#vw'); if (w) w.textContent = '✓ Pronto! O seu plano está logo abaixo 👇'; var vp = $('#vp'); if (vp) vp.style.width = '100%'; };
      var iv = setInterval(function () { try { var sp = document.getElementById('vid-' + C.vt.id), v = (sp && sp.duration > 0) ? sp : (document.querySelector('.vsl video') || null); if (v && v.duration > 0) { var r = v.currentTime / v.duration; var vp = $('#vp'); if (vp) vp.style.width = Math.min(100, Math.round(r / .75 * 100)) + '%'; var w = $('#vw'); if (w && r > .02 && r < .75) w.textContent = 'Liberando o seu plano: ' + Math.min(99, Math.round(r / .75 * 100)) + '%'; if (r >= .75) { clearInterval(iv); show(); } } } catch (e) { } }, 1000);
    }
  }
  var G = [['frango', 'Coxa e sobrecoxa douradinha', 25, 200], ['batata', 'Batata frita crocante', 20, 200], ['paodequeijo', 'Pão de queijo', 15, 180], ['costelinha', 'Costelinha caramelizada', 35, 180], ['picanha', 'Picanha no ponto', 18, 200], ['coxinha', 'Coxinha sem fritura', 18, 200], ['pizza', 'Pizza de pão sírio', 8, 180], ['tilapia', 'Tilápia com legumes', 15, 200], ['almondega', 'Almôndegas ao sugo', 18, 180], ['brownie', 'Brownie molhadinho', 20, 160]];
  var gl = $('#gal'); if (gl) gl.innerHTML = G.map(function (g) { return '<figure class="gi"><img src="/assets/img/' + g[0] + '.webp" alt="' + esc(g[1]) + ' feito na air fryer" loading="lazy" width="720" height="720"><span class="afb">🔥 Na air fryer</span><figcaption><b>' + esc(g[1]) + '</b><span>⏱ ' + g[2] + ' min · 🌡 ' + g[3] + ' °C</span></figcaption></figure>'; }).join('');
  $('#waf').href = 'https://wa.me/' + C.wa + '?text=' + encodeURIComponent('Oi! Tenho uma dúvida sobre o Cesto Cheio.');
  ckLinks(); modInit(); stickInit(); ask();
})();
