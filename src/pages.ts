import { BRANDS, REF_NOTES, BY_SLUG, WATCHES, brandSlug, condLabel, exactImg, img, imgAlt, onRequest, toOrder, photoCount, productTitle, purchasable, refCaption, watchName, watchTitle, type Watch } from "./catalog";
import { FAQ, POLICIES, md } from "./content";
import { GUIDES, GUIDE_BY_SLUG } from "./guides";
import { card, crumbLd, crumbs, esc, holdNote, itemCard, type Page } from "./html";
import { ITEMS, ITEM_BY_SLUG, ITEM_PAGES, itemAlt, itemBrandSlug, itemImg, itemName, itemPath, itemPhotos, watchItems, type Item, type ItemKind } from "./items";
import { CA_PROV, PAY, PAY_LABEL, PAY_NOTE, DELIVERY_ESTIMATE, PROMISES, SITE, US_STATES, companyName, money, shown, type Cur } from "./site";
import { dialColor, merchantPhotos } from "./merchant";
import { watchSvg } from "./watch-svg";
import { BRAND_TEXT } from "./brand-text";
import { HOME_GUIDES, HOME_GUIDES_MORE, guideBrands, guidesForBrand, readNext, relatedGuides } from "./links";

type Out = Omit<Page, "cur">;
const P = PROMISES;
const feat = () => WATCHES.filter((w) => w.featured && !w.sold);
const faqLd = (items: [string, string][]) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const faqHtml = (items: [string, string][]) => `<div class="faq" data-stagger>${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`;
const itemList = (ws: Watch[]) => ({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: ws.map((w, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}/watch/${w.slug}`, name: watchTitle(w) })) });

// ---------- home ----------
function story() {
  const hero = BY_SLUG.get("rolex-cosmograph-daytona-126500ln-white-2024")!;
  const ch: [string, string, string, boolean][] = [
    ["Aurelium Watches · USA & Canada", "Time, *verified.*", "Authenticated pre-owned and new luxury watches — every piece opened and checked by a watchmaker before it reaches you.", true],
    ["Pre-owned", "Worn once. *Loved twice.*", "Rolex, Patek Philippe, Audemars Piguet and Omega with the year, the condition and exactly what's in the box — stated plainly.", false],
    ["New & wholesale", "Unworn. *By the piece or the case.*", "New watches with warranty for collectors, and trade supply for dealers and jewelers across North America.", false],
    ["Delivered", "Insured to *your door.*", "Pay by crypto or bank wire. Free overnight delivery with signature, insured for every dollar until it's in your hand.", true],
  ];
  const flyPool = [["rolex-submariner-date-126610ln-2023", "omega-seamaster-diver-300m-blue-new"], ["patek-philippe-aquanaut-5167a-2019", "rolex-gmt-master-ii-126710blro-2021"], ["cartier-santos-de-cartier-medium-new", "tudor-black-bay-58-m79030n-new"], ["audemars-piguet-royal-oak-15510st-blue-2023", "rolex-datejust-41-126334-blue-2022"]];
  const spots = [{ x: -10, y: 4, w: 22 }, { x: 80, y: 52, w: 22 }];
  const title = (h: string) => esc(h).replace(/\*(.+?)\*/g, "<em>$1</em>");
  return `<section class="story" data-story style="--n:${ch.length}">
<div class="story-stage"><div class="story-bg" aria-hidden="true"><span class="ring r1"></span><span class="ring r2"></span><span class="ring r3"></span></div><div class="wrap story-in">
<ol class="story-dots" aria-hidden="true">${ch.map((_, i) => `<li data-dot>${["I", "II", "III", "IV"][i]}</li>`).join("")}</ol>
<div class="story-text">${ch.map(([k, h, p, cta], i) => `<div class="chap" data-chap><p class="kicker">${esc(k)}</p>
${i === 0 ? `<h1 class="h-hero">${title(h)}</h1>` : `<h2 class="h-hero">${title(h)}</h2>`}<p class="lead">${esc(p)}</p>
${cta ? `<p class="links">${i === 0 ? `<a class="btn btn-gold" href="/watches">Shop the collection</a><a class="btn btn-line" href="/wholesale">Wholesale for dealers</a>` : `<a class="btn btn-gold" href="/pre-owned">Pre-owned</a><a class="btn btn-line" href="/new">New watches</a>`}</p>` : ""}</div>`).join("")}</div>
<div class="story-visual"><div class="hero-watch" aria-hidden="true">${watchSvg(hero.look, "hero", { animated: true })}</div>
${flyPool.map((pair, i) => pair.map((slug, j) => { const w = BY_SLUG.get(slug)!, s = spots[j]!; return `<div class="fly-pos" style="left:${s.x}%;top:${s.y}%;width:${s.w}%"><a class="fly" data-fly="${i}" href="/watch/${w.slug}" tabindex="-1"><img src="${exactImg(w)}" alt="${esc(imgAlt(w))}" width="400" height="560" loading="${i === 0 ? "eager" : "lazy"}"><i>${esc(w.brand)}</i></a></div>`; }).join("")).join("")}
</div></div><p class="story-hint" aria-hidden="true">Scroll</p></div></section>`;
}

export function home(cur: Cur): Out {
  const f = feat();
  return {
    path: "/", rawTitle: true,
    title: "Aurelium Watches — Pre-Owned & New Luxury Watches, USA & Canada",
    description: "Authenticated pre-owned and new Rolex, Patek Philippe, Audemars Piguet, Omega and Cartier watches. Free insured overnight shipping in the US and Canada. Pay by crypto or wire.",
    jsonLd: [{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url }, itemList(f)],
    body: `${story()}
<section class="brands-strip" aria-label="Brands we carry"><div class="marquee"><div class="marquee-in">${[...BRANDS, ...BRANDS].map((b) => `<a href="/brands/${b.slug}">${esc(b.name)}</a>`).join("<span>✦</span>")}</div></div></section>
<section class="sec"><div class="wrap"><div class="sec-h"><p class="kicker">Just in</p><h2 class="h2" data-split>Recently added watches</h2><a class="more" href="/watches">View all ${[...WATCHES, ...watchItems].filter((w) => !w.sold).length} watches →</a></div>
<div class="grid" data-stagger>${f.slice(0, 8).map((w, i) => card(w, cur, i < 4)).join("")}</div></div></section>
<section class="sec sec-tight"><div class="wrap"><div class="sec-h"><p class="kicker">Brands</p><h2 class="h2" data-split>Shop by brand</h2><a class="more" href="/brands">All brands →</a></div>
<div class="brand-grid" data-stagger>${BRANDS.map((b) => `<a class="brand-card" href="/brands/${b.slug}"><h3>${esc(b.name)}</h3><p>${esc(b.line)}</p><span>${esc(b.name)} watches →</span></a>`).join("")}</div></div></section>
<section class="doors"><div class="wrap doors-in" data-stagger>
<a class="door" href="/pre-owned"><span class="door-n">01</span><h3>Pre-owned</h3><p>Checked, timed and pressure-tested. Year, condition grade and box &amp; papers stated on every listing.</p><span class="door-go">Shop pre-owned →</span></a>
<a class="door" href="/new"><span class="door-n">02</span><h3>New</h3><p>Unworn watches with stickers and the brand's warranty card where the brand provides one.</p><span class="door-go">Shop new →</span></a>
<a class="door" href="/wholesale"><span class="door-n">03</span><h3>Wholesale</h3><p>Trade supply for dealers, jewelers and resellers in the US and Canada, from ${P.wholesaleMinUnits} pieces.</p><span class="door-go">Request trade stock →</span></a>
</div></section>
<section class="sec"><div class="wrap"><div class="sec-h"><p class="kicker">Beyond watches</p><h2 class="h2" data-split>Jewelry, collectibles &amp; accessories</h2><a class="more" href="/jewelry">Jewelry →</a><a class="more" href="/collectibles">Collectibles →</a><a class="more" href="/accessories">Accessories →</a></div>
<div class="grid" data-stagger>${["cartier-love-bracelet", "van-cleef-alhambra-necklace", "psa-graded-charizard-card", "luxury-watch-winder"].map((s) => itemCard(ITEM_BY_SLUG.get(s)!, cur)).join("")}</div></div></section>
<section class="sec sec-ivory"><div class="wrap split">
<div><p class="kicker">Our guarantee</p><h2 class="h2" data-split>Opened, checked and timed — before it's listed.</h2><p class="lead dark">If any watch we sell is ever shown not to be genuine, you get the full purchase price back. No time limit.</p><a class="btn btn-ink" href="/authenticity">How we authenticate</a></div>
<ol class="steps" data-stagger><li><b>Reference &amp; serial</b><span>Matched to the model, dial and papers.</span></li><li><b>Dial, hands &amp; case</b><span>Inspected under magnification against the brand's specification.</span></li><li><b>Movement</b><span>Calibre identified; rate and amplitude measured on a timing machine.</span></li><li><b>Water resistance</b><span>Pressure-tested before it ships.</span></li></ol>
</div></section>
<section class="sec"><div class="wrap pay-band">
<div data-reveal="left"><p class="kicker">Payment</p><h2 class="h2">Crypto or bank wire.</h2><p class="lead">${PAY.map((m) => esc(PAY_LABEL[m])).join(" · ")}. Payment details are sent by email for your order only — never posted on a website. ${esc(holdNote())}</p><a class="btn btn-line" href="/how-to-pay">How to pay</a></div>
<div data-reveal="right"><p class="kicker">Delivery</p><h2 class="h2">Overnight. Insured. Signed for.</h2><p class="lead">${esc(P.shipping[0]!.toUpperCase() + P.shipping.slice(1))}, to all 50 states and every Canadian province. Dispatched within ${esc(P.dispatchDays)} of payment.</p><a class="btn btn-line" href="/shipping">Shipping &amp; insurance</a></div>
</div></section>
<section class="sec sec-ink2"><div class="wrap"><div class="sec-h"><p class="kicker">Guides</p><h2 class="h2" data-split>Buy with confidence</h2><a class="more" href="/guides">All guides →</a></div>
<div class="guides" data-stagger>${HOME_GUIDES.map((s) => GUIDE_BY_SLUG.get(s)).filter((g) => !!g).map((g) => guideCard(g!)).join("")}</div>
<p class="link-row">More buying guides: ${HOME_GUIDES_MORE.map((s) => GUIDE_BY_SLUG.get(s)).filter((g) => !!g).map((g) => `<a href="/guides/${g!.slug}">${esc(g!.title)}</a>`).join(" · ")}</p></div></section>
<section class="sec sec-tight"><div class="wrap"><p class="kicker">Buy with confidence</p><nav class="link-row" aria-label="Buying information"><a href="/authenticity">Authenticity guarantee</a> · <a href="/how-to-pay">How to pay</a> · <a href="/shipping">Shipping &amp; insurance</a> · <a href="/returns">Returns &amp; warranty</a> · <a href="/faq">FAQ</a> · <a href="/canada">Buying from Canada</a> · <a href="/pre-owned">Pre-owned watches</a> · <a href="/new">New watches</a> · <a href="/about">About us</a></nav></div></section>
<section class="sec"><div class="wrap narrow"><p class="kicker">Questions</p><h2 class="h2" data-split>Before you buy</h2>${faqHtml(FAQ.slice(0, 5))}<p><a class="more" href="/faq">All questions →</a></p></div></section>`,
  };
}
/** Thumbnails for photos 2 and up on a product page (empty when there is only one). */
const morePhotos = (name: string, count: number, src: (n: number) => string) => count > 1 ? `<div class="pdp-more">${Array.from({ length: count - 1 }, (_, k) => `<a href="${src(k + 2)}"><img src="${src(k + 2)}" alt="${esc(`${name}, photo ${k + 2}`)}" width="400" height="560" loading="lazy"></a>`).join("")}</div>` : "";
const guideCard = (g: (typeof GUIDES)[number]) => `<a class="g-card" href="/guides/${g.slug}"><span class="g-k">Guide</span><h3>${esc(g.title)}</h3><p>${esc(g.description)}</p><span class="g-go">Read →</span></a>`;

// ---------- listings ----------
function filters(ws: Watch[], showCond: boolean, items: Item[]) {
  const brands = BRANDS.filter((b) => ws.some((w) => brandSlug(w.brand) === b.slug) || items.some((i) => itemBrandSlug(i) === b.slug));
  return `<form class="filters" data-filters onsubmit="return false"><label><span>Brand</span><select name="brand"><option value="">All brands</option>${brands.map((b) => `<option value="${b.slug}">${esc(b.name)}</option>`).join("")}</select></label>
${showCond ? `<label><span>Condition</span><select name="cond"><option value="">New &amp; pre-owned</option><option value="new">New</option><option value="preowned">Pre-owned</option></select></label>` : ""}
<label><span>Sort</span><select name="sort"><option value="">Recommended</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="year-desc">Newest year</option></select></label>
<label class="f-q"><span>Search</span><input name="q" type="search" placeholder="Model, reference, dial…"></label><p class="f-count" data-count-out>${ws.length + items.length} watches</p></form>`;
}
function listing(o: { path: string; title: string; h1: string; kicker: string; intro: string; desc: string; ws: Watch[]; items?: Item[]; crumb: [string, string][]; showCond?: boolean; after?: string; cur: Cur; extraLd?: object[]; rawTitle?: boolean }): Out {
  return {
    path: o.path, title: o.title, rawTitle: o.rawTitle, description: o.desc, jsonLd: [crumbLd(o.crumb), itemList(o.ws), ...(o.extraLd ?? [])],
    body: `<section class="page-hd"><div class="wrap">${crumbs(o.crumb)}<p class="kicker">${esc(o.kicker)}</p><h1 class="h1" data-split>${esc(o.h1)}</h1><p class="lead">${esc(o.intro)}</p></div></section>
<section class="sec sec-tight"><div class="wrap">${filters(o.ws, o.showCond ?? true, o.items ?? [])}
<div class="grid" data-list>${o.ws.map((w, i) => card(w, o.cur, i < 4)).join("")}${(o.items ?? []).map((i) => itemCard(i, o.cur)).join("")}</div><p class="empty" data-empty hidden>No watches match. <a href="/contact">Ask us to source one →</a></p></div></section>${o.after ?? ""}`,
  };
}
export const all = (cur: Cur) => listing({ cur, path: "/watches", title: "Luxury Watches for Sale — New & Pre-Owned", h1: "All watches", kicker: "The collection",
  intro: "Every watch is authenticated, priced in US dollars and shipped free, insured overnight to the US and Canada.",
  desc: "Shop authenticated new and pre-owned luxury watches: Rolex, Patek Philippe, Audemars Piguet, Omega, Cartier, Tudor and more. Free insured shipping in the US and Canada.",
  ws: WATCHES, items: watchItems, crumb: [["/watches", "All watches"]] });
export const preowned = (cur: Cur) => listing({ cur, path: "/pre-owned", title: "Pre-Owned Luxury Watches — Authenticated", h1: "Pre-owned watches", kicker: "Pre-owned", showCond: false,
  intro: "Opened, timed and pressure-tested by a watchmaker. Every listing states the year, the condition grade and exactly what comes with it.",
  desc: "Authenticated pre-owned Rolex, Patek Philippe, Audemars Piguet, Omega and Breitling watches with box and papers. Full-refund authenticity guarantee, insured overnight shipping.",
  ws: WATCHES.filter((w) => w.cond === "preowned"), crumb: [["/pre-owned", "Pre-owned watches"]],
  after: `<section class="sec sec-ivory"><div class="wrap narrow prose">${md(`## How we grade pre-owned watches\n- **Unworn:** never worn; may still have protective stickers.\n- **Excellent:** light signs of wear visible only up close; no dents or deep scratches.\n- **Very good:** normal light wear such as hairlines on the bracelet or case.\n\nEvery pre-owned watch comes with our ${P.warrantyPreowned} and our [authenticity guarantee](/authenticity).\n\nBuying online for the first time? Read [where to buy a pre-owned Rolex safely](/guides/where-to-buy-a-pre-owned-rolex-online-safely).`)}</div></section>` });
export const newWatches = (cur: Cur) => listing({ cur, path: "/new", title: "New Luxury Watches — Unworn, With Warranty", h1: "New watches", kicker: "New", showCond: false,
  intro: "Unworn watches with stickers, full box and the brand's warranty card where the brand provides one.",
  desc: "Buy new, unworn Omega, Cartier, Tudor and TAG Heuer watches with warranty. Pay by crypto or bank wire; free insured overnight shipping across the US and Canada.",
  ws: WATCHES.filter((w) => w.cond === "new"), crumb: [["/new", "New watches"]] });

export function brands(): Out {
  return {
    path: "/brands", title: "Watch Brands — Rolex, Patek Philippe, AP, Omega & More", description: "Browse authenticated new and pre-owned watches by brand: Rolex, Patek Philippe, Audemars Piguet, Omega, Cartier, Tudor, TAG Heuer, Breitling, IWC, Longines and Oris.",
    jsonLd: [crumbLd([["/brands", "Brands"]])],
    body: `<section class="page-hd"><div class="wrap">${crumbs([["/brands", "Brands"]])}<p class="kicker">Brands</p><h1 class="h1" data-split>Shop by brand</h1></div></section>
<section class="sec sec-tight"><div class="wrap brand-grid" data-stagger>${BRANDS.map((b) => { const n = WATCHES.filter((w) => brandSlug(w.brand) === b.slug).length + watchItems.filter((i) => itemBrandSlug(i) === b.slug).length; return `<a class="brand-card" href="/brands/${b.slug}"><h2>${esc(b.name)}</h2><p>${esc(b.line)}</p><span>${n} ${n === 1 ? "watch" : "watches"} →</span></a>`; }).join("")}</div></section>`,
  };
}
// Brand hub pages: extra copy, buying checklist and FAQ under the listing grid (sitemap lastmod: BRAND_UPDATED in src/index.ts).
type Hub = { title: string; h1: string; kicker: string; intro: string; desc: string; body: string; faqTitle: string; faq: [string, string][] };
const BRAND_HUB: Record<string, Hub> = {
  rolex: {
    title: "Pre-Owned Rolex for Sale — Independent Dealer, USA & Canada",
    h1: "Pre-owned Rolex watches",
    kicker: "Rolex · Independent dealer",
    intro: "Pre-owned Rolex dealer (independent) for the US & Canada. Submariner, Datejust, GMT-Master II, Daytona and Day-Date — each opened and checked by a watchmaker, with the year, condition and box and papers stated on the listing.",
    desc: "Pre-owned Rolex dealer (independent) for the US & Canada: Submariner, Datejust, GMT-Master II, Daytona and Day-Date, checked by a watchmaker, shipped insured.",
    body: `## Buying a pre-owned Rolex from an independent dealer
${SITE.name} is an independent watch dealer for buyers in the United States and Canada. We are not part of Rolex's official retail network and we are not affiliated with Rolex SA: we buy and sell pre-owned Rolex watches, and source new, unworn pieces on the secondary market. That is why you can buy a current reference here without joining a waitlist, and why every listing states the year on the papers, the condition grade and exactly what comes with the watch.

Buying from an independent dealer also means you should check the dealer as carefully as the watch. The rest of this page explains how we check each Rolex, what you should look at before you pay, and what you are protected by after you buy.

## How every Rolex is checked before it is listed
- **Reference and serial:** the reference between the lugs and the serial on the rehaut are matched to each other, to the model and dial, and to the warranty card where there is one.
- **Dial, hands, bezel and crystal:** printing, applied markers, lume and the date magnifier are inspected under magnification against Rolex's specification for that reference.
- **Movement:** the calibre is identified, and rate, amplitude and power reserve are measured on a timing machine.
- **Bracelet and clasp:** clasp codes, end links and bracelet type are checked for originality and fit to the case.
- **Water resistance:** every watch is pressure-tested before it ships.

If any watch we sell is ever shown not to be genuine, you get the full purchase price back, with no time limit. The full process is on our [authenticity page](/authenticity).

## Your pre-owned Rolex buying checklist
1. **Decide the reference, not just the model.** A Submariner 126610LN, a no-date 124060 and an older 116610LN wear and service differently. Our [Submariner buying guide](/guides/rolex-submariner-buying-guide) and [Datejust buying guide](/guides/rolex-datejust-buying-guide) explain the differences.
2. **Match the numbers.** The serial and reference on the watch must match the papers. Our guide on [how to tell if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real) shows where to look.
3. **Ask what is in the box.** Box and papers, papers only or watch only changes resale value, so it should be stated before you pay. See [box and papers explained](/guides/box-and-papers-explained).
4. **Check the condition grade and polishing.** Sharp case edges and even brushing matter more to future value than a few hairline scratches.
5. **Ask about service history.** Service papers are a plus; a watch that has never been serviced is not a problem if it times well and is pressure-tested.
6. **Know your protection before you pay.** Read the returns window, the warranty and how the dealer handles a watch that is not as described.
7. **Pay only to details sent for your order.** Never send money to payment details posted on a website, in a direct message or given by phone.

Still deciding whether to buy pre-owned at all? Read [is a pre-owned Rolex worth it](/guides/is-a-pre-owned-rolex-worth-it), [how to get a Rolex without the waitlist](/guides/rolex-waitlist-how-to-get-a-rolex-without-waiting) and [where to buy a pre-owned Rolex online safely](/guides/where-to-buy-a-pre-owned-rolex-online-safely).

## Rolex models we list and source
- **Submariner:** the [Submariner Date 126610LN](/watch/rolex-submariner-date-126610ln-2023) and the no-date [Submariner 124060](/watch/rolex-submariner-124060), sourced to order.
- **Datejust:** the [Datejust 41 126334](/watch/rolex-datejust-41-126334-blue-2022) with fluted bezel and Jubilee bracelet.
- **GMT-Master II:** the [126710BLRO "Pepsi"](/watch/rolex-gmt-master-ii-126710blro-2021) and the left-handed [126720VTNR](/watch/rolex-gmt-master-ii-126720vtnr).
- **Cosmograph Daytona:** the steel [126500LN](/watch/rolex-cosmograph-daytona-126500ln-white-2024) with ceramic bezel.
- **Day-Date:** the 18k yellow gold [Day-Date 40 228238](/watch/rolex-day-date-40-228238-champagne-2020).
- **Explorer and Oyster Perpetual:** the [Explorer 36 124270](/watch/rolex-explorer-36-124270) and [Oyster Perpetual 41 124300](/watch/rolex-oyster-perpetual-41-124300), sourced to order.

Looking for a reference that is not listed? [Tell us the reference you want](/contact) and we will reply with what we can find, its year, condition and what comes with it. Dealers and jewelers can buy from ${P.wholesaleMinUnits} pieces through our [wholesale program](/wholesale).

## Payment, delivery and returns
You pay by Bitcoin, Ethereum, USDT, USDC or bank wire; the payment details are emailed for your order only ([how to pay](/how-to-pay)). Your watch is reserved for ${P.holdHours} hours while the payment arrives, then dispatched within ${P.dispatchDays} by ${P.shipping}, to all 50 states and every Canadian province ([shipping and insurance](/shipping)). You have ${P.returnDays} days from delivery to return a watch unworn and in the condition it was shipped ([returns](/returns)). Every pre-owned Rolex comes with our ${P.warrantyPreowned}.

Buying from Canada? Prices are in US dollars with an approximate Canadian-dollar figure, and our [Canada page](/canada) explains duty and sales tax on delivery.`,
    faqTitle: "Pre-owned Rolex questions",
    faq: [
      ["Are you affiliated with Rolex?", `No. ${SITE.name} is an independent dealer of pre-owned and new, unworn watches and is not affiliated with Rolex SA. Every Rolex we sell is checked by a watchmaker, and if one is ever shown not to be genuine you get the full purchase price back, with no time limit.`],
      ["Is it safe to buy a pre-owned Rolex online?", `It is when the dealer states the reference, serial check, year, condition and box and papers before you pay, gives you a return window and a written warranty, and only sends payment details for your own order. We offer ${P.returnDays}-day returns from delivery and a ${P.warrantyPreowned} on every pre-owned watch.`],
      ["Does a pre-owned Rolex still have the Rolex warranty?", "The Rolex guarantee runs from the purchase date on the original warranty card, so a recent watch may still be covered. Each listing states the year on the papers; ask us for a photo of the card before you buy. Our own mechanical warranty applies either way."],
      ["Can I buy a pre-owned Rolex with crypto?", "Yes. We accept Bitcoin, Ethereum, USDT and USDC, as well as bank wire. The wallet address and exact amount are emailed for your order only and are never posted on the website."],
      ["Do you ship Rolex watches to Canada?", `Yes, to every province and territory, by ${P.shipping}. Duty and sales tax are explained on our Canada page and in our province guides.`],
    ],
  },
};
/** Guides block on brand pages: guides about this brand, topped up with general buying guides. */
const brandGuidesBlock = (slug: string, name: string) => { const gs = guidesForBrand(slug, 3); return gs.length ? `<section class="sec sec-ink2"><div class="wrap"><div class="sec-h"><p class="kicker">Guides</p><h2 class="h2">${esc(name)} buying guides</h2><a class="more" href="/guides">All guides →</a></div><div class="guides">${gs.map(guideCard).join("")}</div><p class="link-row"><a href="/watches">All watches</a> · <a href="/brands">All brands</a> · <a href="/authenticity">How we authenticate</a> · <a href="/how-to-pay">How to pay</a> · <a href="/shipping">Shipping</a></p></div></section>` : ""; };
export function brand(cur: Cur, slug: string): Out | null {
  const b = BRANDS.find((x) => x.slug === slug);
  if (!b) return null;
  const text = BRAND_TEXT[slug];
  const ws = WATCHES.filter((w) => brandSlug(w.brand) === slug), items = watchItems.filter((i) => itemBrandSlug(i) === slug);
  const hub = BRAND_HUB[slug];
  if (hub) return listing({ cur, path: `/brands/${slug}`, title: hub.title, rawTitle: true, h1: hub.h1, kicker: hub.kicker, intro: hub.intro, desc: hub.desc,
    ws, items, crumb: [["/brands", "Brands"], [`/brands/${slug}`, b.name]], extraLd: [faqLd(hub.faq)],
    after: `<section class="sec sec-ivory"><div class="wrap narrow prose">${md(hub.body)}</div></section>
<section class="sec"><div class="wrap narrow"><p class="kicker">Questions</p><h2 class="h2" data-split>${esc(hub.faqTitle)}</h2>${faqHtml(hub.faq)}</div></section>
${brandGuidesBlock(slug, b.name)}` });
  return listing({ cur, path: `/brands/${slug}`, title: `${b.name} Watches for Sale — New & Pre-Owned`, h1: `${b.name} watches`, kicker: "Brand",
    intro: `${b.line} Authenticated, with free insured shipping to the US and Canada.`,
    desc: `Shop authenticated ${b.name} watches, new and pre-owned. ${b.line} Pay by crypto or bank wire, free insured overnight shipping.`,
    ws, items, crumb: [["/brands", "Brands"], [`/brands/${slug}`, b.name]],
    after: `${ws.length || items.length ? "" : `<section class="sec"><div class="wrap narrow"><p class="lead">New ${esc(b.name)} pieces arrive often. <a href="/contact">Tell us the reference you want →</a></p></div></section>`}
${text ? `<section class="sec sec-ivory"><div class="wrap narrow prose">${md(text)}
<p>Looking for a ${esc(b.name)} reference that is not listed? <a href="/contact">Tell us the reference you want</a> and we reply with what we can find. ${esc(SITE.name)} is an independent dealer and is not affiliated with ${esc(b.name)}.</p></div></section>` : ""}
${brandGuidesBlock(slug, b.name)}` });
}

// ---------- product ----------
export function watch(cur: Cur, slug: string): Out | null {
  const w = BY_SLUG.get(slug);
  if (!w) return null;
  const por = toOrder(w), priced = por && !onRequest(w); // por: sourced to order (inquiry only); priced: with a stated price
  const rows: [string, string][] = [["Brand", w.brand], ["Model", w.model], ["Reference", w.ref], ...(toOrder(w)
    ? [["Condition", priced ? "Pre-owned, sourced to order" : "Pre-owned or new — ask for current availability"], ["Year, box & papers", "Stated on your quote for the exact piece offered"]] as [string, string][]
    : [["Year", w.cond === "new" ? `${w.year} (new)` : String(w.year)], ["Condition", w.cond === "new" ? "New, unworn" : `Pre-owned — ${w.grade}`], ["Box & papers", w.set]] as [string, string][]), ["Case", `${w.caseMm} mm, ${w.material}`], ["Movement", w.movement], ["Dial", w.dial], ["Bracelet / strap", w.bracelet], ["Water resistance", w.water], ...(w.power ? [["Power reserve", w.power] as [string, string]] : [])];
  const related = WATCHES.filter((x) => x.slug !== w.slug && !x.sold && x.brand === w.brand).concat(WATCHES.filter((x) => x.slug !== w.slug && !x.sold && x.brand !== w.brand && x.cond === w.cond)).slice(0, 4);
  const bs = brandSlug(w.brand);
  const crumb: [string, string][] = [["/brands", "Brands"], [`/brands/${bs}`, w.brand], [`/watch/${w.slug}`, `${w.model} ${w.ref}`]];
  const wa = shown(SITE.whatsapp);
  const ask = `Hello, I'm interested in the ${watchTitle(w)} (${SITE.url}/watch/${w.slug}).`;
  const ldPhotos = merchantPhotos(w), color = dialColor(w);
  const productLd = por ? null : {
    "@context": "https://schema.org", "@type": "Product", name: watchTitle(w), sku: w.slug, mpn: w.ref, brand: { "@type": "Brand", name: w.brand }, ...(ldPhotos.length ? { image: ldPhotos.map((p) => SITE.url + p) } : {}), // never an illustration or reference photo
    description: w.blurb, ...(color ? { color } : {}), material: w.material,
    offers: { "@type": "Offer", url: `${SITE.url}/watch/${w.slug}`, priceCurrency: "USD", price: w.price!, availability: w.sold ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      itemCondition: w.cond === "new" ? "https://schema.org/NewCondition" : "https://schema.org/UsedCondition", seller: { "@id": `${SITE.url}/#store` },
      shippingDetails: ["US", "CA"].map((addressCountry) => ({ "@type": "OfferShippingDetails", shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "USD" }, shippingDestination: { "@type": "DefinedRegion", addressCountry },
        deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2, unitCode: "DAY" }, transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2, unitCode: "DAY" } } })),
      hasMerchantReturnPolicy: { "@type": "MerchantReturnPolicy", applicableCountry: ["US", "CA"], returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: P.returnDays, returnMethod: "https://schema.org/ReturnByMail", returnFees: "https://schema.org/ReturnFeesCustomerResponsibility" } },
  };
  return {
    path: `/watch/${w.slug}`, ogType: "product", image: exactImg(w).endsWith(".svg") ? undefined : `${SITE.url}${exactImg(w)}`,
    title: productTitle(w),
    description: toOrder(w) ? w.meta : `${condLabel(w)} ${watchName(w)} ref. ${w.ref}${w.cond === "preowned" ? `, ${w.year}, ${w.grade?.toLowerCase()} condition` : ""}, ${w.set.toLowerCase()}. ${w.caseMm} mm ${w.material}. Authenticated, free insured shipping US & Canada.`,
    jsonLd: productLd ? [crumbLd(crumb), productLd] : [crumbLd(crumb)], // no Product markup without a real price/offer
    scriptData: { product: w.slug },
    body: `<section class="pdp"><div class="wrap">${crumbs(crumb)}<div class="pdp-in">
<div class="pdp-media" data-reveal="zoom"><div class="pdp-img${photoCount(w) ? " is-photo" : ""}"><img src="${img(w)}" alt="${esc(imgAlt(w))}" width="400" height="560" fetchpriority="high"></div>${morePhotos(watchTitle(w), photoCount(w), (n) => img(w, n))}<p class="small muted">${REF_NOTES[w.slug] ? esc(refCaption(w.slug)) : photoCount(w) ? "Photos show this model. Ask for photos or a live video of this exact watch before you buy." : "Illustration. Ask for real photos or a live video of this exact watch."}</p></div>
<div class="pdp-info"><p class="kicker"><a href="/brands/${bs}">${esc(w.brand)}</a> · ${condLabel(w)}</p><h1 class="h1 pdp-h">${esc(`${watchName(w)} ${w.ref}`)}</h1><p class="pdp-ref">Ref. ${esc(w.ref)} · ${toOrder(w) ? (priced ? "Pre-owned, sourced to order" : "Pre-owned or new — ask for current availability") : `${w.cond === "new" ? "New" : w.year} · ${esc(w.set)}`}</p>
<p class="pdp-price">${onRequest(w) ? "Price on request" : `${money(w.price)}${cur === "CAD" ? ` <small>${money(w.price, "CAD")}</small>` : ""}`}</p>
${onRequest(w) ? `<p class="pdp-ask">Sourced to order. Tell us the condition, year and set you want and we reply with current pieces, photos and a written price.</p><div class="pdp-cta"><a class="btn btn-gold" href="#enquire" data-enquire>Request price &amp; availability</a></div>` : toOrder(w) ? `<p class="pdp-ask">Sourced to order, not held in stock. The final price depends on the condition, year and set of the piece we find. We confirm it in writing, with photos, before you pay.</p><div class="pdp-cta"><a class="btn btn-gold" href="#enquire" data-enquire>Ask about availability</a></div>` : w.sold ? `<p class="sold-note">This watch has been sold. <a href="#enquire" data-enquire>Ask us to find another →</a></p>` : `<div class="pdp-cta"><button class="btn btn-gold" type="button" data-add="${w.slug}" data-go="1">Buy now</button><button class="btn btn-line" type="button" data-add="${w.slug}">Add to bag</button><a class="btn btn-line pdp-enq" href="#enquire" data-enquire>Enquire about this watch</a></div>`}
<p class="pdp-ask">${wa ? `<a href="https://wa.me/${wa.replace(/\D/g, "")}?text=${encodeURIComponent(ask)}">Ask on WhatsApp</a> · ` : ""}<a href="mailto:${SITE.email}?subject=${encodeURIComponent(watchTitle(w))}&amp;body=${encodeURIComponent(ask)}">Ask by email</a> · <a href="/contact">Request a live video</a></p>
<ul class="pdp-trust"><li>Authenticity guaranteed — full refund if ever shown not genuine</li><li>${esc(P.shipping[0]!.toUpperCase() + P.shipping.slice(1))}</li><li>${P.returnDays}-day returns · ${esc(w.cond === "new" ? P.warrantyNew : w.cond === "preowned" || priced ? P.warrantyPreowned : `new: ${P.warrantyNew}; pre-owned: ${P.warrantyPreowned}`)}</li><li>Pay by crypto (BTC, ETH, USDT, USDC) or bank wire</li></ul>
${w.blurb.split("\n\n").map((t) => `<p class="pdp-blurb">${esc(t)}</p>`).join("")}
<table class="specs"><tbody>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
${w.checks?.length ? `<h2 class="h3 pdp-checks-h">What to check on a ${esc(w.ref)}</h2><ul class="pdp-checks">${w.checks.map((c) => `<li>${esc(c)}</li>`).join("")}</ul><p class="pdp-checks-more">${w.brand === "Rolex" ? `More in our <a href="/guides/how-to-tell-if-a-rolex-is-real">Rolex authentication checklist</a>.` : `How we check every watch: <a href="/authenticity">our authentication process</a>.`}</p>` : ""}
<h2 class="h3 pdp-checks-h">How your watch is checked</h2><ul class="pdp-checks"><li>Reference and serial compared with the papers, where available.</li><li>Case, dial and hands checked under magnification.</li><li>Movement identified and timed, and the watch pressure-tested before shipping.</li></ul><p class="pdp-checks-more"><a href="/authenticity">Our authentication process</a> · <a href="/returns">Returns and warranty</a></p>
<p class="pdp-checks-more">Read next: ${readNext(w.guides, bs).map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join(" · ")}</p>
<p class="pdp-checks-more">More ${esc(w.brand)}: <a href="/brands/${bs}">all ${esc(w.brand)} watches</a> · <a href="/watches">all watches</a></p>
</div></div></div></section>
${enquiryForm(w.sold ? "Ask us to find another" : priced ? "Ask about availability" : por ? "Request price & availability" : "Enquire about this watch", enquiryText(w.slug), por || w.sold ? "Find a reference for me" : "A watch on the site")}
${related.length ? `<section class="sec"><div class="wrap"><div class="sec-h"><h2 class="h2">You may also like</h2></div><div class="grid" data-stagger>${related.map((x) => card(x, cur)).join("")}</div></div></section>` : ""}
${mobileBar(w.sold ? `<a class="btn btn-gold" href="#enquire" data-enquire>Ask us to find another</a>` : por ? `<a class="btn btn-gold" href="#enquire" data-enquire>${priced ? "Ask about availability" : "Request price &amp; availability"}</a>` : `<a class="btn btn-line" href="#enquire" data-enquire>Enquire</a><button class="btn btn-gold" type="button" data-add="${w.slug}">Add to bag</button>`)}`,
  };
}

/** Prefilled text for an enquiry about a watch or restored item (inline form on product pages and /contact?watch=). */
function enquiryText(slug: string | null | undefined) {
  const pw = slug ? BY_SLUG.get(slug) : undefined, pi = slug ? ITEM_BY_SLUG.get(slug) : undefined;
  if (pw) return pw.sold ? `I saw the ${watchTitle(pw)} (${SITE.url}/watch/${pw.slug}) has been sold. Please let me know if you can find a similar one.` : `I'm interested in the ${watchTitle(pw)} (${SITE.url}/watch/${pw.slug}). Please let me know current availability, condition options and price.`;
  if (pi) return `I'm interested in the ${itemName(pi)} (${SITE.url}${itemPath(pi)}). Please confirm availability and ${pi.ask}.`;
  return "";
}
/** Inline enquiry form on product pages. Posts to /api/contact like the contact page, so app.js sends the same generate_lead event. */
const enquiryForm = (h: string, text: string, topic: string) => `<section class="sec sec-tight" id="enquire"><div class="wrap narrow"><form class="co-form card-form" data-form="/api/contact" novalidate><h2 class="h3">${esc(h)}</h2>
<p class="small muted">Ask for photos, a live video, condition or price. We reply by email within one business day.</p>
<div class="row2"><label>Name<input name="name" required autocomplete="name" maxlength="120"></label><label>Email<input name="email" type="email" required autocomplete="email" maxlength="200"></label></div>
<label>Phone (optional)<input name="phone" type="tel" autocomplete="tel" maxlength="40"></label>
<label>Message<textarea name="message" rows="4" required maxlength="3000">${esc(text)}</textarea></label>
<input type="hidden" name="topic" value="${esc(topic)}">
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<p class="form-err" data-err role="alert" hidden></p><p class="form-ok" data-ok hidden>Thank you. We reply within one business day.</p>
<button class="btn btn-gold btn-wide" type="submit">Send enquiry</button></form></div></section>`;
/** Compact sticky CTA bar, phones only (see .mbar in styles.css). */
const mobileBar = (inner: string) => `<div class="mbar" data-mbar>${inner}</div>`;

// ---------- restored items (src/items.ts): priced, sold by inquiry ----------
export function itemsPage(cur: Cur, kind: Exclude<ItemKind, "watch">): Out {
  const p = ITEM_PAGES[kind], items = ITEMS.filter((i) => i.kind === kind), crumb: [string, string][] = [[`/${kind}`, p.label]];
  const others = (Object.keys(ITEM_PAGES) as (keyof typeof ITEM_PAGES)[]).filter((k) => k !== kind);
  return {
    path: `/${kind}`, title: p.title, description: p.desc,
    jsonLd: [crumbLd(crumb), { "@context": "https://schema.org", "@type": "ItemList", itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, url: SITE.url + itemPath(i), name: itemName(i) })) }],
    body: `<section class="page-hd"><div class="wrap">${crumbs(crumb)}<p class="kicker">Beyond watches</p><h1 class="h1" data-split>${esc(p.h1)}</h1><p class="lead">${esc(p.intro)} Ask us for photos and details of any piece.</p></div></section>
<section class="sec sec-tight"><div class="wrap"><div class="grid">${items.map((i) => itemCard(i, cur)).join("")}</div><p>${others.map((k) => `<a class="more" href="/${k}">${esc(ITEM_PAGES[k].label)} →</a>`).join(" &nbsp; ")} &nbsp; <a class="more" href="/watches">All watches →</a></p></div></section>`,
  };
}
export function item(cur: Cur, slug: string, watchUrl: boolean): Out | null {
  const i = ITEM_BY_SLUG.get(slug);
  if (!i || (i.kind === "watch") !== watchUrl) return null;
  const name = itemName(i), bs = itemBrandSlug(i), photos = itemPhotos(i), svg = !photos;
  const crumb: [string, string][] = i.kind === "watch" ? [["/brands", "Brands"], [`/brands/${bs}`, i.brand!], [itemPath(i), i.name]] : [[`/${i.kind}`, ITEM_PAGES[i.kind].label], [itemPath(i), i.name]];
  const related = ITEMS.filter((x) => x.kind === i.kind && x.slug !== i.slug && !x.sold).slice(0, 4);
  const up = crumb[crumb.length - 2]!;
  return {
    path: itemPath(i), ogType: "product", image: svg || REF_NOTES[i.slug] ? undefined : SITE.url + itemImg(i),
    title: name, description: `${name} for ${money(i.price)}, for buyers in the US and Canada. Ask us to confirm ${i.ask} before you order.`,
    jsonLd: [crumbLd(crumb)], // no Product markup until condition and availability are confirmed
    body: `<section class="pdp"><div class="wrap">${crumbs(crumb)}<div class="pdp-in">
<div class="pdp-media" data-reveal="zoom"><div class="pdp-img${svg ? "" : " is-photo"}"><img src="${itemImg(i)}" alt="${esc(itemAlt(i))}" width="400" height="560" fetchpriority="high"></div>${morePhotos(name, photos, (n) => itemImg(i, n))}${svg ? `<p class="small muted">Illustration, not a photo. Ask for real photos of this piece.</p>` : `<p class="small muted">${REF_NOTES[i.slug] ? esc(refCaption(i.slug)) : "Versions differ. Ask us to confirm the exact piece and what is included before you order."}</p>`}</div>
<div class="pdp-info"><p class="kicker"><a href="${up[0]}">${esc(up[1])}</a> · ${esc(i.type)}</p><h1 class="h1 pdp-h">${esc(name)}</h1>
<p class="pdp-price">${money(i.price)}${cur === "CAD" ? ` <small>${money(i.price, "CAD")}</small>` : ""}</p>
${i.sold ? `<p class="sold-note">This piece has been sold. <a href="/contact">Ask us to find another →</a></p>` : `<p class="pdp-ask">Before you order, ask us to confirm ${esc(i.ask)}.</p><div class="pdp-cta"><a class="btn btn-gold" href="#enquire" data-enquire>Ask about this piece</a></div>`}
<ul class="pdp-trust">${i.kind === "watch" ? `<li>Authenticity guaranteed — full refund if ever shown not genuine</li>` : ""}<li>For buyers in the US and Canada</li><li>Pay by crypto (BTC, ETH, USDT, USDC) or bank wire</li></ul>
<p class="pdp-blurb">${esc(i.blurb)}</p>${i.kind === "watch" ? `<p class="pdp-checks-more">Read next: ${readNext(i.guides, bs).map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join(" · ")}</p><p class="pdp-checks-more">More ${esc(i.brand!)}: <a href="/brands/${bs}">all ${esc(i.brand!)} watches</a> · <a href="/watches">all watches</a> · <a href="/authenticity">how we authenticate</a></p>` : i.guides?.length ? `<p class="pdp-checks-more">Read next: ${i.guides.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join(" · ")}</p>` : ""}</div></div></div></section>
${i.sold ? "" : enquiryForm("Ask about this piece", enquiryText(i.slug), "A watch on the site")}
${related.length ? `<section class="sec"><div class="wrap"><div class="sec-h"><h2 class="h2">You may also like</h2></div><div class="grid" data-stagger>${related.map((x) => itemCard(x, cur)).join("")}</div></div></section>` : ""}
${i.sold ? "" : mobileBar(`<a class="btn btn-gold" href="#enquire" data-enquire>Ask about this piece</a>`)}`,
  };
}

// ---------- bag / checkout ----------
export function bag(): Out {
  const opts = (list: string[]) => list.map((s) => `<option>${s}</option>`).join("");
  return {
    path: "/bag", noindex: true, title: "Your bag", description: "Your shopping bag and secure checkout.",
    scriptData: { catalog: Object.fromEntries(WATCHES.filter(purchasable).map((w) => [w.slug, { n: watchName(w), r: w.ref, p: w.price, i: exactImg(w), c: condLabel(w), y: w.year, s: w.sold ? 1 : 0 }])), us: US_STATES, ca: CA_PROV },
    body: `<section class="page-hd"><div class="wrap"><p class="kicker">Checkout</p><h1 class="h1">Your bag</h1></div></section>
<section class="sec sec-tight"><div class="wrap co">
<div class="co-bag"><div data-bag><p class="muted">Loading…</p></div></div>
<form class="co-form" data-checkout novalidate>
<h2 class="h3">1. Your details</h2>
<div class="row2"><label>Full name<input name="fullName" required autocomplete="name" maxlength="120"></label><label>Email<input name="email" type="email" required autocomplete="email" maxlength="200"></label></div>
<label>Phone / WhatsApp<input name="phone" type="tel" required autocomplete="tel" maxlength="40"></label>
<h2 class="h3">2. Delivery address</h2>
<div class="row2"><label>Country<select name="country" required data-country><option value="US">United States</option><option value="CA">Canada</option></select></label><label><span data-region-label>State</span><select name="region" required data-region><option value="">Choose…</option>${opts(US_STATES)}</select></label></div>
<label>Street address<input name="address" required autocomplete="street-address" maxlength="300"></label>
<div class="row2"><label>City<input name="city" required autocomplete="address-level2" maxlength="100"></label><label><span data-postal-label>ZIP code</span><input name="postal" required autocomplete="postal-code" maxlength="12"></label></div>
<p class="small muted">We ship to street addresses only — no P.O. boxes or freight forwarders. Adult signature required.</p>
<h2 class="h3">3. Payment method</h2>
<div class="paylist">${PAY.map((m, i) => `<label class="pay"><input type="radio" name="payment" value="${m}"${i === 0 ? " checked" : ""}><span><b>${esc(PAY_LABEL[m])}</b><small>${esc(PAY_NOTE[m])}</small></span></label>`).join("")}</div>
<p class="small muted">We email the payment details for your order after checkout. ${esc(holdNote())}</p>
<label>Notes (optional)<textarea name="notes" rows="3" maxlength="2000" placeholder="Engraving questions, delivery instructions, trade-in…"></textarea></label>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="check"><input type="checkbox" name="agree" required><span>I agree to the <a href="/terms" target="_blank">terms of sale</a>, <a href="/returns" target="_blank">returns policy</a> and <a href="/privacy" target="_blank">privacy policy</a>.</span></label>
<p class="form-err" data-err role="alert" hidden></p>
<button class="btn btn-gold btn-wide" type="submit" data-submit>Place order</button>
<p class="small muted">Prices in US dollars. Nothing is charged now — you pay after we confirm the watch is reserved.</p>
</form></div></section>`,
  };
}
export function thanks(n: string): Out {
  return {
    path: "/thanks", noindex: true, title: "Thank you — order received", description: "Your order has been received.",
    body: `<section class="page-hd center"><div class="wrap narrow"><p class="kicker">Order ${esc(n)}</p><h1 class="h1">Thank you. Your watch is reserved.</h1>
<p class="lead">We've emailed your order confirmation${n ? ` (${esc(n)})` : ""}. Your payment details come by email from ${esc(SITE.email)}, within one business day at the latest. ${esc(holdNote())} Please put your order number in the payment reference.</p>
<p class="lead"><b>Estimated delivery:</b> ${esc(DELIVERY_ESTIMATE)}</p>
<p class="lead">Only pay to the details in the email from ${esc(SITE.email)}. We never change payment details by phone or text.</p>
<p><a class="btn btn-line" href="/watches">Continue browsing</a></p></div></section>`,
  };
}

// ---------- wholesale ----------
// PROVISIONAL trade terms (Beltus, 2026-12-10: client hasn't given real terms yet; "assume what is okay, we will edit").
// Assumptions are listed in project memory (site-registry). Replace with the client's terms when they arrive.
const TRADE_TERMS = `- **Who can open one:** registered businesses in the US or Canada that sell watches or jewelry, such as dealers, jewelers, pawn and pre-owned stores and established online resellers.
- **What we ask for:** your business name and address, a contact person, a US state resale certificate or a Canadian business number, and a government photo ID for the account holder. Trade orders ship to the registered business address.
- **Pricing:** trade prices are quoted on the current stock list, per piece or per lot. Stock moves quickly, so quotes are confirmed again when you place the order.
- **Payment:** in full and in advance, by bank wire or in USDT/USDC, against a trade invoice in US dollars. Pieces are held for you while payment arrives.
- **Delivery:** insured for full value until signed for, with the same authentication and full-refund authenticity guarantee as every watch we sell.
- **Returns:** return terms for each trade order are stated on the trade invoice before you pay.`;
export function wholesale(): Out {
  const items: [string, string][] = [
    ["Who can apply?", "Registered watch dealers, jewelers, pawn and pre-owned stores and established online resellers in the US and Canada."],
    ["What is the minimum order?", `${P.wholesaleMinUnits} pieces per order, any mix of brands and conditions.`],
    ["Which brands are available?", `Mainly Rolex, Omega, Tudor, Cartier, TAG Heuer, Breitling and IWC, with Patek Philippe and Audemars Piguet on request. Stock changes weekly; we send a current list after your request.`],
    ["How do I pay?", "By bank wire or in USDT/USDC. Trade invoices are issued in US dollars."],
    ["Do you need a resale certificate?", "US buyers: please include your state resale certificate number so we can document a sale for resale. Canadian buyers: include your business number."],
    ["How are trade pieces authenticated?", "The same way as every watch we sell: each piece is checked by a watchmaker (case, dial, hands, movement, serial and reference) and pressure-tested before it ships, and carries our full-refund authenticity guarantee."],
    ["How are wholesale orders shipped?", `Every watch ships ${P.shipping}, insured for its full value until signed for. Canadian orders travel with a commercial invoice showing the true value and country of manufacture.`],
    ["How quickly do you reply?", "We reply to trade requests with current stock and trade pricing within one business day."],
  ];
  return {
    path: "/wholesale", title: "Wholesale Rolex & Luxury Watches for Dealers — US & Canada",
    description: `Trade supply of authenticated new and pre-owned luxury watches for dealers, jewelers and resellers in the US and Canada. From ${P.wholesaleMinUnits} pieces. Request current stock and trade pricing.`,
    jsonLd: [crumbLd([["/wholesale", "Wholesale"]]), faqLd(items)],
    body: `<section class="page-hd"><div class="wrap">${crumbs([["/wholesale", "Wholesale"]])}<p class="kicker">Trade</p><h1 class="h1" data-split>Wholesale watches for dealers</h1>
<p class="lead">Authenticated new and pre-owned luxury watches by the piece or by the lot, for dealers, jewelers and resellers across the US and Canada.</p></div></section>
<section class="sec sec-tight"><div class="wrap split">
<div><ol class="steps" data-stagger><li><b>Tell us what you need</b><span>Brands, references, condition, quantity and budget.</span></li><li><b>Receive the stock list</b><span>Current pieces with references, years, condition and trade prices.</span></li><li><b>Confirm and pay</b><span>Trade invoice in USD, paid by wire or stablecoin.</span></li><li><b>Insured delivery</b><span>Each watch authenticated and shipped overnight, insured, signed for.</span></li></ol>
<h2 class="h3">How a dealer account works</h2>
${md(TRADE_TERMS)}
${faqHtml(items)}
<p class="pdp-checks-more">New to sourcing wholesale? Read our guide: <a href="/guides/how-to-buy-luxury-watches-wholesale">how to buy luxury watches wholesale</a>. Need the paperwork? See <a href="/guides/resale-certificate-for-watch-dealers">resale certificates for watch dealers</a>. Canadian dealers: see <a href="/guides/canada-watch-import-duty-and-sales-tax-by-province">import duty and sales tax by province</a>.</p></div>
<form class="co-form card-form" data-form="/api/wholesale" novalidate><h2 class="h3">Request trade stock</h2>
<div class="row2"><label>Contact name<input name="name" required autocomplete="name" maxlength="120"></label><label>Email<input name="email" type="email" required autocomplete="email" maxlength="200"></label></div>
<label>Brands and references wanted<textarea name="brands" rows="3" required maxlength="1500" placeholder="e.g. Rolex Submariner 126610LN ×3, Omega Speedmaster ×5, Tudor BB58…"></textarea></label>
<fieldset class="opt"><legend>Optional details</legend>
<div class="row2"><label>Company<input name="company" autocomplete="organization" maxlength="160"></label><label>Phone / WhatsApp<input name="phone" type="tel" autocomplete="tel" maxlength="40"></label></div>
<div class="row2"><label>Country<select name="country"><option value="US">United States</option><option value="CA">Canada</option></select></label><label>Business type<select name="bizType"><option value="dealer">Watch dealer</option><option value="jeweler">Jeweler</option><option value="pawn">Pawn / pre-owned store</option><option value="online">Online reseller</option><option value="other">Other</option></select></label></div>
<label>Resale certificate / business number<input name="taxId" maxlength="60"></label>
<div class="row2"><label>Condition<select name="cond"><option value="both">New &amp; pre-owned</option><option value="new">New only</option><option value="preowned">Pre-owned only</option></select></label><label>Pieces per order<select name="qty"><option>${P.wholesaleMinUnits}–10</option><option>11–25</option><option>26–50</option><option>50+</option></select></label></div>
<label>Budget per order (USD)<select name="budget"><option>Under $25,000</option><option>$25,000–$100,000</option><option>$100,000–$250,000</option><option>Over $250,000</option></select></label>
<label>Anything else<textarea name="message" rows="3" maxlength="2000"></textarea></label>
</fieldset>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<p class="form-err" data-err role="alert" hidden></p><p class="form-ok" data-ok hidden>Thank you — your request is in. We reply with current stock and trade pricing within one business day.</p>
<button class="btn btn-gold btn-wide" type="submit">Send request</button></form>
</div></section>`,
  };
}

// ---------- info pages ----------
function info(path: string, title: string, h1: string, kicker: string, desc: string, body: string, extraLd: object[] = []): Out {
  const crumb: [string, string][] = [[path, h1]];
  return { path, title, description: desc, jsonLd: [crumbLd(crumb), ...extraLd],
    body: `<section class="page-hd"><div class="wrap narrow">${crumbs(crumb)}<p class="kicker">${esc(kicker)}</p><h1 class="h1" data-split>${esc(h1)}</h1></div></section><section class="sec sec-tight"><div class="wrap narrow prose">${body}</div></section>` };
}
export const authenticity = () => info("/authenticity", "Authenticity Guarantee — How We Check Every Watch", "Authenticity guarantee", "Our promise", "How Aurelium Watches authenticates every new and pre-owned watch: reference and serial, dial, movement and water resistance — with a full-refund guarantee.", md(POLICIES.authenticity));
export const shipping = () => info("/shipping", "Free Insured Shipping — USA & Canada", "Shipping & insurance", "Delivery", "Free, fully insured overnight shipping with adult signature for every watch, to all US states and every Canadian province.", md(POLICIES.shipping));
export const returns = () => info("/returns", "Returns & Warranty", "Returns & warranty", "Peace of mind", `${P.returnDays}-day returns on unworn watches, and a 12-month warranty on every pre-owned watch. How returns, refunds and warranty work at Aurelium Watches.`, md(POLICIES.returns));
export const howToPay = () => info("/how-to-pay", "How to Pay — Crypto (BTC, ETH, USDT, USDC) or Bank Wire", "How to pay", "Payment", "Pay for your watch with Bitcoin, Ethereum, USDT, USDC or bank wire. How checkout, payment details and reservation work, and how to pay safely.", md(POLICIES.payment));
export const terms = () => ({ ...info("/terms", "Terms of Sale", "Terms of sale", "Legal", "Terms of sale for watches bought from Aurelium Watches: prices, payment, ownership, shipping, returns and trademarks.", md(POLICIES.terms)), noindex: true });
export const privacy = () => ({ ...info("/privacy", "Privacy Policy", "Privacy", "Legal", "How Aurelium Watches collects, uses and protects your personal information.", md(POLICIES.privacy)), noindex: true });
export const faq = () => info("/faq", "FAQ — Buying a Luxury Watch From Aurelium", "Frequently asked questions", "Help", "Answers about authenticity, payment by crypto or wire, insured shipping to the US and Canada, returns, warranty, trade-ins and wholesale.", faqHtml(FAQ), [faqLd(FAQ)]);
export const about = () => info("/about", "About Aurelium Watches", "About us", "Who we are", "Aurelium Watches is an independent dealer of authenticated new and pre-owned luxury watches, serving collectors and the trade across the US and Canada.",
  md(`${SITE.name} is an independent dealer of new and pre-owned luxury watches, serving collectors and the trade across the United States and Canada.

## What we believe
- **Every watch checked.** Nothing is listed until a watchmaker has opened, timed and pressure-tested it. See [how we authenticate](/authenticity).
- **Plain descriptions.** Year, condition grade and exactly what comes in the box — written on every listing.
- **Delivered safely.** Free insured overnight delivery with signature, to the US and Canada.

## Buy, sell and trade
We buy watches and take trade-ins, source specific references on request and supply dealers through our [wholesale program](/wholesale).

## Contact
${companyName()} · ${[shown(SITE.address1), shown(SITE.address2)].filter(Boolean).join(", ") || "United States"} · [${SITE.email}](mailto:${SITE.email})`));
export function canada(cur: Cur): Out {
  return info("/canada", "Luxury Watches Shipped to Canada — Insured, All Provinces", "Shipping luxury watches to Canada", "Canada", "Buy authenticated Rolex, Omega, Cartier and more from Aurelium Watches with free insured delivery to every Canadian province. Customs, GST/HST and payment explained.",
    md(`Aurelium Watches ships to every Canadian province and territory — free, fully insured, with adult signature. Prices on the site show an approximate Canadian-dollar figure${cur === "CAD" ? " (you're seeing it now)" : ""}; orders are charged in US dollars.

## Customs, duty and GST/HST
Every parcel goes with a commercial invoice showing the true value and the country of manufacture. GST or HST, and any duty that applies, is collected by the carrier at delivery. Read our guide: [buying a luxury watch from the US in Canada](/guides/buying-a-luxury-watch-from-the-us-in-canada).

### Who pays duty and tax, and how much?
You do, as the importer. The courier clears the watch through the Canada Border Services Agency (CBSA), pays the duty and tax at the border and collects them from you, together with its brokerage fee, before or at delivery.
- **Duty:** the 2026 Canadian tariff lists a 5% Most-Favoured-Nation rate on wrist watches. CUSMA removes duty only on goods that originate in Canada, the US or Mexico, so a Swiss-made watch shipped from the US is not duty-free just because it ships from the US.
- **Sales tax:** 5% GST everywhere, or HST in Ontario (13%), Nova Scotia (14%), New Brunswick, Newfoundland and Labrador and Prince Edward Island (15%). British Columbia, Manitoba, Saskatchewan and Quebec add their own provincial tax.

### Guides for your province
[Ontario](/guides/buying-a-luxury-watch-in-ontario) · [Quebec](/guides/buying-a-luxury-watch-in-quebec) · [British Columbia](/guides/buying-a-luxury-watch-in-british-columbia) · [Alberta](/guides/buying-a-luxury-watch-in-alberta) · [Manitoba and Saskatchewan](/guides/buying-a-luxury-watch-in-manitoba-and-saskatchewan) · [Atlantic Canada](/guides/buying-a-luxury-watch-in-atlantic-canada) · [Yukon, NWT and Nunavut](/guides/buying-a-luxury-watch-in-the-canadian-territories)

Comparing a Canadian dealer, a private seller and a US dealer? Read [how to buy a pre-owned watch in Canada](/guides/how-to-buy-a-pre-owned-watch-in-canada).

See every province in [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province). CBSA has the final word on classification and rates.

## Paying from Canada
Pay with Bitcoin, Ethereum, USDT, USDC, or an international bank wire in US dollars. See [how to pay](/how-to-pay).

## Returns
Our ${P.returnDays}-day [returns policy](/returns) applies to Canadian orders.

[Shop pre-owned](/pre-owned) · [Shop new](/new) · [Wholesale for Canadian dealers](/wholesale)`));
}
export function contact(watchSlug?: string | null): Out {
  const pw = watchSlug ? BY_SLUG.get(watchSlug) : undefined, pi = watchSlug ? ITEM_BY_SLUG.get(watchSlug) : undefined;
  const pre = enquiryText(watchSlug);
  const phone = shown(SITE.phone), wa = shown(SITE.whatsapp);
  return {
    path: "/contact", title: "Contact Aurelium Watches", description: `Questions about a watch, a live video request, selling or trading in your watch, or sourcing a reference? Contact Aurelium Watches by email${phone ? " or phone" : ""}${wa ? " or WhatsApp" : ""}.`,
    jsonLd: [crumbLd([["/contact", "Contact"]])],
    body: `<section class="page-hd"><div class="wrap">${crumbs([["/contact", "Contact"]])}<p class="kicker">Contact</p><h1 class="h1" data-split>Talk to a watch specialist</h1></div></section>
<section class="sec sec-tight"><div class="wrap split${pre ? " form-first" : ""}">
<div class="prose"><p class="lead">Ask about a watch, request a live video, sell or trade in a watch, or ask us to find a reference.</p>
<p><b>Email</b><br><a href="mailto:${SITE.email}">${SITE.email}</a></p>${phone ? `<p><b>Phone</b><br><a href="tel:${phone.replace(/[^\d+]/g, "")}">${esc(phone)}</a></p>` : ""}${wa ? `<p><b>WhatsApp</b><br><a href="https://wa.me/${wa.replace(/\D/g, "")}">${esc(wa)}</a></p>` : ""}
<p><b>Hours</b><br>${esc(SITE.hours)}</p>${[shown(SITE.address1), shown(SITE.address2)].filter(Boolean).length ? `<p><b>Office</b><br>${[shown(SITE.address1), shown(SITE.address2)].filter(Boolean).map(esc).join("<br>")}<br><span class="small muted">Viewing by appointment only.</span></p>` : ""}</div>
<form class="co-form card-form" data-form="/api/contact" novalidate><h2 class="h3">Send a message</h2>
<div class="row2"><label>Name<input name="name" required autocomplete="name" maxlength="120"></label><label>Email<input name="email" type="email" required autocomplete="email" maxlength="200"></label></div>
<div class="row2"><label>Phone (optional)<input name="phone" type="tel" autocomplete="tel" maxlength="40"></label><label>Topic<select name="topic"><option${pw && !toOrder(pw) ? " selected" : ""}>A watch on the site</option><option>Live video request</option><option>Sell or trade in my watch</option><option${pw && toOrder(pw) ? " selected" : ""}>Find a reference for me</option><option>Order or payment</option><option>Other</option></select></label></div>
<label>Message<textarea name="message" rows="5" required maxlength="3000">${esc(pre)}</textarea></label>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<p class="form-err" data-err role="alert" hidden></p><p class="form-ok" data-ok hidden>Thank you — we reply within one business day.</p>
<button class="btn btn-gold btn-wide" type="submit">Send message</button></form></div></section>`,
  };
}

// ---------- guides ----------
export function guides(): Out {
  return {
    path: "/guides", title: "Watch Buying Guides — Authenticity, Crypto, Canada", description: "Practical guides for buying a new or pre-owned luxury watch: how to spot a fake, box and papers, paying with crypto and buying from Canada.",
    jsonLd: [crumbLd([["/guides", "Guides"]])],
    body: `<section class="page-hd"><div class="wrap">${crumbs([["/guides", "Guides"]])}<p class="kicker">Guides</p><h1 class="h1" data-split>Watch buying guides</h1></div></section>
<section class="sec sec-tight"><div class="wrap guides" data-stagger>${[...GUIDES].reverse().map(guideCard).join("")}</div></section>`,
  };
}
const TRADE_GUIDES = new Set(["how-to-buy-luxury-watches-wholesale", "resale-certificate-for-watch-dealers"]);
/** Inquiry form under every buyer guide. The topic names the guide, so the sales email shows which article brought the lead. */
const guideAsk = (slug: string) => `<section class="sec sec-tight" id="ask"><div class="wrap narrow"><form class="co-form card-form" data-form="/api/contact" novalidate><h2 class="h3">Ask us about a piece</h2>
<p class="small muted">Tell us what you are looking for. We reply by email within one business day.</p>
<div class="row2"><label>Name<input name="name" required autocomplete="name" maxlength="120"></label><label>Email<input name="email" type="email" required autocomplete="email" maxlength="200"></label></div>
<label>What are you looking for?<textarea name="message" rows="4" required maxlength="3000" placeholder="Model or reference, budget, and your state or province"></textarea></label>
<input type="hidden" name="topic" value="${esc(`Guide: ${slug}`.slice(0, 60))}">
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<p class="form-err" data-err role="alert" hidden></p><p class="form-ok" data-ok hidden>Thank you. We reply within one business day.</p>
<button class="btn btn-gold btn-wide" type="submit">Send</button></form></div></section>`;
const tradeAsk = `<section class="sec sec-tight" id="ask"><div class="wrap narrow"><div class="card-form"><h2 class="h3">Buying for your business?</h2><p>Tell us the references, condition and quantity you need. We reply with current stock and trade pricing within one business day.</p><p><a class="btn btn-gold" href="/wholesale">Request trade stock</a></p></div></div></section>`;
export function guide(slug: string): Out | null {
  const g = GUIDE_BY_SLUG.get(slug);
  if (!g) return null;
  const crumb: [string, string][] = [["/guides", "Guides"], [`/guides/${g.slug}`, g.title]];
  const others = relatedGuides(g, 3), gb = guideBrands(g);
  const gw = gb.flatMap((b) => WATCHES.filter((w) => brandSlug(w.brand) === b.slug && !w.sold));
  const shown4 = [...gw, ...feat().filter((w) => !gw.includes(w))].slice(0, 4);
  const trade = TRADE_GUIDES.has(g.slug);
  return {
    path: `/guides/${g.slug}`, ogType: "article", title: g.title, description: g.description,
    jsonLd: [crumbLd(crumb), { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, datePublished: g.published, dateModified: g.updated ?? g.published, author: { "@type": "Organization", name: SITE.name }, publisher: { "@id": `${SITE.url}/#store` }, mainEntityOfPage: `${SITE.url}/guides/${g.slug}` }, ...(g.faq?.length ? [faqLd(g.faq)] : [])],
    body: `<article><section class="page-hd"><div class="wrap narrow">${crumbs(crumb)}<p class="kicker">Guide · <time datetime="${g.updated ?? g.published}">${new Date(g.updated ?? g.published).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time></p><h1 class="h1">${esc(g.title)}</h1><p class="lead">${esc(g.description)}</p><p><a class="more" href="#ask">${trade ? "Request trade stock" : "Ask us about a watch"} ↓</a></p></div></section>
<section class="sec sec-tight"><div class="wrap narrow prose">${md(g.body)}${g.faq?.length ? `<h2>Frequently asked questions</h2>${faqHtml(g.faq)}` : ""}</div></section></article>
${trade ? tradeAsk : guideAsk(g.slug)}
<section class="sec sec-ink2"><div class="wrap"><div class="sec-h"><h2 class="h2">From the collection</h2><a class="more" href="/watches">All watches →</a></div><div class="grid" data-stagger>${shown4.map((w) => card(w, "USD")).join("")}</div>
<p class="link-row">Shop: ${gb.map((b) => `<a href="/brands/${b.slug}">${esc(b.name)} watches</a> · `).join("")}<a href="/watches">All watches</a> · <a href="/pre-owned">Pre-owned</a> · <a href="/new">New</a> · <a href="/brands">All brands</a> · <a href="/authenticity">How we authenticate</a></p></div></section>
<section class="sec"><div class="wrap"><div class="sec-h"><h2 class="h2">More guides</h2></div><div class="guides">${others.map(guideCard).join("")}</div></div></section>`,
  };
}

export const notFound = (): Out => ({
  path: "/404", noindex: true, title: "Page not found", description: "This page could not be found.",
  body: `<section class="page-hd center"><div class="wrap narrow"><p class="kicker">404</p><h1 class="h1">This page has stopped ticking.</h1><p class="lead">The watch may have been sold or the link has changed.</p><p><a class="btn btn-gold" href="/watches">See all watches</a></p></div></section>`,
});
