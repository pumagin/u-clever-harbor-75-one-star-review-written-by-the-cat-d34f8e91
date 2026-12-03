// One-Star Review, Written by the Cat
// Writes the review to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const env = process.env.MAKEFUN_OUTPUT_DIR;
const out = env
  ? isAbsolute(env)
    ? env
    : resolve(ROOT, env)
  : join(ROOT, "out");

const LINE =
  "One star: he stole my sunny chair for a second monitor, then gasped when I sat on his keyboard mid-call. I am the meeting now.";

// Self-check the gate before writing: entry.txt must be UTF-8 text of
// 1 to 130 characters, not only white space.
if (LINE.length < 1 || LINE.length > 130 || !LINE.trim())
  throw new Error(`entry line is ${LINE.length} characters; gate requires 1-130`);

mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f), { recursive: true, force: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
