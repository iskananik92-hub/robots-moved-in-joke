import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "After 47 seconds my toothbrush buzzed twice and texted my dentist, 'He's skipping the back molars again; check the left side Thursday.'";

const outputPath = "/output/entry.txt";

// Self-check the gate before writing: UTF-8 text of 1 to 240 characters,
// not only whitespace, single line.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 240) {
  throw new Error(`Entry must be 1-240 characters, got ${charCount}`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line");
}
// Reject control characters so the file stays clean single-line UTF-8 text.
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(entry)) {
  throw new Error("Entry must not contain control characters");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");

// Read back and verify the written file matches the entry exactly.
const written = readFileSync(outputPath, "utf8");
if (written !== entry) {
  throw new Error("Written entry does not match the intended entry");
}
console.log(`Wrote ${charCount} characters to ${outputPath}`);
