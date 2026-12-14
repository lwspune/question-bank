import { describe, expect, it } from "vitest";
import { CUSAT_CAT_PAPER, getBlueprint, totalQuestions } from "../src/lib/mocks/blueprints";
import { CUSAT_MOCK_PAPERS, CUSAT_REPEATS, cusatSittings, deriveCusatSittings } from "../scripts/mocks/cusatSittings";
import { CUSAT_PAPERS } from "../scripts/inst/config";

describe("CUSAT CAT blueprint", () => {
  it("is the printed paper: Physics 75, Chemistry 60, Mathematics 90, +4/-1 (900 marks), 3 hours", () => {
    expect(CUSAT_CAT_PAPER.examName).toBe("CUSAT CAT");
    expect(CUSAT_CAT_PAPER.examSlug).toBe("cusat-cat");
    expect(CUSAT_CAT_PAPER.durationSecs).toBe(180 * 60);
    expect(CUSAT_CAT_PAPER.marking).toEqual({ correct: 4, wrong: -1 });
    expect(CUSAT_CAT_PAPER.sections.map((s) => [s.label, s.count])).toEqual([
      ["Physics", 75],
      ["Chemistry", 60],
      ["Mathematics", 90],
    ]);
    expect(totalQuestions(CUSAT_CAT_PAPER)).toBe(225);
  });

  it("is found by getBlueprint", () => {
    expect(getBlueprint("cusat-cat", CUSAT_CAT_PAPER.code)).toBe(CUSAT_CAT_PAPER);
  });
});

describe("CUSAT CAT sittings", () => {
  it("covers every committed shift paper", () => {
    expect([...CUSAT_MOCK_PAPERS].sort()).toEqual(CUSAT_PAPERS.map((p) => p.paper).sort());
  });

  it("names each mock by year and shift, newest year first", () => {
    const s = deriveCusatSittings(["2024-s2", "2025-s1", "2024-s1"]);
    expect(s).toEqual([
      { key: "2025-s1", year: 2025, sourceFile: "CUSAT CAT 2025 Shift 1", slug: "cusat-cat-2025-s1", title: "CUSAT CAT 2025, Shift 1", repeats: CUSAT_REPEATS["2025-s1"] },
      { key: "2024-s1", year: 2024, sourceFile: "CUSAT CAT 2024 Shift 1", slug: "cusat-cat-2024-s1", title: "CUSAT CAT 2024, Shift 1", repeats: [] },
      { key: "2024-s2", year: 2024, sourceFile: "CUSAT CAT 2024 Shift 2", slug: "cusat-cat-2024-s2", title: "CUSAT CAT 2024, Shift 2", repeats: [] },
    ]);
  });

  it("matches the source file the commit writes", () => {
    const byPaper = new Map(CUSAT_PAPERS.map((p) => [p.paper, p.sourceFile]));
    for (const s of cusatSittings()) expect(s.sourceFile).toBe(byPaper.get(s.key));
  });

  it("refuses an unknown paper id", () => {
    expect(() => deriveCusatSittings(["2023-s1x"])).toThrow(/unknown CUSAT paper/);
  });

  it("serves a question CUSAT re-asked from another shift's row, at its own number", () => {
    const s1 = cusatSittings().find((s) => s.key === "2025-s1")!;
    expect(s1.repeats).toEqual([{ number: 186, questionId: "122a5568-6293-4620-8a32-26269946d04b", subjectName: "Mathematics", answer: "A" }]);
    const s3 = cusatSittings().find((s) => s.key === "2025-s3")!;
    expect(s3.repeats.map((r) => r.number)).toEqual([170]);
  });
});
