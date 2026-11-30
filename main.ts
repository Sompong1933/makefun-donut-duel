// main.ts — writes the donut recipe to /output/entry.txt.
// Entry for make.fun bounty "Donut Duel: The 1 kg High-Protein Recipe".
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
// Completeness check: a valid recipe must start from 1 kg of flour and
// include both topping variations plus the tips, or it loses to any
// complete recipe that does.
for (const needle of ["1000 g", "Topping 1", "Topping 2", "Tips:"]) {
  if (!text.includes(needle)) {
    throw new Error(`entry.txt is missing a required section: ${needle}`);
  }
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text.slice(0, 80)}...`);
