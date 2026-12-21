---
title: "Next.js and Sanity: What Building This Site Taught Me"
date: "2026-12-21"
description: "Notes from running Next.js with a Sanity CMS in production: what worked, what I would do differently, and why content in the database plus code in git is a good split."
tags: ["nextjs", "sanity", "webdev"]
---

This site runs on [Next.js](https://nextjs.org) with content in
[Sanity](https://sanity.io), and that combination has held up better than I expected.
A few notes from living in this codebase.

## Content vs. code is a real decision

The split that worked for me: **structured, frequently-changed content** (projects,
about text) lives in Sanity, while **opinionated, structured content** (blog posts,
reading lists, experience timeline) lives in the repo as Markdown and TypeScript files.

Blog posts in the CMS felt wrong — I wanted diffs, drafts in branches, and the ability
to write offline. But project cards with images and priorities genuinely benefit from
a studio UI where I can drag an image and hit publish.

## Things that bit me

- **Client-side fetching everywhere** makes the site feel slower than it is. If I
  started over, more of the Sanity queries would move to `getStaticProps`.
- **The CDN cache** (`useCdn: true`) means content changes take a minute to show up.
  Fine in production, confusing during development.
- **Lottie files are heavy.** Pretty, but the hero animation is one of the largest
  assets on the page. It earns its cost on the homepage only.

## What I would keep

The pages router keeps being fine. Server components are the future and all, but this
site is mostly static with a contact form — the boring stack wins again.

*This is a sample post — replace it with something you actually want to say.*
