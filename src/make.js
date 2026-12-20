// Cesto Cheio · build do funil (/ e /q), do app (/app) e do conteúdo (seed)
const fs = require('fs'), path = require('path'), JsO = require('javascript-obfuscator');
const DEV = process.argv.includes('--dev'), SEED = process.argv.includes('--seed');
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8'));
const ROOT = path.join(__dirname, '..'), HOST = 'cestocheio.vercel.app', V = cfg.v;
const rd = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8'), wr = (f, s) => { const p = path.join(ROOT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
// ---------- conteúdo pago ----------
const RC = Object.assign({}, require('./c/r1.js'), require('./c/r2.js')), B = require('./c/bonus.js'), XT = require('./c/extras.js').EXTRAS;
const NB = 10, base = {}, extra = {};
for (const k in RC) { const [n, ic, arr] = RC[k]; base[k] = [n, ic, arr.slice(0, NB)]; extra[k] = arr.slice(NB); }
// cardápio de 4 semanas: [principal, acompanhamento, jantar] por dia (ids 'cat:i' sobre a lista completa)
const pool = (k) => RC[k][2].map((_, i) => k + ':' + i);
const MAIN = [].concat(pool('frango'), pool('carne'), pool('porco'), pool('peixe'), pool('veg')), SIDE = [].concat(pool('legumes'), pool('batata')), JANTAR = [].concat(pool('leve'), pool('lanche').slice(0, 12), pool('paes').slice(0, 8), pool('veg'));
const pickR = (arr, n) => arr[(n * 7 + 3) % arr.length];
const CARD = [0, 1, 2, 3].map((w) => [0, 1, 2, 3, 4, 5, 6].map((d) => { const n = w * 7 + d; return [pickR(MAIN, n * 3 + 1), pickR(SIDE, n * 5 + 2), pickR(JANTAR, n * 11 + 5)]; }));
const X = {
  base: { req: 'b', data: { cats: base } },
  comp: { req: 'c', data: { cats: extra, cardapio: CARD, tabela: B.TABELA, molhos: B.MOLHOS, temperos: B.TEMPEROS, limpeza: B.LIMPEZA } }
};
for (const k in XT) X['x_' + k] = { req: 'x:' + k, data: XT[k] };
if (SEED) { fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out/seed.json'), JSON.stringify(X)); console.log('seed', Object.keys(X).length, 'linhas', (JSON.stringify(X).length / 1024 | 0) + 'KB'); }
// ---------- amostras públicas (só o suficiente para a página) ----------
const SAMPLE = [['frango:0','frango'],['lanche:1','batata'],['lanche:0','coxinha'],['carne:0','picanha'],['porco:2','costelinha'],['doce:0','brownie'],['peixe:0','tilapia'],['cafe:1','cafe']].map(([id, ph]) => { const [k, i] = id.split(':'); const r = RC[k][2][+i]; return [r[0], r[1], r[2], r[3], r[4].split(';').slice(0, 5).map((s) => s.trim()), r[5].split('|'), r[6], RC[k][0], ph]; });
const CATPH = { cafe: 'cafe', lanche: 'coxinha', frango: 'frango', carne: 'picanha', porco: 'costelinha', peixe: 'tilapia', veg: 'legumes', legumes: 'legumes', batata: 'batata', paes: 'pizza', doce: 'brownie', leve: 'marmita' };
const CASA = []; for (const k in RC) RC[k][2].slice(0, NB).forEach((r) => CASA.push([r[0], r[1], r[2], r[4].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')]));
const LP = { v: V, ck: cfg.ck, wa: '5511951042381', vt: cfg.vt, s: SAMPLE, casa: CASA, tab: B.TABELA.slice(0, 8),
  cats: Object.keys(RC).map((k) => [RC[k][1], RC[k][0], RC[k][2].length, CATPH[k]]) };
// ---------- scripts ----------
const guard = (p, k) => `(function(){var h=location.hostname.replace(/^www\\./,''),T='-vercel-hospedagen.vercel.app';if(h==='${HOST}'||h==='localhost'||h==='127.0.0.1'||(h.slice(-T.length)===T&&h.indexOf('cestocheio-')===0))return;try{new Image().src='https://lsqcwfwccaynowirccly.supabase.co/functions/v1/guard?p=${p}&k=${k}&h='+encodeURIComponent(h)+'&u='+encodeURIComponent(location.href.slice(0,300))+'&r='+encodeURIComponent((document.referrer||'').slice(0,200))}catch(e){}setTimeout(function(){location.replace('https://${HOST}/'+location.search)},400)})();`;
const obf = (code, lock) => DEV ? code : JsO.obfuscate(code, { compact: true, simplify: true, stringArray: true, stringArrayEncoding: ['rc4'], stringArrayThreshold: .8, splitStrings: true, splitStringsChunkLength: 8, selfDefending: false, identifierNamesGenerator: 'hexadecimal', domainLock: lock === false ? [] : [HOST, 'localhost'], domainLockRedirectUrl: 'https://' + HOST + '/', target: 'browser' }).getObfuscatedCode();
const UTM = '<script src="https://cdn.utmify.com.br/scripts/utms/latest.js" data-utmify-prevent-xcod-sck data-utmify-prevent-subids async defer></script>' + (cfg.pixel ? '<script>window.pixelId="' + cfg.pixel + '";var a=document.createElement("script");a.setAttribute("async","");a.setAttribute("defer","");a.setAttribute("src","https://cdn.utmify.com.br/scripts/pixel/pixel.js");document.head.appendChild(a);</script>' : '');
const page = (tpl, p, cfgObj) => rd(tpl).split('__V__').join(V).replace('<!--GUARD-->', () => '<script>' + obf(guard(p, 'j'), false) + '</script>').replace('__CFG__', () => JSON.stringify(cfgObj)).replace('<!--UTM-->', () => UTM);
const core = rd('site/core.js');
wr('assets/lp.js', obf(guard('cc', 'b') + core + rd('site/lp.js')));
wr('assets/q.js', obf(guard('cc', 'b') + core + rd('site/q.js')));
wr('assets/style.css', rd('site/style.css'));
wr('assets/icon.svg', rd('app/icon.svg'));
wr('assets/selo7.svg', rd('site/selo7.svg'));
fs.mkdirSync(path.join(ROOT, 'assets/img'), { recursive: true });
for (const f of fs.readdirSync(path.join(__dirname, 'site/img'))) fs.copyFileSync(path.join(__dirname, 'site/img', f), path.join(ROOT, 'assets/img', f));
wr('index.html', page('site/index.html', 'cc', LP));
wr('q/index.html', page('site/q.html', 'cc', LP));
const legal = (t, b) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Cesto Cheio</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/assets/style.css?v=${V}"></head><body style="padding-bottom:0;-webkit-user-select:text;user-select:text"><main class="wrap" style="max-width:720px;padding-top:30px;padding-bottom:40px"><p><a href="/">‹ Cesto Cheio</a></p><h1 style="font-size:34px;margin:10px 0 18px">${t}</h1>${b}</main>${UTM}</body></html>`;
wr('termos.html', legal('Termos de uso', '<p>O Cesto Cheio é um aplicativo digital de receitas para air fryer, com receitas por categoria, busca por ingrediente, lista de compras, timer e, no plano Completo, cardápio da semana, tabela de tempo e temperatura, conversor do forno, molhos e guia de limpeza. Ao comprar, você recebe acesso por tempo indeterminado ao plano escolhido, pelo e-mail informado na compra.</p><p><b>Natureza do conteúdo:</b> as receitas são sugestões culinárias. Tempos e temperaturas variam conforme o modelo da air fryer; confira sempre o ponto dos alimentos, principalmente carnes, frango e peixes. Siga as instruções do fabricante do seu aparelho. Pessoas com alergias, restrições ou orientação médica devem adaptar as receitas.</p><p><b>Extras de renda:</b> Salgados de Air Fryer para Vender e Doces de Pote e Brownies para Vender são guias de produção e venda, com custos aproximados. Eles não garantem vendas, clientes ou ganhos. Verifique as regras sanitárias da sua cidade antes de vender alimentos.</p><p><b>Uso permitido:</b> uso pessoal. Não é permitido revender, redistribuir ou compartilhar o acesso.</p><p><b>Garantia:</b> você pode pedir o reembolso integral em até 7 dias após a compra, pelo suporte ou pela plataforma de pagamento.</p><p>Suporte: WhatsApp +55 11 95104-2381.</p>'));
wr('privacidade.html', legal('Privacidade', '<p>Usamos o seu nome, e-mail e telefone informados na compra para liberar o acesso ao aplicativo, enviar os dados de login e prestar suporte.</p><p>Na sua conta guardamos apenas as suas receitas favoritas, as receitas feitas, a sua lista de compras e os ingredientes que você digita em Tenho em casa. Esses dados são seus e não são compartilhados. O pagamento é processado pela plataforma de pagamento; não temos acesso aos dados do seu cartão.</p><p>Este site usa parâmetros de campanha (UTM) e ferramentas de medição de anúncios para saber de onde vieram as visitas.</p><p>Para pedir a exclusão dos seus dados, fale com o suporte: WhatsApp +55 11 95104-2381.</p>'));
wr('robots.txt', 'User-agent: *\nAllow: /\nDisallow: /app\nDisallow: /k/\nDisallow: /s/\n');
// ---------- app ----------
const APP = { v: V, url: 'https://lsqcwfwccaynowirccly.supabase.co', key: 'sb_publishable_P6MmapWQ3-Hb8KGnpR-E8Q_ttvB-r3c', pw: 'cestocheio1234', wa: '5511951042381', ck: cfg.ck };
wr('app/index.html', page('app/index.html', 'cca', APP));
wr('app/app.js', obf(guard('cca', 'b') + rd('app/app.js')));
wr('app/style.css', rd('app/style.css'));
wr('app/sw.js', rd('app/sw.js').split('__V__').join(V));
wr('app/icon.svg', rd('app/icon.svg'));
wr('app/cestinho.svg', rd('app/cestinho.svg'));
wr('assets/cestinho.svg', rd('app/cestinho.svg'));
for (const z of [192, 512]) fs.copyFileSync(path.join(__dirname, 'app/icon-' + z + '.png'), path.join(ROOT, 'app/icon-' + z + '.png'));
wr('app/manifest.json', JSON.stringify({ name: 'Cesto Cheio', short_name: 'Cesto Cheio', start_url: '/app', display: 'standalone', background_color: '#FFF8EF', theme_color: '#E8590C', icons: [{ src: '/app/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/app/icon-512.png', sizes: '512x512', type: 'image/png' }], scope: '/app', id: '/app' }, null, 1));
const H = (s, h) => ({ source: s, headers: h.map(([key, value]) => ({ key, value })) });
wr('vercel.json', JSON.stringify({ cleanUrls: true, trailingSlash: false, redirects: [{ source: '/assets/img/:f(.*)', missing: [{ type: 'header', key: 'referer', value: 'https://cestocheio\\.vercel\\.app/.*' }], destination: '/', permanent: false }],
  headers: [H('/k/(.*)', [['Access-Control-Allow-Origin', '*'], ['X-Robots-Tag', 'noindex']]), H('/s/(.*)', [['X-Robots-Tag', 'noindex']]), H('/assets/(.*)', [['Cache-Control', 'public, max-age=86400']]), H('/app/sw.js', [['Cache-Control', 'no-cache'], ['Service-Worker-Allowed', '/app']]), H('/app/(.*)', [['X-Robots-Tag', 'noindex, nofollow']]), H('/app', [['X-Robots-Tag', 'noindex, nofollow']]), H('/(.*)', [['X-Frame-Options', 'DENY'], ['X-Content-Type-Options', 'nosniff'], ['Referrer-Policy', 'strict-origin-when-cross-origin']])] }, null, 1));
wr('.vercelignore', 'src\nREADME.md\n');
wr('.gitignore', 'node_modules\nsrc/node_modules\nsrc/out\n.DS_Store\n__pycache__/\n');
wr('README.md', '# Cesto Cheio\n\nRepositório único do produto (app de receitas para air fryer):\n- `/` funil (LP direta) e `/q` (quiz + VSL)\n- `/app` app entregue ao cliente (login pelo e-mail da compra)\n- `/k/…` artes do checkout\n\nFontes em `src/`. Build: `cd src && npm i && node make.js` (gera funil e app e instala o script de UTMs e o pixel da UTMify em todas as páginas). `node make.js --seed` gera também o conteúdo para carregar no Supabase (tabela `cc_conteudo`).\n\nConfiguração (links de checkout, VSL, pixel, versão do cache): `src/config.json`. Ao mexer no app, suba `v`.\n\nConteúdo: `src/c/*.js` (220 receitas, bônus do Completo e extras).\n');
console.log('ok', DEV ? '(dev)' : '', '· LP', (JSON.stringify(LP).length / 1024 | 0) + 'KB');
