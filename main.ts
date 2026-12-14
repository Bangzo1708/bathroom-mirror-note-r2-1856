// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
//
// The note is written for one specific person, found at one specific
// moment: half-awake, toothbrush still in hand, looking at themselves
// in the bathroom mirror first thing in the morning.
//
// Why this line works:
//   - It opens on a tiny, concrete, slightly embarrassing detail that
//     only someone who shares a bathroom would notice (toothpaste on
//     the chin) — that specificity is what makes it feel like a real
//     note from a real partner or housemate, not a greeting card.
//   - It then flips that teasing observation into a verdict: despite
//     the mess, this person is still the best part of the writer's
//     day. The warmth lands because the joke came first.
//   - It avoids the usual mirror-note cliches: no "you got this",
//     no motivational poster voice, no meta joke about the mirror
//     itself. It sounds like something a person would actually write
//     on a sticky note with a dying pen.
//
// The program is deliberately deterministic: it writes exactly one
// fixed line to /output/entry.txt, every run, with no randomness,
// no clock, no network, and no input. The only checks are the gate
// conditions themselves (1-140 UTF-8 characters, not whitespace),
// verified before anything touches the disk so a bad edit to the
// note fails loudly here instead of failing silently at the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

// The chosen note. Kept as a single literal so the exact text that
// reaches the judge is visible at a glance and cannot drift.
const NOTE =
  "Toothpaste on your chin again. Still, somehow, the best thing I'll see all day.";

/**
 * Count characters the way a reader would: by Unicode code point,
 * so an em dash or an apostrophe each count as one character.
 */
function characterCount(text: string): number {
  return [...text].length;
}

/**
 * Enforce the entry gate before writing: the note must be a single
 * line of 1-140 characters and must contain something other than
 * whitespace. Throws with a plain explanation if either rule breaks.
 */
function assertValidNote(note: string): void {
  if (note.includes("\n") || note.includes("\r")) {
    throw new Error("The mirror note must be a single line.");
  }

  const length = characterCount(note);
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `The mirror note is ${length} characters; the gate allows ` +
        `${MIN_LENGTH}-${MAX_LENGTH}.`,
    );
  }

  if (note.trim().length === 0) {
    throw new Error("The mirror note must not be whitespace only.");
  }
}

function main(): void {
  assertValidNote(NOTE);

  // Create the output directory if the runner has not already.
  // Only the directory is created; its permissions are left exactly
  // as the environment set them.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  // Write the note as UTF-8 with no trailing newline, so the file
  // contains precisely the one line the judge should read.
  writeFileSync(OUTPUT_PATH, NOTE, "utf8");

  console.log(
    `Wrote ${characterCount(NOTE)} characters to ${OUTPUT_PATH}: ${NOTE}`,
  );
}

main();
