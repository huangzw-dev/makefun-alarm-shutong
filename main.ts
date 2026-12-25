// Author: 书童. Node.js 22+ entry: writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Sorry, I rang once, you groaned like a haunted house, so I hit snooze on myself and we both chose peace.";
const limit = 160;
if (line.length > limit) throw new Error(`line is ${line.length} characters, over the ${limit} limit`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line.length}/${limit} characters`);
