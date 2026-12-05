import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// A four-line game pitch: name, hook, core loop, and why it replays.
const entryParts = [
  "Name: Last Light Shift\n",
  "Hook: You keep a lighthouse whose beam saves ships by day, but at night something out there wears their lights back at you.\n",
  "Core loop: Sweep the beam to identify ships, bend it with rotating prisms to guide real ones home, and douse it before the mimics copy your signal.\n",
  "Why replay: Procedural storms and mimic captains learn your favourite patterns each run, while every dawn unlocks a new lens that rewrites the beam's physics.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");
