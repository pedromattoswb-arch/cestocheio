// Cesto Cheio · app da cliente
(function () {
  'use strict';
  var CFG = window.__CC__;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var brl = function (n) { return 'R$ ' + (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); };
  var num = function (s) { var n = parseFloat(String(s || '').replace(/\./g, '').replace(',', '.')); return isNaN(n) ? 0 : n; };
  var norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, storageKey: 'cc-auth' } });
  var S = { user: null, plan: '', ext: {}, base: null, comp: null, cache: {}, data: { fav: {}, lista: [], feitas: {}, casa: [], sem: 0 } };
  var VER = 'v' + CFG.v + ':';
  var EXTRAS = [
    { k: 'lanche', n: 'Lancheira da Semana', d: '30 lanches escolares na air fryer e o cardápio de 4 semanas.', p: 'R$ 9,90', i: '🎒' },
    { k: 'marmita', n: 'Marmitas da Semana', d: '4 semanas de marmitas congeláveis feitas em 2 horas.', p: 'R$ 12,90', i: '🍱' },
    { k: 'salgados', n: 'Salgados de Air Fryer para Vender', d: '20 salgados com custo, calculadora de preço e mensagens.', p: 'R$ 14,90', i: '🥟' },
    { k: 'doces', n: 'Doces de Pote e Brownies para Vender', d: '16 doces com custo, calculadora de preço e mensagens.', p: 'R$ 14,90', i: '🧁' }
  ];
  // ---------- armazenamento ----------
  var idb = (function () { var p; function db() { return p || (p = new Promise(function (ok, no) { var r = indexedDB.open('cc', 1); r.onupgradeneeded = function () { r.result.createObjectStore('c'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; })); } return { get: function (k) { return db().then(function (d) { return new Promise(function (ok) { var q = d.transaction('c').objectStore('c').get(k); q.onsuccess = function () { ok(q.result); }; q.onerror = function () { ok(null); }; }); }).catch(function () { return null; }); }, put: function (k, v) { return db().then(function (d) { d.transaction('c', 'readwrite').objectStore('c').put(v, k); }).catch(function () { }); } }; })();
  function get(id) {
    if (S.cache[id]) return Promise.resolve(S.cache[id]);
    return idb.get(VER + id).then(function (v) {
      if (v) return (S.cache[id] = v);
      return sb.from('cc_conteudo').select('data').eq('id', id).maybeSingle().then(function (r) { if (r.error || !r.data) return null; idb.put(VER + id, r.data.data); return (S.cache[id] = r.data.data); });
    });
  }
  var saveT;
  function save() { try { localStorage.setItem('cc-d-' + S.user.id, JSON.stringify(S.data)); } catch (e) { } clearTimeout(saveT); saveT = setTimeout(function () { sb.from('cc_dados').upsert({ user_id: S.user.id, data: S.data, updated_at: new Date().toISOString() }).then(function () { }); }, 1200); }
  function toast(t) { var e = $('#toast'); e.textContent = t; e.className = 'on'; clearTimeout(e._t); e._t = setTimeout(function () { e.className = ''; }, 2400); }
  function copy(t, msg) {
    var done = function () { toast(msg || 'Copiado.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(done).catch(function () { fallback(t); done(); });
    fallback(t); done();
  }
  function fallback(t) { var a = document.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;top:-99px;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) { } a.remove(); }
  // ---------- base ----------
  var V = $('#v');
  function shell(on) { document.body.className = on ? 'in' : 'out'; }
  function nav(h) { $$('#nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === h); }); }
  function head(t, back, sub) { return '<header class="hd">' + (back ? '<a class="bk" href="' + back + '" aria-label="Voltar">‹</a>' : '') + '<div><h1>' + esc(t) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div></header>'; }
  function wa(t) { return 'https://wa.me/' + CFG.wa + '?text=' + encodeURIComponent(t || 'Oi! Preciso de ajuda com o Cesto Cheio.'); }
  var full = function () { return S.plan === 'completo'; };
  var PH = { cafe: 'cafe', lanche: 'coxinha', frango: 'frango', carne: 'picanha', porco: 'costelinha', peixe: 'tilapia', veg: 'legumes', legumes: 'legumes', batata: 'batata', paes: 'pizza', doce: 'brownie', leve: 'marmita' };
  function dica(t) { return '<div class="dica"><img src="/assets/img/p_cest_2.webp" alt="" width="54" height="62"><p><b>Dica do Cestinho</b>' + esc(t) + '</p></div>'; }
  function upsell(t) { return '<div class="up"><img src="/assets/img/p_cest_3.webp" alt="" width="64" height="74"><b>' + esc(t) + '</b><p>Faz parte do Cesto Cheio Completo: 220 receitas, cardápio da semana pronto com lista de compras, tabela de tempo e temperatura, conversor do forno, 24 molhos e caldas e o guia de limpeza.</p><a class="bt" href="' + CFG.ck.especial + '" target="_blank" rel="noopener">Levar o Completo por R$ 29,90</a></div>'; }
  // ---------- receitas ----------
  function cats() { var o = {}, b = S.base.cats, c = S.comp ? S.comp.cats : {}; Object.keys(b).forEach(function (k) { o[k] = [b[k][0], b[k][1], b[k][2].concat(c[k] || [])]; }); return o; }
  function rec(id) { var p = id.split(':'), c = cats()[p[0]]; return c ? c[2][+p[1]] : null; }
  function allRec() { var o = [], C = cats(); Object.keys(C).forEach(function (k) { C[k][2].forEach(function (r, i) { o.push([k + ':' + i, r, k]); }); }); return o; }
  function card(id, r) { return '<a class="rc" href="#/r/' + id + '"><div><b>' + esc(r[0]) + '</b><span>⏱ ' + r[1] + ' min · 🌡 ' + r[2] + ' °C · ' + esc(r[3]) + '</span></div><i>' + (S.data.fav[id] ? '♥' : '›') + '</i></a>'; }
  function total() { var t = 0, C = cats(); Object.keys(C).forEach(function (k) { t += C[k][2].length; }); return t; }
  var R = {};
  R.home = function () {
    nav('#/'); var n = Object.keys(S.data.feitas).length, nm = (S.user.user_metadata && S.user.user_metadata.full_name || '').split(' ')[0];
    var sug = allRec(), d = new Date(), pick = sug[(d.getDate() * 7 + d.getMonth() * 3) % sug.length];
    V.innerHTML = '<div class="hpic"><img src="/assets/img/mesa.webp" alt=""><span>🔥 Tudo na air fryer</span></div><div class="hero"><img src="/assets/img/p_cest_1.webp" alt="" width="80" height="92"><div><small>' + (nm ? 'Olá, ' + esc(nm) + '!' : 'Olá!') + '</small><h1>O que vai pro cesto hoje?</h1><p>' + total() + ' receitas · ' + n + ' já feitas por você</p></div></div>' +
      '<div class="pad"><div class="sr"><input id="q" type="search" placeholder="Buscar receita: frango, batata, bolo…" aria-label="Buscar receita"><button class="bt sm" id="qb">Buscar</button></div>' +
      '<div class="tiles"><a href="#/receitas"><i>📖</i><b>Receitas</b><span>Por categoria</span></a><a href="#/casa"><i>🧺</i><b>Tenho em casa</b><span>Diga o que tem</span></a><a href="#/cardapio"><i>🗓️</i><b>Cardápio da semana</b><span>' + (full() ? 'Pronto com lista' : 'No Completo') + '</span></a><a href="#/lista"><i>🛒</i><b>Lista de compras</b><span>' + S.data.lista.filter(function (x) { return !x.ok; }).length + ' itens</span></a></div>' +
      '<h2>Sugestão do dia</h2>' + card(pick[0], pick[1]) +
      (Object.keys(S.data.fav).length ? '<h2>Suas favoritas</h2><div class="list">' + Object.keys(S.data.fav).slice(0, 6).map(function (id) { var r = rec(id); return r ? card(id, r) : ''; }).join('') + '</div>' : '') +
      dica('Pré-aqueça por 3 minutos e não encha o cesto: o ar quente precisa circular para tudo ficar crocante.') + '</div>';
    var go = function () { var v = $('#q').value.trim(); if (v) location.hash = '#/busca/' + encodeURIComponent(v); };
    $('#qb').onclick = go; $('#q').onkeydown = function (e) { if (e.key === 'Enter') go(); };
  };
  R.receitas = function () {
    nav('#/receitas'); var C = cats();
    V.innerHTML = head('Receitas', '', total() + ' receitas com tempo e temperatura') + '<div class="pad"><div class="cats">' + Object.keys(C).map(function (k) { return '<a class="cp" href="#/c/' + k + '"><img src="/assets/img/' + (PH[k] || 'mesa') + '_s.webp" alt="" loading="lazy"><i>' + C[k][1] + '</i><b>' + esc(C[k][0]) + '</b><span>' + C[k][2].length + ' receitas</span></a>'; }).join('') + '</div>' + (full() ? '' : upsell('Mais 100 receitas no Completo')) + '</div>';
  };
  R.c = function (k) {
    nav('#/receitas'); var c = cats()[k]; if (!c) return R.receitas();
    V.innerHTML = head(c[0], '#/receitas', c[2].length + ' receitas') + '<div class="pad"><div class="hpic"><img src="/assets/img/' + (PH[k] || 'mesa') + '.webp" alt=""><span>🔥 Tudo na air fryer</span></div><div class="list">' + c[2].map(function (r, i) { return card(k + ':' + i, r); }).join('') + '</div></div>';
  };
  R.busca = function (q) {
    nav('#/receitas'); q = decodeURIComponent(q || ''); var w = norm(q).split(/\s+/).filter(Boolean);
    var res = allRec().filter(function (x) { var t = norm(x[1][0] + ' ' + x[1][4]); return w.every(function (p) { return t.indexOf(p) >= 0; }); });
    V.innerHTML = head('Busca: ' + q, '#/', res.length + ' receitas') + '<div class="pad"><div class="list">' + (res.length ? res.slice(0, 80).map(function (x) { return card(x[0], x[1]); }).join('') : '<p class="mut">Nada encontrado. Tente uma palavra só, como "frango" ou "queijo".</p>') + '</div></div>';
  };
  R.r = function (id) {
    nav('#/receitas'); var r = rec(id); if (!r) return R.receitas(); var k = id.split(':')[0];
    var ing = r[4].split(';').map(function (s) { return s.trim(); }), pas = r[5].split('|');
    V.innerHTML = head(r[0], '#/c/' + k) + '<div class="pad"><div class="hpic"><img src="/assets/img/' + (PH[k] || 'mesa') + '.webp" alt=""><span>🔥 Na air fryer · ' + r[1] + ' min · ' + r[2] + ' °C</span></div><div class="meta"><span>⏱ <b>' + r[1] + ' min</b></span><span>🌡 <b>' + r[2] + ' °C</b></span><span>🍽 <b>' + esc(r[3]) + '</b></span></div>' +
      '<div class="row2"><button class="bt" id="tm">▶ Timer de ' + r[1] + ' min</button><button class="bt light" id="fv">' + (S.data.fav[id] ? '♥ Favorita' : '♡ Favoritar') + '</button></div>' +
      '<h2>Ingredientes</h2><ul class="ing">' + ing.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul><button class="bt light" id="al">🛒 Pôr ingredientes na lista</button>' +
      '<h2>Modo de preparo</h2><ol class="steps">' + pas.map(function (s) { return '<li>' + esc(s.trim()) + '</li>'; }).join('') + '</ol>' + dica(r[6]) +
      '<button class="bt ' + (S.data.feitas[id] ? 'light' : '') + '" id="fz">' + (S.data.feitas[id] ? '✓ Já fiz esta receita' : 'Marcar como feita') + '</button></div>';
    $('#tm').onclick = function () { timer(r[1], r[0]); };
    $('#fv').onclick = function () { if (S.data.fav[id]) delete S.data.fav[id]; else S.data.fav[id] = 1; save(); R.r(id); };
    $('#fz').onclick = function () { if (S.data.feitas[id]) delete S.data.feitas[id]; else S.data.feitas[id] = Date.now(); save(); toast(S.data.feitas[id] ? 'Boa! Receita marcada.' : 'Desmarcada.'); R.r(id); };
    $('#al').onclick = function () { addLista(ing); toast(ing.length + ' itens na lista de compras.'); };
  };
  // ---------- timer ----------
  var TM = null;
  function beep() { try { var a = new (window.AudioContext || window.webkitAudioContext)(); [0, .35, .7].forEach(function (d) { var o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); g.gain.value = .2; o.start(a.currentTime + d); o.stop(a.currentTime + d + .22); }); } catch (e) { } if (navigator.vibrate) navigator.vibrate([300, 150, 300]); }
  function timer(min, nome) {
    clearInterval(TM && TM.i); var end = Date.now() + min * 60000, el = $('#tmr');
    TM = { end: end, i: setInterval(tick, 500) }; el.hidden = false; el.innerHTML = '<span id="tmt"></span><b>' + esc(nome) + '</b><button id="tmx" aria-label="Parar timer">×</button>';
    $('#tmx').onclick = function () { clearInterval(TM.i); el.hidden = true; };
    function tick() { var s = Math.max(0, Math.round((TM.end - Date.now()) / 1000)); $('#tmt').textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); if (!s) { clearInterval(TM.i); beep(); $('#tmt').textContent = 'Pronto!'; toast('Tempo! Confira o ponto e sirva.'); } }
    tick(); toast('Timer iniciado. Pode navegar pelo app.');
  }
  // ---------- tenho em casa ----------
  R.casa = function () {
    nav('#/casa'); var tags = S.data.casa;
    var res = tags.length ? allRec().map(function (x) { var t = norm(x[1][4]), m = tags.filter(function (g) { return t.indexOf(norm(g)) >= 0; }).length; return [m, x]; }).filter(function (a) { return a[0] > 0; }).sort(function (a, b) { return b[0] - a[0] || a[1][1][1] - b[1][1][1]; }) : [];
    V.innerHTML = head('Tenho em casa', '', 'Diga o que tem e veja o que dá para fazer') + '<div class="pad"><div class="sr"><input id="ci" placeholder="Ex.: frango, batata, queijo" aria-label="Ingrediente"><button class="bt sm" id="cb">Adicionar</button></div>' +
      '<div class="chips">' + tags.map(function (g, i) { return '<button class="chip" data-i="' + i + '">' + esc(g) + ' ×</button>'; }).join('') + '</div>' +
      (tags.length ? '<h2>' + res.length + ' receitas com o que você tem</h2><div class="list">' + res.slice(0, 40).map(function (a) { return card(a[1][0], a[1][1]).replace('</span>', ' · usa ' + a[0] + ' de ' + tags.length + '</span>'); }).join('') + '</div>' : dica('Digite um ingrediente por vez e toque em Adicionar. As receitas que usam mais coisas da sua lista aparecem primeiro.')) + '</div>';
    var add = function () { $('#ci').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (s) { if (tags.indexOf(s) < 0) tags.push(s); }); save(); R.casa(); };
    $('#cb').onclick = add; $('#ci').onkeydown = function (e) { if (e.key === 'Enter') add(); };
    $$('.chip').forEach(function (b) { b.onclick = function () { tags.splice(+b.getAttribute('data-i'), 1); save(); R.casa(); }; });
  };
  // ---------- lista ----------
  function addLista(arr) { arr.forEach(function (t) { var n = norm(t); if (!S.data.lista.some(function (x) { return norm(x.t) === n && !x.ok; })) S.data.lista.push({ t: t, ok: 0 }); }); save(); }
  R.lista = function () {
    nav('#/lista'); var L = S.data.lista;
    V.innerHTML = head('Lista de compras', '', L.filter(function (x) { return !x.ok; }).length + ' itens para comprar') + '<div class="pad"><div class="sr"><input id="li" placeholder="Adicionar item" aria-label="Item"><button class="bt sm" id="lb">Pôr</button></div>' +
      (L.length ? '<ul class="chk">' + L.map(function (x, i) { return '<li class="' + (x.ok ? 'ok' : '') + '"><button data-i="' + i + '" aria-label="Marcar">' + (x.ok ? '✓' : '') + '</button><span>' + esc(x.t) + '</span></li>'; }).join('') + '</ul><div class="row2"><button class="bt" id="lw">Mandar no WhatsApp</button><button class="bt light" id="lc">Limpar comprados</button></div>' : dica('Abra uma receita e toque em "Pôr ingredientes na lista". No Completo, o cardápio da semana monta a lista inteira de uma vez.')) + '</div>';
    var add = function () { var v = $('#li').value.trim(); if (v) { addLista([v]); R.lista(); } };
    $('#lb').onclick = add; $('#li').onkeydown = function (e) { if (e.key === 'Enter') add(); };
    $$('.chk button').forEach(function (b) { b.onclick = function () { var x = L[+b.getAttribute('data-i')]; x.ok = x.ok ? 0 : 1; save(); R.lista(); }; });
    if ($('#lw')) { $('#lw').onclick = function () { window.open('https://wa.me/?text=' + encodeURIComponent('🛒 Lista de compras\n' + L.filter(function (x) { return !x.ok; }).map(function (x) { return '• ' + x.t; }).join('\n')), '_blank'); }; $('#lc').onclick = function () { S.data.lista = L.filter(function (x) { return !x.ok; }); save(); R.lista(); }; }
  };
  // ---------- cardápio (Completo) ----------
  R.cardapio = function () {
    nav('#/cardapio'); if (!full()) { V.innerHTML = head('Cardápio da semana') + '<div class="pad">' + upsell('Cardápio da semana pronto') + '</div>'; return; }
    var W = S.comp.cardapio, w = S.data.sem % W.length, sem = W[w], dias = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
    var lk = function (id) { var r = rec(id); return r ? '<a href="#/r/' + id + '">' + esc(r[0]) + '</a>' : ''; };
    V.innerHTML = head('Cardápio da semana', '', 'Semana ' + (w + 1) + ' de ' + W.length + ' · almoço e jantar') + '<div class="pad"><div class="tabs">' + W.map(function (x, i) { return '<button class="' + (i === w ? 'on' : '') + '" data-w="' + i + '">Semana ' + (i + 1) + '</button>'; }).join('') + '</div>' +
      '<div class="menu">' + sem.map(function (d, i) { return '<div class="dia"><b>' + dias[i] + '</b><p>🍽 Almoço: ' + lk(d[0]) + ' + ' + lk(d[1]) + '</p><p>🌙 Jantar: ' + lk(d[2]) + '</p></div>'; }).join('') + '</div>' +
      '<button class="bt" id="gl">🛒 Montar a lista de compras da semana</button>' + dica('No domingo, deixe as carnes temperadas em potes na geladeira: durante a semana é só colocar no cesto.') + '</div>';
    $$('.tabs button').forEach(function (b) { b.onclick = function () { S.data.sem = +b.getAttribute('data-w'); save(); R.cardapio(); }; });
    $('#gl').onclick = function () { var all = []; sem.forEach(function (d) { d.forEach(function (id) { var r = rec(id); if (r) r[4].split(';').forEach(function (s) { all.push(s.trim()); }); }); }); addLista(all); toast('Lista da semana montada.'); location.hash = '#/lista'; };
  };
  // ---------- bônus ----------
  R.bonus = function () {
    nav('#/bonus');
    V.innerHTML = head('Bônus e extras') + '<div class="pad">' + (full() ? '<div class="list"><a class="rw" href="#/tabela"><div><b>🌡 Tabela de tempo e temperatura</b><span>30 alimentos, do congelado ao bolo</span></div><i>›</i></a><a class="rw" href="#/conversor"><div><b>🔁 Conversor forno → air fryer</b><span>Adapte qualquer receita de forno</span></div><i>›</i></a><a class="rw" href="#/molhos"><div><b>🥣 24 molhos, caldas e temperos</b><span>Para acompanhar tudo</span></div><i>›</i></a><a class="rw" href="#/limpeza"><div><b>🧽 Guia de limpeza da air fryer</b><span>Sem cheiro e sem gordura</span></div><i>›</i></a></div>' : upsell('Bônus do Completo')) +
      '<h2>Extras</h2><div class="list">' + EXTRAS.map(function (x) { var own = S.ext[x.k]; return '<a class="rw' + (own ? '' : ' lk') + '" href="' + (own ? '#/x/' + x.k : CFG.ck[x.k]) + '"' + (own ? '' : ' target="_blank" rel="noopener"') + '><div><b>' + x.i + ' ' + esc(x.n) + '</b><span>' + (own ? esc(x.d) : 'Adicionar por ' + x.p + ' · ' + esc(x.d)) + '</span></div><i>' + (own ? '›' : '＋') + '</i></a>'; }).join('') + '</div></div>';
  };
  function needFull(t) { if (full()) return false; V.innerHTML = head(t, '#/bonus') + '<div class="pad">' + upsell(t) + '</div>'; return true; }
  R.tabela = function () { nav('#/bonus'); if (needFull('Tabela de tempo e temperatura')) return; V.innerHTML = head('Tempo e temperatura', '#/bonus') + '<div class="pad"><table class="tb"><tr><th>Alimento</th><th>°C</th><th>Min</th></tr>' + S.comp.tabela.map(function (x) { return '<tr><td><b>' + esc(x[0]) + '</b><small>' + esc(x[3]) + '</small></td><td>' + x[1] + '</td><td>' + x[2] + '</td></tr>'; }).join('') + '</table>' + dica('Cada air fryer tem seu jeito. Na primeira vez, confira 3 minutos antes do fim.') + '</div>'; };
  R.conversor = function () {
    nav('#/bonus'); if (needFull('Conversor forno → air fryer')) return;
    V.innerHTML = head('Conversor do forno', '#/bonus', 'Adapte receitas de forno para a air fryer') + '<div class="pad"><div class="form"><label>Temperatura do forno (°C)<input id="ft" inputmode="numeric" value="200"></label><label>Tempo no forno (min)<input id="fm" inputmode="numeric" value="40"></label></div><div class="res" id="fr"></div>' + dica('A air fryer é um forno pequeno e mais forte: tire cerca de 20 °C e um quarto do tempo. Confira o ponto um pouco antes.') + '</div>';
    var calc = function () { var t = num($('#ft').value), m = num($('#fm').value), at = Math.max(140, Math.min(200, Math.round((t - 20) / 5) * 5)), am = Math.max(3, Math.round(m * .75)); $('#fr').innerHTML = '<small>Na air fryer</small><b>' + at + ' °C por ' + am + ' min</b><p>Confira aos ' + Math.max(2, am - 4) + ' min. Vire ou sacuda na metade.</p>'; };
    $('#ft').oninput = calc; $('#fm').oninput = calc; calc();
  };
  R.molhos = function () { nav('#/bonus'); if (needFull('Molhos, caldas e temperos')) return; V.innerHTML = head('Molhos, caldas e temperos', '#/bonus') + '<div class="pad"><h2>Molhos e caldas</h2>' + S.comp.molhos.map(function (x) { return '<div class="card"><b>' + esc(x[0]) + '</b><p>' + esc(x[1]) + '</p></div>'; }).join('') + '<h2>Temperos prontos</h2>' + S.comp.temperos.map(function (x) { return '<div class="card"><b>' + esc(x[0]) + '</b><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>'; };
  R.limpeza = function () { nav('#/bonus'); if (needFull('Guia de limpeza')) return; V.innerHTML = head('Limpeza da air fryer', '#/bonus') + '<div class="pad"><ol class="steps">' + S.comp.limpeza.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>'; };
  // ---------- extras ----------
  R.x = function (k) {
    nav('#/bonus'); var meta = EXTRAS.filter(function (x) { return x.k === k; })[0]; if (!meta) return R.bonus();
    if (!S.ext[k]) { V.innerHTML = head(meta.n, '#/bonus') + '<div class="pad"><div class="up"><b>' + esc(meta.n) + '</b><p>' + esc(meta.d) + '</p><a class="bt" href="' + CFG.ck[k] + '" target="_blank" rel="noopener">Adicionar por ' + meta.p + '</a></div></div>'; return; }
    V.innerHTML = '<div class="load"><p>Abrindo…</p></div>';
    get('x_' + k).then(function (X) {
      if (!X) { V.innerHTML = head(meta.n, '#/bonus') + '<div class="pad"><p>Não foi possível abrir agora. Confira a internet.</p></div>'; return; }
      if (X.venda) return venda(k, X);
      V.innerHTML = head(X.n, '#/bonus', X.d) + '<div class="pad"><h2>Cardápio de 4 semanas</h2>' + X.semanas.map(function (s, i) { return '<div class="card"><b>Semana ' + (i + 1) + '</b><p>' + s.map(esc).join('<br>') + '</p></div>'; }).join('') +
        (X.congelar ? '<h2>Como congelar</h2><ol class="steps">' + X.congelar.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' : '') +
        '<h2>Receitas</h2>' + X.itens.map(function (x) { return '<details class="card"><summary><b>' + esc(x[0]) + '</b><span>⏱ ' + x[1] + ' min · 🌡 ' + x[2] + ' °C</span></summary><p><b>Ingredientes:</b> ' + esc(x[3]) + '</p><p><b>Preparo:</b> ' + esc(x[4]) + '</p><p class="mut">' + esc(x[5]) + '</p></details>'; }).join('') + '</div>';
    });
  };
  function venda(k, X) {
    V.innerHTML = head(X.n, '#/bonus', X.d) + '<div class="pad"><h2>Calculadora de preço</h2><div class="form"><label>Custo do lote (R$)<input id="vc" inputmode="decimal" value="30"></label><label>Quantas unidades rende<input id="vu" inputmode="numeric" value="30"></label><label>Embalagem por unidade (R$)<input id="ve" inputmode="decimal" value="0,30"></label><label>Margem de lucro (%)<input id="vm" inputmode="numeric" value="100"></label></div><div class="res" id="vr"></div>' +
      '<p class="mut">A calculadora sugere um preço a partir dos seus custos. Ela não garante vendas: o preço final depende da sua região e dos seus clientes.</p>' +
      '<h2>Receitas com custo</h2>' + X.itens.map(function (x, i) { return '<details class="card"><summary><b>' + esc(x[0]) + '</b><span>Rende ' + esc(x[1]) + ' · custo aprox. ' + brl(x[2]) + '</span></summary><p><b>Ingredientes:</b> ' + esc(x[3]) + '</p><p><b>Preparo:</b> ' + esc(x[4]) + '</p><p class="mut">' + esc(x[5]) + '</p><button class="bt sm light" data-i="' + i + '">Usar na calculadora</button></details>'; }).join('') +
      '<h2>Mensagens para divulgar</h2>' + X.msgs.map(function (m, i) { return '<div class="card"><p>' + esc(m) + '</p><button class="bt sm light" data-m="' + i + '">Copiar</button></div>'; }).join('') + '</div>';
    var calc = function () { var c = num($('#vc').value), u = Math.max(1, num($('#vu').value)), e = num($('#ve').value), m = num($('#vm').value), cu = c / u + e, p = cu * (1 + m / 100); $('#vr').innerHTML = '<small>Preço sugerido por unidade</small><b>' + brl(p) + '</b><p>Custo por unidade: ' + brl(cu) + ' · Lucro por unidade: ' + brl(p - cu) + '<br>Caixa com 10: ' + brl(p * 10) + ' · Cento: ' + brl(p * 100) + '</p>'; };
    ['#vc', '#vu', '#ve', '#vm'].forEach(function (s) { $(s).oninput = calc; }); calc();
    $$('[data-i]').forEach(function (b) { b.onclick = function () { var x = X.itens[+b.getAttribute('data-i')]; $('#vc').value = String(x[2]).replace('.', ','); $('#vu').value = parseInt(x[1], 10) || 1; calc(); window.scrollTo({ top: 0, behavior: 'smooth' }); toast('Valores colocados na calculadora.'); }; });
    $$('[data-m]').forEach(function (b) { b.onclick = function () { copy(X.msgs[+b.getAttribute('data-m')], 'Mensagem copiada. Troque o [preço].'); }; });
  }
  // ---------- conta ----------
  R.conta = function () {
    nav('#/conta'); var u = S.user;
    V.innerHTML = head('Sua conta') + '<div class="pad"><div class="card"><small>E-mail</small><b>' + esc(u.email) + '</b><p>Plano: ' + (full() ? 'Completo' : 'Básico') + (Object.keys(S.ext).length ? ' · Extras: ' + EXTRAS.filter(function (x) { return S.ext[x.k]; }).map(function (x) { return x.n; }).join(', ') : '') + '</p></div>' +
      '<div class="card"><b>📲 Use como app</b><p>No celular, abra o menu do navegador e toque em "Adicionar à tela inicial". O Cesto Cheio vira um ícone, igual a um app.</p></div>' +
      '<a class="bt" href="' + wa() + '" target="_blank" rel="noopener">Falar com o suporte no WhatsApp</a><button class="bt light" id="sair">Sair da conta</button></div>';
    $('#sair').onclick = function () { sb.auth.signOut().then(function () { R.login(); }); };
  };
  // ---------- login ----------
  R.login = function (txt) {
    shell(false);
    V.innerHTML = '<div class="lg-w"><img src="/assets/img/p_cest_1.webp" alt="Cestinho" width="130" height="130" style="object-fit:contain"><h1>Cesto Cheio</h1><p class="sub">Entre com o e-mail que você usou na compra.</p><form id="lf"><label>Seu e-mail<input type="email" id="le" autocomplete="email" inputmode="email" required placeholder="voce@email.com"></label><label id="lpw" hidden>Senha<input type="password" id="lp" autocomplete="current-password" placeholder="a senha que chegou no seu e-mail"></label><button class="bt" id="lb">Entrar</button><p class="er" id="ler">' + esc(txt || '') + '</p></form><p class="mut">Comprou e não consegue entrar? <a href="' + wa('Oi! Comprei o Cesto Cheio e não consigo entrar no app.') + '" target="_blank" rel="noopener">Fale com o suporte no WhatsApp</a></p><p class="mut">Ainda não tem? <a href="/">Conheça o Cesto Cheio</a></p></div>';
    $('#lf').onsubmit = function (e) {
      e.preventDefault(); var em = $('#le').value.trim().toLowerCase(), pw = $('#lpw').hidden ? CFG.pw : ($('#lp').value.trim() || CFG.pw), b = $('#lb'); b.disabled = true; b.textContent = 'Entrando…'; $('#ler').textContent = '';
      sb.auth.signInWithPassword({ email: em, password: pw }).then(function (r) {
        b.disabled = false; b.textContent = 'Entrar';
        if (r.error) { if ($('#lpw').hidden) { $('#lpw').hidden = false; $('#ler').textContent = 'Não entrou com a senha padrão. Digite a senha que chegou no seu e-mail (a mesma dos nossos outros apps, se você já usa algum).'; } else $('#ler').textContent = 'E-mail ou senha não conferem. Confira se é o mesmo e-mail da compra.'; return; }
        boot();
      });
    };
  };
  // ---------- rotas ----------
  function route() {
    var h = (location.hash || '#/').slice(2).split('/'), k = h[0] || 'home';
    var map = { '': 'home', home: 'home', receitas: 'receitas', c: 'c', r: 'r', busca: 'busca', casa: 'casa', lista: 'lista', cardapio: 'cardapio', bonus: 'bonus', tabela: 'tabela', conversor: 'conversor', molhos: 'molhos', limpeza: 'limpeza', x: 'x', conta: 'conta' };
    var f = R[map[k] || 'home']; window.scrollTo(0, 0); f(h.slice(1).join('/'));
  }
  window.addEventListener('hashchange', route);
  function boot() {
    sb.auth.getSession().then(function (s) {
      var ses = s.data && s.data.session; if (!ses) return R.login();
      return sb.auth.refreshSession().then(function (rr) {
        var u = (rr.data && rr.data.user) || ses.user; S.user = u; var md = u.app_metadata || {};
        S.plan = md.cestocheio === 'completo' ? 'completo' : md.cestocheio === 'basico' ? 'basico' : '';
        S.ext = {}; EXTRAS.forEach(function (x) { if (md['cc_' + x.k] === 'ativo') S.ext[x.k] = 1; });
        if (!S.plan && !Object.keys(S.ext).length) { sb.auth.signOut(); return R.login('Não encontramos uma compra do Cesto Cheio neste e-mail. Se você acabou de comprar, aguarde 2 minutos e tente de novo.'); }
        try { var loc = JSON.parse(localStorage.getItem('cc-d-' + u.id) || 'null'); if (loc) S.data = Object.assign(S.data, loc); } catch (e) { }
        var only = !S.plan;
        return Promise.all([only ? null : get('base'), full() ? get('comp') : null, sb.from('cc_dados').select('data').eq('user_id', u.id).maybeSingle()]).then(function (a) {
          S.base = a[0] || { cats: {} }; S.comp = a[1]; if (a[2] && a[2].data && a[2].data.data) S.data = Object.assign(S.data, a[2].data.data);
          if (only) { shell(true); location.hash = '#/bonus'; R.bonus(); return; }
          if (!a[0]) { V.innerHTML = '<div class="load"><p>Não foi possível carregar as receitas. Confira a internet e abra de novo.</p><p><a href="' + wa() + '">Falar com o suporte</a></p></div>'; return; }
          shell(true); route();
        });
      });
    }).catch(function () { R.login(); });
  }
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/app/sw.js', { scope: '/app' }).catch(function () { });
  boot();
})();
