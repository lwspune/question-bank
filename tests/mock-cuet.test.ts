import { describe, expect, it } from "vitest";
import { CUET_PAPERS, cuetPaper, getBlueprint, totalMarks, totalQuestions } from "@/lib/mocks/blueprints";
import { deriveCuetSittings, cuetPrepare } from "../scripts/mocks/cuetSittings";

/**
 * CUET UG mocks: one per subject paper and year, as NTA set the 2025-2026 papers:
 * 50 compulsory MCQs, +5 / -1, 60 minutes. 2023-2024 printed "attempt any 40 of
 * 50" and are scored here as 50 compulsory (owner, 2026-12-08). A question NTA
 * dropped or keyed two ways stays in as grace, so a mock is always 50.
 */
describe("CUET UG blueprints", () => {
  it("one per subject, each 50 questions, 250 marks, 60 minutes, +5 / -1", () => {
    expect(CUET_PAPERS).toHaveLength(9);
    for (const bp of CUET_PAPERS) {
      expect(totalQuestions(bp)).toBe(50);
      expect(totalMarks(bp)).toBe(250);
      expect(bp.durationSecs).toBe(60 * 60);
      expect(bp.marking).toEqual({ correct: 5, wrong: -1 });
      expect(bp.examSlug).toBe("cuet-ug");
    }
  });

  it("names a subject's paper by its slug and carries its bank subject", () => {
    const bp = cuetPaper("business-studies");
    expect(bp.code).toBe("business-studies");
    expect(bp.paperLabel).toBe("Business Studies");
    expect(bp.sections.map((s) => [s.subjects.join(), s.count])).toEqual([["Business Studies", 50]]);
  });

  it("resolves through getBlueprint", () => {
    expect(getBlueprint("cuet-ug", "physics")?.paperLabel).toBe("Physics");
  });
});

describe("CUET UG sittings: one mock per committed paper", () => {
  it("names a paper by its source file, slug and title", () => {
    expect(deriveCuetSittings(["2026-general-test"])).toEqual([
      {
        key: "2026-general-test",
        subject: "general-test",
        year: 2026,
        sourceFile: "CUET UG 2026 General Test (NTA master question paper)",
        slug: "cuet-ug-2026-general-test",
        title: "CUET UG 2026 General Test",
      },
    ]);
  });

  it("orders papers by year (newest first), then subject order", () => {
    expect(deriveCuetSittings(["2025-physics", "2026-chemistry", "2026-physics"]).map((s) => s.key)).toEqual([
      "2026-physics",
      "2026-chemistry",
      "2025-physics",
    ]);
  });

  it("2026 Accountancy: the mock is the core 45 plus the first optional section (Q1-50)", () => {
    const rows = Array.from({ length: 55 }, (_, i) => ({ sourceRow: i + 1 }));
    const kept = cuetPrepare("2026-accountancy")!(rows as never);
    expect(kept.map((r) => r.sourceRow)).toEqual(Array.from({ length: 50 }, (_, i) => i + 1));
    expect(cuetPrepare("2026-physics")).toBeUndefined();
  });

  it("2023 General Test: 60 printed, any 50 answered; the mock is the first 50 in NTA's order", () => {
    const rows = Array.from({ length: 60 }, (_, i) => ({ sourceRow: i + 1 }));
    const kept = cuetPrepare("2023-general-test")!(rows as never);
    expect(kept.map((r) => r.sourceRow)).toEqual(Array.from({ length: 50 }, (_, i) => i + 1));
  });
});
