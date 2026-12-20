(function () {
  var norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  // timer animado no celular do topo
  (function () { var t = 1198, e = $('.tmr'); if (!e) return; setInterval(function () { t = t > 0 ? t - 1 : 1198; e.textContent = Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }, 1000); })();
  // ferramenta: tenho em casa
  var tags = [];
  function casa() {
    $('#chips').innerHTML = tags.map(function (g, i) { return '<button class="chip" type="button" data-i="' + i + '">' + esc(g) + ' ×</button>'; }).join('');
    $$('#chips .chip').forEach(function (b) { b.onclick = function () { tags.splice(+b.getAttribute('data-i'), 1); casa(); }; });
    if (!tags.length) { $('#cres').innerHTML = '<p class="cmut">Comece com algo simples, como <b>frango</b> ou <b>ovo</b>.</p>'; return; }
    var res = C.casa.map(function (r) { var m = tags.filter(function (g) { return r[3].indexOf(norm(g)) >= 0; }).length; return [m, r]; }).filter(function (a) { return a[0] > 0; }).sort(function (a, b) { return b[0] - a[0] || a[1][1] - b[1][1]; });
    $('#cres').innerHTML = '<p class="cnum"><b>' + res.length + ' receitas</b> usam o que você tem' + (res.length ? '. Veja algumas:' : '. Tente outro ingrediente.') + '</p><div class="clist">' + res.slice(0, 6).map(function (a) { return '<div><b>' + esc(a[1][0]) + '</b><span>⏱ ' + a[1][1] + ' min · 🌡 ' + a[1][2] + ' °C · usa ' + a[0] + ' de ' + tags.length + '</span></div>'; }).join('') + '</div>' + (res.length > 6 ? '<p class="cmut">E mais ' + (res.length - 6) + ' no app, com o passo a passo e o timer.</p>' : '') + '<a class="btn" href="#planos">Quero ver todas no app</a>';
  }
  var add = function () { var v = $('#ci').value; v.split(',').map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (s) { if (tags.indexOf(s) < 0) tags.push(s); }); $('#ci').value = ''; casa(); };
  $('#cb').onclick = add; $('#ci').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); add(); } };
  // demo de receita
  function demo(i) {
    var r = C.s[i];
    $$('#dtabs button').forEach(function (b, j) { b.classList.toggle('on', j === i); });
    $('#dbox').innerHTML = '<div class="rbox"><div class="rimg"><img src="/assets/img/' + r[8] + '.webp" alt="' + esc(r[0]) + '" loading="lazy"><span class="afb">🔥 Na air fryer · ' + r[1] + ' min · ' + r[2] + ' °C</span></div><div class="rhd"><small>' + esc(r[7]) + '</small><b>' + esc(r[0]) + '</b><span>⏱ ' + r[1] + ' min · 🌡 ' + r[2] + ' °C · ' + esc(r[3]) + '</span></div><div class="rbd"><h4>Ingredientes</h4><ul>' + r[4].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><h4>Modo de preparo</h4><ol>' + r[5].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><div class="rdica"><img src="/assets/img/p_cest_2.webp" alt="" width="56" height="64"><p><b>Dica do Cestinho</b>' + esc(r[6]) + '</p></div></div></div>';
  }
  $('#dtabs').innerHTML = C.s.map(function (r, i) { return '<button type="button">' + esc(r[0]) + '</button>'; }).join('');
  $$('#dtabs button').forEach(function (b, i) { b.onclick = function () { demo(i); }; }); demo(0);
  // categorias
  $('#catg').innerHTML = C.cats.map(function (c) { return '<div class="cph"><img src="/assets/img/' + c[3] + '_s.webp" alt="" loading="lazy"><b>' + c[0] + ' ' + esc(c[1]) + '</b><span>' + c[2] + ' receitas</span></div>'; }).join('');
  // galeria de pratos
  var G = [['frango', 'Coxa e sobrecoxa douradinha', 25, 200], ['batata', 'Batata frita crocante', 20, 200], ['paodequeijo', 'Pão de queijo', 15, 180], ['costelinha', 'Costelinha caramelizada', 35, 180], ['picanha', 'Picanha no ponto', 18, 200], ['coxinha', 'Coxinha sem fritura', 18, 200], ['pizza', 'Pizza de pão sírio', 8, 180], ['tilapia', 'Tilápia com legumes', 15, 200], ['almondega', 'Almôndegas ao sugo', 18, 180], ['brownie', 'Brownie molhadinho', 20, 160], ['cafe', 'Café da manhã completo', 12, 180], ['legumes', 'Legumes assados', 15, 200]];
  $('#gal').innerHTML = G.map(function (g) { return '<figure class="gi"><img src="/assets/img/' + g[0] + '.webp" alt="' + esc(g[1]) + ' feito na air fryer" loading="lazy" width="720" height="720"><span class="afb">🔥 Na air fryer</span><figcaption><b>' + esc(g[1]) + '</b><span>⏱ ' + g[2] + ' min · 🌡 ' + g[3] + ' °C</span></figcaption></figure>'; }).join('');
  // tabela
  $('#tabd').innerHTML = '<table class="ttb"><tr><th>Alimento</th><th>°C</th><th>Min</th></tr>' + C.tab.map(function (x) { return '<tr><td>' + esc(x[0]) + '</td><td>' + x[1] + '</td><td>' + x[2] + '</td></tr>'; }).join('') + '</table><p class="cmut">São 30 alimentos no app, com uma dica para cada um.</p>';
  $('#waf').href = 'https://wa.me/' + C.wa + '?text=' + encodeURIComponent('Oi! Tenho uma dúvida sobre o Cesto Cheio.');
  checksInit(); stickInit(); ckLinks(); modInit();
})();
