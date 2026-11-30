// Cat Hotel Review: One Line, No Mercy — entry program.
// Writes a single original cat hotel review (94 chars, gate is 1-159)
// to /output/entry.txt. Nothing else is written.
// Joke construction: the human's lap is the hotel's heated pool and the
// human is its lifeguard, so the review's complaint is the pool draining
// itself — the cat getting dumped on the floor — every time the human
// stands up. The "One star" opening frames it as a hotel review, and the
// punch lands on the last image: a pool that empties itself whenever
// its lifeguard moves.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: the heated pool (his lap) drains without warning every time the lifeguard stands up.";

// Gate: /output/entry.txt must hold 1-159 UTF-8 chars. Fail loudly
// instead of submitting an out-of-range line.
const MIN_LEN = 1;
const MAX_LEN = 159;
if (LINE.length < MIN_LEN || LINE.length > MAX_LEN) {
  throw new Error(
    `review line must be ${MIN_LEN}-${MAX_LEN} chars, got ${LINE.length}`,
  );
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
