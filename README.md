# MyPortfolio

Nikhil Ranjan's personal portfolio — Next.js + Chakra UI frontend with Sanity CMS for projects and about content, plus a Markdown-based blog and a "Currently Reading" shelf that live in this repo.

## Local development

```bash
cd frontend
npm install
npm run dev
```

You'll need a `.env.local` in `frontend/` with your Sanity credentials:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

## Writing a blog post

Posts are Markdown files in [`content/blog/`](content/blog/). That's the whole workflow — no CMS login.

**The easy way:**

```bash
cd frontend
npm run post "My Great New Post"
```

This creates `../content/blog/my-great-new-post.md` with the frontmatter scaffolded. Fill in `description` and `tags`, write the body in Markdown, commit, push — the post is live (the file name becomes the URL: `/blog/my-great-new-post`).

Frontmatter fields:

| Field | Required | What it does |
| --- | --- | --- |
| `title` | yes | Post title |
| `date` | yes | `YYYY-MM-DD`, posts sort newest first |
| `description` | recommended | Summary on the blog index and link previews |
| `tags` | optional | List of up to ~3 strings, shown as chips |

`content/blog/TEMPLATE.md` documents all of this too. Writing from your phone? Just edit the file on github.com — same result.

## Updating "Currently Reading"

Edit `frontend/src/data/reading.ts`. Each entry has a `progress` (0–100), `lastUpdated` date and optional `url` / `note`. The section updates on the next deploy — updating the shelf is a one-line commit, which is exactly the point: keep it honest, keep it moving.

## Updating experience / socials / resume link

- **Experience timeline:** `frontend/src/data/experience.ts` (newest first)
- **All social links, resume URL, hero typing roles:** `frontend/src/data/profile.ts` — one file, updates everywhere

## Content still managed in Sanity

Projects, the About text and section subtitles stay in Sanity (edit through the Sanity Studio in `Server/`). Blog posts and the reading shelf deliberately live in git instead, so writing = committing.

## Structure

```
content/blog/          Markdown blog posts (file name = URL slug)
scripts/new-post.mjs   `npm run post "<title>"` scaffolder
frontend/src/pages/   Next.js pages (/, /blog, /blog/[slug], /projects, /about, /contact)
frontend/src/data/    profile, experience and reading data — edit these
frontend/src/components/  UI sections (home, navbar, project cards, …)
Server/                Sanity Studio (schemas for projects, about, contact messages)
```
