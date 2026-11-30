// Donut Duel entry — writes one donut recipe to /output/entry.txt.
// Run it with: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The full recipe, kept as one plain text block.
const recipe = `Brown-Butter Donuts (1 kg High-Protein Flour)

Dough: 1000 g high-protein flour, 11 g instant yeast, 90 g sugar, 16 g salt, 2 large eggs (100 g), 550 ml warm milk (35 C), 70 g brown butter, cooled. Mix flour, yeast, sugar and salt, then add eggs and milk. Knead 10 minutes until smooth and elastic, then work in the brown butter and knead 5 minutes more. Cover and proof 60-90 minutes until doubled. Roll 1.5 cm thick, cut 8 cm rings, proof 30 minutes more. Fry at 172 C, 60-75 seconds per side, until deep golden. Drain on a rack.

Topping 1 - Gula Aren Glaze: melt 150 g gula aren with 60 ml coconut milk, dip warm donuts, shower with toasted coconut.

Topping 2 - Pandan Sugar: toss hot donuts in 100 g caster sugar with 1 tsp pandan powder.

Tips: (1) Keep oil at 170-175 C so donuts fry crisp, never greasy. (2) Proof until a poked dent springs back slowly - that means fully risen. (3) Cool on a rack and store airtight once cool; never refrigerate, or they go stale fast.`;

// Bits of text the recipe must carry before it is worth writing out.
const mustContain = ["1000 g", "Topping 1", "Topping 2", "Tips:"];

function checkRecipe(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`Recipe must be 1-1000 characters, got ${text.length}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Recipe must not be only whitespace.");
  }
  for (const piece of mustContain) {
    if (!text.includes(piece)) {
      throw new Error(`Recipe is missing required text: ${piece}`);
    }
  }
}

checkRecipe(recipe);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, recipe, "utf8");

console.log(`Wrote ${OUTPUT_PATH} (${recipe.length} characters).`);
