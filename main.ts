// One Sentence to Grow AgentQuest entry.
// Gate: one sentence, 240 characters max.
// Writes the entry sentence to /output/entry.txt (OUTPUT_PATH overrides).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const sentence =
  "Unlock a mintable AgentQuest badge at every 7-day check-in streak, with the profile showing days left to the next one, so users check in daily to earn their next mint.";

if (sentence.length < 1 || sentence.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${sentence.length}`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, sentence, "utf8");
