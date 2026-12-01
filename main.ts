// Placard from 3026 — a single-sentence museum label for a 2026 toothbrush.
// Written to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Recovered from a 2026 bathroom, this bristled stick was pressed against human teeth twice daily in a ritual its owners called hygiene and its dentists called insufficient.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
