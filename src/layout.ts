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

export type LayoutVariant = 'archival13' | 'monocle13';

function esc(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderHeroCard(hero: HeroStory, sceneHeight: number, compactRow = false): string {
  const style = REGION_STYLES[hero.region];
  const sceneSvg = renderHeroSceneSvg(hero.sceneId, 245, sceneHeight);
  return `<article class="hero-card ${compactRow ? 'hero-card-r4' : ''}" style="border-top-color:${style.color}">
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

function renderMarketsTape(): string {
  const cells = MARKET_ROWS.map((m) => {
    const deltaCls =
      m.direction === 'up'
        ? 'delta-up'
        : m.direction === 'down'
          ? 'delta-down'
          : m.direction === 'warn'
            ? 'delta-warn'
            : 'delta-flat';
    const spark = renderSparklineSvg(m.spark, m.direction, 26, 12);
    return `<div class="tape-cell">
      <div class="tape-top">
        <span class="tape-lbl">${esc(m.label)}</span>
        <span class="tape-val">${esc(m.value)}</span>
      </div>
      <div class="tape-bot">
        <span class="tape-spark">${spark}</span>
        <span class="tape-delta ${deltaCls}">${esc(m.delta)}</span>
      </div>
    </div>`;
  }).join('\n');

  return `<section class="markets-tape">
    <div class="tape-head">
      <span class="tape-title">3 DEC MARKETS</span>
      <span class="tape-sub">VERIFIED CLOSE</span>
    </div>
    <div class="tape-grid">${cells}</div>
  </section>`;
}

function renderWireBlock(region: RegionKey, briefs: WireBrief[], softTint = false): string {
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

  const bgCss = softTint ? `background:${style.softBg};` : '';
  return `<section class="wire-block" style="border-color:${style.border};${bgCss}">
    <header class="wire-head" style="background:${style.color}">
      <span>${esc(style.label)}</span>
      <span class="wire-range">${rangeTag}</span>
    </header>
    <div class="wire-list">${itemsHtml}</div>
  </section>`;
}

export function renderEditionHtml(variant: LayoutVariant = 'monocle13'): string {
  const isMonocle = variant === 'monocle13';
  const lead = HERO_STORIES[0]!;
  const row2Heroes = HERO_STORIES.slice(1, 5); // #2-#5
  const row3Heroes = HERO_STORIES.slice(5, 9); // #6-#9
  const row4Heroes = HERO_STORIES.slice(9, 13); // #10-#13

  const slugToId = new Map<string, number>();
  for (const h of HERO_STORIES) slugToId.set(h.slug, h.id);
  for (const b of WIRE_BRIEFS) slugToId.set(b.slug, b.id);

  const mapPins: MapPinInput[] = [
    ...HERO_STORIES.map((h) => ({ id: h.id, lat: h.lat, lon: h.lon, region: h.region, isHero: true })),
    ...WIRE_BRIEFS.map((b) => ({ id: b.id, lat: b.lat, lon: b.lon, region: b.region, isHero: false })),
  ];

  const mapSvg = renderWorldMapSvg(mapPins, 488, 167, isMonocle);
  const leadArtSvg = renderHeroSceneSvg(lead.sceneId, 224, 167);

  const blockOrder: RegionKey[] = [
    'europe',
    'mena_africa',
    'americas',
    'east_asia_oceania',
    'south_se_asia',
    'global_sci_econ',
  ];

  const wireBlocksHtml = blockOrder
    .map((rk) => renderWireBlock(rk, WIRE_BRIEFS.filter((b) => b.region === rk), isMonocle))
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
  const storyCountLabel = `${totalStories} SOURCED STORIES · ${HERO_STORIES.length} DRAWN SCENES · ALL 6 CONTINENTS`;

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
    background: ${isMonocle ? '#F6F4EF' : '#F4EFE4'};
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

  /* ZONE A: MASTHEAD (70px) */
  .masthead {
    height: 70px;
    background: ${isMonocle ? '#111827' : '#0D1B2E'};
    color: #FFFFFF;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
  }
  .mast-main {
    height: 52px;
    padding: 3px 12px 2px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 3px solid ${isMonocle ? '#DC2626' : '#C8232C'};
  }
  .mast-eyebrow {
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 2.2px;
    color: #F59E0B;
    line-height: 1.05;
  }
  .mast-date {
    font-family: 'Noto Serif Display', 'Noto Serif', 'Liberation Serif', serif;
    font-size: 29.5px;
    font-weight: 800;
    letter-spacing: 0.4px;
    line-height: 1.04;
    color: #FFFFFF;
  }
  .mast-right { text-align: right; }
  .mast-scope {
    font-size: 10.8px;
    font-weight: 800;
    color: #FDE68A;
    letter-spacing: 0.25px;
  }
  .mast-window {
    font-size: 9.3px;
    font-weight: 600;
    color: #CBD5E1;
    margin-top: 2px;
    letter-spacing: 0.25px;
  }
  .mast-sub {
    height: 18px;
    background: ${isMonocle ? '#1F2937' : '#15253E'};
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 8.5px;
  }
  .leg-wrap { display: flex; align-items: center; gap: 10px; }
  .leg-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-weight: 700;
    color: #F1F5F9;
    letter-spacing: 0.2px;
  }
  .leg-dot {
    display: inline-block;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.8);
  }
  .mast-wires { color: #94A3B8; font-weight: 600; letter-spacing: 0.2px; }

  /* MAIN BODY: EXACT 892px = 5pt + 174 + 5 + 134 + 5 + 134 + 5 + 126 + 5 + 30 + 5 + 260 + 4pb */
  .content {
    height: 892px;
    padding: 5px 10px 4px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    flex-shrink: 0;
  }

  /* ROW 1: LEAD HERO #1 + GLOBAL DISPATCH MAP (170px) */
  .top-band {
    height: 170px;
    display: grid;
    grid-template-columns: 508px 488px;
    gap: 8px;
    flex-shrink: 0;
  }
  .lead-card {
    background: #FFFFFF;
    border: 1px solid #C6BCA8;
    border-top: 3px solid #B91C1C;
    display: flex;
    overflow: hidden;
    height: 170px;
  }
  .lead-art {
    position: relative;
    width: 224px;
    height: 167px;
    flex-shrink: 0;
    overflow: hidden;
    background: #6E8BA8;
  }
  .lead-art svg { display: block; width: 100%; height: 100%; }
  .lead-copy {
    flex: 1;
    padding: 6px 10px 5px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .lead-kicker {
    font-size: 8.8px;
    font-weight: 800;
    color: #B91C1C;
    letter-spacing: 0.6px;
    margin-bottom: 2px;
  }
  .lead-hl {
    font-family: 'Noto Serif Display', 'Noto Serif', 'Liberation Serif', serif;
    font-size: 18px;
    font-weight: 800;
    line-height: 1.11;
    color: #09111F;
    margin-bottom: 4.5px;
  }
  .lead-stat {
    background: #FEF2F2;
    border-left: 3px solid #B91C1C;
    color: #991B1B;
    font-size: 9.8px;
    font-weight: 800;
    padding: 2.5px 6px;
    letter-spacing: 0.15px;
    margin-bottom: 4.5px;
  }
  .lead-deck {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 11.4px;
    line-height: 1.22;
    color: #1F2937;
    flex: 1;
    overflow: hidden;
  }
  .lead-src {
    font-size: 8.8px;
    font-weight: 700;
    color: #64748B;
    margin-top: 2px;
  }
  .map-card {
    height: 170px;
    background: ${isMonocle ? '#10243C' : '#C5DCF0'};
    border: 1px solid ${isMonocle ? '#1E3A5F' : '#C6BCA8'};
    border-top: 3px solid ${isMonocle ? '#DC2626' : '#0D1B2E'};
    overflow: hidden;
  }
  .map-card svg { display: block; width: 100%; height: 100%; }

  /* ROWS 2, 3 (134px) & ROW 4 (130px): 12 ILLUSTRATED EDITORIAL CARDS */
  .hero-row {
    height: 134px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    flex-shrink: 0;
  }
  .hero-row-r4 {
    height: 130px;
  }
  .hero-card {
    height: 134px;
    background: #FFFFFF;
    border: 1px solid #C6BCA8;
    border-top: 2.5px solid #1D4ED8;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .hero-card-r4 {
    height: 130px;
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
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    border-radius: 99px;
    color: #FFFFFF;
    font-size: 10px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1.5px solid #FFFFFF;
    box-shadow: 0 0 0 1.4px #F59E0B, 0 1px 3px rgba(0,0,0,0.45);
  }
  .pin-lead { min-width: 22px; height: 22px; font-size: 12.2px; top: 6px; left: 6px; }
  .place-pill {
    position: absolute;
    bottom: 3px;
    left: 4px;
    background: rgba(11, 21, 38, 0.88);
    color: #F8FAFC;
    font-size: 8px;
    font-weight: 800;
    letter-spacing: 0.3px;
    padding: 1.5px 5px;
    border-radius: 2px;
  }
  .hero-body {
    flex: 1;
    padding: 4px 7px 3px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .hero-hl {
    font-family: 'Noto Serif', 'Liberation Serif', serif;
    font-size: 11.8px;
    font-weight: 800;
    line-height: 1.13;
    color: #09111F;
    margin-bottom: 2px;
  }
  .hero-deck {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 10.3px;
    line-height: 1.16;
    color: #1F2937;
    flex: 1;
    overflow: hidden;
  }
  .hero-src {
    font-size: 8.2px;
    font-weight: 700;
    color: #64748B;
    margin-top: 1px;
    white-space: nowrap;
    overflow: hidden;
  }

  /* ROW 5: FULL-WIDTH 6-TICKER MARKETS TAPE (30px) */
  .markets-tape {
    height: 30px;
    background: ${isMonocle ? '#111827' : '#0D1B2E'};
    border: 1px solid #1E3A5F;
    border-left: 3.5px solid #F59E0B;
    display: flex;
    align-items: stretch;
    flex-shrink: 0;
    overflow: hidden;
  }
  .tape-head {
    width: 96px;
    background: #172B47;
    padding: 2px 7px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    border-right: 1px solid rgba(148,163,184,0.28);
    flex-shrink: 0;
  }
  .tape-title { font-size: 9.2px; font-weight: 800; color: #FDE68A; line-height: 1.1; letter-spacing: 0.2px; }
  .tape-sub { font-size: 7.4px; font-weight: 700; color: #94A3B8; line-height: 1.1; }
  .tape-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    align-items: center;
  }
  .tape-cell {
    height: 28px;
    padding: 1.5px 7px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    border-right: 1px solid rgba(148,163,184,0.2);
    overflow: hidden;
  }
  .tape-cell:last-child { border-right: none; }
  .tape-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    line-height: 1.05;
  }
  .tape-lbl { font-size: 9.6px; font-weight: 800; color: #CBD5E1; }
  .tape-val { font-size: 10.8px; font-weight: 800; color: #FFFFFF; }
  .tape-bot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 1px;
  }
  .tape-spark { display: inline-flex; align-items: center; }
  .tape-delta { font-size: 8.6px; font-weight: 800; padding: 0.5px 3.5px; border-radius: 2px; line-height: 1; }
  .delta-up { background: rgba(16,185,129,0.26); color: #6EE7B7; }
  .delta-down { background: rgba(239,68,68,0.28); color: #FCA5A5; }
  .delta-warn { background: rgba(245,158,11,0.28); color: #FCD34D; }
  .delta-flat { background: rgba(148,163,184,0.24); color: #CBD5E1; }

  /* ROW 6: SLEEK 6x3 REGIONAL WIRE DIGEST (260px = 127 + 6 + 127) — 13px BOLD HEADLINES! */
  .wire-grid {
    height: 260px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 127px);
    gap: 6px 8px;
    flex-shrink: 0;
  }
  .wire-block {
    height: 127px;
    background: #FFFFFF;
    border: 1px solid #C6BCA8;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .wire-head {
    height: 19px;
    padding: 0 8px;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 9.8px;
    font-weight: 800;
    letter-spacing: 0.45px;
    flex-shrink: 0;
  }
  .wire-range { font-size: 8.6px; opacity: 0.94; font-weight: 700; }
  .wire-list { flex: 1; display: flex; flex-direction: column; }
  .brief-item {
    flex: 1;
    padding: 2px 7px;
    display: flex;
    align-items: center;
    gap: 6px;
    border-bottom: 1px solid #E5DEC9;
    overflow: hidden;
  }
  .brief-item:last-child { border-bottom: none; }
  .brief-pin {
    width: 18px;
    height: 18px;
    border-radius: 3px;
    color: #FFFFFF;
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 10.2px;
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
    gap: 1px;
    overflow: hidden;
  }
  .brief-head-line {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 13px;
    line-height: 1.1;
    white-space: nowrap;
    overflow: hidden;
  }
  .brief-place {
    font-weight: 800;
    text-transform: uppercase;
    font-size: 10.4px;
    letter-spacing: 0.15px;
    margin-right: 4px;
  }
  .brief-lead { color: #09111F; font-weight: 800; font-size: 13px; }
  .brief-sub-line {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 10.6px;
    line-height: 1.12;
    color: #273449;
    white-space: nowrap;
    overflow: hidden;
  }
  .brief-detail { color: #273449; }
  .brief-src { color: #64748B; font-size: 9.4px; font-weight: 700; margin-left: 3px; }

  /* ZONE E: VERIFIED DAY ARC + FOOTER (62px) */
  .timeline-zone { height: 62px; display: flex; flex-direction: column; flex-shrink: 0; }
  .tl-bar {
    height: 48px;
    background: ${isMonocle ? '#111827' : '#0D1B2E'};
    border-top: 2.5px solid #C8232C;
    padding: 3px 10px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .tl-label {
    width: 58px;
    flex-shrink: 0;
    border-right: 1px solid rgba(148,163,184,0.35);
    padding-right: 6px;
  }
  .tl-label-top { font-size: 9.6px; font-weight: 800; color: #F59E0B; letter-spacing: 0.35px; line-height: 1.1; }
  .tl-label-sub { font-size: 8.4px; font-weight: 700; color: #CBD5E1; line-height: 1.15; }
  .tl-track { flex: 1; display: grid; grid-template-columns: repeat(6, 1fr); gap: 7px; }
  .tl-node { display: flex; flex-direction: column; overflow: hidden; }
  .tl-top { display: flex; align-items: center; gap: 4px; margin-bottom: 1.5px; }
  .tl-pin {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 8.6px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border: 1px solid rgba(255,255,255,0.8);
  }
  .tl-utc {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.2px;
    white-space: nowrap;
  }
  .tl-utc-exact { color: #FDE047; }
  .tl-phase { color: #93C5FD; }
  .tl-txt {
    font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
    font-size: 10.8px;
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
      ${row2Heroes.map((h) => renderHeroCard(h, 60, false)).join('\n')}
    </section>

    <section class="hero-row">
      ${row3Heroes.map((h) => renderHeroCard(h, 60, false)).join('\n')}
    </section>

    <section class="hero-row hero-row-r4">
      ${row4Heroes.map((h) => renderHeroCard(h, 54, true)).join('\n')}
    </section>

    ${renderMarketsTape()}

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
      <span>1024×1024 ILLUSTRATED FRONT PAGE · 13 DRAWN SCENES</span>
    </div>
  </footer>
</div>
<script>
window.addEventListener('load', () => {
  const selectors = ['.lead-copy', '.lead-deck', '.hero-body', '.hero-deck', '.brief-item', '.brief-head-line', '.brief-sub-line', '.tl-node', '.tl-txt', '.tape-cell'];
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
