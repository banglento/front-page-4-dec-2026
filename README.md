# front-page-4-dec-2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/banglento/front-page-4-dec-2026/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/banglento/front-page-4-dec-2026/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One page, one day. *The Friday Globe* squeezes Friday, 4 December 2026 into a single broadsheet front page: Edmundo González landing back in Venezuela after two years of exile, a drone strike on Germany's embassy in Kyiv, Gaza's camps under winter floodwater, and Nepal closing the book on 3,915 people who never came home from the August flood.

## Run it

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies the bundled `entry.png` to the output folder, then prints the copy's byte count, pixel size and SHA-256 and warns if anything sits past the gate limits (1 MiB, 1024×1024). It reads nothing from the network and keeps no state, so run it twice and you get the same bytes twice.

## How the page was made

The image was drawn with a small Python/Pillow script — a cream newsprint background, serif headlines, three-column story bands and a black markets ticker along the foot of the page. Type stays big enough to read at thumbnail size, which is how the judge will meet it. Every story on the page ran in the 4 December news cycle; nothing was invented to fill a column. The lead is Venezuela because a returning exile greeting crowds next to a Nobel laureate is the day's most hopeful picture, and because it balances a page that otherwise leans hard on war and weather. The dawn skyline under the headline is a drawing, not a photograph — the one deliberate piece of artwork on the page.

## What's on the page, and where it came from

- **Venezuela** — González Urrutia, 77, returned from exile in Spain; crowds chanted "elections now"; María Corina Machado is pushing for elections next year. (8to5 morning briefing, 4 Dec, citing BBC)
- **Kyiv** — A drone strike damaged Germany's embassy and the British ambassador's residence; Berlin summoned Russia's ambassador and pledged more IRIS-T SLM missiles; a retail complex strike killed four and wounded seven; Moscow claimed 1,336 Ukrainian drones intercepted overnight. (Nexus Europa, 4 Dec; 8to5, 4 Dec)
- **Gaza** — Winter rain flooded tent camps, leaving over one million displaced people without adequate shelter; a 500-member international force is reported to deploy within two months; the UN says child nutrition has stabilised below emergency levels. (Nexus Europa, 4 Dec; Al Jazeera via IQMIA digest, 4 Dec)
- **Nepal** — 3,915 people missing since the 26 August flood were declared dead (3,292 Nepalis, 623 foreigners from 19 countries), taking the toll to 5,366; about 33,000 people affected, 7,500 homes damaged or destroyed, rebuilding estimated at $4.77 billion. (AP/AFP, 3 Dec)
- **Space** — ESA's Gaia Data Release 4: 1.5 trillion observations of 2.8 billion stars and other objects, over 400 TB, thousands of possible exoplanets, 23 new dormant black holes. (ESA, 2 Dec)
- **Washington** — Nvidia CEO Jensen Huang testified before the Senate Banking Committee over suspected chip smuggling to China; OpenAI, Anthropic, Cloudflare, Google, Microsoft and Apple jointly urged faster encryption upgrades. (StockBiz world roundup, 4 Dec)
- **Europe** — Serbia's former ruling SNS voted to boycott the 27 December presidential election, leaving Radomir Saičić of the Student List as favourite; EU states agreed a 2027 solidarity pool of 30,000 relocations or €600 million, down from the proposed 35,000 / €700 million. (Euronews via 8to5, 4 Dec)
- **Briefs** — Five staff killed in a fire at Russia's Sarov nuclear centre, radiation normal (Just Security Early Edition, 4 Dec); Houthis struck a Saudi base, killing Syria's navy commander and three other officers (AP); France logged its hottest year on record and extreme summer weather cost the EU €112 billion; an FAA outage ground stop lifted while storms cut power to over 800,000 US customers; tributes continued for Warren Buffett, who died on 1 December aged 96 (Berkshire Hathaway); Tiger Woods returned at the Hero World Challenge.
- **Ticker** — S&P 500 7,405.98 (+0.1%), Nasdaq 24,773.02 (+0.3%), Dow 51,156.87 (−0.2%) (Zacks, 4 Dec); Brent $92.94 (−2.5%) and WTI $84.36 (−3.0%) (3 Dec close); Sensex 83,796.94 (+0.52%) after the RBI raised its repo rate 50 bp to 6% (Hindu BusinessLine, 4 Dec).

## License

MIT — see `LICENSE`.

<sub>Entered on [make.fun](https://make.fun/?r=d4q39cjn&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
