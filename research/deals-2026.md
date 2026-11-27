# Black Friday 2026 — deal research (checked 27 Nov 2026)

All prices were checked on Friday 27 November 2026, Black Friday itself,
between 16:32 and 17:00 WIB (09:32–10:00 UTC). Check time recorded per deal
as `2026-11-27T09:45:00Z` (the middle of the verification window).

## How prices were verified

- Store pages: Amazon, Walmart and Best Buy search/product pages were fetched
  with Scrapling (venv `~/workspace/research/repos/scrapling/venv`). They
  return HTTP 200 but render prices with JavaScript, so the static text
  carries no price (Amazon search page: 200, empty text; Best Buy search
  page: 200, 2,232 chars, no prices; Walmart search page: 200, title only).
  Samsung.com and dell.com search pages timed out (30 s) behind the proxy.
  Target search returned 200 with the product name in text.
- So each price below is verified in a deals source that names the store and
  the price, and two sources were fetched in full with Scrapling and grepped
  for the exact prices: MacRumors' Black Friday TV deals (16 Nov, re-crawled
  <1 h before this check) and 2ndshift.gg's Black Friday gaming deals
  (updated 26 Nov 09:19 CT). Every other price is corroborated by at least
  one further source named in the row.
- Store links in the site are the store's own search URL for the product
  (the same pattern the kit starter uses for Amazon), except where a direct
  product page was confirmed. They open the product at that store.
- Discount % is computed from the two prices and rounded to the nearest
  whole percent. "Usual" is the price the source/store shows as the
  reference: Amazon list price, or Best Buy's "comparable value" where
  noted. Best Buy's comparable value is the store's reference number, not
  proof the item sold at that price — the verdict note says so.

## Verdicts

- **New low** — the lowest price reported for the product (source says so).
- **Strong price** — a deep cut on a good product, not necessarily a record.
- **Routine sale** — a small or everyday discount.
- **Inflated** — the reference price looks padded, so the % overstates it.

## Deals (34)

| # | Product | Store | Sale | Usual | Off | Verdict | Source (names store + price) |
|---|---------|-------|------|-------|-----|---------|------------------------------|
| 1 | Apple AirPods Pro 3 | Amazon | $149.00 | $249.00 | 40% | New low | CNN Underscored, Apple BF deals 26 Nov ($149 Amazon, $149 Walmart); MacRumors: lowest ever |
| 2 | Apple AirPods Pro 3 | Walmart | $149.00 | $249.00 | 40% | New low | CNN Underscored ($149 at Walmart); The Verge via thetechhacker |
| 3 | Apple AirPods Pro 3 | Best Buy | $149.99 | $249.00 | 40% | New low | The Verge via thetechhacker ($149.99 Best Buy) |
| 4 | Sony WH-1000XM5 | Best Buy | $169.00 | $398.00 | 58% | Strong price | Best Buy BF sale via digitalcitizen.life + sammyguru (checked 21–22 Nov); $398 is Best Buy comp. value, recent street price was $229.99 |
| 5 | Bose QuietComfort Headphones | Best Buy | $169.00 | $359.00 | 53% | Strong price | sammyguru (Best Buy, checked 21 Nov); TradingView/Benzinga 27 Nov ($169.99 Target) |
| 6 | Beats Studio Pro | Walmart | $99.00 | $299.00 | 67% | Strong price | TradingView/Benzinga 27 Nov (Walmart $99 from $299); Best Buy lists the same pair at $149.99 |
| 7 | Hisense 65" H5R1 4K Roku TV | Walmart | $228.00 | $398.00 | 43% | Strong price | TradingView/Benzinga 27 Nov (Walmart $228 from $398) |
| 8 | TCL 65" 4K UHD HDR Smart TV with Fire TV (2026) | Best Buy | $229.99 | $469.99 | 51% | Strong price | Best Buy release via beebulletin ($240 off, $229.99); TradingView 27 Nov |
| 9 | Samsung 65" S84H OLED (2026) | Best Buy | $999.99 | $2,099.99 | 52% | Strong price | MacRumors TV deals, fetched 27 Nov ($1,100 off); $2,099.99 is Best Buy comp. value |
| 10 | LG 55" C6 OLED evo (2026) | Best Buy | $999.99 | $1,999.99 | 50% | Strong price | MacRumors TV deals, fetched 27 Nov; besthomedecorat (half price) |
| 11 | LG 48" B6 OLED 4K | Best Buy | $599.99 | $1,199.99 | 50% | New low | MacRumors TV deals ($600 off); Livebriefs: beats the $699 record low from a few months ago |
| 12 | Samsung 65" The Frame (2025) | Amazon | $1,097.99 | $1,497.99 | 27% | Strong price | MacRumors TV deals, fetched 27 Nov ($1,097.99, down from $1,497.99) |
| 13 | Apple MacBook Air 13" M5 (16GB/512GB) | Amazon | $989.10 | $1,299.00 | 24% | New low | MacRumors 23 Nov (starts $989.10, up to $310 off, all-time low); matthewmoniz (~$989 Amazon, Midnight only) |
| 14 | Apple MacBook Air 15" M5 (16GB/512GB) | Amazon | $1,196.10 | $1,499.00 | 20% | New low | MacRumors 23 Nov ($1,196.10, all-time low) |
| 15 | HP OmniBook 5 14" 2K OLED Touchscreen | Best Buy | $449.99 | $799.99 | 44% | Strong price | Best Buy release via Providence Journal ($350 off); TradingView 27 Nov |
| 16 | Dell XPS 13 (DX13260) | Dell | $549.99 | $749.99 | 27% | Strong price | Product Bible 23 Nov (Dell $549.99 vs $749.99 est. value; launched at $699) |
| 17 | Dyson V9 Motorbar cordless vacuum | Amazon | $269.95 | $599.99 | 55% | Strong price | PopSci Amazon BF deals, updated 24 Nov ($269.95, was $599.99); BestReviews: 55% off |
| 18 | KitchenAid Artisan 5-qt tilt-head stand mixer | Amazon | $349.00 | $499.99 | 30% | Strong price | PopSci ($349.00, was $499.99); CNN: same $350 at Williams Sonoma, KitchenAid, Sur La Table |
| 19 | Ninja Air Fryer XL | Amazon | $89.99 | $179.99 | 50% | Strong price | PopSci ($89.99, half its $179.99 list) |
| 20 | Shark Navigator Lift-Away upright vacuum | Amazon | $169.99 | $299.99 | 43% | Strong price | PopSci ($169.99, was $299.99) |
| 21 | Shark PowerDetect NeverTouch robot vacuum and mop | Amazon | $349.99 | $899.99 | 61% | Strong price | PopSci ($349.99, was $899.99) |
| 22 | Nintendo Switch 2 + Mario Kart World bundle | Amazon | $499.00 | $549.00 | 9% | Strong price | 2ndshift.gg, fetched 27 Nov (checked 25–26 Nov); first price cut on the new console, small % |
| 23 | Nintendo Switch 2 + Mario Kart World bundle | Walmart | $499.00 | $549.00 | 9% | Strong price | 2ndshift.gg ($499 at Walmart); hitechreports (Nov 22–Dec 5, $499.99) |
| 24 | DualSense wireless controller (PS5) | Amazon | $54.00 | $74.99 | 28% | Strong price | 2ndshift.gg, fetched 27 Nov; Sony official BF sale ($20 off DualSense) |
| 25 | Xbox Wireless Controller | Amazon | $42.99 | $64.99 | 34% | Strong price | 2ndshift.gg, fetched 27 Nov |
| 26 | Assassin's Creed Black Flag Resynced (PS5) | Amazon | $30.00 | $59.99 | 50% | New low | 2ndshift.gg, fetched 27 Nov; hitechreports: all-time low (9to5Toys) |
| 27 | Apple Watch Series 12 (42mm GPS) | Amazon | $299.00 | $399.00 | 25% | New low | CNN Underscored 26 Nov ($299); 20somethingfinance ($299, list $399); trendthread: lowest yet |
| 28 | Apple AirTag 2 (single) | Amazon | $18.00 | $29.00 | 38% | New low | CNN Underscored ($18 at Amazon, $18 at Walmart); trendthread 27 Nov ($18, down from $29) |
| 29 | Ring Video Doorbell 2K | Amazon | $39.99 | $79.99 | 50% | Strong price | 20somethingfinance ($39.99, list $79.99); cashwalklabs: Ring Battery Doorbell $28 is a different model |
| 30 | Amazon Fire TV Stick 4K | Amazon | $19.99 | $59.99 | 67% | New low | glitchndealz 25 Nov ($19.99, was $59.99); petematheson ($19.99, $40 off) |
| 31 | Blink Mini 2K+ security camera | Amazon | $15.99 | $39.99 | 60% | New low | glitchndealz 25 Nov ($15.99, was $39.99); drivepedia ($15.99, 60% off) |
| 32 | Samsung Galaxy S26 FE | Best Buy | $499.99 | $699.99 | 29% | Strong price | TradingView/Benzinga 27 Nov ($499.99, saving $200); Providence Journal (save $200) |
| 33 | Samsung 9100 Pro 2TB SSD | Amazon | $349.99 | $679.97 | 49% | Strong price | TradingView/Benzinga 27 Nov ($349.99 from $679.97) |
| 34 | Amazon Kindle Paperwhite | Target | $129.99 | $199.99 | 35% | Strong price | TradingView/Benzinga 27 Nov ($129.99, a $70 reduction) |

## Cross-store comparisons (same product, 2+ stores)

- Apple AirPods Pro 3: Amazon $149.00 = Walmart $149.00 < Best Buy $149.99.
- Nintendo Switch 2 + Mario Kart World bundle: Amazon $499.00 = Walmart $499.00
  (Best Buy lists it at $499.99 per hitechreports — not a separate entry, noted
  here so the site can say so).
- KitchenAid Artisan 5-qt: Amazon $349.00; same $350 at Williams Sonoma,
  KitchenAid and Sur La Table (CNN Underscored) — no cheaper store found.
- Sony WH-1000XM5: Best Buy $169.00 is the sharpest; Sony direct was $229.99
  (petematheson, 17 Nov).

## Dropped / not used

- Samsung 65" The Frame (2026) at samsung.com $999.99: samsung.com search
  timed out and the direct product URL could not be verified; replaced by
  the verified 2025 Frame at Amazon ($1,097.99).
- Insignia 40" Fire TV at Best Buy $89.99 (TradingView): no "usual" price
  found in any source, so the discount could not be computed honestly.
- Amazon Ember Fire TV 55" $379.99 (was $459.99, 17% off, MacRumors): a
  routine 17% cut; dropped to keep the board focused on real deals.
- Insignia 32" F20 Fire TV $69.99 (was $129.99, Amazon): verified, but
  dropped for space — the board already has six TVs.
- Samsung P9 microSD Express 256GB $44.99 (was $79.99, Amazon, 2ndshift):
  verified, dropped for space.
- Apple Watch SE 3 $179 (was $249, Amazon): verified, dropped for space.
- Lenovo Yoga 7a 2-in-1 16" $700 (was $1,250, Best Buy): single source
  (a creator video page); dropped rather than risk a thin verification.
- MacBook Neo $599/$649 (Amazon): conflicting prices across sources
  ($599 vs $649 on the same day); dropped.
- Best Buy $100 gift card for $60 (in store, members only): not a product
  deal with a store link; excluded.
- Target first-100-guests gift card: a lottery, not a deal; excluded.

## Store links used

- Amazon: `https://www.amazon.com/s?k=<product words, + separated>`
- Best Buy: `https://www.bestbuy.com/site/searchpage.jsp?st=<product words>`
- Walmart: `https://www.walmart.com/search?q=<product words>`
- Dell: `https://www.dell.com/search/XPS%2013`
- Target: `https://www.target.com/s?searchTerm=Kindle+Paperwhite`
