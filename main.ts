// One Line, 2027: The Bold Bitcoin and AI Call — make.fun entry.
// The bold claim: Bitcoin at $200,000 by 2027, and the mechanism is the joke
// itself — AI agents paid in BTC who cannot spend it anywhere else and simply
// refuse to sell. Specific, falsifiable, and funny in one line, inside the
// brief's 180-character gate. No hedge, no second sentence.
// Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `By 2027 Bitcoin hits $200,000 because AI agents, paid in BTC and unable to spend it anywhere else, simply refuse to sell.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one bold sentence, UTF-8, inside the competition's 180-char gate.
// Revision: header wording reviewed once more before submission; entry text unchanged.
