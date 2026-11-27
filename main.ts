import { mkdirSync, writeFileSync } from "node:fs";

// One-liner entry: setup (hire an AI agent to do my job) + surprise payoff
// (the agent outsources the work back to me — at a markup).
const LINE =
  "I hired an AI agent to do my job — now it outsources the work back to me, at a markup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
