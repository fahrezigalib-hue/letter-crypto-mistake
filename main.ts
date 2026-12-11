// Write the Letter a Friend Needs After Their First Crypto Mistake
// Slug: u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
// Entry: 449 characters (gate: 1-700 UTF-8 characters)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Hey — breathe. Losing money on your first crypto mistake doesn't make you foolish; it makes you initiated, and almost everyone pays some tuition. The lesson worth keeping: never risk money you need, and size every bet so being wrong is boring, not devastating. Write down what happened while it's fresh, then step back for a week. You're still the same careful person, just with better data now. I'm here, and we'll laugh about this tuition someday.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf-8");
