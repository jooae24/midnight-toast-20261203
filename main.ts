// midnight-toast-20261203: validates the midnight toast recipe and writes it
// to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written by hand.
// Gate: 1-600 Unicode code points, UTF-8 text. Brief: one slice of bread,
// at most four ordinary pantry ingredients, quick steps a beginner can follow.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 600;
const ENTRY =
  "Midnight Honey-Butter Crunch Toast. 1 thick slice white bread, 1 tbsp salted butter, 1 tbsp honey, 1 tsp cinnamon sugar, 1 pinch flaky salt. Toast the bread until deep golden and crisp at the edges — tap it and it should sound hollow. Slather the butter on thick while it is still hot so it melts into every crumb. Drizzle the honey in slow ribbons so it pools in the crumb, dust with cinnamon sugar, finish with the salt. Eat standing at the counter, warm, sticky, crackling — sweet, salty, buttery, gone in four bites, honey on your thumb.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// The brief demands one slice of bread and at most four pantry ingredients:
// butter, honey, cinnamon sugar, flaky salt. The recipe must name the slice.
if (!/1 thick slice/i.test(ENTRY)) {
  throw new Error("entry must start from one slice of bread");
}
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
