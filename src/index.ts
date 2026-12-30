import { TOP_SELLERS } from "./top-sellers";
import { BRANDS, BY_SLUG, WATCHES, toOrder, orderLines, watchTitle } from "./catalog";
import { GUIDES } from "./guides";
import { ITEMS, ITEM_BY_SLUG, itemName, itemPath, type ItemKind } from "./items";
import { itemSvg } from "./item-svg";
import { esc, layout, setVerify, type Page } from "./html";
import { PAY_DETAILS } from "./payments";
import { CA_PROV, DELIVERY_ESTIMATE, PAY_LABEL, PROMISES, SITE, US_STATES, allowedPay, companyName, money, shown, type Cur, type PayMethod } from "./site";
import { watchSvg } from "./watch-svg";
import { merchantFeed } from "./merchant";
import * as P from "./pages";

export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  EMAIL?: SendEmail; // Cloudflare Email Sending binding (optional)
  RESEND_API_KEY?: string; // optional fallback
  SALES_EMAIL: string;
  EMAIL_FROM: string;
  GOOGLE_SITE_VERIFICATION?: string;
  BING_SITE_VERIFICATION?: string;
}
const YEAR = 31536000;
const SEC = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "SAMEORIGIN",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "strict-transport-security": "max-age=31536000",
};
const html = (pg: Page, status = 200) => new Response(layout(pg), { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, max-age=120", ...SEC } });
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", ...SEC } });
const cookieOf = (req: Request, k: string) => req.headers.get("cookie")?.match(new RegExp(`(?:^|;\\s*)${k}=([A-Za-z]{2,3})`))?.[1];

// Old WooCommerce URLs from the previous site (SC-035): 301 in one hop to the closest live page.
const BRAND_ALIASES: [RegExp, string][] = [
  [/^rolex/, "rolex"], [/^omega/, "omega"], [/^patek/, "patek-philippe"], [/^(audemars|ap-)/, "audemars-piguet"],
  [/^cartier/, "cartier"], [/^tudor/, "tudor"], [/^tag/, "tag-heuer"], [/^breitling/, "breitling"], [/^iwc/, "iwc"],
  [/^longines/, "longines"], [/^hublot/, "hublot"], [/^oris(-|$)/, "oris"], [/^grand-seiko/, "grand-seiko"], [/^vacheron/, "vacheron-constantin"], [/^girard/, "girard-perregaux"], [/^zenith/, "zenith"], [/^seiko/, "seiko"],
];
const brandOf = (slug: string) => BRAND_ALIASES.find(([re]) => re.test(slug))?.[1];
// Watch brands the old site listed that the catalog doesn't carry: send to /watches (closest live page).
const OTHER_WATCH_BRANDS = /^(panerai|tissot|hamilton|breguet|blancpain|chopard|jaeger|a-lange|lange|richard-mille|bvlgari|bulgari|ulysse|franck|frederique|bell-ross|rado|montblanc|citizen)(-|$)/;
function legacyTarget(path: string): string | undefined {
  // WordPress feed/embed/amp variants of old URLs resolve like the URL itself.
  const p = path.toLowerCase().replace(/\/+$/, "").replace(/\/(feed|embed|amp)$/, "");
  let m = p.match(/^\/brand\/([a-z0-9-]+)$/);
  if (m) {
    const s = m[1]!, b = brandOf(s);
    if (b) return `/brands/${b}`;
    if (/^(hermes|tiffany|van-cleef)/.test(s)) return "/jewelry";
    if (/^aurelium-accessories/.test(s)) return "/accessories";
    return OTHER_WATCH_BRANDS.test(s) ? "/watches" : "/brands";
  }
  if (/^\/shop-2(\/page\/\d+)?$/.test(p)) return "/watches";
  m = p.match(/^\/product\/([a-z0-9-]+)$/);
  if (m) {
    const old = m[1]!, brand = brandOf(old), item = ITEM_BY_SLUG.get(old);
    if (item) return itemPath(item); // restored items keep their old slug
    if (!brand) return OTHER_WATCH_BRANDS.test(old) ? "/watches" : undefined;
    const name = BRANDS.find((b) => b.slug === brand)!.name.toLowerCase();
    const words = old.split("-").filter((t) => t.length > 1 && !name.split(/[\s-]+/).includes(t) && !["watch", "watches", "audemars", "piguet", "patek", "philippe", "tag", "heuer"].includes(t));
    let best: string | undefined, top = 0, tie = false;
    for (const w of WATCHES) {
      if (brandOf(w.slug) !== brand) continue;
      const parts = w.slug.split("-");
      const score = words.filter((t) => parts.includes(t)).length;
      if (score > top) { top = score; best = w.slug; tie = false; } else if (score === top && score > 0 && !TOP_SELLERS.some((t) => t.slug === w.slug)) tie = true; // best sellers added later never displace an older listing
    }
    return top > 0 && !tie ? `/watch/${best}` : `/brands/${brand}`;
  }
  m = p.match(/^\/product-category\/watches(?:\/([a-z0-9-]+))?(?:\/.*)?$/);
  if (m) { const b = m[1] ? brandOf(m[1]) : undefined; return b ? `/brands/${b}` : "/watches"; }
  m = p.match(/^\/product-category\/(?:luxury-)?(jewelry|collectibles|accessories)(?:\/.*)?$/);
  if (m) return `/${m[1]}`;
  if (/^\/(product-tag|category)(\/|$)/.test(p)) return "/watches";
  return undefined;
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const isLive = url.hostname.endsWith("aureliumwatches.com");
    const legacy = req.method === "GET" || req.method === "HEAD" ? legacyTarget(url.pathname) : undefined;
    if (legacy) return Response.redirect(new URL(legacy, isLive ? SITE.url : url.origin).toString(), 301);
    // Old WordPress endpoints (bots): plain 410, no HTML page, no GA tag.
    if (/^\/(wp-json|wp-admin|wp-includes|wp-content)(\/|$)|^\/(wp-login|xmlrpc|wp-cron|wp-signup)\.php$/i.test(url.pathname))
      return new Response("Gone", { status: 410, headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "public, max-age=86400" } });
    if (url.hostname.startsWith("www.") || (isLive && url.protocol === "http:")) {
      if (url.hostname.startsWith("www.")) url.hostname = url.hostname.slice(4);
      if (isLive) url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    let path = url.pathname;
    if (path.length > 1 && path.endsWith("/")) return Response.redirect(new URL(path.replace(/\/+$/, "") + url.search, url).toString(), 301);
    setVerify({ google: env.GOOGLE_SITE_VERIFICATION, bing: env.BING_SITE_VERIFICATION });

    if (req.method === "POST") {
      if (path === "/api/order") return order(req, env);
      if (path === "/api/wholesale") return wholesaleReq(req, env);
      if (path === "/api/contact") return contactMsg(req, env);
      return json({ ok: false }, 405);
    }
    if (path === "/robots.txt") return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /bag\nDisallow: /thanks\n\nUser-agent: Storebot-Google\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE.url}/sitemap.xml\n`, { headers: { "content-type": "text/plain" } });
    if (path === "/sitemap.xml") return sitemap();
    if (path === "/feeds/google.xml") return new Response(merchantFeed(), { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600", "x-robots-tag": "noindex" } });
    let m = path.match(/^\/img\/w\/([a-z0-9-]+)\.svg$/);
    if (m) {
      const w = BY_SLUG.get(m[1]!);
      const it = ITEM_BY_SLUG.get(m[1]!);
      const svg = w ? watchSvg(w.look, "w", { title: watchTitle(w) }) : it?.look ? watchSvg(it.look, "w", { title: itemName(it) }) : it?.art ? itemSvg(it.art, itemName(it)) : null;
      if (!svg) return new Response("Not found", { status: 404 });
      return new Response(svg, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=604800" } });
    }
    if (/\.[a-z0-9]+$/i.test(path)) return env.ASSETS.fetch(req);

    const curQ = url.searchParams.get("cur");
    if (curQ === "USD" || curQ === "CAD") {
      url.searchParams.delete("cur");
      return new Response(null, { status: 302, headers: { location: url.pathname + url.search, "set-cookie": `cur=${curQ}; Path=/; Max-Age=${YEAR}; SameSite=Lax; Secure`, "cache-control": "no-store" } });
    }
    const cc = cookieOf(req, "cur");
    const country = (req as Request & { cf?: { country?: string } }).cf?.country;
    const cur: Cur = cc === "USD" || cc === "CAD" ? cc : country === "CA" ? "CAD" : "USD";
    const pg = route(cur, path, url);
    return pg ? html({ ...pg, cur }) : html({ ...P.notFound(), cur }, 404);
  },
};

function route(cur: Cur, path: string, url: URL) {
  switch (path) {
    case "/": return P.home(cur);
    case "/watches": return P.all(cur);
    case "/pre-owned": return P.preowned(cur);
    case "/new": return P.newWatches(cur);
    case "/brands": return P.brands();
    case "/wholesale": return P.wholesale();
    case "/bag": return P.bag();
    case "/thanks": return P.thanks((url.searchParams.get("n") ?? "").replace(/[^A-Z0-9-]/g, "").slice(0, 30));
    case "/authenticity": return P.authenticity();
    case "/shipping": return P.shipping();
    case "/returns": return P.returns();
    case "/how-to-pay": return P.howToPay();
    case "/faq": return P.faq();
    case "/about": return P.about();
    case "/contact": return P.contact(url.searchParams.get("watch"));
    case "/canada": return P.canada(cur);
    case "/terms": return P.terms();
    case "/privacy": return P.privacy();
    case "/guides": return P.guides();
  }
  let m;
  if ((m = path.match(/^\/brands\/([a-z0-9-]+)$/))) return P.brand(cur, m[1]!);
  if ((m = path.match(/^\/watch\/([a-z0-9-]+)$/))) return P.watch(cur, m[1]!) ?? P.item(cur, m[1]!, true);
  if ((m = path.match(/^\/shop\/([a-z0-9-]+)$/))) return P.item(cur, m[1]!, false);
  if ((m = path.match(/^\/(jewelry|collectibles|accessories)$/))) return P.itemsPage(cur, m[1] as Exclude<ItemKind, "watch">);
  if ((m = path.match(/^\/guides\/([a-z0-9-]+)$/))) return P.guide(m[1]!);
  return null;
}

// ---------- sitemap ----------
const CONTENT_UPDATED = "2026-11-25";
const CANADA_UPDATED = "2026-12-24"; // /canada became the hub for the province guides
const ITEMS_ADDED = "2026-12-23"; // restored items and their pages (src/items.ts)
const TOP_SELLERS_ADDED = "2026-12-30"; // src/top-sellers.ts added; prices set on the older to-order watches
const LINKS_UPDATED = "2026-12-30"; // SC-056: home brand/guide blocks; brand pages got brand copy (src/brand-text.ts) and a guides section
const BRAND_UPDATED: Record<string, string> = {}; // per-brand override if one brand page changes later (BRAND_HUB in src/pages.ts, src/brand-text.ts)
function sitemap() {
  const pages: [string, string][] = [
    ["/", LINKS_UPDATED],
    ["/watches", TOP_SELLERS_ADDED], ["/brands", TOP_SELLERS_ADDED],
    ...["/pre-owned", "/new", "/wholesale", "/authenticity", "/how-to-pay", "/shipping", "/returns", "/faq", "/about", "/contact"].map((p) => [p, CONTENT_UPDATED] as [string, string]),
    ["/canada", CANADA_UPDATED],
    ...BRANDS.map((b) => [`/brands/${b.slug}`, BRAND_UPDATED[b.slug] ?? LINKS_UPDATED] as [string, string]),
    ...WATCHES.map((w) => [`/watch/${w.slug}`, toOrder(w) ? TOP_SELLERS_ADDED : CONTENT_UPDATED] as [string, string]),
    ...["/jewelry", "/collectibles", "/accessories", ...ITEMS.map(itemPath)].map((p) => [p, ITEMS_ADDED] as [string, string]),
    ["/guides", GUIDES.map((g) => g.updated ?? g.published).sort().at(-1)!],
    ...GUIDES.map((g) => [`/guides/${g.slug}`, g.updated ?? g.published] as [string, string]),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(([p, d]) => `<url><loc>${SITE.url}${p}</loc><lastmod>${d}</lastmod></url>`).join("")}</urlset>`,
    { headers: { "content-type": "application/xml", "cache-control": "public, max-age=3600" } });
}

// ---------- forms ----------
class UserError extends Error {}
function v() {
  const fail = (msg: string): never => { throw new UserError(msg); };
  const str = (x: unknown, max: number, required = true) => {
    const s = typeof x === "string" ? x.trim() : "";
    if (required && !s) fail("Please fill in all required fields.");
    if (s.length > max) fail("One of the fields is too long.");
    return s;
  };
  const email = (x: unknown) => { const s = str(x, 200).toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) fail("Please enter a valid email address."); return s; };
  return { fail, str, email };
}
const one = <T extends string>(x: unknown, list: readonly T[], dflt: T): T => (list.includes(x as T) ? (x as T) : dflt);
const ymd = () => new Date().toISOString().slice(2, 10).replace(/-/g, "");
const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0]!.toString(36).toUpperCase().padStart(6, "0").slice(0, 5);
const handle = (fn: () => Promise<Response>) => fn().catch((e) => {
  if (e instanceof UserError) return json({ ok: false, error: e.message }, 400);
  console.error(e);
  return json({ ok: false, error: "Something went wrong. Please try again or email us." }, 500);
});

async function order(req: Request, env: Env) {
  return handle(async () => {
    const d = (await req.json()) as Record<string, unknown>;
    if (d["website"]) return json({ ok: true, orderNumber: "AW-OK" });
    const c = v();
    const country = d["country"] === "CA" ? "CA" : "US";
    const o = {
      full_name: c.str(d["fullName"], 120), email: c.email(d["email"]), phone: c.str(d["phone"], 40), country,
      region: c.str(d["region"], 3), address: c.str(d["address"], 300), city: c.str(d["city"], 100), postal: c.str(d["postal"], 12).toUpperCase(),
      payment: c.str(d["payment"], 10) as PayMethod, notes: c.str(d["notes"], 2000, false) || null,
    };
    if (!d["agree"]) c.fail("Please accept the terms of sale.");
    if (!(country === "CA" ? CA_PROV : US_STATES).includes(o.region)) c.fail("Please choose your state or province.");
    if (/\b(p\.?\s*o\.?\s*box|post office box)\b/i.test(o.address)) c.fail("We can't ship to P.O. boxes. Please enter a street address.");
    const raw = Array.isArray(d["items"]) ? (d["items"] as unknown[]) : [];
    const slugs = [...new Set(raw.map(String))];
    const lines = orderLines(slugs); // refuses sold, unknown and price-on-request watches
    if (!lines.ok) c.fail(lines.error);
    const items = (lines as Extract<typeof lines, { ok: true }>).items;
    const subtotal = items.reduce((s, i) => s + i.price_usd, 0);
    if (!allowedPay(subtotal).includes(o.payment)) c.fail("Please choose an available payment method.");

    const n = `AW-${ymd()}-${rnd()}`;
    await env.DB.prepare(`INSERT INTO orders (id, order_number, full_name, email, phone, country, region, address, city, postal, payment, notes, items, subtotal_usd) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(crypto.randomUUID(), n, o.full_name, o.email, o.phone, o.country, o.region, o.address, o.city, o.postal, o.payment, o.notes, JSON.stringify(items), subtotal).run();

    const table = `<table cellpadding="8" style="border-collapse:collapse;font-size:14px;width:100%">${items.map((i) => `<tr style="border-bottom:1px solid #E6DCC6"><td>${esc(i.name)}</td><td align="right">${money(i.price_usd)}</td></tr>`).join("")}
<tr><td><b>Shipping</b> — free, insured overnight</td><td align="right">$0</td></tr><tr><td><b>Total (USD)</b></td><td align="right"><b>${money(subtotal)}</b></td></tr></table>`;
    const pay = PAY_DETAILS[o.payment];
    // Lines still holding a "[placeholder]" are never sent; until the real details are filled in, the buyer is told they follow by email.
    const payLines = pay.lines.filter((x) => !x.includes("["));
    const hasDetails = pay.lines.some((x) => x.includes(":")) && payLines.length === pay.lines.length;
    const payBody = hasDetails
      ? payLines.map((x) => `<p style="margin:0 0 4px">${esc(x)}</p>`).join("")
      : `<p style="margin:0 0 4px">We will reply from ${SITE.email} within one business day with the ${esc(PAY_LABEL[o.payment])} payment details. Please do not send any payment before you receive that email.</p>`;
    const payBlock = `<div style="background:#F6F0E2;border-left:4px solid #B8975A;padding:14px 16px;margin:18px 0"><p style="margin:0 0 8px"><b>Payment: ${esc(PAY_LABEL[o.payment])}</b></p>
${payBody}
<p style="margin:10px 0 0;font-size:13px">Put <b>${n}</b> in the payment reference. We reserve your watch for ${PROMISES.holdHours} hours.</p>
<p style="margin:6px 0 0;font-size:13px">Only pay to the details in this email from ${SITE.email}. We never change payment details by phone or text message.</p></div>`;
    await Promise.all([
      sendEmail(env, env.SALES_EMAIL, `New order ${n} — ${money(subtotal)} — ${o.full_name} (${o.region}, ${country}) — ${PAY_LABEL[o.payment]}`,
        mail("New order", fields([["Order", n], ["Name", o.full_name], ["Email", o.email], ["Phone", o.phone], ["Ship to", `${o.address}, ${o.city}, ${o.region} ${o.postal}, ${country}`], ["Payment", PAY_LABEL[o.payment]], ["Notes", o.notes]]) + table), o.email),
      sendEmail(env, o.email, `Your order ${n} — ${SITE.name}`,
        mail("Thank you — your watch is reserved", `<p>Hello ${esc(o.full_name.split(" ")[0])},</p><p>Thank you for your order <b>${n}</b>. Your watch is reserved for ${PROMISES.holdHours} hours while your payment arrives.</p>${table}${payBlock}<p><b>Estimated delivery:</b> ${esc(DELIVERY_ESTIMATE)}</p><p>${o.payment === "btc" || o.payment === "eth" ? "We will reply shortly with the exact coin amount at the current rate. Please wait for that email before sending." : "As soon as your payment is received, your watch ships overnight, insured and signed for."}</p><p>Questions? Just reply to this email.</p>`), env.SALES_EMAIL),
    ]);
    return json({ ok: true, orderNumber: n });
  });
}

async function wholesaleReq(req: Request, env: Env) {
  return handle(async () => {
    const d = (await req.json()) as Record<string, unknown>;
    if (d["website"]) return json({ ok: true });
    const c = v();
    const r = {
      // Only name, email and brands are required (company and phone optional; stored as "" because the columns are NOT NULL).
      company: c.str(d["company"], 160, false), name: c.str(d["name"], 120), email: c.email(d["email"]), phone: c.str(d["phone"], 40, false),
      country: d["country"] === "CA" ? "CA" : "US", biz_type: one(d["bizType"], ["dealer", "jeweler", "pawn", "online", "other"] as const, "other"),
      tax_id: c.str(d["taxId"], 60, false) || null, cond: one(d["cond"], ["both", "new", "preowned"] as const, "both"),
      qty: c.str(d["qty"], 20, false), brands: c.str(d["brands"], 1500), budget: c.str(d["budget"], 40, false), message: c.str(d["message"], 2000, false) || null,
    };
    await env.DB.prepare(`INSERT INTO wholesale_requests (id, company, name, email, phone, country, biz_type, tax_id, cond, qty, brands, budget, message) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(crypto.randomUUID(), r.company, r.name, r.email, r.phone, r.country, r.biz_type, r.tax_id, r.cond, r.qty, r.brands, r.budget, r.message).run();
    await sendEmail(env, env.SALES_EMAIL, `Wholesale request — ${r.company || r.name} (${r.country}) — ${r.qty} pcs, ${r.budget}`,
      mail("New wholesale request", fields([["Company", r.company], ["Contact", r.name], ["Email", r.email], ["Phone", r.phone], ["Country", r.country], ["Business type", r.biz_type], ["Resale cert / BN", r.tax_id], ["Condition", r.cond], ["Pieces per order", r.qty], ["Budget", r.budget], ["Brands / references", r.brands], ["Message", r.message]])), r.email);
    return json({ ok: true });
  });
}

async function contactMsg(req: Request, env: Env) {
  return handle(async () => {
    const d = (await req.json()) as Record<string, unknown>;
    if (d["website"]) return json({ ok: true });
    const c = v();
    const m = { name: c.str(d["name"], 120), email: c.email(d["email"]), phone: c.str(d["phone"], 40, false) || null, topic: c.str(d["topic"], 60, false) || null, message: c.str(d["message"], 3000) };
    await env.DB.prepare("INSERT INTO contact_messages (id, name, email, phone, topic, message) VALUES (?,?,?,?,?,?)").bind(crypto.randomUUID(), m.name, m.email, m.phone, m.topic, m.message).run();
    await sendEmail(env, env.SALES_EMAIL, `Website message: ${m.topic ?? "General"} — ${m.name}`, mail("New contact message", fields([["Name", m.name], ["Email", m.email], ["Phone", m.phone], ["Topic", m.topic], ["Message", m.message]])), m.email);
    return json({ ok: true });
  });
}

const fields = (rows: [string, unknown][]) => rows.filter(([, x]) => x != null && x !== "").map(([k, x]) => `<p style="margin:0 0 6px"><b>${esc(k)}:</b> ${esc(x)}</p>`).join("");
const mail = (title: string, body: string) => `<!doctype html><html lang="en"><body style="margin:0;background:#F6F0E2;font-family:Arial,Helvetica,sans-serif;color:#151A24">
<div style="max-width:620px;margin:0 auto;background:#fff"><div style="background:#0A0D14;padding:20px 24px"><p style="margin:0;font:600 20px Georgia,serif;color:#F3EEE4;letter-spacing:.04em">Aurelium <span style="color:#CDB384;font-style:italic">Watches</span></p></div>
<div style="padding:24px"><h1 style="font:500 24px Georgia,serif;margin:0 0 14px">${esc(title)}</h1>${body}<hr style="border:none;border-top:1px solid #E6DCC6;margin:22px 0">
<p style="font-size:12px;color:#5E6573">${esc([companyName(), shown(SITE.address1), shown(SITE.address2)].filter(Boolean).join(" · "))} · ${SITE.email} · ${SITE.url}</p></div></div></body></html>`;

async function sendEmail(env: Env, to: string, subject: string, htmlBody: string, replyTo?: string) {
  const text = htmlBody.replace(/<(br|\/p|\/tr|\/h1|hr)[^>]*>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\n{3,}/g, "\n\n").trim();
  const fm = env.EMAIL_FROM.match(/^(.*?)\s*<([^>]+)>$/);
  const from = fm ? { name: fm[1]!.trim(), email: fm[2]!.trim() } : env.EMAIL_FROM;
  if (env.EMAIL) {
    try { await env.EMAIL.send({ from, to, subject, html: htmlBody, text, ...(replyTo ? { replyTo } : {}) }); return true; }
    catch (e) { console.error(`Email Sending failed: ${(e as Error).message} — ${subject}`); if (!env.RESEND_API_KEY) return false; }
  }
  if (!env.RESEND_API_KEY) { console.warn(`Email not sent (no EMAIL binding or RESEND_API_KEY): ${subject}`); return false; }
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ from: env.EMAIL_FROM, to: [to], subject, html: htmlBody, text, ...(replyTo ? { reply_to: replyTo } : {}) }) });
    if (!r.ok) console.error(`Resend ${r.status}: ${await r.text()}`);
    return r.ok;
  } catch (e) { console.error(e); return false; }
}
