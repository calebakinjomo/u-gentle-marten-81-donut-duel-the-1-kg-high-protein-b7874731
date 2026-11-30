// Donut Duel entry — writes a 1-kg high-protein donut recipe to /output/entry.txt.
// Node 22, no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = [
  "1-KG HIGH-PROTEIN DONUTS — golden outside, pillowy inside. Makes 24.",
  "Flour 1000g; milk 420ml lukewarm; instant yeast 12g; sugar 100g; salt 16g; eggs 2; butter 80g softened; vanilla 2 tsp; oil for frying.",
  "1. Stir yeast and 1 tbsp sugar into warm milk (38C). Rest 10 min till foamy.",
  "2. Mix flour, sugar, salt, eggs, vanilla, milk. Knead 10 min, add butter, knead 8 min more till smooth and stretchy (windowpane test).",
  "3. Cover; rise 60-90 min till doubled.",
  "4. Roll 1.5cm thick; cut 8cm rings, 3cm holes. Rest 30-45 min till puffy.",
  "5. Fry in oil at 175-180C, 3-4 at a time, 60-90 sec a side, till golden. Drain on a rack.",
  "TOPPINGS: (a) Vanilla glaze: 200g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip warm. (b) Cinnamon sugar: 100g sugar + 2 tsp cinnamon; toss warm donuts.",
  "TIPS: Keep oil 175-180C — cool oil makes greasy donuts; too many at once crashes the heat. Strong flour needs the full knead and a full proof, or donuts stay dense. Glaze while warm to seal in softness; eat same day.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${[...RECIPE].length} chars)`);
