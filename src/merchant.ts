// Google Merchant Center product feed (RSS 2.0), served at /feeds/google.xml.
// Lists only watches that can be bought online now AND have a photo of the exact version listed (no REF_NOTES entry, no illustration):
// Google rejects illustrations, generic images and quote-only products. A new listing joins by itself once it meets both.
import { PHOTOS, REF_NOTES, WATCHES, purchasable, watchTitle, type StockWatch, type Watch } from "./catalog";
import { SITE } from "./site";

/** Photo numbers to give Google, main photo first, where not every photo qualifies: at least 500 x 500 px and showing the whole watch first. */
const USE_PHOTOS: Record<string, number[]> = {
  "omega-seamaster-diver-300m-blue-new": [2], // 1 and 3 are under 500 px on one side
  "rolex-gmt-master-ii-126710blro-2021": [1], // 2 shows the bezel only
};
/** Photo paths fit for Google (feed and Product JSON-LD). Empty when there is no photo of the exact version. */
export const merchantPhotos = (w: Watch): string[] =>
  REF_NOTES[w.slug] || !PHOTOS[w.slug] ? [] : (USE_PHOTOS[w.slug] ?? Array.from({ length: PHOTOS[w.slug]! }, (_, i) => i + 1)).map((n) => `/photos/${w.slug}-${n}.webp`);

const COLORS = /\b(black|blue|white|silver|champagne|green|grey|gray|brown|gold|red|pink|ivory|cream|turquoise|yellow|orange|purple|beige)/i;
/** Plain dial color, e.g. "Bright blue, baton indexes" → "Blue". */
export const dialColor = (w: Watch) => {
  const c = w.dial.match(COLORS)?.[1]?.toLowerCase();
  return c ? c[0]!.toUpperCase() + c.slice(1) : undefined;
};

export const merchantWatches = () => WATCHES.filter((w): w is StockWatch => purchasable(w) && merchantPhotos(w).length > 0);

const x = (v: unknown) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!);
const tag = (k: string, v: unknown) => `<g:${k}>${x(v)}</g:${k}>`;

function item(w: StockWatch) {
  const [main, ...more] = merchantPhotos(w), color = dialColor(w);
  const specs = `Reference ${w.ref}. ${w.cond === "new" ? "New, unworn" : `Pre-owned, ${w.year}, ${w.grade?.toLowerCase()} condition`}. ${w.set}. Case: ${w.caseMm} mm, ${w.material}. Movement: ${w.movement}. Dial: ${w.dial}. Bracelet or strap: ${w.bracelet}. Water resistance: ${w.water}.`;
  return `<item>${[
    tag("id", w.slug), // same value as the Product JSON-LD sku
    tag("title", watchTitle(w)), tag("description", `${w.blurb} ${specs}`), tag("link", `${SITE.url}/watch/${w.slug}`),
    tag("image_link", SITE.url + main), ...more.slice(0, 10).map((p) => tag("additional_image_link", SITE.url + p)),
    tag("availability", "in_stock"), tag("price", `${w.price.toFixed(2)} USD`), tag("condition", w.cond === "new" ? "new" : "used"),
    tag("brand", w.brand), tag("mpn", w.ref), tag("google_product_category", 201), tag("product_type", `Watches > ${w.brand}`), // 201 = Apparel & Accessories > Jewelry > Watches
    ...(color ? [tag("color", color)] : []), tag("gender", "unisex"), tag("age_group", "adult"),
    // Free insured shipping to both countries; handling and transit match the JSON-LD and /shipping.
    ...["US", "CA"].map((c) => `<g:shipping>${tag("country", c)}${tag("price", "0.00 USD")}${tag("min_handling_time", 1)}${tag("max_handling_time", 2)}${tag("min_transit_time", 1)}${tag("max_transit_time", 2)}</g:shipping>`),
  ].join("")}</item>`;
}
export const merchantFeed = () =>
  `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>${x(SITE.name)}</title><link>${SITE.url}</link><description>New and pre-owned luxury watches</description>${merchantWatches().map(item).join("")}</channel></rss>`;
