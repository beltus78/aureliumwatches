// Products restored from the pre-rebuild store (Beltus's product CSVs, 2026-12-23).
// Prices are the CSV "Sale Price". The CSV gives no reference, year, condition or set, so none is stated here and these
// items are not purchasable online: the page shows the price and routes to an inquiry. Once an item's details are known,
// move a watch into WATCHES (catalog.ts) with the same slug. Slugs match the old /product/<slug> URLs.
import { BRANDS, PHOTOS, REF_NOTES, type Look } from "./catalog";
import type { Art } from "./item-svg";

export type ItemKind = "watch" | "jewelry" | "collectibles" | "accessories";
export type Item = {
  slug: string; kind: ItemKind; brand?: string; name: string; price: number; // USD
  type: string; blurb: string; ask: string; // ask: what the buyer should have confirmed for this kind of piece
  look?: Look; art?: Art; sold?: boolean; guides?: [string, string][];
};

const WATCH_ASK = "the exact reference, year, condition, and box and papers";
const JEWEL_ASK = "the size, metal, condition, and box and papers";

export const ITEMS: Item[] = [
  { slug: "rolex-datejust-41-silver-dial", kind: "watch", brand: "Rolex", name: "Datejust 41, Silver Dial", price: 10900, type: "Dress watch", ask: WATCH_ASK,
    blurb: "The Datejust 41 with a silver dial: Rolex's classic three-hand watch with the date at 3 o'clock under a magnifying lens. The silver dial is the most understated choice in the range and works with a suit or a T-shirt.",
    look: { shape: "round", metal: "steel", dial: "#dfe1e2", bezel: "fluted", strap: "jubilee", date: true, hands: "dauphine" } },
  { slug: "longines-hydroconquest", kind: "watch", brand: "Longines", name: "HydroConquest", price: 1900, type: "Dive watch", ask: WATCH_ASK,
    blurb: "The HydroConquest is Longines' dive watch: a rotating diving bezel, bold luminous markers and a sporty case at an accessible price for a Swiss luxury brand. It is made in several sizes and dial colors.",
    look: { shape: "round", metal: "steel", dial: "#17335f", bezel: "dive", bezelColor: "#17335f", strap: "oyster", date: true, hands: "sword" } },
  { slug: "patek-philippe-calatrava", kind: "watch", brand: "Patek Philippe", name: "Calatrava", price: 25000, type: "Dress watch", ask: WATCH_ASK,
    blurb: "The Calatrava is Patek Philippe's round dress watch, a line that began in 1932. A slim case, a clean dial and a leather strap: nothing on it that does not need to be there. Many references exist, in different golds, sizes and dials.",
    look: { shape: "round", metal: "yellow", dial: "#f1ede2", bezel: "plain", strap: "leather", strapColor: "#3a2417", hands: "dauphine" } },
  { slug: "hublot-classic-fusion", kind: "watch", brand: "Hublot", name: "Classic Fusion", price: 9500, type: "Sport-dress watch", ask: WATCH_ASK,
    blurb: "The Classic Fusion is the slimmer, dressier side of Hublot: a round case with exposed bezel screws and a simple baton dial, usually on a rubber or rubber-lined strap. It is made in several sizes and case materials.",
    look: { shape: "round", metal: "steel", dial: "#101216", bezel: "plain", strap: "rubber", strapColor: "#17191d", date: true, hands: "sword" } },
  { slug: "iwc-big-pilot", kind: "watch", brand: "IWC Schaffhausen", name: "Big Pilot's Watch", price: 12000, type: "Pilot's watch", ask: WATCH_ASK,
    blurb: "The Big Pilot is IWC's large aviation watch, with a high-contrast dial made to be read at a glance and an oversized crown inspired by mid-century observer's watches. It comes in more than one size, so check the diameter against your wrist.",
    look: { shape: "round", metal: "steel", dial: "#0e0f12", bezel: "plain", strap: "leather", strapColor: "#2c1c13", date: true, hands: "sword" } },
  { slug: "grand-seiko-snowflake", kind: "watch", brand: "Grand Seiko", name: "Snowflake", price: 4800, type: "Everyday watch", ask: WATCH_ASK,
    blurb: "The Snowflake is the best-known Grand Seiko, named after its white textured dial, which recalls wind-blown snow. It runs on Spring Drive, a mainspring-powered movement regulated electronically, so the blue seconds hand glides without ticking.",
    look: { shape: "round", metal: "white", dial: "#f4f5f5", bezel: "plain", strap: "oyster", date: true, hands: "dauphine", accent: "#2b4f9c" } },
  { slug: "oris-aquis-date", kind: "watch", brand: "Oris", name: "Aquis Date", price: 2400, type: "Dive watch", ask: WATCH_ASK,
    blurb: "The Aquis Date is Oris's modern dive watch, with a rotating diving bezel, a date window and a bracelet that flows into the case. It is made in several sizes and dial colors.",
    look: { shape: "round", metal: "steel", dial: "#12484a", bezel: "dive", bezelColor: "#123c3e", strap: "integrated", date: true, hands: "sword" } },

  { slug: "cartier-love-bracelet", kind: "jewelry", brand: "Cartier", name: "Love Bracelet", price: 5500, type: "Bracelet", ask: JEWEL_ASK, art: "bangle-gold",
    blurb: "The Love bracelet dates from 1969: an oval bangle in two halves, closed with screws and marked with a screw-head motif. It is worn close to the wrist, so the size matters. Measure your wrist before you ask.",
    guides: [["/guides/cartier-love-bracelet-size-guide", "Cartier Love bracelet size guide"]] },
  { slug: "van-cleef-alhambra-necklace", kind: "jewelry", brand: "Van Cleef & Arpels", name: "Alhambra Necklace", price: 4800, type: "Necklace", ask: "the motif size, stone, metal, chain length, and box and papers", art: "necklace",
    blurb: "The Alhambra line dates from 1968 and is built around a four-leaf clover motif, a symbol of luck, framed in beaded gold. The motif comes in different sizes and stones." },
  { slug: "tiffany-t-bracelet", kind: "jewelry", brand: "Tiffany & Co.", name: "T Bracelet", price: 2400, type: "Bracelet", ask: JEWEL_ASK, art: "cuff",
    blurb: "A clean, modern bracelet from the Tiffany T line, whose shapes are drawn from the letter T. It wears well alone or stacked, and comes in different widths and metals." },
  { slug: "bvlgari-serpenti-bracelet", kind: "jewelry", brand: "Bvlgari", name: "Serpenti Bracelet", price: 6500, type: "Bracelet", ask: JEWEL_ASK, art: "serpent",
    blurb: "Serpenti is Bvlgari's snake motif: a flexible bracelet that wraps the wrist like a coiled serpent. Versions differ in metal, stones and number of coils." },
  { slug: "hermes-clic-h-bracelet", kind: "jewelry", brand: "Hermès", name: "Clic H Bracelet", price: 700, type: "Bracelet", ask: "the size, enamel color, hardware color, condition and packaging", art: "enamel",
    blurb: "A slim enamel bangle with a swivel H clasp that clicks shut. It is light, easy to stack and made in many colors." },

  { slug: "pokemon-scarlet-violet-booster-box", kind: "collectibles", brand: "Pokémon", name: "Scarlet & Violet Booster Box", price: 189, type: "Trading cards", ask: "the exact set, language and factory seal", art: "booster",
    blurb: "A booster box from the Pokémon Trading Card Game's Scarlet & Violet series. The series covers many sets, so ask which one this box is, and for photos of the seal." },
  { slug: "psa-graded-charizard-card", kind: "collectibles", brand: "Pokémon", name: "PSA Graded Charizard Card", price: 1299, type: "Graded card", ask: "the card's set and number, PSA grade and certification number", art: "slab",
    blurb: "A Charizard card in a PSA holder. The set, card number and grade decide the value, so ask for all three, plus the certification number, which you can look up yourself with PSA." },
  { slug: "nba-rookie-card-collection", kind: "collectibles", brand: "Sports cards", name: "NBA Rookie Card Collection", price: 299, type: "Trading cards", ask: "the list of players, sets, years and condition", art: "cards",
    blurb: "A group of NBA rookie cards sold together. Ask for the full card list and photos of the front and back before you decide." },
  { slug: "nfl-patrick-mahomes-card", kind: "collectibles", brand: "Sports cards", name: "Patrick Mahomes Card", price: 379, type: "Trading card", ask: "the set, year, card number and condition or grade", art: "card-red",
    blurb: "A Patrick Mahomes football card. Many have been printed, so ask for the exact set, year and card number, with photos of both sides." },
  { slug: "yu-gi-oh-blue-eyes-white-dragon", kind: "collectibles", brand: "Yu-Gi-Oh!", name: "Blue-Eyes White Dragon", price: 149, type: "Trading card", ask: "the set code, edition, rarity and condition", art: "card-blue",
    blurb: "One of the most recognizable cards in the Yu-Gi-Oh! Trading Card Game. It has been reprinted many times, so the set code and edition matter most." },
  { slug: "american-eagle-silver-coin", kind: "collectibles", brand: "Coins", name: "American Eagle Silver Coin", price: 99, type: "Silver coin", ask: "the year, finish and condition or grade", art: "coin-silver",
    blurb: "The American Silver Eagle has been struck by the United States Mint since 1986 and contains one troy ounce of silver. Ask for the year and whether it is a bullion or proof strike." },
  { slug: "canadian-maple-leaf-gold-coin", kind: "collectibles", brand: "Coins", name: "Canadian Maple Leaf Gold Coin", price: 2299, type: "Gold coin", ask: "the weight, year, condition and current price", art: "coin-gold",
    blurb: "The Gold Maple Leaf has been struck by the Royal Canadian Mint since 1979. It is made in several weights, so confirm the weight as well as the year." },

  { slug: "luxury-watch-winder", kind: "accessories", name: "Watch Winder", price: 249, type: "Watch care", ask: "the number of watches it holds, turns per day, power supply and dimensions", art: "winder",
    blurb: "A winder keeps an automatic watch running while you are not wearing it, so the time and date are right when you pick it up. It is for automatic watches only, not manual-wind or quartz." },
  { slug: "premium-watch-storage-box", kind: "accessories", name: "Watch Storage Box", price: 119, type: "Watch storage", ask: "the number of slots, material and dimensions", art: "box",
    blurb: "A lined box that keeps your watches apart, out of the dust and away from scratches. Ask for the slot size if you wear larger cases." },
  { slug: "luxury-watch-cleaning-kit", kind: "accessories", name: "Watch Cleaning Kit", price: 49, type: "Watch care", ask: "exactly what is included", art: "kit",
    blurb: "A care kit for cleaning the case and bracelet at home. Keep liquids away from leather straps, and from any watch whose water resistance has not been tested." },
];

export const ITEM_BY_SLUG = new Map(ITEMS.map((i) => [i.slug, i]));
export const itemName = (i: Item) => (i.brand && i.brand !== "Coins" && i.brand !== "Sports cards" && i.brand !== "Pokémon" || i.slug.startsWith("pokemon") ? `${i.brand} ${i.name}` : i.name);
export const itemPath = (i: Item) => `/${i.kind === "watch" ? "watch" : "shop"}/${i.slug}`;
export const itemImg = (i: Item, n = 1) => (PHOTOS[i.slug] ? `/photos/${i.slug}-${n}.webp` : `/img/w/${i.slug}.svg`);
/** Number of real photos (0 = illustration only). */
export const itemPhotos = (i: Item) => PHOTOS[i.slug] ?? 0;
export const itemAlt = (i: Item) => `${itemName(i)}${REF_NOTES[i.slug] ? ", reference photo" : PHOTOS[i.slug] ? "" : ", illustration"}`;
export const itemBrandSlug = (i: Item) => BRANDS.find((b) => b.name === i.brand && i.kind === "watch")?.slug ?? "";
export const watchItems = ITEMS.filter((i) => i.kind === "watch");

export const ITEM_PAGES: Record<Exclude<ItemKind, "watch">, { label: string; title: string; h1: string; intro: string; desc: string }> = {
  jewelry: { label: "Jewelry", title: "Designer Jewelry — Cartier, Van Cleef, Tiffany", h1: "Designer jewelry",
    intro: "Bracelets and necklaces from Cartier, Van Cleef & Arpels, Tiffany & Co., Bvlgari and Hermès.",
    desc: "Designer bracelets and necklaces from Cartier, Van Cleef & Arpels, Tiffany & Co., Bvlgari and Hermès, for buyers in the US and Canada. Ask for photos and details." },
  collectibles: { label: "Collectibles", title: "Collectibles — Trading Cards & Coins", h1: "Collectibles",
    intro: "Trading cards and coins, listed next to our watches.",
    desc: "Trading cards and coins for collectors in the US and Canada: Pokémon, NBA, NFL and Yu-Gi-Oh! cards, Silver Eagle and Gold Maple Leaf coins. Ask for photos and details." },
  accessories: { label: "Accessories", title: "Watch Accessories — Winders, Boxes & Care", h1: "Watch accessories",
    intro: "A winder, a storage box and a cleaning kit for the watches you already own.",
    desc: "Accessories for watch owners in the US and Canada: a watch winder for automatic watches, a lined storage box and a cleaning kit. Ask us for photos and full details." },
};
