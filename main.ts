// The Funniest Excuse for Being Late — one line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late. I was early to the wrong dentist, and they were too polite to stop me until the fluoride.";

// Brief guard: exactly one line, 1-200 characters.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line out of spec: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
