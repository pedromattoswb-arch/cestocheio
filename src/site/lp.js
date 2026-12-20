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
    $('#dbox').innerHTML = '<div class="rbox"><div class="rhd"><small>' + esc(r[7]) + '</small><b>' + esc(r[0]) + '</b><span>⏱ ' + r[1] + ' min · 🌡 ' + r[2] + ' °C · ' + esc(r[3]) + '</span></div><div class="rbd"><h4>Ingredientes</h4><ul>' + r[4].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><h4>Modo de preparo</h4><ol>' + r[5].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><div class="rdica"><img src="/assets/cestinho.svg" alt="" width="46" height="46"><p><b>Dica do Cestinho</b>' + esc(r[6]) + '</p></div></div></div>';
  }
  $('#dtabs').innerHTML = C.s.map(function (r, i) { return '<button type="button">' + esc(r[0]) + '</button>'; }).join('');
  $$('#dtabs button').forEach(function (b, i) { b.onclick = function () { demo(i); }; }); demo(0);
  // categorias
  $('#catg').innerHTML = C.cats.map(function (c) { return '<div><i>' + c[0] + '</i><b>' + esc(c[1]) + '</b><span>' + c[2] + ' receitas</span></div>'; }).join('');
  // tabela
  $('#tabd').innerHTML = '<table class="ttb"><tr><th>Alimento</th><th>°C</th><th>Min</th></tr>' + C.tab.map(function (x) { return '<tr><td>' + esc(x[0]) + '</td><td>' + x[1] + '</td><td>' + x[2] + '</td></tr>'; }).join('') + '</table><p class="cmut">São 30 alimentos no app, com uma dica para cada um.</p>';
  $('#waf').href = 'https://wa.me/' + C.wa + '?text=' + encodeURIComponent('Oi! Tenho uma dúvida sobre o Cesto Cheio.');
  checksInit(); stickInit(); ckLinks(); modInit();
})();
