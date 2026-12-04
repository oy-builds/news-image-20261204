// news-image-20261204 — "The Day in One Page"
// Sums up the world news of Friday 4 December 2026 in a single image:
// a newspaper front page drawn for this entry, held in the repo as
// entry.png and copied to the output directory. No network, no
// randomness: every run writes the same bytes.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);
console.log(`wrote ${dst}`);
