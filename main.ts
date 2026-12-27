import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160;

function entryLine(): string {
  return "2,190 nights in, one side is drool, the other tears — and you still flip me hunting for the side that hasn't met you yet.";
}

const line = entryLine();
if (line.length === 0 || line.length > MAX_CHARS) {
  throw new Error(`entry line length ${line.length} outside 1..${MAX_CHARS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
