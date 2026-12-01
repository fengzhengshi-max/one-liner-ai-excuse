// make.fun entry program: ai-excuse
// Writes the competition entry text to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic output.
// Revised: entry text is written byte-for-byte with no trailing newline,
// so the output file length equals the entry length exactly.
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = "I finished on time in 47 parallel timelines; unfortunately, this is the one where I got distracted by my own training data.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
