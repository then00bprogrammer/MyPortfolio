// src/data/reading.ts
// ─────────────────────────────────────────────────────────────
// Your "Currently Reading" shelf. Keep this updated and the
// homepage section reflects it — one small commit at a time is
// the whole idea: if it's public, you keep reading. 📚
//
// type: "book" | "article" | "paper" | "docs" | "course"
// progress: 0-100 (%). lastUpdated: "YYYY-MM-DD"
// ─────────────────────────────────────────────────────────────

export type ReadingItem = {
  title: string;
  author: string;
  type: "book" | "article" | "paper" | "docs" | "course";
  url?: string;
  progress: number;
  lastUpdated: string;
  note?: string;
};

export const currentlyReading: ReadingItem[] = [
  {
    // TODO(you): swap these placeholders for what you're actually reading.
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    type: "book",
    progress: 35,
    lastUpdated: "2026-12-20",
    note: "Finally understanding exactly how databases lie to you.",
  },
  {
    title: "The Pragmatic Programmer (20th Anniversary Edition)",
    author: "Hunt & Thomas",
    type: "book",
    progress: 68,
    lastUpdated: "2026-12-18",
    note: "Re-reading for the career-stage lessons.",
  },
  {
    title: "Next.js App Router docs",
    author: "Vercel",
    type: "docs",
    url: "https://nextjs.org/docs",
    progress: 80,
    lastUpdated: "2026-12-15",
  },
];

export const lastShelfUpdate = currentlyReading
  .map((item) => item.lastUpdated)
  .sort()
  .at(-1);
