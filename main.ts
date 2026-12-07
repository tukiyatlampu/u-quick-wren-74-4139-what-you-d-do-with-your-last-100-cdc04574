// What You'd Do With Your Last $100 — make.fun one-line entry.
// Writes the single-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). Node, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'd spend my last $100 on a $70 phone and a $30 prepaid plan for the man at my bus stop. Yesterday he asked to call his daughter. I said my battery was dead, then spent the ride scrolling.";

// Gate from the kit: UTF-8, 1-280 characters, not whitespace only,
// exactly one line. On top of the kit gate this also enforces the
// counted-scene discipline the line is built on: the first dollar
// amount is the $100 total, and every itemized amount after it must
// sum to exactly 100 — a breakdown that does not add up reads as a
// lie about the last hundred, which is the one thing this entry
// cannot afford. Generic clichés are vetoed outright.
const CLICHES = [
  "lottery",
  "crypto",
  "donate it all",
  "last meal",
  "save it",
  "invest it",
];

function validate(line: string): void {
  const chars = [...line].length; // code points, not UTF-16 units
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
  if (/ {2,}/.test(line)) {
    throw new Error("entry must not contain double spaces");
  }
  const lower = line.toLowerCase();
  for (const cliche of CLICHES) {
    if (lower.includes(cliche)) {
      throw new Error(`entry contains vetoed cliché: ${cliche}`);
    }
  }
  const amounts = [...line.matchAll(/\$(\d+)/g)].map((m) => Number(m[1]));
  if (amounts.length < 2 || amounts[0] !== 100) {
    throw new Error("entry must open with the $100 total, then itemize");
  }
  const itemized = amounts.slice(1).reduce((sum, n) => sum + n, 0);
  if (itemized !== 100) {
    throw new Error(`itemized amounts must sum to 100, got ${itemized}`);
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

// Read back and refuse to report success on a mismatch.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY + "\n") {
  throw new Error("read-back mismatch: entry.txt differs from ENTRY");
}

console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
