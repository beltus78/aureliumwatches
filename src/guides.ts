// Watch guides (SEO). Served at /guides/<slug>. Append new guides at the end.
// Body: markdown subset — "## " / "### " headings, "- " or "1. " lists, **bold**, [text](/link). Internal links must be real URLs
// (/watches, /pre-owned, /new, /brands/<slug>, /watch/<slug>, /wholesale, /authenticity, /how-to-pay, /shipping, /returns, /faq, /canada, /contact).
// Optional faq: [question, answer][] renders a FAQ block + FAQPage schema under the body.
// Never: fake reviews, invented statistics, prices in guide text, promises beyond src/site.ts PROMISES.
export type Guide = { slug: string; title: string; description: string; published: string; updated?: string; keyword: string; body: string; faq?: [string, string][] };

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
    updated: "2026-12-10",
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

## Buying a Rolex with crypto, step by step
Rolex is the brand most buyers ask about when paying with Bitcoin or stablecoins. The process is the same for every watch on the site:
1. Choose the watch, for example a [Submariner Date 126610LN](/watch/rolex-submariner-date-126610ln-2023), a [GMT-Master II 126710BLRO](/watch/rolex-gmt-master-ii-126710blro-2021) or a [Datejust 41](/watch/rolex-datejust-41-126334-blue-2022), and add it to your bag.
2. At checkout, enter your delivery details and choose BTC, ETH, USDT or USDC.
3. We reserve the watch and email you the exact amount, the network and the wallet address for your order.
4. Send the payment from your own wallet or exchange account. Once it is confirmed on the blockchain, we prepare the watch for dispatch.
5. The watch ships free, fully insured and signed for. See [shipping](/shipping).
Want to see the watch first? Ask for a live video before you pay. Browse all [Rolex watches](/brands/rolex).

## Network fees and confirmations
Your wallet or exchange charges a network fee to send the payment; that fee is separate from the watch price. BTC and ETH payments need a number of network confirmations before they count as received, which can take from a few minutes to longer when the network is busy. Stablecoins on TRC-20 usually confirm quickly.

## Returns when you paid in crypto
Our [return window](/returns) applies to crypto orders as well. Refunds are made in US dollars of the purchase price, by bank wire or in the stablecoin you paid with, as set out on the returns page.

## Taxes and records
Spending crypto can be a taxable event in both the US and Canada. Keep the order confirmation and the transaction hash; your accountant will want both.

## Ready to buy?
Browse [new watches](/new) and [pre-owned watches](/pre-owned), add one to your bag and choose crypto at checkout. Questions first? [Contact us](/contact).`,
    faq: [
      ["Can I buy a Rolex with Bitcoin?", "Yes. Every watch on the site, including Rolex, can be paid with Bitcoin, Ethereum, USDT (TRC-20 or ERC-20) or USDC (ERC-20). The exact amount and wallet address are emailed to you after checkout."],
      ["Which crypto is best for buying a watch?", "Stablecoins such as USDT and USDC are the simplest because they are pegged to the US dollar, so the amount does not change while you send it. BTC and ETH work too; send within the time given in the email so the quoted rate applies."],
      ["Is it safe to pay for a watch with crypto?", "Crypto payments cannot be reversed, so use only the payment details in the email that carries your order number, ask for a live video of the watch, and buy from a seller who guarantees authenticity in writing."],
      ["Do I pay tax when I buy a watch with crypto?", "Spending crypto can be a taxable event in the US and Canada, separate from any sales tax on the watch. Keep your order confirmation and the transaction hash for your accountant."],
    ],
  },
  {
    slug: "box-and-papers-explained",
    title: "Box and Papers Explained: Does a Full Set Matter When Buying a Watch?",
    description: "What box and papers means for a pre-owned Rolex, Omega or Patek Philippe, why a full set holds value, and what to check before paying more for one.",
    published: "2026-11-25",
    updated: "2026-12-10",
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

## Papers have changed over the years
Brands have changed the format of their papers several times. Older Rolex watches came with paper certificates and punched or stamped booklets; later watches came with a plastic warranty card; and recent watches use the brand's current card or digital warranty. Omega, Patek Philippe, Audemars Piguet and Cartier have their own formats too. When you buy, check that the papers are the right kind for the watch's age: a modern-style card with a watch from a much earlier era is a red flag.

## Service papers are useful too
A service invoice or service card from the brand or a respected watchmaker is not the same as the original papers, but it is valuable. It shows that the watch was opened, checked and serviced, and often records the serial number. For older watches without their original papers, a recent brand service record is one of the best forms of history you can get.

## How missing papers affect value
A full set generally sells for more than the same watch without papers, and the difference tends to be larger on collectible references and modern steel sports models. The difference is smaller on older or more everyday pieces, where condition and service history matter more. There is no fixed rule; compare similar watches with and without papers before you decide.

## Is a watch without papers worth buying?
Yes, if it has been authenticated by someone who opens the case and guarantees the result. A watch-only piece is often the better value if you plan to wear it rather than resell it. Every watch we sell, with or without papers, carries [our authenticity guarantee](/authenticity).

## What our listings tell you
Every listing states whether the watch comes with box and papers, papers only or as watch only, and the year on the papers where there are papers. Ask us for photos of the papers before you buy. Browse [pre-owned watches](/pre-owned) or read [where to buy a pre-owned Rolex online safely](/guides/where-to-buy-a-pre-owned-rolex-online-safely).`,
    faq: [
      ["What does box and papers mean on a watch?", "It means the watch comes with its original box and the brand's warranty card or certificate, dated and stamped when it was first sold, showing the serial and reference."],
      ["Is a Rolex without papers real?", "It can be completely genuine. Papers are only history; authenticity is proven by a watchmaker opening the watch and checking the movement, serial and parts."],
      ["Can I get replacement papers for my watch?", "Brands generally do not reissue original warranty papers. A service record from the brand is the usual way to add documented history to a watch that has lost its papers."],
      ["Should I pay more for a full set?", "If you plan to resell or collect, a full set is usually worth it. If you plan to wear the watch, a well-authenticated watch-only piece can be the better value."],
    ],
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
  {
    slug: "canada-watch-import-duty-and-sales-tax-by-province",
    title: "Watch Import Duty and Sales Tax in Canada, by Province",
    description: "Duty, GST, HST and PST on a luxury watch shipped from the US to every Canadian province and territory, with the 2026 rates and what the carrier collects.",
    published: "2026-12-10",
    keyword: "canada import duty on watches",
    body: `Canadian collectors often find the reference they want in the US. Before you order, it helps to know what the border will add. This guide covers the two parts of the bill, customs duty and sales tax, and then goes province by province. It is general information, not tax advice; the Canada Border Services Agency (CBSA) and your provincial finance ministry have the final word.

## Part 1: customs duty
Wrist watches fall under chapter 91 of the Canadian customs tariff (headings 9101 for watches with precious-metal cases and 9102 for other cases). In the 2026 tariff the Most-Favoured-Nation rate on automatic and mechanical wrist watches is 5%.

The important detail is **origin, not where the parcel ships from**. CUSMA (the Canada–United States–Mexico Agreement) removes duty only on goods that originate in one of those three countries. A Rolex, Omega, Patek Philippe or Cartier is Swiss-made, so shipping it from the US does not by itself make it duty-free. Whether a different preference can be claimed depends on the watch's origin documents, so plan for duty to apply unless the carrier or CBSA tells you otherwise.

Every parcel we send to Canada carries a commercial invoice with the true value and the country of manufacture. Under-declaring a watch is illegal and also leaves it under-insured, so we never do it.

## Part 2: GST, HST and provincial sales tax
On top of any duty, sales tax is charged on imported goods. Which tax depends on the province you ship to:
- **HST provinces** charge one harmonized tax that combines GST and the provincial portion.
- **GST-only** provinces and the territories charge the federal 5% GST.
- **GST plus PST or QST** provinces charge the federal GST and a separate provincial tax.

The carrier normally pays these at the border and collects them from you before or at delivery, together with its own brokerage fee. Ask the carrier for its fee schedule in advance so there are no surprises.

## Province by province (2026 rates)

### Ontario
Ontario charges 13% HST on imported goods. Toronto, Ottawa, Mississauga, Hamilton and London buyers all pay the same provincial rate; there is no separate city sales tax in Canada.

### Quebec
Quebec charges 5% GST plus 9.975% QST. Buyers in Montreal, Quebec City, Laval and Gatineau receive the same treatment. The QST may be collected at import or may need to be self-assessed, depending on how the shipment is brokered.

### British Columbia
British Columbia charges 5% GST plus 7% PST. Vancouver, Victoria, Surrey and Kelowna buyers should expect PST to be collected at import or to be payable to the province directly.

### Alberta
Alberta has no provincial sales tax, so buyers in Calgary, Edmonton and Red Deer pay the 5% GST only, plus any duty that applies.

### Manitoba
Manitoba charges 5% GST plus 7% retail sales tax (RST). This applies in Winnipeg, Brandon and the rest of the province.

### Saskatchewan
Saskatchewan charges 5% GST plus 6% PST, in Saskatoon, Regina and across the province.

### Nova Scotia
Nova Scotia charges 14% HST, following the rate cut in April 2025. Halifax buyers pay the same rate as the rest of the province.

### New Brunswick
New Brunswick charges 15% HST, including in Moncton, Saint John and Fredericton.

### Newfoundland and Labrador
Newfoundland and Labrador charges 15% HST, including in St. John's.

### Prince Edward Island
Prince Edward Island charges 15% HST, including in Charlottetown.

### Yukon, Northwest Territories and Nunavut
The three territories charge the 5% GST only. Delivery to Whitehorse, Yellowknife and Iqaluit takes longer than to southern cities, and some remote communities are not served by overnight services; we confirm the route before dispatch.

## How to estimate the total
1. Take the US-dollar price of the watch and convert it at your bank's rate. Our site shows an approximate Canadian-dollar figure, but the order is charged in US dollars.
2. Add duty if it applies (5% under the MFN rate).
3. Apply your province's sales tax to the value including duty.
4. Add the carrier's brokerage fee.

## Paying and delivery
Canadian buyers pay by crypto (BTC, ETH, USDT or USDC) or by international bank wire in US dollars; see [how to pay](/how-to-pay). Delivery is free, fully insured and signed for; see [shipping to Canada](/canada). For the full process, read [buying a luxury watch from the US in Canada](/guides/buying-a-luxury-watch-from-the-us-in-canada).

## Returns
If you return a watch within our [return window](/returns), it travels back with a customs declaration marking it as returned goods. You can ask CBSA about recovering duty and tax paid on goods you export again; keep your import paperwork.

Browse [pre-owned](/pre-owned) and [new](/new) watches, or [contact us](/contact) with the reference you are looking for.`,
  },
  {
    slug: "sales-tax-on-watches-bought-online-by-state",
    title: "Sales Tax on a Watch Bought Online: A State-by-State Guide",
    description: "How sales and use tax work when you buy a Rolex or other luxury watch online in the US: Wayfair, use tax, the no-sales-tax states and Connecticut's watch rate.",
    published: "2026-12-10",
    keyword: "sales tax on watches bought online",
    body: `"Can I buy a Rolex online without paying sales tax?" is one of the most searched questions in the watch world. The honest answer is that the tax usually does not disappear; it only changes who reports it. This guide explains how it works in every state. It is general information, not tax advice. Your state's department of revenue publishes the current rules and rates.

## Sales tax versus use tax
- **Sales tax** is collected by the seller at checkout.
- **Use tax** is the same tax, owed by you, when you buy something taxable for use in your state and the seller did not collect your state's sales tax.

Since the Supreme Court's 2018 *South Dakota v. Wayfair* decision, states can require online sellers to collect sales tax once their sales into that state pass a threshold (the "economic nexus" rule). Thresholds and rates differ by state and change from time to time, so whether a particular seller collects your state's tax depends on that seller.

If a seller does not collect it, most states still expect you to report use tax, usually on your state income tax return or a separate use-tax form. That is why "no sales tax" offers are often less of a saving than they look.

## States with no statewide sales tax
Five states have no statewide sales tax:
- **Alaska**: no state tax, but many cities and boroughs charge local sales tax, and some apply it to remote sellers.
- **Delaware**: no sales tax.
- **Montana**: no general sales tax, although a few resort areas charge local taxes on certain sales.
- **New Hampshire**: no general sales tax.
- **Oregon**: no sales tax.

If you live in one of these states, buying a watch for delivery to your home address generally does not create a state sales or use tax bill. Buying in one of these states and then taking the watch home to a state that does have sales tax usually does: use tax follows the place where you use the watch, not where you bought it.

## Connecticut has a special rate on watches
Connecticut's general rate is 6.35%, but the state applies a higher 7.75% rate to a watch with a sales price over $1,000 (jewelry has a separate higher-rate threshold). Collectors in Hartford, Stamford, New Haven and Greenwich should budget for the higher rate.

## The other states
Every other state, plus Washington D.C. and Puerto Rico, taxes the sale of a watch. Combined state and local rates vary widely, and in many states the local part depends on your exact delivery address. The safest way to check your rate is your state revenue department's lookup tool for the delivery address.

Some patterns worth knowing:
- **High-population states with local add-ons**, such as California, Texas, New York, Illinois, Washington and Louisiana, can have a combined rate well above the state rate in some cities.
- **Florida, Georgia, North Carolina, Ohio, Pennsylvania, Michigan, Virginia, New Jersey and Massachusetts** tax watches like other tangible goods; check whether your county adds a local rate.
- **Hawaii and New Mexico** use a gross receipts tax rather than a classic sales tax, but the result for a buyer is similar.

## Wholesale buyers
Dealers buying for resale do not normally pay sales tax on stock, provided they give the seller a valid resale certificate for their state. Our [wholesale](/wholesale) form asks for your resale certificate number for this reason.

## Practical tips
- Keep the invoice and your payment record (wire confirmation or crypto transaction hash). Your accountant will need both if you report use tax.
- Insurance and appraisals use the price you paid, so a clear invoice helps there too.
- Paying by crypto does not change sales or use tax, and spending crypto can be a taxable event in its own right; see [buying a luxury watch with crypto](/guides/buying-a-luxury-watch-with-crypto).

## Ready to look?
Browse [pre-owned watches](/pre-owned) or [new watches](/new). Every watch ships free, insured and signed for to all 50 states, D.C. and Puerto Rico; see [shipping](/shipping).`,
  },
  {
    slug: "where-to-buy-a-pre-owned-rolex-online-safely",
    title: "Where to Buy a Pre-Owned Rolex Online Safely: 10 Checks",
    description: "How to choose a seller when buying a used Rolex online in the US or Canada: the 10 checks that separate a safe dealer from a risky one, before you pay.",
    published: "2026-12-10",
    keyword: "buy used rolex online",
    body: `Buying a pre-owned Rolex online is now normal. Most of the risk is not in the watch itself but in the seller. These ten checks apply to any dealer, marketplace or private seller, including us.

## 1. The seller states the exact reference and year
A serious listing names the reference (for example 126610LN, not just "Submariner"), the year on the papers or the approximate production year, and the condition. Vague listings make it impossible to compare like with like.

## 2. Real photos of the actual watch
Stock images or the same photo used across several listings are a warning sign. Ask for a live video of the exact watch with a note showing today's date. A genuine seller can do this in minutes.

## 3. The watch has been opened by a watchmaker
The only conclusive authentication is a look at the movement. Ask whether the caseback was opened, who did it, and whether the watch was timed and pressure-tested. Our process is on [how we authenticate](/authenticity), and our [checklist for telling if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real) explains what is checked.

## 4. A written authenticity guarantee
"Guaranteed authentic" on a web page means little unless it says what happens if the watch turns out not to be. Look for a full refund in writing.

## 5. A clear return window
Find out how many days you have, whether you can try the watch on, and who pays for return shipping and insurance. Ours is on the [returns page](/returns).

## 6. A warranty of its own
Rolex's own warranty runs from the original sale date, so many pre-owned watches are out of it. A dealer warranty covers the mechanical side after you buy. Ask how long it runs and who does the work.

## 7. Box and papers described honestly
"Full set", "papers only" and "watch only" are all fine if they are stated clearly. Papers must match the serial on the watch. Read [box and papers explained](/guides/box-and-papers-explained).

## 8. Payment that leaves a record
Bank wires and crypto cannot be reversed, so the seller's identity and process matter. Payment details should come only by email with your order number, never by text or social media, and should never change mid-order. See [how to pay](/how-to-pay).

## 9. Insured, signed-for delivery
The watch should be insured for its full value until you sign for it. Ask for the carrier and service before paying. We ship by FedEx Priority Overnight with adult signature; details on [shipping & insurance](/shipping).

## 10. Clear answers to plain questions
Ask about service history, polishing, replaced parts and bracelet stretch. A seller who answers precisely, in writing, is usually one you can trust.

## Marketplaces, auctions or dealers?
- **Large marketplaces** offer choice, but you deal with many different sellers; the checks above apply to each one.
- **Auctions** suit rare and vintage pieces, but buyer's premiums, limited inspection and no returns are common.
- **Specialist dealers** usually offer the strongest after-sale protection: returns, warranty and an authenticity guarantee from one business.

## If you buy from Canada
Canadian buyers should also plan for duty and GST/HST. See [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province).

## Start browsing
See our [pre-owned Rolex watches](/brands/rolex) and the full [pre-owned collection](/pre-owned). Every piece is opened, timed and pressure-tested, and you can ask for a live video of any watch before paying.`,
  },
  {
    slug: "is-a-pre-owned-rolex-worth-it",
    title: "Is a Pre-Owned Rolex Worth It? Pre-Owned vs New Explained",
    description: "The real trade-offs between a new and a pre-owned Rolex: availability, warranty, condition, papers and resale, so you can decide which suits you.",
    published: "2026-12-10",
    keyword: "is a pre-owned rolex worth it",
    body: `For many buyers in the US and Canada the choice is not "Rolex or not" but "new or pre-owned". Both can be the right answer. Here are the trade-offs, without the sales talk.

## Availability: the biggest difference
The most wanted steel models, such as the Submariner, GMT-Master II and Daytona, are allocated by authorized dealers and are often not available to walk-in buyers. A pre-owned watch can be bought today, in the exact reference, dial and year you want. For discontinued references, such as the Submariner 16610 or 116610LN, pre-owned is the only way. Read more in [getting a Rolex without the waitlist](/guides/rolex-waitlist-how-to-get-a-rolex-without-waiting).

## Warranty
A new Rolex from an authorized dealer carries the manufacturer's international warranty from the date of sale. A pre-owned watch may still be inside that period if it is recent and comes with its warranty card. Older watches rely on the seller's warranty. Ours is a 12-month Aurelium mechanical warranty on every pre-owned watch; see [returns & warranty](/returns).

## Condition
"Pre-owned" covers everything from unworn with stickers to decades of daily wear. What matters is that condition is stated precisely and that the watch has been checked by a watchmaker: timing, water resistance, and whether the case has been polished. Our listings state a condition grade and what was checked; see [how we authenticate](/authenticity).

## Box and papers
A new watch comes with everything. A pre-owned watch may be a full set, papers only or watch only. A full set helps resale; a watch-only piece can be the better buy if you plan to wear it. More in [box and papers explained](/guides/box-and-papers-explained).

## Authenticity risk
Buying new from an authorized dealer removes authenticity risk. Pre-owned carries risk that a good seller removes for you, by opening the watch and guaranteeing the result in writing. Learn [how to tell if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real).

## Value over time
Every watch loses some value once it is worn, but a pre-owned watch has already taken that first step. A well-kept pre-owned Rolex in original condition, with matching papers, tends to hold its value better than most luxury goods. Nobody can promise future prices, so buy a watch you will enjoy wearing.

## Who should buy new
- You want the full manufacturer warranty from day one and the purchase experience of a boutique.
- The model you want is easy to get at retail.

## Who should buy pre-owned
- You want a specific steel sports model now, without waiting.
- You like a discontinued reference or an older dial or bezel.
- You prefer to wear a watch rather than keep it in the safe.

## How to buy pre-owned safely
Use our [10 checks for buying a pre-owned Rolex online](/guides/where-to-buy-a-pre-owned-rolex-online-safely), and browse our [pre-owned collection](/pre-owned) or [new watches](/new).`,
  },
  {
    slug: "rolex-waitlist-how-to-get-a-rolex-without-waiting",
    title: "Rolex Waitlist: How to Get a Rolex Without Waiting",
    description: "Why popular Rolex models are hard to buy at retail in the US and Canada, how authorized-dealer allocation works, and the alternatives to waiting.",
    published: "2026-12-10",
    keyword: "rolex waitlist",
    body: `Walk into a Rolex authorized dealer in New York, Los Angeles, Toronto or Vancouver and ask for a steel Daytona or a GMT-Master II, and you will rarely leave with one. This guide explains why, and what your options are.

## Is there really a Rolex waitlist?
Officially, Rolex does not run a public waiting list. Each authorized dealer receives an allocation of watches and decides who is offered them. Many dealers keep an "interest list" for the most wanted references, and they tend to favor clients with a purchase history. That is why waits for some models are long and hard to predict, and why two dealers in the same city can give very different answers.

## Which models are hardest to get
Demand changes, but the models most often in short supply at retail are the steel sports references: the Cosmograph Daytona, GMT-Master II, Submariner and Explorer II, and some Datejust and Oyster Perpetual dial colors. Precious-metal models and less fashionable dials are usually easier.

## Ways to improve your chances at a dealer
- Ask for more than one reference, and be open on dial color.
- Build a relationship with one dealer rather than visiting many.
- Be patient and be clear about which watch you want and why.

None of this guarantees an offer, and buying unwanted pieces to climb a list is rarely a good use of money.

## The alternative: pre-owned and unworn
The pre-owned market lets you buy the exact reference today. Recent watches are often sold "unworn" or lightly worn, sometimes still within the manufacturer's warranty period with the warranty card. The trade-off is that pre-owned prices are set by the market rather than by the retail price list, and you have to choose the seller with care.

Rolex also runs its own Certified Pre-Owned program through some authorized dealers, which is one more route to consider.

## How to buy without the wait, safely
1. Decide on the reference, not just the model name. Our [Submariner buying guide](/guides/rolex-submariner-buying-guide) shows how much the generations differ.
2. Choose a seller who opens and authenticates the watch and guarantees it in writing. Use our [10 checks before buying a pre-owned Rolex online](/guides/where-to-buy-a-pre-owned-rolex-online-safely).
3. Check box and papers against the serial; see [box and papers explained](/guides/box-and-papers-explained).
4. Pay with a method that leaves a clear record, and take delivery insured and signed for.

## Delivered anywhere in the US and Canada
We do not have a showroom you need to visit; every watch is sold online and delivered by insured overnight courier to all 50 states and every Canadian province. Browse our [Rolex collection](/brands/rolex), including the [GMT-Master II 126710BLRO](/watch/rolex-gmt-master-ii-126710blro-2021) and the [Cosmograph Daytona 126500LN](/watch/rolex-cosmograph-daytona-126500ln-white-2024), or [contact us](/contact) with the reference you want.`,
  },
  {
    slug: "how-to-buy-luxury-watches-wholesale",
    title: "How to Buy Luxury Watches Wholesale: A Guide for Dealers",
    description: "How jewelers, pawn shops and online resellers in the US and Canada source pre-owned and new luxury watches wholesale: suppliers, checks, payment and paperwork.",
    published: "2026-12-10",
    keyword: "wholesale luxury watches",
    body: `Sourcing is the hardest part of running a watch business. Retail buyers bring you a watch now and then; a wholesale supplier lets you stock the references your customers ask for. This guide is for jewelers, pawn and pre-owned stores and online resellers in the US and Canada.

## Where dealers source watches
- **Trade-ins and walk-in buys** from the public: good margins, unpredictable supply.
- **Dealer-to-dealer networks** and trade groups: fast, but trust is built over time.
- **Trade shows**: lots of stock in one place, a few times a year.
- **Wholesale suppliers**: regular lists of authenticated stock, sold by the piece or by the lot.

Most established dealers use a mix. A wholesale supplier fills the gaps when you need specific references.

## What to check in a wholesale supplier
1. **Authentication on every piece.** Ask whether each watch is opened, the movement checked, and the watch timed and pressure-tested. Your customers will hold you, not your supplier, responsible.
2. **Exact references and condition.** A stock list should give reference, year, condition and what is included (box, papers, or watch only).
3. **Written terms on authenticity.** Find out what happens if a piece is later shown not to be genuine.
4. **Clear invoicing.** You need a proper trade invoice for your books and for any resale-certificate exemption.
5. **Insured shipping.** Each watch, or the lot, should be insured until signed for.

## Paperwork: resale certificates and business numbers
In the US, buying stock for resale is usually exempt from sales tax when you give the seller a valid resale certificate for your state. In Canada, include your business number; GST/HST and duty on imports follow the normal rules, which we cover in [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province).

## Payment
Wholesale orders are normally paid by bank wire. Stablecoins (USDT, USDC) are increasingly common for cross-border trade because they settle quickly. Either way, confirm payment details through a channel you trust and never act on changed bank details sent by text or chat.

## Choosing the right stock
- **Steel Rolex sports models** turn over quickly but tie up the most capital per piece.
- **Omega, Tudor and Cartier** offer recognizable names at lower entry points and broad appeal.
- **Full sets** resell faster; watch-only pieces can suit price-conscious buyers.
- Watch your own sales data: what customers ask for is a better guide than trends online.

## How our wholesale works
We supply authenticated new and pre-owned watches to dealers in the US and Canada, from 5 pieces per order in any mix of brands and conditions. Tell us the references, condition, quantity and budget, and we send a current stock list with trade pricing. Invoices are in US dollars, paid by wire or stablecoin. [Request trade stock](/wholesale).`,
  },
  {
    slug: "omega-speedmaster-moonwatch-buying-guide",
    title: "Omega Speedmaster Moonwatch Buying Guide: Which to Choose",
    description: "Compare the Omega Speedmaster Moonwatch Professional versions, hesalite vs sapphire, calibre 1861 vs 3861, and what to check before buying one new or pre-owned.",
    published: "2026-12-10",
    keyword: "omega speedmaster moonwatch buying guide",
    body: `The Speedmaster Professional is the chronograph NASA qualified for spaceflight in 1965 and the watch worn on the Moon in 1969. It is also one of the most approachable icons in luxury watches. This guide helps you choose between the versions you will see in the US and Canada.

## The current Moonwatch (2021 onward)
In 2021 Omega updated the Moonwatch with the manual-winding **calibre 3861**, a Co-Axial Master Chronometer movement certified by METAS for accuracy and resistance to magnetism. The 42 mm case, black step dial, tachymeter bezel and hand-wound chronograph stay true to the original. Our [new Speedmaster Moonwatch Professional](/watch/omega-speedmaster-moonwatch-professional-new) is an example.

### Hesalite or sapphire?
The 3861 Moonwatch comes in two main steel versions:
- **Hesalite crystal with a solid caseback**: the closest to the watch worn on the Moon. Hesalite is acrylic; it can scratch, but light scratches polish out, and it does not shatter.
- **Sapphire crystal front and back**: scratch-resistant and with a display caseback that shows the movement.
Neither is better; it comes down to whether you want history or the view of the calibre.

## Earlier Moonwatches you will see pre-owned
- **Calibre 1861 (about 1997–2021)**: manual winding, the Moonwatch of a generation. Often a good value pre-owned, with simpler servicing.
- **Calibre 1863**: the same base with a sapphire caseback and some decoration, on sapphire-crystal versions.
- **Calibre 861 (1968–1990s)**: the movement of the classic vintage era. Condition and originality matter most here.

## What to check on a pre-owned Speedmaster
1. **Reference and movement agree.** The caseback and the movement should match the generation.
2. **Chronograph function.** Start, stop and reset several times. The hands should start cleanly, stop instantly and return to zero exactly.
3. **Winding.** Manual-wind watches should wind smoothly with no grinding, and run their full power reserve.
4. **Crystal.** Hesalite scratches are easy to polish; sapphire cracks are not repairable.
5. **Bezel insert.** Look for knocks on the aluminium insert and check it is the right style for the reference.
6. **Bracelet stretch and end links.** Older bracelets can be loose; make sure the end links fit the case.
7. **Service history.** Ask when it was last serviced. Every watch we sell is opened, timed and pressure-tested by a watchmaker; see [how we authenticate](/authenticity).

## New or pre-owned?
A new Moonwatch carries Omega's manufacturer warranty and the 3861 movement. A pre-owned 1861 gives you the classic hand-wound Speedmaster at a lower entry point. Read the wider trade-offs in [pre-owned vs new](/guides/is-a-pre-owned-rolex-worth-it); the same logic applies to Omega.

## Find your Speedmaster
Browse our [Omega watches](/brands/omega), the [new collection](/new) and [pre-owned watches](/pre-owned). Free, insured overnight delivery to the US and Canada, and payment by crypto or bank wire; see [how to pay](/how-to-pay).`,
  },
];
export const GUIDE_BY_SLUG = new Map(GUIDES.map((g) => [g.slug, g]));
