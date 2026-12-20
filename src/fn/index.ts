// Cesto Cheio · webhook da Cakto (Supabase Edge Function)
// Libera app_metadata.cestocheio = 'basico' | 'completo' e os extras comprados (cc_<id> = 'ativo').
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const SB_URL = Deno.env.get("SUPABASE_URL")!;
const SB_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const APP_URL = "https://cestocheio.vercel.app/app";
const FROM = "Cesto Cheio <envio@infomakerdigital.com.br>";
const DEFAULT_PASSWORD = "cestocheio1234";
const GRANT = new Set(["purchase_approved", "subscription_created", "subscription_renewed"]);
const REVOKE = new Set(["refund", "chargeback", "subscription_canceled"]);
const EXTRAS: Record<string, { re: RegExp; nome: string }> = {
  lanche: { re: /lancheira da semana/i, nome: "Lancheira da Semana" },
  marmita: { re: /marmitas da semana/i, nome: "Marmitas da Semana" },
  salgados: { re: /salgados de air fryer para vender/i, nome: "Salgados de Air Fryer para Vender" },
  doces: { re: /doces de pote e brownies para vender/i, nome: "Doces de Pote e Brownies para Vender" },
};
const RE_COMPLETO = /cesto cheio[^"]{0,6}(plano completo|completo \(oferta especial\))/i;
const RE_BASICO = /cesto cheio[^"]{0,6}plano b[aá]sico/i;

const H = { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json" };
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type, authorization, apikey", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json", ...CORS } });
const esc = (s: string) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const first = (n: string) => (n || "").trim().split(/\s+/)[0] || "";

async function rest(path: string, init: RequestInit = {}) {
  const r = await fetch(`${SB_URL}/rest/v1/${path}`, { ...init, headers: { ...H, ...(init.headers || {}) } });
  const t = await r.text();
  if (!r.ok) throw new Error(`rest ${path.split("?")[0]} ${r.status}: ${t.slice(0, 300)}`);
  return t ? JSON.parse(t) : null;
}
async function secret(name: string) {
  try { const rows = await rest(`app_secrets?select=value&name=eq.${name}`); return rows?.[0]?.value || ""; } catch (_) { return ""; }
}
async function log(produto: string, row: Record<string, unknown>) {
  try { await fetch(`${SB_URL}/rest/v1/cakto_events`, { method: "POST", headers: { ...H, Prefer: "return=minimal" }, body: JSON.stringify({ produto, ...row }) }); } catch (_) { /* não bloqueia */ }
}
async function processed(produto: string, orderId: string, event: string) {
  if (!orderId) return false;
  const rows = await rest(`cakto_events?select=id&produto=eq.${produto}&status=eq.ok&order_id=eq.${encodeURIComponent(orderId)}&event=eq.${encodeURIComponent(event)}&limit=1`);
  return rows.length > 0;
}
async function findUser(email: string) {
  for (let page = 1; page <= 200; page++) {
    const r = await fetch(`${SB_URL}/auth/v1/admin/users?page=${page}&per_page=1000`, { headers: H });
    if (!r.ok) throw new Error(`list users ${r.status}`);
    const users = (await r.json()).users || [];
    const hit = users.find((u: any) => (u.email || "").toLowerCase() === email);
    if (hit) return hit;
    if (users.length < 1000) return null;
  }
  return null;
}
async function updateUser(id: string, body: unknown) {
  const r = await fetch(`${SB_URL}/auth/v1/admin/users/${id}`, { method: "PUT", headers: H, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`update user ${r.status}: ${await r.text()}`);
  return r.json();
}

// ---------- e-mails ----------
function shell(title: string, inner: string) {
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head>
<body style="margin:0;background:#FFF8EF;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8EF;padding:26px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:18px;overflow:hidden;border:2px solid #2B1D14">
<tr><td style="background:#2B1D14;padding:24px;text-align:center"><div style="font-size:28px;color:#ffffff;font-weight:800">Cesto Cheio</div><div style="font-size:13px;color:#F2B544;margin-top:6px">o cardápio da sua air fryer</div></td></tr>
<tr><td style="padding:26px;color:#2B1D14;font-size:17px;line-height:1.6">${inner}</td></tr>
<tr><td style="padding:14px 26px;border-top:1px solid #EAD9C6;color:#5A4636;font-size:12px;text-align:center">Se o botão não funcionar, copie no navegador: ${APP_URL}</td></tr>
</table></td></tr></table></body></html>`;
}
function box(email: string, isNew: boolean) {
  const pass = isNew
    ? `<tr><td style="padding:10px 0 2px;color:#5A4636;font-size:13px">Senha</td></tr><tr><td style="font-size:21px;font-weight:800;color:#2B1D14;font-family:Menlo,Consolas,monospace">${DEFAULT_PASSWORD}</td></tr>`
    : `<tr><td style="padding:10px 0 2px;color:#5A4636;font-size:13px">Senha</td></tr><tr><td style="font-size:15px;color:#2B1D14">A mesma senha que você já usa nos nossos apps. Esqueceu? Fale com o suporte pelo botão do app.</td></tr>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8EF;border:2px dashed #C2410C;border-radius:14px;padding:16px 18px">
<tr><td style="color:#5A4636;font-size:13px">E-mail de login</td></tr><tr><td style="font-size:17px;font-weight:800;color:#2B1D14">${esc(email)}</td></tr>${pass}</table>
<p style="text-align:center;margin:26px 0 10px"><a href="${APP_URL}" style="display:inline-block;background:#C2410C;color:#ffffff;text-decoration:none;font-weight:800;font-size:17px;padding:15px 32px;border-radius:12px;border:2px solid #2B1D14">Abrir o Cesto Cheio</a></p>`;
}
async function mail(to: string, subject: string, htmlBody: string, text: string, idem: string) {
  const key = await secret("despensa_resend_key");
  if (!key) throw new Error("Chave do Resend ausente");
  const headers: Record<string, string> = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  if (idem) headers["Idempotency-Key"] = idem.slice(0, 256);
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers, body: JSON.stringify({ from: FROM, to: [to], subject, html: htmlBody, text }) });
  const t = await r.text();
  if (!r.ok) throw new Error(`Resend ${r.status}: ${t}`);
  return JSON.parse(t);
}

// ---------- acesso ----------
async function grant(email: string, name: string, phone: string, orderId: string, flags: Record<string, string>) {
  const c = await fetch(`${SB_URL}/auth/v1/admin/users`, {
    method: "POST", headers: H,
    body: JSON.stringify({ email, password: DEFAULT_PASSWORD, email_confirm: true, app_metadata: { ...flags, cc_order: orderId || null, produto_origem: "cestocheio" }, user_metadata: { full_name: name, display_name: name || email.split("@")[0], phone } }),
  });
  let isNew = c.ok;
  let user: any = isNew ? await c.json() : null;
  if (!isNew) {
    await c.text();
    user = await findUser(email);
    if (!user) throw new Error("Usuário existe mas não foi encontrado");
    const never = !user.last_sign_in_at;
    user = await updateUser(user.id, { email_confirm: true, ...(never ? { password: DEFAULT_PASSWORD } : {}), app_metadata: { ...(user.app_metadata || {}), ...flags, ...(user.app_metadata?.cestocheio === "completo" && flags.cestocheio === "basico" ? { cestocheio: "completo" } : {}) } });
    if (never) isNew = true;
  }
  return { user, isNew };
}
async function revoke(email: string, keys: string[], event: string) {
  const user = await findUser(email);
  if (!user) return { revoked: false };
  const md = { ...(user.app_metadata || {}) };
  for (const k of keys) md[k] = "revogado";
  md.cc_motivo = event;
  await updateUser(user.id, { app_metadata: md });
  return { userId: user.id, revoked: keys };
}
async function welcome(email: string, name: string, isNew: boolean, plano: string, extras: string[], idem: string) {
  const ex = extras.length ? `<p style="margin:18px 0 0">Você também levou: <b>${extras.map((k) => EXTRAS[k].nome).join(", ")}</b>. Já está liberado dentro do app, na aba <b>Bônus</b>.</p>` : "";
  const pl = plano === "completo" ? "o <b>Cesto Cheio Completo</b>: 220 receitas para air fryer com tempo e temperatura, busca pelo que você tem em casa, timer, lista de compras, cardápio da semana, tabela de tempo e temperatura, conversor do forno, molhos e o guia de limpeza" : "o <b>Cesto Cheio Básico</b>: 120 receitas para air fryer com tempo e temperatura, busca pelo que você tem em casa, timer e lista de compras";
  const inner = `<p style="margin:0 0 12px;font-size:20px;font-weight:800;color:#2B1D14">${first(name) ? esc(first(name)) + ", seu" : "Seu"} Cesto Cheio está liberado</p>
<p style="margin:0 0 18px">Você tem ${pl}. Comece pela aba <b>Tenho em casa</b>: digite o que tem na geladeira e veja o que dá para fazer hoje. Estes são os seus dados de acesso:</p>${box(email, isNew)}${ex}
<p style="margin:18px 0 0;font-size:14px;color:#5A4636">Dica: no celular, abra o app e use "Adicionar à tela inicial" para ter as receitas sempre à mão.</p>`;
  const text = [`Cesto Cheio · acesso liberado`, "", `Acesse: ${APP_URL}`, `E-mail de login: ${email}`, isNew ? `Senha: ${DEFAULT_PASSWORD}` : "Senha: a mesma que você já usa nos nossos apps."].join("\n");
  return mail(email, "Seu acesso ao Cesto Cheio chegou", shell("Cesto Cheio", inner), text, idem);
}
async function extraMail(email: string, name: string, extras: string[], idem: string) {
  const inner = `<p style="margin:0 0 12px;font-size:20px;font-weight:800;color:#2B1D14">${first(name) ? esc(first(name)) + ", tudo" : "Tudo"} certo!</p>
<p style="margin:0 0 6px">Liberamos no seu Cesto Cheio: <b>${extras.map((k) => EXTRAS[k].nome).join(", ")}</b>.</p><p style="margin:0 0 6px">Entre com o mesmo e-mail e abra <b>Bônus</b>.</p>
<p style="text-align:center;margin:22px 0 6px"><a href="${APP_URL}#/bonus" style="display:inline-block;background:#C2410C;color:#ffffff;text-decoration:none;font-weight:800;font-size:17px;padding:15px 32px;border-radius:12px">Abrir meus extras</a></p>`;
  return mail(email, "Liberado no seu Cesto Cheio", shell("Cesto Cheio", inner), `Liberado no seu Cesto Cheio: ${extras.map((k) => EXTRAS[k].nome).join(", ")}\n${APP_URL}`, idem);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method === "GET") return json({ ok: true, service: "cestocheio-cakto" });
  if (req.method !== "POST") return json({ ok: false }, 405);
  let body: any = {};
  try { body = await req.json(); } catch (_) { /* vazio */ }
  const event = String(body.event || "").trim();
  const data = body.data || {};
  const cust = data.customer || {};
  const email = String(cust.email || "").trim().toLowerCase();
  const name = String(cust.name || "").trim();
  const phone = String(cust.phone || "").trim();
  const orderId = String(data.id || data.refId || "").trim();
  const expected = await secret("cestocheio_cakto_secret");
  if (!expected || body.secret !== expected) return json({ ok: false, error: "Chave secreta inválida" }, 401);
  const prodName = `Cesto Cheio · ${String(data.product?.name || data.offer?.name || "").replace(/^Cesto Cheio\s*·\s*/i, "")}`;
  const own = Object.keys(EXTRAS).find((k) => EXTRAS[k].re.test(prodName)) || "";
  const plano = own ? "" : RE_COMPLETO.test(prodName) ? "completo" : RE_BASICO.test(prodName) ? "basico" : "";
  const allTxt = JSON.stringify(data);
  const extras = own ? [own] : Object.keys(EXTRAS).filter((k) => EXTRAS[k].re.test(allTxt));
  const produto = own ? `cc_${own}` : "cestocheio";
  const base = { event, order_id: orderId || null, email: email || null, customer_name: name || null, amount: data.amount != null ? Number(data.amount) : null, payload: { ...body, secret: undefined } };
  try {
    if (GRANT.has(event) || REVOKE.has(event)) {
      if (!email.includes("@")) { await log(produto, { ...base, status: "erro", detail: "E-mail ausente" }); return json({ ok: false, ignored: true }); }
      if (!own && !plano) { await log(produto, { ...base, status: "erro", detail: "Produto não reconhecido: " + prodName }); return json({ ok: false, ignored: true }); }
      if (await processed(produto, orderId, event)) return json({ ok: true, duplicate: true });
    }
    if (GRANT.has(event)) {
      const flags: Record<string, string> = {};
      if (plano) flags.cestocheio = plano;
      for (const k of extras) flags[`cc_${k}`] = "ativo";
      const { user, isNew } = await grant(email, name, phone, orderId, flags);
      const pf = user?.app_metadata?.cestocheio === "completo" ? "completo" : plano;
      const m = own ? await extraMail(email, name, extras, `cc-${own}-${orderId || email}`) : await welcome(email, name, isNew, pf, extras, `cc-${plano}-${orderId || email}`);
      const r = { userId: user.id, isNew, plano, extras, emailId: m.id };
      await log(produto, { ...base, status: "ok", detail: JSON.stringify(r) });
      return json({ ok: true, action: own ? "extra_liberado" : "acesso_liberado", ...r });
    }
    if (REVOKE.has(event)) {
      const keys = own ? [`cc_${own}`] : ["cestocheio", ...extras.map((k) => `cc_${k}`)];
      const r = await revoke(email, keys, event); await log(produto, { ...base, status: "ok", detail: JSON.stringify(r) });
      return json({ ok: true, action: "acesso_revogado", ...r });
    }
    await log(produto, { ...base, status: "registrado" });
    return json({ ok: true, action: "registrado", event });
  } catch (e) {
    const msg = String((e as Error)?.message || e);
    if (/^Resend 422/.test(msg)) { await log(produto, { ...base, status: "erro_email", detail: msg.slice(0, 2000) }); return json({ ok: false, action: "acesso_criado_email_invalido" }); }
    await log(produto, { ...base, status: "erro", detail: msg.slice(0, 2000) });
    return json({ ok: false, error: "Falha ao processar" }, 500);
  }
});
