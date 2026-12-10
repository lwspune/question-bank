import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { pdfHead, PDF_FONT_DIR } from "../src/lib/export/pdf/assets";

/**
 * The PDF printer carries no fonts of its own, so a script with no bundled
 * face prints as boxes. Malayalam (DHSE Kerala Plus Two, 2026-12-07) and Telugu
 * (AP EAPCET, 2026-12-10) joined Devanagari; this holds the chain from the face
 * to the deployed file.
 */
const head = pdfHead();
const fontUrls = [...head.matchAll(/url\("(file:[^"]+)"\)/g)].map((m) => m[1]).filter((u) => u.includes("/fonts/"));
const ourFonts = fontUrls.filter((u) => fileURLToPath(u).startsWith(PDF_FONT_DIR));

describe("pdfHead fonts", () => {
  it("links only font files that exist", () => {
    expect(ourFonts.length).toBeGreaterThan(0);
    for (const u of ourFonts) expect(existsSync(fileURLToPath(u)), u).toBe(true);
  });

  it("has a Malayalam face at regular and bold, limited to the Malayalam block", () => {
    const faces = head.match(/@font-face\{font-family:"PV Malayalam";[^}]+\}/g) ?? [];
    expect(faces.map((f) => f.match(/font-weight:(\d+)/)?.[1]).sort()).toEqual(["400", "700"]);
    for (const f of faces) expect(f).toMatch(/unicode-range:U\+0D00-0D7F/);
  });

  it("has a Telugu face at regular and bold, limited to the Telugu block", () => {
    const faces = head.match(/@font-face\{font-family:"PV Telugu";[^}]+\}/g) ?? [];
    expect(faces.map((f) => f.match(/font-weight:(\d+)/)?.[1]).sort()).toEqual(["400", "700"]);
    for (const f of faces) expect(f).toMatch(/unicode-range:U\+0C00-0C7F/);
  });

  it("declares each file's real format", () => {
    for (const m of head.matchAll(/url\("([^"]+)"\) format\("([^"]+)"\)/g)) {
      expect(m[2], m[1]).toBe(m[1].endsWith(".ttf") ? "truetype" : "woff2");
    }
  });

  it("ships every bundled font file in the export function (next.config tracing)", () => {
    const config = readFileSync(join(process.cwd(), "next.config.mjs"), "utf8");
    for (const ext of new Set(ourFonts.map((u) => u.slice(u.lastIndexOf("."))))) {
      expect(config, ext).toContain(`./src/lib/export/pdf/fonts/*${ext}`);
    }
  });

  it("names the Malayalam and Telugu faces in every PDF body font stack", () => {
    for (const f of ["src/lib/export/pdf/paperHtml.ts", "src/lib/export/pdf/formulaSheetHtml.ts", "src/lib/ebooks/theme.ts"]) {
      const src = readFileSync(join(process.cwd(), f), "utf8");
      expect(src, f).toMatch(/font-family: "PV Serif", "PV Devanagari", "PV Malayalam", "PV Telugu"/);
    }
  });
});
