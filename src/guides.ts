// Watch guides (SEO). Served at /guides/<slug>. Append new guides at the end.
// Body: markdown subset — "## " / "### " headings, "- " or "1. " lists, **bold**, [text](/link). Internal links must be real URLs
// (/watches, /pre-owned, /new, /brands/<slug>, /watch/<slug>, /wholesale, /authenticity, /how-to-pay, /shipping, /returns, /faq, /canada, /contact).
// Optional faq: [question, answer][] renders a FAQ block + FAQPage schema under the body.
// Never: fake reviews, invented statistics, prices in guide text, promises beyond src/site.ts PROMISES.
import { PROMISES } from "./site";
export type Guide = { slug: string; title: string; description: string; published: string; updated?: string; keyword: string; body: string; faq?: [string, string][] };

export const GUIDES: Guide[] = [
  {
    slug: "how-to-tell-if-a-rolex-is-real",
    title: "How to Tell if a Rolex Is Real: A Buyer's Checklist",
    description: "The checks a watchmaker uses to authenticate a Rolex — serial and reference, dial printing, cyclops, rehaut, bracelet codes and movement — before you buy pre-owned.",
    published: "2026-11-25",
    updated: "2026-12-24",
    keyword: "how to tell if a rolex is real",
    body: `Counterfeit Rolex watches have become very good from a distance. Up close, and with the right checks, they still give themselves away.

**The five-point check:**
- **Numbers:** the reference and serial exist, fit the model and match the papers.
- **Inner ring:** the ROLEX engraving is crisp and lines up with the minute markers.
- **Date lens:** it magnifies the date about 2.5 times, so the date fills the lens.
- **Movement:** a watchmaker opens the case and confirms the right calibre.
- **Papers:** the card matches the watch. Papers alone prove nothing.

Each step is explained below. Shopping now? See our [pre-owned watches](/pre-owned) and [how we authenticate](/authenticity).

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

## 8. "Super fakes": when the outside looks right
The best copies have the right weight, a clean dial and a ceramic bezel, and some carry a serial number taken from a real watch. Photos will not settle it. Three things help:
- **Open the watch.** Copied movements can look close, but a watchmaker who knows the calibre will see differences in finishing, engraving and parts.
- **Test the functions.** On a GMT-Master II the local hour hand should jump on its own. On a Daytona the counters should run and reset exactly.
- **Check the seller, not just the watch.** Ask for live video, written terms and a refund if an independent watchmaker disagrees.

## Buy from someone who guarantees it
The simplest protection is a seller who opens the watch, puts the result in writing and refunds you in full if it is ever shown not to be genuine. Every Rolex in our collection comes with that guarantee — browse [pre-owned Rolex watches](/brands/rolex) or ask us for a live video of any piece.`,
    faq: [
      ["Is my Rolex real if the serial number checks out?", "Not necessarily. Counterfeiters copy serial numbers from genuine watches. The serial has to fit the model, year and papers, and a watchmaker should confirm the movement."],
      ["Does a real Rolex tick?", "A mechanical Rolex has a seconds hand that sweeps in small, quick steps instead of ticking once per second. Some fakes sweep too, so this rules out only the crudest copies."],
      ["Can a jeweler tell if a Rolex is fake?", "A watchmaker who works on Rolex can, by opening the case and identifying the movement. A general jeweler may only be able to check the outside."],
      ["Do real Rolex watches have a clear caseback?", "Almost all have a solid metal back. A few recent models, such as the platinum Daytona and the Perpetual 1908, have a display back. A clear back on a Submariner or Datejust is a warning sign."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-with-crypto",
    title: "Buying a Rolex or Luxury Watch With Crypto: A Safe How-To",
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
    title: "Box and Papers Explained: Does a Full Set Matter on a Watch?",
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
    title: "Buying a Luxury Watch From the US in Canada: Duties and GST/HST",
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
- **124060:** the current 41 mm no-date, with the calibre 3230 and about 70 hours of reserve. We source the [Submariner 124060](/watch/rolex-submariner-124060) to order.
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

The Canada Border Services Agency collects GST and HST at the border, and also collects the provincial tax for Quebec, British Columbia, Manitoba and Saskatchewan. The carrier normally pays these for you and collects them before or at delivery, together with its own brokerage fee. Ask the carrier for its fee schedule in advance so there are no surprises.

## Province by province (2026 rates)

### Ontario
Ontario charges 13% HST on imported goods. Toronto, Ottawa, Mississauga, Hamilton and London buyers all pay the same provincial rate; there is no separate city sales tax in Canada. Read more in [buying a luxury watch in Ontario](/guides/buying-a-luxury-watch-in-ontario).

### Quebec
Quebec charges 5% GST plus 9.975% QST. CBSA collects the QST at the border for Quebec, so buyers in Montreal, Quebec City, Laval and Gatineau normally pay it with the GST. If a parcel is cleared in another province, the QST is self-assessed with Revenu Québec instead. Read more in [buying a luxury watch in Quebec](/guides/buying-a-luxury-watch-in-quebec).

### British Columbia
British Columbia charges 5% GST plus 7% PST, and CBSA collects the PST at the border on courier imports for Vancouver, Victoria, Surrey and Kelowna buyers. Read more in [buying a luxury watch in British Columbia](/guides/buying-a-luxury-watch-in-british-columbia).

### Alberta
Alberta has no provincial sales tax, so buyers in Calgary, Edmonton and Red Deer pay the 5% GST only, plus any duty that applies. Read more in [buying a luxury watch in Alberta](/guides/buying-a-luxury-watch-in-alberta).

### Manitoba
Manitoba charges 5% GST plus 7% retail sales tax (RST), collected by CBSA at the border. This applies in Winnipeg, Brandon and the rest of the province. See [buying a luxury watch in Manitoba and Saskatchewan](/guides/buying-a-luxury-watch-in-manitoba-and-saskatchewan).

### Saskatchewan
Saskatchewan charges 5% GST plus 6% PST, collected by CBSA at the border, in Saskatoon, Regina and across the province.

### Nova Scotia
Nova Scotia charges 14% HST, following the rate cut in April 2025. Halifax buyers pay the same rate as the rest of the province. See [buying a luxury watch in Atlantic Canada](/guides/buying-a-luxury-watch-in-atlantic-canada).

### New Brunswick
New Brunswick charges 15% HST, including in Moncton, Saint John and Fredericton.

### Newfoundland and Labrador
Newfoundland and Labrador charges 15% HST, including in St. John's.

### Prince Edward Island
Prince Edward Island charges 15% HST, including in Charlottetown.

### Yukon, Northwest Territories and Nunavut
The three territories charge the 5% GST only. Delivery to Whitehorse, Yellowknife and Iqaluit takes longer than to southern cities, and some remote communities are not served by overnight services; we confirm the route before dispatch. See [buying a luxury watch in the Canadian territories](/guides/buying-a-luxury-watch-in-the-canadian-territories).

## Province guides
[Ontario](/guides/buying-a-luxury-watch-in-ontario) · [Quebec](/guides/buying-a-luxury-watch-in-quebec) · [British Columbia](/guides/buying-a-luxury-watch-in-british-columbia) · [Alberta](/guides/buying-a-luxury-watch-in-alberta) · [Manitoba and Saskatchewan](/guides/buying-a-luxury-watch-in-manitoba-and-saskatchewan) · [Atlantic Canada](/guides/buying-a-luxury-watch-in-atlantic-canada) · [Yukon, NWT and Nunavut](/guides/buying-a-luxury-watch-in-the-canadian-territories)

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

## State guides
We have detailed pages for the largest watch markets: [California](/guides/buying-a-luxury-watch-in-california), [Texas](/guides/buying-a-luxury-watch-in-texas), [Florida](/guides/buying-a-luxury-watch-in-florida) (where the county surtax stops at the first $5,000 of a single item), [New York](/guides/buying-a-luxury-watch-in-new-york), [New Jersey](/guides/buying-a-luxury-watch-in-new-jersey), [Illinois](/guides/buying-a-luxury-watch-in-illinois), [Georgia](/guides/buying-a-luxury-watch-in-georgia), [Arizona](/guides/buying-a-luxury-watch-in-arizona), [Nevada](/guides/buying-a-luxury-watch-in-nevada), [Washington](/guides/buying-a-luxury-watch-in-washington-state), [Massachusetts](/guides/buying-a-luxury-watch-in-massachusetts), [Pennsylvania](/guides/buying-a-luxury-watch-in-pennsylvania), [Colorado](/guides/buying-a-luxury-watch-in-colorado), [North Carolina](/guides/buying-a-luxury-watch-in-north-carolina), [Virginia](/guides/buying-a-luxury-watch-in-virginia), [Maryland](/guides/buying-a-luxury-watch-in-maryland), [Ohio](/guides/buying-a-luxury-watch-in-ohio), [Michigan](/guides/buying-a-luxury-watch-in-michigan), [Minnesota](/guides/buying-a-luxury-watch-in-minnesota), [Tennessee](/guides/buying-a-luxury-watch-in-tennessee) (where local tax stops at the first $1,600 of a single item) and the [no-sales-tax states](/guides/buying-a-watch-in-states-with-no-sales-tax).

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
Demand changes, but the models most often in short supply at retail are the steel sports references: the Cosmograph Daytona, GMT-Master II, Submariner and Explorer II, and some Datejust and Oyster Perpetual dial colors. Precious-metal models and less fashionable dials are usually easier. If you are after one of these, we can source it to order: for example the left-handed [GMT-Master II 126720VTNR](/watch/rolex-gmt-master-ii-126720vtnr), the [Explorer 124270](/watch/rolex-explorer-36-124270) or the [Oyster Perpetual 41 124300](/watch/rolex-oyster-perpetual-41-124300) in the dial color you want.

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
- **Sapphire crystal front and back**: scratch-resistant and with a display caseback that shows the movement. See the [Moonwatch sapphire 310.30.42.50.01.002](/watch/omega-speedmaster-moonwatch-sapphire-310-30-42-50-01-002), which we source to order.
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
  {
    slug: "buying-a-luxury-watch-in-ontario",
    title: "Buying a Luxury Watch in Ontario: Toronto, Ottawa and Beyond",
    description: "How Ontario buyers order a Rolex, Omega or Cartier from a US dealer: 13% HST and duty at the border, brokerage, insured delivery, payment and returns.",
    published: "2026-12-10",
    keyword: "buy luxury watch ontario",
    body: `Ontario is Canada's largest watch market. Collectors in Toronto, Ottawa, Mississauga, Hamilton, London and Kitchener-Waterloo have plenty of boutiques nearby, but the reference they want is often easier to find in the much larger US pre-owned market. This guide explains what happens when you order from a US dealer like us and have the watch delivered in Ontario. We sell online only; there is no Aurelium showroom in Ontario.

## What you pay at the border
Ontario is an HST province, so the tax side is simple: one 13% Harmonized Sales Tax, collected by the Canada Border Services Agency (CBSA) when the parcel is cleared.
- **Duty:** the 2026 Canadian tariff lists 5% on wrist watches under the Most-Favoured-Nation rate. Because Swiss-made watches do not originate in the US, shipping from the US does not make them duty-free under CUSMA.
- **HST:** 13% on the value of the watch plus the duty.
- **Brokerage:** the courier's own fee for clearing the parcel, set by the courier.

### A worked example
For every CA$10,000 of customs value: duty at 5% adds CA$500, and HST at 13% on CA$10,500 adds CA$1,365, so roughly CA$1,865 before the courier's brokerage fee. CBSA converts the US-dollar invoice at its own exchange rate, so treat this as an estimate.

## Delivery in Ontario
We ship by FedEx Priority Overnight, fully insured, with adult signature required. Cross-border parcels must clear customs before final delivery, so allow extra time compared with a US order. Every parcel carries a commercial invoice with the true value and country of manufacture; we never under-declare.

## Paying from Ontario
You can pay by crypto (BTC, ETH, USDT or USDC) or by international bank wire in US dollars. Prices on our site show an approximate Canadian-dollar figure, but orders are charged in US dollars, so your bank or exchange sets the final conversion. See [how to pay](/how-to-pay).

## Before you order
- Decide on the reference, not just the model. Our [Submariner buying guide](/guides/rolex-submariner-buying-guide) and [Speedmaster Moonwatch guide](/guides/omega-speedmaster-moonwatch-buying-guide) show why.
- Ask for a live video of the exact watch.
- Check what comes with it; see [box and papers explained](/guides/box-and-papers-explained).

## Returns from Ontario
Our [return window](/returns) applies to Ontario orders. The watch goes back insured with a customs declaration marking it as returned goods. Keep your import paperwork: you can ask CBSA about recovering duty and HST on goods you send back.

## Ontario dealers and jewelers
Ontario jewelers and pre-owned stores can buy from us at trade prices, from 5 pieces per order, with their business number on the trade invoice. See [wholesale](/wholesale).

For all provinces, see [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province) and [shipping to Canada](/canada).`,
    faq: [
      ["How much tax do I pay on a watch shipped to Ontario?", "13% HST on the value of the watch plus duty, collected at the border. Duty on Swiss-made wrist watches is listed at 5% in the 2026 tariff."],
      ["Is there an Aurelium store in Toronto?", "No. We sell online only and deliver to Toronto and the rest of Ontario by insured overnight courier with adult signature."],
      ["Can I pay in Canadian dollars?", "Orders are charged in US dollars. You can pay by crypto or international bank wire; your bank or exchange handles the conversion."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-quebec",
    title: "Buying a Luxury Watch in Quebec: GST, QST and Delivery",
    description: "What Quebec buyers pay when a luxury watch ships from the US: duty, 5% GST and 9.975% QST collected by CBSA, the release-province rule, payment and returns.",
    published: "2026-12-10",
    keyword: "buy luxury watch quebec",
    body: `Montreal has one of the oldest watch-collecting communities in Canada, and buyers in Quebec City, Laval, Gatineau and Sherbrooke increasingly look to the US pre-owned market for specific references. Quebec's tax rules have one twist that other provinces do not, so it is worth reading before you order. We sell online only and have no showroom in Quebec.

## Two taxes, one collector
Quebec charges the federal **5% GST** and its own **9.975% Quebec Sales Tax (QST)**. The Canada Border Services Agency collects both at the border on courier imports under its agreement with Quebec.

The QST is calculated on the GST-paid value, so it is slightly higher than 9.975% of the watch price alone.

### The release-province rule
Provincial tax at the border follows the province where the parcel is **released by customs**, not its final address. If a parcel bound for Quebec is cleared in Ontario, CBSA charges Ontario's treatment at the border, and the Quebec portion is then self-assessed with Revenu Québec. In practice most courier parcels are taxed correctly, but if your customs invoice shows a different province's tax, keep it and check with Revenu Québec.

## Duty
The 2026 Canadian tariff lists a 5% Most-Favoured-Nation duty on wrist watches. A Swiss-made watch does not become CUSMA-originating because it ships from the US, so plan for duty.

## A worked example
For every CA$10,000 of customs value: 5% duty adds CA$500; GST at 5% on CA$10,500 adds CA$525; QST at 9.975% on the GST-paid value of CA$11,025 adds about CA$1,100. That is roughly CA$2,125 before the courier's brokerage fee. CBSA's exchange rate sets the final figures.

## Language
Our website, invoices and emails are in English. If you would like anything explained before you order, [contact us](/contact).

## Delivery, payment and returns
- **Delivery:** FedEx Priority Overnight, fully insured, adult signature required. Customs clearance adds time compared with a US delivery. See [shipping to Canada](/canada).
- **Payment:** crypto (BTC, ETH, USDT, USDC) or international bank wire in US dollars. See [how to pay](/how-to-pay) and [buying a luxury watch with crypto](/guides/buying-a-luxury-watch-with-crypto).
- **Returns:** our [return window](/returns) applies. Returns travel insured with a customs declaration as returned goods.

## For Quebec dealers
Quebec jewelers and resellers can request trade stock from 5 pieces per order; include your business number. See [wholesale](/wholesale).

Compare all provinces in [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province).`,
    faq: [
      ["Do I pay QST on a watch ordered from the US?", "Yes. CBSA collects the 9.975% QST at the border along with the 5% GST, calculated on the GST-paid value."],
      ["What if my parcel was taxed as Ontario instead of Quebec?", "Border tax follows the province where customs released the parcel. If it was released elsewhere, the Quebec portion is self-assessed with Revenu Québec."],
      ["Is your website available in French?", "Not at the moment. The site, invoices and emails are in English, and we are happy to answer questions by email before you order."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-british-columbia",
    title: "Buying a Luxury Watch in British Columbia: GST, PST, Delivery",
    description: "How a luxury watch ordered from the US reaches Vancouver, Victoria or Kelowna: 5% duty, 5% GST and 7% BC PST collected at the border, payment and returns.",
    published: "2026-12-10",
    keyword: "buy luxury watch british columbia",
    body: `British Columbia buyers sit right next to the US West Coast, and many collectors in Vancouver, Victoria, Surrey, Burnaby and Kelowna already shop south of the border. When a watch is shipped to you rather than carried back from a trip, here is how the border works. We sell online only; there is no Aurelium store in BC.

## GST plus BC PST
British Columbia is not an HST province. Imports are charged:
- **5% GST**, collected by the Canada Border Services Agency (CBSA).
- **7% BC PST**, also collected by CBSA at the border under its agreement with the province, calculated on the GST-paid value.

## Duty
The 2026 Canadian tariff lists a 5% Most-Favoured-Nation duty on wrist watches. Swiss-made watches shipped from the US do not qualify as CUSMA-originating goods, so plan for duty.

## A worked example
For every CA$10,000 of customs value: duty adds CA$500; GST at 5% on CA$10,500 adds CA$525; PST at 7% on CA$11,025 adds about CA$772. That is roughly CA$1,797 before the courier's brokerage fee. CBSA converts the US-dollar invoice at its own rate, so treat this as an estimate.

## Bringing a watch back yourself versus shipping
If you buy a watch in person in the US and bring it home, you must declare it when you re-enter Canada; personal exemptions are limited and depend on how long you were away. Shipping removes the trip, carries full insurance in transit and creates a clear customs record. Whichever way you choose, declaring the full value protects your insurance and your records.

## Delivery, payment and returns
- **Delivery:** FedEx Priority Overnight, fully insured until signed for, adult signature required. Customs clearance adds time. See [shipping to Canada](/canada).
- **Payment:** BTC, ETH, USDT, USDC or international bank wire in US dollars. See [how to pay](/how-to-pay).
- **Returns:** our [return window](/returns) applies; returns travel insured with a returned-goods declaration.

## Popular with BC buyers
Dive and travel watches suit the coast: the [Submariner](/guides/rolex-submariner-buying-guide), the [GMT-Master II 126710BLRO](/watch/rolex-gmt-master-ii-126710blro-2021) and the [Omega Seamaster Diver 300M](/watch/omega-seamaster-diver-300m-blue-new). Browse [pre-owned](/pre-owned) and [new](/new) watches.

## BC dealers
Jewelers and resellers in BC can request trade stock from 5 pieces per order. See [wholesale](/wholesale). All provinces are compared in [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province).`,
    faq: [
      ["Do I pay BC PST on a watch shipped from the US?", "Yes. CBSA collects 7% BC PST at the border along with 5% GST, calculated on the GST-paid value."],
      ["Is it cheaper to drive to the US and bring a watch back?", "Not necessarily. You must declare it at the border, duty and tax still apply above your personal exemption, and you carry the risk in transit. Shipping is insured and documented."],
      ["Do you have a showroom in Vancouver?", "No. We sell online and deliver across British Columbia by insured overnight courier with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-alberta",
    title: "Buying a Luxury Watch in Alberta: GST Only, Calgary to Edmonton",
    description: "Alberta has no provincial sales tax, so a watch shipped from the US is charged duty and 5% GST only. How it works for Calgary and Edmonton buyers.",
    published: "2026-12-10",
    keyword: "buy luxury watch alberta",
    body: `Alberta is the lowest-tax province in Canada for an imported luxury watch. With no provincial sales tax, collectors in Calgary, Edmonton, Red Deer and Lethbridge pay only the federal GST and any duty. That makes ordering from the larger US pre-owned market especially attractive. We sell online only and have no Alberta showroom.

## What you pay at the border
- **Duty:** the 2026 Canadian tariff lists 5% on wrist watches under the Most-Favoured-Nation rate. Swiss-made watches shipped from the US are not CUSMA-originating, so duty normally applies.
- **5% GST** on the value plus duty, collected by the Canada Border Services Agency.
- **No provincial sales tax.**
- **Brokerage:** the courier's fee for clearing the parcel.

### A worked example
For every CA$10,000 of customs value: duty adds CA$500, and GST at 5% on CA$10,500 adds CA$525, about CA$1,025 in total before brokerage. Compare that with roughly CA$1,865 in Ontario or more in the 15% HST provinces. CBSA's exchange rate sets the final figure.

## Albertans moving or travelling
If you live in Alberta, the watch should be delivered to your Alberta address. Tax at the border follows the province where customs releases the parcel; in the unusual case that a parcel is released in another province, check your customs invoice for the correct tax.

## Delivery
FedEx Priority Overnight, fully insured until you sign. Customs clearance adds time, and some rural Alberta addresses are served on a longer route; we confirm the service before dispatch. See [shipping to Canada](/canada).

## Paying from Alberta
Crypto (BTC, ETH, USDT, USDC) or international bank wire in US dollars. Orders are charged in US dollars; the Canadian-dollar figures on our site are approximate. See [how to pay](/how-to-pay).

## Choosing your watch
Read [is a pre-owned Rolex worth it](/guides/is-a-pre-owned-rolex-worth-it) and [where to buy a pre-owned Rolex online safely](/guides/where-to-buy-a-pre-owned-rolex-online-safely), then browse [pre-owned](/pre-owned) and [new](/new) watches. Every pre-owned watch is opened, timed and pressure-tested by a watchmaker; see [how we authenticate](/authenticity).

## Returns
Our [return window](/returns) applies to Alberta orders, and returns travel insured with a returned-goods declaration.

## Alberta dealers
Jewelers and pre-owned stores can request trade stock from 5 pieces per order. See [wholesale](/wholesale). Compare all provinces in [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province).`,
    faq: [
      ["Do I pay PST on a watch shipped to Alberta?", "No. Alberta has no provincial sales tax. You pay duty, if it applies, and 5% GST."],
      ["Is duty charged on a Rolex shipped from the US to Alberta?", "Usually yes. The 2026 tariff lists 5% on wrist watches, and a Swiss-made watch does not become duty-free under CUSMA because it ships from the US."],
      ["How long does delivery to Calgary or Edmonton take?", "The watch travels by FedEx Priority Overnight, but customs clearance adds time compared with a US delivery. We send tracking as soon as it ships."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-manitoba-and-saskatchewan",
    title: "Buying a Luxury Watch in Manitoba and Saskatchewan",
    description: "Duty, 5% GST, Manitoba's 7% RST and Saskatchewan's 6% PST on a watch shipped from the US to Winnipeg, Regina or Saskatoon, plus delivery and payment.",
    published: "2026-12-10",
    keyword: "buy luxury watch winnipeg",
    body: `Collectors in Winnipeg, Brandon, Regina and Saskatoon have fewer local boutiques than buyers in Toronto or Vancouver, so ordering from the US is often the practical way to find a specific reference. Both prairie provinces charge a provincial sales tax on imports, collected at the border. We sell online only and have no showroom in either province.

## Manitoba
- **5% GST** and **7% retail sales tax (RST)**, both collected by the Canada Border Services Agency (CBSA) at the border.
- The RST is calculated on the GST-paid value.
- Example for every CA$10,000 of customs value: duty CA$500, GST CA$525, RST about CA$772; roughly CA$1,797 before brokerage.

## Saskatchewan
- **5% GST** and **6% PST**, both collected by CBSA at the border.
- The PST is calculated on the GST-paid value.
- Example for every CA$10,000 of customs value: duty CA$500, GST CA$525, PST about CA$662; roughly CA$1,687 before brokerage.

These examples use the 5% Most-Favoured-Nation duty listed for wrist watches in the 2026 Canadian tariff. A Swiss-made watch shipped from the US does not qualify as CUSMA-originating, so duty normally applies. CBSA's exchange rate sets the final figures.

## Winter delivery
Prairie winters do not harm a well-packed watch, but they can slow couriers. Every parcel is insured until you sign for it at your address, so make sure an adult can be there on the delivery day. Customs clearance also adds time compared with a US delivery. See [shipping to Canada](/canada).

## Paying
Pay with BTC, ETH, USDT, USDC or international bank wire in US dollars. Prices on our site show an approximate Canadian-dollar figure; the order is charged in US dollars. See [how to pay](/how-to-pay).

## Buying with confidence from a distance
When there is no store to visit, the checks matter more: ask for a live video of the exact watch, confirm box and papers against the serial, and buy only with a written authenticity guarantee. Our [10 checks for buying a pre-owned Rolex online](/guides/where-to-buy-a-pre-owned-rolex-online-safely) apply to any brand.

## Returns
Our [return window](/returns) applies; returns travel insured with a returned-goods declaration.

## Prairie dealers
Jewelers and resellers in Manitoba and Saskatchewan can request trade stock from 5 pieces per order. See [wholesale](/wholesale). Compare all provinces in [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province).`,
    faq: [
      ["What tax do I pay on a watch shipped to Manitoba?", "5% GST and 7% RST, both collected by CBSA at the border, plus duty if it applies."],
      ["What tax do I pay on a watch shipped to Saskatchewan?", "5% GST and 6% PST, both collected by CBSA at the border, plus duty if it applies."],
      ["Will winter weather delay my delivery?", "It can add time, as can customs clearance. The watch stays fully insured until an adult signs for it at your address, and you get tracking as soon as it ships."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-atlantic-canada",
    title: "Buying a Luxury Watch in Atlantic Canada: HST and Delivery",
    description: "Buying a luxury watch from the US in Nova Scotia (14% HST), New Brunswick, Newfoundland and Labrador or PEI (15% HST): duty, delivery times and payment.",
    published: "2026-12-10",
    keyword: "buy luxury watch halifax",
    body: `Atlantic Canada has a loyal watch-collecting community but few specialist dealers, so buyers in Halifax, Moncton, Saint John, Fredericton, St. John's and Charlottetown often order from further afield. All four Atlantic provinces use the Harmonized Sales Tax, which keeps the border simple. We sell online only and have no store in the region.

## HST rates in 2026
- **Nova Scotia: 14% HST** (reduced from 15% in April 2025).
- **New Brunswick: 15% HST.**
- **Newfoundland and Labrador: 15% HST.**
- **Prince Edward Island: 15% HST.**
The HST is collected by the Canada Border Services Agency (CBSA) at the border, on the value of the watch plus duty.

## Duty
The 2026 Canadian tariff lists a 5% Most-Favoured-Nation duty on wrist watches. A Swiss-made watch shipped from the US is not CUSMA-originating, so plan for duty.

## Worked examples
For every CA$10,000 of customs value, duty adds CA$500. Then:
- **Nova Scotia:** 14% HST on CA$10,500 adds CA$1,470, about CA$1,970 in total.
- **New Brunswick, Newfoundland and Labrador, PEI:** 15% HST on CA$10,500 adds CA$1,575, about CA$2,075 in total.
The courier's brokerage fee is added on top. CBSA's exchange rate sets the final figures.

## Delivery to the Atlantic provinces
We ship by FedEx Priority Overnight, insured until you sign. Customs clearance adds time, and Newfoundland and Labrador and some rural or island addresses can take longer than mainland cities. We confirm the service for your address before dispatch. See [shipping to Canada](/canada).

## Paying
Crypto (BTC, ETH, USDT, USDC) or international bank wire in US dollars. See [how to pay](/how-to-pay).

## Coastal favourites
Dive watches are a natural fit on the Atlantic coast. Compare Submariner generations in our [Submariner buying guide](/guides/rolex-submariner-buying-guide), or look at the [Omega Seamaster Diver 300M](/watch/omega-seamaster-diver-300m-blue-new) and [Tudor Black Bay Fifty-Eight](/watch/tudor-black-bay-58-m79030n-new).

## Returns
Our [return window](/returns) applies; returns travel insured with a returned-goods declaration. Keep your import paperwork so you can ask CBSA about recovering duty and HST on returned goods.

## Atlantic dealers
Jewelers and resellers can request trade stock from 5 pieces per order. See [wholesale](/wholesale). Compare every province in [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province).`,
    faq: [
      ["What is the HST on a watch shipped to Nova Scotia?", "14% HST since April 2025, collected at the border on the value plus duty."],
      ["What is the HST in New Brunswick, Newfoundland and Labrador and PEI?", "15% HST, collected at the border on the value plus duty."],
      ["Does delivery to Newfoundland take longer?", "It can. Customs clearance and the longer route to Newfoundland and Labrador add time; we confirm the service before dispatch."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-the-canadian-territories",
    title: "Buying a Luxury Watch in Yukon, NWT or Nunavut",
    description: "Ordering a luxury watch from the US to Whitehorse, Yellowknife or Iqaluit: duty and 5% GST only, how insured delivery works in the North, and payment.",
    published: "2026-12-10",
    keyword: "buy luxury watch yukon",
    body: `For collectors in Yukon, the Northwest Territories and Nunavut, buying a luxury watch almost always means ordering from outside the territory. The good news is that the tax side is simple. The part that needs planning is delivery. We sell online only; we have no presence in the North.

## Tax and duty
- **5% GST** only. The territories have no territorial sales tax.
- **Duty:** the 2026 Canadian tariff lists 5% on wrist watches under the Most-Favoured-Nation rate. Swiss-made watches shipped from the US are not CUSMA-originating, so duty normally applies.
- **Brokerage:** the courier's fee for clearing the parcel.

For every CA$10,000 of customs value, duty adds CA$500 and GST adds CA$525, about CA$1,025 in total before brokerage, the same as Alberta.

## Delivery in the North
Overnight services reach Whitehorse and Yellowknife, but timing is longer than to southern cities, and many communities, especially in Nunavut, are served only by air cargo on a slower schedule. Before we ship:
1. We check which courier service reaches your address and how long it takes.
2. We confirm that the watch can be insured for its full value all the way to you and signed for by an adult.
3. If your address cannot be reached with insured, signed-for delivery, we tell you before you pay.
We do not ship to P.O. boxes or freight forwarders. See [shipping to Canada](/canada) and [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or international bank wire in US dollars. Crypto is often the fastest option from remote locations because it does not depend on bank opening hours. See [how to pay](/how-to-pay) and [buying a luxury watch with crypto](/guides/buying-a-luxury-watch-with-crypto).

## Watches that suit the North
Cold, dark winters favour legible dials, strong lume and robust cases. Tool watches such as the [Tudor Black Bay Fifty-Eight](/watch/tudor-black-bay-58-m79030n-new), the [Submariner](/guides/rolex-submariner-buying-guide) and the [Speedmaster Moonwatch](/guides/omega-speedmaster-moonwatch-buying-guide) are popular choices. A mechanical watch kept on the wrist stays close to body temperature; one left in a cold vehicle may run a little differently until it warms up.

## Returns
Our [return window](/returns) applies. Because delivery from the North takes longer, contact us as soon as you decide to return a watch so the return can be booked in time.

Compare every province and territory in [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province).`,
    faq: [
      ["Is there sales tax in Yukon, NWT or Nunavut?", "Only the 5% federal GST. The territories have no territorial sales tax."],
      ["Can you deliver to remote Nunavut communities?", "Often by air cargo on a slower schedule. We check before dispatch whether a fully insured, signed-for service reaches your address, and tell you if it does not."],
      ["Do you ship to P.O. boxes in the North?", "No. Watches need an adult signature at a street address."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-california",
    title: "Buying a Luxury Watch Online in California: Tax and Delivery",
    description: "What California buyers should know when ordering a Rolex, Omega or Patek online: the 7.25% base rate, district taxes, use tax, insured delivery and payment.",
    published: "2026-12-10",
    keyword: "buy luxury watch california",
    body: `California is the biggest luxury watch market in the US, from Los Angeles and Beverly Hills to San Francisco, San Diego, Orange County and San Jose. Many collectors there buy online to get the exact reference, dial and year they want rather than waiting for a boutique allocation. This guide covers the California-specific points. We sell online only; we have no California showroom.

## California sales and use tax
- **State rate: 7.25%**, the highest base rate of any state.
- **District taxes** are added on top in most cities and counties, so the combined rate depends on your delivery address. In 2026 the average combined rate is about 9%, and local add-ons can reach 5.25% in some areas (Tax Foundation, July 2026).
- Tax is based on where the watch is delivered, not where the seller is.

If an online seller does not collect California tax, the California Department of Tax and Fee Administration (CDTFA) expects you to pay **use tax** at the same rate, usually on your California income tax return. Our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state) explains how use tax works. This is general information, not tax advice.

## Checking your exact rate
The CDTFA publishes a rate lookup by address. Use your delivery address, since neighboring cities can have different district taxes.

## Delivery in California
Every watch ships by FedEx Priority Overnight, insured for its full value until an adult signs for it at your address. Nothing on the outside of the box shows that it contains a watch. If you work long hours, have it delivered where an adult will be available to sign. See [shipping & insurance](/shipping).

## Paying
Pay by crypto (BTC, ETH, USDT, USDC) or bank wire / ACH in US dollars. See [how to pay](/how-to-pay) and [buying a luxury watch with crypto](/guides/buying-a-luxury-watch-with-crypto).

## Buying safely online
Counterfeits are common in large markets. Use our [10 checks before buying a pre-owned Rolex online](/guides/where-to-buy-a-pre-owned-rolex-online-safely), and learn [how to tell if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real). Every pre-owned watch we sell is opened, timed and pressure-tested by a watchmaker; see [how we authenticate](/authenticity).

## No waitlist
California's authorized dealers have long interest lists for steel sports models. Buying pre-owned lets you skip that; see [Rolex waitlist: how to get a Rolex without waiting](/guides/rolex-waitlist-how-to-get-a-rolex-without-waiting), then browse our [Rolex collection](/brands/rolex) and [pre-owned watches](/pre-owned).

## California dealers
Jewelers and resellers with a California seller's permit can buy for resale from 5 pieces per order by giving their resale certificate. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in California?", "The state rate is 7.25%, plus district taxes that depend on the delivery address. The 2026 average combined rate is about 9%."],
      ["Do I owe use tax if a seller doesn't charge California tax?", "Generally yes. California expects buyers to pay use tax at the rate for their address, usually on their state income tax return."],
      ["Do you have a store in Los Angeles?", "No. We sell online and deliver across California by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-texas",
    title: "Buying a Luxury Watch Online in Texas: Tax and Delivery",
    description: "How Texas buyers in Houston, Dallas, Austin and San Antonio order a luxury watch online: the 6.25% state rate, local tax up to 2%, use tax and delivery.",
    published: "2026-12-10",
    keyword: "buy luxury watch texas",
    body: `Texas has one of the strongest watch-buying cultures in the US, centered on Houston, Dallas-Fort Worth, Austin and San Antonio. Collectors there are used to buying online and having a watch overnighted. Here are the Texas-specific points. We sell online only and have no Texas showroom.

## Texas sales and use tax
- **State rate: 6.25%.**
- **Local tax:** cities, counties, transit authorities and special districts can add up to 2%, for a maximum combined rate of **8.25%**. Most large cities are at or near that maximum; the 2026 average combined rate is about 8.2% (Tax Foundation, July 2026).
- Texas taxes the sale based on where the watch is delivered.

If an online seller does not collect Texas tax, the Texas Comptroller expects you to report **use tax**. Texas has no state income tax, so individuals report use tax directly to the Comptroller rather than on an income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state) for how use tax works. This is general information, not tax advice.

## Delivery in Texas
Every watch ships by FedEx Priority Overnight, insured for its full value until an adult signs for it at your address. Plain outer packaging, no watch branding. During hot months, the box spends as little time as possible in transit; a watch in its box is not harmed by a summer delivery truck, but do not leave a parcel on the porch, and do not store a watch in a hot car. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH in US dollars. See [how to pay](/how-to-pay).

## Popular choices
Texas buyers lean toward bold steel and gold pieces: the [Day-Date 40](/watch/rolex-day-date-40-228238-champagne-2020), [Cosmograph Daytona](/watch/rolex-cosmograph-daytona-126500ln-white-2024) and [GMT-Master II](/watch/rolex-gmt-master-ii-126710blro-2021). Before buying any of them pre-owned, read [is a pre-owned Rolex worth it](/guides/is-a-pre-owned-rolex-worth-it) and [how to tell if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real).

## Buying safely
Every pre-owned watch we list is opened, timed and pressure-tested by a watchmaker, and every sale carries our written full-refund authenticity guarantee; see [authenticity](/authenticity). You can ask for a live video of any watch before you pay.

## Texas dealers
Dealers, jewelers and pawn stores with a Texas sales tax permit can buy for resale from 5 pieces per order with a Texas resale certificate. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Texas?", "6.25% state tax plus up to 2% local tax, for a maximum combined rate of 8.25%, based on the delivery address."],
      ["How do I pay Texas use tax?", "Texas has no state income tax, so individuals report use tax directly to the Texas Comptroller when a seller did not collect Texas tax."],
      ["Do you have a showroom in Houston or Dallas?", "No. We sell online only and deliver throughout Texas by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-florida",
    title: "Buying a Luxury Watch Online in Florida: Tax and the Surtax Cap",
    description: "Florida buyers in Miami, Tampa and Orlando: the 6% state tax, why local surtax applies only to the first $5,000 of a watch, use tax and insured delivery.",
    published: "2026-12-10",
    keyword: "buy luxury watch florida",
    body: `Florida is one of the busiest watch markets in the country, from Miami, Fort Lauderdale and Palm Beach to Tampa, Orlando, Naples and Jacksonville. It also has a tax rule that matters for expensive single items, which makes Florida unusual among large states. We sell online only; we have no Florida showroom.

## Florida sales and use tax
- **State rate: 6%.**
- **County discretionary sales surtax** of up to 2% is added in most counties.
- **The surtax cap:** under Florida law, the county surtax applies only to the **first $5,000** of the sales price of a single item of tangible personal property. The 6% state tax applies to the full price. For a luxury watch, that means the effective rate is close to 6% rather than the full combined rate.

The 2026 average combined rate in Florida is about 7% (Tax Foundation, July 2026), but because of the cap, what matters for a watch is mainly the 6% state rate.

If an online seller does not collect Florida tax, the Florida Department of Revenue expects you to report **use tax**; Florida has no personal income tax, so it is reported directly to the Department. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Part-time residents
Many buyers split the year between Florida and another state. Use tax generally follows where you first use the watch, which in practice usually means the delivery address. If you have the watch delivered to your Florida home, Florida's rules apply.

## Delivery in Florida
FedEx Priority Overnight, insured for its full value until an adult signs for it at your address, in plain packaging. In gated communities and condominiums, make sure the front desk is not signing on your behalf if you want the parcel handed to you. See [shipping & insurance](/shipping).

## Humidity and water
Florida's climate is hard on gaskets. A dive watch should be pressure-tested after any service or case opening; every watch we sell is pressure-tested before shipping. Rinse with fresh water after the beach or pool and keep the crown screwed down. Our [Submariner buying guide](/guides/rolex-submariner-buying-guide) covers what to check on a dive watch.

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Florida dealers
Dealers and jewelers with a Florida annual resale certificate can buy for resale from 5 pieces per order. See [wholesale](/wholesale). Browse [pre-owned](/pre-owned) and [new](/new) watches.`,
    faq: [
      ["Does Florida's county surtax apply to the full price of a watch?", "No. Florida's discretionary sales surtax applies only to the first $5,000 of a single item. The 6% state tax applies to the full price."],
      ["What is the sales tax on a Rolex in Florida?", "6% state tax on the full price, plus your county's surtax on the first $5,000 only."],
      ["Do you have a store in Miami?", "No. We sell online and deliver across Florida by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-new-york",
    title: "Buying a Luxury Watch Online in New York: Tax and Delivery",
    description: "New York buyers: the 4% state tax plus local tax (8.875% in New York City), use tax on online purchases, secure delivery in apartments, payment and returns.",
    published: "2026-12-10",
    keyword: "buy luxury watch new york",
    body: `New York City is home to some of the world's best-known watch retailers, and the competition for steel sports models there is intense. That is exactly why many New York collectors, in Manhattan, Brooklyn, Long Island, Westchester and upstate, buy online. Here is what is specific to New York. We sell online only and have no New York showroom.

## New York sales and use tax
- **State rate: 4%.**
- **Local tax** is added by counties and cities. In New York City the combined rate is **8.875%** (4% state, 4.5% city and the 0.375% Metropolitan Commuter Transportation District surcharge). Elsewhere in the state, combined rates mostly range from 7% to 8.75%. The 2026 statewide average combined rate is about 8.5% (Tax Foundation, July 2026).
- The rate is set by the delivery address.

If an online seller does not collect New York tax, you owe **use tax**, which New York residents normally report on their state income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Buying in another state does not avoid it
Some New Yorkers buy in New Jersey, Delaware or another state. If the watch comes back to New York for use, New York use tax generally applies, with a credit for sales tax properly paid to the other state.

## Delivery in apartments
FedEx Priority Overnight, insured for its full value until an adult signs for it at your address. In doorman buildings, the front desk may be allowed to sign for parcels; check how your building handles signed-for deliveries, and plan to be home if you want the watch handed to you. Plain outer packaging, no watch branding. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Skip the waitlist
New York boutiques have some of the longest interest lists in the country. Read [Rolex waitlist: how to get a Rolex without waiting](/guides/rolex-waitlist-how-to-get-a-rolex-without-waiting), then browse our [Rolex](/brands/rolex), [Patek Philippe](/brands/patek-philippe) and [Audemars Piguet](/brands/audemars-piguet) pieces.

## Buying safely
Ask for a live video, check papers against the serial, and buy with a written guarantee. See [where to buy a pre-owned Rolex online safely](/guides/where-to-buy-a-pre-owned-rolex-online-safely) and [how we authenticate](/authenticity).

## New York dealers
Dealers with a New York Certificate of Authority can buy for resale from 5 pieces per order with a resale certificate. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in New York City?", "8.875%: 4% state tax, 4.5% city tax and the 0.375% MCTD surcharge."],
      ["Can I avoid New York sales tax by buying in New Jersey?", "Generally no. If you bring the watch back to New York for use, New York use tax applies, with a credit for sales tax properly paid elsewhere."],
      ["Can the doorman sign for my watch?", "An adult must sign, and in many buildings the front desk may do so. Check your building's policy and plan to be home if you want the watch handed to you."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-new-jersey",
    title: "Buying a Luxury Watch Online in New Jersey: Tax and Delivery",
    description: "New Jersey buyers: the 6.625% sales tax, why there is almost no local tax, use tax on online purchases, insured overnight delivery and paying by wire or crypto.",
    published: "2026-12-10",
    keyword: "buy luxury watch new jersey",
    body: `New Jersey collectors in Bergen County, Hudson County, Princeton, the Shore and South Jersey sit between two of the biggest watch markets in the country, New York and Philadelphia. Many of them buy online. Here is what is specific to New Jersey. We sell online only; we have no New Jersey showroom.

## New Jersey sales and use tax
- **State rate: 6.625%.**
- **Almost no local sales tax.** Unlike New York or Pennsylvania's Philadelphia, New Jersey cities do not add their own general sales tax, so the rate is the same almost everywhere in the state.
- **Exceptions:** qualifying sellers located in Urban Enterprise Zones, and in Salem County, collect at half the statewide rate on certain sales made there. These apply to sales by businesses in those zones, not to online orders delivered from out of state.

If an online seller does not collect New Jersey tax, you owe **use tax**, usually reported on your New Jersey income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Buying across the river
New Jersey residents who buy in New York pay New York's rate at the counter. If they bring the watch home, New Jersey use tax may apply, with a credit for tax properly paid to New York. Buying online for delivery to your New Jersey address keeps things simple: one state, one rate.

## Delivery in New Jersey
FedEx Priority Overnight, insured for its full value until an adult signs for it at your address, in plain packaging. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH in US dollars. See [how to pay](/how-to-pay).

## Choosing a watch
Compare generations in our [Submariner buying guide](/guides/rolex-submariner-buying-guide), check what a full set means in [box and papers explained](/guides/box-and-papers-explained), and browse [pre-owned](/pre-owned) and [new](/new) watches. Every pre-owned watch is opened, timed and pressure-tested by a watchmaker; see [authenticity](/authenticity).

## New Jersey dealers
Dealers and jewelers can buy for resale from 5 pieces per order with a New Jersey resale certificate. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in New Jersey?", "6.625%. New Jersey has almost no local sales tax, so the rate is the same in most of the state."],
      ["Does the Urban Enterprise Zone reduced rate apply to online orders?", "Generally no. The reduced rate applies to qualifying sellers located in those zones, not to orders shipped in from out of state."],
      ["Do I owe New Jersey use tax on a watch bought online?", "If the seller did not collect New Jersey tax, generally yes, usually reported on your New Jersey income tax return."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-illinois",
    title: "Buying a Luxury Watch Online in Illinois: Tax and Delivery",
    description: "Illinois buyers in Chicago and the suburbs: the 6.25% state rate, local taxes that push Chicago above 10%, use tax, insured delivery and how to pay.",
    published: "2026-12-10",
    keyword: "buy luxury watch chicago",
    body: `Chicago is the Midwest's largest watch market, with collectors across the North Shore, the western suburbs, Naperville and downstate cities like Springfield and Champaign. Illinois has some of the highest combined sales tax rates in the country, which shapes how buyers shop. We sell online only and have no Illinois showroom.

## Illinois sales and use tax
- **State rate: 6.25%.**
- **Local taxes** from home-rule cities, counties and transit districts are added on top. Local rates can reach 4.75%, and combined rates in Chicago are above 10%. The 2026 statewide average combined rate is about 9% (Tax Foundation, July 2026).
- The rate is set by the delivery address.

If an online seller does not collect Illinois tax, you owe **use tax**, which Illinois residents usually report on their state income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Delivery in Illinois
FedEx Priority Overnight, insured for its full value until an adult signs for it at your address. In winter, a watch in its box is not harmed by cold transit; let it come to room temperature before winding and setting it. In high-rise buildings, check how the front desk handles signed-for parcels. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
Chicago collectors favor versatile everyday pieces: a [Datejust 41](/watch/rolex-datejust-41-126334-blue-2022), a [Submariner](/guides/rolex-submariner-buying-guide) or a [Speedmaster Moonwatch](/guides/omega-speedmaster-moonwatch-buying-guide). Weigh [pre-owned against new](/guides/is-a-pre-owned-rolex-worth-it) before you decide.

## Buying safely
Every pre-owned watch we list is opened, timed and pressure-tested by a watchmaker, and every sale carries our written full-refund authenticity guarantee. See [authenticity](/authenticity) and [how to tell if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real).

## Illinois dealers
Dealers and jewelers registered with the Illinois Department of Revenue can buy for resale from 5 pieces per order with a certificate of resale. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Chicago?", "Illinois charges 6.25% state tax, and Chicago's local and county taxes bring the combined rate above 10%, based on the delivery address."],
      ["Do I owe Illinois use tax on a watch bought online?", "If the seller did not collect Illinois tax, generally yes, usually reported on your Illinois income tax return."],
      ["Is it safe to ship a watch in a Chicago winter?", "Yes. The watch travels boxed and insured. Let it reach room temperature before winding or setting it."],
    ],
  },
  {
    slug: "buying-a-watch-in-states-with-no-sales-tax",
    title: "Buying a Watch in a No-Sales-Tax State: DE, OR, MT, NH, AK",
    description: "Delaware, Oregon, Montana, New Hampshire and Alaska have no statewide sales tax. What that means for buying a luxury watch online, and when tax still applies.",
    published: "2026-12-10",
    keyword: "buy rolex no sales tax",
    body: `Five US states have no statewide sales tax: Delaware, Oregon, Montana, New Hampshire and Alaska. If you live in one of them, buying a luxury watch for delivery home is usually tax-free at the state level. If you live elsewhere, these states are often promoted as a way to avoid sales tax, and that usually does not work the way people hope. This guide explains both sides. It is general information, not tax advice.

## If you live in one of these states
- **Delaware:** no sales tax. Wilmington, Dover and Newark buyers pay no state or local sales tax on a watch delivered to them.
- **Oregon:** no sales tax. Portland, Eugene, Salem and Bend buyers pay none.
- **New Hampshire:** no general sales tax, so Manchester, Nashua and Portsmouth buyers pay none on a watch.
- **Montana:** no general sales tax. A few resort communities charge local resort taxes on certain sales made there, but a watch delivered to your home from out of state is generally not affected.
- **Alaska:** no statewide sales tax, but many cities and boroughs charge local sales tax, and a growing number apply it to remote sellers. Anchorage has no local sales tax; Juneau and many other communities do. Check your borough or city.

## If you live in another state
Use tax follows the place where you use the watch. If you buy a watch in Delaware or Oregon and bring it home to New York, California or Texas, your home state generally expects you to pay use tax at your local rate. The same applies to online purchases shipped to your home without tax being collected. That is why "no sales tax" offers often save less than they appear; see our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state).

## Shipping to a friend's address in another state
Having a watch shipped to an address in a no-tax state, then bringing it home, does not change where you use it. It also creates practical risks: someone else signs for a valuable parcel, and insurance, returns and warranty paperwork show an address that is not yours. We ship to the buyer's own address, and we do not ship to freight forwarders or P.O. boxes.

## Delivery and payment
Every watch ships free by FedEx Priority Overnight, insured for its full value until an adult signs for it. Pay by crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [shipping](/shipping) and [how to pay](/how-to-pay).

## Find your watch
Browse [pre-owned](/pre-owned) and [new](/new) watches, or start with our [Rolex collection](/brands/rolex). For Canada, see [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province).`,
    faq: [
      ["Which states have no sales tax on watches?", "Delaware, Oregon, Montana and New Hampshire have no general sales tax. Alaska has no statewide tax, but many local governments charge one."],
      ["Can I avoid sales tax by buying a Rolex in Delaware or Oregon?", "Only if you live there. If you take the watch home to a state with sales tax, that state generally expects you to pay use tax."],
      ["Does Alaska charge sales tax on online purchases?", "There is no state tax, but many Alaska cities and boroughs charge local sales tax, and some apply it to remote sellers. Anchorage does not have one."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-georgia",
    title: "Buying a Luxury Watch Online in Georgia: Tax and Delivery",
    description: "Georgia buyers in Atlanta, Savannah and Augusta: the 4% state tax, county taxes that changed in 2026, use tax on online orders, insured delivery and payment.",
    published: "2026-12-10",
    keyword: "buy luxury watch atlanta",
    body: `Atlanta has become one of the South's strongest watch markets, with collectors in Buckhead, Alpharetta, Sandy Springs and Marietta, and further afield in Savannah, Augusta and Athens. Georgia's tax is mostly a county matter, which makes your address important. We sell online only; we have no Georgia showroom.

## Georgia sales and use tax
- **State rate: 4%**, one of the lower state rates.
- **County and local taxes** do most of the work. Local rates can reach 5%, and the 2026 average combined rate is about 7.6% (Tax Foundation, July 2026).
- **2026 changes:** many counties raised their rate by up to one percentage point in 2026 under Georgia's Floating Local Option Sales Tax. If you last checked your county's rate a year ago, check again.
- The rate is set by the delivery address.

If an online seller does not collect Georgia tax, the Georgia Department of Revenue expects you to report **use tax** at your county's rate. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Delivery in Georgia
FedEx Priority Overnight, insured for its full value until an adult signs for it at your address, in plain packaging with no watch branding. In summer, do not leave a delivered parcel outside or a watch in a hot car. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH in US dollars. See [how to pay](/how-to-pay).

## Choosing a watch
Atlanta buyers often start with a Rolex steel sports model. Our [Rolex waitlist guide](/guides/rolex-waitlist-how-to-get-a-rolex-without-waiting) explains how to get one without waiting, and [is a pre-owned Rolex worth it](/guides/is-a-pre-owned-rolex-worth-it) weighs pre-owned against new. Browse our [Rolex collection](/brands/rolex) and [pre-owned watches](/pre-owned).

## Buying safely
Every pre-owned watch we list is opened, timed and pressure-tested by a watchmaker, and every sale carries our written full-refund authenticity guarantee; see [authenticity](/authenticity). Ask for a live video of any watch before you pay.

## Georgia dealers
Dealers and jewelers can buy for resale from 5 pieces per order with a Georgia resale certificate. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Georgia?", "4% state tax plus county and local taxes, set by your delivery address. The 2026 average combined rate is about 7.6%."],
      ["Did Georgia sales tax change in 2026?", "Many counties raised their local rate by up to one percentage point in 2026 under the Floating Local Option Sales Tax. Check your county's current rate."],
      ["Do you have a showroom in Atlanta?", "No. We sell online and deliver across Georgia by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-arizona",
    title: "Buying a Luxury Watch Online in Arizona: Tax, Heat and Delivery",
    description: "Arizona buyers in Phoenix, Scottsdale and Tucson: how Arizona's transaction privilege and use tax apply to a watch bought online, desert heat care and delivery.",
    published: "2026-12-10",
    keyword: "buy luxury watch scottsdale",
    body: `Scottsdale, Paradise Valley and Phoenix have a large community of watch collectors, including many winter residents, and Tucson and Flagstaff add more. Arizona's tax system works a little differently from other states, and its climate matters for how you look after a watch. We sell online only; we have no Arizona showroom.

## Arizona's tax: TPT and use tax
Arizona does not have a classic sales tax. It has a **transaction privilege tax (TPT)**, which is legally a tax on the seller for doing business in Arizona, usually passed on to the buyer.
- **State rate: 5.6%.**
- **City and county rates** are added, up to 5.3% locally; the 2026 average combined rate is about 8.5% (Tax Foundation, July 2026).

When you buy from an out-of-state seller that does not collect Arizona tax, Arizona's **use tax** applies instead, and the Arizona Department of Revenue expects you to report it. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Winter residents
If you split the year between Arizona and another state, use tax generally follows where you first use the watch, which in practice is usually the delivery address. Have the watch delivered to the home where you will wear it.

## Watches and desert heat
- Never leave a watch in a parked car in summer; cabin temperatures can be extreme and are hard on lubricants, gaskets and leather.
- Steel and titanium bracelets, or rubber straps, cope with heat and sweat better than leather.
- Dry heat can age gaskets; a dive watch should be pressure-tested after any service or case opening. Every watch we sell is pressure-tested before shipping.

## Delivery in Arizona
FedEx Priority Overnight, insured until an adult signs for it at your address. In summer, make sure someone is home on delivery day so the parcel is not left outside. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
Steel sports watches on bracelets suit the climate: the [Submariner](/guides/rolex-submariner-buying-guide), the [GMT-Master II](/watch/rolex-gmt-master-ii-126710blro-2021) or the [Royal Oak 15510ST](/watch/audemars-piguet-royal-oak-15510st-blue-2023). Browse [pre-owned](/pre-owned) and [new](/new) watches.

## Arizona dealers
Dealers and jewelers with an Arizona TPT license can buy for resale from 5 pieces per order. See [wholesale](/wholesale).`,
    faq: [
      ["Does Arizona have sales tax on watches?", "Arizona has a transaction privilege tax: 5.6% state plus city and county rates. Purchases from out-of-state sellers that don't collect it are subject to Arizona use tax."],
      ["Is it safe to ship a watch to Phoenix in summer?", "Yes, the watch travels boxed and insured, but make sure an adult is home to sign so the parcel isn't left outside, and never leave a watch in a parked car."],
      ["Do you have a showroom in Scottsdale?", "No. We sell online and deliver across Arizona by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-nevada",
    title: "Buying a Luxury Watch Online in Nevada: Las Vegas and Reno",
    description: "Nevada buyers in Las Vegas, Henderson and Reno: the 6.85% state rate, county rates, use tax, and why visitors who buy in Las Vegas may still owe tax at home.",
    published: "2026-12-10",
    keyword: "buy luxury watch las vegas",
    body: `Las Vegas is one of the busiest luxury retail cities in the US, and Henderson, Summerlin and Reno have growing collector communities of their own. Many Nevada residents still buy online to find a particular reference without visiting the Strip. We sell online only; we have no Nevada showroom.

## Nevada sales and use tax
- **State rate: 6.85%.**
- **County rates** add up to about 1.5%; the 2026 average combined rate is about 8.2% (Tax Foundation, July 2026). Clark County, which includes Las Vegas and Henderson, is at the top of that range.
- The rate is set by the delivery address.

Nevada has no personal income tax, so if an online seller does not collect Nevada tax, you report **use tax** directly to the Nevada Department of Taxation. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Visitors who buy in Las Vegas
Many people buy a watch on a trip to Las Vegas. Nevada sales tax is charged at the counter. When you take the watch home, your home state may also expect use tax, usually with a credit for the Nevada tax you paid. Keep the receipt.

## Delivery in Nevada
FedEx Priority Overnight, insured for its full value until an adult signs for it at your address. In gated communities, check how the gate handles signed-for parcels. As in any desert climate, never leave a watch in a parked car in summer. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. Crypto works at any hour, which suits shift workers in hospitality and gaming. See [how to pay](/how-to-pay) and [buying a luxury watch with crypto](/guides/buying-a-luxury-watch-with-crypto).

## Choosing a watch
Gold and two-tone pieces are popular in Las Vegas, alongside steel sports models. See the [Day-Date 40](/watch/rolex-day-date-40-228238-champagne-2020), the [Constellation 41](/watch/omega-constellation-41-rose-gold-2022) and our [Rolex collection](/brands/rolex). Before buying pre-owned, read [where to buy a pre-owned Rolex online safely](/guides/where-to-buy-a-pre-owned-rolex-online-safely).

## Nevada dealers
Dealers, jewelers and pawn stores with a Nevada seller's permit can buy for resale from 5 pieces per order. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Las Vegas?", "Nevada's 6.85% state rate plus Clark County's local rate, set by the delivery address."],
      ["If I buy a watch on a Las Vegas trip, do I owe tax at home?", "Possibly. Your home state may expect use tax when you bring the watch back, usually with a credit for the Nevada sales tax you paid."],
      ["How do Nevada residents pay use tax?", "Nevada has no personal income tax, so use tax is reported directly to the Nevada Department of Taxation."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-washington-state",
    title: "Buying a Luxury Watch Online in Washington State",
    description: "Washington buyers in Seattle, Bellevue and Spokane: 6.5% state tax plus local rates, use tax, why buying in Oregon doesn't avoid it, and insured delivery.",
    published: "2026-12-10",
    keyword: "buy luxury watch seattle",
    body: `Seattle, Bellevue, Kirkland and Redmond have a large and growing collector base, and Spokane and Tacoma add more. Washington has some of the highest combined sales tax rates in the country, and it borders Oregon, which has none, so the questions here are specific. We sell online only; we have no Washington showroom.

## Washington sales and use tax
- **State rate: 6.5%.**
- **Local rates** add up to 4.2%; the 2026 average combined rate is about 9.6% (Tax Foundation, July 2026), and combined rates in the Seattle area are above 10%. Local rates rose in several areas at the start of 2026.
- The rate is set by the delivery address.

Washington has no personal income tax, so if an online seller does not collect Washington tax, you report **use tax** directly to the Washington Department of Revenue. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Buying in Oregon does not avoid it
Oregon has no sales tax, and Vancouver and southwest Washington residents often shop in Portland. Washington use tax still applies to items brought back into Washington for use. Retailers in Oregon do not charge it, but Washington expects you to report it.

## Close to Canada
If you are a Canadian visitor buying in Seattle, see [watch import duty and sales tax by province](/guides/canada-watch-import-duty-and-sales-tax-by-province) for what applies when you bring a watch home.

## Delivery in Washington
FedEx Priority Overnight, insured until an adult signs for it at your address, in plain packaging. In apartment buildings, check how the front desk handles signed-for parcels. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
Pacific Northwest weather suits water-resistant everyday watches: the [Submariner](/guides/rolex-submariner-buying-guide), the [Omega Seamaster Diver 300M](/watch/omega-seamaster-diver-300m-blue-new) or the [Tudor Black Bay Fifty-Eight](/watch/tudor-black-bay-58-m79030n-new). Browse [pre-owned](/pre-owned) and [new](/new) watches.

## Washington dealers
Dealers with a Washington reseller permit can buy for resale from 5 pieces per order. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Seattle?", "Washington's 6.5% state rate plus local taxes; combined rates in the Seattle area are above 10%, based on the delivery address."],
      ["Can I avoid Washington sales tax by buying in Portland?", "No. Washington use tax applies to items brought into Washington for use, even if Oregon charged no tax."],
      ["How do I pay Washington use tax?", "Washington has no personal income tax, so use tax is reported directly to the Washington Department of Revenue."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-massachusetts",
    title: "Buying a Luxury Watch Online in Massachusetts: Tax and Delivery",
    description: "Massachusetts buyers in Boston and beyond: the flat 6.25% sales tax, use tax on online purchases, why buying in New Hampshire still triggers it, and delivery.",
    published: "2026-12-10",
    keyword: "buy luxury watch boston",
    body: `Boston, Cambridge, Wellesley and the North and South Shores have a long tradition of watch collecting, and Worcester and Springfield add more. Massachusetts keeps sales tax simple, but its neighbor New Hampshire has none, which raises a common question. We sell online only; we have no Massachusetts showroom.

## Massachusetts sales and use tax
- **6.25%**, statewide.
- **No local sales tax** on goods such as watches, so the rate is the same in Boston as in the Berkshires.

If an online seller does not collect Massachusetts tax, you owe **use tax** at 6.25%, which Massachusetts residents normally report on their state income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Buying in New Hampshire
New Hampshire has no general sales tax, and many Massachusetts residents shop in Salem or Nashua. Massachusetts use tax still applies to items brought back into Massachusetts for use. A New Hampshire store will not charge tax, but Massachusetts expects you to report it. If you live in New Hampshire, see [buying a watch in a no-sales-tax state](/guides/buying-a-watch-in-states-with-no-sales-tax).

## Delivery in Massachusetts
FedEx Priority Overnight, insured for its full value until an adult signs for it at your address, in plain packaging. In Boston apartment buildings, check how the front desk handles signed-for parcels. In winter, let the watch come to room temperature before winding and setting it. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
Classic, versatile designs are popular in New England: the [Datejust 41](/watch/rolex-datejust-41-126334-blue-2022), the [Cartier Tank Must](/watch/cartier-tank-must-large-new) and the [IWC Portugieser Chronograph](/watch/iwc-portugieser-chronograph-iw371605-2021). Read [box and papers explained](/guides/box-and-papers-explained) before paying extra for a full set.

## Massachusetts dealers
Dealers and jewelers can buy for resale from 5 pieces per order with a Massachusetts resale certificate. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Massachusetts?", "6.25% statewide. Massachusetts has no local sales tax on watches."],
      ["Can I avoid Massachusetts sales tax by buying in New Hampshire?", "No. Massachusetts use tax applies to items brought into the state for use, even if New Hampshire charged no tax."],
      ["Do you have a showroom in Boston?", "No. We sell online and deliver across Massachusetts by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-pennsylvania",
    title: "Buying a Luxury Watch Online in Pennsylvania: Tax and Delivery",
    description: "Pennsylvania buyers in Philadelphia, Pittsburgh and beyond: the 6% state tax, the extra local tax in Philadelphia and Allegheny County, use tax and delivery.",
    published: "2026-12-10",
    keyword: "buy luxury watch philadelphia",
    body: `Philadelphia's Main Line, Pittsburgh, Lancaster, Harrisburg and the Lehigh Valley all have active watch collectors. Pennsylvania's tax is simple in most of the state, with two local exceptions, and its neighbor Delaware has no sales tax at all. We sell online only; we have no Pennsylvania showroom.

## Pennsylvania sales and use tax
- **State rate: 6%.**
- **Philadelphia** adds 2%, for **8%** in total.
- **Allegheny County**, which includes Pittsburgh, adds 1%, for **7%**.
- Everywhere else in Pennsylvania, the rate is the 6% state rate.

If an online seller does not collect Pennsylvania tax, you owe **use tax**, which Pennsylvania residents can report on their state income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Buying in Delaware
Delaware has no sales tax, and many Pennsylvanians shop in Wilmington. Pennsylvania use tax still applies to items brought back into Pennsylvania for use. If you live in Delaware, see [buying a watch in a no-sales-tax state](/guides/buying-a-watch-in-states-with-no-sales-tax).

## Delivery in Pennsylvania
FedEx Priority Overnight, insured for its full value until an adult signs for it at your address, in plain packaging. In winter, let the watch reach room temperature before winding and setting it. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
Read [is a pre-owned Rolex worth it](/guides/is-a-pre-owned-rolex-worth-it) and our [Speedmaster Moonwatch guide](/guides/omega-speedmaster-moonwatch-buying-guide), then browse [pre-owned](/pre-owned) and [new](/new) watches. Every pre-owned watch is opened, timed and pressure-tested by a watchmaker; see [authenticity](/authenticity).

## Pennsylvania dealers
Dealers and jewelers with a Pennsylvania sales tax license can buy for resale from 5 pieces per order with an exemption certificate. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Philadelphia?", "8%: Pennsylvania's 6% state tax plus Philadelphia's 2% local tax."],
      ["What is the sales tax on a watch in Pittsburgh?", "7%: the 6% state tax plus Allegheny County's 1% local tax."],
      ["Can I avoid Pennsylvania sales tax by buying in Delaware?", "No. Pennsylvania use tax applies to items brought into the state for use, even if Delaware charged no tax."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-colorado",
    title: "Buying a Luxury Watch Online in Colorado: Tax and Delivery",
    description: "Colorado buyers in Denver, Boulder and Colorado Springs: the 2.9% state rate, home-rule city taxes, use tax on online orders, altitude care and delivery.",
    published: "2026-12-10",
    keyword: "buy luxury watch denver",
    body: `Denver, Boulder, Aspen, Vail and Colorado Springs all have active watch collectors, many of whom buy online. Colorado's sales tax is one of the most fragmented in the country, so your exact address matters more here than almost anywhere else. We sell online only; we have no Colorado showroom.

## Colorado sales and use tax
- **State rate: 2.9%**, the lowest state rate of any state with a sales tax.
- **Local taxes** from counties, special districts and cities do most of the work. Local rates can reach about 9%, and the 2026 average combined rate is about 7.9% (Tax Foundation, July 2026).
- **Home-rule cities**, including Denver, Boulder, Aurora and Colorado Springs, set and in many cases collect their own sales and use taxes separately from the state.

If an online seller does not collect Colorado tax, you may owe **use tax** to the state and, in home-rule cities, to the city as well. Check both the Colorado Department of Revenue and your city's tax office. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Altitude, cold and dry air
- Mechanical watches are not affected by altitude itself; airliner cabins are pressurized lower than Denver, and watches handle both.
- Ski days mean cold and impact. A steel or titanium sports watch with a screw-down crown suits the slopes better than a dress watch.
- Let a watch that arrives on a cold day reach room temperature before winding and setting it.

## Delivery in Colorado
FedEx Priority Overnight, insured until an adult signs for it at your address, in plain packaging. Mountain addresses can take longer than the Front Range; we send tracking as soon as the watch ships. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
Outdoor-friendly picks include the [Tudor Black Bay Fifty-Eight](/watch/tudor-black-bay-58-m79030n-new), the [GMT-Master II](/watch/rolex-gmt-master-ii-126710blro-2021) and the [Speedmaster Moonwatch](/guides/omega-speedmaster-moonwatch-buying-guide). Browse [pre-owned](/pre-owned) and [new](/new) watches.

## Colorado dealers
Dealers with a Colorado sales tax license can buy for resale from 5 pieces per order. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Denver?", "Colorado's 2.9% state rate plus RTD, cultural district and Denver's own city tax, based on the delivery address. Denver is a home-rule city with its own tax."],
      ["Do I owe Colorado use tax on a watch bought online?", "If the seller did not collect Colorado tax, generally yes, and home-rule cities such as Denver and Boulder may also expect city use tax."],
      ["Does altitude affect a mechanical watch?", "No. Watches are not affected by Colorado's altitude. Cold and knocks on the slopes are the bigger concerns."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-north-carolina",
    title: "Buying a Luxury Watch Online in North Carolina",
    description: "North Carolina buyers in Charlotte, Raleigh and Durham: the 4.75% state rate, county taxes, use tax on online orders, insured delivery and paying for a watch.",
    published: "2026-12-10",
    keyword: "buy luxury watch charlotte",
    body: `Charlotte, Raleigh, Durham, Chapel Hill, Greensboro and Wilmington have fast-growing collector communities, helped by the state's finance and tech growth. North Carolina's tax is straightforward. We sell online only; we have no North Carolina showroom.

## North Carolina sales and use tax
- **State rate: 4.75%.**
- **County taxes** add 2% to 2.75% in most of the state, with some transit taxes on top in certain counties. The 2026 average combined rate is about 7.1% (Tax Foundation, July 2026), and it rose slightly in 2026 because of local changes.
- The rate is set by the delivery county.

If an online seller does not collect North Carolina tax, you owe **use tax**, which North Carolina residents normally report on their state income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Humidity and the coast
Summer humidity and Outer Banks salt air are hard on gaskets and leather straps. Rinse a dive watch with fresh water after the beach, keep the crown screwed down, and have water resistance checked after any service. Every watch we sell is pressure-tested before shipping.

## Delivery in North Carolina
FedEx Priority Overnight, insured until an adult signs for it at your address, in plain packaging. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
A first luxury watch is often a Submariner or Datejust; our [Submariner buying guide](/guides/rolex-submariner-buying-guide) and [pre-owned vs new](/guides/is-a-pre-owned-rolex-worth-it) help you decide. Browse [pre-owned](/pre-owned) and [new](/new) watches.

## North Carolina dealers
Dealers with a North Carolina sales and use tax registration can buy for resale from 5 pieces per order. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in North Carolina?", "4.75% state tax plus county tax, usually 2% to 2.75%, based on the delivery county."],
      ["Do I owe North Carolina use tax on a watch bought online?", "If the seller did not collect North Carolina tax, generally yes, usually reported on your state income tax return."],
      ["Do you have a store in Charlotte?", "No. We sell online and deliver across North Carolina by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-virginia",
    title: "Buying a Luxury Watch Online in Virginia: Tax and Delivery",
    description: "Virginia buyers in Northern Virginia, Richmond and Virginia Beach: the 5.3% base rate, regional add-ons, use tax, and how to buy and receive a watch safely.",
    published: "2026-12-10",
    keyword: "buy luxury watch virginia",
    body: `Northern Virginia, from Arlington and Alexandria to McLean and Loudoun County, is one of the wealthiest regions in the country, and Richmond, Virginia Beach and Charlottesville add more collectors. Virginia's sales tax has a statewide base plus regional add-ons. We sell online only; we have no Virginia showroom.

## Virginia sales and use tax
- **Base rate: 5.3%** everywhere: 4.3% state plus a 1% local tax that every locality charges.
- **Regional add-ons** apply in Northern Virginia, Hampton Roads and Central Virginia (0.7%), making 6% there, and a few other areas charge more. Local add-ons can reach 2.7% in total, and the 2026 average combined rate is about 5.8% (Tax Foundation, July 2026).
- The rate is set by the delivery address.

If an online seller does not collect Virginia tax, you owe **use tax**, which Virginia residents can report on their state income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## DC and Maryland neighbors
Many Northern Virginia residents work in Washington, D.C. or shop in Maryland. Use tax follows where you use the watch, so delivery to your Virginia home means Virginia's rate applies. See our [Maryland guide](/guides/buying-a-luxury-watch-in-maryland).

## Delivery in Virginia
FedEx Priority Overnight, insured until an adult signs for it at your address, in plain packaging. In apartment and condo buildings, check how the front desk handles signed-for parcels. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
Understated pieces suit Washington-area offices: the [Datejust 41](/watch/rolex-datejust-41-126334-blue-2022), the [Cartier Santos](/watch/cartier-santos-de-cartier-medium-new) and the [IWC Portugieser Chronograph](/watch/iwc-portugieser-chronograph-iw371605-2021). Read [box and papers explained](/guides/box-and-papers-explained) before buying pre-owned.

## Virginia dealers
Dealers with a Virginia resale exemption certificate can buy for resale from 5 pieces per order. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Northern Virginia?", "6%: Virginia's 5.3% base rate (4.3% state and 1% local) plus the 0.7% Northern Virginia regional tax."],
      ["Do I owe Virginia use tax on a watch bought online?", "If the seller did not collect Virginia tax, generally yes, and Virginia residents can report it on their state income tax return."],
      ["Do you have a showroom near Washington, D.C.?", "No. We sell online and deliver across Virginia and D.C. by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-maryland",
    title: "Buying a Luxury Watch Online in Maryland: Tax and Delivery",
    description: "Maryland buyers in Baltimore, Bethesda and Annapolis: the flat 6% sales tax, use tax on online orders, why buying in Delaware still triggers it, and delivery.",
    published: "2026-12-10",
    keyword: "buy luxury watch maryland",
    body: `Maryland's collectors are spread across Baltimore, Bethesda, Potomac, Columbia and Annapolis. The state's sales tax is simple and flat, but Delaware, which has no sales tax, is a short drive away. We sell online only; we have no Maryland showroom.

## Maryland sales and use tax
- **6%**, statewide.
- **No local sales tax**, so the rate is the same in Baltimore as in Ocean City.

If an online seller does not collect Maryland tax, you owe **use tax** at 6%. Maryland residents can report it on their state income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Buying in Delaware
Many Marylanders shop in Delaware to avoid sales tax. Maryland use tax still applies to items brought back into Maryland for use. If you live in Delaware, see [buying a watch in a no-sales-tax state](/guides/buying-a-watch-in-states-with-no-sales-tax).

## On the water
Chesapeake Bay boating means salt water and sun. A dive watch such as the [Submariner](/guides/rolex-submariner-buying-guide) or [Seamaster Diver 300M](/watch/omega-seamaster-diver-300m-blue-new) should be rinsed with fresh water after use, with the crown screwed down. Every watch we sell is pressure-tested before shipping.

## Delivery in Maryland
FedEx Priority Overnight, insured until an adult signs for it at your address, in plain packaging. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
Read [where to buy a pre-owned Rolex online safely](/guides/where-to-buy-a-pre-owned-rolex-online-safely), then browse [pre-owned](/pre-owned) and [new](/new) watches. Neighbors across the river: see our [Virginia guide](/guides/buying-a-luxury-watch-in-virginia).

## Maryland dealers
Dealers with a Maryland sales and use tax license can buy for resale from 5 pieces per order with a resale certificate. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Maryland?", "6% statewide. Maryland has no local sales tax."],
      ["Can I avoid Maryland sales tax by buying in Delaware?", "No. Maryland use tax applies to items brought into the state for use, even if Delaware charged no tax."],
      ["Do you have a store in Baltimore or Bethesda?", "No. We sell online and deliver across Maryland by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-ohio",
    title: "Buying a Luxury Watch Online in Ohio: Tax and Delivery",
    description: "Ohio buyers in Columbus, Cleveland and Cincinnati: the 5.75% state rate, county taxes up to 8% combined, use tax on online orders, delivery and payment.",
    published: "2026-12-10",
    keyword: "buy luxury watch ohio",
    body: `Ohio has three large metro areas, Columbus, Cleveland and Cincinnati, each with its own collector community, plus Dayton, Akron and Toledo. Ohio's sales tax depends on your county. We sell online only; we have no Ohio showroom.

## Ohio sales and use tax
- **State rate: 5.75%.**
- **County and transit taxes** add up to 2.25%, for a maximum combined rate of 8%. The 2026 average combined rate is about 7.3% (Tax Foundation, July 2026).
- The rate is set by the delivery county.

If an online seller does not collect Ohio tax, you owe **use tax**, which Ohio residents can report on their state income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Delivery in Ohio
FedEx Priority Overnight, insured until an adult signs for it at your address, in plain packaging. In winter, let the watch reach room temperature before winding and setting it. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing your first luxury watch
Many Ohio buyers are buying their first serious watch. Good starting points:
- [Is a pre-owned Rolex worth it?](/guides/is-a-pre-owned-rolex-worth-it) weighs pre-owned against new.
- [How to tell if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real) covers what a watchmaker checks.
- The [Tudor Black Bay Fifty-Eight](/watch/tudor-black-bay-58-m79030n-new) and [TAG Heuer Carrera Chronograph](/watch/tag-heuer-carrera-chronograph-cbn2011-new) are strong new choices with manufacturer warranties.
Every pre-owned watch we sell is opened, timed and pressure-tested by a watchmaker; see [authenticity](/authenticity).

## Ohio dealers
Dealers with an Ohio vendor's license can buy for resale from 5 pieces per order with a blanket exemption certificate. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Ohio?", "5.75% state tax plus county and transit tax of up to 2.25%, for a maximum of 8%, based on the delivery county."],
      ["Do I owe Ohio use tax on a watch bought online?", "If the seller did not collect Ohio tax, generally yes, and Ohio residents can report it on their state income tax return."],
      ["Do you have a store in Columbus or Cleveland?", "No. We sell online and deliver across Ohio by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-michigan",
    title: "Buying a Luxury Watch Online in Michigan: Tax and Delivery",
    description: "Michigan buyers in Detroit, Grand Rapids and Ann Arbor: the flat 6% sales tax, use tax on online purchases, winter delivery and how to pay for a luxury watch.",
    published: "2026-12-10",
    keyword: "buy luxury watch detroit",
    body: `Detroit's suburbs, from Birmingham and Bloomfield Hills to Grosse Pointe, along with Ann Arbor and Grand Rapids, have a long history of watch collecting tied to the auto industry. Michigan's sales tax is flat and simple. We sell online only; we have no Michigan showroom.

## Michigan sales and use tax
- **6%**, statewide.
- **No local sales tax**, so the rate is the same in Detroit as in the Upper Peninsula.

If an online seller does not collect Michigan tax, you owe **use tax** at 6%, which Michigan residents normally report on their state income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Across the river from Ontario
Michigan borders Ontario at Detroit–Windsor and Port Huron–Sarnia. If you are an Ontario resident, read [buying a luxury watch in Ontario](/guides/buying-a-luxury-watch-in-ontario) for the duty and HST that apply when a watch enters Canada.

## Winter and delivery
FedEx Priority Overnight, insured until an adult signs for it at your address, in plain packaging. A boxed watch is not harmed by cold transit; let it reach room temperature before winding and setting it. Upper Peninsula and rural addresses can take longer. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
Chronographs have a natural link to Detroit's motoring heritage: the [Cosmograph Daytona](/watch/rolex-cosmograph-daytona-126500ln-white-2024), the [TAG Heuer Carrera](/watch/tag-heuer-carrera-chronograph-cbn2011-new) and the [Breitling Navitimer B01](/watch/breitling-navitimer-b01-43-ab0138-2022). Browse [pre-owned](/pre-owned) and [new](/new) watches.

## Michigan dealers
Dealers with a Michigan sales tax license can buy for resale from 5 pieces per order. See [wholesale](/wholesale).`,
    faq: [
      ["What is the sales tax on a watch in Michigan?", "6% statewide. Michigan has no local sales tax."],
      ["Do I owe Michigan use tax on a watch bought online?", "If the seller did not collect Michigan tax, generally yes, usually reported on your Michigan income tax return."],
      ["Do you have a store in Detroit?", "No. We sell online and deliver across Michigan by insured FedEx Priority Overnight with adult signature."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-minnesota",
    title: "Buying a Luxury Watch Online in Minnesota: Tax and Delivery",
    description: "Minnesota buyers in Minneapolis and St. Paul: why watches are taxed even though clothing is not, the 6.875% state rate, local taxes, use tax, delivery.",
    published: "2026-12-10",
    keyword: "buy luxury watch minneapolis",
    body: `Minneapolis, St. Paul, Edina, Wayzata and Rochester all have active watch collectors. Minnesota is known for not taxing clothing, which leads to a common question about watches. We sell online only; we have no Minnesota showroom.

## Are watches tax-free in Minnesota?
No. Minnesota exempts most clothing from sales tax, but **clothing accessories are taxable**, and the Minnesota Department of Revenue lists jewelry, watches and watchbands as taxable accessories.

## Minnesota sales and use tax
- **State rate: 6.875%.**
- **Local taxes** add up to 3% in some cities and counties, including the Twin Cities metro transit tax. The 2026 average combined rate is about 8.1% (Tax Foundation, July 2026).
- The rate is set by the delivery address.

If an online seller does not collect Minnesota tax, you owe **use tax**, which Minnesota residents can report on their state income tax return. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Winter delivery
FedEx Priority Overnight, insured until an adult signs for it at your address. Make sure an adult can be home so the parcel is not left in the cold or returned to the depot. Let the watch reach room temperature before winding and setting it. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
A watch worn under winter cuffs benefits from a slimmer case: the [Datejust 41](/watch/rolex-datejust-41-126334-blue-2022), [Cartier Tank Must](/watch/cartier-tank-must-large-new) or [Royal Oak 15510ST](/watch/audemars-piguet-royal-oak-15510st-blue-2023). Browse [pre-owned](/pre-owned) and [new](/new) watches.

## Minnesota dealers
Dealers can buy for resale from 5 pieces per order with a Minnesota certificate of exemption. See [wholesale](/wholesale).`,
    faq: [
      ["Are watches taxable in Minnesota if clothing is not?", "Yes. Minnesota taxes clothing accessories, and its Department of Revenue lists jewelry, watches and watchbands as taxable."],
      ["What is the sales tax on a watch in Minneapolis?", "Minnesota's 6.875% state rate plus local and metro transit taxes, based on the delivery address."],
      ["Do I owe Minnesota use tax on a watch bought online?", "If the seller did not collect Minnesota tax, generally yes, and residents can report it on their state income tax return."],
    ],
  },
  {
    slug: "buying-a-luxury-watch-in-tennessee",
    title: "Buying a Luxury Watch Online in Tennessee: Single Article Tax",
    description: "Tennessee buyers in Nashville, Memphis and Knoxville: the 7% state tax, why local tax stops at $1,600 on a single item, the single article tax, and delivery.",
    published: "2026-12-10",
    keyword: "buy luxury watch nashville",
    body: `Nashville's growth has brought a new wave of watch collectors, alongside Memphis, Knoxville, Chattanooga and Franklin. Tennessee has one of the highest headline sales tax rates in the country, but a special rule for single items changes the picture for an expensive watch. We sell online only; we have no Tennessee showroom.

## Tennessee sales and use tax
- **State rate: 7%** on the full price.
- **Local tax** of up to 2.75% applies only to the **first $1,600** of the price of a single article, under Tennessee's single article rule.
- **State single article tax:** an additional 2.75% applies to the portion of the price between $1,600 and $3,200.
- The 2026 average combined rate is about 9.6% (Tax Foundation, July 2026), but because of the single article rules, the effective rate on a luxury watch is close to 7%.

If an online seller does not collect Tennessee tax, you owe **use tax**. Tennessee has no personal income tax on wages, so use tax is reported directly to the Tennessee Department of Revenue. See our [sales tax by state guide](/guides/sales-tax-on-watches-bought-online-by-state). This is general information, not tax advice.

## Delivery in Tennessee
FedEx Priority Overnight, insured until an adult signs for it at your address, in plain packaging. In summer, do not leave a delivered parcel outside or a watch in a hot car. See [shipping & insurance](/shipping).

## Paying
Crypto (BTC, ETH, USDT, USDC) or bank wire / ACH. See [how to pay](/how-to-pay).

## Choosing a watch
Statement pieces are popular in Nashville: the [Day-Date 40](/watch/rolex-day-date-40-228238-champagne-2020), the [Cosmograph Daytona](/watch/rolex-cosmograph-daytona-126500ln-white-2024) and the [Patek Philippe Aquanaut 5167A](/watch/patek-philippe-aquanaut-5167a-2019). Before buying pre-owned, read [how to tell if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real) and [box and papers explained](/guides/box-and-papers-explained).

## Tennessee dealers
Dealers with a Tennessee sales tax registration can buy for resale from 5 pieces per order. See [wholesale](/wholesale).`,
    faq: [
      ["Does Tennessee local sales tax apply to the full price of a watch?", "No. Under the single article rule, local tax applies only to the first $1,600 of a single item. The 7% state tax applies to the full price."],
      ["What is Tennessee's single article tax?", "An extra 2.75% state tax on the portion of a single item's price between $1,600 and $3,200."],
      ["How do Tennessee residents pay use tax?", "Use tax is reported directly to the Tennessee Department of Revenue when a seller did not collect Tennessee tax."],
    ],
  },
  {
    slug: "audemars-piguet-royal-oak-buying-guide",
    title: "Audemars Piguet Royal Oak Buying Guide: Which Reference to Buy",
    description: "Compare the Royal Oak 15202, 16202, 15300, 15400, 15500, 15510 and 37 mm models, and learn what to check before buying an AP Royal Oak pre-owned.",
    published: "2026-12-11",
    keyword: "audemars piguet royal oak buying guide",
    body: `The Royal Oak changed luxury watchmaking in 1972: a steel sports watch with an octagonal bezel, eight visible screws, a "tapisserie" dial and a bracelet that flows out of the case. Gérald Genta's design is still the core of Audemars Piguet's catalog, and it is one of the most searched watches on the pre-owned market. It is also a watch where small details — reference, generation, finishing and bracelet — make a big difference to what you are actually buying. This guide walks through the references you will meet in the US and Canada and the checks that matter before you pay.

## The two families: "Jumbo" and Selfwinding
Royal Oak time-only and time-and-date watches fall into two groups.

- **Extra-Thin "Jumbo" (39 mm).** The direct descendant of the original 5402ST. Thin case, no seconds hand, small "petite tapisserie" dial. The 15202ST was the modern Jumbo for many years; in 2022 Audemars Piguet replaced it with the **16202ST**, which uses the newer calibre 7121. Both are made in small numbers and are the hardest Royal Oaks to find.
- **Selfwinding (37 mm and 41 mm).** The everyday Royal Oak, with a center seconds hand, date at 3 o'clock and the larger "Grande Tapisserie" dial. This is where most buyers start.

## Selfwinding references, generation by generation
### 15300ST (39 mm)
The 2000s Selfwinding, with calibre 3120. A slightly smaller, more classic size than later models and usually the most accessible way into a steel Royal Oak with an in-house movement.

### 15400ST (41 mm)
Introduced in 2012, also with calibre 3120 and around 60 hours of power reserve. It made 41 mm the standard Royal Oak size. Dials carry "Automatic" text and the AP monogram.

### 15500ST (41 mm, 2019–2022)
The big upgrade: the new **calibre 4302**, beating at 28,800 vibrations per hour with about 70 hours of power reserve. The case is a little thicker than the 15400 and the "Automatic" text left the dial. Many collectors see it as the most "modern" feeling of the earlier generations.

### 15510ST (41 mm, 2022 onward)
The current 41 mm model, launched for the Royal Oak's 50th anniversary. Same calibre 4302 as the 15500, but with a revised case and a lighter, more tapered bracelet, and the dial signed in full rather than with the AP monogram. **Watches made in 2022 have a "50 years" oscillating weight** visible through the caseback; later years have the standard rotor. If a seller describes a 15510 as a 50th anniversary piece, the rotor and the warranty card date should agree. Our [Royal Oak Selfwinding 41 15510ST](/watch/audemars-piguet-royal-oak-15510st-blue-2023) is a 2023 example, so it carries the standard rotor.

### 37 mm: 15450ST and 15550ST
For smaller wrists, or anyone who prefers a vintage-sized case, the 37 mm Royal Oak is worth a serious look. The 15450ST used calibre 3120; its successor, the 15550ST (2022 onward), uses the thinner calibre 5900. On the wrist the 37 mm reads closer to the proportions of the 1972 original than the 41 mm does.

## How to choose
- **Wrist size first.** The integrated bracelet means the case and the first links behave like one rigid unit. A 41 mm Royal Oak wears larger than a round 41 mm watch. If you are between sizes, the 37 mm is often the better fit.
- **Movement and service.** Calibre 4302 (15500, 15510) gives the longer power reserve and modern architecture. Calibre 3120 (15300, 15400, 15450) is a proven movement with a long service record.
- **Dial and details.** Blue is the classic, but black, grey, white and silver variants exist in most generations. Check that the dial color is correct for the exact reference suffix on the papers.
- **Jumbo or Selfwinding.** The Jumbo is thinner and closer to the original design but far scarcer. If you want a Royal Oak to wear every day without a long hunt, a Selfwinding is the realistic choice.

## What to check on a pre-owned Royal Oak
The Royal Oak is famous for its finishing — and finishing is the easiest thing to damage.

1. **Reference, serial and papers.** The full reference (for example 15510ST.OO.1320ST.xx) identifies case, bracelet and dial. It should match the warranty card and the watch itself. Read [what box and papers really prove](/guides/box-and-papers-explained).
2. **Polishing.** Genuine Royal Oaks alternate satin-brushed surfaces with sharp polished bevels on the bezel, case and every bracelet link. A heavy-handed polish rounds those edges and softens the octagon. Ask directly whether the watch has been polished and look at the bevels under light.
3. **Bezel screws.** The eight hexagonal screw heads should be evenly aligned and undamaged. Burred or misaligned screws suggest the bezel was removed by someone without the right tools.
4. **Tapisserie dial.** Under a loupe the pattern should be crisp, even and uniform to the edges, with clean printing and applied markers that sit straight.
5. **Bracelet stretch and link count.** The tapering links are specific to each reference. Check for stretch, and ask whether all removed links are included — they matter for resale and are not simple to replace.
6. **Movement and timing.** The movement must match the reference (3120, 4302, 5900 or 7121), and the watch should run within specification and hold its power reserve. A watchmaker opening the caseback is the only conclusive check.
7. **Water resistance.** The Selfwinding is rated to 50 m. A pressure test after any service or bezel work is essential.

Every watch we list goes through these checks with a watchmaker; see [how we authenticate](/authenticity).

## Pre-owned or new?
New Royal Oaks are sold through Audemars Piguet's own boutiques, and the most wanted steel models are hard to get at retail. For most buyers in the US and Canada, the pre-owned market is the practical route — which makes the inspection above, the seller's authenticity guarantee and the return policy more important than the brand name on the listing. If you are weighing other integrated-bracelet steel sports watches, the [Patek Philippe Aquanaut 5167A](/watch/patek-philippe-aquanaut-5167a-2019) is the natural comparison.

## Buying from us
Browse [Audemars Piguet watches](/brands/audemars-piguet) and our full [pre-owned collection](/pre-owned). Delivery to the US and Canada is free, insured and signed for; Canadian buyers can read [how duty and tax work](/canada). Payment is by crypto or bank wire — see [paying for a watch with crypto](/guides/buying-a-luxury-watch-with-crypto). Dealers buying several pieces can apply for a [trade account](/wholesale).`,
    faq: [
      ["What is the difference between the Royal Oak 15500 and 15510?", "Both are 41 mm Selfwinding models with calibre 4302. The 15510ST (2022 onward) has a revised case, a lighter and more tapered bracelet and a dial signed in full instead of the AP monogram. Examples made in 2022 also carry a 50th anniversary rotor."],
      ["Is the Royal Oak Jumbo the same as the Selfwinding?", "No. The Jumbo Extra-Thin (15202ST, then 16202ST) is a 39 mm time-only watch with no seconds hand and a much thinner case. The Selfwinding has a center seconds hand, a date and a thicker case in 37 mm or 41 mm."],
      ["How can I tell if a Royal Oak has been over-polished?", "Look at the bevels on the bezel, case and bracelet links. On an unpolished watch the edges between brushed and polished surfaces are sharp and straight; heavy polishing rounds them and blurs the octagon."],
      ["Which Royal Oak size should I choose?", "Because the bracelet is integrated, the 41 mm wears larger than most round 41 mm watches. Many buyers with smaller wrists, or who like vintage proportions, prefer the 37 mm."],
    ],
  },
  {
    slug: "cartier-santos-buying-guide",
    title: "Cartier Santos Buying Guide: Sizes, Models and What to Check",
    description: "Choose between the Santos de Cartier small, medium and large, compare it with the Santos 100, Galbée and Santos-Dumont, and know what to check before you buy.",
    published: "2026-12-15",
    keyword: "cartier santos buying guide",
    body: `The Santos is one of the oldest wristwatch designs still in production. Louis Cartier created it in 1904 for the aviator Alberto Santos-Dumont, who wanted to read the time without taking his hands off the controls. More than a century later it is still square, still screwed together in plain sight, and one of the most requested watches from buyers who want something other than a round steel sports watch. This guide covers the models you will meet in the US and Canada, how to choose a size, and the checks that matter before you pay.

## The Santos family at a glance
Several very different watches carry the Santos name. Knowing which one a listing describes is the first step.

- **Santos de Cartier (2018 onward).** The current collection and the one most buyers mean. Square case with rounded corners, a bezel with eight exposed screws, an integrated bracelet that also carries screws, and two practical systems: **QuickSwitch** for changing bracelet and strap without tools, and **SmartLink** for adjusting the bracelet length yourself.
- **Santos 100 (2000s and 2010s).** Launched for the 100th anniversary of the original design. A larger, more sculpted case, usually on a leather strap, with an automatic movement. Popular pre-owned, and a different watch from the current Santos de Cartier. We source the steel [Santos 100 Large W20073X8](/watch/cartier-santos-100-large-w20073x8) to order.
- **Santos Galbée (late 1980s to 2000s).** "Galbée" means curved: a slimmer case shaped to the wrist, often in steel and gold, in quartz and automatic versions. A classic vintage-style choice.
- **Santos-Dumont.** The dressier, thinner branch of the family, with a plain bezel and a leather strap, in quartz or hand-wound versions. Closer to a dress watch than a daily sports watch. See the hand-wound [Santos-Dumont Extra-Large WSSA0032](/watch/cartier-santos-dumont-extra-large-wssa0032).

The rest of this guide focuses on the current Santos de Cartier, because that is where most pre-owned and new buyers start.

## Small, medium or large?
The current Santos de Cartier comes in three sizes. Because the case is square and the bracelet flows straight out of it, it wears larger than a round watch with the same width.

### Small
A compact quartz model with no date. It suits slim wrists and buyers who want the look without the size, but it is a different proposition from the automatic models.

### Medium (about 35 mm wide)
The sweet spot for many wrists. Automatic calibre 1847 MC, no date, rated to 100 m. Our [Santos de Cartier Medium WSSA0029](/watch/cartier-santos-de-cartier-medium-new) is the steel version with a silvered opaline dial and Roman numerals. If you are between sizes, try the medium first: the lug-to-lug length matters more than the width on a square watch.

### Large (about 40 mm wide)
The same design with more presence and a date window at 6 o'clock. Most of the bolder dial colors and special versions arrive in the large size first. On wrists under about 7 inches it can overhang, so check the length, not just the width. We source the steel [Santos de Cartier Large WSSA0018](/watch/cartier-santos-de-cartier-large-wssa0018) to order, pre-owned or new.

## Steel, two-tone or gold
- **Steel** is the most versatile and the most common on the pre-owned market. Silver, blue and green dials are the usual choices.
- **Steel and gold** is the version closest to the 1978 Santos de Cartier, which made the screwed bezel famous. It dresses up more easily, but the gold bezel and links show wear sooner than steel. Ask about the [two-tone Santos Large W2SA0009](/watch/cartier-santos-de-cartier-large-two-tone-w2sa0009) (the medium two-tone is W2SA0016).
- **Solid gold** models are heavy, quiet and much harder to find pre-owned in good condition. Check the hallmarks and the reference against the papers.

## Bracelet, straps and fit
The two systems Cartier added in 2018 are a real advantage, and worth testing on any watch you buy.

- **QuickSwitch.** A button on the back of the case releases the bracelet or strap. Most new Santos de Cartier watches come with a second strap, often leather or alligator. On a pre-owned watch, ask whether the extra strap is included; it is part of the full set.
- **SmartLink.** Each link carries a small push-button screw system that lets you remove links without a watchmaker. Ask for all removed links. A Santos sold without its spare links can be hard to size up later.

## What to check on a pre-owned Santos
The Santos is a heavily copied design. Exposed screws, Roman numerals and a blue crown stone are easy to imitate from a distance and much harder to get right up close.

1. **Reference, serial and papers.** The reference (for example WSSA0029 for the medium in steel with a silver dial) and the serial are engraved on the caseback. Both should match the warranty card. Read [what box and papers really prove](/guides/box-and-papers-explained).
2. **Bezel and bracelet screws.** The screw heads should be crisp, evenly set and undamaged. Burred slots point to work done with the wrong tools, and on a genuine watch the screws on the bezel are part of the design, not loose decoration.
3. **Dial printing.** Under a loupe the Roman numerals and the railroad minute track should be sharp, evenly spaced and perfectly aligned. Cartier often hides a tiny "Cartier" signature inside one of the numerals; it should be clean and legible, not a smudge.
4. **Crown and stone.** The crown carries a blue faceted synthetic spinel. It should be set straight and secure, with no chips, and the crown should screw in and out smoothly.
5. **QuickSwitch and SmartLink.** Release and refit the bracelet and a strap. Both should click home firmly with no play. A worn or bent QuickSwitch bar is a sign of rough use.
6. **Polishing.** The Santos alternates brushed surfaces with polished bevels on the case and bezel. Heavy polishing softens those edges and can thin the bezel around the screws. Ask whether the watch has been polished and look at it under light.
7. **Movement and timing.** The medium and large use the automatic calibre 1847 MC. A watchmaker should open the caseback, confirm the movement and check timing and power reserve. With a 100 m rating, a pressure test after any opening is essential.

Every watch we list goes through these checks with a watchmaker; see [how we authenticate](/authenticity).

## New or pre-owned?
Unlike some steel sports watches, the Santos de Cartier is generally available new, so there is less pressure to pay over the odds. A new watch comes with the full manufacturer warranty and a fresh set; a pre-owned one can make sense if it is a discontinued dial, a two-tone or gold version, or an older Santos 100 or Galbée that is no longer made. Either way, the papers, the spare links and the second strap are part of what you are buying, so confirm them before you pay. If you are also considering a Cartier dress watch, the [Tank Must, Large](/watch/cartier-tank-must-large-new) is the natural comparison; on a bracelet, look at the [Tank Française Medium WSTA0074](/watch/cartier-tank-francaise-medium-wsta0074), and for a round Cartier, the [Ballon Bleu 40 mm WSBB0040](/watch/cartier-ballon-bleu-de-cartier-40mm-wsbb0040).

## Buying a Santos from us
Browse all [Cartier watches](/brands/cartier) and our [new watches](/new). Delivery to the US and Canada is free, insured and signed for, and Canadian buyers can read [how duty and tax work](/canada). Payment is by crypto (BTC, ETH, USDT, USDC) or bank wire; see [how to pay](/how-to-pay). Want a live video of a specific watch, or looking for a Santos size or dial we do not list? [Contact us](/contact) and tell us what you are after.`,
    faq: [
      ["Which Cartier Santos size should I buy?", "The medium (about 35 mm wide) fits most wrists and has no date. The large (about 40 mm wide) adds a date and more presence. Because the case is square, both wear larger than a round watch of the same width, so check lug-to-lug length on your wrist."],
      ["What is the difference between the Santos 100 and the Santos de Cartier?", "The Santos 100 is the earlier anniversary model with a larger, more sculpted case, usually on leather. The Santos de Cartier, from 2018, has a slimmer integrated bracelet, the QuickSwitch strap system and SmartLink bracelet sizing."],
      ["Can I change the strap on a Santos de Cartier myself?", "Yes. QuickSwitch lets you release the bracelet or strap with a button on the back of the case, and SmartLink lets you remove bracelet links without tools. Keep the removed links and any spare strap."],
      ["Which movement is in the Santos de Cartier?", "The medium and large models use Cartier's automatic calibre 1847 MC. The small model is quartz."],
    ],
  },
  {
    slug: "rolex-datejust-buying-guide",
    title: "Rolex Datejust Buying Guide: 36 vs 41 and Which Reference",
    description: "Datejust 36 or 41? Compare the 16200, 116200, 126200, Datejust II 116300 and 126300/126334, and learn what to check before you buy a pre-owned Datejust.",
    published: "2026-12-18",
    keyword: "rolex datejust buying guide",
    body: `The Datejust is the Rolex most people picture when they hear the name. It arrived in 1945 as the first self-winding, waterproof chronometer wristwatch to show the date in a window on the dial, and the formula has barely changed since: an Oyster case, a date at 3 o'clock under a magnifying cyclops lens, a smooth or fluted bezel and a choice of bracelets. With dozens of references, two main sizes and countless dials, generation differences are easy to miss in a listing photo. This guide explains the references you will meet in the US and Canada, how to choose between 36 mm and 41 mm, and what to check before you pay for a pre-owned Datejust.

## How to read a Datejust reference
The reference number engraved between the lugs at 12 o'clock tells you most of what you need to know.

- **The first digits give the generation.** Five-digit references starting with 16 (such as 16200 or 16234) are the older 36 mm watches; six-digit references starting with 116 are the mid-2000s to 2010s generation; references starting with 126 are the current generation with the calibre 3235.
- **The last digit gives the bezel and metal.** On the steel references, a 0 means a smooth steel bezel, a 4 means a fluted 18k white gold bezel (Rolex calls this combination White Rolesor), a 3 means steel with yellow gold (Yellow Rolesor) and a 1 means steel with Everose gold (Everose Rolesor).

So a 126334 is a current-generation Datejust 41 in steel with a white gold fluted bezel, and a 126200 is a current Datejust 36 in steel with a smooth bezel. If the reference on the case does not fit the bezel, metal or size of the watch in front of you, stop and ask why.

## Datejust 36: the classic size
For most of its history the Datejust was a 36 mm watch, and many collectors still think this is the size it looks best in.

### 16200 and 16234 (late 1980s to mid-2000s)
The first generation with a sapphire crystal and the quickset date, powered by the calibre 3135. Expect lighter bracelets with hollow end links, and check service history carefully: many are now decades old.

### 116200 and 116234 (mid-2000s to 2018)
Still calibre 3135, but with a more solid bracelet, and solid end links. This generation also brought a wide choice of dials. It is a good middle ground between vintage feel and modern build.

### 126200 and 126234 (2018 onward)
The current Datejust 36, with the calibre 3235 and about 70 hours of power reserve. The case keeps the classic proportions; the movement, clasp and finishing are fully current.

## Datejust 41: the modern size
### Datejust II, 116300 and 116334 (2009 to 2016)
Rolex's first move to 41 mm. The Datejust II used the calibre 3136 and has a wide bezel with large hour markers and hands. It is not the same watch as the later Datejust 41, even though both are 41 mm.

### Datejust 41, 126300, 126334, 126333 and 126331 (2016 onward)
The current 41 mm Datejust. Rolex slimmed the bezel, refined the lugs and returned to markers and hands in classic Datejust proportions, and fitted the calibre 3235 with about 70 hours of power reserve. The two-tone 126333 and 126331 arrived first, followed by the steel 126300 and 126334. Our [Datejust 41 126334](/watch/rolex-datejust-41-126334-blue-2022) is a 2022 example with a white gold fluted bezel and a blue dial on the Jubilee bracelet.

## 36 mm or 41 mm?
- **Measure your wrist.** As a rough guide, many buyers under about 7 inches prefer the 36 mm, and many above that prefer the 41 mm. The Datejust has short lugs, so it wears close to its stated size, but the 41 mm has more dial and a wider bracelet (21 mm at the lugs against 20 mm).
- **Think about how you dress.** The 36 mm slides under a cuff and reads as classic and understated. The 41 mm has more presence, especially with a bright dial.
- **Try the bracelet, not just the case.** A Jubilee makes either size look dressier and feel more flexible on the wrist; an Oyster bracelet makes it look sportier.
- **Smaller sizes exist too.** The Datejust 31 (references starting 278) and Datejust 28 (starting 279) are worth a look for smaller wrists.

## Smooth or fluted, Oyster or Jubilee
The smooth steel bezel is quieter and more resistant to everyday knocks. The fluted bezel is the traditional Datejust look, but on steel models it is made of 18k white gold, which is softer: flutes can flatten or dent over time. The five-link Jubilee bracelet was created for the Datejust in 1945 and suits it naturally; the three-link Oyster is sturdier and easier to clean. On current models both close with a folding Oysterclasp with the Easylink extension, which adds about 5 mm of length for warm days.

If you are deciding between a Datejust and its neighbors: the [Oyster Perpetual 41 124300](/watch/rolex-oyster-perpetual-41-124300) has no date and no cyclops, for a cleaner dial, and the [Day-Date 40](/watch/rolex-day-date-40-228238-champagne-2020) is made only in precious metals and adds the day of the week spelled out at 12 o'clock.

## What to check on a pre-owned Datejust
The Datejust is the most produced and most copied Rolex model, so a careful inspection matters more than the dial color.

1. **Reference, serial and papers.** The reference sits between the lugs at 12 o'clock; on modern watches the serial is engraved on the rehaut at 6 o'clock. Both should match the warranty card. Read [what box and papers really prove](/guides/box-and-papers-explained).
2. **Dial correctness.** Each reference was made with a specific list of dials. A dial that was never offered in that reference, uneven printing or markers that sit crooked suggest a replacement or aftermarket dial. Diamond dials and bezels need extra care: they should be factory Rolex, not added later.
3. **Cyclops and date.** The cyclops should magnify the date about two and a half times so it fills the lens. The date should change cleanly around midnight.
4. **Fluted bezel condition.** Look along the flutes under light. Rounded or dented flutes mean knocks or heavy polishing.
5. **Case polishing.** A Datejust case has fine edges between brushed and polished surfaces. Over-polishing softens the lugs and can thin them, which matters for value.
6. **Bracelet stretch.** Jubilee bracelets in particular stretch with years of wear. Hold the watch by the case: a tired bracelet sags in a curve. Check the clasp closes firmly.
7. **Movement and timing.** The movement must match the reference (3135, 3136 or 3235). A watchmaker should open the case, confirm the calibre and check timing, power reserve and water resistance after any opening.

For the full list of signs of a fake, read [how to tell if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real). Every watch we sell goes through these checks with a watchmaker; see [how we authenticate](/authenticity).

## Pre-owned or new?
Popular Datejust dial and bezel combinations can still mean a wait at retail, and older references such as the 16234 or the Datejust II are only available pre-owned. Our guide [is a pre-owned Rolex worth it](/guides/is-a-pre-owned-rolex-worth-it) weighs up both options.

## Buying a Datejust from us
Browse our [Rolex watches](/brands/rolex) and the full [pre-owned collection](/pre-owned). Delivery to the US and Canada is free, insured and signed for, and Canadian buyers can read [how duty and tax work](/canada). Payment is by crypto (BTC, ETH, USDT, USDC) or bank wire; see [how to pay](/how-to-pay). Looking for a specific Datejust reference, size or dial we do not list? [Contact us](/contact) with the reference and we will source it.`,
    faq: [
      ["What is the difference between the Datejust II and the Datejust 41?", "Both are 41 mm. The Datejust II (116300, 116334; 2009 to 2016) has a wider bezel, larger markers and hands and the calibre 3136. The Datejust 41 (126300, 126334 and two-tone versions; 2016 onward) has a slimmer bezel, classic proportions and the calibre 3235 with about 70 hours of power reserve."],
      ["Should I buy a Datejust 36 or 41?", "It depends mostly on your wrist and style. Many buyers with wrists under about 7 inches prefer the 36 mm, which is the classic size; the 41 mm has more dial and a slightly wider bracelet. Try both bracelets, as a Jubilee dresses either size up."],
      ["Is the fluted bezel on a steel Datejust real gold?", "Yes. On steel Datejust references ending in 4, such as the 126334 or 126234, the fluted bezel is 18k white gold. Gold is softer than steel, so check the flutes for dents or rounding."],
      ["Which Datejust movement is best?", "The current calibre 3235 (126 references) has about 70 hours of power reserve and Rolex's latest escapement. The earlier 3135 and 3136 are proven movements with long service records; what matters most on a pre-owned watch is its service history and timing."],
    ],
  },
  {
    slug: "rolex-gmt-master-ii-buying-guide",
    title: "Rolex GMT-Master II Buying Guide: Pepsi, Batman, Sprite",
    description: "The steel Pepsi left the Rolex range in 2026. Compare every modern GMT-Master II, from the 16710 to the 126710 and 126720VTNR, and what to check pre-owned.",
    published: "2026-12-24",
    keyword: "rolex gmt-master ii buying guide",
    body: `Rolex dropped the red and blue "Pepsi" GMT-Master II from its range at Watches and Wonders in spring 2026. That covers the steel 126710BLRO and the white gold 126719BLRO, so both are now pre-owned watches only. If you want one, or you are choosing between the colors that remain, this guide explains which reference is which and what to check before you pay.

## What a GMT-Master II does
A GMT-Master II shows a second time zone with an extra hand that goes around the dial once every 24 hours, read against a 24-hour bezel. The normal hour hand jumps forward or back in one-hour steps without stopping the watch, so when you land you change the local hour and leave home time alone. Turn the bezel and you can read a third zone.

That jumping hour hand separates the GMT-Master II from the older GMT-Master, such as the 1675 and 16700.

## The colors and their nicknames
Collectors use nicknames. Rolex uses letters at the end of the reference, taken from the French color names.

- **BLRO, "Pepsi":** blue and red. Discontinued in 2026.
- **BLNR, "Batman" or "Batgirl":** blue and black.
- **GRNR, "Bruce Wayne":** gray and black, added in steel in 2024.
- **VTNR, "Sprite":** green and black, with the crown on the left.
- **CHNR, "Root Beer":** brown and black, made with Everose gold.
- **LN:** all black. The steel 116710LN ended around 2019.

## Which generation to buy
### 16710 (1989 to 2007)
The long-running 40 mm version with an aluminum bezel insert in black, red and blue, or red and black ("Coke"). It uses the calibre 3185, with the 3186 in some late pieces. The case is slimmer on the wrist than today's watches. Aluminum fades and scratches, and inserts are easy to swap, so ask whether the insert is original to the watch.

### 116710LN and 116710BLNR (2007 to 2019)
The first steel generation with a ceramic Cerachrom bezel, a larger-looking case and a solid bracelet with a better clasp. The black LN came first and the blue and black BLNR followed in 2013. Both use the calibre 3186 and came on the Oyster bracelet. This is often the sensible middle choice: modern build without the newest reference number.

### 126710BLRO, 126710BLNR and 126710GRNR (2018 onward)
The current generation has the calibre 3285, with about 70 hours of power reserve. The steel Pepsi arrived in 2018 and the BLNR in 2019, both on the five-link Jubilee bracelet, with the three-link Oyster added in 2021. Our [126710BLRO listing](/watch/rolex-gmt-master-ii-126710blro-2021) shows the Pepsi on Jubilee.

### 126720VTNR (2022 onward)
The left-handed GMT. The crown sits at 9 o'clock and the date moves to the left side of the dial. It suits people who wear a watch on the right wrist, and anyone whose crown digs into the back of the hand. We source the [126720VTNR](/watch/rolex-gmt-master-ii-126720vtnr) to order.

## Oyster or Jubilee?
The Jubilee is lighter-feeling and dressier. The Oyster looks sportier and shows fewer fine scratches between its links. Rolex has offered the steel models on either, so check that the bracelet on a pre-owned watch matches the one on its warranty card. A swapped bracelet is not a fault, but it should be disclosed and reflected in the price.

## Is a discontinued Pepsi a good buy?
Buy it because you want to wear it. Asking prices on discontinued Rolex models can rise on the news and settle again later, and nobody can tell you what one will be worth in five years. What you can control is the watch itself: condition, a full set and a seller who puts everything in writing.

## What to check on a pre-owned GMT-Master II
1. **The jumping hour hand.** Pull the crown to the first position and turn it. The local hour hand should click cleanly in one-hour steps while the seconds keep running. Many fakes move the 24-hour hand instead.
2. **The bezel.** It should turn both ways with firm, even clicks. On ceramic bezels look for chips at the edge, and for a clean line where the two colors meet.
3. **The 24-hour hand.** Set home time, then confirm that it points to the correct hour on the bezel.
4. **Reference, serial and card.** The reference is engraved between the lugs at 12 o'clock and the serial on the inner ring at 6 o'clock. Both must match the warranty card.
5. **The movement.** A 126710 should have a calibre 3285, a 116710 a 3186. A mismatch means a mixed or fake watch.
6. **The case.** Look for sharp lug edges. Heavy polishing rounds them off for good.

Our guide on [how to tell if a Rolex is real](/guides/how-to-tell-if-a-rolex-is-real) covers the general checks, and [box and papers explained](/guides/box-and-papers-explained) shows what a full set should contain.

## Find the right GMT-Master II
Tell us the color, bracelet, oldest year you would accept and whether you need box and papers. Use the form below and we will reply with what we can offer, with photos and a written price. You can also browse all [Rolex watches](/brands/rolex).`,
    faq: [
      ["Is the Rolex Pepsi discontinued?", "Yes. The steel 126710BLRO and the white gold 126719BLRO left the Rolex range at Watches and Wonders in spring 2026. They are now available only on the pre-owned market."],
      ["What is the difference between a Batman and a Batgirl?", "Both are the blue and black GMT-Master II. Collectors usually say Batman for the watch on the Oyster bracelet and Batgirl for the one on the Jubilee. Rolex does not use either name."],
      ["What is the difference between a GMT-Master and a GMT-Master II?", "On a GMT-Master II the local hour hand jumps on its own in one-hour steps, so you can change time zones without stopping the watch and read a third zone with the bezel. On the older GMT-Master the hour hand and 24-hour hand are linked."],
      ["Can you swim with a GMT-Master II?", "Modern references are rated to 100 m, which is enough for swimming when the crown is screwed down. Have a pre-owned watch pressure-tested first, because seals age."],
    ],
  },
  {
    slug: "rolex-daytona-buying-guide",
    title: "Rolex Daytona Buying Guide: 116500LN vs 126500LN and Older",
    description: "Compare the automatic steel Rolex Daytona references, 16520, 116520, 116500LN and 126500LN: movements, bezels, how to tell them apart and what to check first.",
    published: "2026-12-24",
    keyword: "rolex daytona buying guide",
    body: `The Daytona is among the hardest Rolex models to buy at retail and one of the most copied. The good news for a pre-owned buyer is that the automatic steel versions come down to four references. Learn how to tell them apart and most bad listings give themselves away.

## The four automatic steel Daytonas
### 16520 (1988 to 2000)
The first automatic Daytona. Its calibre 4030 was based on the Zenith El Primero and heavily reworked by Rolex, which is why collectors call it the "Zenith Daytona". It has a steel bezel and sapphire crystal. Small dial differences change the value a lot, so this is a watch to buy with expert help.

### 116520 (2000 to 2016)
The first with Rolex's own chronograph movement, the calibre 4130, with about 72 hours of power reserve. The steel bezel stays. A quick way to tell it from a 16520: the running seconds move from the 9 o'clock counter to the 6 o'clock counter.

### 116500LN (2016 to 2023)
The same calibre 4130 with a black Cerachrom ceramic bezel, which resists scratches far better than steel. The white dial with black-ringed counters is the one people call the "Panda".

### 126500LN (2023 onward)
The current steel model, with the calibre 4131 and about 72 hours of reserve. At first glance it looks like the 116500LN, so the next section matters. Our [126500LN listing](/watch/rolex-cosmograph-daytona-126500ln-white-2024) is the white dial version.

## 116500LN vs 126500LN: how to tell them apart
- **Bezel edge:** the 126500LN has a thin steel rim around the ceramic. On the 116500LN the ceramic runs to the edge.
- **Hour markers:** slimmer on the 126500LN, broader on the 116500LN.
- **Counter rings:** thinner on the 126500LN.
- **Case and lugs:** redrawn on the 126500LN with a more even taper.
- **Movement:** calibre 4131 against 4130.

Both are 40 mm, rated to 100 m and offered with a black or white dial. In daily use they perform the same. Choose the 126500LN if you want the current watch, and the 116500LN if you prefer the bolder dial or find a better example.

## Black dial or white?
The white dial draws the most demand and usually costs more. The black dial is easier to read at a glance and often the better value for the same reference and condition. If you do not have a strong preference, ask for prices on both.

## Steel, two-tone or gold?
Two-tone and gold Daytonas use the same movements and case design as the steel watches of their era. Because demand concentrates on steel, some two-tone and older gold pieces can be easier to find than you might expect. Gold is softer and heavier, so check the case and bracelet more closely for dents and polishing.

## What to check before you buy
1. **Reference against details.** Compare the bezel edge, markers and counters with the list above. A "126500LN" with ceramic to the edge is not a 126500LN.
2. **Chronograph.** Unscrew the pushers, then start, stop and reset several times. The hands should start without a jump, stop at once and return exactly to zero.
3. **Counters.** Let the chronograph run and confirm that the minute and hour counters advance. On many fakes the counters do not work, or show something else.
4. **Pushers and crown.** All three should screw down smoothly. They keep water out only when they are closed.
5. **Movement.** Photos of the open caseback should show the right calibre. Ask for them, or for a watchmaker's report.
6. **Serial and card.** The serial on the inner ring at 6 o'clock must match the warranty card.
7. **Service history.** A chronograph costs more to service than a three-hand watch. Ask when it was last done and by whom.

## Why sellers want payment before shipping, and how to stay safe
A Daytona is a favorite tool of scammers: a real-looking photo, a price that is too good and pressure to pay today. Before you send money to any dealer, including us, ask for a live video of the exact watch with the serial visible and get the condition, set and return terms in writing. Our [10 checks for buying a pre-owned Rolex online](/guides/where-to-buy-a-pre-owned-rolex-online-safely) walks through the rest.

## Ask us for a Daytona
Tell us the reference or era, the dial color and your delivery state or province in the form below. We will reply with what is available, photos and a written price. You can also see [every Rolex we list](/brands/rolex) or read [how to get a Rolex without the waitlist](/guides/rolex-waitlist-how-to-get-a-rolex-without-waiting).`,
    faq: [
      ["What is the difference between the 116500LN and 126500LN?", "The 126500LN, launched in 2023, has a thin steel rim around the ceramic bezel, slimmer hour markers, thinner counter rings, a redrawn case and the calibre 4131. The 116500LN, made from 2016 to 2023, has ceramic to the bezel edge and the calibre 4130. Both have about 72 hours of power reserve."],
      ["Which Daytona has the Zenith movement?", "The 16520, made from 1988 to 2000. Its calibre 4030 was based on the Zenith El Primero and modified by Rolex. From the 116520 in 2000 onward, steel Daytonas use Rolex's own chronograph movements."],
      ["Is the Daytona an everyday watch?", "It can be. It is rated to 100 m with the crown and pushers screwed down. It has no date, and the steel-bezel versions show scratches more easily than the ceramic ones."],
    ],
  },
  {
    slug: "tudor-black-bay-58-vs-rolex-submariner",
    title: "Tudor Black Bay 58 vs Rolex Submariner: Which to Buy",
    description: "Tudor Black Bay 58 (79030N and the slimmer 2026 version) against the Rolex Submariner 124060: size, movement, clasp, water resistance and who each one suits.",
    published: "2026-12-24",
    keyword: "tudor black bay 58 vs rolex submariner",
    body: `Both are black-dial Swiss dive watches from the same family of companies, and one costs several times more than the other. The Tudor Black Bay Fifty-Eight is not a cheap Submariner, though. It is smaller, more vintage in style and, for many wrists, the better fit. Here is how to choose, including which Black Bay 58 to look for now that Tudor has updated it.

## The short answer
- **Choose the Black Bay 58** if you like a 39 mm case, warm gilt details and a watch you will not worry about wearing.
- **Choose the Submariner** if you want the modern 41 mm shape, ceramic bezel, finer clasp adjustment and the Rolex name, and are happy to pay for them.

## Side by side
### Size
The Black Bay 58 is 39 mm wide with 20 mm lugs. The current Submariner is 41 mm. On a wrist under about 7 inches the Tudor usually looks more balanced.

### Movement
The Black Bay 58 79030N uses the calibre MT5402, a chronometer-certified movement with about 70 hours of reserve. The no-date [Submariner 124060](/watch/rolex-submariner-124060) uses the calibre 3230, also with about 70 hours. Either will run through a weekend off the wrist.

### Bezel
The 79030N has an aluminum insert with gilt markings. It can scratch and fade, which some owners enjoy. The Submariner's ceramic insert keeps its color and resists scratches, but a hard knock can chip it.

### Bracelet and clasp
This is where the Rolex pulls ahead. The Submariner's Glidelock clasp extends in small steps without tools. The 79030N came on a rivet-style steel bracelet, a leather strap or a fabric strap, and its clasp does not have that quick adjustment.

### Water resistance
300 m for the Submariner and 200 m for the Tudor. Both are far beyond what swimmers and snorkelers need.

## 79030N or the 2026 Black Bay 58?
In April 2026 Tudor launched an updated black Black Bay 58, reference M7939A1A0NU. The differences that matter:

- **Thickness:** 11.7 mm, down from 11.9 mm.
- **Movement:** calibre MT5400-U, certified as a Master Chronometer by METAS, with about 65 hours of reserve.
- **Clasp:** Tudor's T-fit quick-adjust clasp.
- **Bracelets:** three-link, five-link or rubber.

If you adjust your bracelet through the day, the new version is worth seeking out. If you prefer the original look, or want better value, the 79030N remains an excellent watch. Our [Black Bay Fifty-Eight 79030N](/watch/tudor-black-bay-58-m79030n-new) is the earlier reference on the steel bracelet. Check the reference in any listing, because sellers often write only "BB58".

## Which holds its value better?
The Submariner has a longer record of strong resale demand. The Tudor costs less to begin with, so there is less money tied up in it. Treat either as something to wear rather than an investment, and keep the box and papers. They help when you sell or trade.

## What to check on a pre-owned example
**Black Bay 58**
1. The reference on the card matches the watch: 79030N is black, 79030B is blue.
2. The bezel turns one way with firm clicks and the pip lines up at 12.
3. The date of purchase on the warranty card. Tudor's guarantee runs five years and is transferable, so a recent watch may still be covered.

**Submariner**
1. The clasp slides and locks at each step.
2. The ceramic bezel has no chips at the edge.
3. The serial at 6 o'clock matches the card.

The [Submariner buying guide](/guides/rolex-submariner-buying-guide) compares all the modern Submariner references, including the date version, the [126610LN](/watch/rolex-submariner-date-126610ln-2023).

## Still not sure?
Send us your wrist size, budget and which look you prefer, using the form below. We will suggest a specific reference and tell you what we can offer. You can also browse [Tudor](/brands/tudor) and [Rolex](/brands/rolex).`,
    faq: [
      ["Is the Tudor Black Bay 58 made by Rolex?", "No. Tudor and Rolex are sister brands founded by Hans Wilsdorf, but the Black Bay 58 is a Tudor watch with its own design and a different movement from the Submariner."],
      ["Is the Tudor 79030N discontinued?", "Tudor launched a new black Black Bay 58, the M7939A1A0NU, in April 2026. The 79030N is the earlier version and is still easy to find from dealers. Check the reference number in the listing to be sure which one you are buying."],
      ["Can you dive with a Black Bay 58?", "Yes. It is rated to 200 m, has a one-way bezel and a screw-down crown. Have any pre-owned dive watch pressure-tested before taking it in the water."],
    ],
  },
  {
    slug: "breitling-navitimer-b01-43-buying-guide",
    title: "Breitling Navitimer B01 43 Guide: AB0138 Dials and Checks",
    description: "Which Breitling Navitimer B01 Chronograph 43 to buy: AB0138 dial colors and reference codes, 41 vs 43 vs 46 mm, how the slide rule works and what to check.",
    published: "2026-12-24",
    keyword: "breitling navitimer b01 43 ab0138",
    body: `The Navitimer is the pilot's chronograph with the busy dial and the rotating slide rule. Breitling redesigned it in 2022 for the model's 70th anniversary, and that generation is the one most buyers want. This guide covers the 43 mm version, reference AB0138: the dial colors, how to read the code and what to inspect on a pre-owned one.

## What changed in 2022
- The slide-rule ring became flat instead of sloped, which helped make the case thinner.
- The winged AOPA logo of the Aircraft Owners and Pilots Association returned below 12 o'clock.
- The tachymeter scale was dropped, for a cleaner dial.
- The caseback became sapphire, so you can see the calibre B01.
- The date sits inside the counter at 6 o'clock.

If a seller describes a watch as the "new" Navitimer, check for the wings logo and the display back.

## How to read an AB0138 reference
The full code tells you the dial and the strap. For the steel 43 mm watches:

- **AB0138211B1:** black dial
- **AB0138241G1:** silver dial
- **AB0138241C1:** ice blue dial
- **AB0138241K1:** copper dial
- **AB0138241L1:** mint green dial

After that, **A1** means a steel bracelet and **P1** an alligator strap. So AB0138211B1A1 is a black dial on steel, the version in our [Navitimer listing](/watch/breitling-navitimer-b01-43-ab0138-2022). If the code on the card does not fit the dial or strap in the photos, ask why. Straps are often changed, which is fine when it is disclosed.

## 41, 43 or 46 mm?
All three share the calibre B01 and nearly the same thickness, from 13.6 to 13.95 mm.

- **41 mm** suits smaller wrists, and anyone who finds the Navitimer dial loud.
- **43 mm** is the middle choice, with the dial still easy to read. It measures 13.69 mm thick and about 49 mm from lug to lug.
- **46 mm** gives the slide rule the most room and wears large.

Measure across the flat top of your wrist. If it is less than about 50 mm, try the 41 first.

## How the slide rule works
The outer ring turns against a fixed scale, like the slide rule pilots once used for fuel and distance. The everyday use is multiplication. To work out a 20% tip, set 20 on the outer ring against the 10 on the inner scale. Then find your bill on the inner scale and read the tip opposite, on the outer ring. The slide rule does not show the decimal point, so you place it yourself.

## Living with it
The calibre B01 has about 70 hours of power reserve and a smooth column-wheel chronograph. The main limit is water: the Navitimer is rated to 3 bar, or 30 m, and the crown does not screw down. That covers rain and hand washing, not swimming. If you need a chronograph for the pool, look at another model.

## What to check on a pre-owned Navitimer
1. **The bezel.** It should turn smoothly both ways without slipping, since it carries the slide rule.
2. **Chronograph.** Start, stop and reset several times. All hands should return exactly to zero.
3. **Date change.** Advance the time past midnight and watch the date switch.
4. **Crystal.** It is curved sapphire with anti-reflective coating on both sides. The outside coating can show fine scratches, so ask for a photo at an angle.
5. **Bracelet.** Count the links in the photos and ask for the largest wrist it fits. Extra links are costly.
6. **Papers.** The reference and serial on the card should match the caseback.

Not sure how much papers should matter? Read [box and papers explained](/guides/box-and-papers-explained).

## Want a dial we do not list?
Tell us the color, size and strap in the form below. We will let you know whether we can source it, with photos and a written price. See also our [Breitling page](/brands/breitling) and the [Omega Speedmaster guide](/guides/omega-speedmaster-moonwatch-buying-guide) if you are comparing chronographs.`,
    faq: [
      ["What does AB0138 mean on a Breitling?", "It is the reference family for the steel Navitimer B01 Chronograph 43 introduced in 2022. The characters that follow give the dial color and the strap or bracelet."],
      ["Is the Breitling Navitimer waterproof?", "It is rated to 3 bar (30 m), which covers splashes and rain. It is not a watch for swimming or diving."],
      ["Does the Breitling B01 movement need winding?", "It is automatic, so wearing it keeps it wound. Fully wound, it runs for about 70 hours off the wrist."],
    ],
  },
  {
    slug: "patek-philippe-aquanaut-vs-nautilus",
    title: "Patek Philippe Aquanaut vs Nautilus: Which Should You Buy?",
    description: "Aquanaut 5167A or Nautilus 5711 and 5811? Compare size, bracelet, movement and water resistance, see what is discontinued, and learn what to check pre-owned.",
    published: "2026-12-24",
    keyword: "patek philippe aquanaut vs nautilus",
    body: `The Nautilus and the Aquanaut are Patek Philippe's two sports watches. They share movements and a rounded, porthole-like outline, yet they feel different on the wrist and sit far apart in availability. If you are deciding between them, start with one question: do you want a metal bracelet or a rubber-style strap?

## Where they come from
The **Nautilus** was introduced in 1976, designed by Gérald Genta, with hinge-like "ears" on the sides of the case and a bracelet that flows out of it. The **Aquanaut** followed in 1997 as a younger, simpler relative, with a rounded octagonal bezel, an embossed checkerboard dial and a composite strap.

## The references to know
### Aquanaut 5167A
Steel, 40.8 mm, 8.1 mm thin, with a black dial, date and black "Tropical" composite strap. It has been in the range since 2007 and is still listed by Patek Philippe. Our [Aquanaut 5167A](/watch/patek-philippe-aquanaut-5167a-2019) is a 2019 piece. The version on a steel bracelet, the 5167/1A, has been discontinued.

### Nautilus 5711/1A
The steel time-and-date Nautilus most people picture, made from 2006 to 2021. It is only available pre-owned, and it is one of the most sought-after and most copied modern watches.

### Nautilus 5811/1G
The 2022 successor, in white gold instead of steel: 41 mm, 8.2 mm thin, with a blue dial. We source the [5811/1G-001](/watch/patek-philippe-nautilus-5811-1g-001) to order.

For the Nautilus's 50th anniversary in 2026, Patek Philippe released limited editions in platinum and white gold. None is in steel.

## How they compare in daily use
- **Comfort:** the Aquanaut's strap is light and shrugs off sweat. The Nautilus bracelet is thinner and dressier, and heavier in white gold.
- **Fit:** the Aquanaut strap can be cut to size. That matters when you buy pre-owned: a strap cut for a small wrist cannot be lengthened, so ask for its measurement.
- **Dress code:** the Nautilus passes under a suit cuff more naturally. The Aquanaut is happier with a T-shirt.
- **Scratches:** brushed and polished bracelet surfaces mark easily. The Aquanaut has less metal to worry about.
- **Attention:** more people recognize a Nautilus. Many owners see the Aquanaut's lower profile as a plus.

## A note on water resistance
Older Aquanaut papers and listings say 120 m. Patek Philippe's own page for the 5167A now says 30 m, the same as the Nautilus 5811. For a pre-owned watch of any age, what counts is a recent pressure test. Ask for the result before you swim with it.

## Movement: 324 or 26-330?
Earlier 5167A and 5711 watches use the calibre 324 S C. The current 5167A and the 5811 use the newer 26-330 S C. Both are automatic with date and a power reserve of roughly 35 to 45 hours, so expect to reset the watch after a weekend off. The movement should fit the age of the watch and the reference on its Certificate of Origin.

## What to check before you buy
1. **Certificate of Origin.** It should show the reference, case number and movement number. At this level, a missing certificate affects value more than on most brands.
2. **Case edges.** Both designs depend on crisp contrasts between brushed and polished surfaces. Rounded edges mean heavy polishing.
3. **Dial.** The embossing should be even and the date window clean.
4. **Strap or bracelet.** Confirm the length, number of links and that the clasp is original.
5. **Service history.** Ask for dates and invoices.
6. **The seller's written terms.** Get the authenticity guarantee, returns and condition in writing before you pay.

## So which one?
Buy the **Aquanaut** if you want a Patek Philippe you can wear every day, in steel, from a reference that is still made. Buy the **Nautilus** if the bracelet and the 1976 design are the reason you want a Patek at all. If you also like the Royal Oak, our [Audemars Piguet Royal Oak guide](/guides/audemars-piguet-royal-oak-buying-guide) covers Genta's other famous design.

Tell us which reference you want, the set you need and your budget in the form below, and we will reply with what is available. See also our [Patek Philippe page](/brands/patek-philippe).`,
    faq: [
      ["Is the Aquanaut cheaper than the Nautilus?", "In general a steel Aquanaut 5167A asks for less than a steel Nautilus 5711, which is discontinued. Prices move with condition, year and papers, so compare quotes for specific watches."],
      ["Is the Patek Philippe Nautilus 5711 discontinued?", "Yes. The steel 5711/1A was made from 2006 to 2021. The white gold 5811/1G replaced it in 2022."],
      ["Is the Aquanaut 5167A still in production?", "It was still shown on Patek Philippe's website in December 2026, with a black dial and composite strap. The steel bracelet version, 5167/1A, has been discontinued."],
    ],
  },
  {
    slug: "cartier-love-bracelet-size-guide",
    title: "Cartier Love Bracelet Size Guide and Pre-Owned Checks",
    description: "How to measure for a Cartier Love bracelet, sizes 15 to 21, classic vs small vs medium width, old and new screws, and what to check on a pre-owned bracelet.",
    published: "2026-12-24",
    keyword: "cartier love bracelet size guide",
    body: `The Cartier Love bracelet is an oval bangle in two halves that closes with screws. It cannot be stretched or shortened, so the size has to be right the first time. That matters even more pre-owned, where you may not have the option of an easy exchange. Here is how to measure, which width to choose and what to ask a seller.

## How to measure your wrist
1. Wrap a soft tape, or a strip of paper, around your wrist just below the wrist bone.
2. Keep it snug but not tight, and read the size in centimeters.
3. Add 1 cm for a close fit or 2 cm for a looser one. This is Cartier's own advice.

A 16 cm wrist therefore takes a size 17 for a close fit or an 18 for a loose one. Measure late in the day, when wrists are slightly larger, and measure the wrist you will wear it on.

## The sizes
The number is the inside circumference in centimeters.

- **15:** 5.9 in
- **16:** 6.3 in
- **17:** 6.7 in
- **18:** 7.1 in
- **19:** 7.5 in
- **20:** 7.9 in
- **21:** 8.3 in

The size is the same across widths, so a 17 in the small model has the same inside measurement as a 17 in the classic.

### Between two sizes?
Advice differs from dealer to dealer. Decide by how you will wear it. Go closer if you want it to stay put on its own, and looser if you plan to stack it, or if your hands swell in the heat. Because the bracelet is oval, one that is too large turns on the wrist and knocks against things.

## Which width?
- **Classic, 6.1 mm:** the original 1969 design by Aldo Cipullo. It closes with two screws, and the two halves come apart.
- **Small, 3.65 mm:** lighter and easy to stack. It has a hinge on one side and one screw.
- **Medium, 4.8 mm:** a recent addition between the two, also hinged with one screw.

If you want one bracelet to wear alone, the classic has the most presence. If you already wear a watch on the same wrist, the small model sits beside it more easily.

## Old screws or new screws?
On older classic bracelets the screws come right out when you open it. On newer ones, from about 2011, they stay attached to the bracelet, so you cannot drop one. Neither is better made. With the older system, ask whether the screws are original and still tighten fully.

Only use the Cartier screwdriver meant for the bracelet, and check from time to time that the screws are tight. A different tool can damage the slots.

## What to check on a pre-owned Love bracelet
1. **Engravings inside.** Look for the Cartier signature, the size, the gold mark (750 for 18k gold, 950 for platinum) and a serial number. They should be crisp and even.
2. **Screw motifs.** The pattern around the outside should be sharp and evenly spaced.
3. **The join.** On the classic, the two halves should meet flush with no gap or step.
4. **The screws.** They should turn smoothly and hold. Ask for a short video of the bracelet being opened and closed.
5. **Weight.** Solid gold feels heavy for its size. A light bracelet is a warning sign.
6. **Polishing.** Scratches are normal. Repeated polishing softens the motifs, which cannot be undone.
7. **What comes with it.** Ask about the box, certificate and screwdriver.

Papers help, but they can be faked too. For a purchase at this level, have the bracelet checked by an independent jeweler or Cartier boutique soon after it arrives, and agree the seller's return terms in writing before you pay.

## Ask about a Love bracelet
We list a [Cartier Love bracelet](/shop/cartier-love-bracelet) for buyers in the US and Canada. Before you order, ask us to confirm the size, metal, condition and what is included. Send your wrist measurement in the form below and we will tell you whether it fits. You can also see all our [designer jewelry](/jewelry) or our [Cartier watches](/brands/cartier).`,
    faq: [
      ["Can a Cartier Love bracelet be resized?", "No. It is a rigid oval bangle, so you need to buy the right size. Measure your wrist and add 1 cm for a close fit or 2 cm for a loose one."],
      ["Can you wear a Love bracelet with a watch?", "Yes, but gold and steel scratch each other. Wear them on different wrists, or accept some marks on both."],
      ["Does the Love bracelet come off?", "Yes. It opens with the screwdriver supplied with it. It is easier with a second person, especially on the classic model with two separate halves."],
      ["How do I know if a pre-owned Love bracelet is real?", "Check the engravings, gold mark, serial number, screw motifs, weight and how the halves meet. For certainty, have it inspected by an independent jeweler or by Cartier."],
    ],
  },
  {
    slug: "how-to-buy-a-pre-owned-watch-in-canada",
    title: "How to Buy a Pre-Owned Watch in Canada: 2027 Guide",
    description: "Buying a pre-owned Rolex, Omega or Cartier in Canada: local dealer, private sale or a US seller, what duty and tax add, and the checks to make before you pay.",
    published: "2026-12-24",
    keyword: "buy pre-owned watch in canada",
    body: `Canadian buyers have three realistic ways to get a pre-owned luxury watch: a dealer in Canada, a private seller, or a dealer in the US who ships north. Each has a different total cost and a different level of risk. This guide compares them, then gives you a checklist that works for all three. Tax details were checked in December 2026.

## Option 1: a dealer in Canada
You see the price in Canadian dollars, pay your province's sales tax at checkout and have no customs step. You may be able to try the watch on. The trade-off is choice, because the Canadian market is smaller and specific references can take time to appear.

**Ask:** who did the authentication, what the warranty covers, and what the return terms are.

## Option 2: a private seller
Often the lowest asking price, and the highest risk. There is usually no warranty and no return. If the watch turns out to be fake or stolen, getting your money back is hard.

**Protect yourself:** meet at a watchmaker's shop or a bank, have the watch opened and checked before you pay, compare the serial with the papers, and get a signed bill of sale with the seller's identification.

## Option 3: a US dealer who ships to Canada
More choice, with extra steps. You pay in US dollars, and the courier collects the charges due at the border.

- **Duty:** Canada's 2026 tariff lists a 5% rate on wrist watches. A Swiss-made watch does not become duty-free because it ships from the US. CUSMA only covers goods that originate in Canada, the US or Mexico.
- **Sales tax:** GST or HST on the value including duty, and provincial tax in some provinces.
- **Brokerage:** the courier's fee for clearing the parcel. Ask for it in advance.
- **Exchange rate:** your bank's rate is usually less favorable than the one you see online.

### Does the 2026 Canadian surtax on US goods apply?
Canada introduced a new surtax on listed US goods on September 8, 2026. It depends on where the goods **originate**, not where they are shipped from, so a watch made in Switzerland is not a US-origin good. The invoice should state the country of manufacture. The border agency (CBSA) has the final word, so confirm with the courier or a broker if you are unsure.

## A simple way to compare offers
Turn every offer into one figure, in Canadian dollars, delivered to your door:

1. Convert the price at your bank's real rate.
2. For a watch from outside Canada, add 5% duty.
3. Add your sales tax to the total so far.
4. Add shipping, insurance and brokerage.
5. Set aside money for a service if the watch has no recent service record.

A US price that looks lower can end up level with a Canadian one, or the other way around. Our [duty and sales tax guide by province](/guides/canada-watch-import-duty-and-sales-tax-by-province) has the rate for each province and territory.

## Checks before you pay anyone
1. **A real, recent photo or live video** of the exact watch, with the serial visible.
2. **Reference and serial** that match the papers.
3. **Condition in words:** polished or not, replaced parts, water-resistance test, last service.
4. **What is included:** full set, papers only or watch only.
5. **Authenticity terms in writing,** including who pays if the watch fails an independent check.
6. **Returns to where?** Sending a watch back across the border costs money and needs the right paperwork. Ask how a refund of duty and tax would work.
7. **Payment you understand.** Wires and crypto cannot be reversed. Confirm the details from the email with your order number, and never accept changed details by text.
8. **Honest customs value.** Refuse any offer to declare a lower value. It is illegal, and it can leave you underinsured.

## Buying from us in Canada
We ship to every province and territory, insured and signed for. Prices are in US dollars with an approximate Canadian figure, and you pay the duty and tax at delivery. Details are on our [Canada page](/canada), and local guides cover [Ontario](/guides/buying-a-luxury-watch-in-ontario), [Quebec](/guides/buying-a-luxury-watch-in-quebec), [British Columbia](/guides/buying-a-luxury-watch-in-british-columbia) and [Alberta](/guides/buying-a-luxury-watch-in-alberta).

Tell us the watch you want and your province in the form below. We will reply with availability, photos and a written price in US dollars.`,
    faq: [
      ["Is it cheaper to buy a watch in the US and ship it to Canada?", "Sometimes. Add the exchange rate, 5% duty, your GST, HST or provincial tax and the courier's brokerage fee to the US price, then compare it with a Canadian offer including tax."],
      ["Do I pay duty on a used watch shipped to Canada?", "Being used does not make a watch duty-free. Duty depends on the type of goods and where they were made, and tax is charged on the value. CBSA decides the final amount."],
      ["Is it safe to buy a pre-owned Rolex online in Canada?", "It can be, if you see live video of the exact watch, match the serial to the papers, and get the authenticity and return terms in writing before you pay."],
      ["Does the Canadian surtax on US goods apply to Swiss watches?", "The surtax that began on September 8, 2026 applies to listed goods that originate in the US. A Swiss-made watch does not originate in the US, even when it is shipped from there. Confirm with CBSA or your courier for your parcel."],
    ],
  },
  {
    slug: "resale-certificate-for-watch-dealers",
    title: "Resale Certificates for Watch Dealers: US and Canada Guide",
    description: "What a resale certificate does, how US watch dealers, jewelers and pawn shops get one, buying from another state, and what Canadian dealers use when importing.",
    published: "2026-12-24",
    keyword: "resale certificate for watch dealers",
    body: `If you buy watches to resell, you should not normally pay sales tax on your stock. The document that makes this work in the US is a resale certificate. Suppliers ask for it when you open a trade account, and a missing or outdated one can delay an order. This guide explains how it works for watch dealers, jewelers, pawn shops and online resellers, and what the Canadian equivalent looks like.

This is general information checked in December 2026, not tax advice. Rules differ by state, so confirm yours with the state revenue department or an accountant.

## What a resale certificate does
Sales tax is meant to be paid once, by the final customer. A resale certificate is your signed statement to the supplier that you are buying goods to resell. The supplier keeps it on file and does not charge you sales tax. You then collect tax from your own customer where it applies.

It covers stock only. If you take a watch out of inventory to wear or give away, you generally owe use tax on it. Using the certificate for personal purchases can lead to back taxes and penalties.

## How to get one
1. **Set up your business.** Register your company or trade name, and get an EIN from the IRS if you need one.
2. **Register for a sales tax permit** with your state's revenue department. Your permit number is what makes the certificate valid.
3. **Fill in the certificate** with your business name, address, permit number and a description of what you buy, such as "watches and jewelry for resale".
4. **Send it to each supplier** and keep a copy.

Some states have their own form. Examples:

- **California:** CDTFA-230
- **Texas:** Form 01-339
- **New York:** Form ST-120
- **Illinois:** Form CRT-61
- **Florida:** an Annual Resale Certificate, which expires every December 31

If you buy in Florida, put the renewal in your calendar. Send your suppliers the new certificate each January.

## Buying from a supplier in another state
This is where dealers get caught out. Many states accept a certificate based on your home-state permit, but not all do. TaxJar's 2026 list of places that do not accept out-of-state certificates names Alabama, California, Florida, Hawaii, Illinois, Louisiana, Maryland, Massachusetts, Vermont, Virginia, Washington State and Washington, D.C. The details vary by state and sources do not always agree, so check with the state itself.

The **Uniform Sales and Use Tax Resale Certificate** from the Multistate Tax Commission can save paperwork. The Commission says 36 states have indicated that it can be used as a resale certificate, with conditions noted on the form. Your supplier can still ask for a state form.

## Canadian dealers: what you need instead
Canada has no US-style resale certificate for GST/HST. If you are registered, you normally pay the tax on stock and claim it back as an input tax credit.

When you import stock from the US as a business, you need:

- **A business number** from the Canada Revenue Agency, with an import-export (RM) account.
- **Registration in the CARM Client Portal,** the border agency's system for duties and taxes. You must register your own business. A customs broker cannot do it for you.
- **A clear commercial invoice** with the true value, the country of manufacture and the reference of each watch.

GST paid at the border can generally be claimed back to the extent you use the goods in your business. Duty cannot be claimed that way, so build it into your cost. The provincial part of HST is generally not collected at the border on commercial goods, though you may need to self-assess it. Provincial sales taxes have their own exemption rules. Our [duty and tax guide by province](/guides/canada-watch-import-duty-and-sales-tax-by-province) covers the rates.

## Other licenses to check
A resale certificate is about tax only. Many states, provinces and cities also license secondhand dealers, precious metal dealers and pawnbrokers. Those rules can include keeping records, holding items for a set time and reporting to police, mostly when you buy from the public. Call your city or county licensing office before you start buying over the counter.

## Checklist before you open a trade account
- Registered business name and address that match your documents
- Sales tax permit and current resale certificate, or Canadian business number
- Name and ID of the person allowed to place orders
- Business bank account for wires
- A list of the references, conditions and quantities you want

## Open a dealer account with us
We supply new and pre-owned watches to registered dealers in the US and Canada, from 5 pieces per order in any mix of brands. [Send a trade request](/wholesale) with your resale certificate or business number and the references you need, and we will reply with current stock and trade pricing. New to sourcing? Start with [how to buy luxury watches wholesale](/guides/how-to-buy-luxury-watches-wholesale).`,
    faq: [
      ["Is a resale certificate the same as a sales tax permit?", "No. The permit is your registration with the state to collect sales tax. The resale certificate is the form you give a supplier, usually quoting that permit number, so that you are not charged tax on goods you will resell."],
      ["Do I need a resale certificate to buy watches wholesale?", "In the US, a supplier normally needs one to sell to you without sales tax, and many require it to open a trade account. Canadian dealers give their business number instead."],
      ["Does a resale certificate expire?", "It depends on the state. Florida's expires every December 31, while others last for years or have no set end date. Check with your state revenue department."],
      ["Can I use my resale certificate to buy a watch for myself?", "No. It is only for goods you intend to resell. If you keep a watch for personal use, you generally owe use tax on it."],
    ],
  },
  {
    slug: "omega-seamaster-diver-300m-buying-guide",
    title: "Omega Seamaster Diver 300M Buying Guide: Every Generation",
    description: "Compare every Omega Seamaster Diver 300M generation, from the 1993 original to the calibre 8800 model, and the checks to make before you buy new or pre-owned.",
    published: "2026-12-25",
    keyword: "omega seamaster diver 300m buying guide",
    body: `The Seamaster Diver 300M is Omega's best-known dive watch: a wave-pattern dial, a helium escape valve at 10 o'clock and a 300 m rating, worn on screen by James Bond since the 1990s. It has gone through four main generations, and the differences between them matter more than the shared name suggests. This guide explains which version is which, how it compares with Omega's other divers, and what to check before you pay.

## How to read a Diver 300M reference
Since the late 2000s Omega uses a long reference such as **210.30.42.20.03.001**. Read it in blocks:

- **210:** the collection and generation. 210 is the current model, 212 the ceramic generation before it.
- **30:** the case and bracelet. 30 is steel on a steel bracelet; 32 is usually steel on a rubber strap.
- **42:** the case size in millimeters.
- **20:** the movement family, here the automatic Co-Axial with date.
- **03.001:** the dial color and the version. On the 210 references, 01 is black, 03 blue and 04 white.

Older pieces use short four-digit references with a suffix, such as 2531.80 or 2220.80. When a seller quotes a reference, check it against the dial, bezel and bracelet in the photos. A blue dial on a reference that should be black is a question to ask before anything else.

## The four generations
### The original (1993 to the mid-2000s)
The first Seamaster Professional Diver 300M arrived in 1993 with a 41 mm case, the wave-engraved dial, skeleton sword hands, a scalloped bezel and the helium valve crown at 10 o'clock. Pierce Brosnan wore the quartz 2541.80 in GoldenEye in 1995, and the automatic 2531.80 followed in later films. These watches use ETA-based movements and an aluminum bezel insert. They are the most affordable way into the line, but most are now old enough to need a full service, and parts such as hands, inserts and bracelets have often been replaced.

### The first Co-Axial generation (mid-2000s)
References such as the 2220.80 kept the classic look but moved to Omega's Co-Axial calibre 2500, with applied markers on the wave dial and the same 41 mm case. The bezel insert is still aluminum. This generation is a good middle choice for someone who wants the classic design with a more modern movement.

### The ceramic generation (early 2010s to 2018)
The 212.30.41.20 references brought a ceramic bezel insert and a glossy black, blue or white dial **without** the waves, still at 41 mm, with the calibre 2500D. Some buyers prefer its cleaner dial; others miss the waves. It is often overlooked, which can make it good value pre-owned.

### The current model (2018 onward)
For the 25th anniversary in 2018 Omega redesigned the watch at 42 mm. The dial is now ceramic with the waves laser-engraved into it, the bezel is ceramic, the date moved to 6 o'clock and the helium valve became a conical crown. A sapphire caseback shows the **calibre 8800**, a Co-Axial Master Chronometer certified by METAS, with about 55 hours of reserve and resistance to magnetic fields of 15,000 gauss. The bracelet has flatter links and a clasp with a diver's extension, so you can wear it over a wetsuit sleeve. Our [new blue 210.30.42.20.03.001](/watch/omega-seamaster-diver-300m-blue-new) and the [black 210.30.42.20.01.001](/watch/omega-seamaster-diver-300m-black-210-30-42-20-01-001), which we source to order, are both this generation.

## Which one should you buy?
- **You want the newest movement and the best bracelet:** the 2018-onward 210 reference. It also has the most dial and strap options.
- **You prefer a smaller, slimmer watch:** a 41 mm 2220.80 or 212 reference wears a little lighter.
- **You want the Bond look of the 1990s:** the 2531.80, bought with a recent service and its original parts.
- **You want a cleaner dial:** the 212 ceramic generation.

Blue is the classic color of the line; black is the easiest to wear with everything; white and gray change the character of the watch more than you might expect. See it in person or ask for a video in daylight before you decide.

## Diver 300M, Planet Ocean or Seamaster 300?
Omega makes three main mechanical dive watches. The **Diver 300M** is the sporty, detailed one with the wave dial. The **Planet Ocean** is larger, rated to 600 m and plainer in design. The **Seamaster 300** takes its look from the vintage Seamaster of the 1950s, with no helium valve and a cleaner case. If you are also looking at Rolex or Tudor, our [Black Bay 58 vs Submariner guide](/guides/tudor-black-bay-58-vs-rolex-submariner) compares two of the other common choices.

## What to check before you buy
1. **The helium valve.** It should screw down fully and sit closed. A valve left open is a common reason for water getting in.
2. **The crown.** It should screw down smoothly without forcing. Rough threads mean wear on the tube.
3. **The bezel.** It should turn one way only, with firm, even clicks. Look for chips on the edge of a ceramic insert and fading on an aluminum one.
4. **The dial.** On the current model the waves should be crisp and even across the whole dial. On older pieces, check the lume on the hands and markers ages the same way.
5. **The movement.** A 2018-onward watch shows the calibre 8800 through the caseback. The engraving should be clean and the movement should match the reference.
6. **Papers.** The serial on the warranty card must match the watch. Master Chronometer watches also come with a METAS card that names the serial. Our guide to [box and papers](/guides/box-and-papers-explained) explains what a full set should contain.
7. **Water resistance.** Seals age. Ask for a recent pressure test before you swim with a pre-owned Seamaster.

Every watch we sell is checked by a watchmaker before it ships. See [how we authenticate](/authenticity).

## New or pre-owned?
A new Diver 300M comes with ${PROMISES.warrantyNew}. A pre-owned one costs less and lets you choose from all four generations, and we add our ${PROMISES.warrantyPreowned}. Read our [Speedmaster Moonwatch buying guide](/guides/omega-speedmaster-moonwatch-buying-guide) if you are deciding between Omega's two icons.

## Find your Seamaster
Browse our [Omega watches](/brands/omega), the [new collection](/new) and [pre-owned watches](/pre-owned). Tell us the generation, dial color, bracelet or strap and whether you need box and papers. Use the form below and we will reply with what we can offer, photos of the exact watch and a written price. Payment is by crypto or bank wire; see [how to pay](/how-to-pay).`,
    faq: [
      ["Is the Omega Seamaster Diver 300M a good first luxury watch?", "Yes, for many buyers. It is water-resistant to 300 m, it has a certified automatic movement on the current model and it suits most wrists. Try the 42 mm size on if you have a slim wrist, or look at the older 41 mm generations."],
      ["What does the helium escape valve do?", "It lets helium out of the case during decompression after long dives in a pressurized chamber. Most owners never use it. Keep it screwed down unless you are a saturation diver."],
      ["What is the difference between the Diver 300M and the Planet Ocean?", "The Planet Ocean is larger, rated to 600 m and plainer, without the wave dial. The Diver 300M is the sportier, more detailed design."],
      ["Can I swim with a pre-owned Seamaster Diver 300M?", "Yes, once a watchmaker has pressure-tested it. Screw down the crown and the helium valve before you go in the water, and rinse it in fresh water after salt water."],
    ],
  },
  {
    slug: "patek-philippe-aquanaut-5167a-buying-guide",
    title: "Patek Philippe Aquanaut 5167A Buying Guide: What to Check",
    description: "Buying a pre-owned Aquanaut 5167A? Learn the references, calibre 324 vs 26-330, dial and strap details, papers and the checks that matter before you pay.",
    published: "2027-01-01",
    keyword: "patek philippe aquanaut 5167a",
    body: `The Aquanaut 5167A is the steel Aquanaut most people mean when they say "Aquanaut": 40.8 mm, black embossed dial, composite strap. It has been in Patek Philippe's catalog since 2007, which is good news for buyers, because there are many pre-owned pieces to choose from. It also means watches from different years are not identical. This guide explains what changed, which details belong to which watch, and what to check before you buy one in the US or Canada.

If you are still deciding between the Aquanaut and the Nautilus, read our [Aquanaut vs Nautilus comparison](/guides/patek-philippe-aquanaut-vs-nautilus) first. This page assumes you have chosen the Aquanaut.

## Where the 5167A fits in the Aquanaut family
The Aquanaut line started in 1997. The first steel model, the 5065A, had a 38 mm case. In 2007 the 5167A replaced it with a larger 40.8 mm case, measured from 10 to 4 o'clock, and a thickness of only 8.1 mm.

The references you will meet next to it:

- **5167A:** steel case on a black composite strap. Still listed by Patek Philippe.
- **5167/1A:** the same watch on an integrated steel bracelet. It was discontinued in 2025, so it is now a pre-owned-only watch.
- **5167R:** rose gold with a brown dial and strap.
- **5168G:** the larger 42 mm white gold model. It is a different watch, not a gold 5167.

The full reference ends with a suffix such as -001, the standard black dial. Market specialists also list limited versions, for example a 5167A-010 from 2011 and a 5167A-012 made for Singapore in 2019. Retailer-signed dials exist as well. For any of these, the suffix and the dial must match the Certificate of Origin exactly, because a correct dial is a large part of what you are paying for.

## The dial: small changes over the years
Every 5167A dial has the embossed Aquanaut pattern, applied white gold numerals with luminous coating and white gold baton hands. Early watches have a flatter black dial. Patek Philippe now describes the current dial as sunburst charcoal gray fading to black at the edge, so it shows more life in sunlight.

Neither version is "wrong", but the dial should suit the year on the papers. When you compare photos from different sellers, look at the finish in daylight, the evenness of the embossing right up to the date window at 3 o'clock, and the luminous material, which should glow evenly on the hands and numerals.

## Movement: calibre 324 S C or 26-330 S C
Earlier 5167A watches use the **calibre 324 S C**. The current model uses the **26-330 S C**, a self-winding movement with a 21K gold central rotor, a Gyromax balance, a Spiromax balance spring and a frequency of 4 Hz. Patek Philippe gives its power reserve as 35 to 45 hours.

The difference you notice when wearing it: the 26-330 S C stops the seconds hand when you pull the crown out to set the time, which makes precise setting easier. Both movements are visible through the sapphire caseback.

What matters when buying is that the movement matches the reference and the year on the Certificate of Origin, and that the movement number on the papers matches the watch. Our own [Aquanaut 5167A from 2019](/watch/patek-philippe-aquanaut-5167a-2019) has the calibre 324 S C, as its papers state.

## Strap, clasp and fit
The 5167A comes on Patek Philippe's composite "Tropical" strap with a patented steel fold-over clasp. The strap is light and comfortable in hot weather, which is why many owners wear it every day. Later straps are softer than early ones, and early straps can look dull or hard after years of use.

Two points matter more on a pre-owned 5167A than on most watches:

1. **Length.** The strap is cut to fit. A strap trimmed for a small wrist cannot be lengthened, so ask for the measured length, or whether an uncut spare strap is included.
2. **Clasp.** The clasp should be signed and close firmly with no play. A generic clasp on a genuine watch still costs you when you sell.

A replacement strap from Patek Philippe is possible, but ask how long it takes before you count on it.

## Water resistance: 30 m or 120 m?
Older papers, boxes and listings often say 120 m. Patek Philippe's own page for the 5167A now says 30 m. We use the manufacturer's current figure. In practice, the rating printed anywhere matters less than a recent pressure test, because seals age. Ask for one before the watch goes near a pool.

## What to check before you buy
1. **Certificate of Origin.** It should show the reference with its suffix, the case number and the movement number, and they must match the watch. See [box and papers explained](/guides/box-and-papers-explained) for what a full set contains.
2. **Case finishing.** The Aquanaut case alternates brushed and polished surfaces with sharp lines between them. Soft, rounded edges or a mirror shine where there should be brushing point to heavy polishing.
3. **Bezel and caseback.** Look for dents on the rounded octagonal bezel and scratches on the sapphire caseback.
4. **Dial and hands.** No marks around the date window, no scratches on the hands, even luminous material.
5. **Crown.** It should screw down smoothly. Forcing it damages the tube.
6. **Timekeeping and service.** Ask for a recent timing result and the service history with dates.
7. **Strap and extras.** Strap length, spare strap, signed clasp, box, and any service papers.
8. **The seller's terms in writing.** Authenticity guarantee, condition grade, returns and warranty, agreed before you pay.

Every watch we sell is opened and checked by a watchmaker before it ships. You can read the steps in [how we authenticate](/authenticity). A pre-owned Patek Philippe from us comes with our ${PROMISES.warrantyPreowned} and a ${PROMISES.returnDays}-day return window.

## Buying a 5167A from the US or Canada
We ship ${PROMISES.shipping} to all 50 states and every Canadian province. Canadian buyers pay GST or HST, and any duty that applies, to the carrier at delivery. Payment is by bank wire or crypto, with the details sent by email for your order only.

Dealers and jewelers who need Patek Philippe pieces for their own stock can request them through our [wholesale program](/wholesale), from ${PROMISES.wholesaleMinUnits} pieces per order.

## Ask about an Aquanaut
See our [Patek Philippe watches](/brands/patek-philippe), or tell us the reference and suffix you want, strap or bracelet, the year range and whether you need full papers. Use the form below and we will reply with what we can offer, photos of the exact watch and a written price.`,
    faq: [
      ["When did Patek Philippe launch the Aquanaut 5167A?", "In 2007, when it replaced the 38 mm 5065A. It is still in Patek Philippe's catalog on its composite strap."],
      ["Is the Aquanaut 5167/1A discontinued?", "Yes. The steel bracelet version, 5167/1A, was discontinued in 2025. The strap version, 5167A, remains in production."],
      ["Which movement is in the Aquanaut 5167A?", "Earlier watches use the calibre 324 S C. The current model uses the calibre 26-330 S C, which stops the seconds hand while you set the time. The Certificate of Origin shows which one your watch should have."],
      ["Can you swim with an Aquanaut 5167A?", "Patek Philippe rates the current 5167A at 30 m. Only swim with a pre-owned watch after a recent pressure test, with the crown screwed down."],
      ["Can an Aquanaut strap be lengthened?", "No. The composite strap is cut to size, so a strap trimmed for a smaller wrist has to be replaced. Ask for the strap length or a spare uncut strap before you buy."],
    ],
  },
];
export const GUIDE_BY_SLUG = new Map(GUIDES.map((g) => [g.slug, g]));
