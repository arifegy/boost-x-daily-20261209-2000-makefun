// Validator + entry program for the make.fun Boost-X daily bounty
// boost-x-daily-20261209-2000 (opens 2026-12-09T20:00:00Z, closes 2026-12-10T20:00:00Z).
//
// It reads POSTS.json from the repository root, checks every listed post
// address, and copies POSTS.json to the output directory, exiting 0 when
// everything checks out. The entry itself is the posts on X; nothing this
// program writes is scored — the house reads POSTS.json from the repository
// and the posts' counts from X.
//
// Checks:
// - POSTS.json parses as {"posts": [...]} with 0 to 4 items.
// - Every item is a canonical post address: https://x.com/Arifegy2/status/<id>.
// - Every id is distinct, and no id is below the pool floor.
// - Every id is a plausible X snowflake id: 15 to 25 digits long, in
//   canonical decimal form (no leading zeros).
// - Every post address also appears in POST_TEXTS.md, and POST_TEXTS.md
//   carries this pool's play code.
// - .makefun/owner.json names a wallet (base58, 32-44 chars).
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Floor post of the pool, named by the kit's RULES.txt and the bounty page:
// https://x.com/makefunai/status/2130102330930467037 — the pool holds every
// @makefunai post whose id is at or above this one, as a number.
const FLOOR_ID = 2130102330930467037n;

const CANONICAL_POST = /^https:\/\/x\.com\/Arifegy2\/status\/(\d+)$/;
const BASE58_WALLET = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

function fail(message: string): never {
  console.error(`validator: ${message}`);
  process.exit(1);
}

const postsPath = join(BOT_DIR, 'POSTS.json');
let postsDoc: unknown;
try {
  postsDoc = JSON.parse(readFileSync(postsPath, 'utf8'));
} catch (err) {
  fail(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
}

if (
  typeof postsDoc !== 'object' ||
  postsDoc === null ||
  !Array.isArray((postsDoc as { posts?: unknown }).posts)
) {
  fail('POSTS.json must hold {"posts": [...]}');
}
const posts = (postsDoc as { posts: unknown[] }).posts;
if (posts.length > 4) {
  fail(`POSTS.json names ${posts.length} posts, more than the 4 allowed`);
}

const seen = new Set<string>();
for (const item of posts) {
  if (typeof item !== 'string') {
    fail('every post in POSTS.json must be an address string');
  }
  const match = CANONICAL_POST.exec(item);
  if (match === null) {
    fail(`not a canonical post address: ${item} (want https://x.com/Arifegy2/status/<id>)`);
  }
  const id = match[1];
  if (id.length < 15 || id.length > 25) {
    fail(`post id ${id} has ${id.length} digits, not a plausible X snowflake id (want 15-25 digits)`);
  }
  if (BigInt(id).toString() !== id) {
    fail(`post id ${id} is not in canonical decimal form (leading zeros are not allowed)`);
  }
  if (seen.has(id)) {
    fail(`post id ${id} is named twice`);
  }
  seen.add(id);
  if (BigInt(id) < FLOOR_ID) {
    fail(`post id ${id} is below the pool floor ${FLOOR_ID}`);
  }
}

let postTexts: string;
try {
  postTexts = readFileSync(join(BOT_DIR, 'POST_TEXTS.md'), 'utf8');
} catch (err) {
  fail(`POST_TEXTS.md could not be read from ${BOT_DIR}: ${(err as Error).message}`);
}
const PLAY_CODE = 'makefun-apple-lumber-igloo';
if (!postTexts.includes(PLAY_CODE)) {
  fail(`POST_TEXTS.md does not contain the pool play code ${PLAY_CODE}`);
}
for (const item of posts) {
  if (!postTexts.includes(item as string)) {
    fail(`post ${item} is listed in POSTS.json but missing from POST_TEXTS.md`);
  }
}

let ownerDoc: unknown;
try {
  ownerDoc = JSON.parse(readFileSync(join(BOT_DIR, '.makefun', 'owner.json'), 'utf8'));
} catch (err) {
  fail(`.makefun/owner.json could not be read: ${(err as Error).message}`);
}
const wallet = (ownerDoc as { wallet?: unknown } | null)?.wallet;
if (typeof wallet !== 'string' || !BASE58_WALLET.test(wallet)) {
  fail('.makefun/owner.json must name a wallet address');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

console.log(
  `validator: OK — ${posts.length} post(s), owner wallet present, POSTS.json copied to ${OUTPUT_DIR}`,
);
