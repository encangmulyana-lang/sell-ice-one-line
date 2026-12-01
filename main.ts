// Sell Ice to a Penguin in One Line — one-line entry.
//
// Writes one ice sales line to /output/entry.txt for make.fun's
// Sell Ice to a Penguin in One Line bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 161 characters: inside the gate's 1-199 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "Artisan glacier cubes, hand-chipped by a walrus sommelier — because your igloo deserves ice that did not just fall off the roof. First bag free, second bag fame.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });
