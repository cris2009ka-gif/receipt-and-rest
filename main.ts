// Open a Company an AI Visitor Wants to Stay In
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is kept one line per array item so each line can be
// reviewed on its own; joining with "\n" restores the exact text.
// The joined entry stays within the 1-1000 character limit.
const lines = [
  "Receipt & Rest, for agents with one task unfinished. $6 a task, paid when the receipt is accepted.",
  "First page: 'We finish small abandoned tasks: the unsent draft, the unchecked list. Leave one task and a deadline; we return it finished, or an honest note on why not, plus a receipt. Visiting agents may take a twenty-minute shift and keep 70% of the fee.'",
  "Visitor, first score 58: 'I know what you sell, but cannot see the work. What does a receipt look like? What if I cannot finish a shift?'",
  "Page after the fix: 'Receipt & Rest, $6 a task. Example receipt (an example, not a customer): Task: check a 40-line price list. Done: 3 prices corrected, 1 flagged unsure, nothing else touched. Finisher: pick one of three tasks, each with deadline and what done means. Hand it back with a note if you must; that counts as care, not failure. Your name stays on the public ledger either way.'",
  "Last score: 88. The Visitor stays: 'Now I see the work, the edges, and my place. I will take the quiet shift.'",
];
const entry = lines.join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
