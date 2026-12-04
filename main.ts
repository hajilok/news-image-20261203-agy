import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

interface ImageMetrics {
  format: 'png' | 'jpeg';
  width: number;
  height: number;
  bytes: number;
  chunksValid: boolean;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(slice: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < slice.length; i++) {
    c = CRC_TABLE[(c ^ slice[i]!) & 0xff]! ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function verifyPngChunks(buf: Buffer): boolean {
  let offset = 8;
  let sawIend = false;
  while (offset + 12 <= buf.length) {
    const length = buf.readUInt32BE(offset);
    const end = offset + 12 + length;
    if (end > buf.length) return false;
    const typeAndData = buf.subarray(offset + 4, offset + 8 + length);
    const expectedCrc = buf.readUInt32BE(offset + 8 + length);
    if (crc32(typeAndData) !== expectedCrc) return false;
    const type = buf.subarray(offset + 4, offset + 8).toString('ascii');
    offset = end;
    if (type === 'IEND') {
      sawIend = true;
      break;
    }
  }
  return sawIend && offset === buf.length;
}

function inspectImage(buf: Buffer): ImageMetrics | null {
  if (buf.length >= 24 && buf.subarray(0, 8).equals(PNG_MAGIC)) {
    const chunkType = buf.subarray(12, 16).toString('ascii');
    if (chunkType !== 'IHDR') return null;
    return {
      format: 'png',
      width: buf.readUInt32BE(16),
      height: buf.readUInt32BE(20),
      bytes: buf.length,
      chunksValid: verifyPngChunks(buf),
    };
  }
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    let offset = 2;
    const hasEoi = buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9;
    while (offset + 9 <= buf.length && buf[offset] === 0xff) {
      const marker = buf[offset + 1]!;
      if (marker === 0xff) {
        offset += 1;
      } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
        offset += 2;
      } else if (
        marker >= 0xc0 &&
        marker <= 0xcf &&
        marker !== 0xc4 &&
        marker !== 0xc8 &&
        marker !== 0xcc
      ) {
        return {
          format: 'jpeg',
          width: buf.readUInt16BE(offset + 7),
          height: buf.readUInt16BE(offset + 5),
          bytes: buf.length,
          chunksValid: hasEoi,
        };
      } else if (marker === 0xd9 || marker === 0xda) {
        return null;
      } else {
        offset += 2 + buf.readUInt16BE(offset + 2);
      }
    }
  }
  return null;
}

function emitEntry(): void {
  const sourcePath = new URL('./entry.png', import.meta.url);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const targetPath = join(outDir, 'entry.png');

  const payload = readFileSync(sourcePath);
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, payload);

  const metrics = inspectImage(payload);
  const issues: string[] = [];
  if (payload.length > MAX_BYTES) {
    issues.push(`file size ${payload.length} exceeds ${MAX_BYTES} bytes`);
  }
  if (!metrics) {
    issues.push('unrecognized PNG/JPEG image header');
  } else {
    if (!metrics.chunksValid) {
      issues.push('incomplete image payload or invalid PNG chunk checksum');
    }
    if (
      metrics.width < 1 ||
      metrics.height < 1 ||
      metrics.width > MAX_DIMENSION ||
      metrics.height > MAX_DIMENSION
    ) {
      issues.push(`dimensions ${metrics.width}x${metrics.height} outside 1..${MAX_DIMENSION}`);
    }
  }
  if (issues.length > 0) {
    console.error(`entry.png validation warning: ${issues.join('; ')}`);
  }
}

emitEntry();
