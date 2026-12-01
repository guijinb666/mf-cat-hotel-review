import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Food's late, the bed is mine, the staff sheds and snores, and the 4am wake-up call was never booked — one star, staying forever.";

// Guard: the gate needs 1–159 characters of real text, one line, no padding.
if (!entry.trim() || entry.length > 159 || entry.includes("\n")) {
  throw new Error("entry out of bounds");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
