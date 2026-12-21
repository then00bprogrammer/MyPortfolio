---
title: "Why I Rebuilt My Portfolio (Again)"
date: "2026-12-21"
description: "Every couple of years this site gets torn down and rebuilt. Here is what changed this time — and why a portfolio is really a public journal of how your taste evolves."
tags: ["meta", "career"]
---

Every developer I know has a love-hate relationship with their portfolio. We build one,
ship it, admire it for a week, and then slowly start to hate it — every awkward
animation, every outdated project card, every typo we somehow never saw before launch.

This is the third iteration of mine, and this time the goal was different. I did not
just want a nicer coat of paint. I wanted a site that stays **alive** without me having
to redeploy it by hand every time something changes.

## The problem with portfolio sites

Most portfolios die quietly. Not because the owner stopped coding — because updating
the site was always slightly more work than "I'll do it this weekend". A portfolio that
is frozen for two years says the opposite of what you intend: instead of *"look what I
can do"*, it whispers *"I stopped caring"*.

## What changed this time

Three things:

1. **A blog pipeline.** Posts are plain Markdown files in `content/blog`. One commit
   and a post is live. No CMS login screens, no editor — the barrier to writing is
   as low as the barrier to committing code.
2. **A "Currently Reading" shelf.** Small thing, but making my reading list public
   is a surprisingly effective commitment device. It is hard to quietly abandon a
   book when the homepage says you are 60% through it.
3. **A single place for links.** Resume, socials, experience — everything lives in
   one data file now, so "remove outdated stuff" stops being an archaeology project.

## The takeaway

A portfolio should be a system for *keeping* a portfolio, not just an artifact. The
best time to make updating effortless is before you need to update it — not after.

*This is a sample post — delete `content/blog/why-i-rebuilt-my-portfolio.md` and write
your own. Run `npm run post "Your Title"` to scaffold a new one.*
