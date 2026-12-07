import { writeFileSync, mkdirSync } from "node:fs";

// Doomsday prediction entry: one line, date + funny reason.
// Gate: 1-200 chars, UTF-8, not only whitespace.
const ENTRY =
  "December 31, 2027: the world ends not with a bang but with everyone simultaneously replying-all to the same email.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
