import { describe, expect, it } from "vitest";
import { getBlueprint, totalMarks, wbjeePaper } from "@/lib/mocks/blueprints";
import { assignSection } from "@/lib/mocks/reconstruct";
import { cancelledInWbjeeKey, deriveWbjeeSittings } from "../scripts/mocks/wbjeeSittings";

describe("wbjeePaper: each booklet as its instructions print it", () => {
  it("Mathematics: 50 at +1/-1/4, 15 at +2/-1/2, 10 multiple-select at +2 proportional, 2 hours, 100 marks", () => {
    const bp = wbjeePaper("maths");
    expect(bp).toMatchObject({ code: "maths", examName: "WBJEE", examSlug: "wbjee", durationSecs: 120 * 60 });
    expect(bp.sections.map((s) => [s.key, s.count, s.questionNumbers, s.marking, s.msqScheme ?? null])).toEqual([
      ["category-1", 50, { from: 1, to: 50 }, { correct: 1, wrong: -0.25 }, null],
      ["category-2", 15, { from: 51, to: 65 }, { correct: 2, wrong: -0.5 }, null],
      ["category-3", 10, { from: 66, to: 75 }, { correct: 2, wrong: 0 }, "proportional"],
    ]);
    expect(totalMarks(bp)).toBe(100);
  });

  it("Physics and Chemistry: each subject 30 / 5 / 5 by category, 2 hours, 100 marks", () => {
    const bp = wbjeePaper("pc");
    expect(bp).toMatchObject({ code: "physics-chemistry", durationSecs: 120 * 60 });
    expect(bp.sections.map((s) => [s.key, s.subjects, s.count, s.questionNumbers])).toEqual([
      ["physics-1", ["Physics"], 30, { from: 1, to: 30 }],
      ["physics-2", ["Physics"], 5, { from: 31, to: 35 }],
      ["physics-3", ["Physics"], 5, { from: 36, to: 40 }],
      ["chemistry-1", ["Chemistry"], 30, { from: 41, to: 70 }],
      ["chemistry-2", ["Chemistry"], 5, { from: 71, to: 75 }],
      ["chemistry-3", ["Chemistry"], 5, { from: 76, to: 80 }],
    ]);
    expect(bp.sections.filter((s) => s.msqScheme === "proportional").map((s) => s.key)).toEqual(["physics-3", "chemistry-3"]);
    expect(totalMarks(bp)).toBe(100);
  });

  it("places a row by its printed number and format", () => {
    const pc = wbjeePaper("pc");
    expect(assignSection(pc, "Physics", null, "mcq", 33)).toBe("physics-2");
    expect(assignSection(pc, "Chemistry", null, "msq", 78)).toBe("chemistry-3");
    expect(assignSection(pc, "Chemistry", null, "mcq", 78)).toBeNull();
  });

  it("is registered for lookup", () => {
    expect(getBlueprint("wbjee", "maths")?.code).toBe("maths");
    expect(getBlueprint("wbjee", "physics-chemistry")?.code).toBe("physics-chemistry");
  });
});

describe("deriveWbjeeSittings", () => {
  it("lists a mock per committed paper, newest first, Mathematics before Physics and Chemistry", () => {
    const withdrawn = (paper: string) => (paper === "2024-maths" ? [41, 56] : []);
    expect(deriveWbjeeSittings(["2023-pc", "2024-maths", "2023-maths"], withdrawn)).toEqual([
      { key: "2024-maths", kind: "maths", year: 2024, sourceFile: "WBJEE 2024 Mathematics", slug: "wbjee-2024-maths", title: "WBJEE 2024 Mathematics", graceRows: [41, 56] },
      { key: "2023-maths", kind: "maths", year: 2023, sourceFile: "WBJEE 2023 Mathematics", slug: "wbjee-2023-maths", title: "WBJEE 2023 Mathematics", graceRows: [] },
      {
        key: "2023-pc",
        kind: "pc",
        year: 2023,
        sourceFile: "WBJEE 2023 Physics and Chemistry",
        slug: "wbjee-2023-physics-chemistry",
        title: "WBJEE 2023 Physics and Chemistry",
        graceRows: [],
      },
    ]);
  });
});

describe("cancelledInWbjeeKey", () => {
  it("reads the questions WBJEEB withdrew from a committed key, which ride as grace", () => {
    expect(cancelledInWbjeeKey("2024-maths")).toEqual([41, 56]);
  });
});
