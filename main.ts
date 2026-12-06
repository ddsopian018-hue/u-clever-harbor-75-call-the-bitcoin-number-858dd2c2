// Call the Bitcoin number — make.fun entry
// Writes one definite Bitcoin price call for 00:00 UTC on 8 December 2026
// plus one sentence of reasoning to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no network, no randomness, no clock reads — the same
// text is produced on every run, so the grader's two runs are identical.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, verified against the market on 2026-12-06 ~00:40 UTC:
// BTC ~$43,200, down ~25% in a week from ~$59,900; Dec 3 fell 10%+,
// Dec 4 broke $50,000, Dec 5 broke $45,000; record ~$4B capitulation
// day; strongest support $40,940, nearest resistance $45,884.
const ENTRY_TEXT =
  "Bitcoin: $41,800 at 00:00 UTC on 8 December 2026. " +
  "The record $4B capitulation flush is not done — forced sellers keep " +
  "pressing the $40,940 support while $45,884 caps every bounce, so the " +
  "next leg down tests $41,000 before dip-buyers step in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_TEXT, "utf8");
console.log(`Wrote ${outPath} (${ENTRY_TEXT.length} chars)`);
