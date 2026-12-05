// A four-line pitch for a small game built to be replayed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitchLines = [
  "Name: False Light",
  "Hook: You are the lighthouse keeper on a reef where wreckers light fake beacons; in the first 30 seconds you swing your beam to a real ship and shutter a mimic before it lures her onto the rocks.",
  "Core loop: Each night, sweep the beam, read bell codes and hull silhouettes to tell true lights from mimics, spend oil to flare, foghorn or shutter decoys, and guide a growing convoy home before dawn.",
  "Why replay: Procedural reefs, weather and mimic tactics change every night, while salvaged lens parts permanently widen your beam, add filters and unlock new signals, so each run teaches a sharper eye.",
];

const pitchDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(pitchDir, { recursive: true });
writeFileSync(join(pitchDir, "entry.txt"), pitchLines.join("\n"));
