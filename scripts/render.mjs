import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { renderEditionHtml } from '../src/layout.ts';
import { HERO_STORIES } from '../src/stories.ts';

const CHROMIUM = '/usr/local/bin/chromium';

// Per-scene editorial framing positions (calibrated to visual focal bands)
const SCENE_OBJECT_POSITIONS = {
  'scene01_kyiv.png': 'center 52%',
  'scene02_kim.png': 'center 55%',
  'scene03_nepal.png': 'center 58%',
  'scene05_saudi.png': 'center 60%',
  'scene06_crypto.png': 'center 52%',
  'scene07_senate.png': 'center 48%',
  'scene08_europa.png': 'center 50%',
  'scene09_eumeta.png': 'center 67%',
  'scene10_caracas.png': 'center 56%',
  'scene11_ethiopia.png': 'center 52%',
  'scene13_papua.png': 'center 52%',
};

function parseArgs() {
  const args = process.argv.slice(2);
  let variant = 'edition29';
  let out = resolve('entry.png');
  let auditDir = null;
  let artDir = '/tmp/r3-art';
  let format = 'auto'; // 'auto' | 'png' | 'jpeg'
  let scale = 2; // 2x supersampling -> Lanczos downsample to 1024x1024
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--variant' && args[i + 1]) {
      variant = args[++i];
    } else if (args[i] === '--out' && args[i + 1]) {
      out = resolve(args[++i]);
    } else if (args[i] === '--audit-dir' && args[i + 1]) {
      auditDir = resolve(args[++i]);
    } else if (args[i] === '--art-dir' && args[i + 1]) {
      artDir = resolve(args[++i]);
    } else if (args[i] === '--format' && args[i + 1]) {
      format = args[++i];
    } else if (args[i] === '--scale' && args[i + 1]) {
      scale = Number(args[++i]) || 2;
    }
  }
  return { variant, out, auditDir, artDir, format, scale };
}

function loadArtAssets(artDir) {
  const assets = {};
  for (const story of HERO_STORIES) {
    if (!story.artFile) continue;
    const p = resolve(artDir, story.artFile);
    if (!existsSync(p)) {
      console.warn(`[art] Missing ${p}`);
      continue;
    }
    const buf = readFileSync(p);
    const ext = extname(p).toLowerCase();
    const mime =
      buf[0] === 0xff && buf[1] === 0xd8
        ? 'image/jpeg'
        : ext === '.jpg' || ext === '.jpeg'
          ? 'image/jpeg'
          : 'image/png';
    assets[story.artFile] = {
      dataUri: `data:${mime};base64,${buf.toString('base64')}`,
      objectPosition: SCENE_OBJECT_POSITIONS[story.artFile] ?? 'center center',
    };
  }
  return assets;
}

function main() {
  const { variant, out, auditDir, artDir, format, scale } = parseArgs();
  const workDir = auditDir ?? '/tmp/news-image-20261203-render';
  mkdirSync(workDir, { recursive: true });

  const artAssets = loadArtAssets(artDir);
  const html = renderEditionHtml(variant, artAssets);
  const htmlPath = resolve(workDir, `${variant}.html`);
  const rawPngPath = resolve(workDir, `${variant}-raw.png`);
  writeFileSync(htmlPath, html, 'utf8');

  // 1. Run headless DOM overflow audit at 1x exact 1024x1024 layout
  const dom = execFileSync(
    CHROMIUM,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--window-size=1024,1024',
      '--virtual-time-budget=2000',
      '--dump-dom',
      `file://${htmlPath}`,
    ],
    { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 }
  );

  const match = dom.match(/id="__overflow_audit"\s+data-overflows="([^"]*)"/);
  if (match && match[1]) {
    const decoded = match[1]
      .replaceAll('&quot;', '"')
      .replaceAll('&amp;', '&')
      .replaceAll('&lt;', '<')
      .replaceAll('&gt;', '>');
    const overflows = JSON.parse(decoded);
    console.log(`[${variant}] Overflow audit count: ${overflows.length}`);
    if (overflows.length > 0) {
      for (const ov of overflows) {
        console.log('  OVERFLOW:', JSON.stringify(ov));
      }
    }
  } else {
    console.warn(`[${variant}] Overflow audit marker not found in DOM`);
  }

  // 2. Render supersampled screenshot (2048x2048 when scale=2 -> crisp Lanczos downsample to 1024x1024)
  execFileSync(CHROMIUM, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--hide-scrollbars',
    `--force-device-scale-factor=${scale}`,
    '--window-size=1024,1024',
    '--virtual-time-budget=2000',
    `--screenshot=${rawPngPath}`,
    `file://${htmlPath}`,
  ]);

  // 3. Downsample & encode cleanly under 1 MiB (lossless PNG if <= 900KB, else crisp 4:4:4 JPEG per RULES.txt)
  const pyScript = `
import io, os, sys, zlib, struct
import numpy as np
from PIL import Image

raw_path, out_path, work_dir, variant, fmt = sys.argv[1:6]
raw = Image.open(raw_path).convert("RGB")
if raw.size != (1024, 1024):
    img = raw.resize((1024, 1024), Image.Resampling.LANCZOS)
else:
    img = raw

def build_png(pil_img):
    buf = io.BytesIO()
    pil_img.save(buf, format="PNG", optimize=True, compress_level=9)
    return buf.getvalue()

def build_jpeg(pil_img, quality=93):
    buf = io.BytesIO()
    # subsampling=0 (4:4:4) eliminates chroma bleed around razor-sharp serif/sans text!
    pil_img.save(buf, format="JPEG", quality=quality, subsampling=0, optimize=True, progressive=False)
    return buf.getvalue()

chosen_fmt = None
chosen_bytes = None

if fmt == "png":
    chosen_bytes = build_png(img)
    chosen_fmt = "PNG"
elif fmt == "jpeg":
    for q in (94, 92, 90, 88):
        cand = build_jpeg(img, q)
        if len(cand) <= 950_000:
            chosen_bytes = cand
            chosen_fmt = f"JPEG(q={q},4:4:4)"
            break
else:
    png_bytes = build_png(img)
    if len(png_bytes) <= 920_000:
        chosen_bytes = png_bytes
        chosen_fmt = "PNG"
    else:
        for q in (93, 92, 90, 88, 86):
            cand = build_jpeg(img, q)
            if len(cand) <= 645_000:
                chosen_bytes = cand
                chosen_fmt = f"JPEG(q={q},4:4:4)"
                break
        if chosen_bytes is None:
            chosen_bytes = build_jpeg(img, 85)
            chosen_fmt = "JPEG(q=85,4:4:4)"

with open(out_path, "wb") as f:
    f.write(chosen_bytes)

# Reload the FINAL encoded file for visual audit thumbnails & quadrants (true WYSIWYG QA!)
final_img = Image.open(out_path).convert("RGB")
assert final_img.size == (1024, 1024), f"Expected 1024x1024, got {final_img.size}"

thumb = final_img.resize((300, 300), Image.Resampling.LANCZOS)
thumb.save(os.path.join(work_dir, f"{variant}-300px.png"), format="PNG", optimize=True)

quads = {
    "tl": (0, 0, 512, 512),
    "tr": (512, 0, 1024, 512),
    "bl": (0, 512, 512, 1024),
    "br": (512, 512, 1024, 1024),
}
for name, box in quads.items():
    final_img.crop(box).save(os.path.join(work_dir, f"{variant}-{name}.png"), format="PNG", optimize=True)

print(f"Wrote {out_path} ({len(chosen_bytes)} bytes, {chosen_fmt}, raw={raw.size}->1024x1024)")
`;
  const pyOut = execFileSync(
    'python3',
    ['-c', pyScript, rawPngPath, out, workDir, variant, format],
    { encoding: 'utf8' }
  );
  console.log(pyOut.trim());
  const sz = statSync(out).size;
  if (sz > 1_048_576) {
    throw new Error(`Rendered output exceeds 1 MiB (${sz} bytes)`);
  }
}

main();
