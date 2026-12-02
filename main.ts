// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes one funny, painfully honest store-review sentence about being an adult.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "One star: adulthood promised freedom but delivered bills, laundry, and Sunday-night dread with no unsubscribe button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
