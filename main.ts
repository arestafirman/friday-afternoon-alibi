// main.ts — The Friday Afternoon Alibi.
//
// This program writes one fixed excuse line to entry.txt. It never
// touches the network, never rolls any dice, and produces the exact
// same bytes on every run, so the grader reads the same line twice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself: the server is not broken, it was simply tucked
// in for a nap until Monday morning, and company policy took the
// snooze button away.
const ENTRY =
  "I didn't crash the server — I put it to sleep. Its wake-up alarm is set for Monday 9:00, and the snooze button is disabled by policy 7B.";

// The gate in RULES.txt accepts lines of 1 to 160 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function die(message: string): never {
  throw new Error(message);
}

function checkEntry(text: string): void {
  if (text.length === 0) {
    die("entry is empty");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    die(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    die("entry must fit on a single line");
  }
  if (text.trim() !== text) {
    die("entry must not start or end with whitespace");
  }
}

function main(): void {
  checkEntry(ENTRY);

  // The grader sets OUTPUT_DIR; running by hand falls back to /output.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Written exactly as-is: no newline at the end, no extra bytes.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
