# black-friday-deal-finder-20261127

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/dracximer-sys/black-friday-deal-finder-20261127/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/dracximer-sys/black-friday-deal-finder-20261127/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Deal Beacon — a Black Friday 2026 deal finder with 34 real deals at 5 stores
(Amazon, Best Buy, Walmart, Dell, Target), each checked on Black Friday itself,
27 November 2026. Every deal shows its product, store, store link, sale price,
usual price, discount, check time and source, plus an honest verdict — new low,
strong price, routine sale or inflated — with the evidence behind it. Search and
filters by category, store, discount and verdict work; sorting by biggest
discount, lowest price or best verdict; and the same product sold at several
stores is compared side by side, cheapest first.

Deal sources: every price was read on 27 Nov 2026 from the store or from a
deals source that names the store — CNN Underscored, MacRumors, 2ndshift.gg,
Popular Science, TradingView/Benzinga, Best Buy's own Black Friday release,
Product Bible, GlitchNDealz, sammyguru and 20somethingfinance. The full
research log, with the source behind every price and the deals that were
checked and dropped, is in `research/deals-2026.md`.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. The site is static files under `app/` with no
build step and no network requests: `app/index.html` opens in desktop Chrome
and on a phone. To hand it in, run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
