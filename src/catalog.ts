// SAMPLE LISTINGS — replace with real stock before launch (README → "Replace the sample watches").
// Images are generated illustrations (/img/w/<slug>.svg) until real photos are added in public/photos/<slug>-1.webp etc.

import { TOP_SELLERS } from "./top-sellers";

export type Shape = "round" | "octagon" | "square" | "rect" | "cushion";
export type Bezel = "plain" | "fluted" | "dive" | "bicolor" | "tachy" | "octagon";
export type Strap = "oyster" | "jubilee" | "integrated" | "rubber" | "leather" | "mesh";
export type Look = {
  shape: Shape; metal: "steel" | "yellow" | "rose" | "white" | "twotone" | "bronze";
  gold?: "yellow"; // two-tone in yellow gold (default rose)
  dial: string; bezel: Bezel; bezelColor?: string; bezelColor2?: string; strap: Strap; strapColor?: string;
  subdials?: 0 | 2 | 3; date?: boolean; hands?: "sword" | "mercedes" | "dauphine" | "leaf"; accent?: string;
};
export type Condition = "new" | "preowned";
type WatchBase = {
  slug: string; brand: string; model: string; ref: string;
  caseMm: number; material: string; movement: string; dial: string; bracelet: string; water: string; power?: string;
  blurb: string; look: Look; featured?: boolean; sold?: boolean;
  checks?: string[]; // reference-level "what to check" points shown on the product page (facts about the reference, not the sample piece)
  guides?: [string, string][]; // optional [href, label] links to related guides, shown on the product page
};
/** A listed piece with a known price: can be added to the bag and bought. */
export type StockWatch = WatchBase & {
  cond: Condition; year: number; grade?: "Unworn" | "Excellent" | "Very good"; set: "Box & papers" | "Papers only" | "Watch only";
  price: number; // USD
  priceOnRequest?: false;
};
/** A reference we source to order: no price, year or set until quoted. Never purchasable online — the page routes to an inquiry. */
export type OrderWatch = WatchBase & {
  cond: "order"; priceOnRequest: true; price?: undefined; year?: undefined; grade?: undefined; set?: undefined;
  title?: string; // optional custom <title> (≤ 65 chars)
  meta: string; // meta description (140–160 chars)
};
/** A reference we source to order at a stated pre-owned price (src/top-sellers.ts). Sold by inquiry: no year, set or stock claim, never in the bag. */
export type PricedOrderWatch = WatchBase & {
  cond: "order"; priceOnRequest?: false; price: number; year?: undefined; grade?: undefined; set?: undefined;
  title?: string; meta: string; // as on OrderWatch
};
export type Watch = StockWatch | OrderWatch | PricedOrderWatch;
export const onRequest = (w: Watch): w is OrderWatch => w.priceOnRequest === true;
/** Sourced to order, with or without a stated price: routes to an inquiry. */
export const toOrder = (w: Watch): w is OrderWatch | PricedOrderWatch => w.cond === "order";
/** True only for listed, unsold watches with a real price — the only ones checkout accepts. */
export const purchasable = (w: Watch | undefined): w is StockWatch => !!w && !w.sold && !toOrder(w) && typeof w.price === "number" && Number.isFinite(w.price) && w.price > 0;

export const BRANDS = [
  { slug: "rolex", name: "Rolex", line: "Submariner, Datejust, GMT-Master II, Daytona and Day-Date — pre-owned with box and papers where available." },
  { slug: "omega", name: "Omega", line: "Speedmaster and Seamaster references, new with full warranty and pre-owned." },
  { slug: "patek-philippe", name: "Patek Philippe", line: "Aquanaut, Calatrava and complications — each piece checked by our watchmaker." },
  { slug: "audemars-piguet", name: "Audemars Piguet", line: "Royal Oak and Royal Oak Offshore, sourced and authenticated for collectors." },
  { slug: "cartier", name: "Cartier", line: "Santos, Tank and Ballon Bleu — new and pre-owned." },
  { slug: "tudor", name: "Tudor", line: "Black Bay and Pelagos tool watches, new with warranty." },
  { slug: "tag-heuer", name: "TAG Heuer", line: "Carrera and Monaco chronographs." },
  { slug: "breitling", name: "Breitling", line: "Navitimer and Superocean pilots' and divers' watches." },
  { slug: "iwc", name: "IWC Schaffhausen", line: "Portugieser and Pilot's Watches." },
  { slug: "grand-seiko", name: "Grand Seiko", line: "The Snowflake and other Spring Drive watches from Japan." },
  { slug: "hublot", name: "Hublot", line: "Classic Fusion sport-dress watches." },
  { slug: "longines", name: "Longines", line: "HydroConquest dive watches." },
  { slug: "oris", name: "Oris", line: "Aquis dive watches." },
  { slug: "vacheron-constantin", name: "Vacheron Constantin", line: "Overseas sports watches, sourced to order." },
  { slug: "girard-perregaux", name: "Girard-Perregaux", line: "Laureato integrated-bracelet watches, sourced to order." },
  { slug: "zenith", name: "Zenith", line: "Chronomaster Sport and El Primero chronographs, sourced to order." },
  { slug: "seiko", name: "Seiko", line: "The Prospex Alpinist field watch, sourced to order." },
] as const;
export const brandSlug = (name: string) => BRANDS.find((b) => b.name === name)!.slug;

const W: Watch[] = [
  { slug: "rolex-submariner-date-126610ln-2023", brand: "Rolex", model: "Submariner Date", ref: "126610LN", year: 2023, cond: "preowned", grade: "Excellent", set: "Box & papers", price: 9250,
    caseMm: 41, material: "Oystersteel", movement: "Automatic, calibre 3235, 70-hour reserve", dial: "Black, Chromalight luminous", bracelet: "Oyster, Glidelock clasp", water: "300 m", power: "70 hours",
    blurb: "A 2023 Submariner Date in excellent condition, complete with box, warranty card and hang tags. Light signs of wear on the clasp only; the case retains its factory edges.",
    look: { shape: "round", metal: "steel", dial: "#0b0c0f", bezel: "dive", bezelColor: "#111317", strap: "oyster", date: true, hands: "mercedes" }, checks: ["Calibre 3235 movement with about 70 hours of power reserve; a 3135 inside means a mixed or earlier watch.", "41 mm case with slimmer lugs than the 116610LN, and a small Rolex crown printed between \"SWISS\" and \"MADE\" at 6 o'clock.", "Black Cerachrom ceramic bezel: check the edge for chips and that it clicks one way only, 120 positions, lining up with the minute markers.", "Serial number engraved on the rehaut at 6 o'clock, matching the warranty card.", "Glidelock clasp extends in small steps without tools; check it locks firmly at each position."], featured: true },
  { slug: "rolex-datejust-41-126334-blue-2022", brand: "Rolex", model: "Datejust 41", ref: "126334", year: 2022, cond: "preowned", grade: "Excellent", set: "Box & papers", price: 8700,
    caseMm: 41, material: "Oystersteel and 18k white gold fluted bezel", movement: "Automatic, calibre 3235", dial: "Bright blue, baton indexes", bracelet: "Jubilee", water: "100 m", power: "70 hours",
    blurb: "The classic Datejust 41 with a white gold fluted bezel and sunburst blue dial on the five-link Jubilee bracelet. Full set from 2022.",
    look: { shape: "round", metal: "steel", dial: "#1d3f7a", bezel: "fluted", strap: "jubilee", date: true, hands: "dauphine" }, checks: ["Calibre 3235 movement with about 70 hours of reserve.", "The fluted bezel is 18k white gold, which is softer than steel: look for dents or flattened flutes from knocks.", "The cyclops should magnify the date to fill the lens; a small, floating date is a warning sign.", "Jubilee bracelets can stretch with wear; hold the case and check the bracelet does not sag in a curve.", "Serial on the rehaut and reference between the lugs must match the warranty card."], guides: [["/guides/rolex-datejust-buying-guide", "Rolex Datejust buying guide"], ["/guides/how-to-tell-if-a-rolex-is-real", "How to tell if a Rolex is real"]], featured: true },
  { slug: "rolex-gmt-master-ii-126710blro-2021", brand: "Rolex", model: "GMT-Master II", ref: "126710BLRO", year: 2021, cond: "preowned", grade: "Very good", set: "Box & papers", price: 14900,
    caseMm: 40, material: "Oystersteel, Cerachrom two-colour bezel", movement: "Automatic, calibre 3285 GMT", dial: "Black", bracelet: "Jubilee", water: "100 m", power: "70 hours",
    blurb: "Blue and red ceramic bezel GMT-Master II on Jubilee, 2021 papers. Light desk-diving marks on the bracelet; bezel and crystal are flawless.",
    look: { shape: "round", metal: "steel", dial: "#0b0c0f", bezel: "bicolor", bezelColor: "#1e3a8a", bezelColor2: "#9b1c22", strap: "jubilee", date: true, hands: "mercedes", accent: "#c9372c" }, checks: ["Calibre 3285 movement: the local hour hand jumps in one-hour steps independently, without stopping the watch. Check this works cleanly.", "Blue and red Cerachrom 24-hour bezel turns in both directions with firm clicks and lines up with the hour markers.", "The 24-hour GMT hand should point to the correct home time on the bezel after setting.", "Serial on the rehaut at 6 o'clock must match the warranty card; the reference is engraved between the lugs at 12.", "Check the Jubilee bracelet for stretch, and that the Easylink extension opens and closes smoothly."], featured: true,
    guides: [["/guides/rolex-gmt-master-ii-buying-guide", "Rolex GMT-Master II buying guide"]] },
  { slug: "rolex-cosmograph-daytona-126500ln-white-2024", brand: "Rolex", model: "Cosmograph Daytona", ref: "126500LN", year: 2024, cond: "preowned", grade: "Unworn", set: "Box & papers", price: 19350,
    caseMm: 40, material: "Oystersteel, black Cerachrom bezel", movement: "Automatic chronograph, calibre 4131", dial: "White, black counters", bracelet: "Oyster, Oysterlock clasp", water: "100 m", power: "72 hours",
    blurb: "Unworn 2024 Daytona with the white “panda” dial, stickers still on the caseback. Full set with 2024 warranty card.",
    look: { shape: "round", metal: "steel", dial: "#f3f1ea", bezel: "tachy", bezelColor: "#121316", strap: "oyster", subdials: 3, hands: "sword" }, checks: ["The 126500LN (2023 onward) uses the calibre 4131 with about 72 hours of reserve; the previous 116500LN has the calibre 4130.", "Thin steel rim around the black Cerachrom tachymeter bezel, a detail of this generation.", "Chronograph: unscrew the pushers, then start, stop and reset several times. Hands should start smoothly, stop instantly and return exactly to zero.", "Screw the pushers back down before any contact with water.", "Unworn pieces should still have the protective stickers; check the warranty card date and serial against the watch."], featured: true,
    guides: [["/guides/rolex-daytona-buying-guide", "Rolex Daytona buying guide"]] },
  { slug: "rolex-day-date-40-228238-champagne-2020", brand: "Rolex", model: "Day-Date 40", ref: "228238", year: 2020, cond: "preowned", grade: "Excellent", set: "Box & papers", price: 27600,
    caseMm: 40, material: "18k yellow gold", movement: "Automatic, calibre 3255", dial: "Champagne, Roman numerals", bracelet: "President", water: "100 m", power: "70 hours",
    blurb: "The “President” in 18k yellow gold with a champagne Roman dial. Serviced, with box and 2020 papers.",
    look: { shape: "round", metal: "yellow", dial: "#d8c08a", bezel: "fluted", strap: "jubilee", date: true, hands: "dauphine" }, featured: true },
  { slug: "omega-seamaster-diver-300m-blue-new", brand: "Omega", model: "Seamaster Diver 300M Co-Axial Master Chronometer", ref: "210.30.42.20.03.001", year: 2025, cond: "new", grade: "Unworn", set: "Box & papers", price: 3850,
    caseMm: 42, material: "Stainless steel, blue ceramic bezel", movement: "Automatic, Co-Axial Master Chronometer calibre 8800", dial: "Blue ceramic, laser-engraved waves", bracelet: "Stainless steel", water: "300 m", power: "55 hours",
    blurb: "Brand-new Seamaster Diver 300M with the wave-pattern ceramic dial, supplied with full manufacturer warranty card.",
    look: { shape: "round", metal: "steel", dial: "#163a6b", bezel: "dive", bezelColor: "#1a3b6e", strap: "oyster", date: true, hands: "sword" }, guides: [["/guides/omega-seamaster-diver-300m-buying-guide", "Seamaster Diver 300M buying guide"]], featured: true },
  { slug: "omega-speedmaster-moonwatch-professional-new", brand: "Omega", model: "Speedmaster Moonwatch Professional", ref: "310.30.42.50.01.001", year: 2025, cond: "new", grade: "Unworn", set: "Box & papers", price: 4800,
    caseMm: 42, material: "Stainless steel, aluminium tachymeter bezel", movement: "Manual-wind chronograph, calibre 3861", dial: "Black, step dial", bracelet: "Stainless steel", water: "50 m", power: "50 hours",
    blurb: "The Moonwatch, new and unworn, with Hesalite crystal and the manual-wind calibre 3861. Full warranty.",
    look: { shape: "round", metal: "steel", dial: "#0e0f12", bezel: "tachy", bezelColor: "#0c0c0e", strap: "oyster", subdials: 3, hands: "sword" } },
  { slug: "patek-philippe-aquanaut-5167a-2019", brand: "Patek Philippe", model: "Aquanaut", ref: "5167A-001", year: 2019, cond: "preowned", grade: "Excellent", set: "Box & papers", price: 38950,
    caseMm: 40.8, material: "Stainless steel", movement: "Automatic, calibre 324 S C", dial: "Black gradient, embossed pattern", bracelet: "Tropical composite strap", water: "30 m", power: "45 hours",
    blurb: "Aquanaut 5167A from 2019 with its black embossed dial and composite strap. Complete with box, Certificate of Origin and spare strap.",
    look: { shape: "cushion", metal: "steel", dial: "#1b1d21", bezel: "plain", strap: "rubber", strapColor: "#1c1e22", date: true, hands: "sword" }, featured: true,
    guides: [["/guides/patek-philippe-aquanaut-5167a-buying-guide", "Aquanaut 5167A buying guide"], ["/guides/patek-philippe-aquanaut-vs-nautilus", "Aquanaut vs Nautilus"]] },
  { slug: "audemars-piguet-royal-oak-15510st-blue-2023", brand: "Audemars Piguet", model: "Royal Oak Selfwinding 41", ref: "15510ST.OO.1320ST.06", year: 2023, cond: "preowned", grade: "Excellent", set: "Box & papers", price: 31050,
    caseMm: 41, material: "Stainless steel", movement: "Automatic, calibre 4302", dial: "Blue “Grande Tapisserie”", bracelet: "Integrated steel bracelet", water: "50 m", power: "70 hours",
    blurb: "Royal Oak 15510ST with the blue tapisserie dial and integrated bracelet, 2023 warranty card. Lightly worn, never polished.",
    look: { shape: "octagon", metal: "steel", dial: "#1f3e6e", bezel: "octagon", strap: "integrated", date: true, hands: "sword" }, featured: true },
  { slug: "cartier-santos-de-cartier-medium-new", brand: "Cartier", model: "Santos de Cartier, Medium", ref: "WSSA0029", year: 2025, cond: "new", grade: "Unworn", set: "Box & papers", price: 4950,
    caseMm: 35.1, material: "Steel", movement: "Automatic, calibre 1847 MC", dial: "Silvered opaline, Roman numerals", bracelet: "Steel, QuickSwitch", water: "100 m", power: "40 hours",
    blurb: "New Santos de Cartier in the medium size with QuickSwitch bracelet and an extra leather strap in the box.",
    look: { shape: "square", metal: "steel", dial: "#e9e6de", bezel: "plain", strap: "oyster", hands: "leaf", accent: "#22345e" } },
  { slug: "cartier-tank-must-large-new", brand: "Cartier", model: "Tank Must, Large", ref: "WSTA0041", year: 2025, cond: "new", grade: "Unworn", set: "Box & papers", price: 2100,
    caseMm: 33.7, material: "Steel", movement: "Quartz", dial: "Silvered, Roman numerals", bracelet: "Black alligator-effect leather", water: "30 m",
    blurb: "The Tank Must in the large size, new, on black leather. A quiet dress watch for every day.",
    look: { shape: "rect", metal: "steel", dial: "#eceae3", bezel: "plain", strap: "leather", strapColor: "#151515", hands: "leaf", accent: "#22345e" } },
  { slug: "tudor-black-bay-58-m79030n-new", brand: "Tudor", model: "Black Bay Fifty-Eight", ref: "M79030N-0001", year: 2025, cond: "new", grade: "Unworn", set: "Box & papers", price: 2600,
    caseMm: 39, material: "Stainless steel", movement: "Automatic, calibre MT5402", dial: "Black domed, gilt accents", bracelet: "Riveted steel bracelet", water: "200 m", power: "70 hours",
    blurb: "Black Bay 58 in black with gilt details on the riveted bracelet, new with five-year transferable warranty.",
    look: { shape: "round", metal: "steel", dial: "#0f0f10", bezel: "dive", bezelColor: "#0e0e10", strap: "oyster", hands: "sword", accent: "#c9a45a" },
    guides: [["/guides/tudor-black-bay-58-vs-rolex-submariner", "Black Bay 58 vs Submariner"]] },
  { slug: "tag-heuer-carrera-chronograph-cbn2011-new", brand: "TAG Heuer", model: "Carrera Chronograph 42", ref: "CBN2011.BA0642", year: 2025, cond: "new", grade: "Unworn", set: "Box & papers", price: 4150,
    caseMm: 42, material: "Stainless steel", movement: "Automatic chronograph, Heuer 02", dial: "Blue sunray", bracelet: "Steel bracelet", water: "100 m", power: "80 hours",
    blurb: "Carrera with the in-house Heuer 02 chronograph and an 80-hour reserve. New, full warranty.",
    look: { shape: "round", metal: "steel", dial: "#1c3d6b", bezel: "tachy", bezelColor: "#cfd2d6", strap: "oyster", subdials: 3, date: true, hands: "sword" } },
  { slug: "breitling-navitimer-b01-43-ab0138-2022", brand: "Breitling", model: "Navitimer B01 Chronograph 43", ref: "AB0138211B1A1", year: 2022, cond: "preowned", grade: "Very good", set: "Box & papers", price: 4700,
    caseMm: 43, material: "Stainless steel", movement: "Automatic chronograph, calibre B01", dial: "Black, silver counters", bracelet: "Steel bracelet", water: "30 m", power: "70 hours",
    blurb: "The pilot's chronograph with slide-rule bezel, 2022 papers. Fine hairlines on the case consistent with light use.",
    look: { shape: "round", metal: "steel", dial: "#0f1013", bezel: "fluted", strap: "oyster", subdials: 3, date: true, hands: "sword" },
    guides: [["/guides/breitling-navitimer-b01-43-buying-guide", "Navitimer B01 43 guide"]] },
  { slug: "iwc-portugieser-chronograph-iw371605-2021", brand: "IWC Schaffhausen", model: "Portugieser Chronograph", ref: "IW371605", year: 2021, cond: "preowned", grade: "Excellent", set: "Box & papers", price: 4950,
    caseMm: 41, material: "Stainless steel", movement: "Automatic chronograph, calibre 69355", dial: "Silver-plated, blue hands", bracelet: "Dark blue alligator leather", water: "30 m", power: "46 hours",
    blurb: "Portugieser Chronograph with the blue-accented silver dial, 2021, on its original blue leather strap.",
    look: { shape: "round", metal: "steel", dial: "#ecebe6", bezel: "plain", strap: "leather", strapColor: "#1b2a4a", subdials: 2, hands: "leaf", accent: "#1f3b78" } },
  { slug: "omega-constellation-41-rose-gold-2022", brand: "Omega", model: "Constellation Co-Axial Master Chronometer 41", ref: "131.63.41.21.99.001", year: 2022, cond: "preowned", grade: "Excellent", set: "Box & papers", price: 7650,
    caseMm: 41, material: "Steel and 18k Sedna gold", movement: "Automatic, calibre 8900", dial: "Silver, diamond indexes", bracelet: "Two-tone steel and Sedna gold", water: "50 m", power: "60 hours",
    blurb: "Two-tone Constellation with Sedna gold bezel and diamond hour markers, 2022 papers.",
    look: { shape: "round", metal: "twotone", dial: "#e7e2d8", bezel: "plain", strap: "jubilee", date: true, hands: "dauphine" } },
  // ---- Sourced to order. Real references, no year or stock claim: the page shows the price and routes to an inquiry.
  // Prices: US pre-owned market price less 35%, rounded to $50 (Beltus, 2026-12-30). Market prices are in seo/log.md. ----
  { slug: "cartier-santos-de-cartier-large-wssa0018", brand: "Cartier", model: "Santos de Cartier Large", ref: "WSSA0018", cond: "order", price: 4500,
    meta: "Cartier Santos de Cartier Large WSSA0018 in steel: 39.8 mm, calibre 1847 MC, date, QuickSwitch. Pre-owned, sourced for US & Canada. Ask for availability.",
    caseMm: 39.8, material: "Steel, sapphire crystal", movement: "Automatic, calibre 1847 MC", dial: "Silvered opaline, Roman numerals, blued-steel sword hands, date", bracelet: "Steel bracelet with QuickSwitch and SmartLink, plus a leather strap", water: "100 m", power: "About 42 hours",
    blurb: "The Santos de Cartier Large WSSA0018 is the steel, silver-dial version of the large Santos: 39.8 mm across, about 9.4 mm thick, with the exposed bezel screws, Roman numerals and the faceted blue spinel crown that define the line since the 2018 relaunch. Unlike the medium, the large adds a date window at 6 o'clock.\n\nInside is Cartier's automatic calibre 1847 MC. The steel bracelet uses QuickSwitch, so it swaps for the supplied leather strap in seconds, and SmartLink, so links come out without a tool. It suits wrists of roughly 7 inches and up; on smaller wrists, compare it with the medium WSSA0029.\n\nWe source the WSSA0018 to order, pre-owned. When you ask, tell us whether you want a full set (box, papers, spare links, second strap), the latest year you would accept, and your delivery state or province. We reply with the pieces we can offer, photos and a written price.",
    look: { shape: "square", metal: "steel", dial: "#e9e6de", bezel: "plain", strap: "oyster", date: true, hands: "sword", accent: "#22345e" },
    checks: ["Reference WSSA0018 and the serial are engraved on the caseback; both must match the papers.", "Large size has a date at 6 o'clock; a large Santos without a date is a different reference.", "QuickSwitch: the button under the case releases the bracelet cleanly, and the strap clicks back in with no play.", "SmartLink: ask for every removed link, plus the second (leather) strap that completes the set.", "Bezel screws sit straight and undamaged; burred or misaligned screws suggest careless work."],
    guides: [["/guides/cartier-santos-buying-guide", "Cartier Santos buying guide"], ["/guides/box-and-papers-explained", "Box and papers explained"]] },
  { slug: "cartier-santos-de-cartier-large-two-tone-w2sa0009", brand: "Cartier", model: "Santos de Cartier Large Two-Tone", ref: "W2SA0009", cond: "order", price: 7300,
    meta: "Two-tone Cartier Santos de Cartier Large W2SA0009, steel and 18k yellow gold, calibre 1847 MC with date. Pre-owned, sourced for US & Canada buyers. Ask us.",
    caseMm: 39.8, material: "Steel and 18k yellow gold (gold bezel), sapphire crystal", movement: "Automatic, calibre 1847 MC", dial: "Silvered opaline, Roman numerals, blued-steel sword hands, date", bracelet: "Steel bracelet with yellow gold screws (QuickSwitch, SmartLink), plus a leather strap", water: "100 m", power: "About 42 hours",
    blurb: "The two-tone Santos is the version closest to the 1978 Santos de Cartier that made the screwed bezel famous. Reference W2SA0009 is the large model: a steel case with an 18k yellow gold bezel, gold screws on the steel bracelet, a silvered opaline dial with Roman numerals and a date at 6 o'clock.\n\nIt runs on the automatic calibre 1847 MC and has the same QuickSwitch strap change and SmartLink tool-free sizing as the steel large, and comes with a second leather strap. The medium two-tone is W2SA0016 (no date, about 35 mm wide) if you prefer a smaller fit.\n\nGold wears faster than steel, so on a pre-owned piece we look closely at the bezel edges and the gold screws. We source the W2SA0009 pre-owned: tell us your preferred size, the set you need and your budget, and we reply with photos and a written price.",
    look: { shape: "square", metal: "twotone", dial: "#e9e6de", bezel: "plain", strap: "oyster", date: true, hands: "sword", accent: "#22345e" },
    checks: ["W2SA0009 is the large two-tone with date; the medium two-tone is W2SA0016 (no date).", "Check the yellow gold bezel for dents and heavy polishing that rounds its edges.", "Gold screws on the bracelet should sit flush and undamaged.", "Ask for all SmartLink links and the leather strap that completes the set."],
    guides: [["/guides/cartier-santos-buying-guide", "Cartier Santos buying guide"]] },
  { slug: "cartier-santos-dumont-extra-large-wssa0032", brand: "Cartier", model: "Santos-Dumont Extra-Large", ref: "WSSA0032", cond: "order", price: 3600,
    meta: "Cartier Santos-Dumont Extra-Large WSSA0032: steel, 46.6 × 33.9 mm, hand-wound calibre 430 MC, 7.5 mm thin. Pre-owned, sourced for US & Canada. Ask us.",
    caseMm: 46.6, material: "Steel, 46.6 × 33.9 mm, 7.5 mm thick, sapphire crystal", movement: "Hand-wound, calibre 430 MC", dial: "Silver, Roman numerals", bracelet: "Navy blue alligator leather, steel pin buckle", water: "30 m",
    blurb: "The Santos-Dumont is the slim, strap-only branch of the Santos family, named after the aviator Alberto Santos-Dumont. The Extra-Large WSSA0032 is the steel version with a silver Roman-numeral dial on a navy blue alligator strap.\n\nThe case measures 46.6 × 33.9 mm but only 7.5 mm thick, because it uses the hand-wound calibre 430 MC rather than an automatic. That makes it a dress watch first: it slides under a cuff, needs winding every day or two, and is rated to 30 m, so keep it away from swimming. A smaller Large model (WSSA0046) also exists if the XL is too long for your wrist.\n\nWe source the WSSA0032 pre-owned. When you ask, tell us your wrist size, whether you need the original strap and buckle, and your delivery state or province. We reply with what we can offer, photos and a written price.",
    look: { shape: "rect", metal: "steel", dial: "#ecebe6", bezel: "plain", strap: "leather", strapColor: "#1b2a4a", hands: "sword", accent: "#22345e" },
    guides: [["/guides/cartier-santos-buying-guide", "Cartier Santos buying guide"]] },
  { slug: "cartier-santos-100-large-w20073x8", brand: "Cartier", model: "Santos 100 Large", ref: "W20073X8", cond: "order", price: 3400,
    meta: "Cartier Santos 100 Large W20073X8 in steel: automatic calibre 049, 100 m, silver Roman dial. Pre-owned, sourced for US & Canada. Ask for availability.",
    caseMm: 38, material: "Steel, about 38 mm wide and 51 mm lug to lug, sapphire crystal", movement: "Automatic, Cartier calibre 049, no date", dial: "Silver, Roman numerals, luminous sword hands", bracelet: "Leather strap with steel deployant clasp", water: "100 m",
    blurb: "The Santos 100 was introduced for the centenary of the original 1904 Santos and became one of Cartier's best-known sports watches before the 2018 Santos de Cartier replaced it. The W20073X8 is the large steel model: a broad, curved case about 38 mm wide and 51 mm lug to lug, a silver dial with Roman numerals, luminous sword hands and no date.\n\nIt runs on the automatic Cartier calibre 049 and is rated to 100 m. Most examples are found on a leather strap with a deployant clasp; the bolder case wears larger than its width suggests.\n\nBecause the line is no longer made, most pieces are pre-owned, so service history matters. When you ask, tell us the set you want (box, papers, service records), the strap you prefer and your budget. We reply with available pieces, photos and a written price.",
    look: { shape: "square", metal: "steel", dial: "#e7e5df", bezel: "plain", strap: "leather", strapColor: "#151515", hands: "sword", accent: "#22345e" },
    guides: [["/guides/cartier-santos-buying-guide", "Cartier Santos buying guide"], ["/guides/box-and-papers-explained", "Box and papers explained"]] },
  { slug: "cartier-tank-francaise-medium-wsta0074", brand: "Cartier", model: "Tank Française Medium", ref: "WSTA0074", cond: "order", price: 3550,
    meta: "Cartier Tank Française Medium WSTA0074: steel, 32 × 27 mm, quartz, integrated steel bracelet (2023 relaunch). Pre-owned, sourced for US & Canada. Ask us.",
    caseMm: 32, material: "Steel, 32 × 27 mm, 7.1 mm thick, sapphire crystal", movement: "Quartz", dial: "Silvered, applied Roman numerals", bracelet: "Integrated steel bracelet", water: "30 m",
    blurb: "The Tank Française is the Tank on a bracelet: a curved rectangular case that flows straight into a chain-style steel bracelet. Cartier relaunched it in 2023 with a slimmer case, a single-piece end link and redesigned links, and the WSTA0074 is the medium steel quartz model from that range.\n\nThe case is 32 × 27 mm and 7.1 mm thick, with a silvered dial, applied Roman numerals and sapphire crystal, rated to 30 m. Quartz means no winding and very little upkeep, which makes it an easy everyday watch. The same 2023 line includes a small quartz (WSTA0065) and a large automatic (WSTA0067); earlier Tank Française references from before 2023 are also around pre-owned.\n\nWe source the WSTA0074 pre-owned. Tell us your wrist size, the set you want and your delivery state or province, and we reply with photos and a written price.",
    look: { shape: "rect", metal: "steel", dial: "#eceae3", bezel: "plain", strap: "oyster", hands: "sword", accent: "#22345e" },
    guides: [["/guides/cartier-santos-buying-guide", "Cartier Santos buying guide"]] },
  { slug: "cartier-ballon-bleu-de-cartier-40mm-wsbb0040", brand: "Cartier", model: "Ballon Bleu de Cartier 40 mm", ref: "WSBB0040", cond: "order", price: 4100,
    meta: "Cartier Ballon Bleu de Cartier 40 mm WSBB0040: steel, automatic calibre 1847 MC, silver dial, steel bracelet. Pre-owned, sourced for US & Canada. Ask us.",
    caseMm: 40, material: "Steel, sapphire crystal", movement: "Automatic, calibre 1847 MC", dial: "Silver, Roman numerals", bracelet: "Steel bracelet, folding clasp", water: "30 m", power: "About 42 hours",
    blurb: "The Ballon Bleu is Cartier's round watch, recognizable by the blue cabochon crown sheltered inside a curved guard on the side of the case. The WSBB0040 is the 40 mm steel version introduced in 2021, sitting between the smaller sizes and the earlier 42 mm (W69012Z4).\n\nIt uses the automatic calibre 1847 MC, the same in-house movement as the current Santos de Cartier, with a silver Roman-numeral dial and a steel bracelet with folding clasp. Water resistance is 30 m, so treat it as a dress-sport watch rather than a swimmer. At 40 mm it suits most wrists that find the 42 mm too large.\n\nWe source the WSBB0040 pre-owned, and other Ballon Bleu sizes on request. Tell us the size, dial and set you want and your delivery state or province, and we reply with photos and a written price.",
    look: { shape: "round", metal: "steel", dial: "#e9e7e1", bezel: "plain", strap: "oyster", hands: "sword", accent: "#22345e" },
    guides: [["/guides/cartier-santos-buying-guide", "Cartier Santos buying guide"]] },
  { slug: "rolex-explorer-36-124270", brand: "Rolex", model: "Explorer 36", ref: "124270", cond: "order", price: 5100,
    meta: "Rolex Explorer 124270: 36 mm Oystersteel, calibre 3230, 3-6-9 black dial, 100 m. Pre-owned, sourced, authenticated for US & Canada. Ask for availability.",
    caseMm: 36, material: "Oystersteel", movement: "Automatic, calibre 3230", dial: "Black, Chromalight 3-6-9 numerals", bracelet: "Oyster, Oysterlock clasp with Easylink extension", water: "100 m", power: "About 70 hours",
    blurb: "The Explorer 124270, introduced in 2021, returned the Explorer to its original 36 mm size. It is the most understated Rolex sports model: a smooth-bezel Oystersteel case, a black dial with the Explorer's 3, 6 and 9 numerals and Chromalight luminous markers, and no date.\n\nInside is the calibre 3230 with about 70 hours of reserve. The Oyster bracelet has the Oysterlock safety clasp with the Easylink 5 mm extension, and the case is rated to 100 m. It replaced the 39 mm 214270; if you want a larger case, ask us about the 40 mm Explorer as well.\n\nWe source the 124270 pre-owned and authenticate every piece before it ships. When you ask, tell us the latest year you would accept, whether you need box and papers, and your delivery state or province. We reply with available pieces, photos and a written price.",
    look: { shape: "round", metal: "steel", dial: "#0c0d10", bezel: "plain", strap: "oyster", hands: "mercedes" },
    checks: ["Calibre 3230 (no date) with about 70 hours of reserve.", "36 mm case; the earlier 214270 is 39 mm.", "Serial on the rehaut at 6 o'clock and reference between the lugs must match the warranty card.", "Check the Oysterlock clasp locks firmly and the Easylink extension opens and closes smoothly."],
    guides: [["/guides/is-a-pre-owned-rolex-worth-it", "Is a pre-owned Rolex worth it?"], ["/guides/rolex-waitlist-how-to-get-a-rolex-without-waiting", "Getting a Rolex without the waitlist"]] },
  { slug: "rolex-oyster-perpetual-41-124300", brand: "Rolex", model: "Oyster Perpetual 41", ref: "124300", cond: "order", price: 5550,
    meta: "Rolex Oyster Perpetual 41 124300: Oystersteel, calibre 3230, smooth bezel, 100 m, choice of dial colors. Pre-owned, sourced for US & Canada buyers. Ask us.",
    caseMm: 41, material: "Oystersteel, smooth bezel", movement: "Automatic, calibre 3230", dial: "Several colors made — tell us which you want", bracelet: "Oyster, Oysterclasp with Easylink extension", water: "100 m", power: "About 70 hours",
    blurb: "The Oyster Perpetual 41 (reference 124300) is the simplest modern Rolex: time only, no date, a smooth bezel and a 41 mm Oystersteel case. Launched in 2020, it has the calibre 3230 with about 70 hours of reserve and is rated to 100 m.\n\nThe reference covers several dial colors, from silver, black and bright blue to green and the bolder lacquer colors, and the dial is what most buyers choose by. Availability differs between dials, so tell us which one you want, or your top two, rather than asking for the reference alone.\n\nWe source the 124300 pre-owned and authenticate every piece. When you ask, include the dial color, the set you need (box and papers or watch only), the latest year you would accept and your delivery state or province. We reply with what we can offer, photos and a written price.",
    look: { shape: "round", metal: "steel", dial: "#1d3f7a", bezel: "plain", strap: "oyster", hands: "dauphine" },
    checks: ["Calibre 3230 with about 70 hours of reserve; no date, so no cyclops on the crystal.", "The dial color is part of the reference suffix: check it against the warranty card.", "Serial on the rehaut at 6 o'clock must match the papers."],
    guides: [["/guides/is-a-pre-owned-rolex-worth-it", "Is a pre-owned Rolex worth it?"], ["/guides/how-to-tell-if-a-rolex-is-real", "How to tell if a Rolex is real"]] },
  { slug: "rolex-gmt-master-ii-126720vtnr", brand: "Rolex", model: "GMT-Master II", ref: "126720VTNR", cond: "order", price: 10200,
    meta: "Rolex GMT-Master II 126720VTNR, the left-handed green and black \"Sprite\": 40 mm, calibre 3285. Pre-owned, sourced for US & Canada buyers. Ask for availability.",
    caseMm: 40, material: "Oystersteel, green and black Cerachrom bezel, crown on the left", movement: "Automatic GMT, calibre 3285", dial: "Black, date", bracelet: "Oyster (-0001) or Jubilee (-0002), Oysterlock with Easylink", water: "100 m", power: "About 70 hours",
    blurb: "The 126720VTNR, launched in 2022, is the GMT-Master II built for the right wrist: the crown and crown guard sit on the left of the case, and the date window moves to 9 o'clock. Collectors call it the \"Sprite\" or \"Destro\" for its green and black Cerachrom 24-hour bezel.\n\nIt runs on the calibre 3285 with about 70 hours of reserve and an independently jumping local hour hand, so you can change time zones without stopping the watch. The 40 mm Oystersteel case is rated to 100 m. It was made on both the Oyster bracelet (-0001) and the Jubilee (-0002); tell us which you prefer.\n\nWe source the 126720VTNR pre-owned and authenticate each piece. When you ask, tell us the bracelet, the latest year you would accept, whether you need box and papers, and your delivery state or province. We reply with photos and a written price.",
    look: { shape: "round", metal: "steel", dial: "#0b0c0f", bezel: "bicolor", bezelColor: "#1f5a3a", bezelColor2: "#111317", strap: "oyster", date: true, hands: "mercedes", accent: "#2f8a4f" },
    checks: ["Crown and crown guard on the left side of the case; date window at 9 o'clock.", "Green and black Cerachrom 24-hour bezel turns both ways with firm clicks.", "Calibre 3285: the local hour hand jumps in one-hour steps without stopping the watch.", "Reference suffix -0001 (Oyster) or -0002 (Jubilee) should match the bracelet and the warranty card."],
    guides: [["/guides/rolex-gmt-master-ii-buying-guide", "Rolex GMT-Master II buying guide"], ["/guides/how-to-tell-if-a-rolex-is-real", "How to tell if a Rolex is real"], ["/guides/where-to-buy-a-pre-owned-rolex-online-safely", "Where to buy a pre-owned Rolex safely"]] },
  { slug: "rolex-submariner-124060", brand: "Rolex", model: "Submariner", ref: "124060", cond: "order", price: 7750,
    meta: "Rolex Submariner no-date 124060: 41 mm Oystersteel, calibre 3230, black Cerachrom bezel, 300 m. Pre-owned, sourced for US & Canada. Ask for availability.",
    caseMm: 41, material: "Oystersteel, black Cerachrom bezel", movement: "Automatic, calibre 3230", dial: "Black, Chromalight luminous", bracelet: "Oyster, Oysterlock with Glidelock extension", water: "300 m", power: "About 70 hours",
    blurb: "The 124060 is the current Submariner without a date, launched in 2020 alongside the 126610LN. It is the purest version of the dive watch: a 41 mm Oystersteel case, a black Cerachrom unidirectional bezel, a black dial with Chromalight markers and no cyclops on the crystal.\n\nIt runs on the calibre 3230 with about 70 hours of reserve and is rated to 300 m. The Oyster bracelet has the Glidelock clasp, which extends in small steps without tools, useful over a wetsuit or on a hot day. It replaced the 40 mm 114060.\n\nWe source the 124060 pre-owned and authenticate every piece. When you ask, tell us the latest year you would accept, whether you need box and papers, and your delivery state or province. We reply with available pieces, photos and a written price. If you want the date version, see our 126610LN listing.",
    look: { shape: "round", metal: "steel", dial: "#0b0c0f", bezel: "dive", bezelColor: "#111317", strap: "oyster", hands: "mercedes" },
    checks: ["Calibre 3230 (no date); a 3130 inside means the older 114060.", "41 mm case with slimmer lugs than the 40 mm 114060.", "Black Cerachrom bezel turns one way only, 120 clicks, aligned with the minute markers.", "Serial on the rehaut at 6 o'clock must match the warranty card."],
    guides: [["/guides/tudor-black-bay-58-vs-rolex-submariner", "Black Bay 58 vs Submariner"], ["/guides/rolex-submariner-buying-guide", "Rolex Submariner buying guide"], ["/guides/how-to-tell-if-a-rolex-is-real", "How to tell if a Rolex is real"]] },
  { slug: "omega-speedmaster-moonwatch-sapphire-310-30-42-50-01-002", brand: "Omega", model: "Speedmaster Moonwatch Professional Sapphire", ref: "310.30.42.50.01.002", cond: "order", price: 4500,
    title: "Omega Speedmaster Moonwatch Sapphire 310.30.42.50.01.002",
    meta: "Omega Speedmaster Moonwatch 310.30.42.50.01.002 \"sapphire sandwich\": 42 mm, manual calibre 3861, display back. Pre-owned, sourced for US & Canada. Ask us.",
    caseMm: 42, material: "Stainless steel, aluminium tachymeter bezel, sapphire crystal and sapphire caseback", movement: "Manual-wind chronograph, Co-Axial Master Chronometer calibre 3861", dial: "Black step dial", bracelet: "Stainless steel bracelet", water: "50 m", power: "About 50 hours",
    blurb: "The 310.30.42.50.01.002 is the \"sapphire sandwich\" Moonwatch: the same 42 mm case, black step dial and hand-wound calibre 3861 as the Hesalite 310.30.42.50.01.001, but with a scratch-resistant sapphire crystal on the front and a sapphire display caseback that shows the movement.\n\nThe trade-off is mostly a matter of taste. Hesalite is the material flown to the Moon and gives the dial a warmer, domed look; sapphire resists scratches and lets you see the 3861 at work. Both are rated to 50 m and run about 50 hours on a full wind.\n\nWe source the .002 pre-owned, with box and warranty card where available. When you ask, tell us the bracelet or strap you prefer, the latest year you would accept and your delivery state or province, and we reply with photos and a written price. Compare it with our Hesalite Moonwatch listing.",
    look: { shape: "round", metal: "steel", dial: "#0e0f12", bezel: "tachy", bezelColor: "#0c0c0e", strap: "oyster", subdials: 3, hands: "sword" },
    checks: ["Sapphire crystal at the front and a sapphire display caseback; the .001 has Hesalite and a solid back.", "Calibre 3861 is hand-wound: wind it fully and check the chronograph starts, stops and resets to zero.", "The reference and serial on the papers must match the watch."],
    guides: [["/guides/omega-speedmaster-moonwatch-buying-guide", "Omega Speedmaster Moonwatch buying guide"]] },
  { slug: "omega-seamaster-diver-300m-black-210-30-42-20-01-001", brand: "Omega", model: "Seamaster Diver 300M Black", ref: "210.30.42.20.01.001", cond: "order", price: 3400,
    meta: "Omega Seamaster Diver 300M 210.30.42.20.01.001 with black ceramic dial and bezel, calibre 8800, 42 mm. Pre-owned, sourced for US & Canada. Ask for availability.",
    caseMm: 42, material: "Stainless steel, black ceramic bezel", movement: "Automatic, Co-Axial Master Chronometer calibre 8800", dial: "Black ceramic, laser-engraved waves, date", bracelet: "Stainless steel bracelet", water: "300 m", power: "About 55 hours",
    blurb: "The black Seamaster Diver 300M, reference 210.30.42.20.01.001, is the most versatile color of Omega's dive watch: a black ceramic dial with laser-engraved waves, a black ceramic diving bezel, a helium escape valve at 10 o'clock and a date at 6.\n\nIt runs on the Co-Axial Master Chronometer calibre 8800 with about 55 hours of reserve and anti-magnetic certification, in a 42 mm steel case rated to 300 m. It pairs well with the blue version we list if you are choosing between the two.\n\nWe source the 210.30.42.20.01.001 pre-owned, on the steel bracelet or other straps on request. When you ask, tell us whether you need box and warranty card, the latest year you would accept and your delivery state or province. We reply with what we can offer, photos and a written price.",
    look: { shape: "round", metal: "steel", dial: "#0e0f12", bezel: "dive", bezelColor: "#0f1013", strap: "oyster", date: true, hands: "sword" },
    guides: [["/guides/omega-seamaster-diver-300m-buying-guide", "Seamaster Diver 300M buying guide"], ["/guides/box-and-papers-explained", "Box and papers explained"], ["/guides/buying-a-luxury-watch-with-crypto", "Buying a luxury watch with crypto"]] },
  { slug: "patek-philippe-nautilus-5811-1g-001", brand: "Patek Philippe", model: "Nautilus", ref: "5811/1G-001", cond: "order", price: 97500,
    meta: "Patek Philippe Nautilus 5811/1G-001 in white gold: 41 mm, calibre 26-330 S C, blue dial. Pre-owned, sourced to order and authenticated for US & Canada. Ask us.",
    caseMm: 41, material: "18k white gold, 8.2 mm thick", movement: "Automatic, calibre 26-330 S C, date", dial: "Sunburst blue with black gradient rim, horizontal embossing", bracelet: "White gold bracelet, fold-over clasp", water: "30 m", power: "35–45 hours",
    blurb: "The Nautilus 5811/1G-001 arrived in 2022 as the successor to the steel 5711. It keeps the porthole-style case and horizontally embossed blue dial, but moves to 18k white gold and grows to 41 mm, measured from 10 to 4 o'clock, while staying 8.2 mm thin.\n\nInside is the self-winding calibre 26-330 S C with date and centre seconds, and 35 to 45 hours of reserve. The sunburst blue dial darkens to black at the rim, and the white gold bracelet closes with Patek Philippe's fold-over clasp. Water resistance is 30 m.\n\nThe 5811 is one of the hardest modern watches to obtain, so we source it to order and authenticate the piece, papers and Certificate of Origin before it ships. Tell us the set you need, the latest year you would accept and your budget, and we reply with what is available and a written price.",
    look: { shape: "cushion", metal: "white", dial: "#1d3a66", bezel: "plain", strap: "integrated", date: true, hands: "sword" },
    guides: [["/guides/patek-philippe-aquanaut-vs-nautilus", "Aquanaut vs Nautilus"], ["/guides/audemars-piguet-royal-oak-buying-guide", "Royal Oak buying guide"], ["/guides/box-and-papers-explained", "Box and papers explained"]] },
];

export const WATCHES: Watch[] = [...W, ...TOP_SELLERS];
export const BY_SLUG = new Map(WATCHES.map((w) => [w.slug, w]));
export const watchName = (w: Watch) => `${w.brand} ${w.model}`;
export const watchTitle = (w: Watch) => `${w.brand} ${w.model} ${w.ref}${w.cond === "preowned" ? ` (${w.year})` : ""}`;
export const condLabel = (w: Watch) => (w.cond === "new" ? "New" : w.cond === "preowned" ? "Pre-owned" : "Available to order");
/** Image URLs: real photos if present (public/photos/<slug>-1.webp), else the generated illustration. */
export const PHOTOS: Record<string, number> = {
  "american-eagle-silver-coin": 2,
  "bvlgari-serpenti-bracelet": 1,
  "cartier-love-bracelet": 2,
  "cartier-santos-de-cartier-large-wssa0018": 1,
  "cartier-tank-must-large-new": 2,
  "grand-seiko-snowflake": 4,
  "hermes-clic-h-bracelet": 1,
  "hublot-classic-fusion": 1,
  "longines-hydroconquest": 2,
  "luxury-watch-cleaning-kit": 1,
  "luxury-watch-winder": 2,
  "nba-rookie-card-collection": 3,
  "omega-seamaster-diver-300m-blue-new": 3,
  "pokemon-scarlet-violet-booster-box": 4,
  "psa-graded-charizard-card": 2,
  "rolex-datejust-41-silver-dial": 1,
  "rolex-gmt-master-ii-126710blro-2021": 2,
  "rolex-submariner-date-126610ln-2023": 1,
  "rolex-cosmograph-daytona-126500ln-white-2024": 2,
  "omega-speedmaster-moonwatch-professional-new": 1,
  "tag-heuer-carrera-chronograph-cbn2011-new": 1,
  "breitling-navitimer-b01-43-ab0138-2022": 1,
  "patek-philippe-nautilus-5811-1g-001": 1,
  "audemars-piguet-royal-oak-15510st-blue-2023": 1,
  "tudor-black-bay-58-m79030n-new": 2,
  "patek-philippe-calatrava": 1,
  "iwc-big-pilot": 1,
  "oris-aquis-date": 1,
  "van-cleef-alhambra-necklace": 1,
  "tiffany-t-bracelet": 1,
  "premium-watch-storage-box": 1,
  "nfl-patrick-mahomes-card": 1,
  "canadian-maple-leaf-gold-coin": 1,
  "yu-gi-oh-blue-eyes-white-dragon": 1,
};
/** Photos that may not show the exact version listed. The note names the known difference and shows under the photo; delete the entry once a photo of the real piece is in. */
export const REF_NOTES: Record<string, string> = {
  "rolex-submariner-date-126610ln-2023": "It may show an earlier Submariner Date than the 126610LN listed here.",
  "rolex-cosmograph-daytona-126500ln-white-2024": "It shows a white-dial Daytona and may be the earlier 116500LN, not the 126500LN listed here.",
  "omega-speedmaster-moonwatch-professional-new": "It may show an earlier Speedmaster Professional than the reference listed here.",
  "tag-heuer-carrera-chronograph-cbn2011-new": "It shows a black dial on a rubber strap. This listing is the blue dial on a steel bracelet.",
  "breitling-navitimer-b01-43-ab0138-2022": "It shows an earlier black-dial Navitimer on a steel bracelet, so dial details differ from the reference listed here.",
  "patek-philippe-nautilus-5811-1g-001": "It shows an earlier Nautilus. This listing is the 5811/1G in white gold.",
  "audemars-piguet-royal-oak-15510st-blue-2023": "It shows an earlier blue-dial Royal Oak with a different dial logo from the 15510ST listed here.",
  "tudor-black-bay-58-m79030n-new": "It shows the watch on leather and fabric straps. This listing comes on the steel bracelet.",
  "patek-philippe-calatrava": "It shows one Calatrava version, in yellow gold.",
  "iwc-big-pilot": "It shows one Big Pilot version, with a black dial and a brown strap.",
  "oris-aquis-date": "It shows one Aquis Date version, with a green dial.",
  "van-cleef-alhambra-necklace": "It shows one Alhambra version, a single white motif in yellow gold.",
  "tiffany-t-bracelet": "It shows one Tiffany T version, a thin white-metal wire bracelet.",
  "premium-watch-storage-box": "It shows a green ten-slot box. The box you receive may differ.",
  "nfl-patrick-mahomes-card": "It shows a 2017 Donruss Optic card graded PSA 10. The card, grade and certification number may differ.",
  "canadian-maple-leaf-gold-coin": "It shows the 1/2 oz coin, dated 2022. Ask us to confirm the weight and year.",
  "yu-gi-oh-blue-eyes-white-dragon": "It is a card image, not a photo of the card for sale. The set code and edition may differ.",
};
/** Photo caption on a product page. */
export const refCaption = (slug: string) => `Reference photo. ${REF_NOTES[slug]} Ask us for photos of the exact piece before you buy.`;
export const img = (w: Watch, i = 1) => (PHOTOS[w.slug] ? `/photos/${w.slug}-${i}.webp` : `/img/w/${w.slug}.svg`);
/** Image for places with no caption (structured data, social cards, home hero, bag): never a reference photo. */
export const exactImg = (w: Watch) => (REF_NOTES[w.slug] ? `/img/w/${w.slug}.svg` : img(w));
/** Product page <title>, e.g. "Pre-Owned Rolex Submariner Date 126610LN (2023) for Sale". Brand and reference always stay;
 *  if it's over 65 chars, "for Sale", then the year, then trailing model words are dropped. */
export const productTitle = (w: Watch) => {
  if (toOrder(w) && w.title) return w.title;
  const c = w.cond === "new" ? "New " : w.cond === "preowned" ? "Pre-Owned " : "", y = w.cond === "preowned" ? ` (${w.year})` : "";
  const words = w.model.replace(/,/g, "").split(/\s+/);
  for (let n = words.length; n >= 1; n--) {
    if (n < words.length && /^(Co-Axial|Master|Chronometer|de)$/.test(words[n - 1]!)) continue; // don't end on a half phrase
    const base = `${c}${w.brand} ${n === words.length ? w.model : words.slice(0, n).join(" ")} ${w.ref}`;
    const t = [`${base}${y} for Sale`, `${base}${y}`, base].find((x) => x.length <= 65);
    if (t) return t;
  }
  return `${w.brand} ${words[0]} ${w.ref}`;
};
/** Descriptive alt text for watch images (says "illustration" until real photos are added). */
export const photoCount = (w: Watch) => PHOTOS[w.slug] ?? 0;
export const imgAlt = (w: Watch) => `${toOrder(w) ? "" : `${condLabel(w)} `}${watchTitle(w)}${REF_NOTES[w.slug] ? ", reference photo" : PHOTOS[w.slug] ? "" : ", illustration"}`;
/** Validates checkout items: only purchasable watches with a real price. Price-on-request pieces are refused (they go to an inquiry). */
export function orderLines(slugs: string[]): { ok: true; items: { slug: string; name: string; price_usd: number }[] } | { ok: false; error: string } {
  if (!slugs.length || slugs.length > 20) return { ok: false, error: "Your bag is empty." };
  const items: { slug: string; name: string; price_usd: number }[] = [];
  for (const s of slugs) {
    const w = BY_SLUG.get(s);
    if (w && onRequest(w)) return { ok: false, error: `The ${watchTitle(w)} is price on request — please ask us for a quote at /watch/${w.slug}.` };
    if (w && toOrder(w)) return { ok: false, error: `The ${watchTitle(w)} is sourced to order — please ask us to confirm it at /watch/${w.slug}.` };
    if (!purchasable(w)) return { ok: false, error: "A watch in your bag is no longer available." };
    items.push({ slug: w.slug, name: watchTitle(w), price_usd: w.price });
  }
  return { ok: true, items };
}
