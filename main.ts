import { writeFileSync, mkdirSync } from "node:fs";
const ENTRY = "December 31, 2027: the world ends not with a bang but with everyone simultaneously replying-all to the same email.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try { mkdirSync(outDir, { recursive: true }); } catch {}
writeFileSync(`${outDir}/entry.txt`, ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n", "utf8");
process.stdout.write(ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n");
