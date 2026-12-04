export type RegionKey = 'europe' | 'mena_africa' | 'americas' | 'asia_pac' | 'global_sci';

export interface RegionStyle {
  key: RegionKey;
  label: string;
  shortLabel: string;
  color: string;
  tint: string;
  border: string;
}

// Restrained archival editorial ink palette (classic Economist / NYT / Monocle broadsheet)
export const REGION_STYLES: Record<RegionKey, RegionStyle> = {
  europe: {
    key: 'europe',
    label: 'EUROPE & UK',
    shortLabel: 'EUROPE',
    color: '#A62323',
    tint: '#FAF1F0',
    border: '#DEC6C3',
  },
  mena_africa: {
    key: 'mena_africa',
    label: 'MENA, AFRICA & WORLD',
    shortLabel: 'MENA / AFRICA',
    color: '#A85118',
    tint: '#FAF3EC',
    border: '#E1CEBC',
  },
  americas: {
    key: 'americas',
    label: 'THE AMERICAS',
    shortLabel: 'AMERICAS',
    color: '#19634A',
    tint: '#EFF6F3',
    border: '#C4D9D1',
  },
  asia_pac: {
    key: 'asia_pac',
    label: 'ASIA-PACIFIC & S. ASIA',
    shortLabel: 'ASIA-PAC',
    color: '#1F4B85',
    tint: '#EFF3F8',
    border: '#C4D2E3',
  },
  global_sci: {
    key: 'global_sci',
    label: 'GLOBAL & SCIENCE',
    shortLabel: 'GLOBAL / SCI',
    color: '#6D3B9E',
    tint: '#F4F0FA',
    border: '#D4C5E6',
  },
};

export interface HeroStory {
  id: number;
  slug: string;
  region: RegionKey;
  place: string;
  beat: string;
  headline: string;
  statBadge?: string;
  deck: string;
  source: string;
  lat: number;
  lon: number;
  sceneId: string;
  artFile?: string; // Optional path key for bespoke gouache-ink editorial illustration
}

export interface WireBrief {
  id: number;
  slug: string;
  region: RegionKey;
  place: string;
  lead: string;
  detail: string;
  source: string;
}

export interface MarketRow {
  label: string;
  value: string;
  delta: string;
  direction: 'up' | 'down' | 'warn' | 'flat';
  spark: number[];
}

export const EDITION_META = {
  eyebrow: 'THE WORLD IN ONE DAY · ILLUSTRATED FRONT PAGE',
  dateHeadline: 'THURSDAY, 3 DECEMBER 2026',
  scopeLine: '29 SOURCED STORIES · 13 DRAWN SCENES · ALL 6 CONTINENTS',
  windowLine: '00:00–23:59 UTC · PRIMARY WIRE EDITION',
  wiresLine: 'PRIMARY WIRES: REUTERS · AP · GUARDIAN · AL JAZEERA · WMO · NASA · UN · FIDE',
};

// 13 Bespoke Illustrated Editorial Stories spanning ALL 6 continents & 8 beats (strictly 3 Dec 2026, zero earlier-date distractors)
export const HERO_STORIES: HeroStory[] = [
  {
    id: 1,
    slug: 'kyiv_mall',
    region: 'europe',
    place: 'KYIV, UKRAINE',
    beat: 'CONFLICT',
    headline: 'Russian strike hits Kyiv shopping mall on day 3 of barrage',
    statBadge: '5 KILLED IN KYIV (4 AT OASIS MALL) · 06:47 UTC',
    deck: 'A daytime drone strike tore open Obolon’s Oasis mall above Heroiv Dnipra metro minutes after an air-raid all-clear, wounding at least 12 and capping three straight days of heavy raids on Ukraine’s capital.',
    source: 'Guardian / Kyiv Post',
    lat: 50.45,
    lon: 30.52,
    sceneId: 'kyiv_mall',
    artFile: 'scene01_kyiv.png',
  },
  // ROW 2 (#2-#5)
  {
    id: 2,
    slug: 'kim_tianjin',
    region: 'asia_pac',
    place: 'TIANJIN, CHINA',
    beat: 'DIPLOMACY',
    headline: 'Kim concludes China state visit after Xi summit',
    deck: 'Tours Tianjin port with Wang Huning before train departure; first DPRK state visit since 1982.',
    source: 'CNN / NK News',
    lat: 39.13,
    lon: 117.2,
    sceneId: 'kim_tianjin',
    artFile: 'scene02_kim.png',
  },
  {
    id: 3,
    slug: 'nepal_floods',
    region: 'asia_pac',
    place: 'KATHMANDU, NEPAL',
    beat: 'DISASTER',
    headline: 'Nepal declares 3,915 flood missing dead; toll 5,366',
    deck: 'NDRRMA legal ruling covers 3,292 Nepali and 623 foreign nationals from 19 countries.',
    source: 'AP / Nepali Times',
    lat: 27.71,
    lon: 85.32,
    sceneId: 'nepal_floods',
    artFile: 'scene03_nepal.png',
  },
  {
    id: 4,
    slug: 'wmo_elnino',
    region: 'global_sci',
    place: 'GENEVA / PACIFIC',
    beat: 'CLIMATE',
    headline: 'WMO warns of strongest El Niño since 1950',
    deck: 'Pacific SSTs forecast +3.6–3.7°C above normal, topping 2015–16; ~100% into Mar 2027.',
    source: 'WMO / UN News',
    lat: 0.0,
    lon: -128.0,
    sceneId: 'wmo_elnino',
  },
  {
    id: 5,
    slug: 'saudi_syria',
    region: 'mena_africa',
    place: 'RIYADH / SAUDI',
    beat: 'SECURITY',
    headline: 'Syrian navy chief & 3 officers die at Saudi base',
    deck: 'Riyadh cites training error; Houthis claim strike as debris hits Riyadh’s Tawuniya Tower.',
    source: 'Al Jazeera / AP',
    lat: 24.71,
    lon: 46.68,
    sceneId: 'saudi_syria',
    artFile: 'scene05_saudi.png',
  },
  // ROW 3 (#6-#9)
  {
    id: 6,
    slug: 'bitcoin_quantum',
    region: 'americas',
    place: 'NEW YORK / GLOBAL',
    beat: 'MARKETS',
    headline: 'Bitcoin drops ~12% to $52K on quantum alert',
    deck: 'Crypto cap dips under $2T ($1.8B+ liquidated) on NSA alerts; Gold jumps to $3,748.',
    source: 'Reuters / AP',
    lat: 40.71,
    lon: -74.01,
    sceneId: 'bitcoin_quantum',
    artFile: 'scene06_crypto.png',
  },
  {
    id: 7,
    slug: 'nvidia_senate',
    region: 'americas',
    place: 'WASHINGTON, D.C.',
    beat: 'AI & LAW',
    headline: 'Nvidia CEO grilled 3 hrs by Senate on China chips',
    deck: 'Jensen Huang pressed on AI chip smuggling & export controls at Senate Banking panel.',
    source: 'U.S. Senate / WP',
    lat: 38.9,
    lon: -77.04,
    sceneId: 'nvidia_senate',
    artFile: 'scene07_senate.png',
  },
  {
    id: 8,
    slug: 'europa_clipper',
    region: 'global_sci',
    place: 'ATLANTIC / SPACE',
    beat: 'SPACE',
    headline: 'NASA Europa Clipper slingshots past Earth',
    deck: 'Flies ~3,200 km over Atlantic at 20:14 UTC, calibrating 9 tools for Apr 2030 arrival.',
    source: 'NASA / Space.com',
    lat: 16.0,
    lon: -32.0,
    sceneId: 'europa_clipper',
    artFile: 'scene08_europa.png',
  },
  {
    id: 9,
    slug: 'eu_meta',
    region: 'europe',
    place: 'BRUSSELS, EU',
    beat: 'TECH LAW',
    headline: 'EU charges Meta under DSA over AI scam ads',
    deck: 'Commission cites billions of deepfake scam ads; fines could reach 6% of global turnover.',
    source: 'EC / Guardian',
    lat: 50.85,
    lon: 4.35,
    sceneId: 'eu_meta',
    artFile: 'scene09_eumeta.png',
  },
  // ROW 4 (#10-#13)
  {
    id: 10,
    slug: 'venezuela_return',
    region: 'americas',
    place: 'CARACAS, VENEZUELA',
    beat: 'POLITICS',
    headline: 'Edmundo González returns to Caracas from exile',
    deck: 'Greeted by Machado after 27-month exile; PDVSA inks $6.4B Orinoco U.S. oil pact.',
    source: 'AP / Guardian',
    lat: 10.48,
    lon: -66.9,
    sceneId: 'venezuela_return',
    artFile: 'scene10_caracas.png',
  },
  {
    id: 11,
    slug: 'ethiopia_presidency',
    region: 'mena_africa',
    place: 'ADDIS ABABA',
    beat: 'GOVERNANCE',
    headline: 'Ethiopia approves 6-yr executive presidency',
    deck: 'Joint Parliament ratifies charter merging PM & head-of-state roles from Apr 2027.',
    source: 'WashPost / ENA',
    lat: 9.03,
    lon: 38.74,
    sceneId: 'ethiopia_presidency',
  },
  {
    id: 12,
    slug: 'india_parliament',
    region: 'asia_pac',
    place: 'NEW DELHI, INDIA',
    beat: 'PARLIAMENT',
    headline: 'India expands Lok Sabha to 850 seats (177–65)',
    deck: 'Rajya Sabha clears 132nd Amendment, activating 33% women’s quota for 2029 polls.',
    source: 'The Hindu / NDTV',
    lat: 28.61,
    lon: 77.21,
    sceneId: 'india_parliament',
  },
  {
    id: 13,
    slug: 'indonesia_papua',
    region: 'asia_pac',
    place: 'JAYAPURA, INDONESIA',
    beat: 'UNREST',
    headline: 'Papua unrest death toll reaches 38 in clashes',
    deck: 'Amnesty tallies deadly 3-day riots in Indonesian Papua; U.S. & UK issue travel alerts.',
    source: 'Amnesty / AJ',
    lat: -2.54,
    lon: 140.72,
    sceneId: 'indonesia_papua',
  },
];

// 16 Indisputable A-List Wire Briefs (#14-#29) in 4 aligned broadsheet columns (4x4, crisp 1-line lead + 1-line sourced detail)
export const WIRE_BRIEFS: WireBrief[] = [
  // COL 1: EUROPE & UK (#14-#17)
  {
    id: 14,
    slug: 'france_denmark_nuke',
    region: 'europe',
    place: 'France / DK',
    lead: 'Paris & Denmark sign nuclear pact',
    detail: 'Macron & Frederiksen ink Élysée deterrence deal.',
    source: 'EU Today',
  },
  {
    id: 15,
    slug: 'eu_visas',
    region: 'europe',
    place: 'EU',
    lead: 'Russian Schengen visas cut sharply',
    detail: '8-step curb restricts visas & bars ex-combatants.',
    source: 'EC',
  },
  {
    id: 16,
    slug: 'spain_coalition',
    region: 'europe',
    place: 'Spain',
    lead: 'PP & Vox open formal coalition talks',
    detail: 'Feijóo & Abascal team targets Jan investiture.',
    source: 'Guardian',
  },
  {
    id: 17,
    slug: 'uk_boe',
    region: 'europe',
    place: 'UK / BoE',
    lead: 'BoE allots record £154.2B 7-day repo',
    detail: 'Record $202B liquidity boost amid QE bond unwind.',
    source: 'Reuters',
  },

  // COL 2: MENA, AFRICA & WORLD (#18-#21)
  {
    id: 18,
    slug: 'israel_coalition',
    region: 'mena_africa',
    place: 'Israel',
    lead: '6 Bennett MPs join Eisenkot talks',
    detail: 'Rebels back anti-Netanyahu push before Dec 6.',
    source: 'WashPost / ToI',
  },
  {
    id: 19,
    slug: 'gaza_isf',
    region: 'mena_africa',
    place: 'Gaza',
    lead: '500-troop Rafah force set in 60 days',
    detail: 'Gen. Jeffers briefs Morocco, Kosovo & Albania.',
    source: 'PBS',
  },
  {
    id: 20,
    slug: 'sudan_darfur',
    region: 'mena_africa',
    place: 'Sudan',
    lead: 'Drone hits CARE & UN Darfur aid hub',
    detail: 'Nyala guesthouse struck; no injuries; UN condemns.',
    source: 'UN / CARE',
  },
  {
    id: 21,
    slug: 'chess_geneva',
    region: 'mena_africa',
    place: 'Chess · GVA',
    lead: 'Sindarov leads World Chess 5–3',
    detail: 'Draws Game 8 vs Gukesh in 41 moves in Geneva.',
    source: 'FIDE',
  },

  // COL 3: THE AMERICAS (#22-#25)
  {
    id: 22,
    slug: 'us_baaja',
    region: 'americas',
    place: 'U.S. Law',
    lead: 'Trump signs BAAJA permitting bill',
    detail: 'Fast-tracks grid & data-center permits (249–176).',
    source: 'CBS',
  },
  {
    id: 23,
    slug: 'us_claims',
    region: 'americas',
    place: 'U.S. Jobs',
    lead: 'Jobless claims hit 1969 low (181K)',
    detail: 'Filings fall 10K (13:30 UTC); DXY near 105.01.',
    source: 'Reuters',
  },
  {
    id: 24,
    slug: 'canada_carney',
    region: 'americas',
    place: 'Canada',
    lead: 'Carney unveils 2050 net-zero pivot',
    detail: 'Concedes 2030 miss; doubles power share to 40%.',
    source: 'AP',
  },
  {
    id: 25,
    slug: 'haiti_raid',
    region: 'americas',
    place: 'Haiti',
    lead: 'Forces retake Carrefour power & base',
    detail: 'Haitian police & Salvadoran troops oust gangs.',
    source: 'WashPost',
  },

  // COL 4: ASIA-PACIFIC & S. ASIA (#26-#29)
  {
    id: 26,
    slug: 'sk_court',
    region: 'asia_pac',
    place: 'S. Korea',
    lead: 'Court upholds ex-first lady 5-yr term',
    detail: 'Finalizes Kim Keon Hee bribery term (9 yrs total).',
    source: 'K. Herald',
  },
  {
    id: 27,
    slug: 'japan_yen',
    region: 'asia_pac',
    place: 'Japan / U.S.',
    lead: 'Tokyo & U.S. hold yen talks past 160',
    detail: 'Katayama & Bessent call yen “undervalued.”',
    source: 'Japan Today',
  },
  {
    id: 28,
    slug: 'australia_asio',
    region: 'asia_pac',
    place: 'Australia',
    lead: 'ASIO warns of Hanukkah copycat risk',
    detail: 'Spy agency issues security alert before Hanukkah.',
    source: 'Guardian',
  },
  {
    id: 29,
    slug: 'philippines_icc',
    region: 'asia_pac',
    place: 'Philippines',
    lead: 'Ressa wraps Day 4 Duterte testimony',
    detail: 'Finishes cross-exam at The Hague ICC trial.',
    source: 'Inquirer',
  },
];

// 6 Verified 3 December 2026 Market Closes for Broadsheet Markets Close Strip
export const MARKET_ROWS: MarketRow[] = [
  { label: 'S&P 500', value: '7,406', delta: '+0.1%', direction: 'up', spark: [7375, 7388, 7380, 7395, 7401, 7406] },
  { label: 'KOSPI', value: '5,518', delta: '+3.2%', direction: 'up', spark: [5348, 5390, 5412, 5450, 5488, 5518] },
  { label: 'BTC', value: '$52.3K', delta: '−12%', direction: 'down', spark: [59200, 58400, 56900, 54800, 53100, 52300] },
  { label: 'GOLD', value: '$3,748', delta: '+2.2%', direction: 'up', spark: [3665, 3682, 3700, 3718, 3736, 3748] },
  { label: 'BRENT', value: '$92.94', delta: '−2.6%', direction: 'down', spark: [95.4, 95.1, 94.6, 94.1, 93.4, 92.94] },
  { label: 'USD/JPY', value: '160.6', delta: '4-mo low', direction: 'warn', spark: [158.9, 159.4, 160.1, 161.4, 160.9, 160.6] },
];
