// Restored items: priced but never purchasable online, and never clashing with the main catalog.
import { test } from "node:test";
import assert from "node:assert/strict";
import { BRANDS, BY_SLUG, orderLines } from "../src/catalog";
import { ITEMS, ITEM_BY_SLUG, itemBrandSlug } from "../src/items";

test("items have unique slugs, a price and an illustration", () => {
  assert.equal(ITEM_BY_SLUG.size, ITEMS.length);
  for (const i of ITEMS) {
    assert.equal(BY_SLUG.has(i.slug), false, i.slug);
    assert.ok(i.price > 0, i.slug);
    assert.ok(i.look || i.art, i.slug);
    if (i.kind === "watch") assert.ok(BRANDS.some((b) => b.slug === itemBrandSlug(i)), i.slug);
  }
});

test("checkout refuses items", () => {
  for (const i of ITEMS) assert.equal(orderLines([i.slug]).ok, false, i.slug);
});
