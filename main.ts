// Funniest Late Excuse: One Sentence, Judged — entry program.
// Writes one line (at most 199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I\u2019m late \u2014 a goose stole my laptop, held it for ransom, and the negotiation ran long.";

function validateLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(
      `entry line must be 1-199 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
