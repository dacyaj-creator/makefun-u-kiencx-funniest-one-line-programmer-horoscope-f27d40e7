import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mercury is in retrograde, which explains why your code worked yesterday and today it just stares at you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
