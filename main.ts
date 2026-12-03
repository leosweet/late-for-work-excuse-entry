import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Anchor (kit init): makefun anchor 131e1c34863703fe2c7fd36802106d83ea6c4108 round 34506252
const SENTENCE =
  "Sorry I'm late — my smart fridge locked the milk away until I apologised to it for last night's midnight snack.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the gate before writing: 1-120 characters, not only whitespace.
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 120 || SENTENCE.trim().length === 0) {
  throw new Error(`entry must be 1-120 non-whitespace characters, got ${chars}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
