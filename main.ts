import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drama Queen Houseplant — one line in the voice of a neglected houseplant.
// "My soil is so dry it filed for desert status, and you just walked past
// with a latte." The complaint is the neglect itself (bone-dry soil, weeks
// without water); the drama is the plant escalating to paperwork — filing
// for desert status; the joke lands on the owner strolling past with a
// latte, hydrated, while the plant dies of thirst. First person, one
// breath, no explanation of the joke.
const ENTRY =
  "My soil is so dry it filed for desert status, and you just walked past with a latte.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters, not only
// white space, a single line in the plant's own voice about the neglect.
// Each rule names its own failure so a bad entry can never slip through
// silently.
function validate(text: string): void {
  if (typeof text !== "string") throw new Error("gate: entry must be a string");
  if (text.length < 1 || text.length > 140)
    throw new Error(`gate: entry must be 1-140 characters, got ${text.length}`);
  if (text.trim().length === 0)
    throw new Error("gate: entry must not be only white space");
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("gate: entry must be a single line");
}

validate(ENTRY);

// Write the entry with no trailing newline, then read it back and compare
// byte-for-byte so a truncated or altered write is caught, not shipped.
function writeVerified(path: string, text: string): void {
  writeFileSync(path, text, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== text)
    throw new Error("verify: entry.txt does not match ENTRY byte-for-byte");
}

const outPath = join(outDir, "entry.txt");
writeVerified(outPath, ENTRY);

console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
