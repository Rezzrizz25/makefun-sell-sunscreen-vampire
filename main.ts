import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell Sunscreen to a Vampire — the one line that gets a vampire to buy
// sunscreen: a vampire dad who can finally watch his kid's noon game.
const ENTRY =
  "This sunscreen lets a vampire watch his kid's noon championship from the bleachers instead of bursting into flames in the parking lot.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate: /output/entry.txt must be UTF-8 text of 1-199 characters, not only
// white space, and a single line. Each rule names its own failure so a bad
// entry can never slip through silently.
function validate(text: string): void {
  if (typeof text !== "string") throw new Error("gate: entry must be a string");
  if (text.length < 1 || text.length > 199)
    throw new Error(`gate: entry must be 1-199 characters, got ${text.length}`);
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

const wordCount = ENTRY.split(/\s+/).length;
console.log(`wrote ${outPath} (${ENTRY.length} chars, ${wordCount} words)`);
