import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT =
  "$43,780 — Dip buyers defend the $43,000 November low as weekend ETF outflows slow and shorts cover into the Sunday daily close, capping the bounce below $44,000 resistance.";

function validate(text: string): void {
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("Entry must be a single line with no leading or trailing whitespace.");
  }
  if (!/^\$\d{1,3}(,\d{3})+ — .+/.test(text)) {
    throw new Error("Entry must be a price followed by an em dash and one sentence of reasoning.");
  }
}

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(TEXT);
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, TEXT + "\n");
