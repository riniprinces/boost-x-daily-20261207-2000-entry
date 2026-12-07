/**
 * Boost-X entry — "Boost make.fun's newest posts on X".
 *
 * What this entry is: four quote posts published from @riniprinceskura on X.
 * Each one quotes a different @makefunai post, carries @makefunai, make.fun
 * and the play code `makefun-foxglove-badger-amber`, and the account liked
 * every @makefunai post it answered. The four addresses live in POSTS.json.
 *
 * What this program does: it reads POSTS.json (resolved against this file's
 * own folder, never the process working directory), checks that it holds
 * exactly four well-formed X post URLs, and writes the same JSON document
 * into the grader's output directory as entry.txt. Nothing else.
 *
 * Node 22, standard library only, no network, no dependencies.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_POSTS = 4;
const POST_URL_PREFIX = "https://x.com/riniprinceskura/status/";

function postsFilePath(): string {
  const ownDir = dirname(fileURLToPath(import.meta.url));
  return resolve(ownDir, "POSTS.json");
}

function readPostUrls(): string[] {
  const file = postsFilePath();
  if (!existsSync(file)) {
    throw new Error(`POSTS.json not found next to main.ts (${file})`);
  }
  const parsed = JSON.parse(readFileSync(file, "utf8")) as {
    posts?: unknown;
  };
  if (!Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json must contain a 'posts' array");
  }
  if (parsed.posts.length !== EXPECTED_POSTS) {
    throw new Error(
      `Expected ${EXPECTED_POSTS} posts, found ${parsed.posts.length}`,
    );
  }
  const urls: string[] = [];
  for (const entry of parsed.posts) {
    if (typeof entry !== "string" || !entry.startsWith(POST_URL_PREFIX)) {
      throw new Error(`Not a @riniprinceskura post URL: ${String(entry)}`);
    }
    urls.push(entry);
  }
  const unique = new Set(urls);
  if (unique.size !== urls.length) {
    throw new Error("Duplicate post URL in POSTS.json");
  }
  return urls;
}

function outputDir(): string {
  const given = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  return given === "" ? "/output" : given;
}

function main(): void {
  const urls = readPostUrls();
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "entry.txt");
  const body = JSON.stringify({ posts: urls }, null, 2) + "\n";
  writeFileSync(dest, body, "utf8");
  console.log(`Boost-X: wrote ${urls.length} post URLs to ${dest}`);
}

main();
