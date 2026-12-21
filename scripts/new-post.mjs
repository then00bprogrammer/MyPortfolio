#!/usr/bin/env node
// scripts/new-post.mjs
// Scaffold a new blog post: npm run post "My Post Title"
// Creates content/blog/<slug>.md with today's date and opens the
// frontmatter ready to fill in.

import fs from "fs";
import path from "path";
import readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

const title = process.argv[2] || (await ask("Post title: "));
if (!title.trim()) {
  console.error("A title is required.");
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/['"]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

const dir = path.join(process.cwd(), "..", "content", "blog");
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const file = path.join(dir, `${slug}.md`);
if (fs.existsSync(file)) {
  console.error(`Already exists: ${file}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  file,
  `---
title: "${title.replace(/"/g, '\\"')}"
date: "${today}"
description: ""
tags: []
---

`,
);

console.log(`Created ${path.relative(process.cwd(), file)} — happy writing!`);
rl.close();
