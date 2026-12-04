import {
  EDITION_META,
  HERO_STORIES,
  MARKET_ROWS,
  REGION_STYLES,
  TIMELINE_ITEMS,
  WIRE_BRIEFS,
  type HeroStory,
  type RegionKey,
  type WireBrief,
} from './stories.ts';
import { renderWorldMapSvg, type MapPinInput } from './worldmap.ts';
import { renderHeroSceneSvg, renderSparklineSvg } from './illustrations.ts';

export type LayoutVariant = 'archival';

function esc(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderHeroCard(hero: HeroStory, sceneHeight: number): string {
  const style = REGION_STYLES[hero.region];
  const sceneSvg = renderHeroSceneSvg(hero.sceneId, 245, sceneHeight);
  return `<article class="hero-card" style="border-top-color:${style.color}">
    <div class="hero-art" style="height:${sceneHeight}px">
      ${sceneSvg}
      <span class="pin-badge" style="background:${style.color}">${hero.id}</span>
      <span class="place-pill">${esc(hero.place)}</span>
    </div>
    <div class="hero-body">
      <h3 class="hero-hl">${esc(hero.headline)}</h3>
      <p class="hero-deck">${esc(hero.deck)}</p>
      <div class="hero-src">${esc(hero.beat)} · ${esc(hero.source)}</div>
    </div>
  </article>`;
}

function renderMarketsCard(): string {
  const rows = MARKET_ROWS.map((m) => {
    const deltaCls =
      m.direction === 'up'
        ? 'delta-up'
        : m.direction === 'down'
          ? 'delta-down'
          : m.direction === 'warn'
            ? 'delta-warn'
            : 'delta-flat';
    const spark = renderSparklineSvg(m.spark, m.direction, 38, 15);
    return `<div class="mkt-row">
      <div class="mkt-left">
        <span class="mkt-lbl">${esc(m.label)}</span>
        <span class="mkt-note">${esc(m.note)}</span>
      </div>
      <div class="mkt-spark">${spark}</div>
      <div class="mkt-right">
        <span class="mkt-val">${esc(m.value)}</span>
        <span class="mkt-delta ${deltaCls}">${esc(m.delta)}</span>
      </div>
    </div>`;
  }).join('\n');

  return `<aside class="markets-card">
    <div class="mkt-head">
      <span>3 DEC MARKETS</span>
      <span class="mkt-sub">VERIFIED CLOSE</span>
    </div>
    <div class="mkt-rows">${rows}</div>
    <div class="mkt-foot">USD/JPY 160.6 · Gold $3,652 · DXY 105.01</div>
  </aside>`;
}

function renderWireBlock(region: RegionKey, briefs: WireBrief[]): string {
  const style = REGION_STYLES[region];
  const ids = briefs.map((b) => b.id);
  const rangeTag = ids.length > 0 ? `#${Math.min(...ids)}–#${Math.max(...ids)}` : '';
  const itemsHtml = briefs
    .map(
      (b) => `<div class="brief-item">
        <span class="brief-pin" style="background:${style.color}">${b.id}</span>
        <div class="brief-lines">
          <div class="brief-head-line">
            <span class="brief-place" style="color:${style.color}">${esc(b.place)}</span>
            <strong class="brief-lead">${esc(b.lead)}</strong>
          </div>
          <div class="brief-sub-line">
            <span class="brief-detail">${esc(b.detail)}</span>
            <span class="brief-src">(${esc(b.source)})</span>
          </div>
        </div>
      </div>`
    )
    .join('\n');

  return `<section class="wire-block" style="border-color:${style.border}">
    <header class="wire-head" style="background:${style.color}">
      <span>${esc(style.label)}</span>
      <span class="wire-range">${rangeTag}</span>
    </header>
    <div class="wire-list">${itemsHtml}</div>
  </section>`;
}

export function renderEditionHtml(_variant: LayoutVariant = 'archival'): string {
  const lead = HERO_STORIES[0]!;
  const row1Heroes = HERO_STORIES.slice(1, 5); // #2-#5
  const row2Heroes = HERO_STORIES.slice(5, 8); // #6-#8

  const slugToId = new Map<string, number>();
  for (const h of HERO_STORIES) slugToId.set(h.slug, h.id);
  for (const b of WIRE_BRIEFS) slugToId.set(b.slug, b.id);

  const mapPins: MapPinInput[] = [
    ...HERO_STORIES.map((h) => ({ id: h.id, lat: h.lat, lon: h.lon, region: h.region, isHero: true })),
    ...WIRE_BRIEFS.map((b) => ({ id: b.id, lat: b.lat, lon: b.lon, region: b.region, isHero: false })),
  ];

  const mapSvg = renderWorldMapSvg(mapPins, 492, 180);
  const leadArtSvg = renderHeroSceneSvg(lead.sceneId, 224, 180);

  const blockOrder: RegionKey[] = [
    'europe',
    'mena_africa',
    'americas',
    'east_asia_oceania',
    'south_se_asia',
    'global_sci_econ',
  ];

  const wireBlocksHtml = blockOrder
    .map((rk) => renderWireBlock(rk, WIRE_BRIEFS.filter((b) => b.region === rk)))
    .join('\n');

  const legendDots = blockOrder
    .map((rk) => {
      const s = REGION_STYLES[rk];
      return `<span class="leg-item"><i class="leg-dot" style="background:${s.color}"></i>${esc(s.shortLabel)}</span>`;
    })
    .join('');

  const timelineHtml = TIMELINE_ITEMS.map((item) => {
    const col = REGION_STYLES[item.region].color;
    const resolvedId = slugToId.get(item.storySlug) ?? 1;
    const tagCls = item.isExactUtc ? 'tl-utc tl-utc-exact' : 'tl-utc tl-phase';
    return `<div class="tl-node">
      <div class="tl-top">
        <span class="tl-pin" style="background:${col}">${resolvedId}</span>
        <span class="${tagCls}">${esc(item.tag)}</span>
      </div>
      <div class="tl-txt">${esc(item.text)}</div>
    </div>`;
  }).join('\n');

  const totalStories = HERO_STORIES.length + WIRE_BRIEFS.length;
  const storyCountLabel = `${totalStories} SOURCED STORIES · ALL 6 CONTINENTS · ${HERO_STORIES.length} DRAWN SCENES`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>The World in One Day — Thursday, 3 December 2026</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F4EFE4;
    color: #0F172A;
    font-family: 'Noto Sans', 'Liberation Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  .page {
    width: 1024px;
    height: 1024px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  /* ZONE A: MASTHEAD (74px) */
  .masthead {
    height: 74px;
    background: #0D1B2E;
    color: #FFFFFF;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
  }
  .mast-main {
    height: 55px;
    padding: 4px 12px 3px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 3px solid #C8232C;
  }
  .mast-eyebrow {
    font-size: 9.4px;
    font-weight: 800;
    letter-spacing: 2.2px;
    color: #F59E0B;
    line-height: 1.1;
  }
  .mast-date {
    font-family: 'Noto Serif Display', 'Noto Serif', 'Liberation Serif', serif;
    font-size: 29.8px;
    font-weight: 800;
    letter-spacing: 0.4px;
    line-height: 1.05;
    color: #FFFFFF;
  }
  .mast-right { text-align: right; }
  .mast-scope {
    font-size: 11px;
    font-weight: 800;
    color: #FDE68A;
    letter-spacing: 0.3px;
  }
  .mast-window {
    font-size: 9.5px;
    font-weight: 600;
    color: #CBD5E1;
    margin-top: 2px;
    letter-spacing: 0.3px;
  }
  .mast-sub {
    height: 19px;
    background: #15253E;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 8.6px;
  }
  .leg-wrap { display: flex; align-items: center; gap: 10px; }
  .leg-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-weight: 700;
    color: #F1F5F9;
    letter-spacing: 0.25px;
  }
  .leg-dot {
    display: inline-block;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.8);
  }
  .mast-wires { color: #94A3B8; font-weight: 600; letter-spacing: 0.2px; }

  /* MAIN BODY (886px: 6 top + 182 + 6 + 140 + 6 + 140 + 6 + 396 + 4 bottom) */
  .content {
    height: 886px;
    padding: 6px 10px 4px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex-shrink: 0;
  }

  /* ZONE B1: LEAD HERO #1 + WORLD MAP (182px) */
  .top-band {
    height: 182px;
    display: grid;
    grid-template-columns: 504px 492px;
    gap: 8px;
    flex-shrink: 0;
  }

  .lead-card {
    background: #FFFFFF;
    border: 1px solid #C6BCA8;
    border-top: 3px solid #B91C1C;
    display: flex;
    overflow: hidden;
    height: 182px;
  }
  .lead-art {
    position: relative;
    width: 224px;
    height: 179px;
    flex-shrink: 0;
    overflow: hidden;
    background: #6E8BA8;
  }
  .lead-art svg { display: block; width: 100%; height: 100%; }
  .lead-copy {
    flex: 1;
    padding: 7px 10px 6px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .lead-kicker {
    font-size: 8.9px;
    font-weight: 800;
    color: #B91C1C;
    letter-spacing: 0.65px;
    margin-bottom: 2px;
  }
  .lead-hl {
    font-family: 'Noto Serif Display', 'Noto Serif', 'Liberation Serif', serif;
    font-size: 18.2px;
    font-weight: 800;
    line-height: 1.12;
    color: #0B1220;
    margin-bottom: 5px;
  }
  .lead-stat {
    background: #FEF2F2;
    border-left: 3px solid #B91C1C;
    color: #991B1B;
    font-size: 10.2px;
    font-weight: 800;
    padding: 2.5px 6px;
    letter-spacing: 0.2px;
    margin-bottom: 5px;
  }
  .lead-deck {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 11.4px;
    line-height: 1.24;
    color: #1F2937;
    flex: 1;
    overflow: hidden;
  }
  .lead-src {
    font-size: 8.9px;
    font-weight: 700;
    color: #64748B;
    margin-top: 2px;
  }

  .map-card {
    height: 182px;
    background: #C7DDF0;
    border: 1px solid #C6BCA8;
    border-top: 3px solid #0D1B2E;
    overflow: hidden;
  }
  .map-card svg { display: block; width: 100%; height: 100%; }

  /* ZONES B2 & C: HERO ROWS (140px each) */
  .hero-row {
    height: 140px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    flex-shrink: 0;
  }
  .hero-card {
    height: 140px;
    background: #FFFFFF;
    border: 1px solid #C6BCA8;
    border-top: 2.5px solid #1D4ED8;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .hero-art {
    position: relative;
    width: 100%;
    overflow: hidden;
    flex-shrink: 0;
    background: #0F172A;
  }
  .hero-art svg { display: block; width: 100%; height: 100%; }
  .pin-badge {
    position: absolute;
    top: 4px;
    left: 4px;
    min-width: 19px;
    height: 19px;
    padding: 0 4px;
    border-radius: 99px;
    color: #FFFFFF;
    font-size: 10.5px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1.6px solid #FFFFFF;
    box-shadow: 0 0 0 1.4px #F59E0B, 0 1px 3px rgba(0,0,0,0.45);
  }
  .pin-lead { min-width: 22px; height: 22px; font-size: 12.5px; top: 6px; left: 6px; }
  .place-pill {
    position: absolute;
    bottom: 3px;
    left: 4px;
    background: rgba(11, 21, 38, 0.88);
    color: #F8FAFC;
    font-size: 8.2px;
    font-weight: 800;
    letter-spacing: 0.35px;
    padding: 1.5px 5px;
    border-radius: 2px;
  }
  .hero-body {
    flex: 1;
    padding: 4.5px 7.5px 3px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .hero-hl {
    font-family: 'Noto Serif', 'Liberation Serif', serif;
    font-size: 12px;
    font-weight: 800;
    line-height: 1.14;
    color: #09111F;
    margin-bottom: 2.5px;
  }
  .hero-deck {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 10.6px;
    line-height: 1.18;
    color: #1F2937;
    flex: 1;
    overflow: hidden;
  }
  .hero-src {
    font-size: 8.5px;
    font-weight: 700;
    color: #64748B;
    margin-top: 1px;
    white-space: nowrap;
    overflow: hidden;
  }

  /* MARKETS CARD — 4 crisp high-legibility rows at 11-12px + 9px notes */
  .markets-card {
    height: 140px;
    background: #0F1D32;
    color: #F8FAFC;
    border: 1px solid #1E3A5F;
    border-top: 2.5px solid #F59E0B;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .mkt-head {
    padding: 3px 8px;
    background: #172B47;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 9.5px;
    font-weight: 800;
    color: #FDE68A;
    letter-spacing: 0.35px;
    flex-shrink: 0;
  }
  .mkt-sub { font-size: 8px; color: #94A3B8; font-weight: 700; }
  .mkt-rows {
    flex: 1;
    padding: 2px 8px;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    overflow: hidden;
  }
  .mkt-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
    border-bottom: 1px solid rgba(148,163,184,0.16);
    padding: 1px 0;
  }
  .mkt-row:last-child { border-bottom: none; }
  .mkt-left { display: flex; flex-direction: column; min-width: 68px; }
  .mkt-lbl { font-size: 11.4px; font-weight: 800; color: #FFFFFF; line-height: 1.05; }
  .mkt-note { font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif; font-size: 9px; color: #94A3B8; line-height: 1.08; }
  .mkt-spark { flex-shrink: 0; display: flex; align-items: center; }
  .mkt-right {
    text-align: right;
    display: flex;
    align-items: baseline;
    gap: 4px;
    justify-content: flex-end;
    min-width: 92px;
  }
  .mkt-val { font-size: 11.6px; font-weight: 800; color: #FFFFFF; line-height: 1.05; }
  .mkt-delta { font-size: 9.2px; font-weight: 800; padding: 1px 3.5px; border-radius: 2px; line-height: 1.05; }
  .delta-up { background: rgba(16,185,129,0.25); color: #6EE7B7; }
  .delta-down { background: rgba(239,68,68,0.27); color: #FCA5A5; }
  .delta-warn { background: rgba(245,158,11,0.27); color: #FCD34D; }
  .delta-flat { background: rgba(148,163,184,0.24); color: #CBD5E1; }
  .mkt-foot {
    padding: 2.5px 6px;
    background: #091322;
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 8.8px;
    color: #E2E8F0;
    font-weight: 700;
    text-align: center;
    flex-shrink: 0;
  }

  /* ZONE D: GLOBAL WIRE MATRIX (396px = 194 + 8 + 194) — 13px bold headlines + 11px detail lines */
  .wire-grid {
    height: 396px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 194px);
    gap: 8px;
    flex-shrink: 0;
  }
  .wire-block {
    height: 194px;
    background: #FFFFFF;
    border: 1px solid #C6BCA8;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .wire-head {
    height: 21px;
    padding: 0 8px;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10.2px;
    font-weight: 800;
    letter-spacing: 0.45px;
    flex-shrink: 0;
  }
  .wire-range { font-size: 9px; opacity: 0.94; font-weight: 700; }
  .wire-list { flex: 1; display: flex; flex-direction: column; }
  .brief-item {
    flex: 1;
    padding: 3px 7px;
    display: flex;
    align-items: center;
    gap: 6px;
    border-bottom: 1px solid #E5DEC9;
    overflow: hidden;
  }
  .brief-item:last-child { border-bottom: none; }
  .brief-pin {
    width: 19px;
    height: 19px;
    border-radius: 3px;
    color: #FFFFFF;
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 10.6px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .brief-lines {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.5px;
    overflow: hidden;
  }
  .brief-head-line {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 13px;
    line-height: 1.12;
    white-space: nowrap;
    overflow: hidden;
  }
  .brief-place {
    font-weight: 800;
    text-transform: uppercase;
    font-size: 10.6px;
    letter-spacing: 0.15px;
    margin-right: 4px;
  }
  .brief-lead {
    color: #09111F;
    font-weight: 800;
    font-size: 13px;
  }
  .brief-sub-line {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 11px;
    line-height: 1.15;
    color: #273449;
    white-space: nowrap;
    overflow: hidden;
  }
  .brief-detail { color: #273449; }
  .brief-src { color: #64748B; font-size: 9.6px; font-weight: 700; margin-left: 3px; }

  /* ZONE E: VERIFIED DAY ARC & TIMELINE + FOOTER (64px) */
  .timeline-zone { height: 64px; display: flex; flex-direction: column; flex-shrink: 0; }
  .tl-bar {
    height: 50px;
    background: #0D1B2E;
    border-top: 2.5px solid #C8232C;
    padding: 4px 10px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .tl-label {
    width: 64px;
    flex-shrink: 0;
    border-right: 1px solid rgba(148,163,184,0.35);
    padding-right: 6px;
  }
  .tl-label-top { font-size: 9.8px; font-weight: 800; color: #F59E0B; letter-spacing: 0.4px; line-height: 1.1; }
  .tl-label-sub { font-size: 8.6px; font-weight: 700; color: #CBD5E1; line-height: 1.18; }
  .tl-track { flex: 1; display: grid; grid-template-columns: repeat(6, 1fr); gap: 7px; }
  .tl-node { display: flex; flex-direction: column; overflow: hidden; }
  .tl-top { display: flex; align-items: center; gap: 4px; margin-bottom: 2px; }
  .tl-pin {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 8.8px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border: 1px solid rgba(255,255,255,0.8);
  }
  .tl-utc {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 10.2px;
    font-weight: 800;
    letter-spacing: 0.2px;
    white-space: nowrap;
  }
  .tl-utc-exact { color: #FDE047; }
  .tl-phase { color: #93C5FD; }
  .tl-txt {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.12;
    color: #F8FAFC;
    white-space: nowrap;
    overflow: hidden;
  }
  .footer-bar {
    height: 14px;
    background: #07101D;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 7.6px;
    color: #94A3B8;
    font-weight: 600;
    letter-spacing: 0.25px;
  }
</style>
</head>
<body>
<div class="page">
  <header class="masthead">
    <div class="mast-main">
      <div>
        <div class="mast-eyebrow">${esc(EDITION_META.eyebrow)}</div>
        <h1 class="mast-date">${esc(EDITION_META.dateHeadline)}</h1>
      </div>
      <div class="mast-right">
        <div class="mast-scope">${storyCountLabel}</div>
        <div class="mast-window">${esc(EDITION_META.windowLine)}</div>
      </div>
    </div>
    <div class="mast-sub">
      <div class="leg-wrap">${legendDots}</div>
      <div class="mast-wires">${esc(EDITION_META.wiresLine)}</div>
    </div>
  </header>

  <main class="content">
    <section class="top-band">
      <article class="lead-card">
        <div class="lead-art">
          ${leadArtSvg}
          <span class="pin-badge pin-lead" style="background:${REGION_STYLES[lead.region].color}">1</span>
          <span class="place-pill">${esc(lead.place)}</span>
        </div>
        <div class="lead-copy">
          <div class="lead-kicker">LEAD STORY · EASTERN EUROPE</div>
          <h2 class="lead-hl">${esc(lead.headline)}</h2>
          <div class="lead-stat">${esc(lead.statBadge ?? '')}</div>
          <p class="lead-deck">${esc(lead.deck)}</p>
          <div class="lead-src">Source: ${esc(lead.source)}</div>
        </div>
      </article>
      <div class="map-card">${mapSvg}</div>
    </section>
    <section class="hero-row">
      ${row1Heroes.map((h) => renderHeroCard(h, 62)).join('\n')}
    </section>
    <section class="hero-row">
      ${row2Heroes.map((h) => renderHeroCard(h, 62)).join('\n')}
      ${renderMarketsCard()}
    </section>
    <section class="wire-grid">
      ${wireBlocksHtml}
    </section>
  </main>

  <footer class="timeline-zone">
    <div class="tl-bar">
      <div class="tl-label">
        <div class="tl-label-top">3 DEC</div>
        <div class="tl-label-sub">DAY ARC</div>
      </div>
      <div class="tl-track">${timelineHtml}</div>
    </div>
    <div class="footer-bar">
      <span>THE WORLD IN ONE DAY · THURSDAY 3 DECEMBER 2026 · ALL ${totalStories} STORIES VERIFIED FROM PRIMARY SOURCES DATED 3 DEC 2026</span>
      <span>1024×1024 ILLUSTRATED FRONT PAGE</span>
    </div>
  </footer>
</div>
<script>
window.addEventListener('load', () => {
  const selectors = ['.lead-copy', '.lead-deck', '.hero-body', '.hero-deck', '.brief-item', '.brief-head-line', '.brief-sub-line', '.tl-node', '.tl-txt', '.mkt-rows', '.markets-card'];
  const overflows = [];
  for (const sel of selectors) {
    document.querySelectorAll(sel).forEach((el, idx) => {
      if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) {
        overflows.push({
          selector: sel,
          index: idx,
          scrollH: el.scrollHeight,
          clientH: el.clientHeight,
          scrollW: el.scrollWidth,
          clientW: el.clientWidth,
          sample: (el.textContent || '').trim().slice(0, 70)
        });
      }
    });
  }
  const tag = document.createElement('div');
  tag.id = '__overflow_audit';
  tag.setAttribute('data-overflows', JSON.stringify(overflows));
  document.body.appendChild(tag);
});
</script>
</body>
</html>`;
}
