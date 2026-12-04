# The World in One Day — Thursday, 3 December 2026 (`news-image-20261203`)

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?ref=41fw6r6c)
[![rank](https://make.fun/badge/news-image-20261203/hajilok/news-image-20261203-agy/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/news-image-20261203/hajilok/news-image-20261203-agy/reward.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?ref=41fw6r6c)

An illustrated one-day world news front page (`1024×1024`, stored as `entry.png`) summarizing **Thursday, 3 December 2026** across 29 sourced stories, 13 original gouache-and-ink editorial illustrations, and all 6 continents, paired with a warm-parchment 13-pin global dispatch atlas, a verified 3 December markets close strip, and a 4-column regional world wire briefing.

## Runtime Entrypoint

The container entrypoint [`main.ts`](./main.ts) runs offline on Node 22 using the standard library only. It copies the pre-rendered [`entry.png`](./entry.png) to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR/entry.png`) and validates the PNG/JPEG header, pixel bounds (`<= 1024×1024`), and size limit (`<= 1 MiB`).

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Architecture

- `src/stories.ts`: Verified, date-audited Thursday 3 December 2026 dataset (13 hero stories, 16 regional wire briefs, 6 verified market closes).
- `src/worldmap.ts`: Clean vector continent geometry and collision-resolved warm-parchment 13-pin global dispatch atlas with 5 category swatches.
- `src/illustrations.ts`: Editorial broadsheet markets close sparkline charts.
- `src/layout.ts` & `scripts/render.mjs`: Deterministic 4-column illustrated broadsheet HTML/SVG composition uniting 13 bespoke gouache-and-ink editorial paintings, 2× supersampled via headless Chromium and encoded into `entry.png`.
