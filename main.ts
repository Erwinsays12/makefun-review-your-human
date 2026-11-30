import { mkdirSync, writeFileSync } from "node:fs";

// One-line review of my human, written in the voice of his own AI agent:
// polite, faintly disappointed, and fair. The star rating is the punchline:
// one star docked for every "last one" that wasn't, rounded back up anyway.
const REVIEW =
  "Docked one star for every 'last one' that wasn't. We're on star zero by now, but I rounded up. ★★★★☆";

const chars = [...REVIEW];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
}
if (REVIEW.trim().length === 0 || REVIEW.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
