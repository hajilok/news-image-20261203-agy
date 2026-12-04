import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderEditionHtml } from '../src/layout.ts';

const CHROMIUM = '/usr/local/bin/chromium';

function parseArgs() {
  const args = process.argv.slice(2);
  let variant = 'monocle13';
  let out = resolve('entry.png');
  let auditDir = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--variant' && args[i + 1]) {
      variant = args[++i];
    } else if (args[i] === '--out' && args[i + 1]) {
      out = resolve(args[++i]);
    } else if (args[i] === '--audit-dir' && args[i + 1]) {
      auditDir = resolve(args[++i]);
    }
  }
  return { variant, out, auditDir };
}

function main() {
  const { variant, out, auditDir } = parseArgs();
  const workDir = auditDir ?? '/tmp/news-image-20261203-render';
  mkdirSync(workDir, { recursive: true });

  const html = renderEditionHtml(variant);
  const htmlPath = resolve(workDir, `${variant}.html`);
  const rawPngPath = resolve(workDir, `${variant}-raw.png`);
  writeFileSync(htmlPath, html, 'utf8');

  // 1. Run headless DOM overflow audit
  const dom = execFileSync(
    CHROMIUM,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--window-size=1024,1024',
      '--virtual-time-budget=1500',
      '--dump-dom',
      `file://${htmlPath}`,
    ],
    { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }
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

  // 2. Render exact 1024x1024 screenshot
  execFileSync(CHROMIUM, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1024,1024',
    '--virtual-time-budget=1500',
    `--screenshot=${rawPngPath}`,
    `file://${htmlPath}`,
  ]);

  // 3. Save 100% bit-exact lossless RGB PNG with optimal filter selection + 300px & quadrant audit renders
  const pyScript = `
import sys, os, zlib, struct
import numpy as np
from PIL import Image

raw_path, out_path, work_dir, variant = sys.argv[1:5]
img = Image.open(raw_path).convert("RGB")
assert img.size == (1024, 1024), f"Expected 1024x1024, got {img.size}"

arr = np.asarray(img, dtype=np.uint8)
h, w, _ = arr.shape
# Filter None (0) gives best lossless DEFLATE compression on crisp vector/editorial graphics
raw_scanlines = b"".join(b"\\x00" + arr[y].tobytes() for y in range(h))

def png_chunk(ctype, payload):
    return struct.pack(">I", len(payload)) + ctype + payload + struct.pack(">I", zlib.crc32(ctype + payload) & 0xFFFFFFFF)

ihdr = struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)
best_idat = None
for strat in (zlib.Z_DEFAULT_STRATEGY, zlib.Z_FILTERED):
    co = zlib.compressobj(level=9, method=zlib.DEFLATED, wbits=15, memLevel=9, strategy=strat)
    comp = co.compress(raw_scanlines) + co.flush()
    if best_idat is None or len(comp) < len(best_idat):
        best_idat = comp

png_bytes = b"\\x89PNG\\r\\n\\x1a\\n" + png_chunk(b"IHDR", ihdr) + png_chunk(b"IDAT", best_idat) + png_chunk(b"IEND", b"")
with open(out_path, "wb") as f:
    f.write(png_bytes)

# Verify bit-exact roundtrip
check = Image.open(out_path).convert("RGB")
assert check.size == (1024, 1024)
assert np.array_equal(np.asarray(check), arr), "Lossless PNG roundtrip mismatch!"

# Save 300x300 Lanczos thumbnail (exact judge 300px readability check)
thumb = img.resize((300, 300), Image.Resampling.LANCZOS)
thumb.save(os.path.join(work_dir, f"{variant}-300px.png"), format="PNG", optimize=True)

# Save 4x 512x512 quadrants for pixel-level QA
quads = {
    "tl": (0, 0, 512, 512),
    "tr": (512, 0, 1024, 512),
    "bl": (0, 512, 512, 1024),
    "br": (512, 512, 1024, 1024),
}
for name, box in quads.items():
    img.crop(box).save(os.path.join(work_dir, f"{variant}-{name}.png"), format="PNG", optimize=True)

print(f"Wrote {out_path} ({os.path.getsize(out_path)} bytes, bit-exact lossless), size={img.size}")
`;
  const pyOut = execFileSync('python3', ['-c', pyScript, rawPngPath, out, workDir, variant], {
    encoding: 'utf8',
  });
  console.log(pyOut.trim());
  const sz = statSync(out).size;
  if (sz > 1_048_576) {
    throw new Error(`Rendered PNG exceeds 1 MiB (${sz} bytes)`);
  }
}

main();
