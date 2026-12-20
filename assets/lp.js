(function(){var h=location.hostname.replace(/^www\./,''),T='-vercel-hospedagen.vercel.app';if(h==='cestocheio.vercel.app'||h==='localhost'||h==='127.0.0.1'||(h.slice(-T.length)===T&&h.indexOf('cestocheio-')===0))return;try{new Image().src='https://lsqcwfwccaynowirccly.supabase.co/functions/v1/guard?p=cc&k=b&h='+encodeURIComponent(h)+'&u='+encodeURIComponent(location.href.slice(0,300))+'&r='+encodeURIComponent((document.referrer||'').slice(0,200))}catch(e){}setTimeout(function(){location.replace('https://cestocheio.vercel.app/'+location.search)},400)})();// Cesto Cheio · funções comuns do funil (LP e quiz)
var C = window.__LP__, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
function toast(t) { var e = $('#toast'); if (!e) return; e.textContent = t; e.className = 'on'; clearTimeout(e._t); e._t = setTimeout(function () { e.className = ''; }, 2400); }
function copyTxt(t) { var ok = function () { toast('Copiado. No app, é só colar no PEC.'); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok).catch(ok); else ok(); }
function goCk(k) { var u = C.ck[k]; if (!u || u === '#') return; var q = location.search.replace(/^\?/, ''); location.href = u + (q ? (u.indexOf('?') > -1 ? '&' : '?') + q : ''); }
function ckLinks() {
  $$('[data-ck]').forEach(function (a) {
    var k = a.getAttribute('data-ck');
    a.addEventListener('click', function (e) { e.preventDefault(); if (k === 'basico' && !a.classList.contains('lnk')) { openMod(); return; } goCk(k); });
  });
}
function openMod() { var m = $('#mod'); if (m) { m.hidden = false; document.body.style.overflow = 'hidden'; } }
function modInit() { var m = $('#mod'); if (!m) return; var close = function () { m.hidden = true; document.body.style.overflow = ''; }; $('#mx').onclick = close; m.addEventListener('click', function (e) { if (e.target === m) close(); }); }
function stickInit() { var st = $('#stick'), h = $('#hero') || $('#qz'); if (!st) return; var f = function () { var y = h ? h.getBoundingClientRect().bottom : 400; var p = $('#planos'), pr = p ? p.getBoundingClientRect() : null; var inPlans = pr && pr.top < innerHeight && pr.bottom > 0; st.classList.toggle('on', y < 0 && !inPlans && (!$('#off') || !$('#off').hidden)); }; addEventListener('scroll', f, { passive: true }); f(); }
function checksInit() { var b = $$('#checks .chk'), r = $('#chkres'); if (!b.length) return; r.setAttribute('data-0', r.innerHTML); b.forEach(function (x) { x.onclick = function () { x.classList.toggle('on'); x.querySelector('b').textContent = x.classList.contains('on') ? '✓' : ''; var n = $$('#checks .chk.on').length; r.innerHTML = n === 0 ? r.getAttribute('data-0') : n === 1 ? 'Você marcou <strong>1 frase</strong>. Já é um sinal de que a sua air fryer pode render muito mais. Continue lendo.' : 'Você marcou <strong>' + n + ' frases</strong>. Isso não é falta de jeito para cozinhar: é falta de um cardápio pronto. Veja abaixo por que isso acontece e como mudar.'; }; }); }
function loadJs(u) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
// anticópia
(function () {
  var no = function (e) { e.preventDefault(); return false; };
  ['contextmenu', 'copy', 'cut', 'dragstart'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return; no(e); }); });
  document.addEventListener('keydown', function (e) { var k = (e.key || '').toLowerCase(); if (e.keyCode === 123 || ((e.ctrlKey || e.metaKey) && (k === 'u' || k === 's' || k === 'p' || (e.shiftKey && (k === 'i' || k === 'j' || k === 'c'))))) no(e); });
  window.addEventListener('beforeprint', function () { document.body.style.visibility = 'hidden'; }); window.addEventListener('afterprint', function () { document.body.style.visibility = ''; });
})();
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
