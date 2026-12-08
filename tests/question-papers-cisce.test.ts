import { describe, expect, it } from "vitest";
import { cisceManifest, loadCisceSource, CISCE_PAPER_STEMS } from "../scripts/cisce-pyq/paper";
import { patternFor } from "../scripts/cisce-pyq/pattern";

/**
 * ICSE Class 10 + ISC Class 12 board papers on /question-papers (2026-12-07):
 * every transcription in scripts/cisce-pyq/data builds a whole paper whose best
 * possible score is its printed maximum. Reads committed files only, no DB.
 */
describe("cisceManifest — every CISCE transcription builds its printed paper", () => {
  it("knows all 14 papers (ICSE 2 years x 4 subjects, ISC 2 years x 3)", () => {
    expect(CISCE_PAPER_STEMS.filter((p) => p.exam === "icse-10")).toHaveLength(8);
    expect(CISCE_PAPER_STEMS.filter((p) => p.exam === "isc-12")).toHaveLength(6);
  });

  for (const { exam, stem } of CISCE_PAPER_STEMS) {
    it(`${exam} ${stem}: every row an item, marks reaching the printed total, one item per printed OR`, () => {
      const src = loadCisceSource(exam, stem);
      const r = cisceManifest(exam, src.paper, src.fingerprints);
      if (!r.ok) throw new Error(r.reason);
      const pattern = patternFor(exam, src.paper.subject, src.paper.year);
      expect(r.manifest.totalMarks).toBe(pattern.totalMarks);
      expect(r.manifest.durationMinutes).toBe(pattern.durationMinutes);
      expect(r.manifest.items).toHaveLength(src.paper.rows.length);
      expect(r.manifest.items.filter((it) => it.alternativeTo !== null)).toHaveLength(pattern.internalChoices);
      expect(r.manifest.slug).toBe(`${src.paper.year}-${src.paper.paperCode.toLowerCase()}`);
      expect(new Set(r.manifest.items.map((it) => it.contentHash)).size).toBe(r.manifest.items.length);
    });
  }

  it("says ICSE's Section B choice and ISC Maths' choice of sections on the page", () => {
    const icse = loadCisceSource("icse-10", "2025-Physics");
    const a = cisceManifest("icse-10", icse.paper, icse.fingerprints);
    if (!a.ok) throw new Error(a.reason);
    expect(a.manifest.title).toBe("ICSE Class 10 Physics 2025 (521)");
    expect(a.manifest.sections.find((s) => s.key === "B")?.note).toBe("Attempt any 4 of Q.4 to Q.9");

    const isc = loadCisceSource("isc-12", "2026-Mathematics");
    const b = cisceManifest("isc-12", isc.paper, isc.fingerprints);
    if (!b.ok) throw new Error(b.reason);
    for (const key of ["B", "C"]) {
      expect(b.manifest.sections.find((s) => s.key === key)?.note).toContain("Answer either Section B or Section C");
    }
  });

  it("fingerprints a repeated question like the commit did (2026 Biology 7(i) = 2025 3(i), one bank row)", () => {
    const fp = (stem: string, ref: string) => {
      const s = loadCisceSource("icse-10", stem);
      return s.fingerprints[s.paper.rows.findIndex((r) => r.ref === ref)];
    };
    expect(fp("2026-Biology", "7(i)")).toBe(fp("2025-Biology", "3(i)"));
  });
});
