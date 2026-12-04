// front-page-4-dec-2026 — make.fun news-image-20261204 entry.
//
// The picture is the entry.png sitting next to this file: a one-page broadsheet
// summing up Friday, 4 December 2026. This program copies it, byte for byte, to
// /output/entry.png (or to $MAKEFUN_OUTPUT_DIR/entry.png outside the grader),
// then re-reads the copy and reports its size, dimensions and SHA-256 so a
// local run shows exactly what the judge will see. No network, no clock, no
// randomness: two runs write identical bytes.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

copyFileSync(source, target);

const bytes = readFileSync(target);
const digest = createHash('sha256').update(bytes).digest('hex');
console.log(`entry.png: ${bytes.length} bytes, sha256 ${digest}`);

// Self-check against the gate's caps (1 MiB, 1024x1024, PNG or JPEG by magic).
const problems = checkPicture(bytes);
if (problems.length > 0) {
  for (const p of problems) console.error(`warning: ${p}`);
} else {
  console.log('entry.png: within gate limits');
}

function checkPicture(b: Buffer): string[] {
  const out: string[] = [];
  if (b.length > 1048576) out.push(`file is ${b.length} bytes, over the 1 MiB cap`);
  const isPng = b.length >= 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const isJpeg = b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  if (!isPng && !isJpeg) {
    out.push('file is neither PNG nor JPEG by its first bytes');
    return out;
  }
  if (isPng) {
    const w = b.readUInt32BE(16);
    const h = b.readUInt32BE(20);
    console.log(`entry.png: PNG, ${w}x${h} pixels`);
    if (w > 1024 || h > 1024) out.push(`PNG is ${w}x${h}, over the 1024x1024 cap`);
    if (w < 1 || h < 1) out.push(`PNG is ${w}x${h}, under the 1x1 minimum`);
  }
  if (isJpeg) console.log('entry.png: JPEG (dimensions not decoded by this check)');
  return out;
}
