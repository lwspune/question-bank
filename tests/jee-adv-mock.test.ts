import { describe, expect, it } from "vitest";
import { jeeAdvPaper, totalMarks } from "@/lib/mocks/blueprints";
import { cancelledInKey, deriveJeeAdvSittings } from "../scripts/mocks/jeeAdvSittings";

describe("JEE Advanced mock sittings", () => {
  it("one mock per paper, named by year and paper, on its own source file", () => {
    expect(deriveJeeAdvSittings(["2026-p2", "2026-p1"], () => [])).toEqual([
      { key: "2026-p1", year: 2026, sourceFile: "JEE Advanced 2026 Paper 1 (IIT Roorkee)", slug: "jee-advanced-2026-paper-1", title: "JEE Advanced 2026 Paper 1", graceRows: [] },
      { key: "2026-p2", year: 2026, sourceFile: "JEE Advanced 2026 Paper 2 (IIT Roorkee)", slug: "jee-advanced-2026-paper-2", title: "JEE Advanced 2026 Paper 2", graceRows: [] },
    ]);
  });

  it("a question the final key gives marks to all (stored keyless) rides as grace, by its paper-wide number", () => {
    const [s] = deriveJeeAdvSittings(["2025-p2"], (p) => (p === "2025-p2" ? [20] : []));
    expect(s.graceRows).toEqual([20]);
  });

  it("reads the cancelled numbers from the committed key file", () => {
    expect(cancelledInKey("2025-p2")).toEqual([20]);
    expect(cancelledInKey("2026-p1")).toEqual([]);
  });

  it("each paper's blueprint is 180 marks in 3 hours", () => {
    for (const p of ["2026-p1", "2026-p2", "2025-p1", "2025-p2"]) {
      const bp = jeeAdvPaper(p);
      expect(totalMarks(bp), p).toBe(180);
      expect(bp.durationSecs).toBe(180 * 60);
    }
  });
});
