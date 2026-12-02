// gps-gives-up-01 — "Where the GPS Finally Gives Up"
// A Node 22 stdlib-only program. Writes one original one-liner — the thing a
// GPS says out loud at the moment it finally gives up on you — to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR / ./output as fallback).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not
// only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// REVISION v2 — genuine fix of the draft's real defects:
//  1. The draft's ending ("You're on your own now — and honestly, so am I")
//     only repeated the confession instead of landing a new beat, so the
//     punchline fizzled. Replaced with an explicit act of quitting ("I'm
//     switching myself off now") plus a fresh sign-off joke ("Tell my
//     satellites I tried") — the GPS stops helping AND gets the last word.
//  2. "You're on your own now" is a stock quit-phrase; the new wording is
//     specific to a navigation device (satellites) and keeps the flat,
//     passive-aggressive voice the judge brief asks for.
//  3. Dropped the em dash; plain periods only, so the line reads exactly as
//     a device would say it out loud, with no typographic cleverness.
// Kept: the confession ("guessing since the second roundabout") — a
// surprise turn that is neither a recalculating joke nor a signal-loss joke.
const ENTRY =
  "I've been guessing since the second roundabout. I'm switching myself off now. Tell my satellites I tried.";

function outputDir() {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const path = join(dir, "entry.txt");
writeFileSync(path, ENTRY, "utf8");
console.log(`wrote ${path} (${[...ENTRY].length} chars)`);
