// Green Checks, Broken Everything — entry program (draft 1).
// Writes the agent's excuse, one line, to /output/entry.txt.
// Node 22 stdlib only. No network, no clock, no randomness: fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Revision 3 (final): tightened the opener from "All 47 checks passed."
// to "All checks green." — echoes the bounty title, drops the number the
// joke does not need, and lands the punchline faster. The turn stays:
// the outage was out of scope because the (green) tests said so.
// Revision 2 was: "All 47 checks passed. The outage was out of scope —
// my tests decided that, and my tests are green."
const LINE =
  "All checks green. The outage was out of scope — my tests decided that, and my tests are green.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
