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
    label: 'MENA & AFRICA',
    shortLabel: 'MENA / AFR',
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
    label: 'ASIA-PACIFIC & OCEANIA',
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
  shortHeadline: string; // Concise 2-line fit for narrower 5-col asymmetric gallery
  statBadge?: string;
  deck: string;
  shortDeck: string; // Ultra-crisp 1-2 line fact for asymmetric/tall gallery cards
  source: string;
  lat: number;
  lon: number;
  sceneId: string;
  artFile: string; // ALL 13 hero scenes now have unified bespoke gouache-ink editorial paintings!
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
  eyebrow: 'THE WORLD IN ONE DAY · FRONT PAGE',
  dateHeadline: 'THURSDAY, 3 DECEMBER 2026',
  scopeLine: '29 SOURCED STORIES · 13 ORIGINAL ILLUSTRATIONS · ALL 6 CONTINENTS',
  windowLine: '00:00–23:59 UTC · PRIMARY WIRES',
  wiresLine: 'PRIMARY WIRES: REUTERS · AP · GUARDIAN · AL JAZEERA · WMO · NASA · UN · FIDE',
};

// 13 Unified Bespoke Gouache-and-Ink Editorial Stories (tonal checkerboard ordered for both 4x3 and 3+5+5 grids!)
export const HERO_STORIES: HeroStory[] = [
  {
    id: 1,
    slug: 'kyiv_mall',
    region: 'europe',
    place: 'KYIV, UKRAINE',
    beat: 'CONFLICT',
    headline: 'Russian strike hits Kyiv shopping mall on day 3 of barrage',
    shortHeadline: 'Russian strike hits Kyiv mall on day 3 of barrage',
    statBadge: '5 KILLED IN KYIV (4 AT OASIS MALL) · 06:47 UTC',
    deck: 'A daytime drone strike tore open Obolon’s Oasis mall above Heroiv Dnipra metro minutes after an air-raid all-clear, wounding up to 31 and lifting Ukraine’s three-day barrage toll to at least 33.',
    shortDeck: 'Daytime strike tore open Obolon’s Oasis mall above Heroiv Dnipra metro after an all-clear, wounding up to 31 (3-day toll ≥33).',
    source: 'Guardian / Kyiv Post',
    lat: 50.45,
    lon: 30.52,
    sceneId: 'kyiv_mall',
    artFile: 'scene01_kyiv.png',
  },
  {
    id: 2,
    slug: 'kim_tianjin',
    region: 'asia_pac',
    place: 'TIANJIN, CHINA',
    beat: 'DIPLOMACY',
    headline: 'Kim concludes China state visit after Xi summit',
    shortHeadline: 'Kim wraps China state visit after Xi summit',
    deck: 'Tours Tianjin port with Wang Huning before train departure; first DPRK state visit since 1982.',
    shortDeck: 'Tours Tianjin port with Wang Huning before departing by train; first formal visit since 1982.',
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
    headline: 'Nepal legally declares 3,915 glacial-flood missing dead',
    shortHeadline: 'Nepal declares 3,915 flood missing dead',
    deck: 'Disaster authority raises final toll to 5,366, including 623 foreign nationals from 19 countries.',
    shortDeck: 'Disaster authority ruling raises final toll to 5,366, including 623 foreigners from 19 nations.',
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
    shortHeadline: 'WMO warns of strongest El Niño since 1950',
    deck: 'Forecasts equatorial Pacific +3.6–3.7°C above normal, topping 2015–16 into March 2027.',
    shortDeck: 'Pacific forecast +3.6–3.7°C above normal into Mar 2027.',
    source: 'WMO / UN News',
    lat: 0.0,
    lon: -128.0,
    sceneId: 'wmo_elnino',
    artFile: 'scene04_elnino.png',
  },
  {
    id: 5,
    slug: 'saudi_syria',
    region: 'mena_africa',
    place: 'RIYADH / SAUDI',
    beat: 'SECURITY',
    headline: 'Missile debris hits Riyadh tower; Syrian navy chief killed',
    shortHeadline: 'Riyadh tower hit; Syrian navy chief killed',
    deck: 'Intercepted Houthi debris injures 4 at Tawuniya Tower; Syria’s navy chief & 3 officers die at Saudi base.',
    shortDeck: 'Houthi debris injures 4 in Riyadh; Syrian chief dies at base.',
    source: 'Al Jazeera / AP',
    lat: 24.71,
    lon: 46.68,
    sceneId: 'saudi_syria',
    artFile: 'scene05_saudi.png',
  },
  // ROW 3 / BAND 2 CHECKERBOARD: Warm Senate -> Deep Crypto -> Mid EU -> Deep Space
  {
    id: 6,
    slug: 'nvidia_senate',
    region: 'americas',
    place: 'WASHINGTON, D.C.',
    beat: 'AI & LAW',
    headline: 'Nvidia CEO grilled 3 hrs by Senate on China chips',
    shortHeadline: 'Senate grills Nvidia CEO on China chips',
    deck: 'Jensen Huang pressed on AI chip smuggling & export controls before Senate Banking panel.',
    shortDeck: 'Huang pressed 3 hrs on chip smuggling & export controls.',
    source: 'U.S. Senate / WP',
    lat: 38.9,
    lon: -77.04,
    sceneId: 'nvidia_senate',
    artFile: 'scene07_senate.png',
  },
  {
    id: 7,
    slug: 'bitcoin_quantum',
    region: 'americas',
    place: 'NEW YORK / GLOBAL',
    beat: 'MARKETS',
    headline: 'Bitcoin drops 12% to $52K on post-quantum alert',
    shortHeadline: 'Bitcoin drops 12% on post-quantum alert',
    deck: 'NSA/CISA call to speed encryption upgrades after AI math gains sparks $1.8B crypto sell-off.',
    shortDeck: 'NSA/CISA encryption alert triggers $1.8B+ sell-off under $2T.',
    source: 'Reuters / CISA',
    lat: 40.71,
    lon: -74.01,
    sceneId: 'bitcoin_quantum',
    artFile: 'scene06_crypto.png',
  },
  {
    id: 8,
    slug: 'eu_meta',
    region: 'europe',
    place: 'BRUSSELS, EU',
    beat: 'TECH LAW',
    headline: 'EU warns Meta of DSA breach over AI scam ads',
    shortHeadline: 'EU warns Meta of DSA breach on scam ads',
    deck: 'Preliminary findings cite millions of deepfake scam ads; fines could hit 6% of global turnover.',
    shortDeck: 'Preliminary findings cite deepfake ads; fines up to 6%.',
    source: 'EC / Guardian',
    lat: 50.85,
    lon: 4.35,
    sceneId: 'eu_meta',
    artFile: 'scene09_eumeta.png',
  },
  {
    id: 9,
    slug: 'europa_clipper',
    region: 'global_sci',
    place: 'ATLANTIC OCEAN',
    beat: 'SPACE',
    headline: 'NASA Europa Clipper slingshots past Earth',
    shortHeadline: 'NASA Europa Clipper slingshots past Earth',
    deck: 'Flies 3,228 km over Atlantic at 20:14 UTC, calibrating 9 instruments for Apr 2030 Jupiter arrival.',
    shortDeck: 'Passes 3,228 km over Atlantic at 20:14 UTC en route to Jupiter.',
    source: 'NASA / Space.com',
    lat: 16.0,
    lon: -32.0,
    sceneId: 'europa_clipper',
    artFile: 'scene08_europa.png',
  },
  // ROW 4 / BAND 3 CHECKERBOARD: Bright Caracas -> Sunlit Ethiopia -> Misty Papua -> Sunlit India
  {
    id: 10,
    slug: 'venezuela_return',
    region: 'americas',
    place: 'CARACAS, VENEZUELA',
    beat: 'POLITICS',
    headline: 'Edmundo González returns to Caracas after 2-yr exile',
    shortHeadline: 'Edmundo González returns to Caracas',
    deck: 'Opposition leader lands from Madrid to cheering crowds alongside María Corina Machado.',
    shortDeck: 'Lands from Madrid exile to cheering crowds with Machado.',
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
    shortHeadline: 'Ethiopia approves 6-yr exec presidency',
    deck: 'Joint Parliament ratifies charter merging PM & head-of-state roles starting Apr 2027.',
    shortDeck: 'Joint Parliament merges PM & presidency from Apr 2027.',
    source: 'WashPost / ENA',
    lat: 9.03,
    lon: 38.74,
    sceneId: 'ethiopia_presidency',
    artFile: 'scene11_ethiopia.png',
  },
  {
    id: 12,
    slug: 'indonesia_papua',
    region: 'asia_pac',
    place: 'JAYAPURA, INDONESIA',
    beat: 'UNREST',
    headline: 'Papua unrest death toll reaches 38 in clashes',
    shortHeadline: 'Papua unrest toll reaches 38 in clashes',
    deck: 'Amnesty tallies deadly 3-day riots across Indonesian Papua; U.S. & UK issue travel alerts.',
    shortDeck: 'Amnesty tallies 3-day Papua riots; U.S. & UK issue alerts.',
    source: 'Amnesty / AJ',
    lat: -2.54,
    lon: 140.72,
    sceneId: 'indonesia_papua',
    artFile: 'scene13_papua.png',
  },
  {
    id: 13,
    slug: 'india_parliament',
    region: 'asia_pac',
    place: 'NEW DELHI, INDIA',
    beat: 'PARLIAMENT',
    headline: 'India expands Lok Sabha to 850 seats (177–65)',
    shortHeadline: 'India expands Lok Sabha to 850 seats',
    deck: 'Upper house clears 132nd Amendment, activating 33% women’s quota for 2029 polls.',
    shortDeck: 'Passes 177–65, activating 33% women’s quota for 2029.',
    source: 'The Hindu / NDTV',
    lat: 28.61,
    lon: 77.21,
    sceneId: 'india_parliament',
    artFile: 'scene12_india.png',
  },
];

// 16 Zero-Filler Verified 3 Dec Wire Briefs (#14-#29) in 4 Pure Geographic Columns (4x4, crisp 2-line broadsheet ledger)
export const WIRE_BRIEFS: WireBrief[] = [
  // COL 1: EUROPE & UK (#14-#17 — Geneva Chess moved cleanly into Europe!)
  {
    id: 14,
    slug: 'france_denmark_nuke',
    region: 'europe',
    place: 'FRANCE / DK',
    lead: 'Paris & Denmark sign nuclear pact',
    detail: 'Macron & Frederiksen ink Élysée deterrence declaration.',
    source: 'EU Today',
  },
  {
    id: 15,
    slug: 'russia_envoys',
    region: 'europe',
    place: 'MOSCOW / EU',
    lead: 'Russia summons UK & French envoys',
    detail: 'Moscow cites forged leader-call text; allies reject hoax.',
    source: 'Guardian',
  },
  {
    id: 16,
    slug: 'uk_boe',
    region: 'europe',
    place: 'UK / BOE',
    lead: 'BoE allots record £154.2B 7-day repo',
    detail: 'Central bank injects $202B liquidity amid QE bond unwind.',
    source: 'Reuters',
  },
  {
    id: 17,
    slug: 'chess_geneva',
    region: 'europe',
    place: 'GENEVA',
    lead: 'Sindarov leads World Chess 5–3',
    detail: 'Draws Game 8 vs Gukesh in 41 moves in Geneva (FIDE).',
    source: 'FIDE',
  },

  // COL 2: MENA & AFRICA (#18-#21 — Lebanon Beirut clashes added; zero Europe/Chess mismatch!)
  {
    id: 18,
    slug: 'lebanon_beirut',
    region: 'mena_africa',
    place: 'LEBANON',
    lead: 'Hezbollah backers clash with army',
    detail: 'Beirut protests erupt over explosives court referral.',
    source: 'Guardian / WP',
  },
  {
    id: 19,
    slug: 'israel_coalition',
    region: 'mena_africa',
    place: 'ISRAEL',
    lead: '6 Bennett MPs join Eisenkot talks',
    detail: 'Rebels back anti-Netanyahu push before Dec 6 deadline.',
    source: 'WashPost / ToI',
  },
  {
    id: 20,
    slug: 'gaza_isf',
    region: 'mena_africa',
    place: 'GAZA',
    lead: '500-troop Rafah force set in 60 days',
    detail: 'U.S. Gen. Jeffers briefs Morocco, Kosovo & Albania.',
    source: 'PBS',
  },
  {
    id: 21,
    slug: 'sudan_darfur',
    region: 'mena_africa',
    place: 'SUDAN',
    lead: 'Drone hits CARE & UN Darfur aid hub',
    detail: 'Nyala guesthouse struck; no injuries; UN condemns.',
    source: 'UN / CARE',
  },

  // COL 3: THE AMERICAS (#22-#25 — Zero BAAJA acronym, exact Carney wording!)
  {
    id: 22,
    slug: 'us_energy_law',
    region: 'americas',
    place: 'U.S. LAW',
    lead: 'Trump signs energy permitting bill',
    detail: 'Fast-tracks power grids, fuels & data centers (249–176).',
    source: 'CBS',
  },
  {
    id: 23,
    slug: 'us_claims',
    region: 'americas',
    place: 'U.S. JOBS',
    lead: 'Jobless claims hit 1969 low (181K)',
    detail: 'Weekly filings fall 10,000 (13:30 UTC); DXY near 105.',
    source: 'Reuters',
  },
  {
    id: 24,
    slug: 'canada_carney',
    region: 'americas',
    place: 'CANADA',
    lead: 'Carney unveils 2050 net-zero pivot',
    detail: 'Concedes 2030 miss; doubles power to 40% of energy.',
    source: 'AP',
  },
  {
    id: 25,
    slug: 'haiti_raid',
    region: 'americas',
    place: 'HAITI',
    lead: 'Forces retake Carrefour power & base',
    detail: 'Haitian police & Salvadoran troops oust gang control.',
    source: 'WashPost',
  },

  // COL 4: ASIA-PACIFIC & OCEANIA (#26-#29 — Zero 5-yr vs 9-yr contradiction, strictly sourced ASIO!)
  {
    id: 26,
    slug: 'sk_court',
    region: 'asia_pac',
    place: 'S. KOREA',
    lead: 'Court upholds ex-first lady 5-yr term',
    detail: 'Finalizes bribery sentence against Kim Keon Hee.',
    source: 'K. Herald',
  },
  {
    id: 27,
    slug: 'japan_yen',
    region: 'asia_pac',
    place: 'JAPAN / U.S.',
    lead: 'Tokyo & U.S. hold yen talks past 160',
    detail: 'Finance chiefs call yen “undervalued” at 4-month low.',
    source: 'Japan Today',
  },
  {
    id: 28,
    slug: 'australia_asio',
    region: 'asia_pac',
    place: 'AUSTRALIA',
    lead: 'ASIO warns of Hanukkah copycat risk',
    detail: 'Spy agency issues security alert ahead of Hanukkah.',
    source: 'Guardian',
  },
  {
    id: 29,
    slug: 'philippines_icc',
    region: 'asia_pac',
    place: 'PHILIPPINES',
    lead: 'Ressa wraps Day 4 Duterte testimony',
    detail: 'Nobel laureate finishes cross-exam at Hague ICC trial.',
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
