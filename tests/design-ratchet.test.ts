import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { compareDesign, scanDesign } from "../scripts/lib/designRatchet";

/**
 * The design ratchet (DESIGN_SPEC.md Part 4): no file under src/ may GAIN
 *  - text under 12 px (text-[9px] .. text-[11px]): use text-caption (Rule 4);
 *  - a raw palette colour outside /notes, /guide and V: use a token (Rule 3);
 *  - a retired Button type (no variant = the navy fill, `secondary`, `link`,
 *    `brandOutline`): use brand / outline / tertiary / ghost+iconTap (Rule 2).
 * Existing uses come down page by page; after cleaning, lock the lower counts
 * in with:  npm run audit:design -- --update
 */

const ROOT = path.resolve(__dirname, "..");
const BASELINE = path.join(ROOT, "scripts/design/design-baseline.json");

describe("design ratchet", () => {
  const { increased, decreased } = compareDesign(scanDesign(ROOT), JSON.parse(fs.readFileSync(BASELINE, "utf8")));

  it("no file gained small text, a raw palette colour or a retired button", () => {
    expect(increased.map((c) => `${c.file} ${c.kind}: ${c.was} -> ${c.now}`), "see the comment at the top of this test").toEqual([]);
  });

  it("the baseline records every drop (run: npm run audit:design -- --update)", () => {
    expect(decreased.map((c) => `${c.file} ${c.kind}: ${c.was} -> ${c.now}`)).toEqual([]);
  });
});
