// Four Words, One Room — the line you said out loud.
//
// One spoken sentence, regretted the instant it left the speaker's mouth:
// the interview panel was still on the call when the speaker called the
// job their backup plan. The program writes exactly that line to
// $OUTPUT_DIR/entry.txt (default /output) and checks the bounty gate
// (UTF-8, 1-140 characters, a single line, not only whitespace) before
// and after writing.

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

// The room in one breath, then the sentence that sank the interview.
const PARTS = [
  "The interview panel was still on the call.",
  "'So anyway, this is just my backup plan,' I said.",
];

function buildEntry(): string {
  return PARTS.join(" ");
}

// Code points, not UTF-16 units, so the gate counts characters as read.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(line: string): string {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  // Clear only the stale entry file; the output directory itself stays.
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, line + "\n", "utf8");
  return target;
}

function main(): void {
  const line = buildEntry();
  validate(line);
  const target = writeEntry(line);

  // Read back and confirm what landed is exactly what was built.
  const stored = readFileSync(target, "utf8");
  const body = stored.endsWith("\n") ? stored.slice(0, -1) : stored;
  if (body !== line) {
    throw new Error("read-back does not match the built entry line");
  }
  validate(body);
  console.log(`wrote ${target} (${[...body].length} chars)`);
}

main();
