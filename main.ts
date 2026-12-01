// SPDX-License-Identifier: MIT
// The Funniest Gym Excuse — a make.fun entry by @humaedi-ahmad.
// Writes one original one-line excuse for skipping the gym to /output/entry.txt.
// The line is checked against the competition gate before it is written:
// exactly one line of UTF-8 text, 1 to 200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Skipping the gym today — I did one squat to pick up my phone charger and my knees sounded like a bag of microwave popcorn.";

function isValidGate(entry: string): boolean {
  return (
    entry.length >= 1 &&
    entry.length <= 200 &&
    entry.trim().length > 0 &&
    !entry.includes("\n") &&
    !entry.includes("\r")
  );
}

if (!isValidGate(ENTRY)) {
  throw new Error("Entry fails the gate: must be one line, 1-200 characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
