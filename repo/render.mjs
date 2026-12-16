#!/usr/bin/env node
// Renders news.html into entry.png with headless Google Chrome and checks the result.
// Node 22, standard library only. Run with: node render.mjs

import { spawnSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const HTML = join(HERE, 'news.html');
const PNG = join(HERE, 'entry.png');

const MAX_BYTES = 1024 * 1024; // 1 MiB
const MAX_DIM = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message) {
  console.error('render: ' + message);
  process.exit(1);
}

const result = spawnSync(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1024,1024',
    '--virtual-time-budget=3000',
    `--screenshot=${PNG}`,
    `file://${HTML}`,
  ],
  { stdio: 'inherit' },
);

if (result.error) fail(`could not run Chrome (${result.error.message})`);
if (result.status !== 0) fail(`Chrome exited with status ${result.status}`);

let bytes;
try {
  bytes = readFileSync(PNG);
} catch (err) {
  fail(`no screenshot at ${PNG} (${err.message})`);
}

if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail('entry.png is not a PNG');
}
if (bytes.subarray(12, 16).toString('latin1') !== 'IHDR') {
  fail('entry.png has no IHDR chunk');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_DIM || height > MAX_DIM) {
  fail(`entry.png is ${width}x${height}, larger than ${MAX_DIM}x${MAX_DIM}`);
}
if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length} bytes, larger than ${MAX_BYTES}`);
}

console.log(
  `render: OK - entry.png is a PNG of ${width}x${height} pixels, ` +
    `${bytes.length} bytes (limit ${MAX_BYTES}).`,
);
