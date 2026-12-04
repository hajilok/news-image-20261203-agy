# The World in One Day — Thursday, 3 December 2026 (`news-image-20261203`)

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?ref=41fw6r6c)
[![rank](https://make.fun/badge/news-image-20261203/hajilok/news-image-20261203-agy/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/news-image-20261203/hajilok/news-image-20261203-agy/reward.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?ref=41fw6r6c)

An illustrated one-day world news front page (`1024×1024` PNG) summarizing **Thursday, 3 December 2026** across 12 global regions and 8 news beats, built from primary wire-service reporting with bespoke vector editorial illustrations, a collision-free global locator map, a verified 3 December markets/macro panel, and a chronological UTC day timeline.

## Runtime Entrypoint

The container entrypoint [`main.ts`](./main.ts) runs offline on Node 22 using the standard library only. It copies the pre-rendered [`entry.png`](./entry.png) to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR/entry.png`) and validates the PNG/JPEG header, pixel bounds (`<= 1024×1024`), and size limit (`<= 1 MiB`).

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Architecture

- `src/stories.ts`: Verified, date-audited Thursday 3 December 2026 news dataset, markets close figures, and 24-hour UTC timeline.
- `src/worldmap.ts`: Clean vector continent geometry and collision-resolved global pin layout.
- `src/illustrations.ts`: Hand-crafted layered SVG editorial scenes and quantitative sparkline charts.
- `src/layout.ts` & `scripts/render.mjs`: Deterministic HTML/SVG composition rendered via headless Chromium and optimized into `entry.png`.
