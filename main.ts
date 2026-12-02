// Sell Sunscreen to a Vampire — make.fun entry (u-azazex-sell-sunscreen-to-a-vampire-77171bae)
// Writes the one-line pitch to /output/entry.txt (gate: UTF-8, 1-199 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You dodged stakes, garlic, and three centuries of bad sequels — don't let a Tuesday in July finish the job. SPF 5000: daylight, minus the dying.";

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry length ${text.length} outside 1-199`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} chars to /output/entry.txt`);
}

main();
