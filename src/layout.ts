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
import { renderSparklineSvg } from './illustrations.ts';

export type LayoutVariant = 'asymmetric29' | 'atlas29';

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

function renderArtImg(story: HeroStory, artAssets: ArtAssetMap, posOverride?: string): string {
  const asset = artAssets[story.artFile];
  if (asset) {
    const pos = posOverride ?? asset.objectPosition ?? 'center center';
    return `<img class="art-img" src="${asset.dataUri}" alt="${esc(story.headline)}" style="object-position:${pos};"/>`;
  }
  return `<div class="art-missing">${esc(story.place)}</div>`;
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

function renderWireColumn(region: RegionKey, items: WireBrief[], compact = false): string {
  const rs = REGION_STYLES[region];
  const rows = items
    .map((b) => {
      if (compact) {
        return `
      <div class="wire-item wire-item-2line">
        <div class="wire-line1">
          <span class="wire-place-inline" style="color:${rs.color};">${esc(b.place)}</span>
          <span class="wire-sep">·</span>
          <span class="wire-lead-inline">${esc(b.lead)}</span>
        </div>
        <div class="wire-detail">${esc(b.detail)}</div>
      </div>`;
      }
      return `
      <div class="wire-item wire-item-rich">
        <div class="wire-top">
          <span class="wire-place" style="color:${rs.color};">${esc(b.place)}</span>
          <span class="wire-src">${esc(b.source)}</span>
        </div>
        <div class="wire-lead">${esc(b.lead)}</div>
        <div class="wire-detail">${esc(b.detail)}</div>
      </div>`;
    })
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

function renderWireBriefing(compact: boolean): string {
  const cols: RegionKey[] = ['europe', 'mena_africa', 'americas', 'asia_pac'];
  const markup = cols
    .map((rk) =>
      renderWireColumn(
        rk,
        WIRE_BRIEFS.filter((b) => b.region === rk),
        compact
      )
    )
    .join('');
  return `<section class="wire-grid">${markup}</section>`;
}

function renderAsymmetricLayout(artAssets: ArtAssetMap): { bodyHtml: string; variantCss: string } {
  const lead = HERO_STORIES[0]!;
  const coLeads = HERO_STORIES.slice(1, 3);
  const band2 = HERO_STORIES.slice(3, 8);
  const band3 = HERO_STORIES.slice(8, 13);

  const rsLead = REGION_STYLES[lead.region];
  const leadHtml = `
    <article class="asym-lead" style="--accent:${rsLead.color};">
      <div class="asym-lead-art">
        ${renderArtImg(lead, artAssets, 'center 52%')}
        <span class="scene-num" style="background:${rsLead.color};">${lead.id}</span>
      </div>
      <div class="asym-lead-copy">
        <div class="kicker-row">
          <span class="kicker-place" style="color:${rsLead.color};">${esc(lead.place)}</span>
          <span class="kicker-dot">·</span>
          <span class="kicker-beat">${esc(lead.beat)}</span>
        </div>
        <h2 class="asym-lead-hl">${esc(lead.headline)}</h2>
        ${
          lead.statBadge
            ? `<div class="lead-stat" style="border-left-color:${rsLead.color};color:${rsLead.color};">${esc(lead.statBadge)}</div>`
            : ''
        }
        <p class="asym-lead-deck">${esc(lead.deck)}</p>
      </div>
    </article>`;

  const coLeadHtml = coLeads
    .map((s) => {
      const rs = REGION_STYLES[s.region];
      return `
    <article class="colead-card" style="--accent:${rs.color};">
      <div class="colead-art">
        ${renderArtImg(s, artAssets)}
        <span class="scene-num" style="background:${rs.color};">${s.id}</span>
      </div>
      <div class="colead-body">
        <div class="kicker-row">
          <span class="kicker-place" style="color:${rs.color};">${esc(s.place)}</span>
          <span class="kicker-dot">·</span>
          <span class="kicker-beat">${esc(s.beat)}</span>
        </div>
        <h3 class="colead-hl">${esc(s.headline)}</h3>
        <p class="colead-deck">${esc(s.shortDeck)}</p>
      </div>
    </article>`;
    })
    .join('');

  const renderGalleryCard = (s: HeroStory) => {
    const rs = REGION_STYLES[s.region];
    return `
    <article class="gal-card" style="--accent:${rs.color};">
      <div class="gal-art">
        ${renderArtImg(s, artAssets)}
        <span class="scene-num" style="background:${rs.color};">${s.id}</span>
      </div>
      <div class="gal-body">
        <div class="gal-place" style="color:${rs.color};">${esc(s.place)}</div>
        <h3 class="gal-hl">${esc(s.shortHeadline)}</h3>
        <p class="gal-deck">${esc(s.shortDeck)}</p>
      </div>
    </article>`;
  };

  const bodyHtml = `
    <section class="asym-band1">
      ${leadHtml}
      ${coLeadHtml}
    </section>
    <section class="gal-row">${band2.map(renderGalleryCard).join('')}</section>
    <section class="gal-row">${band3.map(renderGalleryCard).join('')}</section>
    ${renderMarketsStrip()}
    ${renderWireBriefing(false)}
  `;

  const variantCss = `
    .page { gap: 6px; }
    .masthead { height: 64px; flex: 0 0 64px; }
    .mh-date { font-size: 40px; }

    /* BAND 1: GRAND LEAD #1 + 2 CO-LEADS #2-#3 (238px) */
    .asym-band1 {
      height: 238px;
      flex: 0 0 238px;
      display: grid;
      grid-template-columns: 518px 235px 235px;
      gap: 8px;
    }
    .asym-lead {
      height: 238px;
      background: #FFFCF6;
      border: 1px solid #C8BFA8;
      border-top: 3px solid var(--accent);
      display: grid;
      grid-template-columns: 280px 1fr;
      overflow: hidden;
    }
    .asym-lead-art {
      position: relative;
      width: 280px;
      height: 234px;
      overflow: hidden;
      border-right: 1px solid #D8D0BE;
      background: #E8E1D3;
    }
    .asym-lead-copy {
      padding: 8px 10px 7px 10px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .asym-lead-hl {
      font-family: 'Noto Serif', 'Liberation Serif', Georgia, serif;
      font-size: 19.0px;
      font-weight: 800;
      line-height: 1.16;
      color: #0B1320;
      letter-spacing: -0.2px;
    }
    .asym-lead-deck {
      font-size: 10.1px;
      line-height: 1.28;
      color: #273444;
    }
    .colead-card {
      height: 238px;
      background: #FFFCF6;
      border: 1px solid #C8BFA8;
      border-top: 3px solid var(--accent);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .colead-art {
      position: relative;
      width: 233px;
      height: 136px;
      flex: 0 0 136px;
      overflow: hidden;
      border-bottom: 1px solid #DED6C4;
      background: #EAE4D7;
    }
    .colead-body {
      flex: 1 1 auto;
      padding: 5px 7px 4px 7px;
      display: flex;
      flex-direction: column;
      gap: 2.5px;
      overflow: hidden;
    }
    .colead-hl {
      font-family: 'Noto Serif', 'Liberation Serif', Georgia, serif;
      font-size: 12.6px;
      font-weight: 800;
      line-height: 1.13;
      color: #0B1320;
      letter-spacing: -0.15px;
    }
    .colead-deck {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 10.2px;
      line-height: 1.20;
      color: #273444;
    }

    /* BANDS 2 & 3: TWO 5-COLUMN TALL GALLERY ROWS (2 x 212px) */
    .gal-row {
      height: 212px;
      flex: 0 0 212px;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
    }
    .gal-card {
      height: 212px;
      background: #FFFCF6;
      border: 1px solid #CBC2AC;
      border-top: 2.5px solid var(--accent);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .gal-art {
      position: relative;
      width: 100%;
      height: 122px;
      flex: 0 0 122px;
      overflow: hidden;
      border-bottom: 1px solid #DED6C4;
      background: #EAE4D7;
    }
    .gal-body {
      flex: 1 1 auto;
      padding: 4.5px 6px 3.5px 6px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow: hidden;
    }
    .gal-place {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.5px;
      font-weight: 800;
      letter-spacing: 0.25px;
      line-height: 1.05;
      white-space: nowrap;
    }
    .gal-hl {
      font-family: 'Noto Serif', 'Liberation Serif', Georgia, serif;
      font-size: 11.4px;
      font-weight: 800;
      line-height: 1.13;
      color: #0B1320;
      letter-spacing: -0.15px;
    }
    .gal-deck {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 9.8px;
      line-height: 1.18;
      color: #273444;
    }

    .markets-strip { height: 28px; flex: 0 0 28px; }
    .wire-grid { height: 212px; flex: 0 0 212px; }
  `;

  return { bodyHtml, variantCss };
}

function renderAtlasLayout(artAssets: ArtAssetMap): { bodyHtml: string; variantCss: string } {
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

  // Warm archival parchment world atlas (darkTheme = false -> eliminates heavy dark top-right L-blob!)
  const worldMap = renderWorldMapSvg(heroPins, 320, 186, false);

  const rsLead = REGION_STYLES[lead.region];
  const leadHtml = `
    <article class="atlas-lead" style="--accent:${rsLead.color};">
      <div class="atlas-lead-art">
        ${renderArtImg(lead, artAssets, 'center 52%')}
        <span class="scene-num" style="background:${rsLead.color};">${lead.id}</span>
      </div>
      <div class="atlas-lead-copy">
        <div class="kicker-row">
          <span class="kicker-place" style="color:${rsLead.color};">${esc(lead.place)}</span>
          <span class="kicker-dot">·</span>
          <span class="kicker-beat">${esc(lead.beat)}</span>
        </div>
        <h2 class="atlas-lead-hl">${esc(lead.headline)}</h2>
        ${
          lead.statBadge
            ? `<div class="lead-stat" style="border-left-color:${rsLead.color};color:${rsLead.color};">${esc(lead.statBadge)}</div>`
            : ''
        }
        <p class="atlas-lead-deck">${esc(lead.deck)}</p>
      </div>
    </article>`;

  const renderCard = (s: HeroStory) => {
    const rs = REGION_STYLES[s.region];
    return `
    <article class="atlas-card" style="--accent:${rs.color};">
      <div class="atlas-art">
        ${renderArtImg(s, artAssets)}
        <span class="scene-num" style="background:${rs.color};">${s.id}</span>
      </div>
      <div class="atlas-body">
        <div class="kicker-row">
          <span class="kicker-place" style="color:${rs.color};">${esc(s.place)}</span>
          <span class="kicker-dot">·</span>
          <span class="kicker-beat">${esc(s.beat)}</span>
        </div>
        <h3 class="atlas-hl">${esc(s.headline)}</h3>
        <p class="atlas-deck">${esc(s.deck)}</p>
      </div>
    </article>`;
  };

  const bodyHtml = `
    <section class="atlas-band1">
      ${leadHtml}
      <div class="map-frame">${worldMap}</div>
    </section>
    <section class="atlas-row">${row2.map(renderCard).join('')}</section>
    <section class="atlas-row">${row3.map(renderCard).join('')}</section>
    <section class="atlas-row">${row4.map(renderCard).join('')}</section>
    ${renderMarketsStrip()}
    ${renderWireBriefing(true)}
  `;

  const variantCss = `
    .page { gap: 5px; }
    .masthead { height: 64px; flex: 0 0 64px; }
    .mh-date { font-size: 38.5px; line-height: 1.22; margin: -5px 0 -4px 0; }

    /* BAND 1: LEAD #1 + WARM PARCHMENT 13-PIN ATLAS (188px) */
    .atlas-band1 {
      height: 188px;
      flex: 0 0 188px;
      display: grid;
      grid-template-columns: 676px 320px;
      gap: 8px;
    }
    .atlas-lead {
      height: 188px;
      background: #FFFCF6;
      border: 1px solid #C8BFA8;
      border-top: 3px solid var(--accent);
      display: grid;
      grid-template-columns: 326px 1fr;
      overflow: hidden;
    }
    .atlas-lead-art {
      position: relative;
      width: 326px;
      height: 184px;
      overflow: hidden;
      border-right: 1px solid #D8D0BE;
      background: #E8E1D3;
    }
    .atlas-lead-copy {
      padding: 8px 11px 7px 11px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .atlas-lead-hl {
      font-family: 'Noto Serif', 'Liberation Serif', Georgia, serif;
      font-size: 19.6px;
      font-weight: 800;
      line-height: 1.22;
      color: #0B1320;
      letter-spacing: -0.2px;
    }
    .atlas-lead-deck {
      font-size: 10.2px;
      line-height: 1.28;
      color: #273444;
    }
    .map-frame {
      width: 320px;
      height: 188px;
      background: #DDE8F0;
      border: 1px solid #C4BAA4;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .map-frame svg {
      display: block;
      width: 320px;
      height: 186px;
    }

    /* BANDS 2-4: THREE 4-COL TALL PAINTED GALLERY ROWS (3 x 176px) */
    .atlas-row {
      height: 176px;
      flex: 0 0 176px;
      display: grid;
      grid-template-columns: repeat(4, 245px);
      gap: 8px;
    }
    .atlas-card {
      width: 245px;
      height: 176px;
      background: #FFFCF6;
      border: 1px solid #CBC2AC;
      border-top: 2.5px solid var(--accent);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .atlas-art {
      position: relative;
      width: 243px;
      height: 103px;
      flex: 0 0 103px;
      overflow: hidden;
      border-bottom: 1px solid #DED6C4;
      background: #EAE4D7;
    }
    .atlas-body {
      flex: 1 1 auto;
      padding: 4px 6.5px 3.5px 6.5px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow: hidden;
    }
    .atlas-hl {
      font-family: 'Noto Serif', 'Liberation Serif', Georgia, serif;
      font-size: 11.4px;
      font-weight: 800;
      line-height: 1.12;
      color: #0B1320;
      letter-spacing: -0.15px;
    }
    .atlas-deck {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 9.8px;
      line-height: 1.18;
      color: #273444;
    }

    .markets-strip { height: 26px; flex: 0 0 26px; }
    .wire-grid { height: 162px; flex: 0 0 162px; }
  `;

  return { bodyHtml, variantCss };
}

export function renderEditionHtml(
  variant: LayoutVariant = 'atlas29',
  artAssets: ArtAssetMap = {}
): string {
  const { bodyHtml, variantCss } =
    variant === 'atlas29' ? renderAtlasLayout(artAssets) : renderAsymmetricLayout(artAssets);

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
      padding: 8px 10px 6px 10px;
      display: flex;
      flex-direction: column;
      background:
        radial-gradient(circle at 18% 8%, rgba(255,255,255,0.45) 0%, rgba(246,241,230,0) 55%),
        #F6F1E6;
    }

    /* MASTHEAD */
    .masthead {
      background: linear-gradient(180deg, #16263A 0%, #101D2D 100%);
      color: #FAF7F0;
      border-top: 3px solid #B91C1C;
      border-bottom: 2px solid #0B1420;
      padding: 3px 12px 4px;
      border-radius: 2px;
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
      font-weight: 900;
      letter-spacing: 0.65px;
      line-height: 1.06;
      color: #FFFFFF;
      text-shadow: 0 1px 0 rgba(0,0,0,0.35);
      white-space: nowrap;
    }
    .mh-diamond {
      font-size: 14px;
      color: #E04F3E;
      line-height: 1;
    }
    .mh-scope {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 8.4px;
      font-weight: 800;
      letter-spacing: 0.55px;
      line-height: 1.1;
      padding-top: 2.5px;
      border-top: 1px solid rgba(255,255,255,0.22);
      color: #F5EFE2;
      white-space: nowrap;
    }
    .mh-eyebrow { color: #E2E8F0; }
    .mh-window { color: #FDE68A; }
    .mh-scope-center {
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }
    .mh-scope strong { color: #FDE68A; }

    /* SHARED ART & KICKER STYLES */
    .art-img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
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
      box-shadow: 0 1px 2px rgba(0,0,0,0.4);
      border: 1px solid rgba(255,255,255,0.85);
    }
    .kicker-row {
      display: flex;
      align-items: center;
      gap: 4px;
      line-height: 1.05;
      white-space: nowrap;
    }
    .kicker-place {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.5px;
      font-weight: 800;
      letter-spacing: 0.3px;
    }
    .kicker-dot { color: #94A3B8; font-size: 8px; }
    .kicker-beat {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.1px;
      font-weight: 700;
      color: #475569;
      letter-spacing: 0.25px;
    }
    .lead-stat {
      background: #FAF0EE;
      border-left: 3px solid #A62323;
      padding: 3.5px 6.5px;
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 9.7px;
      font-weight: 800;
      letter-spacing: 0.25px;
      line-height: 1.1;
    }

    /* MARKETS CLOSE STRIP */
    .markets-strip {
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
      font-size: 8.4px;
      font-weight: 800;
      letter-spacing: 0.4px;
      color: #142030;
    }
    .mkt-date {
      font-size: 7.4px;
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
      font-size: 8.4px;
      font-weight: 800;
      color: #475569;
    }
    .mkt-val {
      font-size: 9.5px;
      font-weight: 800;
      color: #0B1320;
    }
    .mkt-delta {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.5px;
      font-weight: 800;
    }
    .dir-up { color: #157347; }
    .dir-down { color: #B91C1C; }
    .dir-warn { color: #B45309; }
    .dir-flat { color: #475569; }
    .mkt-spark { display: inline-flex; align-items: center; }
    .mkt-spark svg { display: block; }

    /* WORLD IN BRIEF 4x4 GRID */
    .wire-grid {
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
      font-size: 9.0px;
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

    /* Rich mode (asymmetric29 — 48px/brief) */
    .wire-top {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 4px;
      line-height: 1.05;
    }
    .wire-place {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.8px;
      font-weight: 800;
      letter-spacing: 0.3px;
      text-transform: uppercase;
    }
    .wire-src {
      font-size: 7.8px;
      font-weight: 600;
      color: #64748B;
    }
    .wire-lead {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 12.6px;
      font-weight: 800;
      line-height: 1.12;
      color: #0B1320;
      margin-top: 1px;
      letter-spacing: -0.05px;
      white-space: nowrap;
    }

    /* Compact 2-line mode (atlas29 — 34px/brief, zero 3rd kicker row!) */
    .wire-line1 {
      display: flex;
      align-items: baseline;
      gap: 3px;
      line-height: 1.12;
      white-space: nowrap;
      overflow: hidden;
    }
    .wire-place-inline {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 8.6px;
      font-weight: 800;
      letter-spacing: 0.2px;
      text-transform: uppercase;
      flex: 0 0 auto;
    }
    .wire-sep { color: #94A3B8; font-size: 8.5px; }
    .wire-lead-inline {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 11.4px;
      font-weight: 800;
      color: #0B1320;
      letter-spacing: -0.1px;
    }
    .wire-detail {
      font-family: 'Liberation Sans Narrow', 'Noto Sans', sans-serif;
      font-size: 10.0px;
      line-height: 1.15;
      color: #273444;
      margin-top: 1px;
      white-space: nowrap;
    }

    /* COLOPHON FOOTER (14px) */
    .colophon {
      height: 14px;
      flex: 0 0 14px;
      margin-top: -1px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #C6BCA8;
      padding-top: 2px;
      font-size: 7.6px;
      font-weight: 700;
      letter-spacing: 0.35px;
      color: #475569;
    }
    .colophon strong { color: #142030; }

    ${variantCss}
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
      <span class="mh-eyebrow">${esc(EDITION_META.eyebrow)}</span>
      <span class="mh-scope-center">
        <span><strong>29 SOURCED STORIES</strong></span>
        <span>·</span>
        <span><strong>13 ORIGINAL ILLUSTRATIONS</strong></span>
        <span>·</span>
        <span>ALL 6 CONTINENTS</span>
      </span>
      <span class="mh-window">${esc(EDITION_META.windowLine)}</span>
    </div>
  </header>

  ${bodyHtml}

  <footer class="colophon">
    <span><strong>EDITION DATE:</strong> THURSDAY, 3 DECEMBER 2026 (00:00–23:59 UTC)</span>
    <span>${esc(EDITION_META.wiresLine)}</span>
  </footer>
</div>
<div id="__overflow_audit" data-overflows="[]" style="display:none"></div>
<script>
(function() {
  const checks = document.querySelectorAll(
    '.masthead, .mh-date, .mh-scope, .asym-lead, .asym-lead-copy, .asym-lead-hl, .asym-lead-deck, .colead-card, .colead-body, .colead-hl, .colead-deck, .gal-card, .gal-body, .gal-hl, .gal-deck, .atlas-lead, .atlas-lead-copy, .atlas-lead-hl, .atlas-lead-deck, .atlas-card, .atlas-body, .atlas-hl, .atlas-deck, .markets-strip, .mkt-cell, .wire-col, .wire-item, .wire-lead, .wire-line1, .wire-detail, .colophon'
  );
  const bad = [];
  for (const el of checks) {
    const ovY = el.scrollHeight - el.clientHeight;
    const ovX = el.scrollWidth - el.clientWidth;
    if (ovY > 1 || ovX > 1) {
      bad.push({
        cls: el.className,
        text: (el.textContent || '').trim().slice(0, 65),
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
