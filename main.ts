// news-image-20261203 entry (Node 22, standard library only).
// The image is the entry.png beside this file: a flat-colour newspaper
// front page summing up Thursday 3 December 2026, drawn with PIL by
// build_image.py. This program copies it to the output directory.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// The gate caps the image at 1 MiB; refuse to hand the grader anything
// over the limit instead of letting it fail silently downstream.
const MAX_BYTES = 1048576;

const srcPath = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Create the output directory if needed; never delete it (the grader
// bind-mounts it, so removing it fails with EBUSY).
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.png');

// The source must exist and be non-empty; a missing or truncated source
// would otherwise silently produce an invalid entry.
const srcSize = statSync(srcPath).size;
if (srcSize === 0) {
  console.error(`error: source entry.png is empty (${srcPath})`);
  process.exit(1);
}
copyFileSync(srcPath, outPath);
const outSize = statSync(outPath).size;

// Verify the copy landed intact: the output must match the source
// byte-for-byte (full sha256, not just size) before the entry is
// considered done.
const srcHash = createHash('sha256').update(readFileSync(srcPath)).digest('hex');
const outHash = createHash('sha256').update(readFileSync(outPath)).digest('hex');
if (outHash !== srcHash) {
  console.error(`error: entry.png copy mismatch: sha256 ${outHash} != source ${srcHash}`);
  process.exit(1);
}

// The gate caps the image at 1 MiB (1048576 bytes).
if (outSize > MAX_BYTES) {
  console.error(`error: entry.png is ${outSize} bytes, over the 1 MiB gate limit`);
  process.exit(1);
}

// Validate the output is a real PNG: the 8-byte magic signature must be
// 89 50 4E 47 0D 0A 1A 0A. A truncated or mis-copied file would fail here
// instead of reaching the judges as a corrupt entry.
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const header = readFileSync(outPath).subarray(0, 8);
if (!header.equals(pngMagic)) {
  console.error(`error: ${outPath} is not a valid PNG (bad magic signature)`);
  process.exit(1);
}

console.log(`wrote ${outPath} (${outSize} bytes, PNG verified)`);
