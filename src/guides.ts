// Watch guides (SEO). Served at /guides/<slug>. Append new guides at the end.
// Body: markdown subset — "## " / "### " headings, "- " or "1. " lists, **bold**, [text](/link). Internal links must be real URLs
// (/watches, /pre-owned, /new, /brands/<slug>, /watch/<slug>, /wholesale, /authenticity, /how-to-pay, /shipping, /returns, /faq, /canada, /contact).
// Never: fake reviews, invented statistics, prices in guide text, promises beyond src/site.ts PROMISES.
export type Guide = { slug: string; title: string; description: string; published: string; updated?: string; keyword: string; body: string };

export const GUIDES: Guide[] = [
  {
    slug: "how-to-tell-if-a-rolex-is-real",
    title: "How to Tell if a Rolex Is Real: A Buyer's Checklist",
    description: "The checks a watchmaker uses to authenticate a Rolex — serial and reference, dial printing, cyclops, rehaut, bracelet codes and movement — before you buy pre-owned.",
    published: "2026-11-25",
    keyword: "how to tell if a rolex is real",
    body: `Counterfeit Rolex watches have become very good from a distance. Up close, and with the right checks, they still give themselves away. This is the checklist we use before any pre-owned Rolex is listed on [our pre-owned page](/pre-owned).

## 1. Match the reference and the serial
Every modern Rolex has a model reference engraved between the lugs at 12 o'clock and a serial number engraved on the rehaut (the inner ring between dial and crystal) at 6 o'clock. The reference must match the model, dial and bezel in front of you, and the serial should match the warranty card if the watch has papers. A reference that does not exist for that dial colour, or a serial that differs from the papers, is the first red flag.

## 2. Look at the rehaut
Since the mid-2000s Rolex engraves "ROLEX ROLEX ROLEX" around the rehaut. On a genuine watch the letters are crisp, evenly spaced and line up exactly with the minute markers. Fakes often show uneven depth or letters that drift out of alignment.

## 3. Check the dial printing under magnification
Use a 10x loupe. Genuine dials have sharp, raised printing with clean edges and perfectly even spacing; applied hour markers sit straight and are filled with even lume. Smudged letters, rough edges on the crown logo or lume that glows unevenly suggest a replacement or fake dial.

## 4. The cyclops lens
On date models the cyclops magnifies the date about 2.5 times, so the date fills the lens. Many fakes magnify less and the date looks small and floating.

## 5. Weight and finishing
Oystersteel and solid gold feel dense. Bracelet links should be solid, end links should fit the case with no gaps, and the clasp should close with a firm, precise click. Brushed and polished surfaces meet in clean lines.

## 6. The movement
This is the only check that is conclusive. A watchmaker opens the caseback and identifies the calibre — a genuine Rolex movement has specific finishing, engravings and parts. On a timing machine it should run within chronometer tolerance. We do this for every watch; see [how we authenticate](/authenticity).

## 7. Box and papers are helpful, not proof
Papers can be faked as well. They add value and history, but they only count when the serial and reference match the watch. Read [what "box and papers" means](/guides/box-and-papers-explained).

## Buy from someone who guarantees it
The simplest protection is a seller who opens the watch, puts the result in writing and refunds you in full if it is ever shown not to be genuine. Every Rolex in our collection comes with that guarantee — browse [pre-owned Rolex watches](/brands/rolex) or ask us for a live video of any piece.`,
  },
  {
    slug: "buying-a-luxury-watch-with-crypto",
    title: "Buying a Luxury Watch With Crypto: How It Works and How to Stay Safe",
    description: "How paying for a Rolex, Patek Philippe or Omega with Bitcoin, Ethereum, USDT or USDC works, how the amount is set, and the checks that keep your payment safe.",
    published: "2026-11-25",
    keyword: "buy luxury watch with crypto",
    body: `More watch buyers in the US and Canada now pay with crypto. It is fast, it works across borders and it avoids card limits on large purchases. It also cannot be reversed, so the process and the seller matter. Here is how it works with us and what to check with any dealer.

## Which coins can you use?
We accept **Bitcoin (BTC)**, **Ethereum (ETH)**, **Tether (USDT)** on TRC-20 or ERC-20 and **USD Coin (USDC)** on ERC-20. Stablecoins are the simplest: the dollar price is paid one-to-one, so the amount never moves while you send it.

## How the amount is set
Watch prices are set in US dollars. After checkout we email you the exact coin amount at the current market rate and the wallet address for your order. For BTC and ETH, send within the time given in the email so the rate still applies. Full steps are on [how to pay](/how-to-pay).

## Send on the right network
USDT exists on several networks. Sending USDT on the wrong network to an address can mean the funds are lost. Always copy the address and network exactly from the email for your order, and send a small test amount first if you are unsure.

## Safety checks before you pay
- **Only use payment details from the email carrying your order number.** A real dealer never changes wallet addresses by text, social media or a phone call.
- **Ask for a live video** of the exact watch with today's date on a piece of paper.
- **Get the authenticity guarantee in writing.** Ours is a full refund if the watch is ever shown not to be genuine — see [our authenticity guarantee](/authenticity).
- **Check returns and shipping.** Insured, signed-for delivery and a return window protect you after payment. See [shipping](/shipping) and [returns](/returns).

## Taxes and records
Spending crypto can be a taxable event in both the US and Canada. Keep the order confirmation and the transaction hash; your accountant will want both.

## Ready to buy?
Browse [new watches](/new) and [pre-owned watches](/pre-owned), add one to your bag and choose crypto at checkout. Questions first? [Contact us](/contact).`,
  },
  {
    slug: "box-and-papers-explained",
    title: "Box and Papers Explained: Does a Full Set Matter When Buying a Watch?",
    description: "What box and papers means for a pre-owned Rolex, Omega or Patek Philippe, why a full set holds value, and what to check before paying more for one.",
    published: "2026-11-25",
    keyword: "watch box and papers",
    body: `"Box and papers" is the first thing many buyers look for on a pre-owned luxury watch. It usually adds to the price, so it is worth knowing what it really means.

## What counts as "papers"?
The papers are the brand's warranty card or certificate, dated and stamped when the watch was first sold, with the serial number and reference. For modern Rolex watches this is a plastic warranty card; older watches had paper certificates. Manuals, hang tags and the outer box are nice extras but are not the papers.

## Full set, papers only, watch only
- **Box and papers (full set):** original box, warranty card and usually tags and booklets.
- **Papers only:** the warranty card without the original box.
- **Watch only:** no papers. The watch can be just as genuine; it simply has less documented history.
Every listing in [our collection](/watches) says which of these you get.

## Why a full set holds value
Papers show where and when the watch was first sold and that the serial matches. Collectors pay more for that history, and a full set is usually easier to resell later.

## What to check
- The serial on the card must match the serial on the watch.
- The reference on the card must match the model and dial.
- The date and the dealer stamp should be plausible for that model's production years.
Papers can be faked, so they do not replace a physical inspection. Read [how to tell if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real).

## Is a watch without papers worth buying?
Yes, if it has been authenticated by someone who opens the case and guarantees the result. A watch-only piece is often the better value if you plan to wear it rather than resell it. Every watch we sell, with or without papers, carries [our authenticity guarantee](/authenticity).`,
  },
  {
    slug: "buying-a-luxury-watch-from-the-us-in-canada",
    title: "Buying a Luxury Watch From the US in Canada: Shipping, Duties and GST/HST",
    description: "What Canadian buyers should know when ordering a Rolex, Omega or Cartier from a US dealer: insured shipping, customs paperwork, duties, GST/HST and returns.",
    published: "2026-11-25",
    keyword: "buy luxury watch canada",
    body: `The US pre-owned market is the largest in North America, so many Canadian collectors look south for the reference they want. Here is what to expect when the watch crosses the border.

## Shipping
We ship to every province and territory with full insurance until the parcel is signed for. See [shipping to Canada](/canada) and [shipping & insurance](/shipping).

## Customs paperwork
Every Canadian parcel travels with a commercial invoice showing the true value and the watch's country of manufacture. Under-declaring the value is illegal and also leaves the watch under-insured, so we never do it.

## Duties and GST/HST
Canada charges GST, or HST in participating provinces, on imported goods, and duty may apply depending on how the watch is classified and where it was made. These are collected by the carrier at delivery. The Canada Border Services Agency publishes the current rules; check them or ask the carrier for an estimate before you buy.

## Paying from Canada
Canadian buyers can pay with crypto (BTC, ETH, USDT, USDC) or an international bank wire in US dollars. Prices on our site show an approximate Canadian-dollar figure; the order is charged in US dollars. See [how to pay](/how-to-pay).

## Returns from Canada
Our [return window](/returns) applies to Canadian orders too. Returns go back insured with a customs declaration marking them as returned goods.

## Find your watch
Browse [pre-owned](/pre-owned) and [new](/new) watches, or [contact us](/contact) for a reference you can't find.`,
  },
  {
    slug: "rolex-submariner-buying-guide",
    title: "Rolex Submariner Buying Guide: Which Pre-Owned Reference to Buy",
    description: "Compare the modern Rolex Submariner references — 16610, 116610LN, 126610LN and the no-date models — and learn what to check before buying one pre-owned.",
    published: "2026-12-04",
    keyword: "rolex submariner buying guide",
    body: `The Submariner is the watch many people picture when they hear the word Rolex, and it is one of the most traded luxury watches on the pre-owned market. That is good news for buyers: there is plenty of choice. It also means there are many generations that look alike at first glance but wear, run and hold value differently. This guide walks through the modern references, what changed between them and the checks to make before you pay for one.

## Date or no-date?
Every modern generation comes in two versions. The **Submariner Date** has a date window with the cyclops magnifier at 3 o'clock. The **no-date Submariner** has a clean, symmetrical dial and is closer to the original tool watch. Neither is "better" — the choice is mostly about looks. The no-date models are often a little thinner and lighter on the wrist, while the Date is the version most people recognise.

## The modern references compared
These are the generations you will see most often on the pre-owned market in the US and Canada.

### Submariner Date 16610 (about 1988–2010)
- 40 mm case with slim lugs and an aluminium bezel insert that fades with time.
- Calibre 3135 automatic movement.
- Earlier examples have a lighter, folded-link bracelet; later ones gained solid end links.
- Lume changed over the years from tritium to Luminova to Super-LumiNova, and the dial printing tells you which.
The 16610 appeals to buyers who want a "neo-vintage" feel without the fragility of a truly vintage watch. Its aluminium bezel can show attractive wear, but a replaced insert is common, so check it carefully.

### Submariner Date 116610LN (2010–2020)
- 40 mm "maxi" case with broader lugs and crown guards.
- Black Cerachrom ceramic bezel that resists scratching and fading.
- Calibre 3135 movement, larger hour markers and blue-glowing Chromalight lume.
- Solid Oyster bracelet with the Glidelock clasp, which adjusts the length in small steps without tools.
This generation feels more substantial on the wrist than the 16610. If you like a bold tool-watch look, it is a strong all-rounder.

### Submariner Date 126610LN (2020–present)
- 41 mm case with slimmer lugs than the 116610, so it wears more like the classic proportions.
- Calibre 3235 movement with a power reserve of about 70 hours, so it can sit over a weekend and keep running.
- A small Rolex crown printed between "SWISS" and "MADE" at 6 o'clock on the dial.
- Ceramic bezel, Glidelock clasp and the same 300 m water resistance as its predecessors.
For most buyers who want a modern Submariner to wear every day, this is the reference to start with. See our [2023 Submariner Date 126610LN](/watch/rolex-submariner-date-126610ln-2023) listing for an example of how we describe one.

### The no-date models: 14060, 114060 and 124060
- **14060 / 14060M:** the slim 40 mm no-date with an aluminium bezel, made until the early 2010s.
- **114060:** the no-date version of the maxi-case generation, with a ceramic bezel.
- **124060:** the current 41 mm no-date, with the calibre 3230 and about 70 hours of reserve.
If you want the cleanest look and a slightly lighter watch, these are worth comparing side by side with the Date versions.

## What to check on a pre-owned Submariner
The reference tells you which generation you are buying. The condition and originality tell you whether it is a good example. Before you buy, go through these points — and read our full [checklist for telling if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real).

### 1. Reference, serial and parts must agree
The reference engraved between the lugs must match the dial, bezel, hands and movement of that generation. A 116610LN with a 16610-style dial, or a 126610LN with a 3135 movement, is a mixed watch and worth less than an original one.

### 2. The bezel
Turn it all the way round. It should rotate in one direction only, with firm, even clicks, and line up exactly with the minute markers at each click. On aluminium-bezel watches, check whether the insert is original to the watch; on ceramic bezels, look for chips at the edges.

### 3. Dial, hands and lume
Under a loupe the printing should be crisp and the hands should match the dial's lume colour and age. Service replacement dials and hands are normal on older watches and not a problem if the seller tells you, but they change the value of a collectible 16610 or 14060.

### 4. Case and polishing
Look at the lug edges and the bevel between the brushed and polished surfaces. Heavy polishing rounds off these lines and cannot be undone. Light wear is expected on a watch that has been worn; soft, rounded edges on a recent reference suggest aggressive refinishing.

### 5. Bracelet and clasp
Hold the watch by the case with the bracelet hanging down. A little flex is normal, but a bracelet that droops in a curve has stretch in the pins and links. Open and close the clasp several times and try the Glidelock extension on newer models.

### 6. Service history and water resistance
Ask when the watch was last serviced and by whom. A Submariner is a dive watch, so a pressure test after any case opening matters. Every watch we list is opened, timed and pressure-tested by a watchmaker before it goes on sale — [see how we authenticate](/authenticity).

### 7. Box and papers
A full set adds documented history and helps resale, but only when the serial on the card matches the watch. Read [box and papers explained](/guides/box-and-papers-explained) before paying extra for one.

## Which Submariner should you buy?
- **For daily wear with the latest movement:** a 126610LN or 124060.
- **For a modern look with proven parts:** a 116610LN or 114060.
- **For slimmer, classic proportions and a touch of age:** a 16610 or 14060, ideally with a clear service record.
- **For resale value later:** any reference in original condition with matching box and papers.

Whatever you choose, buy the watch and the seller together: an independent watchmaker's check, a written authenticity guarantee and a return window protect you far more than any single feature of the watch.

## Find your Submariner
Browse our [pre-owned watches](/pre-owned) and [Rolex collection](/brands/rolex). Every pre-owned piece comes with our 12-month Aurelium mechanical warranty, a 14-day return window and our full-refund authenticity guarantee. Looking for a specific reference or dial? [Contact us](/contact) and we will tell you what we can find. Buying from Canada? See [shipping to Canada](/canada).`,
  },
];
export const GUIDE_BY_SLUG = new Map(GUIDES.map((g) => [g.slug, g]));
