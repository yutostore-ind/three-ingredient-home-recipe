// The 3-Ingredient Home Recipe That Tastes Expensive — Make.fun bounty entry.
// Writes one recipe line (at most 160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Pecorino, black pepper, spaghetti — emulsify the starchy pasta water into a glossy cacio e pepe that tastes like a Rome trattoria, not Tuesday dinner.";

const trimmed = ENTRY.trim().replace(/\s+/g, " ");
if (trimmed.length < 1 || trimmed.length > 160) {
  throw new Error(`entry length ${trimmed.length} out of range 1..160`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");
