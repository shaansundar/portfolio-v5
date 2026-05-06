#!/usr/bin/env node
// Publish a post to content/posts/{slug}.mdoc, then commit (and push if a
// remote exists). Designed to be called by the Hermes agent.
//
// Usage:
//   echo '{"title":"…","excerpt":"…","cats":["engineering"], …}' \
//     | node scripts/publish-post.mjs
//
// Or pass JSON as a single arg for ad-hoc testing:
//   node scripts/publish-post.mjs '{"title":"…", …}'
//
// Output (stdout, JSON):
//   { ok: true, slug, path, committed, pushed, url }

import { readFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const POSTS_DIR = join(ROOT, "content/posts");

// Source of truth in app/types.ts. Kept in sync manually — if you add a
// category there, add it here too. (Tiny project; not worth dynamic import.)
const CATEGORIES = new Set([
  "engineering",
  "experiments",
  "tinkering",
  "client-work",
  "side",
  "psychedelics",
  "people",
  "philosophy",
  "two-cents",
]);
const TONES = new Set(["warm", "muted", "cool", "deep"]);

// --- helpers ---------------------------------------------------------------

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function isoToday() {
  return new Date().toISOString().slice(0, 10);
}

function readInput() {
  if (process.argv.length > 2) return JSON.parse(process.argv[2]);
  const raw = readFileSync(0, "utf8");
  if (!raw.trim()) throw new Error("No input. Pipe JSON to stdin or pass as the first arg.");
  return JSON.parse(raw);
}

function validate(input) {
  const errors = [];
  const out = {};

  if (typeof input.title !== "string" || !input.title.trim()) {
    errors.push("title is required (non-empty string)");
  } else {
    out.title = input.title.trim();
  }

  out.slug = (typeof input.slug === "string" && input.slug.trim()) || slugify(out.title || "");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(out.slug)) {
    errors.push(`slug "${out.slug}" must be kebab-case`);
  }

  out.date = typeof input.date === "string" && input.date ? input.date : isoToday();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(out.date)) {
    errors.push(`date "${out.date}" must be YYYY-MM-DD`);
  }

  out.readTime = Number.isInteger(input.readTime) ? input.readTime : 5;
  if (out.readTime < 1 || out.readTime > 60) {
    errors.push("readTime must be an integer between 1 and 60");
  }

  if (typeof input.excerpt !== "string" || !input.excerpt.trim()) {
    errors.push("excerpt is required (non-empty string)");
  } else {
    out.excerpt = input.excerpt.trim();
  }

  if (!Array.isArray(input.cats) || input.cats.length === 0) {
    errors.push("cats must be a non-empty array of category ids");
  } else {
    const bad = input.cats.filter((c) => !CATEGORIES.has(c));
    if (bad.length) errors.push(`unknown cats: ${bad.join(", ")} (allowed: ${[...CATEGORIES].join(", ")})`);
    out.cats = [...new Set(input.cats)];
  }

  out.coverTone = input.coverTone || "warm";
  if (!TONES.has(out.coverTone)) {
    errors.push(`coverTone "${out.coverTone}" must be one of: ${[...TONES].join(", ")}`);
  }

  if (typeof input.coverSubject !== "string" || !input.coverSubject.trim()) {
    errors.push("coverSubject is required (non-empty string)");
  } else {
    out.coverSubject = input.coverSubject.trim();
  }

  if (typeof input.body !== "string" || !input.body.trim()) {
    errors.push("body is required (non-empty string)");
  } else {
    out.body = input.body.trim();
  }

  if (errors.length) throw new Error("Validation failed:\n  - " + errors.join("\n  - "));
  return out;
}

// YAML scalar emitter — quotes/folds defensively for safety.
function yamlScalar(s) {
  if (s.includes("\n")) {
    return ">-\n  " + s.replace(/\n/g, "\n  ");
  }
  if (s.length > 80 || /[:#&*!|>'"%@`,\[\]{}?]/.test(s) || /^\s|\s$|^-/.test(s)) {
    return JSON.stringify(s); // double-quoted form — valid YAML, escapes safely
  }
  return s;
}

function frontmatter(p) {
  const lines = ["---"];
  lines.push(`title: ${yamlScalar(p.title)}`);
  lines.push(`date: ${p.date}`);
  lines.push(`readTime: ${p.readTime}`);
  lines.push(`excerpt: ${yamlScalar(p.excerpt)}`);
  lines.push("cats:");
  for (const c of p.cats) lines.push(`  - ${c}`);
  lines.push(`coverTone: ${p.coverTone}`);
  lines.push(`coverSubject: ${yamlScalar(p.coverSubject)}`);
  lines.push("---");
  return lines.join("\n");
}

function git(args, { capture = false } = {}) {
  return execFileSync("git", args, {
    cwd: ROOT,
    stdio: capture ? ["ignore", "pipe", "pipe"] : "inherit",
    encoding: "utf8",
  });
}

function hasOriginRemote() {
  try {
    const out = git(["remote"], { capture: true });
    return out.split("\n").map((s) => s.trim()).includes("origin");
  } catch {
    return false;
  }
}

// --- main ------------------------------------------------------------------

function main() {
  const post = validate(readInput());
  const filePath = join(POSTS_DIR, `${post.slug}.mdoc`);

  if (existsSync(filePath)) {
    throw new Error(`A post already exists at ${filePath}. Choose a different slug.`);
  }

  mkdirSync(POSTS_DIR, { recursive: true });
  writeFileSync(filePath, `${frontmatter(post)}\n${post.body}\n`, "utf8");

  // Stage + commit ONLY this file, so unrelated dirty state in the working
  // tree doesn't get bundled into the post commit.
  git(["add", filePath]);
  git(["commit", "-m", `post: ${post.title}`]);

  let pushed = false;
  if (hasOriginRemote()) {
    git(["push", "origin", "HEAD:main"]);
    pushed = true;
  }

  process.stdout.write(
    JSON.stringify({
      ok: true,
      slug: post.slug,
      path: filePath,
      committed: true,
      pushed,
      url: `/writing/${post.slug}`,
    }) + "\n"
  );
}

try {
  main();
} catch (err) {
  process.stderr.write((err && err.message ? err.message : String(err)) + "\n");
  process.exit(1);
}
