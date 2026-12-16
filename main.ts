// Parent review 2026-12-16: dilute-bulk-brighten with real
// amounts, no potato myth; ship it.
// Parent-review revision: added word-count guard alongside the char guard.
// Entry: rescue oversalted vegetable soup, cap 780 chars / 120 words.
// Guests arrive in 20 minutes, so every step carries a real time.
// The potato-absorbs-salt myth was rejected: it barely works.
// Real fix is dilution plus unsalted bulk, then acid and fat.
// Removing a third of the broth first prevents a watery soup,
// because reserved broth can be added back 100ml at a time.
// Amounts use ordinary staples: rice, beans, frozen vegetables.
// Sugar and lemon are support acts, not the main rescue.
// Six candidate plans were pairwise-judged in candidates.md.
// Numbered steps keep it scannable while the pot is on the stove.
// One closing line explains why it works, as the brief requires.
// Both guards run in code: character cap and word cap.
// Output goes to /output/entry.txt with a trailing newline.
// Console log prints chars/cap, words/cap, and the full text.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `Rescue plan (20 minutes):
1. Stop simmering; remove 1/3 of the broth (about 500ml) and set aside.
2. Add 500ml hot water plus 1 tsp sugar and 1 tbsp lemon juice or vinegar; simmer 3 minutes.
3. Stir in 200g cooked rice, pasta, or white beans and 200g frozen peas or chopped carrots; simmer 8 minutes.
4. Taste. Add back reserved broth 100ml at a time only if needed; finish with 1 tbsp olive oil and fresh herbs.
Why it works: dilution lowers salt concentration, unsalted bulk absorbs seasoned broth, and acid/fat rebalance perception without hiding salt under more salt.`;
const CAP = 780;
const WORD_CAP = 120;
const words = text.split(/\s+/).filter(Boolean).length;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}
if (words > WORD_CAP) {
  throw new Error(`too many words: ${words}/${WORD_CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} chars, ${words}/${WORD_CAP} words\n${text}`);
