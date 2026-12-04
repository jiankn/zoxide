import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const KIT_VERSION = '1.0.1';
const ARCHIVE_ROOT = `terminal-nav-kit-v${KIT_VERSION}`;
const [sourceDir, outputDir] = process.argv.slice(2);
if (!sourceDir || !outputDir) {
  throw new Error('Usage: npm run build:kit -- <private-source-directory> <private-output-directory>');
}
const SOURCE_DIR = fs.realpathSync(sourceDir);
const OUT_DIR = fs.realpathSync(outputDir);
const PUBLIC_ROOT = fs.realpathSync(ROOT);
for (const directory of [SOURCE_DIR, OUT_DIR]) {
  const relative = path.relative(PUBLIC_ROOT, directory);
  if (!relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative)) {
    throw new Error('Kit source and ZIP output must both be outside the public repository.');
  }
}
const OUT_TS = path.join(ROOT, 'lib', 'kit', 'bundle-manifest.generated.ts');

// Standard IEEE 802.3 CRC32 table
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[i] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function walkFiles(dir, baseDir = dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name));
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(full, baseDir));
    } else if (entry.isFile()) {
      const rel = path.relative(baseDir, full).replace(/\\/g, '/');
      files.push({ full, rel });
    }
  }
  return files;
}

function createZipBuffer(files) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  // Fixed DOS timestamp: 2026-12-03 00:00:00 (deterministic build)
  const dosTime = 0;
  const dosDate = ((2026 - 1980) << 9) | (12 << 5) | 3;

  for (const file of files) {
    let raw = fs.readFileSync(file.full);
    // Normalize CRLF -> LF for shell & markdown files so macOS/Linux scripts never break
    if (/\.(sh|zsh|md)$/i.test(file.rel)) {
      raw = Buffer.from(raw.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
    }

    const nameBuf = Buffer.from(`${ARCHIVE_ROOT}/${file.rel}`, 'utf8');
    const compressed = zlib.deflateRawSync(raw, { level: 9 });
    const checksum = crc32(raw);

    const isExecutable = file.rel.startsWith('scripts/') && file.rel.endsWith('.sh');
    const unixMode = isExecutable ? 0o100755 : 0o100644;
    const externalAttr = (unixMode << 16) >>> 0;

    // Local file header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4); // version needed
    localHeader.writeUInt16LE(0x0800, 6); // UTF-8 flag
    localHeader.writeUInt16LE(8, 8); // deflate
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(raw.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, nameBuf, compressed);

    // Central directory header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE((3 << 8) | 20, 4); // version made by: Unix
    centralHeader.writeUInt16LE(20, 6); // version needed
    centralHeader.writeUInt16LE(0x0800, 8); // UTF-8 flag
    centralHeader.writeUInt16LE(8, 10); // deflate
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(raw.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(externalAttr, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);

    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const centralDir = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDir, eocd]);
}

if (!fs.existsSync(SOURCE_DIR)) {
  throw new Error(`Kit source directory not found: ${SOURCE_DIR}`);
}

const files = walkFiles(SOURCE_DIR);
if (files.length === 0) throw new Error('The kit source directory is empty.');
const zipBuf = createZipBuffer(files);
const sha256 = crypto.createHash('sha256').update(zipBuf).digest('hex');
const archivePath = path.join(OUT_DIR, `${ARCHIVE_ROOT}.zip`);
fs.writeFileSync(archivePath, zipBuf);
const tsContent = `// AUTO-GENERATED by scripts/build-kit-bundle.mjs — do not edit manually.
// Public release metadata. The ZIP is built and stored outside this repository.

export const KIT_BUNDLE_VERSION = ${JSON.stringify(KIT_VERSION)};
export const KIT_BUNDLE_FILENAME = ${JSON.stringify(`${ARCHIVE_ROOT}.zip`)};
export const KIT_BUNDLE_SHA256 = ${JSON.stringify(sha256)};
export const KIT_BUNDLE_BYTES = ${zipBuf.length};
export const KIT_BUNDLE_FILE_COUNT = ${files.length};
export const KIT_BUNDLE_FILES = ${JSON.stringify(files.map((f) => f.rel), null, 2)} as const;
`;

fs.writeFileSync(OUT_TS, tsContent, 'utf8');
console.log(`Built ${archivePath}: ${files.length} files, ${zipBuf.length} bytes, sha256=${sha256}`);
