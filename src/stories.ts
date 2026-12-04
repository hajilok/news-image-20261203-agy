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
  tag: string;
  isExactUtc: boolean;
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
    statBadge: '5 KILLED IN KYIV · MALL HIT 06:47 UTC',
    deck: 'A daytime strike tore into Obolon’s Oasis mall above Heroiv Dnipra metro (4 dead at mall; 5 in Kyiv), capping 3 days of raids after 24 were killed nationwide on 2 Dec.',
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

// Each wire brief has a crisp 13px headline line + single 11px detail line (~55-62 chars) for 300px readability.
export const WIRE_BRIEFS: WireBrief[] = [
  // EUROPE & UK (#9-#12)
  {
    id: 9,
    slug: 'eu_meta',
    region: 'europe',
    place: 'EU',
    lead: 'Meta charged under DSA over scam ads',
    detail: 'Preliminary breach cited; fines up to 6% global turnover.',
    source: 'EC',
    lat: 50.85,
    lon: 4.35,
  },
  {
    id: 10,
    slug: 'eu_visas',
    region: 'europe',
    place: 'EU',
    lead: 'Russian Schengen visas cut to minimum',
    detail: '8-step council curb limits visas & bars ex-combatants.',
    source: 'EC',
    lat: 52.52,
    lon: 13.4,
  },
  {
    id: 11,
    slug: 'russia_envoys',
    region: 'europe',
    place: 'Russia',
    lead: 'UK & French envoys summoned in Moscow',
    detail: 'Cites disputed leader call; London & Paris slam forgery.',
    source: 'Guardian',
    lat: 55.75,
    lon: 37.62,
  },
  {
    id: 12,
    slug: 'spain_coalition',
    region: 'europe',
    place: 'Spain',
    lead: 'PP & Vox open formal coalition talks',
    detail: 'Feijóo & Abascal form pact team after Nov 29 vote.',
    source: 'Guardian',
    lat: 40.42,
    lon: -3.7,
  },

  // MIDDLE EAST & AFRICA (#13-#16)
  {
    id: 13,
    slug: 'gaza_isf',
    region: 'mena_africa',
    place: 'Gaza',
    lead: '500-troop Rafah force set within 60 days',
    detail: 'U.S. Gen. Jeffers briefs Morocco, Kosovo & Albania plan.',
    source: 'PBS',
    lat: 31.3,
    lon: 34.25,
  },
  {
    id: 14,
    slug: 'hormuz_mine',
    region: 'mena_africa',
    place: 'Hormuz',
    lead: 'Iran tanker mine claim disputed by U.S.',
    detail: 'IRGC alleges sea-mine hit; CENTCOM finds no strike.',
    source: 'CBS',
    lat: 26.57,
    lon: 56.25,
  },
  {
    id: 15,
    slug: 'ethiopia_presidency',
    region: 'mena_africa',
    place: 'Ethiopia',
    lead: 'Parliament approves executive presidency',
    detail: 'Constitutional reform creates 6-yr office from Apr 2027.',
    source: 'WashPost',
    lat: 9.03,
    lon: 38.74,
  },
  {
    id: 16,
    slug: 'sudan_darfur',
    region: 'mena_africa',
    place: 'Sudan',
    lead: 'Drone strikes CARE & UN Darfur aid hub',
    detail: 'Nyala guesthouse damaged; no injuries; UN condemns.',
    source: 'UN',
    lat: 12.05,
    lon: 24.88,
  },

  // THE AMERICAS (#17-#20)
  {
    id: 17,
    slug: 'us_baaja',
    region: 'americas',
    place: 'U.S.',
    lead: 'Trump signs BAAJA energy permitting law',
    detail: 'Fast-tracks grid & data centers (249–176 / 62–33 votes).',
    source: 'CBS',
    lat: 32.8,
    lon: -96.8,
  },
  {
    id: 18,
    slug: 'canada_carney',
    region: 'americas',
    place: 'Canada',
    lead: 'Carney unveils 2050 net-zero pivot',
    detail: 'Concedes 2030 miss; plan doubles power share to 40%.',
    source: 'AP',
    lat: 45.42,
    lon: -75.7,
  },
  {
    id: 19,
    slug: 'haiti_raid',
    region: 'americas',
    place: 'Haiti',
    lead: 'Joint forces retake Carrefour sites',
    detail: 'Police & Salvadoran troops seize power plant & base.',
    source: 'WashPost',
    lat: 18.53,
    lon: -72.4,
  },
  {
    id: 20,
    slug: 'venezuela_oil',
    region: 'americas',
    place: 'Venezuela',
    lead: 'González leaves exile; $6.4B oil deal',
    detail: 'Exits Spain as PDVSA signs Orinoco U.S. oil pact.',
    source: 'Al Jazeera',
    lat: 10.48,
    lon: -66.9,
  },

  // ASIA-PACIFIC & OCEANIA (#21-#24)
  {
    id: 21,
    slug: 'sk_court',
    region: 'east_asia_oceania',
    place: 'S. Korea',
    lead: 'Ex-first lady 5-yr prison term upheld',
    detail: 'Top court finalizes Kim Keon Hee bribery term (9 yrs).',
    source: 'K. Herald',
    lat: 37.57,
    lon: 126.98,
  },
  {
    id: 22,
    slug: 'japan_yen',
    region: 'east_asia_oceania',
    place: 'Japan',
    lead: 'U.S.–Japan hold yen talks past 160/USD',
    detail: 'Katayama & Bessent call yen “undervalued” at 4-mo low.',
    source: 'Japan Today',
    lat: 35.68,
    lon: 139.69,
  },
  {
    id: 23,
    slug: 'indonesia_papua',
    region: 'east_asia_oceania',
    place: 'Indonesia',
    lead: 'Papua unrest death toll reaches 38',
    detail: 'Amnesty tallies clashes in Jayapura; U.S./UK warn.',
    source: 'Amnesty',
    lat: -2.54,
    lon: 140.72,
  },
  {
    id: 24,
    slug: 'australia_asio',
    region: 'east_asia_oceania',
    place: 'Australia',
    lead: 'ASIO warns of Hanukkah copycat risk',
    detail: 'Spy agency cites “probable” threat near Bondi date.',
    source: 'Guardian',
    lat: -33.87,
    lon: 151.21,
  },

  // SOUTH & SE ASIA (#25-#28)
  {
    id: 25,
    slug: 'india_parliament',
    region: 'south_se_asia',
    place: 'India',
    lead: 'Parliament expands Lok Sabha to 850',
    detail: '132nd Amendment clears 177–65; enables 33% quota.',
    source: 'The Hindu',
    lat: 28.61,
    lon: 77.21,
  },
  {
    id: 26,
    slug: 'bangladesh_hasina',
    region: 'south_se_asia',
    place: 'Bangladesh',
    lead: 'Hasina drops public Dec 16 return date',
    detail: 'Exiled ex-PM cites sabotage fears; still eyes Dec 31.',
    source: 'Reuters',
    lat: 23.81,
    lon: 90.41,
  },
  {
    id: 27,
    slug: 'thailand_cyber',
    region: 'south_se_asia',
    place: 'Thailand',
    lead: 'Cyberattack breaches PM’s Office',
    detail: 'Bangkok probes hack of PM & Consular Affairs data.',
    source: 'Nation TH',
    lat: 13.76,
    lon: 100.5,
  },
  {
    id: 28,
    slug: 'philippines_icc',
    region: 'south_se_asia',
    place: 'Philippines',
    lead: 'Maria Ressa testifies in Duterte trial',
    detail: 'Nobel laureate ends Day 4 ICC testimony in The Hague.',
    source: 'Inquirer',
    lat: 14.6,
    lon: 120.98,
  },

  // ECONOMY, SPACE & SPORT (#29-#32)
  {
    id: 29,
    slug: 'us_claims',
    region: 'global_sci_econ',
    place: 'U.S. Jobs',
    lead: 'Jobless claims fall to 1969 low (181K)',
    detail: 'Filings drop 10,000; Dollar Index holds near 105.01.',
    source: 'Reuters',
    lat: 43.0,
    lon: -94.5,
  },
  {
    id: 30,
    slug: 'uk_boe',
    region: 'global_sci_econ',
    place: 'UK / BoE',
    lead: 'Bank of England allots £154.2B repo',
    detail: 'Record 7-day liquidity ($202B) amid QE bond unwind.',
    source: 'Reuters',
    lat: 51.51,
    lon: -0.13,
  },
  {
    id: 31,
    slug: 'amazon_blueorigin',
    region: 'global_sci_econ',
    place: 'Space Biz',
    lead: 'Amazon books 120 New Glenn flights',
    detail: 'Blue Origin debuts 9x4 heavy rocket for 5,000+ sats.',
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
    detail: 'Draws Game 8 vs Gukesh in 40 moves in Geneva.',
    source: 'FIDE',
    lat: 46.2,
    lon: 6.14,
  },
];

// 4 high-impact verified market rows at crisp 11-12px typography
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
];

// Strictly verified UTC times ONLY where sourced (06:47, 13:30, 20:14); honest day-phase labels elsewhere
export const TIMELINE_ITEMS: TimelineItem[] = [
  { tag: 'ASIA MORNING', isExactUtc: false, storySlug: 'kim_tianjin', region: 'east_asia_oceania', text: 'Kim wraps Tianjin; yen >160' },
  { tag: '06:47 UTC', isExactUtc: true, storySlug: 'kyiv_mall', region: 'europe', text: 'Kyiv mall struck (5 dead)' },
  { tag: 'SOUTH ASIA / EU', isExactUtc: false, storySlug: 'nepal_floods', region: 'south_se_asia', text: 'Nepal 3,915 dead; EU Meta' },
  { tag: '13:30 UTC', isExactUtc: true, storySlug: 'us_claims', region: 'global_sci_econ', text: 'U.S. claims fall to 181K' },
  { tag: 'AMERICAS / GLOBAL', isExactUtc: false, storySlug: 'nvidia_senate', region: 'americas', text: 'Nvidia Senate; BTC -12%' },
  { tag: '20:14 UTC', isExactUtc: true, storySlug: 'europa_clipper', region: 'global_sci_econ', text: 'NASA Europa Clipper flyby' },
];
