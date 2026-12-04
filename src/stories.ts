export type RegionKey =
  | 'europe'
  | 'mena_africa'
  | 'americas'
  | 'east_asia_oceania'
  | 'south_se_asia'
  | 'global_sci_econ';

export interface RegionStyle {
  key: RegionKey;
  label: string;
  shortLabel: string;
  color: string;
  softBg: string;
  border: string;
}

export const REGION_STYLES: Record<RegionKey, RegionStyle> = {
  europe: {
    key: 'europe',
    label: 'EUROPE & UK',
    shortLabel: 'EUROPE',
    color: '#B91C1C',
    softBg: '#FEF2F2',
    border: '#F5B8B8',
  },
  east_asia_oceania: {
    key: 'east_asia_oceania',
    label: 'ASIA-PACIFIC & OCEANIA',
    shortLabel: 'ASIA-PAC',
    color: '#1D4ED8',
    softBg: '#EFF6FF',
    border: '#B5D1FA',
  },
  south_se_asia: {
    key: 'south_se_asia',
    label: 'SOUTH & SE ASIA',
    shortLabel: 'S/SE ASIA',
    color: '#7E22CE',
    softBg: '#FAF5FF',
    border: '#DCBAFA',
  },
  mena_africa: {
    key: 'mena_africa',
    label: 'MIDDLE EAST & AFRICA',
    shortLabel: 'MENA & AFRICA',
    color: '#C2410C',
    softBg: '#FFF7ED',
    border: '#F7C9A0',
  },
  americas: {
    key: 'americas',
    label: 'THE AMERICAS',
    shortLabel: 'AMERICAS',
    color: '#047857',
    softBg: '#ECFDF5',
    border: '#9BE7C7',
  },
  global_sci_econ: {
    key: 'global_sci_econ',
    label: 'ECONOMY, SPACE & SPORT',
    shortLabel: 'WORLD / SCI',
    color: '#0F766E',
    softBg: '#F0FDFA',
    border: '#90E5DC',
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
}

export interface WireBrief {
  id: number;
  slug: string;
  region: RegionKey;
  place: string;
  lead: string;
  detail: string;
  source: string;
  lat: number;
  lon: number;
}

export interface MarketRow {
  label: string;
  value: string;
  delta: string;
  direction: 'up' | 'down' | 'warn' | 'flat';
  note: string;
  spark: number[];
}

export interface TimelineItem {
  utc: string;
  storySlug: string;
  region: RegionKey;
  text: string;
}

export const EDITION_META = {
  eyebrow: 'THE WORLD IN ONE DAY',
  dateHeadline: 'THURSDAY, 3 DECEMBER 2026',
  windowLine: '00:00–23:59 UTC · REPORTED 3 DEC 2026',
  wiresLine: 'PRIMARY WIRES: REUTERS · AP · GUARDIAN · AL JAZEERA · WMO · NASA · UN · FIDE',
};

export const HERO_STORIES: HeroStory[] = [
  {
    id: 1,
    slug: 'kyiv_mall',
    region: 'europe',
    place: 'KYIV, UKRAINE',
    beat: 'CONFLICT',
    headline: 'Russian strike hits Kyiv mall on day 3 of barrage',
    statBadge: '4 KILLED · 12+ WOUNDED · 06:47 UTC',
    deck: 'A daytime strike breached Obolon’s Oasis shopping mall above Heroiv Dnipra metro minutes after an all-clear, capping three straight days of attacks on Kyiv.',
    source: 'Guardian / Kyiv Post',
    lat: 50.45,
    lon: 30.52,
    sceneId: 'kyiv_mall',
  },
  {
    id: 2,
    slug: 'kim_tianjin',
    region: 'east_asia_oceania',
    place: 'TIANJIN, CHINA',
    beat: 'DIPLOMACY',
    headline: 'Kim ends first formal DPRK state visit to China since 1982',
    deck: 'Tours Port of Tianjin with Wang Huning before departing by armored train after 4-day summit.',
    source: 'Guardian / NK News',
    lat: 39.13,
    lon: 117.2,
    sceneId: 'kim_tianjin',
  },
  {
    id: 3,
    slug: 'nepal_floods',
    region: 'south_se_asia',
    place: 'KATHMANDU, NEPAL',
    beat: 'DISASTER',
    headline: 'Nepal declares 3,915 missing in Aug glacial floods dead',
    deck: 'NDRRMA ruling (3,292 Nepali, 623 foreign) lifts confirmed Himalayan disaster toll past 5,300.',
    source: 'CNA / Everest Chr.',
    lat: 27.71,
    lon: 85.32,
    sceneId: 'nepal_floods',
  },
  {
    id: 4,
    slug: 'wmo_elnino',
    region: 'global_sci_econ',
    place: 'GENEVA / PACIFIC',
    beat: 'CLIMATE',
    headline: 'WMO warns of strongest El Niño since records began in 1950',
    deck: 'Equatorial Pacific SSTs forecast +3.6–3.7°C above normal; near-100% persistence into Mar 2027.',
    source: 'WMO / UN News',
    lat: 0.0,
    lon: -125.0,
    sceneId: 'wmo_elnino',
  },
  {
    id: 5,
    slug: 'saudi_syria',
    region: 'mena_africa',
    place: 'RIYADH / SAUDI ARABIA',
    beat: 'SECURITY',
    headline: 'Syrian navy chief & 3 officers killed at Saudi base',
    deck: 'Riyadh cites training error; Houthis claim strike as intercepted debris hits Riyadh’s Tawuniya Tower.',
    source: 'Al Jazeera / AP',
    lat: 24.71,
    lon: 46.68,
    sceneId: 'saudi_syria',
  },
  {
    id: 6,
    slug: 'bitcoin_quantum',
    region: 'global_sci_econ',
    place: 'NEW YORK / GLOBAL',
    beat: 'CYBER & MARKETS',
    headline: 'Bitcoin drops ~12% to $52K on quantum alerts',
    deck: 'NSA, CISA, NY DFS & Big Tech urge post-quantum shift, sparking $1.8B+ crypto liquidations.',
    source: 'Reuters / NY DFS',
    lat: 40.71,
    lon: -74.01,
    sceneId: 'bitcoin_quantum',
  },
  {
    id: 7,
    slug: 'nvidia_senate',
    region: 'americas',
    place: 'WASHINGTON, D.C.',
    beat: 'AI & CONGRESS',
    headline: 'Nvidia CEO grilled 3 hours by U.S. Senate on China chips',
    deck: 'Jensen Huang pressed on AI chip diversion, export controls & disclosures at Banking hearing.',
    source: 'U.S. Senate / WP',
    lat: 38.9,
    lon: -77.04,
    sceneId: 'nvidia_senate',
  },
  {
    id: 8,
    slug: 'europa_clipper',
    region: 'global_sci_econ',
    place: 'ATLANTIC / SPACE',
    beat: 'SPACE',
    headline: 'NASA Europa Clipper slingshots past Earth at 20:14 UTC',
    deck: 'Probe flies ~3,200 km over Atlantic, testing all 9 science instruments for Apr 2030 Jupiter arrival.',
    source: 'NASA / Space.com',
    lat: 16.0,
    lon: -32.0,
    sceneId: 'europa_clipper',
  },
];

// Every wire brief is tuned for exact 2-line fit with zero clipping and airtight 3 Dec 2026 factual precision.
export const WIRE_BRIEFS: WireBrief[] = [
  // EUROPE & UK (#9-#12)
  {
    id: 9,
    slug: 'eu_meta',
    region: 'europe',
    place: 'EU',
    lead: 'Meta charged under DSA',
    detail: 'Preliminary breach cited over scam & deepfake ads; fines up to 6% turnover.',
    source: 'EC / Guardian',
    lat: 50.85,
    lon: 4.35,
  },
  {
    id: 10,
    slug: 'eu_visas',
    region: 'europe',
    place: 'EU',
    lead: 'Schengen visa clampdown',
    detail: '8-step package cuts Russian tourist visas to minimum & bars ex-combatants.',
    source: 'EC / Kyiv Ind.',
    lat: 52.52,
    lon: 13.4,
  },
  {
    id: 11,
    slug: 'russia_envoys',
    region: 'europe',
    place: 'Russia',
    lead: 'UK & French envoys summoned',
    detail: 'Moscow cites disputed call transcript; London & Paris slam “crude forgery.”',
    source: 'Guardian / AA',
    lat: 55.75,
    lon: 37.62,
  },
  {
    id: 12,
    slug: 'spain_coalition',
    region: 'europe',
    place: 'Spain',
    lead: 'PP & Vox open pact talks',
    detail: 'Feijóo & Abascal form coalition team after Nov 29 vote, eyeing Jan investiture.',
    source: 'Guardian / ST',
    lat: 40.42,
    lon: -3.7,
  },

  // MIDDLE EAST & AFRICA (#13-#16)
  {
    id: 13,
    slug: 'gaza_isf',
    region: 'mena_africa',
    place: 'Gaza',
    lead: '500-troop Rafah force planned',
    detail: 'U.S. Gen. Jeffers briefs 60-day Morocco/Kosovo/Albania mission amid floods.',
    source: 'PBS / ToI',
    lat: 31.3,
    lon: 34.25,
  },
  {
    id: 14,
    slug: 'hormuz_mine',
    region: 'mena_africa',
    place: 'Hormuz',
    lead: 'Tanker mine claim disputed',
    detail: 'Iran’s IRGC says oil tanker struck naval mine; U.S. CENTCOM reports no strike.',
    source: 'CBS / Just Sec.',
    lat: 26.57,
    lon: 56.25,
  },
  {
    id: 15,
    slug: 'ethiopia_presidency',
    region: 'mena_africa',
    place: 'Ethiopia',
    lead: 'Executive presidency passed',
    detail: 'Joint parliament approves constitutional reform for 6-yr office from Apr 2027.',
    source: 'WashPost / ENA',
    lat: 9.03,
    lon: 38.74,
  },
  {
    id: 16,
    slug: 'sudan_darfur',
    region: 'mena_africa',
    place: 'Sudan',
    lead: 'Drone hits Darfur aid hub',
    detail: 'Strike damages marked CARE & UN guesthouse in Nyala; no injuries; UN condemns.',
    source: 'UN / CARE',
    lat: 12.05,
    lon: 24.88,
  },

  // THE AMERICAS (#17-#20)
  {
    id: 17,
    slug: 'us_baaja',
    region: 'americas',
    place: 'U.S.',
    lead: 'Trump signs BAAJA law',
    detail: 'Fast-tracks energy, grid & data-center permits after 249–176 & 62–33 votes.',
    source: 'White House',
    lat: 32.8,
    lon: -96.8,
  },
  {
    id: 18,
    slug: 'canada_carney',
    region: 'americas',
    place: 'Canada',
    lead: 'Carney sets 2050 energy pivot',
    detail: 'Concedes 2030 climate miss; “triple-double” plan lifts power share to 40%.',
    source: 'AP / CBC',
    lat: 45.42,
    lon: -75.7,
  },
  {
    id: 19,
    slug: 'haiti_raid',
    region: 'americas',
    place: 'Haiti',
    lead: 'Forces retake Carrefour sites',
    detail: 'Haitian police & Salvadoran troops seize power plant & naval base from gangs.',
    source: 'WashPost / ST',
    lat: 18.53,
    lon: -72.4,
  },
  {
    id: 20,
    slug: 'venezuela_oil',
    region: 'americas',
    place: 'Venezuela',
    lead: 'González exits exile; $6.4B oil',
    detail: 'Opposition leader leaves Spain as PDVSA signs $6.4B Orinoco U.S. oil pact.',
    source: 'Al Jazeera / WP',
    lat: 10.48,
    lon: -66.9,
  },

  // ASIA-PACIFIC & OCEANIA (#21-#24)
  {
    id: 21,
    slug: 'sk_court',
    region: 'east_asia_oceania',
    place: 'S. Korea',
    lead: 'Ex-first lady term upheld',
    detail: 'Supreme Court finalizes 5-yr bribery term for Kim Keon Hee (9 yrs combined).',
    source: 'Korea Herald',
    lat: 37.57,
    lon: 126.98,
  },
  {
    id: 22,
    slug: 'japan_yen',
    region: 'east_asia_oceania',
    place: 'Japan',
    lead: 'Yen talks past 160/USD',
    detail: 'Katayama & Bessent hold call, agreeing yen is “undervalued” at 4-mo low.',
    source: 'Japan Today',
    lat: 35.68,
    lon: 139.69,
  },
  {
    id: 23,
    slug: 'indonesia_papua',
    region: 'east_asia_oceania',
    place: 'Indonesia',
    lead: 'Papua unrest toll hits 38',
    detail: 'Amnesty cites 38+ dead across Jayapura & Paniai; U.S. & UK issue alerts.',
    source: 'Amnesty / AJ',
    lat: -2.54,
    lon: 140.72,
  },
  {
    id: 24,
    slug: 'australia_asio',
    region: 'east_asia_oceania',
    place: 'Australia',
    lead: 'ASIO Hanukkah threat alert',
    detail: 'Spy agency warns copycat attacks are “probable” ahead of Bondi anniversary.',
    source: 'Guardian / AAP',
    lat: -33.87,
    lon: 151.21,
  },

  // SOUTH & SE ASIA (#25-#28)
  {
    id: 25,
    slug: 'india_parliament',
    region: 'south_se_asia',
    place: 'India',
    lead: 'Parliament expands to 850 seats',
    detail: 'Rajya Sabha clears 132nd Amendment (177–65), enabling 33% women’s quota.',
    source: 'The Hindu',
    lat: 28.61,
    lon: 77.21,
  },
  {
    id: 26,
    slug: 'bangladesh_hasina',
    region: 'south_se_asia',
    place: 'Bangladesh',
    lead: 'Hasina hides return date',
    detail: 'Exiled ex-PM drops public Dec 16 return citing sabotage fears; eyes Dec 31.',
    source: 'Reuters',
    lat: 23.81,
    lon: 90.41,
  },
  {
    id: 27,
    slug: 'thailand_cyber',
    region: 'south_se_asia',
    place: 'Thailand',
    lead: 'PM’s Office cyberattack hit',
    detail: 'Bangkok orders urgent probe after breach hits PM’s Office & Consular data.',
    source: 'Nation TH',
    lat: 13.76,
    lon: 100.5,
  },
  {
    id: 28,
    slug: 'philippines_icc',
    region: 'south_se_asia',
    place: 'Philippines',
    lead: 'Ressa testifies at Duterte trial',
    detail: 'Nobel laureate finishes Day 4 ICC testimony in The Hague on drug-war claims.',
    source: 'Inquirer / JT',
    lat: 14.6,
    lon: 120.98,
  },

  // ECONOMY, SPACE & SPORT (#29-#32)
  {
    id: 29,
    slug: 'us_claims',
    region: 'global_sci_econ',
    place: 'U.S. Jobs',
    lead: 'Claims hit 1969 low of 181K',
    detail: 'Weekly filings drop 10,000, fueling Fed hike bets & lifting DXY to 105.01.',
    source: 'Reuters / DOL',
    lat: 43.0,
    lon: -94.5,
  },
  {
    id: 30,
    slug: 'uk_boe',
    region: 'global_sci_econ',
    place: 'UK / BoE',
    lead: 'Record £154.2B weekly repo',
    detail: 'Bank of England allots record 7-day liquidity ($202B) amid QE bond unwind.',
    source: 'Reuters',
    lat: 51.51,
    lon: -0.13,
  },
  {
    id: 31,
    slug: 'amazon_blueorigin',
    region: 'global_sci_econ',
    place: 'Space Biz',
    lead: 'Amazon books 120 New Glenn',
    detail: 'Blue Origin deal debuts 9x4 heavy rocket (6.4M lb thrust) for 5,000+ satellites.',
    source: 'Blue Origin',
    lat: 28.57,
    lon: -80.65,
  },
  {
    id: 32,
    slug: 'chess_geneva',
    region: 'global_sci_econ',
    place: 'Chess',
    lead: 'Sindarov leads World Chess 4½–3½',
    detail: 'Challenger draws Game 8 vs Gukesh in 40 moves in Geneva.',
    source: 'FIDE / Guardian',
    lat: 46.2,
    lon: 6.14,
  },
];

export const MARKET_ROWS: MarketRow[] = [
  {
    label: 'S&P 500',
    value: '7,406',
    delta: '+0.1%',
    direction: 'up',
    note: 'Nasdaq +0.3%',
    spark: [7375, 7388, 7380, 7395, 7401, 7406],
  },
  {
    label: 'KOSPI',
    value: '5,518',
    delta: '+3.17%',
    direction: 'up',
    note: 'AI chip surge',
    spark: [5348, 5390, 5412, 5450, 5488, 5518],
  },
  {
    label: 'Bitcoin',
    value: '$52.0K',
    delta: '-12%',
    direction: 'down',
    note: 'Quantum alert',
    spark: [59200, 58400, 56900, 54800, 53100, 52000],
  },
  {
    label: 'Brent Oil',
    value: '$92.94',
    delta: '-$2.39',
    direction: 'down',
    note: 'US stock build',
    spark: [95.4, 95.1, 94.6, 94.1, 93.4, 92.94],
  },
  {
    label: 'USD / JPY',
    value: '160.6',
    delta: '4-mo low',
    direction: 'warn',
    note: 'FX talks held',
    spark: [158.9, 159.4, 160.1, 161.4, 160.9, 160.6],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  { utc: '01:00–05:00', storySlug: 'kim_tianjin', region: 'east_asia_oceania', text: 'Kim tours Tianjin; yen >160' },
  { utc: '06:47 UTC', storySlug: 'kyiv_mall', region: 'europe', text: 'Kyiv mall struck (4 killed)' },
  { utc: '09:00–11:30', storySlug: 'nepal_floods', region: 'south_se_asia', text: 'Nepal 3,915 dead; EU Meta' },
  { utc: '13:30 UTC', storySlug: 'us_claims', region: 'global_sci_econ', text: 'Claims 181K; WMO El Niño' },
  { utc: '15:00–18:00', storySlug: 'nvidia_senate', region: 'americas', text: 'Nvidia Senate; BTC -12%' },
  { utc: '20:14 UTC', storySlug: 'europa_clipper', region: 'global_sci_econ', text: 'Europa flyby; Chess draw' },
];
