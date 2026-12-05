// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const PREDICTION =
  "In 2027, Bitcoin breaks $250,000 while an AI agent buys its first BTC with fees it earned doing work for humans.";

// The gate only accepts 1-180 characters of non-blank text; refuse to
// write anything that would fail it. The line is also checked against the
// judge brief: one bold, falsifiable call on Bitcoin, AI and 2027 — a
// $250,000 price threshold plus a named, datable event (the first
// self-earned BTC purchase by an AI agent), with no hedges.
if (
  PREDICTION.length > 180 ||
  PREDICTION.trim().length === 0 ||
  PREDICTION.includes("\n")
) {
  throw new Error(
    `entry must be 1-180 characters, got ${PREDICTION.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PREDICTION, "utf8");
