// main.ts — entrypoint for the news-image-20261203 entry.
//
// The front page is the image file entry.png that sits next to this program:
// THE WORLD TODAY, a flat-colour 1024x1024 newspaper front page summing up
// Thursday 3 December 2026 in six stories. This program does not draw the
// page; it checks the image is the PNG it claims to be, inside the
// competition's size caps, and copies it byte for byte to the output
// directory the grader provides. Copying keeps the run deterministic: the
// same input bytes always produce the same output bytes.
//
// Run it locally by making an output folder, pointing MAKEFUN_OUTPUT_DIR
// at it, and running node main.ts. The grader sets MAKEFUN_OUTPUT_DIR
// itself; when it is unset this program uses a folder named "out".

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1024;

function repoRoot(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv.length > 0 ? fromEnv : "out";
}

function pngSize(bytes: Buffer): { width: number; height: number } {
  if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error("entry.png is not a PNG file: bad signature");
  }
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

function main(): void {
  const root = repoRoot();
  const source = join(root, "entry.png");
  const bytes = readFileSync(source);
  if (bytes.length > MAX_BYTES) {
    throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
  }
  const size = pngSize(bytes);
  if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    throw new Error(`entry.png is ${size.width}x${size.height}, over the 1024x1024 cap`);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.png");
  writeFileSync(target, bytes);
  const written = statSync(target).size;
  const writtenBack = readFileSync(target);
  if (!writtenBack.equals(bytes)) {
    throw new Error(`wrote ${target} but the bytes read back differ from entry.png`);
  }
  const digest = createHash("sha256").update(bytes).digest("hex");
  console.log(`wrote ${target} (${size.width}x${size.height}, ${written} bytes, sha256 ${digest})`);
}

main();
