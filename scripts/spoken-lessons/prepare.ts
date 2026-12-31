/**
 * Step 1: read a lesson's script, list its clips, and drop the recordings whose words changed.
 *   npx tsx scripts/spoken-lessons/prepare.ts moment-of-inertia
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { clipsOf, mainPath, staleClips, type Clip, type SpokenScene, type VoiceSample } from "./clips";

const slug = process.argv[2];
if (!slug || !/^[a-z0-9-]+$/.test(slug)) throw new Error("usage: prepare.ts <lesson folder>");
const here = resolve("scripts/spoken-lessons", slug);
const out = resolve("generated-papers/spoken-lessons", slug);
const read = <T>(file: string, none: T): T => (existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as T) : none);

const scenes = createRequire(import.meta.url)(join(here, "lesson.js")) as SpokenScene[];
const clips = clipsOf(scenes, read<VoiceSample[]>(join(here, "samples.json"), []));
mkdirSync(join(out, "parts"), { recursive: true });
mkdirSync(join(out, "page/audio"), { recursive: true });

const scores = read<Record<string, unknown>>(join(out, "scores.json"), {});
const stale = staleClips(read<Clip[]>(join(out, "clips.json"), []), clips);
for (const key of stale) {
  delete scores[key];
  rmSync(join(out, "parts", `${key}.wav`), { force: true });
}
writeFileSync(join(out, "scores.json"), JSON.stringify(scores));
writeFileSync(join(out, "clips.json"), JSON.stringify(clips));
writeFileSync(join(out, "main.json"), JSON.stringify(mainPath(scenes)));
for (const f of ["index.html", "lesson.js"]) copyFileSync(join(here, f), join(out, "page", f));
console.log(`${clips.length} clips, ${clips.filter((c) => !(c.key in scores)).length} to record, ${stale.length} dropped (${stale.join(", ") || "none"})`);
console.log(out);
