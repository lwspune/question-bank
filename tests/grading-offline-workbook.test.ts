import { describe, expect, it } from "vitest";
import { classSheetRows, type StudentResult } from "../scripts/grading/offline/workbook";
import { sampleScheme } from "./helpers/offlineScheme";
import type { GradeRow } from "../src/lib/answerSheets/grade";

const row = (printedNumber: string, outcome: GradeRow["outcome"], awarded: number | null): Pick<GradeRow, "printedNumber" | "outcome" | "awarded"> => ({
  printedNumber,
  outcome,
  awarded,
});

describe("classSheetRows", () => {
  const students: StudentResult[] = [
    {
      name: "Aarav Mane",
      kind: "graded",
      rows: [row("1.1", "scored", 1), row("1.2", "scored", 0.5), row("2.1", "scored", 2), row("2.2", "not_attempted", null), row("2.3", "not_counted", null)],
      total: 3.5,
      checkThese: ["Q.1.2: The 9 may be a 4."],
    },
    { name: "Veer Dusane", kind: "failed", reason: "Q.2.1 has no grade." },
    {
      name: "Soham Bochare",
      kind: "graded",
      rows: [row("1.1", "scored", 1), row("1.2", "scored", 1), row("2.1", "scored", 2), row("2.2", "scored", 1.5), row("2.3", "not_attempted", null)],
      total: 5.5,
      checkThese: [],
    },
  ];
  const rows = classSheetRows(sampleScheme(), students);

  it("heads each question with its marks, then the total out of the paper's", () => {
    expect(rows[0]).toEqual(["Student", "Q1.1 (1)", "Q1.2 (1)", "Q2.1 (2)", "Q2.2 (2)", "Q2.3 (2)", "Total (/6)", "Check these"]);
  });

  it("writes marks, a dash for not attempted and NC for not counted", () => {
    expect(rows[1]).toEqual(["Aarav Mane", 1, 0.5, 2, "-", "NC", 3.5, "Q.1.2: The 9 may be a 4."]);
  });

  it("leaves a sheet that failed its checks blank, with the reason", () => {
    expect(rows[2]).toEqual(["Veer Dusane", "", "", "", "", "", "", "Not graded, check by hand: Q.2.1 has no grade."]);
  });

  it("ends with the class average over the graded sheets only", () => {
    expect(rows.at(-1)).toEqual(["Class average (2 graded)", "", "", "", "", "", 4.5, ""]);
  });
});
