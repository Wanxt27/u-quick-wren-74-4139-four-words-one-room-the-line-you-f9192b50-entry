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

const CONTEXT = "The interview panel was still on the call.";
const SPOKEN = "'So anyway, this is just my backup plan,' I said.";
const LINE = `${CONTEXT} ${SPOKEN}`;

function gateCheck(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 140) {
    throw new Error(`entry is ${length} chars, must be 1-140`);
  }
  if (text.trim() === "") {
    throw new Error("entry is blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be one line");
  }
}

function main(): void {
  gateCheck(LINE);
  const dir = process.env.OUTPUT_DIR ?? "/output";
  const file = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  if (existsSync(file)) rmSync(file);
  writeFileSync(file, LINE + "\n", "utf8");
  const back = readFileSync(file, "utf8");
  const body = back.endsWith("\n") ? back.slice(0, -1) : back;
  if (body !== LINE) throw new Error("read-back mismatch");
  gateCheck(body);
  console.log(`wrote ${file} (${[...body].length} chars)`);
}

main();
