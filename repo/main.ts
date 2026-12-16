// The entry for the make.fun competition news-image-20261117: one image that sums up
// the world news of Tuesday 17 November 2026. The image is entry.png beside this file,
// drawn by news.html (see render.mjs). Node 22, standard library only.
//
// The gate takes a whole PNG or JPEG of at most 1 MiB and 1024 by 1024 pixels, and the
// judge sees exactly the bytes copied. So this program checks the file it ships before
// it copies it to the output directory:
//
//   MAKEFUN_OUTPUT_DIR=/output node main.ts
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=/tmp node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1024 * 1024; // 1 MiB
const MAX_DIM = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const source = new URL('./entry.png', import.meta.url);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destination = join(outputDir, 'entry.png');

function fail(message) {
  console.error('main: ' + message);
  process.exit(1);
}

let bytes: Buffer;
try {
  bytes = readFileSync(source);
} catch (err: any) {
  fail(`entry.png is missing beside this program (${err?.message ?? err})`);
}

if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail('entry.png is not a PNG file');
}
if (bytes.subarray(12, 16).toString('latin1') !== 'IHDR') {
  fail('entry.png has no IHDR chunk, so its size cannot be read');
}
if (bytes.subarray(bytes.length - 8, bytes.length - 4).toString('latin1') !== 'IEND') {
  fail('entry.png is not a whole PNG: it has no IEND chunk');
}

const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_DIM || height > MAX_DIM) {
  fail(`entry.png is ${width}x${height} pixels, above the ${MAX_DIM}x${MAX_DIM} limit`);
}
if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length} bytes, above the ${MAX_BYTES} byte limit`);
}

try {
  copyFileSync(source, destination);
} catch (err: any) {
  fail(`could not write ${destination} (${err?.message ?? err})`);
}

console.log(`main: wrote ${destination} - a ${width}x${height} PNG of ${bytes.length} bytes`);
