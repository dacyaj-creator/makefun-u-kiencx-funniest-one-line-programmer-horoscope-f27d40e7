import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mercury is in retrograde, which explains why your code worked yesterday and today it just stares at you.";

// Output contract: /output/entry.txt must be 1–159 UTF-8 characters, not only whitespace.
if (line.trim().length === 0 || line.length > 159) {
  throw new Error("horoscope line must be 1-159 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
