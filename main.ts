// Rehired Monday — one line about working with an AI coworker.
// The joke is built from three workplace beats that escalate in order:
// a Friday layoff, a Monday return as a consultant, and triple pay to
// explain work nobody else could follow. The line is fixed so every
// run writes exactly the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const beats = {
  coworker: "Our AI coworker",
  exit: "was laid off Friday",
  return: "rehired Monday as a consultant",
  price: "at triple pay",
  punchline: "to explain its own work",
} as const;

function composeLine(): string {
  const { coworker, exit, return: back, price, punchline } = beats;
  return `${coworker} ${exit} and ${back}, ${price}, ${punchline}.`;
}

function checkLine(line: string): void {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 120) {
    problems.push(`length ${line.length} is outside the 1-120 gate`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("line must stay on a single line");
  }
  if (!line.trim()) {
    problems.push("line must not be only white space");
  }
  // Clean prose only: no double spaces, no stray edge whitespace, and
  // the sentence must open capitalised and close with a full stop.
  if (line !== line.trim() || line.includes("  ")) {
    problems.push("line must not contain leading, trailing, or double spaces");
  }
  if (!/^[A-Z]/.test(line) || !line.endsWith(".")) {
    problems.push("line must start capitalised and end with a full stop");
  }
  // Every comic beat has to survive composition, in escalating order.
  const order = ["laid off Friday", "rehired Monday", "triple pay", "explain its own work"];
  let cursor = -1;
  for (const beat of order) {
    const at = line.indexOf(beat);
    if (at <= cursor) {
      problems.push(`beat "${beat}" is missing or out of order`);
    }
    cursor = at;
  }
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
}

function main(): void {
  const line = composeLine();
  checkLine(line);
  const target = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== line) {
    throw new Error("readback does not match the composed line");
  }
  console.log(`wrote ${written.length} characters to ${target}`);
}

main();
