import {
  EDITION_META,
  HERO_STORIES,
  MARKET_ROWS,
  REGION_STYLES,
  WIRE_BRIEFS,
  type HeroStory,
  type RegionKey,
  type WireBrief,
} from './stories.ts';
import { renderWorldMapSvg } from './worldmap.ts';
import { renderSparklineSvg, renderVectorDataSceneSvg } from './illustrations.ts';

export type LayoutVariant = 'broadsheet29' | 'edition29';

export interface ArtAssetMap {
  [artFile: string]: {
    dataUri: string;
    objectPosition?: string;
  };
}

function esc(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderHeroArtwork(
  story: HeroStory,
  width: number,
  height: number,
  artAssets: ArtAssetMap
): string {
  const vectorSvg = renderVectorDataSceneSvg(story.sceneId, width, height);
  if (vectorSvg) {
    return `<div class="art-svg">${vectorSvg}</div>`;
  }
  const asset = story.artFile ? artAssets[story.artFile] : undefined;
  if (asset) {
    const pos = asset.objectPosition ?? 'center center';
    return `<img class="art-img" src="${asset.dataUri}" alt="${esc(story.headline)}" style="object-position:${pos};"/>`;
  }
  return `<div class="art-missing">${esc(story.place)}</div>`;
}

function renderLeadStory(story: HeroStory, artAssets: ArtAssetMap): string {
  const rs = REGION_STYLES[story.region];
  const artwork = renderHeroArtwork(story, 296, 180, artAssets);
  return `
    <article class="lead-card" style="--accent:${rs.color};">
      <div class="lead-art">
        ${artwork}
        <span class="scene-num" style="background:${rs.color};">${story.id}</span>
      </div>
      <div class="lead-copy">
        <div class="lead-kicker">
          <span class="kicker-place" style="color:${rs.color};">${esc(story.place)}</span>
          <span class="kicker-dot">·</span>
          <span class="kicker-beat">${esc(story.beat)}</span>
          <span class="kicker-src">${esc(story.source)}</span>
        </div>
        <h2 class="lead-hl">${esc(story.headline)}</h2>
        ${
          story.statBadge
            ? `<div class="lead-stat" style="border-left-color:${rs.color};color:${rs.color};">${esc(story.statBadge)}</div>`
            : ''
        }
        <p class="lead-deck">${esc(story.deck)}</p>
      </div>
    </article>`;
}

function renderHeroCard(story: HeroStory, artAssets: ArtAssetMap): string {
  const rs = REGION_STYLES[story.region];
  const artwork = renderHeroArtwork(story, 243, 80, artAssets);
  return `
    <article class="story-card" style="--accent:${rs.color};">
      <div class="card-art">
        ${artwork}
        <span class="scene-num" style="background:${rs.color};">${story.id}</span>
      </div>
      <div class="card-body">
        <div class="card-kicker">
          <span class="kicker-place" style="color:${rs.color};">${esc(story.place)}</span>
          <span class="kicker-src">${esc(story.source)}</span>
        </div>
        <h3 class="card-hl">${esc(story.headline)}</h3>
        <p class="card-deck">${esc(story.deck)}</p>
      </div>
    </article>`;
}

function renderMarketsStrip(): string {
  const cells = MARKET_ROWS.map((m) => {
    const dirClass = `dir-${m.direction}`;
    const spark = renderSparklineSvg(m.spark, m.direction, 26, 12);
    return `
      <div class="mkt-cell">
        <span class="mkt-lbl">${esc(m.label)}</span>
        <span class="mkt-val">${esc(m.value)}</span>
        <span class="mkt-delta ${dirClass}">${esc(m.delta)}</span>
        <span class="mkt-spark">${spark}</span>
      </div>`;
  }).join('');

  return `
    <section class="markets-strip">
      <div class="mkt-head">
        <span class="mkt-title">MARKETS CLOSE</span>
        <span class="mkt-date">3 DEC</span>
      </div>
      <div class="mkt-cells">${cells}</div>
    </section>`;
}

function renderWireColumn(region: RegionKey, items: WireBrief[]): string {
  const rs = REGION_STYLES[region];
  const rows = items
    .map(
      (b) => `
      <div class="wire-item">
        <div class="wire-top">
          <span class="wire-num" style="color:${rs.color};">${b.id}</span>
          <span class="wire-place" style="color:${rs.color};">${esc(b.place)}</span>
          <span class="wire-src">${esc(b.source)}</span>
        </div>
        <div class="wire-lead">${esc(b.lead)}</div>
        <div class="wire-detail">${esc(b.detail)}</div>
      </div>`
    )
    .join('');

  return `
    <div class="wire-col">
      <div class="wire-col-head" style="border-bottom-color:${rs.color};">
        <span class="wire-col-dot" style="background:${rs.color};"></span>
        <span class="wire-col-title">${esc(rs.label)}</span>
      </div>
      <div class="wire-list">${rows}</div>
    </div>`;
}

function renderWireBriefing(): string {
  const cols: RegionKey[] = ['europe', 'mena_africa', 'americas', 'asia_pac'];
  const markup = cols
    .map((rk) =>
      renderWireColumn(
        rk,
        WIRE_BRIEFS.filter((b) => b.region === rk)
      )
    )
    .join('');
  return `<section class="wire-grid">${markup}</section>`;
}

export function renderEditionHtml(
  variant: LayoutVariant = 'broadsheet29',
  artAssets: ArtAssetMap = {}
): string {
  const isDarkChrome = variant === 'edition29';
  const lead = HERO_STORIES[0]!;
  const row2 = HERO_STORIES.slice(1, 5);
  const row3 = HERO_STORIES.slice(5, 9);
  const row4 = HERO_STORIES.slice(9, 13);

  const heroPins = HERO_STORIES.map((s) => ({
    id: s.id,
    lat: s.lat,
    lon: s.lon,
    region: s.region,
  }));

  const worldMap = renderWorldMapSvg(heroPins, 334, 180, isDarkChrome);

  const mastheadCss = isDarkChrome
    ? `
    .masthead {
      background: linear-gradient(180deg, #16263A 0%, #101D2D 100%);
      color: #FAF7F0;
      border-top: 3px solid #B91C1C;
      border-bottom: 2px solid #0B1420;
      padding: 4px 12px 4px;
      border-radius: 2px;
    }
    .mh-eyebrow { color: #E2E8F0; }
    .mh-window { color: #FDE68A; }
    .mh-date { color: #FFFFFF; text-shadow: 0 1px 0 rgba(0,0,0,0.35); }
    .mh-diamond { color: #E04F3E; }
    .mh-scope { color: #F5EFE2; font-weight: 800; border-top-color: rgba(255,255,255,0.22); }
    .mh-scope strong { color: #FDE68A; }
    .map-frame { background: #0E2034; border-color: #2A4365; }
    `
    : `
    .masthead {
      background: #F6F1E6;
      color: #142030;
      border-top: 3.5px solid #142030;
      border-bottom: 2px solid #142030;
      padding: 3px 4px 3px;
      position: relative;
    }
    .masthead::before {
      content: '';
      position: absolute;
      left: 0; right: 0; top: 2px;
      height: 1px;
      background: #A62323;
    }
    .mh-eyebrow { color: #475569; }
    .mh-window { color: #A62323; }
    .mh-date { color: #111827; }
    .mh-diamond { color: #A62323; }
    .mh-scope { color: #334155; border-top-color: #CFC6B2; }
    .mh-scope strong { color: #111827; }
    .map-frame { background: #DDE8F0; border-color: #C4BAA4; }
    `;

  const css = `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1024px;
      height: 1024px;
      overflow: hidden;
      background: #F6F1E6;
      color: #142030;
      font-family: 'Noto Sans', 'Liberation Sans', sans-serif;
      -webkit-font-smoothing: antialiased;
      text-rendering: geometricPrecision;
    }
    .page {
      width: 1024px;
      height: 1024px;
      padding: 8px 10px 5px 10px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      background:
        radial-gradient(circle at 18% 8%, rgba(255,255,255,0.45) 0%, rgba(246,241,230,0) 55%),
        #F6F1E6;
    }

    /* MASTHEAD (63px — 2 bold archival rows so THURSDAY, 3 DECEMBER 2026 dominates at 41px!) */
    .masthead {
      height: 63px;
      flex: 0 0 63px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .mh-main {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      line-height: 1;
      padding-top: 1px;
    }
    .mh-date {
      font-family: 'Noto Serif Display', 'Noto Serif', 'Liberation Serif', Georgia, serif;
      font-size: 41px;
      font-weight: 900;
      letter-spacing: 0.65px;
      line-height: 0.96;
      white-space: nowrap;
    }
    .mh-diamond {
      font-size: 14px;
      line-height: 1;
    }
    .mh-scope {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 8.3px;
      font-weight: 800;
      letter-spacing: 0.55px;
      line-height: 1.1;
      padding-top: 2.5px;
      border-top: 1px solid #CFC6B2;
      white-space: nowrap;
    }
    .mh-scope-center {
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }
    ${mastheadCss}

    /* BAND 1: LEAD #1 + 13-PIN WORLD MAP (182px) */
    .hero-band {
      height: 182px;
      flex: 0 0 182px;
      display: grid;
      grid-template-columns: 662px 334px;
      gap: 8px;
    }
    .lead-card {
      height: 182px;
      background: #FFFCF6;
      border: 1px solid #C8BFA8;
      border-top: 3px solid var(--accent);
      display: grid;
      grid-template-columns: 296px 1fr;
      overflow: hidden;
    }
    .lead-art {
      position: relative;
      width: 296px;
      height: 178px;
      overflow: hidden;
      border-right: 1px solid #D8D0BE;
      background: #E8E1D3;
    }
    .lead-copy {
      padding: 8px 11px 7px 11px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .lead-kicker {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 8.4px;
      font-weight: 800;
      letter-spacing: 0.45px;
      line-height: 1.1;
    }
    .kicker-dot { color: #94A3B8; }
    .kicker-beat { color: #475569; }
    .kicker-src {
      margin-left: auto;
      font-size: 7.5px;
      font-weight: 600;
      color: #64748B;
      letter-spacing: 0.1px;
    }
    .lead-hl {
      font-family: 'Noto Serif', 'Liberation Serif', Georgia, serif;
      font-size: 18.4px;
      font-weight: 800;
      line-height: 1.13;
      color: #111827;
      letter-spacing: -0.15px;
    }
    .lead-stat {
      background: #FAF0EE;
      border-left: 3px solid #A62323;
      padding: 3.5px 7px;
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 10.2px;
      font-weight: 800;
      letter-spacing: 0.35px;
      line-height: 1.1;
    }
    .lead-deck {
      font-size: 10.3px;
      line-height: 1.32;
      color: #273444;
    }
    .map-frame {
      width: 334px;
      height: 182px;
      border: 1px solid #C4BAA4;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .map-frame svg {
      display: block;
      width: 334px;
      height: 180px;
    }

    /* STORY ROWS 2, 3, 4 (3 x 160px) */
    .story-row {
      height: 160px;
      flex: 0 0 160px;
      display: grid;
      grid-template-columns: repeat(4, 245px);
      gap: 8px;
    }
    .story-card {
      width: 245px;
      height: 160px;
      background: #FFFCF6;
      border: 1px solid #CBC2AC;
      border-top: 2.5px solid var(--accent);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .card-art {
      position: relative;
      width: 243px;
      height: 80px;
      flex: 0 0 80px;
      overflow: hidden;
      border-bottom: 1px solid #DED6C4;
      background: #EAE4D7;
    }
    .art-img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .art-svg {
      width: 100%;
      height: 100%;
    }
    .art-svg svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .art-missing {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: 700;
      color: #64748B;
    }
    /* Minimal unobstructed corner index numeral ONLY */
    .scene-num {
      position: absolute;
      top: 4px;
      left: 4px;
      min-width: 15px;
      height: 15px;
      padding: 0 3px;
      border-radius: 2px;
      color: #FFFFFF;
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 9.5px;
      font-weight: 800;
      line-height: 15px;
      text-align: center;
      box-shadow: 0 1px 2px rgba(0,0,0,0.35);
      border: 1px solid rgba(255,255,255,0.8);
    }
    .card-body {
      flex: 1 1 auto;
      padding: 4px 6.5px 3.5px 6.5px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow: hidden;
    }
    .card-kicker {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 4px;
      line-height: 1.05;
    }
    .kicker-place {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.1px;
      font-weight: 800;
      letter-spacing: 0.3px;
      white-space: nowrap;
    }
    .card-hl {
      font-family: 'Noto Serif', 'Liberation Serif', Georgia, serif;
      font-size: 11.2px;
      font-weight: 800;
      line-height: 1.13;
      color: #0B1320;
      letter-spacing: -0.15px;
    }
    .card-deck {
      font-size: 9.6px;
      line-height: 1.20;
      color: #273444;
    }

    /* MARKETS CLOSE STRIP (26px) */
    .markets-strip {
      height: 26px;
      flex: 0 0 26px;
      background: #EFE9DB;
      border: 1px solid #C6BCA8;
      border-left: 3.5px solid #142030;
      display: flex;
      align-items: center;
      overflow: hidden;
    }
    .mkt-head {
      flex: 0 0 92px;
      height: 100%;
      padding: 0 7px;
      background: #E5DEC9;
      border-right: 1px solid #C6BCA8;
      display: flex;
      flex-direction: column;
      justify-content: center;
      line-height: 1.05;
    }
    .mkt-title {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.2px;
      font-weight: 800;
      letter-spacing: 0.4px;
      color: #142030;
    }
    .mkt-date {
      font-size: 7.2px;
      font-weight: 800;
      color: #A62323;
      letter-spacing: 0.4px;
    }
    .mkt-cells {
      flex: 1 1 auto;
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      height: 100%;
    }
    .mkt-cell {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 0 4px;
      border-right: 1px solid #D5CCB8;
      white-space: nowrap;
    }
    .mkt-cell:last-child { border-right: none; }
    .mkt-lbl {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.2px;
      font-weight: 800;
      color: #475569;
    }
    .mkt-val {
      font-size: 9.2px;
      font-weight: 800;
      color: #111827;
    }
    .mkt-delta {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.3px;
      font-weight: 800;
    }
    .dir-up { color: #157347; }
    .dir-down { color: #B91C1C; }
    .dir-warn { color: #B45309; }
    .dir-flat { color: #475569; }
    .mkt-spark { display: inline-flex; align-items: center; }
    .mkt-spark svg { display: block; }

    /* BAND 5: 4x4 WORLD WIRE BRIEFING (211px) */
    .wire-grid {
      height: 211px;
      flex: 0 0 211px;
      display: grid;
      grid-template-columns: repeat(4, 245px);
      gap: 8px;
    }
    .wire-col {
      background: #FFFCF6;
      border: 1px solid #CBC2AC;
      padding: 4px 7px 3px 7px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .wire-col-head {
      height: 16px;
      flex: 0 0 16px;
      display: flex;
      align-items: center;
      gap: 5px;
      border-bottom: 1.8px solid #142030;
      margin-bottom: 2px;
    }
    .wire-col-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      flex: 0 0 6px;
    }
    .wire-col-title {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.7px;
      font-weight: 800;
      letter-spacing: 0.45px;
      color: #142030;
    }
    .wire-list {
      flex: 1 1 auto;
      display: grid;
      grid-template-rows: repeat(4, 1fr);
    }
    .wire-item {
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 1.5px 0;
      border-bottom: 1px dotted #D4CCB8;
      overflow: hidden;
    }
    .wire-item:last-child { border-bottom: none; }
    .wire-top {
      display: flex;
      align-items: baseline;
      gap: 4px;
      line-height: 1.05;
    }
    .wire-num {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.4px;
      font-weight: 800;
    }
    .wire-place {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.5px;
      font-weight: 800;
      letter-spacing: 0.25px;
      text-transform: uppercase;
    }
    .wire-src {
      margin-left: auto;
      font-size: 7.4px;
      font-weight: 600;
      color: #64748B;
    }
    .wire-lead {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 12.2px;
      font-weight: 800;
      line-height: 1.12;
      color: #0B1320;
      margin-top: 1px;
      letter-spacing: -0.05px;
      white-space: nowrap;
    }
    .wire-detail {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 10.0px;
      line-height: 1.16;
      color: #273444;
      margin-top: 1px;
    }

    /* COLOPHON FOOTER (13px) */
    .colophon {
      height: 13px;
      flex: 0 0 13px;
      margin-top: -2px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #C6BCA8;
      padding-top: 2px;
      font-size: 7.3px;
      font-weight: 700;
      letter-spacing: 0.35px;
      color: #475569;
    }
    .colophon strong { color: #142030; }
  `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>${esc(EDITION_META.dateHeadline)} — Illustrated World Front Page</title>
<style>${css}</style>
</head>
<body>
<div class="page">
  <header class="masthead">
    <div class="mh-main">
      <span class="mh-diamond">◆</span>
      <h1 class="mh-date">${esc(EDITION_META.dateHeadline)}</h1>
      <span class="mh-diamond">◆</span>
    </div>
    <div class="mh-scope">
      <span class="mh-eyebrow">THE WORLD IN ONE DAY · FRONT PAGE</span>
      <span class="mh-scope-center">
        <span><strong>29 SOURCED STORIES</strong></span>
        <span>·</span>
        <span><strong>13 DRAWN SCENES</strong></span>
        <span>·</span>
        <span>ALL 6 CONTINENTS</span>
      </span>
      <span class="mh-window">00:00–23:59 UTC · PRIMARY WIRES</span>
    </div>
  </header>

  <section class="hero-band">
    ${renderLeadStory(lead, artAssets)}
    <div class="map-frame">${worldMap}</div>
  </section>

  <section class="story-row">${row2.map((s) => renderHeroCard(s, artAssets)).join('')}</section>
  <section class="story-row">${row3.map((s) => renderHeroCard(s, artAssets)).join('')}</section>
  <section class="story-row">${row4.map((s) => renderHeroCard(s, artAssets)).join('')}</section>

  ${renderMarketsStrip()}
  ${renderWireBriefing()}

  <footer class="colophon">
    <span><strong>EDITION DATE:</strong> THURSDAY, 3 DECEMBER 2026 (00:00–23:59 UTC)</span>
    <span>${esc(EDITION_META.wiresLine)}</span>
  </footer>
</div>
<div id="__overflow_audit" data-overflows="[]" style="display:none"></div>
<script>
(function() {
  const checks = document.querySelectorAll(
    '.masthead, .lead-card, .lead-copy, .lead-hl, .lead-deck, .story-card, .card-body, .card-hl, .card-deck, .markets-strip, .mkt-cell, .wire-col, .wire-item, .wire-lead, .wire-detail, .colophon'
  );
  const bad = [];
  for (const el of checks) {
    const ovY = el.scrollHeight - el.clientHeight;
    const ovX = el.scrollWidth - el.clientWidth;
    if (ovY > 1 || ovX > 1) {
      bad.push({
        cls: el.className,
        text: (el.textContent || '').trim().slice(0, 60),
        ovX,
        ovY,
        w: el.clientWidth,
        h: el.clientHeight
      });
    }
  }
  const page = document.querySelector('.page');
  if (page && (page.scrollHeight > 1024 || page.scrollWidth > 1024)) {
    bad.push({ cls: 'page', text: 'root', ovX: page.scrollWidth - 1024, ovY: page.scrollHeight - 1024 });
  }
  document.getElementById('__overflow_audit').setAttribute('data-overflows', JSON.stringify(bad));
})();
</script>
</body>
</html>`;
}
