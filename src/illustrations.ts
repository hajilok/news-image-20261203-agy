import type { MarketRow } from './stories.ts';

type SparkDirection = MarketRow['direction'];

const SANS = "'Liberation Sans Narrow', 'Noto Sans', sans-serif";

function svgWrap(
  vbW: number,
  vbH: number,
  w: number,
  h: number,
  body: string
): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} ${vbH}" width="${Math.round(w)}" height="${Math.round(h)}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
}

// #1 KYIV MALL — Crisp overcast winter morning daylight (08:47 EET / 06:47 UTC) so art matches "daytime strike"!
function sceneKyivMall(w: number, h: number): string {
  return svgWrap(
    224,
    186,
    w,
    h,
    `<defs>
      <linearGradient id="kyiv_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5B7B9C"/>
        <stop offset="48%" stop-color="#8AA7C1"/>
        <stop offset="84%" stop-color="#B9C9D6"/>
        <stop offset="100%" stop-color="#DCE1DF"/>
      </linearGradient>
      <radialGradient id="kyiv_fire" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.96"/>
        <stop offset="45%" stop-color="#F97316" stop-opacity="0.78"/>
        <stop offset="100%" stop-color="#C2410C" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="kyiv_smoke" x1="0.7" y1="1" x2="0.2" y2="0">
        <stop offset="0%" stop-color="#111827"/>
        <stop offset="55%" stop-color="#273142"/>
        <stop offset="100%" stop-color="#475569" stop-opacity="0.88"/>
      </linearGradient>
      <linearGradient id="kyiv_glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4D7193"/>
        <stop offset="100%" stop-color="#1E354E"/>
      </linearGradient>
    </defs>
    <!-- Overcast winter morning Kyiv sky with layered clouds -->
    <rect width="224" height="158" fill="url(#kyiv_sky)"/>
    <path d="M0 32 Q42 22 86 30 Q142 18 224 28 L224 0 L0 0 Z" fill="#4B6988" opacity="0.45"/>
    <path d="M0 64 Q58 54 114 62 Q170 52 224 60 L224 78 L0 78 Z" fill="#E2E8F0" opacity="0.28"/>
    <!-- Kyiv Obolon winter apartment skyline -->
    <g fill="#425872">
      <rect x="0" y="88" width="16" height="70"/>
      <rect x="18" y="66" width="20" height="92"/>
      <rect x="40" y="82" width="16" height="76"/>
      <rect x="166" y="84" width="15" height="74"/>
      <rect x="183" y="64" width="20" height="94"/>
      <rect x="205" y="80" width="19" height="78"/>
    </g>
    <g fill="#7A93AE" opacity="0.55">
      <rect x="21" y="72" width="4" height="2.5"/><rect x="29" y="79" width="4" height="2.5"/>
      <rect x="187" y="71" width="4" height="2.5"/><rect x="195" y="82" width="4" height="2.5"/>
    </g>
    <!-- High-contrast dark smoke column & vivid orange breach against daylight sky -->
    <path d="M106 104 C95 86 78 72 64 54 C48 34 42 16 48 0 L108 0 C115 24 125 46 133 68 C139 84 140 93 138 104 Z" fill="url(#kyiv_smoke)"/>
    <path d="M111 102 C102 86 95 68 85 52 C77 36 77 18 88 8 C98 18 106 36 118 54 C128 70 134 86 132 103 Z" fill="#1F2937"/>
    <circle cx="122" cy="99" r="38" fill="url(#kyiv_fire)"/>
    <path d="M113 104 C110 88 116 76 125 68 C131 80 134 92 131 104 Z" fill="#F97316" opacity="0.78"/>
    <!-- Ballistic arc + high-contrast reticle -->
    <path d="M220 8 Q168 30 123 94" fill="none" stroke="#B91C1C" stroke-width="1.6" stroke-dasharray="4 3"/>
    <g stroke="#B91C1C" fill="none" opacity="0.9">
      <circle cx="123" cy="94" r="14" stroke-width="1.1" stroke-dasharray="3 2.5"/>
      <circle cx="123" cy="94" r="6" stroke-width="1.2"/>
    </g>
    <!-- 3-story Oasis shopping mall with breached roof -->
    <path d="M40 98 L106 98 L111 112 L119 107 L125 116 L133 108 L141 113 L146 98 L182 98 L182 158 L40 158 Z" fill="#E2E8F0" stroke="#334155" stroke-width="0.8"/>
    <rect x="44" y="102" width="58" height="13" fill="url(#kyiv_glass)"/>
    <rect x="44" y="119" width="58" height="14" fill="url(#kyiv_glass)"/>
    <rect x="44" y="137" width="58" height="19" fill="#1B3048"/>
    <g fill="#CBD5E1">
      <rect x="58" y="102" width="2" height="54"/><rect x="73" y="102" width="2" height="54"/><rect x="88" y="102" width="2" height="54"/>
    </g>
    <rect x="47" y="101" width="38" height="9.5" rx="1.2" fill="#0F172A"/>
    <text x="66" y="108.3" text-anchor="middle" font-family="${SANS}" font-size="6.8" font-weight="800" letter-spacing="1.2" fill="#F8FAFC">OASIS</text>
    <!-- Breached glowing atrium -->
    <path d="M106 112 L111 112 L119 107 L125 116 L133 108 L141 113 L144 113 L144 156 L106 156 Z" fill="#18181B"/>
    <polygon points="110,114 124,117 139,112 141,134 108,134" fill="#EA580C" opacity="0.92"/>
    <polygon points="115,116 125,119 135,115 134,132 114,132" fill="#FDE047" opacity="0.88"/>
    <g stroke="#0F172A" stroke-width="1.5" stroke-linecap="round">
      <line x1="108" y1="104" x2="115" y2="115"/><line x1="118" y1="101" x2="122" y2="113"/>
      <line x1="133" y1="102" x2="129" y2="114"/><line x1="142" y1="104" x2="137" y2="114"/>
    </g>
    <rect x="148" y="102" width="30" height="13" fill="url(#kyiv_glass)"/>
    <rect x="148" y="119" width="30" height="14" fill="url(#kyiv_glass)"/>
    <rect x="148" y="137" width="30" height="19" fill="#1B3048"/>
    <rect x="148" y="102" width="11" height="31" fill="#F97316" opacity="0.38"/>
    <rect x="162" y="102" width="2" height="54" fill="#CBD5E1"/>
    <rect x="40" y="133" width="142" height="4" fill="#94A3B8"/>
    <!-- Wet winter asphalt foreground -->
    <rect y="157" width="224" height="29" fill="#1E293B"/>
    <line x1="0" y1="157" x2="224" y2="157" stroke="#94A3B8" stroke-width="1.3"/>
    <!-- Kyiv Metro M sign -->
    <rect x="23" y="150" width="5" height="17" fill="#334155"/>
    <rect x="12" y="128" width="26" height="23" rx="3.5" fill="#047857" stroke="#A7F3D0" stroke-width="1.4"/>
    <path d="M16 146.5 L16 133 L21 133 L25 140 L29 133 L34 133 L34 146.5 L30.4 146.5 L30.4 138.2 L25 145.8 L19.6 138.2 L19.6 146.5 Z" fill="#ECFDF5"/>
    <!-- Emergency fire engine -->
    <rect x="166" y="142" width="38" height="3" fill="#E2E8F0"/>
    <path d="M145 164 L145 154 L149 145 L206 145 L206 164 Z" fill="#DC2626"/>
    <rect x="166" y="145" width="40" height="19" fill="#B91C1C"/>
    <polygon points="148,154 151,147 161,147 161,154" fill="#BAE6FD"/>
    <rect x="145" y="156.5" width="61" height="2.4" fill="#F8FAFC"/>
    <rect x="154" y="142.3" width="4.5" height="2.7" rx="0.8" fill="#EF4444"/>
    <rect x="161" y="142.3" width="4.5" height="2.7" rx="0.8" fill="#3B82F6"/>
    <circle cx="157" cy="165" r="5.1" fill="#0F172A" stroke="#94A3B8" stroke-width="1"/>
    <circle cx="193" cy="165" r="5.1" fill="#0F172A" stroke="#94A3B8" stroke-width="1"/>`
  );
}

// #2 KIM TIANJIN — Bright coastal morning sky behind vermilion gantry cranes & dark green armored train!
function sceneKimTianjin(w: number, h: number): string {
  return svgWrap(
    244,
    72,
    w,
    h,
    `<defs>
      <linearGradient id="kim_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#31679E"/>
        <stop offset="52%" stop-color="#76A4CC"/>
        <stop offset="86%" stop-color="#E8B982"/>
        <stop offset="100%" stop-color="#F7D9AA"/>
      </linearGradient>
      <linearGradient id="kim_train" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#196A4F"/>
        <stop offset="100%" stop-color="#092E22"/>
      </linearGradient>
    </defs>
    <rect width="244" height="53" fill="url(#kim_sky)"/>
    <rect y="53" width="244" height="19" fill="#1E3F66"/>
    <g fill="#FDE68A" opacity="0.35">
      <rect x="130" y="57" width="44" height="1.5"/><rect x="144" y="62" width="30" height="1.3"/>
    </g>
    <!-- Vermilion Tianjin gantry cranes popping cleanly against bright morning sky -->
    <g stroke="#C8281E" fill="none" stroke-linecap="round">
      <line x1="10" y1="18" x2="66" y2="18" stroke-width="2.2"/>
      <path d="M25 49 L32 10 L42 49" stroke-width="2"/>
      <line x1="27" y1="30" x2="40" y2="30" stroke-width="1.3"/>
      <line x1="26" y1="40" x2="41" y2="40" stroke-width="1.3"/>
      <line x1="10" y1="18" x2="32" y2="10" stroke-width="1"/>
      <line x1="66" y1="18" x2="32" y2="10" stroke-width="1"/>
      <line x1="60" y1="15" x2="132" y2="15" stroke-width="2.5"/>
      <path d="M82 49 L91 6 L103 49" stroke-width="2.3"/>
      <line x1="86" y1="27" x2="99" y2="27" stroke-width="1.4"/>
      <line x1="84" y1="38" x2="101" y2="38" stroke-width="1.4"/>
      <line x1="60" y1="15" x2="91" y2="6" stroke-width="1.1"/>
      <line x1="132" y1="15" x2="91" y2="6" stroke-width="1.1"/>
      <line x1="118" y1="15" x2="118" y2="29" stroke-width="1" stroke="#7C2D12"/>
    </g>
    <!-- Container stacks -->
    <rect x="4" y="42" width="18" height="7" fill="#1D4ED8"/>
    <rect x="23" y="42" width="18" height="7" fill="#B45309"/>
    <rect x="42" y="42" width="18" height="7" fill="#0F766E"/>
    <rect x="11" y="35" width="18" height="6.5" fill="#991B1B"/>
    <rect x="30" y="35" width="18" height="6.5" fill="#334155"/>
    <!-- Twin China & DPRK flags -->
    <line x1="194" y1="7" x2="194" y2="49" stroke="#1E293B" stroke-width="1.2"/>
    <rect x="195" y="8" width="17" height="11" rx="0.8" fill="#DE2910" stroke="#7F1D1D" stroke-width="0.4"/>
    <circle cx="199.5" cy="12" r="2" fill="#FFDE00"/>
    <line x1="217" y1="7" x2="217" y2="49" stroke="#1E293B" stroke-width="1.2"/>
    <rect x="218" y="8" width="17" height="11" rx="0.8" fill="#024FA2" stroke="#0F172A" stroke-width="0.4"/>
    <rect x="218" y="10.2" width="17" height="6.6" fill="#FFFFFF"/>
    <rect x="218" y="11" width="17" height="5" fill="#ED1C27"/>
    <circle cx="223.8" cy="13.5" r="2" fill="#FFFFFF"/>
    <circle cx="223.8" cy="13.5" r="1.2" fill="#ED1C27"/>
    <!-- Viaduct + Armored green train with gold stripe -->
    <rect y="50" width="244" height="5" fill="#334155"/>
    <g fill="#1E293B">
      <rect x="18" y="55" width="8" height="15"/><rect x="64" y="55" width="8" height="15"/>
      <rect x="112" y="55" width="8" height="15"/><rect x="160" y="55" width="8" height="15"/>
      <rect x="206" y="55" width="8" height="15"/>
    </g>
    <rect x="44" y="38" width="52" height="11.5" rx="1.5" fill="url(#kim_train)" stroke="#06221A" stroke-width="0.8"/>
    <rect x="99" y="38" width="52" height="11.5" rx="1.5" fill="url(#kim_train)" stroke="#06221A" stroke-width="0.8"/>
    <path d="M154 38 L205 38 Q214 38 218 44 L218 49.5 L154 49.5 Z" fill="url(#kim_train)" stroke="#06221A" stroke-width="0.8"/>
    <rect x="44.5" y="45.2" width="173" height="2" fill="#F5C451"/>
    <g fill="#FEF08A">
      <rect x="52" y="40.6" width="5.5" height="2.8"/><rect x="63" y="40.6" width="5.5" height="2.8"/>
      <rect x="74" y="40.6" width="5.5" height="2.8"/><rect x="85" y="40.6" width="5.5" height="2.8"/>
      <rect x="107" y="40.6" width="5.5" height="2.8"/><rect x="118" y="40.6" width="5.5" height="2.8"/>
      <rect x="129" y="40.6" width="5.5" height="2.8"/><rect x="140" y="40.6" width="5.5" height="2.8"/>
      <rect x="163" y="40.6" width="6" height="2.8"/><rect x="175" y="40.6" width="6" height="2.8"/>
      <rect x="187" y="40.6" width="6" height="2.8"/>
      <polygon points="199,40.4 209,40.4 213,43.5 199,43.5" fill="#BAE6FD"/>
    </g>`
  );
}

// #3 NEPAL GLACIAL FLOODS — Crisp pale alpine daylight sky for strong 300px contrast!
function sceneNepalFloods(w: number, h: number): string {
  return svgWrap(
    244,
    72,
    w,
    h,
    `<defs>
      <linearGradient id="nepal_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5B86B0"/>
        <stop offset="60%" stop-color="#A8C7E2"/>
        <stop offset="100%" stop-color="#DCEAF5"/>
      </linearGradient>
      <linearGradient id="nepal_snow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#E0F2FE"/>
      </linearGradient>
      <linearGradient id="nepal_river" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="45%" stop-color="#0284C7"/>
        <stop offset="100%" stop-color="#0369A1"/>
      </linearGradient>
    </defs>
    <rect width="244" height="72" fill="url(#nepal_sky)"/>
    <polygon points="0,42 28,18 56,31 86,12 118,32 148,16 186,30 220,18 244,36 244,72 0,72" fill="#6B7FA6" opacity="0.65"/>
    <polygon points="-4,56 18,22 36,30 58,7 84,26 112,42 112,72 -4,72" fill="#3B2E5A"/>
    <polygon points="58,7 41,28 49,32 56,24 62,33 68,26 76,34 84,26" fill="url(#nepal_snow)"/>
    <polygon points="18,22 5,40 16,37 22,42 28,33 36,30" fill="url(#nepal_snow)" opacity="0.95"/>
    <polygon points="126,42 154,14 178,28 206,18 248,46 248,72 126,72" fill="#3B2E5A"/>
    <polygon points="154,14 139,33 148,34 156,28 164,34 174,26" fill="url(#nepal_snow)"/>
    <!-- Glacial river surge cutting valley -->
    <path d="M113 36 C115 44 103 52 94 60 L72 72 L166 72 L144 58 C134 50 124 44 123 36 Z" fill="url(#nepal_river)"/>
    <g fill="none" stroke-linecap="round">
      <path d="M117 37 C115 46 105 55 86 71" stroke="#FFFFFF" stroke-width="2"/>
      <path d="M120 38 C122 48 130 56 149 71" stroke="#E0F2FE" stroke-width="1.6"/>
      <path d="M118 44 C113 54 118 62 112 72" stroke="#FFFFFF" stroke-width="2"/>
      <path d="M92 66 Q114 59 138 66" stroke="#E0F2FE" stroke-width="1.7"/>
    </g>
    <polygon points="0,44 38,48 76,56 84,72 0,72" fill="#231D3A"/>
    <polygon points="244,44 204,49 162,57 152,72 244,72" fill="#231D3A"/>
    <!-- Official callout medallion -->
    <rect x="158" y="5" width="81" height="39" rx="4" fill="#14182D" fill-opacity="0.95" stroke="#F59E0B" stroke-width="1.25"/>
    <rect x="162" y="9" width="2.8" height="31" rx="1" fill="#F59E0B"/>
    <text x="169" y="21.5" font-family="${SANS}" font-size="13.5" font-weight="800" fill="#FBBF24">3,915</text>
    <text x="234" y="21" text-anchor="end" font-family="${SANS}" font-size="7.2" font-weight="800" fill="#FDE68A">DEAD</text>
    <line x1="169" y1="26" x2="234" y2="26" stroke="#334155" stroke-width="0.9"/>
    <text x="169" y="37.5" font-family="${SANS}" font-size="11" font-weight="800" fill="#F8FAFC">&gt;5,300</text>
    <text x="234" y="37" text-anchor="end" font-family="${SANS}" font-size="7.2" font-weight="700" fill="#94A3B8">TOLL</text>`
  );
}

// #4 WMO STRONGEST EL NINO — Deep scientific ocean-navy infographic
function sceneWmoElNino(w: number, h: number): string {
  return svgWrap(
    244,
    72,
    w,
    h,
    `<defs>
      <linearGradient id="en_ocean" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#061428"/>
        <stop offset="100%" stop-color="#0D274A"/>
      </linearGradient>
      <linearGradient id="en_plume" x1="0" y1="0.5" x2="1" y2="0.5">
        <stop offset="0%" stop-color="#EA580C"/>
        <stop offset="60%" stop-color="#DC2626"/>
        <stop offset="100%" stop-color="#EF4444"/>
      </linearGradient>
      <linearGradient id="en_bar26" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F87171"/>
        <stop offset="100%" stop-color="#B91C1C"/>
      </linearGradient>
    </defs>
    <rect width="244" height="72" fill="url(#en_ocean)"/>
    <g stroke="#1E3A5F" stroke-width="0.7" opacity="0.6">
      <line x1="40" y1="0" x2="40" y2="72"/><line x1="80" y1="0" x2="80" y2="72"/><line x1="120" y1="0" x2="120" y2="72"/>
      <line x1="0" y1="18" x2="168" y2="18"/><line x1="0" y1="54" x2="168" y2="54"/>
    </g>
    <line x1="0" y1="36" x2="168" y2="36" stroke="#38BDF8" stroke-width="0.9" stroke-dasharray="3 2.5" opacity="0.6"/>
    <path d="M28 36 C46 26 88 19 147 20 L147 52 C88 53 46 46 28 36 Z" fill="#F59E0B" opacity="0.38"/>
    <path d="M46 36 C64 29 98 24 147 25 L147 47 C98 48 64 43 46 36 Z" fill="#EA580C" opacity="0.78"/>
    <path d="M68 36 C82 31 112 28.5 147 29 L147 43 C112 43.5 82 41 68 36 Z" fill="url(#en_plume)"/>
    <ellipse cx="122" cy="36" rx="20" ry="4.5" fill="#FDE047" opacity="0.88"/>
    <g fill="#29415A" stroke="#5B82A6" stroke-width="0.9">
      <path d="M0 0 L24 0 L18 14 L5 22 L0 20 Z"/>
      <path d="M0 46 L17 44 L30 51 L32 63 L24 72 L0 72 Z"/>
      <path d="M168 0 L130 0 L136 12 L150 26 L145 36 L147 48 L156 72 L168 72 Z"/>
    </g>
    <rect x="34" y="5" width="84" height="16" rx="3" fill="#071426" fill-opacity="0.93" stroke="#F59E0B" stroke-width="1"/>
    <text x="76" y="16.2" text-anchor="middle" font-family="${SANS}" font-size="10.2" font-weight="800" fill="#FEF08A">+3.6–3.7°C</text>
    <rect x="169" y="0" width="75" height="72" fill="#07172C"/>
    <line x1="169" y1="0" x2="169" y2="72" stroke="#254266" stroke-width="1.1"/>
    <line x1="174" y1="56" x2="239" y2="56" stroke="#64748B" stroke-width="1"/>
    <rect x="177" y="31" width="14" height="25" rx="1.4" fill="#D97706"/>
    <rect x="199" y="28" width="14" height="28" rx="1.4" fill="#EA580C"/>
    <rect x="221" y="15" width="15" height="41" rx="1.4" fill="url(#en_bar26)"/>
    <rect x="221" y="15" width="15" height="2.8" fill="#FDE047"/>
    <text x="239" y="11.5" text-anchor="end" font-family="${SANS}" font-size="7" font-weight="800" fill="#FDE047">RECORD</text>
    <text x="184" y="66" text-anchor="middle" font-family="${SANS}" font-size="7.4" font-weight="700" fill="#94A3B8">1997</text>
    <text x="206" y="66" text-anchor="middle" font-family="${SANS}" font-size="7.4" font-weight="700" fill="#CBD5E1">2015</text>
    <text x="228.5" y="66" text-anchor="middle" font-family="${SANS}" font-size="7.6" font-weight="800" fill="#FDE047">2026</text>`
  );
}

// #5 SAUDI / SYRIA — Rich desert dusk terracotta horizon + naval base/radar silhouette + Riyadh tower intercept
function sceneSaudiSyria(w: number, h: number): string {
  return svgWrap(
    244,
    72,
    w,
    h,
    `<defs>
      <linearGradient id="sa_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E1B3A"/>
        <stop offset="44%" stop-color="#5B334D"/>
        <stop offset="78%" stop-color="#BD6332"/>
        <stop offset="100%" stop-color="#ECA059"/>
      </linearGradient>
      <radialGradient id="sa_flash" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="36%" stop-color="#FDE047" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="sa_fire" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="52%" stop-color="#EA580C" stop-opacity="0.78"/>
        <stop offset="100%" stop-color="#EA580C" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="244" height="72" fill="url(#sa_sky)"/>
    <!-- Naval base compound + radar dome + gold naval anchor emblem on left -->
    <g fill="#21182E">
      <rect x="6" y="49" width="54" height="18"/>
      <path d="M44 49 A7 7 0 0 1 58 49 Z"/>
      <line x1="15" y1="36" x2="15" y2="49" stroke="#21182E" stroke-width="1.6"/>
    </g>
    <g stroke="#FDE047" fill="none" opacity="0.95">
      <circle cx="34" cy="30" r="15" stroke-width="0.9" stroke-dasharray="2.5 2.5" opacity="0.5"/>
      <circle cx="34" cy="18.5" r="2.6" stroke-width="1.8"/>
      <line x1="34" y1="21.2" x2="34" y2="40" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="27.5" y1="25" x2="40.5" y2="25" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M23 33 C25 40 29 42.5 34 42.5 C39 42.5 43 40 45 33" stroke-width="2.1" stroke-linecap="round"/>
    </g>
    <!-- Riyadh skyline -->
    <g fill="#231B36">
      <rect x="68" y="46" width="14" height="26"/><rect x="85" y="40" width="16" height="32"/>
      <rect x="104" y="45" width="16" height="27"/><rect x="155" y="43" width="22" height="29"/>
    </g>
    <!-- Tawuniya Tower + upper-floor smoke & amber fire glow -->
    <path d="M124 68 L124 23 L130 19 L144 19 L150 23 L150 68 Z" fill="#131024" stroke="#475569" stroke-width="0.8"/>
    <path d="M144 26 C153 20 165 18 178 20 C168 25 157 27 146 29 Z" fill="#1F2937" opacity="0.85"/>
    <circle cx="144" cy="26" r="10" fill="url(#sa_fire)"/>
    <circle cx="144" cy="26" r="2.8" fill="#FEF9C3"/>
    <!-- Kingdom Centre & Al Faisaliah -->
    <g fill="#131024" stroke="#475569" stroke-width="0.7">
      <path fill-rule="evenodd" d="M184 68 L187 12 L201 12 L204 68 Z M190 15 C191 25 197 25 198 15 Z"/>
      <polygon points="212,68 221,17 230,68"/>
      <circle cx="221" cy="25" r="2.3" fill="#F59E0B" stroke="none"/>
    </g>
    <!-- Interception arc & starburst -->
    <path d="M238 4 Q188 6 130 11" fill="none" stroke="#FCA5A5" stroke-width="1.3" stroke-dasharray="3 2.5"/>
    <path d="M74 63 Q96 28 130 11" fill="none" stroke="#F59E0B" stroke-width="3.6" opacity="0.38"/>
    <path d="M74 63 Q96 28 130 11" fill="none" stroke="#FEF9C3" stroke-width="1.8"/>
    <circle cx="130" cy="11" r="14" fill="url(#sa_flash)"/>
    <polygon points="130,3 131.8,9.2 138,11 131.8,12.8 130,19 128.2,12.8 122,11 128.2,9.2" fill="#FFFFFF"/>
    <rect y="65" width="244" height="7" fill="#120E20"/>`
  );
}

// #6 BITCOIN QUANTUM — Deep cyber-terminal navy + cyan fracture + red crash chart
function sceneBitcoinQuantum(w: number, h: number): string {
  return svgWrap(
    244,
    72,
    w,
    h,
    `<defs>
      <linearGradient id="btc_bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#060F22"/>
        <stop offset="60%" stop-color="#0F1F3E"/>
        <stop offset="100%" stop-color="#270E1E"/>
      </linearGradient>
      <radialGradient id="btc_cyan" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#0891B2" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="btc_area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    <rect width="244" height="72" fill="url(#btc_bg)"/>
    <g stroke="#334155" stroke-width="0.6" opacity="0.3">
      <line x1="0" y1="24" x2="244" y2="24"/><line x1="0" y1="48" x2="244" y2="48"/>
      <line x1="122" y1="0" x2="122" y2="72"/><line x1="184" y1="0" x2="184" y2="72"/>
    </g>
    <circle cx="46" cy="37" r="34" fill="url(#btc_cyan)"/>
    <g fill="none" stroke="#22D3EE" stroke-width="1" opacity="0.65">
      <ellipse cx="46" cy="37" rx="32" ry="11"/>
      <ellipse cx="46" cy="37" rx="32" ry="11" transform="rotate(58 46 37)"/>
      <ellipse cx="46" cy="37" rx="32" ry="11" transform="rotate(-58 46 37)"/>
    </g>
    <path d="M36 33 L36 25 C36 20 40 17 44 17 L44 21 C41.8 21 40 22.8 40 25 L40 33 Z" fill="#94A3B8"/>
    <path d="M31 33 L44.5 33 L42 40 L45 46 L42.5 53 L31 53 Q29 53 29 51 L29 35 Q29 33 31 33 Z" fill="#64748B" stroke="#CBD5E1" stroke-width="0.6"/>
    <path d="M58 32 L58 24 C58 19 54 16 49.5 16 L49.5 20 C52 20 54 21.8 54 24 L54 32 Z" fill="#94A3B8"/>
    <path d="M49 32 L61 32 Q63 32 63 34 L63 50 Q63 52 61 52 L47.5 52 L50 45 L47 39 Z" fill="#64748B" stroke="#CBD5E1" stroke-width="0.6"/>
    <path d="M48 14 L45 28 L48.5 36 L44 45 L47 58" fill="none" stroke="#22D3EE" stroke-width="3.2" opacity="0.55"/>
    <path d="M48 14 L45 28 L48.5 36 L44 45 L47 58" fill="none" stroke="#ECFEFF" stroke-width="1.3"/>
    <path d="M104 24 L126 27 L144 25 L164 36 L186 42 L208 53 L230 61 L230 72 L104 72 Z" fill="url(#btc_area)"/>
    <path d="M104 24 L126 27 L144 25 L164 36 L186 42 L208 53 L230 61" fill="none" stroke="#EF4444" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="230" cy="61" r="2.8" fill="#EF4444" stroke="#FFFFFF" stroke-width="1"/>
    <circle cx="98" cy="23" r="10.5" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1"/>
    <text x="98" y="27.5" text-anchor="middle" font-family="${SANS}" font-size="13.5" font-weight="900" fill="#451A03">₿</text>
    <rect x="136" y="5" width="102" height="20" rx="3.5" fill="#2A0B14" fill-opacity="0.95" stroke="#EF4444" stroke-width="1.2"/>
    <text x="187" y="18.6" text-anchor="middle" font-family="${SANS}" font-size="11.5" font-weight="800" fill="#FFFFFF"><tspan fill="#FCA5A5">-12%</tspan> · $52K</text>`
  );
}

// #7 NVIDIA SENATE — Warm architectural marble-slate Capitol palette (breaks dark monotony in Row 3!)
function sceneNvidiaSenate(w: number, h: number): string {
  return svgWrap(
    244,
    72,
    w,
    h,
    `<defs>
      <linearGradient id="nv_bg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#4A6482"/>
        <stop offset="48%" stop-color="#6B839E"/>
        <stop offset="68%" stop-color="#1E4B3E"/>
        <stop offset="100%" stop-color="#0D3328"/>
      </linearGradient>
      <radialGradient id="nv_glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#34D399" stop-opacity="0.58"/>
        <stop offset="100%" stop-color="#059669" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="nv_core" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#6EE7B7"/>
        <stop offset="50%" stop-color="#10B981"/>
        <stop offset="100%" stop-color="#047857"/>
      </linearGradient>
    </defs>
    <rect width="244" height="72" fill="url(#nv_bg)"/>
    <!-- Crisp marble-ivory U.S. Capitol dome left -->
    <line x1="44" y1="6.5" x2="44" y2="13" stroke="#F8FAFC" stroke-width="1.4"/>
    <rect x="40" y="13" width="8" height="6.5" rx="1" fill="#F1F5F9"/>
    <path d="M27 36 C27 18 61 18 61 36 Z" fill="#F8FAFC"/>
    <path d="M44 19 C54 19 61 26 61 36 L44 36 Z" fill="#CBD5E1" opacity="0.65"/>
    <rect x="26" y="36" width="36" height="12" fill="#F1F5F9"/>
    <g fill="#334155" opacity="0.75">
      <rect x="29" y="38.5" width="2.2" height="7.5"/><rect x="34" y="38.5" width="2.2" height="7.5"/>
      <rect x="39" y="38.5" width="2.2" height="7.5"/><rect x="44.5" y="38.5" width="2.2" height="7.5"/>
      <rect x="49.5" y="38.5" width="2.2" height="7.5"/><rect x="54.5" y="38.5" width="2.2" height="7.5"/>
    </g>
    <rect x="6" y="48" width="76" height="24" fill="#CBD5E1"/>
    <rect x="6" y="48" width="76" height="2.6" fill="#FFFFFF"/>
    <rect x="18" y="52" width="52" height="20" fill="#94A3B8"/>
    <!-- Walnut Senate witness dais & twin microphones center -->
    <path d="M104 54 C104 38 112 30 120 26" fill="none" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="122" cy="25" rx="4.2" ry="2.6" transform="rotate(-24 122 25)" fill="#0F172A" stroke="#F8FAFC" stroke-width="0.9"/>
    <circle cx="118.5" cy="26.5" r="1.3" fill="#EF4444"/>
    <path d="M138 54 C138 39 131 32 124 29" fill="none" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="122" cy="28.5" rx="3.8" ry="2.3" transform="rotate(20 122 28.5)" fill="#0F172A" stroke="#F8FAFC" stroke-width="0.9"/>
    <rect x="92" y="53" width="58" height="19" rx="2" fill="#7C3F21" stroke="#4A2311" stroke-width="1"/>
    <rect x="92" y="53" width="58" height="3.5" fill="#B45309"/>
    <!-- Gold PCB traces & glowing emerald AI GPU silicon die right -->
    <g stroke="#FDE047" stroke-width="1.25" fill="none" opacity="0.9">
      <path d="M174 22 L158 22 L150 14 L132 14"/>
      <path d="M174 36 L148 36"/>
      <path d="M220 22 L233 22 L244 15"/><path d="M220 36 L244 36"/>
      <path d="M220 50 L234 50 L244 59"/>
    </g>
    <circle cx="197" cy="36" r="34" fill="url(#nv_glow)"/>
    <rect x="174" y="13.5" width="46" height="45" rx="4" fill="#052E24" stroke="#FDE047" stroke-width="1.4"/>
    <rect x="182" y="21" width="30" height="30" rx="2.2" fill="url(#nv_core)" stroke="#A7F3D0" stroke-width="0.9"/>
    <g stroke="#064E3B" stroke-width="0.8" opacity="0.65">
      <line x1="192" y1="21" x2="192" y2="51"/><line x1="202" y1="21" x2="202" y2="51"/>
      <line x1="182" y1="31" x2="212" y2="31"/><line x1="182" y1="41" x2="212" y2="41"/>
    </g>
    <text x="197" y="39" text-anchor="middle" font-family="${SANS}" font-size="8.6" font-weight="900" fill="#ECFDF5">AI GPU</text>`
  );
}

// #8 NASA EUROPA CLIPPER — Deep cosmic black-navy with sunlit Atlantic Earth limb & banded Jupiter
function sceneEuropaClipper(w: number, h: number): string {
  return svgWrap(
    244,
    72,
    w,
    h,
    `<defs>
      <linearGradient id="eu_space" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#050B18"/>
        <stop offset="55%" stop-color="#0B1730"/>
        <stop offset="100%" stop-color="#132445"/>
      </linearGradient>
      <radialGradient id="eu_earth" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="55%" stop-color="#0284C7"/>
        <stop offset="100%" stop-color="#0C4A6E"/>
      </radialGradient>
      <linearGradient id="eu_jup" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FDE68A"/>
        <stop offset="30%" stop-color="#D97706"/>
        <stop offset="55%" stop-color="#FEF3C7"/>
        <stop offset="78%" stop-color="#B45309"/>
        <stop offset="100%" stop-color="#78350F"/>
      </linearGradient>
    </defs>
    <rect width="244" height="72" fill="url(#eu_space)"/>
    <g fill="#E2E8F0" opacity="0.78">
      <circle cx="18" cy="12" r="0.9"/><circle cx="48" cy="8" r="0.7"/><circle cx="88" cy="14" r="1"/>
      <circle cx="132" cy="9" r="0.8"/><circle cx="164" cy="20" r="0.7"/><circle cx="144" cy="54" r="0.9"/>
      <circle cx="182" cy="60" r="0.8"/><circle cx="234" cy="58" r="0.7"/><circle cx="72" cy="28" r="0.7"/>
    </g>
    <circle cx="38" cy="94" r="56" fill="none" stroke="#7DD3FC" stroke-width="3.2" opacity="0.48"/>
    <circle cx="38" cy="94" r="54" fill="url(#eu_earth)"/>
    <path d="M58 46 Q74 52 84 68 L62 72 Z" fill="#15803D" opacity="0.55"/>
    <path d="M10 58 Q30 50 52 58" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.6" stroke-linecap="round"/>
    <path d="M-4 46 C44 26 98 22 186 24" fill="none" stroke="#F59E0B" stroke-width="2.6" opacity="0.34"/>
    <path d="M-4 46 C44 26 98 22 186 24" fill="none" stroke="#FDE047" stroke-width="1.4" stroke-dasharray="4 2.5"/>
    <polygon points="187,24 180,20.8 181.5,24 180,27.2" fill="#FDE047"/>
    <g transform="translate(114, 26) rotate(-8)">
      <rect x="-32" y="-3.5" width="24" height="7" rx="0.8" fill="#1D4ED8" stroke="#93C5FD" stroke-width="0.7"/>
      <rect x="8" y="-3.5" width="24" height="7" rx="0.8" fill="#1D4ED8" stroke="#93C5FD" stroke-width="0.7"/>
      <rect x="-5.5" y="-5" width="11" height="10" rx="1.5" fill="#F59E0B" stroke="#FEF3C7" stroke-width="0.8"/>
      <ellipse cx="0" cy="-7" rx="5.5" ry="2.2" fill="#F8FAFC" stroke="#94A3B8" stroke-width="0.6"/>
    </g>
    <circle cx="215" cy="27" r="19" fill="url(#eu_jup)"/>
    <ellipse cx="220" cy="33" rx="4.5" ry="2.4" fill="#DC2626" opacity="0.8"/>
    <circle cx="192" cy="14" r="3.4" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="0.7"/>
    <rect x="112" y="48" width="76" height="16" rx="3" fill="#071226" fill-opacity="0.93" stroke="#38BDF8" stroke-width="1"/>
    <text x="150" y="59.2" text-anchor="middle" font-family="${SANS}" font-size="9.2" font-weight="800" fill="#BAE6FD">~3,200 KM · 9 INST.</text>`
  );
}

export function renderHeroSceneSvg(
  sceneId: string,
  width: number,
  height: number
): string {
  switch (sceneId) {
    case 'kyiv_mall':
      return sceneKyivMall(width, height);
    case 'kim_tianjin':
      return sceneKimTianjin(width, height);
    case 'nepal_floods':
      return sceneNepalFloods(width, height);
    case 'wmo_elnino':
      return sceneWmoElNino(width, height);
    case 'saudi_syria':
      return sceneSaudiSyria(width, height);
    case 'bitcoin_quantum':
      return sceneBitcoinQuantum(width, height);
    case 'nvidia_senate':
      return sceneNvidiaSenate(width, height);
    case 'europa_clipper':
      return sceneEuropaClipper(width, height);
    default:
      return svgWrap(244, 72, width, height, `<rect width="244" height="72" fill="#1E293B"/>`);
  }
}

let sparkSeq = 0;

export function renderSparklineSvg(
  values: number[],
  direction: SparkDirection,
  width = 40,
  height = 13
): string {
  const palette: Record<SparkDirection, string> = {
    up: '#10B981',
    down: '#EF4444',
    warn: '#F59E0B',
    flat: '#94A3B8',
  };
  const stroke = palette[direction];
  const gid = `sp_${++sparkSeq}_${direction}`;
  const padX = 2.5;
  const padY = 2;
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
        <stop offset="0%" stop-color="${stroke}" stop-opacity="0.38"/>
        <stop offset="100%" stop-color="${stroke}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <polygon points="${area}" fill="url(#${gid})"/>
    <polyline points="${line}" fill="none" stroke="${stroke}" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2" fill="${stroke}" stroke="#0F1D32" stroke-width="0.6"/>
  </svg>`;
}
