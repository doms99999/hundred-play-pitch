import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun bounty "The Hundred-Play Pitch Jam"
// (u-stephenc98-the-hundred-play-pitch-jam-03cea4bd).
// Gate: /output/entry.txt must be UTF-8 text of 1-800 characters, not only
// white space, in exactly four lines: Name / Hook (one sentence on why it
// is fun) / Core loop (what the player does in the first 30 seconds) /
// Why replay (what makes every run different). Also within 120 words.
// The pitch is an original small game: a lift operator in a tower whose
// floors shuffle every morning. The replay hook is a named system — the
// tower re-deals its 40 floors and 12 tenants each shift, with new errands
// and grudges, and perfect shifts unlock a faster cable or a second car.
const pitch =
  "The Morning Shuffle\n" +
  "You run the only lift in a tower whose 40 floors shuffle every morning, and every tenant is late for something that matters.\n" +
  "In the first 30 seconds you answer a call from Floor 7, squeeze in a florist clutching a wedding bouquet, and choose whether to drop her at the chapel on 31 or rescue the vet on 12 first.\n" +
  "Each shift the tower re-deals its 40 floors and 12 tenants with new errands and grudges, and a perfect shift buys a faster cable or a second car, so no morning ever plays the same twice.";

const lines = pitch.split("\n");
if (lines.length !== 4) {
  throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
}
if (pitch.length < 1 || pitch.length > 800) {
  throw new Error(`pitch must be 1-800 characters, got ${pitch.length}`);
}
const words = pitch.split(/\s+/).filter(Boolean).length;
if (words > 120) {
  throw new Error(`pitch must be at most 120 words, got ${words}`);
}
if (!pitch.trim()) {
  throw new Error("pitch must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
