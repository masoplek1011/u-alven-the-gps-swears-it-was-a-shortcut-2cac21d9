import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The GPS's one-line excuse for "The GPS Swears It Was a Shortcut".
// Draft v2 (revised) — tighter ending, same angle: the GPS blames the map.
const LINE =
  "The map labelled that lake a shortcut and I merely obeyed — blame cartography, not navigation.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
