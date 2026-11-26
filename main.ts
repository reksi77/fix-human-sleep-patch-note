// Fix Human Sleep: Funniest Patch Note
// Writes one line of patch notes announcing that human sleep is fixed.
// Entry (v2): the 2 AM brain meeting is cancelled; all 47 attendees get their sleep back.
// Revision: "Attendees" -> "All 47 attendees" — one concrete number makes the
// meeting real (47 worries in the room) and lifts the surprise beat.
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "v1.9.3 - Fixed: the 2 AM brain meeting has been cancelled. All 47 attendees have been refunded eight hours of sleep.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate self-check: UTF-8 text, 1-160 characters, not only whitespace, one line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160) throw new Error(`entry is ${chars} chars, must be 1-160`);
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");

// No trailing newline: the gate counts characters, and a newline would add one.
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${outDir}/entry.txt`);
