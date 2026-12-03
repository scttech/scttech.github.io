#!/usr/bin/env node
// Compares the public repos on github.com/scttech with what the site shows, and reports:
//   1. repos that aren't on the site yet (and aren't in tools/repo-ignore.json),
//   2. repos the site links to that no longer exist or are archived,
//   3. repos with a homepage (live demo) on GitHub that the site doesn't link as a demo.
//
// Usage (from the project folder):   node tools/check-repos.mjs
// Uses the public GitHub API, no token needed. Exits with code 1 if it found anything to look at.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const USER = "scttech";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(root, f), "utf8");

// Projects as the site defines them (js/projects.js assigns to window.PROJECTS).
const sandbox = { window: {} };
vm.runInNewContext(read("js/projects.js"), sandbox);
const projects = sandbox.window.PROJECTS || [];

// Every repo linked from the pages (teaching section, about, etc.).
const linked = new Set();
for (const m of read("index.html").matchAll(new RegExp(`github\\.com/${USER}/([\\w.-]+)`, "g"))) linked.add(m[1]);
for (const p of projects) linked.add(p.repo);

const { ignore = {} } = JSON.parse(read("tools/repo-ignore.json"));

const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=created`, {
  headers: { Accept: "application/vnd.github+json", "User-Agent": "scttech-site-check" }
});
if (!res.ok) {
  console.error(`GitHub API error ${res.status}: ${await res.text()}`);
  process.exit(2);
}
const repos = await res.json();
const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
const has = (set, name) => [...set].some((n) => n.toLowerCase() === name.toLowerCase());

const missing = repos.filter((r) => !r.fork && !r.archived && !has(linked, r.name) && !(r.name in ignore));
const gone = [...linked].filter((n) => { const r = byName.get(n.toLowerCase()); return !r || r.archived; });
const demos = projects.filter((p) => {
  const r = byName.get(p.repo.toLowerCase());
  return r && r.homepage && /github\.io/.test(r.homepage) && !p.demo;
});

const date = (d) => d.slice(0, 10);
let problems = 0;

console.log(`Checked ${repos.length} repos for ${USER} (${projects.length} projects on the site, ${Object.keys(ignore).length} ignored).\n`);

if (missing.length) {
  problems += missing.length;
  console.log("Not on the site yet:");
  for (const r of missing) {
    console.log(`  • ${r.name}  [${r.language || "no language"}, created ${date(r.created_at)}, pushed ${date(r.pushed_at)}]`);
    if (r.description) console.log(`      ${r.description}`);
    if (r.homepage) console.log(`      demo: ${r.homepage}`);
  }
  console.log("  → Add to js/projects.js (or the Teaching section), or to tools/repo-ignore.json to skip.\n");
}
if (gone.length) {
  problems += gone.length;
  console.log("Linked from the site but missing or archived on GitHub:");
  for (const n of gone) console.log(`  • ${n}${byName.get(n.toLowerCase()) ? " (archived)" : " (not found)"}`);
  console.log();
}
if (demos.length) {
  problems += demos.length;
  console.log("Has a GitHub Pages homepage but no `demo` link on the site:");
  for (const p of demos) console.log(`  • ${p.repo}: ${byName.get(p.repo.toLowerCase()).homepage}`);
  console.log();
}
if (!problems) console.log("Everything is in sync. ✓");
process.exit(problems ? 1 : 0);
