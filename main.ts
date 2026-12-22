import { mkdirSync as ensureOutputDir, writeFileSync as saveEntry } from "node:fs";
const entryText = "You keep sipping air and looking betrayed. It's 3pm, I've been empty since 10, and the coffee you're hoping for is in the kitchen, not in me.";
ensureOutputDir("/output", { recursive: true });
saveEntry("/output/entry.txt", entryText + "\n", "utf8");
