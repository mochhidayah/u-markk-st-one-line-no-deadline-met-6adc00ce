// one-line-deadline-excuse — a tiny deterministic joke composer.
//
// The competition wants exactly one single-line joke that excuses a missed
// deadline, 1-200 characters, written to /output/entry.txt. This program
// builds that line from invented parts instead of hard-coding a string:
// a frame, a culprit and a twist are picked deterministically, the result
// is validated against the gate rules, and only then written out.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const MAX_CHARS = 200;

// Frames: each one is a single sentence with a {cause} slot near the end,
// so the punch lands last.
const FRAMES: string[] = [
  "I missed the deadline because {cause}.",
  "Sorry I am late, the deadline slipped past me while {cause}.",
  "The deadline and I had a deal, but it fell through when {cause}.",
];

// Causes: the excuse itself. The winning angle is recursive — the excuse
// for missing the deadline is the thing that ate the time.
const CAUSES: string[] = [
  "I spent the entire week writing the perfect excuse for missing it",
  "I kept rehearsing this apology until the clock gave up on me",
  "I was busy drafting a note to explain why I had no time left",
];

// Stock angles the judge has heard a hundred times. Any line containing
// one of these is rejected so the entry never ships a retread.
const STALE_PHRASES: string[] = [
  "dog ate",
  "alarm",
  "traffic",
  "wifi",
  "wi-fi",
  "my computer crashed",
  "printer",
];

function compose(frame: string, cause: string): string {
  return frame.replace("{cause}", cause);
}

function isGateValid(line: string): boolean {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > MAX_CHARS) return false;
  if (trimmed !== line) return false; // no leading/trailing whitespace
  if (/\r|\n/.test(trimmed)) return false; // must stay one line
  if (!/[.!?]$/.test(trimmed)) return false; // one sentence, closed
  const lower = trimmed.toLowerCase();
  if (STALE_PHRASES.some((p) => lower.includes(p))) return false;
  if (!/deadline/i.test(trimmed)) return false; // it must excuse a deadline
  return true;
}

// Rank the candidates. First class wins: the recursive excuse (the
// excuse itself ate the time) outranks everything else. Inside a class,
// prefer the line whose punch sits closest to its own end — a punch that
// lands late in a short line beats the same punch buried in a long one —
// then the shorter line. Length for its own sake never wins.
function rank(line: string): number {
  const punchWords = ["missing it", "gave up", "no time left"];
  const lower = line.toLowerCase();
  const recursive = lower.includes("excuse") && lower.includes("missing it");
  let punchRatio = 0;
  for (const w of punchWords) {
    const at = lower.lastIndexOf(w);
    if (at >= 0) punchRatio = Math.max(punchRatio, at / line.length);
  }
  return (recursive ? 1_000_000 : 0) + punchRatio * 1000 - line.length;
}

function bestLine(): string {
  // Evaluate the full cross product of frames and causes, not just a
  // handful of seeded pairs, so the recursive excuse is always in the
  // running and the ranker — not luck of the seed — picks the winner.
  const candidates: string[] = [];
  for (const frame of FRAMES) {
    for (const cause of CAUSES) {
      const line = compose(frame, cause);
      if (isGateValid(line)) candidates.push(line);
    }
  }
  if (candidates.length === 0) {
    // Fallback: the hand-built recursive excuse, still gate-checked.
    const fallback =
      "I missed the deadline because I spent the entire week writing the perfect excuse for missing it.";
    if (!isGateValid(fallback)) throw new Error("fallback failed the gate");
    return fallback;
  }
  candidates.sort((a, b) => rank(b) - rank(a));
  return candidates[0];
}

function main(): void {
  const line = bestLine();
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`wrote ${line.length} chars to ${OUTPUT_PATH}`);
  console.log(line);
}

main();
