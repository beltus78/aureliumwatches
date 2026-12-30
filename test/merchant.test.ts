// Google Merchant feed: only buyable watches with a photo of the exact version, at an accepted size.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { REF_NOTES, purchasable } from "../src/catalog";
import { merchantFeed, merchantPhotos, merchantWatches } from "../src/merchant";
import { watch } from "../src/pages";

/** Width and height from a WebP header (VP8, VP8L or VP8X). */
function webpSize(file: string): [number, number] {
  const b = readFileSync(file), t = b.toString("latin1", 12, 16);
  if (t === "VP8X") return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  if (t === "VP8L") { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

test("feed lists only buyable watches with exact photos of at least 500 x 500", () => {
  const ws = merchantWatches(), xml = merchantFeed();
  assert.ok(ws.length > 0);
  assert.equal(xml.match(/<item>/g)!.length, ws.length);
  assert.doesNotMatch(xml, /\.svg|undefined|NaN|\[/);
  for (const w of ws) {
    assert.ok(purchasable(w) && !REF_NOTES[w.slug], w.slug);
    assert.ok(w.slug.length <= 50, `${w.slug}: Google product ids are 50 characters at most`);
    for (const p of merchantPhotos(w)) { const [a, b] = webpSize(`public${p}`); assert.ok(a >= 500 && b >= 500, `${p} is ${a}x${b}; leave it out in USE_PHOTOS (src/merchant.ts)`); }
  }
});

test("feed and product page agree on id, price and photo", () => {
  const xml = merchantFeed();
  for (const w of merchantWatches()) {
    const ld = watch("USD", w.slug)!.jsonLd!.find((j) => (j as any)["@type"] === "Product") as any;
    assert.ok(xml.includes(`<g:id>${ld.sku}</g:id>`) && xml.includes(`<g:price>${ld.offers.price.toFixed(2)} USD</g:price>`) && xml.includes(`<g:image_link>${ld.image[0]}</g:image_link>`), w.slug);
  }
});
