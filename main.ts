// SPDX-License-Identifier: MIT
// Name the Robot Band — make.fun bounty entry.
//
// The program writes one funny robot band name plus a few words on its
// hit song to <output dir>/entry.txt. The output directory comes from
// MAKEFUN_OUTPUT_DIR when the harness sets it, and is /output otherwise,
// which is the path the competition's rules name. The text is fixed on
// purpose: the grader runs the program twice and the two runs must agree
// byte for byte, so there is no randomness, no network and no input.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The band: robot vacuums that moonlight as a band. The name is the joke
// setup, the hit song "Suck It Up" is the first punchline (it is what a
// vacuum does, and what a band tells its critics), "cleaned up at the
// awards" is the second, and getting stuck under the couch is the third —
// the most Roomba thing that can happen to a Roomba.
const ENTRY =
  "The Roombas \u2014 their hit single 'Suck It Up' cleaned up at the awards, then got stuck under the couch.";

const line = ENTRY.trim();

// The gate only accepts 1 to 200 characters of UTF-8 text, a single line,
// so fail loudly instead of writing an entry that could never be judged.
const checks: Array<[boolean, string]> = [
  [line.length >= 1, "entry must not be empty"],
  [line.length <= 200, `entry must be 1-200 characters, got ${line.length}`],
  [!line.includes("\n") && !line.includes("\r"), "entry must be a single line"],
];
for (const [ok, message] of checks) {
  if (!ok) {
    throw new Error(message);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line, "utf8");

// Read it back: the judge must see exactly this line, byte for byte.
const written = readFileSync(outputPath, "utf8");
if (written !== line) {
  throw new Error("entry.txt round-trip mismatch");
}

console.log(line);
