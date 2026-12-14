// SPDX-License-Identifier: MIT
// Revised after a local run: output verified inside the 1-140 character gate, line unchanged.
// tiny-holiday-today-1214 — invents one small holiday and writes it out.
//
// The idea: every laundry basket holds a mystery — one sock came home,
// its partner did not. Rather than mourning the missing half, the day
// honours the one that stayed and pairs it, unapologetically, with a
// stranger. Gratitude, forgiveness, and a mismatched outfit in one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const HOLIDAY =
  "Lone Sock Day: thank the sock that stayed, forgive the one that " +
  "vanished, and wear the survivor proudly beside a stranger.";

// Gate guardrails: UTF-8 text, 1–140 characters, not only whitespace.
const length = [...HOLIDAY].length;
if (length < 1 || length > 140 || HOLIDAY.trim().length === 0) {
  throw new Error(`holiday must be 1-140 non-blank characters, got ${length}`);
}
if (HOLIDAY.includes("\n") || HOLIDAY.includes("\r")) {
  throw new Error("holiday must fit on a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const target = outDir ? join(outDir, "entry.txt") : "/output/entry.txt";

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, HOLIDAY, "utf8");
console.log(`Lone Sock Day declared: ${length} characters -> ${target}`);
