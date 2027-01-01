/** Checks lesson files for V+ (src/lib/plus/teach): npx tsx scripts/plus/check-teach.ts <file.ts> [more]. Exits 1 on a fault. Reads files only. */
import path from "node:path";
import { pathToFileURL } from "node:url";
import { teachingFaults } from "@/lib/plus/teach/rules";
import type { TeachSet } from "@/lib/plus/teach";

async function main() {
  let bad = 0;
  for (const file of process.argv.slice(2)) {
    const sets = Object.values(await import(pathToFileURL(path.resolve(file)).href)).filter((v): v is TeachSet => !!v && typeof v === "object" && Object.values(v).every((t) => !!t && typeof t === "object" && "steps" in t));
    const at = [0, 0, 0];
    let ideas = 0;
    for (const set of sets)
      for (const [idea, t] of Object.entries(set)) {
        ideas++;
        for (const s of t.steps) at[s.right]++;
        for (const f of teachingFaults(t)) {
          bad++;
          console.log(`${idea}: ${f}`);
        }
      }
    console.log(`${path.basename(file)}: ${ideas} ideas, right answer at A/B/C ${at.join("/")}`);
  }
  if (bad) process.exitCode = 1;
}
void main();
