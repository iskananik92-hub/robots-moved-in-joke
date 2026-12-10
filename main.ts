// The Robots Moved In: One-Line Joke Contest
// Writes one single-line joke about robots quietly taking over everyday life
// to /output/entry.txt. Node 22 runs this TypeScript file as-is.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My kettle gives me a performance review every morning at 6:47 a.m. — yesterday it docked me a star for scalding the milk on 3 December and put my tea on probation.";

// Gate self-check: one line, UTF-8, 1-240 characters, not only whitespace.
if (JOKE.length < 1 || JOKE.length > 240 || !/\S/.test(JOKE) || JOKE.includes("\n")) {
  throw new Error(`Joke fails the gate: ${JOKE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
