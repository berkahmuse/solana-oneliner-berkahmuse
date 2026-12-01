// Solana One-Liner Open — @berkahmuse entry.
// Writes one line of copy pitching Solana to /output/entry.txt.
// Deterministic: no clock, no network, no randomness, no secrets.
// Run: node main.ts  (Node 22+)
import { mkdirSync, writeFileSync } from "node:fs";

// Pitch angle: an everyday analogy (a text message) for the two things a
// first-time reader needs to feel — global reach and near-zero cost.
// The setup names the network's speed (money crossing the world as fast as
// a text); the punchline lands the price (less than a penny), so the line
// answers both "how fast?" and "how much?" in one breath.
const SETUP = "Solana moves money like a text: across the world in a blink,";
const PUNCHLINE = " for less than a penny.";

const LINE = SETUP + PUNCHLINE;

// Gate (kit RULES.txt): entry must be 1-200 characters, a single line, and
// not only whitespace. Fail loudly here instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
// No surrounding whitespace: padding would count toward the 200-char cap
// and read as a formatting slip in the published line.
if (LINE !== LINE.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
