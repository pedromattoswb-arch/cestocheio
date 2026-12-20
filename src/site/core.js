// Cesto Cheio · funções comuns do funil (LP e quiz)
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
