// Internal linking helpers (SC-056): brand ↔ guides ↔ watch pages.
// Guides are matched to brands by their slug, so new guides are picked up automatically.
import { BRANDS } from "./catalog";
import { GUIDES, GUIDE_BY_SLUG, type Guide } from "./guides";

const BRAND_MATCH: Record<string, RegExp> = {
  rolex: /rolex/, omega: /omega/, "patek-philippe": /patek/, "audemars-piguet": /audemars|royal-oak/, cartier: /cartier/,
  tudor: /tudor/, "tag-heuer": /tag-heuer/, breitling: /breitling/, iwc: /(^|-)iwc(-|$)/, "grand-seiko": /grand-seiko/,
  hublot: /hublot/, longines: /longines/, oris: /(^|-)oris(-|$)/,
  "vacheron-constantin": /vacheron/, "girard-perregaux": /girard|laureato/, zenith: /zenith/, seiko: /(^|[^d]-)seiko/,
};
/** Guides that help with any brand (used to fill gaps). */
const GENERAL = ["box-and-papers-explained", "buying-a-luxury-watch-with-crypto", "how-to-buy-a-pre-owned-watch-in-canada", "sales-tax-on-watches-bought-online-by-state"];
/** Strongest guides, featured on the home page. */
export const HOME_GUIDES = ["how-to-tell-if-a-rolex-is-real", "rolex-submariner-buying-guide", "where-to-buy-a-pre-owned-rolex-online-safely", "buying-a-luxury-watch-with-crypto", "box-and-papers-explained", "audemars-piguet-royal-oak-buying-guide"];
export const HOME_GUIDES_MORE = ["rolex-datejust-buying-guide", "rolex-daytona-buying-guide", "rolex-gmt-master-ii-buying-guide", "omega-speedmaster-moonwatch-buying-guide", "omega-seamaster-diver-300m-buying-guide", "patek-philippe-aquanaut-vs-nautilus", "cartier-santos-buying-guide", "tudor-black-bay-58-vs-rolex-submariner", "breitling-navitimer-b01-43-buying-guide", "buying-a-luxury-watch-from-the-us-in-canada"];

const bySlug = (s: string) => GUIDE_BY_SLUG.get(s);
const uniq = (gs: (Guide | undefined)[]) => { const seen = new Set<string>(); return gs.filter((g): g is Guide => !!g && !seen.has(g.slug) && !!seen.add(g.slug)); };

/** Guides written about a brand (newest first). */
export const brandGuides = (brandSlug: string) => { const re = BRAND_MATCH[brandSlug]; return re ? GUIDES.filter((g) => re.test(g.slug)).reverse() : []; };
/** Brand guides, topped up with general buying guides to at least `min`. */
export const guidesForBrand = (brandSlug: string, min = 4) => { const own = brandGuides(brandSlug); return own.length >= min ? own : uniq([...own, ...GENERAL.map(bySlug)]).slice(0, Math.max(min, own.length)); };
/** Brands a guide is about. */
export const guideBrands = (g: Guide) => BRANDS.filter((b) => BRAND_MATCH[b.slug]?.test(g.slug));
/** "Read next" links for a product page: its own guides first, then brand and general guides, at least 3. */
export function readNext(own: [string, string][] | undefined, brandSlug: string): [string, string][] {
  const out: [string, string][] = [...(own ?? [])];
  for (const g of guidesForBrand(brandSlug, 3)) {
    if (out.length >= 3) break;
    const href = `/guides/${g.slug}`;
    if (!out.some(([h]) => h === href)) out.push([href, g.title]);
  }
  return out;
}
/** Related guides for a guide page: same-brand guides first, then the next guides in publishing order. */
export function relatedGuides(g: Guide, n = 3) {
  const same = guideBrands(g).flatMap((b) => brandGuides(b.slug));
  const i = GUIDES.findIndex((x) => x.slug === g.slug);
  const next = Array.from({ length: GUIDES.length }, (_, k) => GUIDES[(i + 1 + k) % GUIDES.length]);
  return uniq([...same, ...next]).filter((x) => x.slug !== g.slug).slice(0, n);
}
