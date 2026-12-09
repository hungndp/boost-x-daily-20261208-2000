// Entry program for the boost-x-daily-20261208-2000 bounty (Node 22, stdlib only).
//
// It reads POSTS.json from the repository root, checks the list is well formed,
// and copies it to the output directory so the grader can read it back.
// Nothing the program writes is scored: the house reads POSTS.json from the
// repository and the posts themselves from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const STATUS_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POSTS.json');
let sourceBytes: Buffer;
try {
  sourceBytes = readFileSync(sourcePath);
} catch (err) {
  fail(`could not read ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(sourceBytes.toString('utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
  fail('POSTS.json must be an object with a "posts" list');
}
const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be a list of post addresses');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must hold 1 to 4 addresses, found ${posts.length}`);
}
for (const post of posts) {
  if (typeof post !== 'string' || !STATUS_URL.test(post)) {
    fail(`not an X status address: ${String(post)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  fail('"posts" names the same address more than once');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outputPath = join(OUTPUT_DIR, 'POSTS.json');
try {
  writeFileSync(outputPath, sourceBytes);
} catch (err) {
  fail(`could not write ${outputPath}: ${(err as Error).message}`);
}

let copiedBytes: Buffer;
try {
  copiedBytes = readFileSync(outputPath);
} catch (err) {
  fail(`could not read back ${outputPath}: ${(err as Error).message}`);
}
if (!copiedBytes.equals(sourceBytes)) {
  fail(`${outputPath} differs from ${sourcePath} after copying`);
}
