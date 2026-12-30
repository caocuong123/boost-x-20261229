// Boost X Daily entry (2026-12-29 period) — reads the bundled post list and writes it out.
// Reads the post list bundled beside this file and emits a plain-text
// summary into the caller-provided output directory. The repository
// itself is treated as read-only: nothing is ever written next to
// this file, so the program also runs from a read-only checkout.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

async function loadPosts(): Promise<string[]> {
  const raw = await readFile(join(here, "POSTS.json"), "utf8");
  const data: unknown = JSON.parse(raw);
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length === 0) {
    throw new Error("POSTS.json posts must be a non-empty array");
  }
  for (const post of posts) {
    if (typeof post !== "string" || post.trim() === "") {
      throw new Error("every entry in posts must be a non-empty string");
    }
  }
  return posts as string[];
}

async function main(): Promise<void> {
  const posts = await loadPosts();
  const body = [String(posts.length), ...posts].join("\n") + "\n";

  const target = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2];
  if (!target) {
    // No output directory supplied: report to stdout instead of
    // writing anywhere near the repository.
    process.stdout.write(body);
    return;
  }

  const outDir = resolve(target);
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "posts.txt"), body, "utf8");
}

main().then(
  () => {
    process.exitCode = 0;
  },
  (error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  },
);
