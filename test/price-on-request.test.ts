// Price-on-request listings must never be purchasable: run with `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { BY_SLUG, WATCHES, onRequest, orderLines, productTitle, purchasable, toOrder } from "../src/catalog";

const por = WATCHES.filter(onRequest);
const priced = WATCHES.filter((w) => !toOrder(w) && !w.sold);
const toOrderPriced = WATCHES.filter((w) => toOrder(w) && !onRequest(w));

test("catalog has price-on-request listings with no price, year or set", () => {
  assert.ok(por.length > 0);
  for (const w of por) {
    assert.equal(w.price, undefined, w.slug);
    assert.equal(w.year, undefined, w.slug);
    assert.equal(w.set, undefined, w.slug);
    assert.equal(purchasable(w), false, w.slug);
  }
});

test("existing priced listings stay purchasable (backwards compatible)", () => {
  assert.ok(priced.length > 0);
  for (const w of priced) assert.equal(purchasable(w), true, w.slug);
  const ok = orderLines([priced[0]!.slug]);
  assert.equal(ok.ok, true);
  if (ok.ok) assert.equal(ok.items[0]!.price_usd, priced[0]!.price);
});

test("checkout refuses a price-on-request watch, alone or mixed with priced ones", () => {
  for (const w of por) {
    const r = orderLines([w.slug]);
    assert.equal(r.ok, false, w.slug);
    if (!r.ok) assert.match(r.error, /price on request/i);
    assert.equal(orderLines([priced[0]!.slug, w.slug]).ok, false, w.slug);
  }
});

test("priced watches sourced to order have a price but no stock claim, and checkout refuses them", () => {
  assert.ok(toOrderPriced.length > 0);
  for (const w of toOrderPriced) {
    assert.ok(typeof w.price === "number" && w.price > 0, w.slug);
    assert.equal(w.year, undefined, w.slug);
    assert.equal(w.set, undefined, w.slug);
    assert.equal(purchasable(w), false, w.slug);
    assert.ok(w.slug.length <= 50, `${w.slug} ${w.slug.length}`);
    const r = orderLines([w.slug]);
    assert.equal(r.ok, false, w.slug);
    if (!r.ok) assert.match(r.error, /sourced to order/i);
  }
});

test("checkout refuses unknown, sold and empty bags", () => {
  assert.equal(orderLines([]).ok, false);
  assert.equal(orderLines(["no-such-watch"]).ok, false);
  const sold = WATCHES.find((w) => w.sold);
  if (sold) assert.equal(orderLines([sold.slug]).ok, false);
});

test("SEO fields: unique slugs, titles ≤ 65, meta 140–160", () => {
  assert.equal(BY_SLUG.size, WATCHES.length);
  const titles = new Set<string>();
  for (const w of WATCHES) {
    const t = productTitle(w);
    assert.ok(t.length <= 65, `${w.slug}: ${t.length}`);
    assert.ok(!titles.has(t), `duplicate title ${t}`); titles.add(t);
  }
  for (const w of WATCHES.filter(toOrder)) assert.ok(w.meta.length >= 140 && w.meta.length <= 160, `${w.slug} meta ${w.meta.length}`);
});
