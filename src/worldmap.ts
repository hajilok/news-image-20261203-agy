import { REGION_STYLES, type RegionKey } from './stories.ts';

export interface MapPinInput {
  id: number;
  lat: number;
  lon: number;
  region: RegionKey;
  isHero: boolean;
}

interface PlacedPin extends MapPinInput {
  anchorX: number;
  anchorY: number;
  x: number;
  y: number;
  r: number;
}

// Clean hand-authored simplified continent outlines in [lon, lat] degrees
const CONTINENTS: Array<Array<[number, number]>> = [
  // North America
  [
    [-166, 65], [-152, 71], [-134, 69], [-115, 68], [-95, 68], [-82, 63],
    [-64, 60], [-55, 52], [-64, 44], [-71, 41], [-76, 35], [-81, 25],
    [-83, 30], [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-83, 10],
    [-78, 8], [-85, 11], [-94, 15], [-105, 20], [-112, 29], [-118, 34],
    [-124, 42], [-126, 49], [-136, 57], [-148, 61], [-161, 56], [-166, 60],
  ],
  // Greenland
  [
    [-52, 60], [-42, 60], [-32, 68], [-18, 76], [-24, 82], [-48, 82],
    [-62, 77], [-55, 68],
  ],
  // Caribbean
  [
    [-84, 22], [-75, 20], [-70, 19], [-68, 18], [-76, 18], [-83, 21],
  ],
  // South America
  [
    [-78, 9], [-72, 12], [-62, 10], [-51, 2], [-35, -6], [-39, -15],
    [-42, -23], [-53, -34], [-63, -41], [-68, -54], [-73, -53], [-74, -40],
    [-71, -20], [-81, -5], [-80, 2],
  ],
  // Europe (mainland)
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 57],
    [13, 55], [20, 55], [28, 60], [32, 68], [42, 67], [58, 68], [60, 55],
    [48, 46], [38, 45], [29, 41], [23, 38], [19, 40], [16, 44], [13, 45],
    [15, 40], [10, 44], [5, 43], [0, 39], [-5, 36],
  ],
  // Scandinavia
  [
    [5, 60], [10, 64], [18, 69], [28, 70], [30, 65], [22, 63], [18, 59],
    [13, 56], [10, 59],
  ],
  // UK & Ireland
  [
    [-6, 50], [-5, 55], [-2, 58], [1, 53], [0, 51],
  ],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [11, 33], [25, 32], [33, 31],
    [43, 12], [51, 11], [41, -1], [40, -15], [35, -24], [28, -33], [19, -35],
    [14, -22], [12, -6], [9, 4], [-8, 5], [-16, 11],
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -13], [48, -13], [44, -20],
  ],
  // Asia + Middle East + Russia
  [
    [29, 41], [36, 37], [35, 31], [43, 13], [54, 17], [60, 22], [50, 29],
    [56, 26], [66, 25], [73, 20], [77, 8], [81, 15], [88, 22], [93, 20],
    [98, 16], [101, 5], [104, 1], [102, 12], [109, 12], [108, 21], [118, 24],
    [122, 31], [119, 39], [126, 35], [129, 38], [135, 44], [142, 53], [160, 60],
    [176, 66], [165, 70], [135, 72], [105, 76], [75, 72], [58, 68], [60, 55],
    [48, 46], [38, 45],
  ],
  // Japan
  [
    [130, 32], [136, 34], [141, 38], [145, 43], [141, 44], [139, 39], [132, 34],
  ],
  // Philippines
  [
    [120, 18], [123, 15], [126, 7], [122, 7], [120, 14],
  ],
  // Indonesia & New Guinea
  [
    [96, 5], [105, -6], [115, -8], [114, -7], [104, -2], [98, 3],
  ],
  [
    [109, 1], [117, 6], [119, 0], [115, -3], [110, -3],
  ],
  [
    [131, -1], [141, -3], [150, -9], [147, -10], [138, -7], [132, -4],
  ],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [131, -32], [115, -34], [113, -26],
  ],
  // New Zealand
  [
    [167, -46], [174, -41], [178, -37], [174, -36], [171, -42],
  ],
];

function project(
  lon: number,
  lat: number,
  width: number,
  height: number,
  padX = 12,
  padTop = 10,
  padBottom = 10
): [number, number] {
  const usableW = width - padX * 2;
  const usableH = height - padTop - padBottom;
  const x = padX + ((lon + 180) / 360) * usableW;
  const clampedLat = Math.max(-56, Math.min(78, lat));
  const y = padTop + ((78 - clampedLat) / (78 - -56)) * usableH;
  return [x, y];
}

function resolvePinCollisions(pins: PlacedPin[], width: number, height: number): void {
  const minPadX = 12;
  const minPadY = 12;
  // Stage 1: iterative spring + repulsion to keep pins faithful to geographic regions
  for (let iter = 0; iter < 160; iter++) {
    for (let i = 0; i < pins.length; i++) {
      for (let j = i + 1; j < pins.length; j++) {
        const a = pins[i]!;
        const b = pins[j]!;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.01;
        const haloA = a.isHero ? 2.4 : 0.8;
        const haloB = b.isHero ? 2.4 : 0.8;
        const minDist = a.r + b.r + haloA + haloB + 1.8;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.56;
          const nx = dx / dist;
          const ny = dy / dist;
          const wA = a.isHero ? 0.32 : 0.68;
          const wB = b.isHero ? 0.32 : 0.68;
          const norm = wA + wB;
          a.x -= nx * push * (wA / norm);
          a.y -= ny * push * (wA / norm);
          b.x += nx * push * (wB / norm);
          b.y += ny * push * (wB / norm);
        }
      }
    }
    for (const p of pins) {
      p.x += (p.anchorX - p.x) * 0.025;
      p.y += (p.anchorY - p.y) * 0.025;
      p.x = Math.max(minPadX, Math.min(width - minPadX, p.x));
      p.y = Math.max(minPadY, Math.min(height - 25, p.y));
    }
  }
  // Stage 2: pure hard separation passes (no spring pull-back) guaranteeing ZERO touching circles
  for (let iter = 0; iter < 40; iter++) {
    let moved = false;
    for (let i = 0; i < pins.length; i++) {
      for (let j = i + 1; j < pins.length; j++) {
        const a = pins[i]!;
        const b = pins[j]!;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.01;
        const haloA = a.isHero ? 2.4 : 0.8;
        const haloB = b.isHero ? 2.4 : 0.8;
        const minDist = a.r + b.r + haloA + haloB + 1.8;
        if (dist < minDist) {
          moved = true;
          const push = (minDist - dist) * 0.52;
          const nx = dx / dist;
          const ny = dy / dist;
          a.x = Math.max(minPadX, Math.min(width - minPadX, a.x - nx * push));
          a.y = Math.max(minPadY, Math.min(height - 25, a.y - ny * push));
          b.x = Math.max(minPadX, Math.min(width - minPadX, b.x + nx * push));
          b.y = Math.max(minPadY, Math.min(height - 25, b.y + ny * push));
        }
      }
    }
    if (!moved) break;
  }
}

export function renderWorldMapSvg(
  pinsInput: MapPinInput[],
  width: number,
  height: number
): string {
  const oceanStart = '#C7DDF0';
  const oceanEnd = '#E2EEF8';
  const gridColor = 'rgba(30,64,104,0.16)';
  const landFill = '#EDE9DC';
  const landStroke = '#8F8978';
  const eqColor = 'rgba(185,28,28,0.28)';

  const graticules: string[] = [];
  for (const lat of [-30, 0, 30, 60]) {
    const [x1, y1] = project(-180, lat, width, height);
    const [x2, y2] = project(180, lat, width, height);
    const dash = lat === 0 ? 'stroke-dasharray="4 3"' : 'stroke-dasharray="2 3"';
    const col = lat === 0 ? eqColor : gridColor;
    graticules.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="0.8" ${dash}/>`);
  }
  for (const lon of [-120, -60, 0, 60, 120]) {
    const [x1, y1] = project(lon, 78, width, height);
    const [x2, y2] = project(lon, -56, width, height);
    graticules.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${gridColor}" stroke-width="0.7" stroke-dasharray="2 3"/>`);
  }

  // Highlight El Nino equatorial Pacific warm tongue directly on the map
  const [enX1, enY] = project(-165, 0, width, height);
  const [enX2] = project(-84, 0, width, height);
  const elNinoOval = `<ellipse cx="${((enX1 + enX2) / 2).toFixed(1)}" cy="${enY.toFixed(1)}" rx="${((enX2 - enX1) / 2).toFixed(1)}" ry="8.5" fill="url(#elNinoGlow)" opacity="0.78"/>`;

  const landPaths = CONTINENTS.map((poly) => {
    const pts = poly
      .map(([lon, lat]) => {
        const [px, py] = project(lon, lat, width, height);
        return `${px.toFixed(1)},${py.toFixed(1)}`;
      })
      .join(' ');
    return `<polygon points="${pts}" fill="${landFill}" stroke="${landStroke}" stroke-width="0.75" stroke-linejoin="round"/>`;
  }).join('\n    ');

  const placed: PlacedPin[] = pinsInput.map((p) => {
    const [ax, ay] = project(p.lon, p.lat, width, height);
    return {
      ...p,
      anchorX: ax,
      anchorY: ay,
      x: ax,
      y: ay,
      r: p.isHero ? 8.0 : 5.9,
    };
  });

  resolvePinCollisions(placed, width, height);

  const leaderLines = placed
    .filter((p) => Math.hypot(p.x - p.anchorX, p.y - p.anchorY) > p.r + 2.5)
    .map((p) => {
      const color = REGION_STYLES[p.region].color;
      return `<line x1="${p.anchorX.toFixed(1)}" y1="${p.anchorY.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${color}" stroke-width="0.9" opacity="0.7"/><circle cx="${p.anchorX.toFixed(1)}" cy="${p.anchorY.toFixed(1)}" r="1.6" fill="${color}"/>`;
    })
    .join('\n    ');

  // Draw wire pins first, gold-haloed hero pins on top
  const ordered = [...placed].sort((a, b) => Number(a.isHero) - Number(b.isHero));
  const pinMarkup = ordered
    .map((p) => {
      const color = REGION_STYLES[p.region].color;
      const fontSize = p.isHero ? 9.6 : 7.8;
      const halo = p.isHero
        ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(p.r + 2.2).toFixed(1)}" fill="none" stroke="#F59E0B" stroke-width="1.6"/>`
        : '';
      return `<g>
      ${halo}
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r.toFixed(1)}" fill="${color}" stroke="#FFFFFF" stroke-width="${p.isHero ? '1.4' : '0.95'}"/>
      <text x="${p.x.toFixed(1)}" y="${(p.y + (p.isHero ? 3.2 : 2.6)).toFixed(1)}" text-anchor="middle" font-family="Liberation Sans Narrow, Noto Sans, sans-serif" font-weight="800" font-size="${fontSize}" fill="#FFFFFF">${p.id}</text>
    </g>`;
    })
    .join('\n    ');

  const heroCount = pinsInput.filter((p) => p.isHero).length;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${oceanStart}"/>
      <stop offset="100%" stop-color="${oceanEnd}"/>
    </linearGradient>
    <radialGradient id="elNinoGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#DC2626" stop-opacity="0.88"/>
      <stop offset="65%" stop-color="#F97316" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#F97316" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#oceanGrad)"/>
  ${graticules.join('\n  ')}
  ${elNinoOval}
  <g>
    ${landPaths}
  </g>
  <g>
    ${leaderLines}
  </g>
  <g>
    ${pinMarkup}
  </g>
  <!-- Unified map legend matching exact pin styling (gold-haloed Hero pin vs solid Wire Brief pin) -->
  <g transform="translate(8, ${height - 21})">
    <rect width="206" height="15" rx="2.5" fill="rgba(12,25,44,0.90)"/>
    <circle cx="11" cy="7.5" r="5.3" fill="none" stroke="#F59E0B" stroke-width="1.3"/>
    <circle cx="11" cy="7.5" r="3.9" fill="#B91C1C" stroke="#FFFFFF" stroke-width="0.9"/>
    <text x="20" y="10.6" font-family="Noto Sans, sans-serif" font-size="8.2" font-weight="800" fill="#FFFFFF">1–${heroCount} HERO SCENES</text>
    <circle cx="106" cy="7.5" r="3.2" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="0.8"/>
    <text x="113" y="10.6" font-family="Noto Sans, sans-serif" font-size="8.2" font-weight="700" fill="#E2E8F0">${heroCount + 1}–${pinsInput.length} WIRE BRIEFS</text>
  </g>
  <g transform="translate(${width - 134}, 6)">
    <rect width="128" height="15" rx="2.5" fill="rgba(12,25,44,0.90)"/>
    <text x="64" y="10.5" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="8.3" font-weight="800" letter-spacing="0.4" fill="#F8FAFC">GLOBAL DISPATCH MAP</text>
  </g>
</svg>`;
}
