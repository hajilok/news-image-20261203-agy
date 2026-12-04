import type { MarketRow } from './stories.ts';

type SparkDirection = MarketRow['direction'];

const SANS = "'Liberation Sans Narrow', 'Noto Sans', sans-serif";
const SERIF = "'Noto Serif', 'Liberation Serif', serif";

function svgWrap(vbW: number, vbH: number, w: number, h: number, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} ${vbH}" width="${Math.round(w)}" height="${Math.round(h)}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
}

// Signature Economist-style Warm-Paper Infographic #4: WMO Record El Niño (+3.6-3.7°C)
function sceneWmoElNino(w: number, h: number): string {
  return svgWrap(
    244,
    88,
    w,
    h,
    `<defs>
      <linearGradient id="en_paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7EFF5"/>
        <stop offset="100%" stop-color="#D7E4EE"/>
      </linearGradient>
      <linearGradient id="en_plume" x1="0" y1="0.5" x2="1" y2="0.5">
        <stop offset="0%" stop-color="#D97706"/>
        <stop offset="52%" stop-color="#C83E2B"/>
        <stop offset="100%" stop-color="#991B1B"/>
      </linearGradient>
    </defs>
    <!-- Archival Economist light cartographic ocean left (0..158) + warm newsprint chart right (158..244) -->
    <rect width="158" height="88" fill="url(#en_paper)"/>
    <rect x="158" width="86" height="88" fill="#F2ECE0"/>
    <line x1="158" y1="0" x2="158" y2="88" stroke="#B8AE9A" stroke-width="1"/>
    <!-- Subtle ocean graticule & Equator -->
    <g stroke="#8AA5BC" stroke-width="0.6" opacity="0.45">
      <line x1="36" y1="0" x2="36" y2="88"/><line x1="78" y1="0" x2="78" y2="88"/><line x1="120" y1="0" x2="120" y2="88"/>
      <line x1="0" y1="24" x2="158" y2="24"/><line x1="0" y1="68" x2="158" y2="68"/>
    </g>
    <line x1="0" y1="46" x2="158" y2="46" stroke="#A62323" stroke-width="0.85" stroke-dasharray="3 2.5" opacity="0.55"/>
    <!-- Equatorial Pacific El Niño vermilion heat plume -->
    <path d="M22 46 C42 33 84 26 140 27 L140 65 C84 66 42 59 22 46 Z" fill="#F59E0B" opacity="0.32"/>
    <path d="M40 46 C58 37 94 31 140 32 L140 60 C94 61 58 55 40 46 Z" fill="#EA580C" opacity="0.68"/>
    <path d="M62 46 C78 40 108 36.5 140 37 L140 55 C108 55.5 78 52 62 46 Z" fill="url(#en_plume)"/>
    <ellipse cx="116" cy="46" rx="18" ry="5" fill="#FDE047" opacity="0.86"/>
    <!-- Warm parchment Asia/Australia & Americas coastlines -->
    <g fill="#D7CEBC" stroke="#7E7565" stroke-width="0.85">
      <path d="M0 0 L26 0 L18 16 L6 26 L0 24 Z"/>
      <path d="M0 56 L18 54 L31 62 L32 76 L24 88 L0 88 Z"/>
      <path d="M158 0 L122 0 L129 14 L144 30 L138 44 L141 60 L150 88 L158 88 Z"/>
    </g>
    <!-- Crisp ink callout label -->
    <rect x="31" y="9" width="84" height="16.5" rx="2.5" fill="#142030"/>
    <text x="73" y="20.4" text-anchor="middle" font-family="${SANS}" font-size="11" font-weight="800" fill="#FDE68A">+3.6–3.7°C</text>
    <text x="5" y="79" font-family="${SANS}" font-size="7.4" font-weight="800" fill="#334E68">EQUATORIAL PACIFIC SST</text>
    <!-- Right Economist bar chart: Peak Niño 3.4 Anomaly -->
    <text x="201" y="13" text-anchor="middle" font-family="${SANS}" font-size="7.5" font-weight="800" fill="#142030">PEAK ANOMALY</text>
    <g stroke="#D6CEBE" stroke-width="0.7">
      <line x1="164" y1="28" x2="238" y2="28"/><line x1="164" y1="42" x2="238" y2="42"/><line x1="164" y1="56" x2="238" y2="56"/>
    </g>
    <line x1="164" y1="69" x2="238" y2="69" stroke="#142030" stroke-width="1.1"/>
    <!-- 1997 (+2.4°C), 2015 (+2.6°C), 2026 (+3.7°C RECORD) -->
    <rect x="169" y="43" width="16" height="26" rx="1.2" fill="#8C9EAE"/>
    <text x="177" y="40" text-anchor="middle" font-family="${SANS}" font-size="7.3" font-weight="800" fill="#475569">+2.4°</text>
    <rect x="193" y="40" width="16" height="29" rx="1.2" fill="#D97706"/>
    <text x="201" y="37" text-anchor="middle" font-family="${SANS}" font-size="7.3" font-weight="800" fill="#92400E">+2.6°</text>
    <rect x="217" y="25" width="17" height="44" rx="1.2" fill="#B91C1C"/>
    <text x="225.5" y="22.4" text-anchor="middle" font-family="${SANS}" font-size="7.8" font-weight="900" fill="#991B1B">+3.7°</text>
    <text x="177" y="79" text-anchor="middle" font-family="${SANS}" font-size="7.8" font-weight="700" fill="#475569">1997</text>
    <text x="201" y="79" text-anchor="middle" font-family="${SANS}" font-size="7.8" font-weight="700" fill="#475569">2015</text>
    <text x="225.5" y="79" text-anchor="middle" font-family="${SANS}" font-size="8.2" font-weight="900" fill="#991B1B">2026</text>`
  );
}

// Editorial Gouache-Ink Architectural Scene #11: Ethiopia Executive Presidency Charter & Parliament
function sceneEthiopiaPresidency(w: number, h: number): string {
  return svgWrap(
    244,
    88,
    w,
    h,
    `<defs>
      <linearGradient id="et_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D9E2E8"/>
        <stop offset="55%" stop-color="#EFE6D4"/>
        <stop offset="100%" stop-color="#E5D5B8"/>
      </linearGradient>
      <linearGradient id="et_scroll" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FCF9F0"/>
        <stop offset="100%" stop-color="#EAE0C8"/>
      </linearGradient>
    </defs>
    <!-- Warm sunlit highland Addis Ababa sky -->
    <rect width="244" height="88" fill="url(#et_sky)"/>
    <!-- Subtle highland ridge backdrop -->
    <path d="M0 54 Q38 40 82 47 Q122 38 158 49 L158 88 L0 88 Z" fill="#C9C1AD" opacity="0.6"/>
    <!-- Subtle architectural tricolour top frieze -->
    <rect x="0" y="0" width="244" height="2" fill="#19634A"/>
    <rect x="0" y="2" width="244" height="1.8" fill="#D98A1F"/>
    <rect x="0" y="3.8" width="244" height="2" fill="#A62323"/>

    <!-- Left: Grand Ethiopian Parliament colonnade & arched pediment (ink & gouache) -->
    <g stroke="#1C2836" stroke-width="1.15" stroke-linejoin="round">
      <!-- Warm sandstone podium & steps -->
      <rect x="8" y="75" width="136" height="13" fill="#C9B290"/>
      <rect x="14" y="70" width="124" height="6" fill="#D9C5A5"/>
      <!-- Main recessed terracotta chamber facade -->
      <rect x="20" y="28" width="112" height="42" fill="#B66A4A"/>
      <!-- Central arched assembly doorway revealing silhouettes -->
      <path d="M56 70 L56 46 A20 18 0 0 1 96 46 L96 70 Z" fill="#233244"/>
      <!-- Tiered voting lawmakers inside chamber arch -->
      <g fill="#E5C07B" stroke="none">
        <circle cx="66" cy="57" r="2.2"/><rect x="63.5" y="60" width="5" height="9" rx="1"/>
        <circle cx="76" cy="54" r="2.4"/><rect x="73.2" y="57" width="5.6" height="12" rx="1"/>
        <circle cx="86" cy="57" r="2.2"/><rect x="83.5" y="60" width="5" height="9" rx="1"/>
      </g>
      <!-- Classical fluted sandstone pillars -->
      <rect x="24" y="31" width="8" height="39" fill="#EFE6D5"/>
      <rect x="38" y="31" width="8" height="39" fill="#EFE6D5"/>
      <rect x="106" y="31" width="8" height="39" fill="#EFE6D5"/>
      <rect x="120" y="31" width="8" height="39" fill="#EFE6D5"/>
      <!-- Entablature & stepped copper-olive modernist dome -->
      <rect x="16" y="23" width="120" height="7" fill="#E8DCC6"/>
      <path d="M44 23 Q76 5 108 23 Z" fill="#466B5E"/>
      <line x1="76" y1="9" x2="76" y2="14" stroke="#1C2836" stroke-width="1.2"/>
      <!-- Olive trees framing left edge -->
      <ellipse cx="10" cy="63" rx="9" ry="12" fill="#506E5A"/>
      <ellipse cx="143" cy="64" rx="7" ry="10" fill="#506E5A"/>
    </g>

    <!-- Right: Unrolled Constitutional Charter, Wax Seal & Brass Gavel -->
    <g>
      <!-- Vertical cream-paper panel divider -->
      <rect x="150" y="6" width="94" height="82" fill="#F4EFE3"/>
      <line x1="150" y1="6" x2="150" y2="88" stroke="#B8AE9A" stroke-width="1"/>
      <!-- Parchment charter scroll -->
      <path d="M161 13 L232 13 Q236 13 236 17 L236 62 Q236 66 232 66 L161 66 Q157 66 157 62 L157 17 Q157 13 161 13 Z" fill="url(#et_scroll)" stroke="#5B4D3A" stroke-width="1.15"/>
      <!-- Top & bottom scroll rods -->
      <rect x="155" y="10.5" width="83" height="4.2" rx="2" fill="#C49A52" stroke="#1C2836" stroke-width="0.9"/>
      <rect x="155" y="64" width="83" height="4.2" rx="2" fill="#C49A52" stroke="#1C2836" stroke-width="0.9"/>
      <!-- Charter typography motif (clear of wax seal at lower-right) -->
      <text x="196.5" y="25" text-anchor="middle" font-family="${SANS}" font-size="8.2" font-weight="900" fill="#142030">CHARTER REFORM</text>
      <line x1="165" y1="29" x2="228" y2="29" stroke="#A85118" stroke-width="1"/>
      <text x="195" y="40.5" text-anchor="middle" font-family="${SERIF}" font-size="11.2" font-weight="900" fill="#A62323">6-YR EXEC</text>
      <text x="188" y="50.5" text-anchor="middle" font-family="${SANS}" font-size="7.4" font-weight="800" fill="#334155">PM + PRESIDENT</text>
      <text x="188" y="59.5" text-anchor="middle" font-family="${SANS}" font-size="7.2" font-weight="800" fill="#19634A">EFF. APR 2027</text>
      <!-- Crimson wax seal & gold ribbon tucked cleanly at bottom-right -->
      <path d="M225 60 L222 72 L227.5 68.5 L232 72 L229.5 60 Z" fill="#D98A1F" stroke="#1C2836" stroke-width="0.6"/>
      <circle cx="227.5" cy="58.5" r="5.4" fill="#A62323" stroke="#1C2836" stroke-width="0.9"/>
      <circle cx="227.5" cy="58.5" r="3.1" fill="none" stroke="#F5D061" stroke-width="0.8"/>
      <!-- Stylized brass gavel below scroll -->
      <g transform="translate(168, 74) rotate(-14)">
        <rect x="0" y="-2.2" width="28" height="4.4" rx="1.5" fill="#7C4D2B" stroke="#1C2836" stroke-width="0.8"/>
        <rect x="24" y="-6.2" width="9" height="12.4" rx="1.8" fill="#D4A143" stroke="#1C2836" stroke-width="0.9"/>
      </g>
      <text x="202" y="79.5" font-family="${SANS}" font-size="7.2" font-weight="800" fill="#475569">JOINT VOTE</text>
    </g>`
  );
}

// Signature Economist-style Warm-Paper Infographic #12: India Lok Sabha Expansion (543 -> 850 + 33% Women's Quota)
function sceneIndiaParliament(w: number, h: number): string {
  return svgWrap(
    244,
    88,
    w,
    h,
    `<rect width="244" height="88" fill="#F2ECE0"/>
    <!-- Subtle tricolour top architectural rule -->
    <rect x="0" y="0" width="244" height="2.4" fill="#D97706"/>
    <rect x="0" y="2.4" width="244" height="1.5" fill="#FFFFFF"/>
    <rect x="0" y="3.9" width="244" height="2.2" fill="#19634A"/>
    <!-- Left expanding Lok Sabha parliamentary hemicycle (safe margins inside 80px card art) -->
    <g transform="translate(74, 69)">
      <!-- Subtle dotted outer expansion halo -->
      <path d="M-53 0 A53 53 0 0 1 53 0" fill="none" stroke="#9E937D" stroke-width="0.8" stroke-dasharray="2.5 2.5"/>
      <!-- Outer expanded 850-seat ring in muted peacock teal -->
      <path d="M-49 0 A49 49 0 0 1 49 0 L33 0 A33 33 0 0 0 -33 0 Z" fill="#1F5F63" stroke="#F2ECE0" stroke-width="1"/>
      <!-- Inner existing 543-seat ring in archival slate blue -->
      <path d="M-31 0 A31 31 0 0 1 31 0 L15 0 A15 15 0 0 0 -15 0 Z" fill="#5A7A9A" stroke="#F2ECE0" stroke-width="0.9"/>
      <!-- Highlighted 33% Women's Quota 60-degree ochre-gold wedge -->
      <path d="M24.5 -42.4 A49 49 0 0 1 49 0 L15 0 A15 15 0 0 0 7.5 -13 Z" fill="#D98A1F" stroke="#F2ECE0" stroke-width="1.1"/>
      <!-- Speaker podium center -->
      <circle cx="0" cy="-2" r="5.2" fill="#142030"/>
      <text x="-14.5" y="-15" text-anchor="middle" font-family="${SANS}" font-size="8.0" font-weight="800" fill="#FFFFFF">543</text>
      <text x="-23" y="-29.5" text-anchor="middle" font-family="${SANS}" font-size="8.3" font-weight="900" fill="#FDE68A">850</text>
      <text x="29.5" y="-14" text-anchor="middle" font-family="${SANS}" font-size="8.4" font-weight="900" fill="#142030">33%</text>
    </g>
    <text x="74" y="79.5" text-anchor="middle" font-family="${SANS}" font-size="7.2" font-weight="800" fill="#475569">LOK SABHA · 543 → 850</text>
    <!-- Right crisp Economist editorial stat column (100% clear margins top/bottom/right) -->
    <line x1="138" y1="11" x2="138" y2="79" stroke="#C6BCA8" stroke-width="1"/>
    <text x="145" y="21.5" font-family="${SANS}" font-size="8.0" font-weight="800" fill="#1F5F63">132ND AMENDMENT</text>
    <text x="145" y="38.5" font-family="${SERIF}" font-size="16.2" font-weight="900" fill="#142030">850 SEATS</text>
    <rect x="145" y="43.5" width="84" height="14" rx="2" fill="#142030"/>
    <text x="187" y="53.7" text-anchor="middle" font-family="${SANS}" font-size="8.6" font-weight="800" fill="#FDE68A">PASSED 177–65</text>
    <text x="145" y="69.5" font-family="${SANS}" font-size="8.9" font-weight="900" fill="#B45309">33% WOMEN’S QUOTA</text>
    <text x="145" y="79" font-family="${SANS}" font-size="7.3" font-weight="700" fill="#475569">ACTIVE FOR 2029 POLLS</text>`
  );
}

// Economist-style Regional Relief Map & Unrest Briefing #13: Indonesian Papua Clashes
function sceneIndonesiaPapua(w: number, h: number): string {
  return svgWrap(
    244,
    88,
    w,
    h,
    `<defs>
      <linearGradient id="pa_sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D9E6EF"/>
        <stop offset="100%" stop-color="#C8DAE6"/>
      </linearGradient>
    </defs>
    <!-- Archival Pacific / Arafura Sea -->
    <rect width="244" height="88" fill="url(#pa_sea)"/>
    <!-- Cartographic graticule lines -->
    <g stroke="#7A97AE" stroke-width="0.6" opacity="0.45" stroke-dasharray="2.5 2.5">
      <line x1="0" y1="22" x2="244" y2="22"/><line x1="0" y1="54" x2="244" y2="54"/>
      <line x1="58" y1="0" x2="58" y2="88"/><line x1="124" y1="0" x2="124" y2="88"/><line x1="184" y1="0" x2="184" y2="88"/>
    </g>
    <!-- Sea captions -->
    <text x="116" y="13.5" font-family="${SANS}" font-size="7.2" font-weight="700" letter-spacing="0.8" fill="#526F86">PACIFIC OCEAN</text>
    <text x="94" y="79" font-family="${SANS}" font-size="7" font-weight="700" letter-spacing="0.7" fill="#526F86">ARAFURA SEA</text>

    <!-- Western Papua / Bird's Head & Indonesian Papua landmass (highlighted warm terracotta-ochre) -->
    <path d="M18 19 L34 15 L48 19 L54 27 L46 33 L56 37 L69 29 L82 28 L96 22 L119 25 L146 27 L166 29 L166 78 L153 79 L139 69 L126 67 L111 58 L92 53 L74 47 L56 46 L42 40 L26 36 L16 28 Z"
          fill="#DEC4A1" stroke="#5A4A38" stroke-width="1.05" stroke-linejoin="round"/>
    <!-- Central Highlands mountain spine (Jayawijaya / Sudirman range) -->
    <path d="M74 37 L91 33 L108 38 L127 36 L146 41 L162 43" fill="none" stroke="#8C6D4B" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
    <path d="M84 40 L102 36 L122 41 L141 39 L157 45" fill="none" stroke="#5A4A38" stroke-width="0.9" stroke-dasharray="2 2" opacity="0.7"/>

    <!-- Papua New Guinea (east of 141°E border, muted pale parchment) -->
    <path d="M166 29 L190 34 L216 44 L236 58 L244 66 L244 82 L222 76 L201 66 L186 70 L166 78 Z"
          fill="#EAE4D5" stroke="#8B8270" stroke-width="0.95" stroke-linejoin="round"/>
    <!-- 141°E International border line -->
    <line x1="166" y1="28" x2="166" y2="79" stroke="#142030" stroke-width="1.15" stroke-dasharray="3 2"/>
    <text x="198" y="61" text-anchor="middle" font-family="${SANS}" font-size="7.4" font-weight="800" fill="#64748B">PAPUA NEW</text>
    <text x="198" y="69" text-anchor="middle" font-family="${SANS}" font-size="7.4" font-weight="800" fill="#64748B">GUINEA</text>

    <!-- Active unrest flashpoints with crimson radar ripples -->
    <!-- Jayapura (NE Indonesian Papua coast near 140.7°E) -->
    <circle cx="158" cy="30" r="10" fill="#B91C1C" opacity="0.18"/>
    <circle cx="158" cy="30" r="6" fill="#B91C1C" opacity="0.35"/>
    <circle cx="158" cy="30" r="3" fill="#A62323" stroke="#FFFFFF" stroke-width="1"/>
    <!-- Jayapura crisp callout pill -->
    <line x1="161" y1="28" x2="177" y2="21" stroke="#142030" stroke-width="0.9"/>
    <rect x="177" y="13" width="60" height="14" rx="2" fill="#142030"/>
    <text x="207" y="22.8" text-anchor="middle" font-family="${SANS}" font-size="8.2" font-weight="800" fill="#FDE68A">JAYAPURA</text>

    <!-- Wamena & Timika highlands flashpoints -->
    <circle cx="136" cy="44" r="6.5" fill="#B91C1C" opacity="0.24"/>
    <circle cx="136" cy="44" r="2.6" fill="#A62323" stroke="#FFFFFF" stroke-width="0.9"/>
    <text x="136" y="55" text-anchor="middle" font-family="${SANS}" font-size="7.1" font-weight="800" fill="#7F1D1D">Wamena</text>

    <circle cx="107" cy="48" r="5.5" fill="#B91C1C" opacity="0.22"/>
    <circle cx="107" cy="48" r="2.3" fill="#A62323" stroke="#FFFFFF" stroke-width="0.8"/>
    <text x="103" y="42" text-anchor="end" font-family="${SANS}" font-size="7" font-weight="800" fill="#7F1D1D">Timika</text>

    <!-- Crisp bottom-left Economist editorial summary box (leaves top-left clear for scene badge #13) -->
    <rect x="6" y="52" width="76" height="27" rx="2" fill="#FFFCF6" stroke="#A62323" stroke-width="1"/>
    <rect x="6" y="52" width="3" height="27" fill="#A62323"/>
    <text x="13" y="64" font-family="${SERIF}" font-size="10.2" font-weight="900" fill="#991B1B">38 DEAD</text>
    <text x="13" y="74" font-family="${SANS}" font-size="7.2" font-weight="800" fill="#334155">3-DAY RIOTS</text>`
  );
}

export function renderVectorDataSceneSvg(
  sceneId: string,
  width: number,
  height: number
): string | null {
  if (sceneId === 'wmo_elnino') return sceneWmoElNino(width, height);
  if (sceneId === 'ethiopia_presidency') return sceneEthiopiaPresidency(width, height);
  if (sceneId === 'india_parliament') return sceneIndiaParliament(width, height);
  if (sceneId === 'indonesia_papua') return sceneIndonesiaPapua(width, height);
  return null;
}

let sparkSeq = 0;

export function renderSparklineSvg(
  values: number[],
  direction: SparkDirection,
  width = 26,
  height = 12
): string {
  const palette: Record<SparkDirection, string> = {
    up: '#157347',
    down: '#B91C1C',
    warn: '#B45309',
    flat: '#475569',
  };
  const stroke = palette[direction];
  const gid = `sp_${++sparkSeq}_${direction}`;
  const padX = 2;
  const padY = 1.6;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = padX + (i / Math.max(1, values.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (v - min) / span) * (height - padY * 2);
    return [x, y] as const;
  });
  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const first = pts[0]!;
  const last = pts[pts.length - 1]!;
  const area = `${first[0].toFixed(1)},${height} ${line} ${last[0].toFixed(1)},${height}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
    <defs>
      <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${stroke}" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="${stroke}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <polygon points="${area}" fill="url(#${gid})"/>
    <polyline points="${line}" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="1.8" fill="${stroke}"/>
  </svg>`;
}
