import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final Gen-3 tournament champion (153 ASCII bytes, 22-0 blind pairwise calls)
const MESSAGE =
  "It's you from 2034. Don't tell Sarah you 'built' the IKEA shelf. Now I'm gutting her dad's kitchen and Googling 'load-bearing drywall' in a Lowe's stall.";

function validateMessage(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`Entry length ${chars} is outside valid 1..200 range`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace");
  }
  return text;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const output = validateMessage(MESSAGE);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), output, { encoding: "utf8" });
}

main();
