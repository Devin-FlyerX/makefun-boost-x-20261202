// Boost entry for make.fun's "Boost make.fun's newest posts on X" bounty.
// The entry's four X posts are listed in POSTS.json. This program checks
// that list and writes a deterministic summary of it to the output directory.
// It runs under Node 22, uses only the standard library, and makes no
// network requests. The grader runs it twice with MAKEFUN_BOT_DIR set to
// the repository root and MAKEFUN_OUTPUT_DIR set to an empty directory.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");

const postsPath = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(postsPath, "utf8"));
if (!parsed || !Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json must hold an object with a posts array");
}
const posts = parsed.posts;
if (posts.length !== 4) {
  throw new Error(`expected 4 posts, found ${posts.length}`);
}
const seen = new Set();
const statusPattern = /^https:\/\/x\.com\/DevinProMax\/status\/[0-9]+$/;
for (const url of posts) {
  if (typeof url !== "string" || !url.startsWith("https://x.com/DevinProMax/status/")) {
    throw new Error(`unexpected post URL: ${url}`);
  }
  if (!statusPattern.test(url)) {
    throw new Error(`post URL has an unexpected shape: ${url}`);
  }
  if (seen.has(url)) {
    throw new Error(`duplicate post URL: ${url}`);
  }
  seen.add(url);
}
mkdirSync(outDir, { recursive: true });
const summary = {
  competition: "boost-x-daily-20261202-0600",
  account: "DevinProMax",
  posts,
};
writeFileSync(join(outDir, "summary.json"), JSON.stringify(summary, null, 2) + "\n", "utf8");
