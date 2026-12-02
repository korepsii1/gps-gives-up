// Where the GPS Finally Gives Up
// (u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
// Writes the one line a GPS says out loud when it finally gives up,
// to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I have deleted your home address from your favorites, as it would be dishonest of me to imply that you are ever getting back there.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
