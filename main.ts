import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Grandma's pork potstickers sizzle, lacy-gold underneath, steam smelling of ginger and chive: pour in 1 tsp flour whisked into 80ml water for the last 3 minutes — Dad counts his like poker chips.";

if (entry.length < 1 || entry.length > 200 || entry.includes("\n") || entry.includes("\r") || entry.trim().length === 0) {
  throw new Error(`Invalid entry: ${entry.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
