import { mkdirSync, writeFileSync } from "node:fs";

// The entry: the GPS itself speaking, at the moment it finally gives up.
// Setup: it has watched the driver miss the same turn three times.
// Twist: the destination itself is now disappointed in the driver.
// Flat, faintly passive-aggressive, and it blames the person holding it.
const ENTRY =
  "I have watched you miss this turn three times in a row. The destination is disappointed in you now. I'm done.";

// The competition's gate: a single line of 1-199 characters. Fail loudly
// rather than writing an entry the judge would reject.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}

// The platform runs the program as an unprivileged user and may mount the
// output directory elsewhere, so honour MAKEFUN_OUTPUT_DIR when it is set
// instead of assuming /output is writable (lesson 26: existsSync is not
// enough — a path can exist and still be unreadable/unwritable).
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");
}

main();
