// Entry program for the make.fun bounty:
// "Write the Letter a Friend Needs After Their First Crypto Mistake".
// Writes one plain-spoken letter to /output/entry.txt (UTF-8, 1-700 chars).
// Node standard library only; no dependencies, no network.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The letter, kept as one constant so the guard below checks exactly
// what gets written. Warm, one honest lesson, plain-spoken, no dashes
// fancier than a plain hyphen inside "stomach-drop".
const ENTRY =
  "Hey. I know that stomach-drop feeling, because I have stared at a wallet that was full an hour ago too. You are not stupid; you were new, and crypto charges tuition faster than it teaches. Here is the one lesson worth keeping: never sign or send anything while your heart is pounding. Walk away, sleep, then check the address letter by letter with a clear head. The money may be gone, but the part of you that learns from this is exactly the part that keeps the next, bigger amount safe. I am still in your corner.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;
const MIN_CHARS = 1;
const MAX_CHARS = 700;

// Named so a failure says which rule broke, not just that one did.
const BANNED: ReadonlyArray<readonly [string, string]> = [
  ["\u2014", "em dash"],
  ["\u2013", "en dash"],
  ["\u00b7", "middot"],
  ["--", "double hyphen"],
];

function assertEntry(text: string): number {
  const count = [...text].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}..${MAX_CHARS} characters, got ${count}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  for (const [sequence, name] of BANNED) {
    if (text.includes(sequence)) {
      throw new Error(`entry contains a banned ${name}`);
    }
  }
  return count;
}

const charCount = assertEntry(ENTRY);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
chmodSync(OUTPUT_PATH, 0o644);
console.log(`wrote ${OUTPUT_PATH} (${charCount} characters)`);
