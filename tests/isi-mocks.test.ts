import { describe, expect, it } from "vitest";
import { ISI_UGA_PAPER, getBlueprint, totalQuestions } from "../src/lib/mocks/blueprints";
import { ISI_MOCK_YEARS, deriveIsiSittings, isiSittings } from "../scripts/mocks/isiSittings";
import { PAPERS, ISI_YEARS } from "../scripts/inst/config";
import { mockKindNote } from "../src/lib/mocks/catalogue";

describe("ISI UGA blueprint", () => {
  it("is the printed paper: 30 Mathematics MCQs in 2 hours, +4 right, 0 wrong, +1 blank", () => {
    expect(ISI_UGA_PAPER.examName).toBe("ISI B.Stat and B.Math");
    expect(ISI_UGA_PAPER.examSlug).toBe("isi-bstat-bmath");
    expect(ISI_UGA_PAPER.durationSecs).toBe(120 * 60);
    expect(ISI_UGA_PAPER.marking).toEqual({ correct: 4, wrong: 0, blank: 1 });
    expect(ISI_UGA_PAPER.sections).toEqual([{ key: "mathematics", label: "Mathematics", subjects: ["Mathematics"], count: 30 }]);
    expect(totalQuestions(ISI_UGA_PAPER)).toBe(30);
  });

  it("is found by getBlueprint", () => {
    expect(getBlueprint("isi-bstat-bmath", ISI_UGA_PAPER.code)).toBe(ISI_UGA_PAPER);
  });
});

describe("ISI UGA sittings", () => {
  it("covers every ISI year in the bank", () => {
    expect([...ISI_MOCK_YEARS]).toEqual([...ISI_YEARS]);
  });

  it("names each mock by year, newest first", () => {
    expect(deriveIsiSittings([2017, 2024])).toEqual([
      { key: "2024-uga", year: 2024, sourceFile: "ISI B.Stat-B.Math 2024 UGA", slug: "isi-uga-2024", title: "ISI B.Stat & B.Math 2024, UGA" },
      { key: "2017-uga", year: 2017, sourceFile: "ISI B.Stat-B.Math 2017 UGA", slug: "isi-uga-2017", title: "ISI B.Stat & B.Math 2017, UGA" },
    ]);
  });

  it("matches the source file the commit writes", () => {
    const byPaper = new Map(PAPERS.filter((p) => p.exam === "isi").map((p) => [p.paper, p.sourceFile]));
    for (const s of isiSittings()) expect(s.sourceFile).toBe(byPaper.get(s.key));
  });

  it("refuses a year with no UGA paper", () => {
    expect(() => deriveIsiSittings([2025])).toThrow(/no ISI UGA paper/);
  });
});

describe("ISI UGA's marking is reported, not ISI's own", () => {
  it("is flagged on the blueprint", () => {
    expect(ISI_UGA_PAPER.markingReported).toBe(true);
  });

  it("so the instructions page does not call it the official scheme", () => {
    const note = mockKindNote({ source: "pyq", scope: "full", examName: "ISI B.Stat and B.Math", totalQuestions: 30, officialMarking: false });
    expect(note).toBe("The real ISI B.Stat and B.Math paper, served whole: the same questions in the same order.");
    expect(mockKindNote({ source: "pyq", scope: "full", examName: "NDA", totalQuestions: 120 })).toMatch(/official marking scheme/);
  });
});
