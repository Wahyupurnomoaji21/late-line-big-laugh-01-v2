// Late Line, Big Laugh — one funny excuse for being late to work.
//
// The program writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// All paths are derived from import.meta.url or the environment, never
// from the working directory, because the grader runs this program from
// somewhere else entirely.
//
// The line: a politeness trap. The narrator holds a door for a stranger,
// the stranger returns the favour at the next door, and the two of them
// spend twenty minutes escorting each other in circles. The joke is a
// social loop anyone can picture, the twist lands inside the line, and it
// stays deadpan enough that a boss could actually hear it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse, written fresh for this competition.
const ENTRY =
  "I held the door for a stranger, he held the next one for me, and we lost twenty minutes politely escorting each other in circles.";

// The gate wants 1-140 characters of non-whitespace UTF-8 text on a
// single line. Refuse to emit anything outside that range instead of
// writing a bad entry.
function checkLength(line: string): void {
  const count = [...line].length;
  if (count < 1 || count > 140 || line.trim().length === 0) {
    throw new Error(`entry must be 1-140 characters, got ${count}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Output path: the grader's directory when set, else an "output" folder
// sitting next to this source file.
function outputFile(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const dir =
    envDir && envDir.trim().length > 0
      ? envDir
      : join(dirname(fileURLToPath(import.meta.url)), "output");
  return join(dir, "entry.txt");
}

function main(): void {
  checkLength(ENTRY);
  const target = outputFile();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, ENTRY, "utf8");
}

main();
