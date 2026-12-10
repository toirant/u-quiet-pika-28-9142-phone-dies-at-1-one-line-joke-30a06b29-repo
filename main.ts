// Phone Dies at 1%: One-Line Joke Contest
// Writes exactly one funny line about a phone dying at 1% battery
// to /output/entry.txt.
//
// The gate: UTF-8 text, 1 to 140 characters, a single line, not only
// whitespace. The joke itself stays tight on purpose: the setup is the
// moment everyone knows (dying mid-text at 1%), and the punchline is the
// goodbye cut off mid-sentence, exactly the way a phone at 1% would end it.

import { mkdirSync, writeFileSync } from "node:fs";

// One line, 90 characters: the phone dies mid-text and its last words
// to the group chat never get finished.
const JOKE =
  "My phone died at 1% mid-text, so my last words to the group chat were 'tell my charger I—'";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE + "\n", "utf8");
