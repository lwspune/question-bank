import { describe, expect, it } from "vitest";
import { jeeAdvPaper, totalMarks } from "@/lib/mocks/blueprints";
import { deriveJeeAdvSittings } from "../scripts/mocks/jeeAdvSittings";

describe("JEE Advanced mock sittings", () => {
  it("one mock per paper, named by year and paper, on its own source file", () => {
    expect(deriveJeeAdvSittings(["2026-p2", "2026-p1"])).toEqual([
      { key: "2026-p1", year: 2026, sourceFile: "JEE Advanced 2026 Paper 1 (IIT Roorkee)", slug: "jee-advanced-2026-paper-1", title: "JEE Advanced 2026 Paper 1" },
      { key: "2026-p2", year: 2026, sourceFile: "JEE Advanced 2026 Paper 2 (IIT Roorkee)", slug: "jee-advanced-2026-paper-2", title: "JEE Advanced 2026 Paper 2" },
    ]);
  });

  it("each paper's blueprint is 180 marks in 3 hours", () => {
    for (const p of ["2026-p1", "2026-p2", "2025-p1", "2025-p2"]) {
      const bp = jeeAdvPaper(p);
      expect(totalMarks(bp), p).toBe(180);
      expect(bp.durationSecs).toBe(180 * 60);
    }
  });
});
