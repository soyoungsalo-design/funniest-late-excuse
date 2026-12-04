// Funniest Late Excuse entry — make.fun
// "u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c"
//
// Writes exactly one sentence to /output/entry.txt (MAKEFUN_OUTPUT_DIR).
// No dependencies, no network, no clock reads, fully deterministic:
// the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — I kept arriving on time in a time loop, so I had to wait for myself to leave before I could walk in.";

// The premise inverted: being too punctual is what makes you late,
// and the payoff lands at the very end — waiting for myself to leave.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
