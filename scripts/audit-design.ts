/**
 * The design ratchet's report (DESIGN_SPEC.md Part 4).
 *
 *   npm run audit:design              # totals + the 15 files with the most to clean
 *   npm run audit:design -- --update  # after cleaning a page: lock the lower counts in
 *
 * tests/design-ratchet.test.ts fails any src/ file that gains text under 12 px,
 * a raw palette colour (outside /notes, /guide and V) or a retired Button type.
 * Pure core: scripts/lib/designRatchet.ts.
 */
import fs from "node:fs";
import path from "node:path";
import { compareDesign, scanDesign, type DesignBaseline } from "./lib/designRatchet";

const ROOT = path.resolve(__dirname, "..");
const BASELINE = path.join(ROOT, "scripts/design/design-baseline.json");

const now = scanDesign(ROOT);
const sorted = (b: DesignBaseline) => Object.fromEntries(Object.keys(b).sort().map((k) => [k, b[k]]));

if (process.argv.includes("--update")) {
  const was: DesignBaseline = fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, "utf8")) : {};
  const { increased } = compareDesign(now, was);
  if (increased.length && fs.existsSync(BASELINE)) {
    console.error("Refusing: these files GAINED design debt, fix them first:");
    for (const c of increased) console.error(`  ${c.file} ${c.kind}: ${c.was} -> ${c.now}`);
    process.exit(1);
  }
  fs.writeFileSync(BASELINE, JSON.stringify(sorted(now), null, 1) + "\n");
  console.log(`baseline written: ${Object.keys(now).length} files`);
} else {
  const t = { smallText: 0, rawPalette: 0, retiredButton: 0 };
  for (const d of Object.values(now)) for (const k of Object.keys(t) as (keyof typeof t)[]) t[k] += d[k];
  console.log(`text under 12 px: ${t.smallText}   raw palette colours: ${t.rawPalette}   retired buttons: ${t.retiredButton}   (${Object.keys(now).length} files)`);
  const top = Object.entries(now)
    .map(([f, d]) => [f, d.smallText + d.rawPalette + d.retiredButton, d] as const)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15);
  for (const [f, n, d] of top) console.log(`${String(n).padStart(5)}  ${f}  (small ${d.smallText}, palette ${d.rawPalette}, buttons ${d.retiredButton})`);
}
