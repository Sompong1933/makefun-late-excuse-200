// Entry for make.fun's "Funniest One-Line Excuse for Being Late" bounty.
// The excuse itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-200 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line: the elevator and I disagreed about which floor reality was on,
// and it won by taking me to the basement twice — a premise nobody else is
// likely to pair (elevator + reality dispute + basement twice), no generic
// traffic, alarm, snooze or cat phrasing. The joke lands in one breath:
// the lateness was not an accident, it was a lost argument with a machine.
// The gate counts characters, not bytes, so the em dash is one character
// and the 126-character line sits well inside the 200-character cap.
// Entry text (126 chars):
// "Sorry I'm late — the elevator and I disagreed about which floor reality
//  was on, and it won by taking me to the basement twice."
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 200) {
  throw new Error(`entry must be at most 200 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
