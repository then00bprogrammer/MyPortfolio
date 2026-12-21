// src/data/experience.ts
// ─────────────────────────────────────────────────────────────
// Your work / education timeline, newest first.
// Edit this file to add or change entries — the Experience
// section on the homepage updates automatically.
// ─────────────────────────────────────────────────────────────

export type Experience = {
  role: string;
  company: string;
  period: string;
  // Short summary — 2-4 bullet points render best
  points: string[];
  tech?: string[];
  link?: string;
};

export const experiences: Experience[] = [
  {
    // TODO(you): replace with your real roles — these are placeholders.
    role: "Software Engineer",
    company: "Your most recent role",
    period: "2025 — Present",
    points: [
      "Describe what you build and own here — stacks, impact, scale.",
      "One line per highlight, keep it concrete (numbers > adjectives).",
    ],
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed / Fiverr",
    period: "2023 — Present",
    points: [
      "Designed and shipped websites for clients using the MERN stack.",
      "Handled requirements, deployment and maintenance end-to-end.",
    ],
    tech: ["Next.js", "Express", "Sanity"],
  },
  {
    role: "B.Tech, Computer Science",
    company: "IIIT Lucknow",
    period: "2021 — 2025",
    points: [
      "Coursework in DSA, DBMS, OS and networks — plus a lot of competitive programming.",
    ],
  },
];
