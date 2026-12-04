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
    label: 'ECONOMY, FINANCE & SPORT',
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
  wiresLine: 'WIRES: REUTERS · AP · GUARDIAN · AL JAZEERA · WMO · NASA · UN · FIDE',
};

// 13 Bespoke Illustrated Editorial Stories spanning ALL 6 continents & 8 beats
export const HERO_STORIES: HeroStory[] = [
  {
    id: 1,
    slug: 'kyiv_mall',
    region: 'europe',
    place: 'KYIV, UKRAINE',
    beat: 'CONFLICT',
    headline: 'Russian strike hits Kyiv mall on day 3 of barrage',
    statBadge: '5 KILLED IN KYIV · OASIS MALL HIT 06:47 UTC',
    deck: 'A daytime strike tore into Obolon’s Oasis mall above Heroiv Dnipra metro (4 dead at mall; 5 in Kyiv), capping 3 days of raids after 24 died nationwide on 2 Dec.',
    source: 'Guardian / Kyiv Post',
    lat: 50.45,
    lon: 30.52,
    sceneId: 'kyiv_mall',
  },
  // ROW 2 (#2-#5)
  {
    id: 2,
    slug: 'kim_tianjin',
    region: 'east_asia_oceania',
    place: 'TIANJIN, CHINA',
    beat: 'DIPLOMACY',
    headline: 'Kim ends first formal DPRK state visit to China since 1982',
    deck: 'Tours Port of Tianjin with Wang Huning before departing by armored train after 4-day summit.',
    source: 'CNN / NK News',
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
    deck: 'NDRRMA ruling (3,292 Nepali, 623 foreigners from 19 nations) raises confirmed toll to 5,366.',
    source: 'AP / Nepali Times',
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
    deck: 'Pacific SSTs forecast +3.6–3.7°C above normal, shattering 2015–16 peak; ~100% into Mar 2027.',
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
    deck: 'Riyadh cites training error; Houthis claim strike as missile debris hits Riyadh’s Tawuniya Tower.',
    source: 'Al Jazeera / AP',
    lat: 24.71,
    lon: 46.68,
    sceneId: 'saudi_syria',
  },
  // ROW 3 (#6-#9)
  {
    id: 6,
    slug: 'bitcoin_quantum',
    region: 'global_sci_econ',
    place: 'NEW YORK / GLOBAL',
    beat: 'MARKETS & CYBER',
    headline: 'Bitcoin plunges ~12% to $52K on quantum fears',
    deck: 'Crypto cap drops below $2T with $1.8B+ liquidated while safe-haven Gold rallies >2% to $3,748.',
    source: 'Reuters / AP',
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
  {
    id: 9,
    slug: 'eu_meta',
    region: 'europe',
    place: 'BRUSSELS, EU',
    beat: 'TECH REGULATION',
    headline: 'EU charges Meta under DSA over AI & deepfake scam ads',
    deck: 'Commission cites billions of deceptive impressions; fines up to 6% of global annual turnover.',
    source: 'EC / Guardian',
    lat: 50.85,
    lon: 4.35,
    sceneId: 'eu_meta',
  },
  // ROW 4 (#10-#13) — Visual representation for Latin America, Africa, South Asia & SE Asia/Oceania!
  {
    id: 10,
    slug: 'venezuela_return',
    region: 'americas',
    place: 'CARACAS, VENEZUELA',
    beat: 'DEMOCRACY',
    headline: 'Edmundo González returns to Caracas after 27-mo. exile',
    deck: 'Opposition leader greeted by Machado & crowds; PDVSA inks $6.4B Orinoco U.S. oil pact.',
    source: 'AP / Guardian',
    lat: 10.48,
    lon: -66.9,
    sceneId: 'venezuela_return',
  },
  {
    id: 11,
    slug: 'ethiopia_presidency',
    region: 'mena_africa',
    place: 'ADDIS ABABA, ETHIOPIA',
    beat: 'GOVERNANCE',
    headline: 'Ethiopia Parliament approves 6-yr executive presidency',
    deck: 'Joint chambers pass constitutional reform merging PM & head-of-state roles from Apr 2027.',
    source: 'WashPost / ENA',
    lat: 9.03,
    lon: 38.74,
    sceneId: 'ethiopia_presidency',
  },
  {
    id: 12,
    slug: 'india_parliament',
    region: 'south_se_asia',
    place: 'NEW DELHI, INDIA',
    beat: 'PARLIAMENT',
    headline: 'India Parliament expands Lok Sabha to 850 seats',
    deck: 'Rajya Sabha clears 132nd Amendment 177–65; activates 33% women’s quota for 2029 polls.',
    source: 'The Hindu / NDTV',
    lat: 28.61,
    lon: 77.21,
    sceneId: 'india_parliament',
  },
  {
    id: 13,
    slug: 'indonesia_papua',
    region: 'east_asia_oceania',
    place: 'JAYAPURA, INDONESIA',
    beat: 'UNREST',
    headline: 'Papua unrest death toll reaches 38 amid riots',
    deck: 'Amnesty tallies deadly Dec 1–3 clashes across Indonesian Papua; U.S. & UK issue alerts.',
    source: 'Amnesty / AJ',
    lat: -2.54,
    lon: 140.72,
    sceneId: 'indonesia_papua',
  },
];

// 18 Crisp Regional Wire Briefs (#14-#31, 6 blocks x 3 briefs) — 13px bold headline + 10.6px single-line detail
export const WIRE_BRIEFS: WireBrief[] = [
  // EUROPE & UK (#14-#16)
  {
    id: 14,
    slug: 'france_denmark_nuke',
    region: 'europe',
    place: 'France',
    lead: 'Paris & Denmark sign nuclear pact',
    detail: 'Macron & Frederiksen ink deterrence declaration.',
    source: 'Élysée / EU Today',
    lat: 47.2,
    lon: 2.1,
  },
  {
    id: 15,
    slug: 'eu_visas',
    region: 'europe',
    place: 'EU',
    lead: 'Russian Schengen visas cut to minimum',
    detail: '8-step curb limits visas & bars ex-combatants.',
    source: 'EC',
    lat: 52.52,
    lon: 13.4,
  },
  {
    id: 16,
    slug: 'spain_coalition',
    region: 'europe',
    place: 'Spain',
    lead: 'PP & Vox open formal coalition talks',
    detail: 'Feijóo & Abascal form team after Nov 29 vote.',
    source: 'Guardian',
    lat: 40.42,
    lon: -3.7,
  },

  // MIDDLE EAST & AFRICA (#17-#19)
  {
    id: 17,
    slug: 'gaza_isf',
    region: 'mena_africa',
    place: 'Gaza',
    lead: '500-troop Rafah force set in 60 days',
    detail: 'U.S. Gen. Jeffers briefs Morocco/Kosovo/Albania.',
    source: 'PBS',
    lat: 31.3,
    lon: 34.25,
  },
  {
    id: 18,
    slug: 'hormuz_mine',
    region: 'mena_africa',
    place: 'Hormuz',
    lead: 'Iran tanker mine claim disputed',
    detail: 'IRGC cites sea mine; U.S. CENTCOM finds no hit.',
    source: 'CBS',
    lat: 26.57,
    lon: 56.25,
  },
  {
    id: 19,
    slug: 'sudan_darfur',
    region: 'mena_africa',
    place: 'Sudan',
    lead: 'Drone hits CARE & UN Darfur aid hub',
    detail: 'Nyala guesthouse damaged; no injuries; UN condemns.',
    source: 'UN',
    lat: 12.05,
    lon: 24.88,
  },

  // THE AMERICAS (#20-#22)
  {
    id: 20,
    slug: 'us_baaja',
    region: 'americas',
    place: 'U.S.',
    lead: 'Trump signs BAAJA permitting law',
    detail: 'Fast-tracks energy & data centers (249–176; 62–33).',
    source: 'CBS',
    lat: 32.8,
    lon: -96.8,
  },
  {
    id: 21,
    slug: 'canada_carney',
    region: 'americas',
    place: 'Canada',
    lead: 'Carney unveils 2050 net-zero pivot',
    detail: 'Concedes 2030 miss; doubles power share to 40%.',
    source: 'AP',
    lat: 45.42,
    lon: -75.7,
  },
  {
    id: 22,
    slug: 'haiti_raid',
    region: 'americas',
    place: 'Haiti',
    lead: 'Joint forces retake Carrefour sites',
    detail: 'Police & Salvadoran troops seize plant & base.',
    source: 'WashPost',
    lat: 18.53,
    lon: -72.4,
  },

  // ASIA-PACIFIC & OCEANIA (#23-#25)
  {
    id: 23,
    slug: 'sk_court',
    region: 'east_asia_oceania',
    place: 'S. Korea',
    lead: 'Ex-first lady 5-yr prison term upheld',
    detail: 'Top court upholds bribery term (9 yrs combined).',
    source: 'K. Herald',
    lat: 37.57,
    lon: 126.98,
  },
  {
    id: 24,
    slug: 'japan_yen',
    region: 'east_asia_oceania',
    place: 'Japan',
    lead: 'U.S.–Japan hold yen talks past 160',
    detail: 'Katayama & Bessent call yen “undervalued.”',
    source: 'J. Today',
    lat: 35.68,
    lon: 139.69,
  },
  {
    id: 25,
    slug: 'australia_asio',
    region: 'east_asia_oceania',
    place: 'Australia',
    lead: 'ASIO warns of Hanukkah attack risk',
    detail: 'Spy chief cites “probable” copycat threat.',
    source: 'Guardian',
    lat: -33.87,
    lon: 151.21,
  },

  // SOUTH & SE ASIA (#26-#28)
  {
    id: 26,
    slug: 'bangladesh_hasina',
    region: 'south_se_asia',
    place: 'Bangladesh',
    lead: 'Hasina drops Dec 16 return date',
    detail: 'Exiled ex-PM cites sabotage fears; eyes Dec 31.',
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
    detail: 'Bangkok probes hack of PM & Consular systems.',
    source: 'Nation TH',
    lat: 13.76,
    lon: 100.5,
  },
  {
    id: 28,
    slug: 'philippines_icc',
    region: 'south_se_asia',
    place: 'Philippines',
    lead: 'Maria Ressa testifies at Duterte trial',
    detail: 'Nobel laureate ends Day 4 ICC cross-exam.',
    source: 'Inquirer',
    lat: 14.6,
    lon: 120.98,
  },

  // ECONOMY, FINANCE & SPORT (#29-#31)
  {
    id: 29,
    slug: 'us_claims',
    region: 'global_sci_econ',
    place: 'U.S. Jobs',
    lead: 'Jobless claims hit 1969 low (181K)',
    detail: 'Filings fall 10,000; Dollar Index holds 105.01.',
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
    detail: 'Record 7-day liquidity ($202B) amid QE unwind.',
    source: 'Reuters',
    lat: 52.2,
    lon: -2.2,
  },
  {
    id: 31,
    slug: 'chess_geneva',
    region: 'global_sci_econ',
    place: 'Chess',
    lead: 'Sindarov leads World Chess 5–3',
    detail: 'Draws Game 8 vs Gukesh in 41 moves in Geneva.',
    source: 'FIDE',
    lat: 45.6,
    lon: 6.4,
  },
];

// Full-width 6-ticker verified 3 December 2026 Markets Tape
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
    note: 'AI chips',
    spark: [5348, 5390, 5412, 5450, 5488, 5518],
  },
  {
    label: 'BTC',
    value: '$52.3K',
    delta: '-12%',
    direction: 'down',
    note: 'Quantum',
    spark: [59200, 58400, 56900, 54800, 53100, 52300],
  },
  {
    label: 'GOLD',
    value: '$3,748',
    delta: '+2.2%',
    direction: 'up',
    note: 'Safe haven',
    spark: [3665, 3682, 3700, 3718, 3736, 3748],
  },
  {
    label: 'BRENT',
    value: '$92.94',
    delta: '-2.6%',
    direction: 'down',
    note: 'US stocks',
    spark: [95.4, 95.1, 94.6, 94.1, 93.4, 92.94],
  },
  {
    label: 'USD/JPY',
    value: '160.6',
    delta: '4-mo low',
    direction: 'warn',
    note: 'FX talks',
    spark: [158.9, 159.4, 160.1, 161.4, 160.9, 160.6],
  },
];

// Strictly verified UTC times ONLY where sourced (06:47, 13:30, 20:14); every badge maps 1-to-1 to its exact story!
export const TIMELINE_ITEMS: TimelineItem[] = [
  { tag: 'ASIA MORNING', isExactUtc: false, storySlug: 'kim_tianjin', region: 'east_asia_oceania', text: 'Kim wraps Tianjin port tour' },
  { tag: '06:47 UTC', isExactUtc: true, storySlug: 'kyiv_mall', region: 'europe', text: 'Kyiv barrage: 5 dead, mall hit' },
  { tag: 'SOUTH ASIA', isExactUtc: false, storySlug: 'nepal_floods', region: 'south_se_asia', text: 'Nepal declares 3,915 dead' },
  { tag: '13:30 UTC', isExactUtc: true, storySlug: 'us_claims', region: 'global_sci_econ', text: 'U.S. claims fall to 181K' },
  { tag: 'AMERICAS', isExactUtc: false, storySlug: 'venezuela_return', region: 'americas', text: 'González returns to Caracas' },
  { tag: '20:14 UTC', isExactUtc: true, storySlug: 'europa_clipper', region: 'global_sci_econ', text: 'NASA Europa Clipper flyby' },
];
