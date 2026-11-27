import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I hired an AI agent to do my job — now it outsources the work back to me, at a markup.";

// Self-check gate: entry must be 1–200 chars, not only whitespace, one line.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error("entry violates the 1-200 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);
