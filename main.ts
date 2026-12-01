// Solana One-Liner Open — @berkahmuse entry.
// Writes one line of copy pitching Solana to /output/entry.txt.
// Deterministic: no clock, no network, no randomness, no secrets.
// Run: node main.ts  (Node 22+)
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana moves money like a text: across the world in a blink, for less than a penny.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
