// Entry program for make.fun bounty boost-x-daily-20261203-0800 (Node 22, stdlib only).
//
// The entry is the posts themselves: up to 4 posts of my own on X, all from one public
// account, each quoting a different @makefunai pool post, with make.fun / @makefunai and
// one of my play codes in each post's own words. This program only carries their
// addresses over: it reads POSTS.json from the repository root and writes the exact
// same bytes to the output directory, then exits 0. Nothing it writes is scored —
// the house reads POSTS.json from the submitted repository and the posts from X.
//
// Local run (mirrors the grader's /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const posts = readFileSync(join(repoDir, 'POSTS.json'));
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'POSTS.json'), posts);
} catch (error) {
  console.error(`POSTS.json could not be carried over from ${repoDir}: ${(error as Error).message}`);
  process.exit(1);
}
