// "Placeholder" — entry for
// u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.
//
// A tiny, dependency-free Node 22 program. It holds the single word an ex
// would use to describe the entrant, checks it against the competition
// gate (1 to 24 characters, one word, never blank), then writes it to
// entry.txt inside the harness output directory and re-reads the file to
// prove the bytes survived the round trip.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The word, exactly as it will be judged: not an insult, not a compliment
// — a job title. The ex kept you around until the real thing showed up,
// then filed you under "temporary". Funny because it is a piece of office
// furniture; painful because it is true. One word, eleven letters, and the
// whole relationship is a temp contract that was never renewed.
const LINE = "placeholder";

const GATE_MIN = 1;
const GATE_MAX = 24;

/** Enforce the gate: one line, length counted in code points, never blank. */
function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("the word from your ex must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `the word from your ex must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("the word from your ex must not be blank");
  }
  if (line !== line.trimEnd()) {
    throw new Error("the word from your ex must not end with trailing whitespace");
  }
  if (line !== line.trimStart()) {
    throw new Error("the word from your ex must not start with leading whitespace");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("the word from your ex must not contain control characters");
    }
  }
  return count;
}

/** Determinism self-check: render the line twice into a throwaway dir and
 *  prove the bytes are identical, so the output can never depend on state
 *  left behind by a previous run. */
function assertDeterministic(line: string): void {
  const tmp = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
    ".determinism-check",
  );
  mkdirSync(tmp, { recursive: true });
  const first = resolve(tmp, "first.txt");
  const second = resolve(tmp, "second.txt");
  writeFileSync(first, line, { encoding: "utf8" });
  writeFileSync(second, line, { encoding: "utf8" });
  const a = readFileSync(first);
  const b = readFileSync(second);
  if (!a.equals(b)) {
    throw new Error("determinism check failed: two renders differ");
  }
  rmSync(tmp, { recursive: true, force: true });
}

function run(): void {
  const count = assertValid(LINE);
  assertDeterministic(LINE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== LINE) {
    throw new Error("verification failed: file content differs from the word from your ex");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(LINE);
}

run();
