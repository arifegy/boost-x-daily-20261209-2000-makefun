// Entry checker for the Boost-X daily bounty submission.
//
// The submission is just a small JSON manifest listing the quote posts
// that were published for this edition, plus the owner record that ties
// the entry to its payout wallet. This script verifies both files and,
// when everything lines up, stages the manifest into the output folder
// for the bundler.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const EDITION_FLOOR = 2130102330930467037n;
const EXPECTED_WALLET = "61VZ58j41scH19otz4P33a8Fd3g5gD6arbW4osxQM3Ee";
const STATUS_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;
const PLAY_CODE = "makefun-apple-lumber-igloo";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function loadJson(path: string, label: string): unknown {
  if (!existsSync(path)) {
    fail(`${label} not found at ${path}`);
  }
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    fail(`${label} at ${path} is not valid JSON`);
  }
}

// --- Manifest -----------------------------------------------------------

const manifestPath = join(botDir, "POSTS.json");
const manifest = loadJson(manifestPath, "POSTS.json");

if (typeof manifest !== "object" || manifest === null || Array.isArray(manifest)) {
  fail("POSTS.json must contain a JSON object");
}

const posts: unknown = (manifest as Record<string, unknown>).posts;

if (!Array.isArray(posts)) {
  fail('POSTS.json must have a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must list between 1 and 4 posts, found ${posts.length}`);
}

let sharedHandle: string | null = null;
const seenIds = new Set<string>();

for (const [index, entry] of posts.entries()) {
  const where = `posts[${index}]`;

  if (typeof entry !== "string") {
    fail(`${where} must be a string URL`);
  }

  const match = STATUS_URL.exec(entry);
  if (match === null) {
    fail(
      `${where} is not a canonical X status URL ` +
        `(expected https://x.com/<handle>/status/<id>): ${entry}`,
    );
  }

  const [, handle, idText] = match;

  if (idText.length > 1 && idText.startsWith("0")) {
    fail(`${where} has a post id with leading zeros: ${entry}`);
  }

  if (sharedHandle === null) {
    sharedHandle = handle;
  } else if (handle !== sharedHandle) {
    fail(
      `${where} belongs to @${handle}, but earlier posts belong to ` +
        `@${sharedHandle}; all posts must share one handle`,
    );
  }

  if (seenIds.has(idText)) {
    fail(`${where} repeats post id ${idText}; ids must be distinct`);
  }
  seenIds.add(idText);

  if (BigInt(idText) < EDITION_FLOOR) {
    fail(
      `${where} post id ${idText} predates this edition ` +
        `(minimum ${EDITION_FLOOR.toString()})`,
    );
  }
}

// --- Owner record -------------------------------------------------------

const ownerPath = join(botDir, ".makefun", "owner.json");
const owner = loadJson(ownerPath, ".makefun/owner.json");

if (typeof owner !== "object" || owner === null || Array.isArray(owner)) {
  fail(".makefun/owner.json must contain a JSON object");
}

const wallet: unknown = (owner as Record<string, unknown>).wallet;
if (wallet !== EXPECTED_WALLET) {
  fail(
    `.makefun/owner.json wallet must be ${EXPECTED_WALLET}, ` +
      `found ${typeof wallet === "string" ? wallet : JSON.stringify(wallet)}`,
  );
}

// --- Post texts ---------------------------------------------------------

const postTextsPath = join(botDir, "POST_TEXTS.md");
if (!existsSync(postTextsPath)) {
  fail(`POST_TEXTS.md not found at ${postTextsPath}`);
}
if (!readFileSync(postTextsPath, "utf8").includes(PLAY_CODE)) {
  fail(`POST_TEXTS.md at ${postTextsPath} does not contain the play code "${PLAY_CODE}"`);
}

// --- Stage output -------------------------------------------------------

mkdirSync(outputDir, { recursive: true });
copyFileSync(manifestPath, join(outputDir, "POSTS.json"));

console.log(
  `OK: ${posts.length} post${posts.length === 1 ? "" : "s"} by ` +
    `@${sharedHandle} validated; POSTS.json copied to ${outputDir}`,
);
