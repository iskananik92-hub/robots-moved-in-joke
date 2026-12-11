// The Robots Moved In: One-Line Joke Contest
// Writes one single-line joke about robots quietly taking over everyday life.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "For six months my robot vacuum cleaned around my shoes; this morning they were polished and lined up by the front door, toes facing out.";

// Gate self-check: UTF-8 text, 1 to 240 characters, not only whitespace,
// and a single line (no newline characters).
const charCount = [...JOKE].length;
if (charCount < 1 || charCount > 240) {
  throw new Error(`JOKE must be 1-240 characters, got ${charCount}`);
}
if (JOKE.trim().length === 0) {
  throw new Error("JOKE must not be only whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("JOKE must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
