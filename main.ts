// One-Star Reviews of Planet Earth — make.fun entry.
// Writes a single one-line 1-star review of Planet Earth to /output/entry.txt.
// Gate: UTF-8 text of 1 to 159 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final review line. The complaint is concrete and planet-wide: most of the
// surface is water, and the water is salted past drinking.
const review =
  "1 star. 71% of this planet is water, and none of it is drinkable — they salted the whole supply and called it an ocean.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 159) {
    throw new Error(`entry length ${chars} is outside the 1-159 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function main(): void {
  checkGate(review);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
}

main();
