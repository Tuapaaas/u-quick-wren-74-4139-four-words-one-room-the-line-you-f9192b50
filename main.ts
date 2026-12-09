import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Four Words, One Room: The Line You Said Out Loud
// One sentence of context + one sentence of direct speech: a human slip
// in a room — accidentally telling a client "I love you" on the phone.
// Spec: 1-140 UTF-8 chars total, no trailing newline, no real names.
const ENTRY: string =
  'I hung up on the client call and the whole team was staring. "I just told our biggest client I love him \u2014 bye."';

// Guard the spec: the entry must be 1-140 chars, never only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-140 chars, got ${ENTRY.length}`);
}

const outDir: string = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
