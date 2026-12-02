import * as fs from "node:fs";
import * as path from "node:path";

// One line that sells sunscreen to a vampire: a dad who refuses to miss
// his kid's big game just because the noon sun turns him to ash.
const LINE =
  "This sunscreen lets a vampire watch his kid's noon championship from the bleachers instead of bursting into flames in the parking lot.";

function checkGate(line: string): string[] {
  // One rule per entry, each naming its own failure: a bad line is refused
  // with the exact rule it broke, never silently.
  const rules: Array<[boolean, string]> = [
    [line.length >= 1 && line.length <= 199, `length ${line.length} is outside 1-199`],
    [line.trim() !== "", "blank line"],
    [!/[\r\n]/.test(line), "must stay on one line"],
  ];
  return rules.filter(([ok]) => !ok).map(([, message]) => message);
}

const problems = checkGate(LINE);
if (problems.length > 0) {
  throw new Error("gate failed: " + problems.join("; "));
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = path.join(dir, "entry.txt");

// Save the line with no trailing newline, then read it back and compare
// exactly, so a short or altered write is caught here instead of shipped.
function verifyWritten(file: string, expected: string): void {
  fs.writeFileSync(file, expected, "utf8");
  const back = fs.readFileSync(file, "utf8");
  if (back !== expected) {
    throw new Error("read-back mismatch: entry.txt differs from LINE");
  }
}

verifyWritten(target, LINE);
console.log(
  `entry written: ${target} — ${LINE.length} chars, ${LINE.split(" ").length} words`,
);
