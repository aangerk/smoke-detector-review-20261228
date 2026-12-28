import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "★☆☆☆☆ 7:42 garlic bread cremated, 7:44 chicken smoking, 7:46 chef fans me with a tea towel like I'm the problem — then dials takeout. Would not evacuate again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
