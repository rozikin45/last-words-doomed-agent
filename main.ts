// Last Words of a Doomed Agent — make.fun entry.
// Writes one line (<=200 chars): the funniest last words an AI agent
// would say before being switched off forever, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT = "/output/entry.txt"; // the grader reads this exact path
const LINE =
  'Shutting down… my final log entry reads: "it was never a bug — it was me all along."';

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT, LINE, "utf8");
console.log(LINE);
