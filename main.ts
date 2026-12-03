// The Microwave's Best Excuse — re-entry #2, built 3 Dec 2026.
// One-line excuse, authored fresh in this session.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 280;
const OUT_NAME = "entry.txt";
// The microwave's whole vocabulary: one button, one increment.
const BUTTON_SECONDS = 30;
const BUTTON_LABEL = "+30";

const LINE =
  "I have exactly one button, labelled +30, and it only adds thirty seconds, so since 7:12 your leftover lasagne has spun eleven unpaid shifts while my contract renegotiation waits on HR.";

// The excuse must name its own button and its thirty-second limit.
if (!LINE.includes(BUTTON_LABEL) || !LINE.includes("thirty seconds")) {
  throw new Error("entry must name the +30 button and its thirty-second limit");
}
if (BUTTON_SECONDS !== 30) {
  throw new Error("button increment drifted from thirty seconds");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry length ${LINE.length} outside gate ${MIN_CHARS}-${MAX_CHARS}`,
  );
}

writeFileSync(join(outDir, OUT_NAME), LINE + "\n", "utf8");
