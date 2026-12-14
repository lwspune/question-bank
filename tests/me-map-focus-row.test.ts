import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { focusExamRow } from "@/lib/me/mapNav";

/**
 * The Map's exam row under Focus "All" (owner, 2026-12-14). Before, it listed
 * every exam the student had ever answered in (9 for one account, four of
 * them outside the Focus list), under full names that differed from the Focus
 * chips right above it ("Maharashtra HSC Class 12" under "MH HSC 12"). Now it
 * shows the Focus exams alone, by the chips' own labels.
 */

const focus = [
  { examName: "NDA", label: "NDA" },
  { examName: "Maharashtra HSC Class 12", label: "MH HSC 12" },
  { examName: "MHT-CET", label: "MHT-CET" },
];

describe("focusExamRow", () => {
  it("keeps only the Focus exams, in the map's own order, by the chips' labels", () => {
    const row = focusExamRow({
      navExams: ["MHT-CET", "MPSC Group B & C Prelims", "NDA", "Maharashtra HSC Class 12", "UPSC CSE (Prelims)"],
      focus,
      selectedExam: "MHT-CET",
    });
    expect(row.pills).toEqual([
      { exam: "MHT-CET", label: "MHT-CET" },
      { exam: "NDA", label: "NDA" },
      { exam: "Maharashtra HSC Class 12", label: "MH HSC 12" },
    ]);
    expect(row.defaultExam).toBe("MHT-CET");
  });

  it("opens on the first Focus exam when the map's own pick is outside Focus", () => {
    const row = focusExamRow({
      navExams: ["MPSC Group B & C Prelims", "NDA", "MHT-CET"],
      focus,
      selectedExam: "MPSC Group B & C Prelims",
    });
    expect(row.defaultExam).toBe("NDA");
  });

  it("still shows an exam a link opened, outside Focus, so the lit pill is on screen", () => {
    const row = focusExamRow({
      navExams: ["MHT-CET", "SSC CGL Tier II", "NDA"],
      focus,
      selectedExam: "SSC CGL Tier II",
    });
    expect(row.pills.map((p) => p.exam)).toEqual(["MHT-CET", "SSC CGL Tier II", "NDA"]);
    expect(row.pills[1].label).toBe("SSC CGL Tier II");
  });

  it("no Focus list (one exam or none): every exam, by its own name, as before", () => {
    const row = focusExamRow({ navExams: ["NDA", "CDS"], focus: [], selectedExam: "NDA" });
    expect(row.pills).toEqual([
      { exam: "NDA", label: "NDA" },
      { exam: "CDS", label: "CDS" },
    ]);
    expect(row.defaultExam).toBe("NDA");
  });

  it("Focus exams the map has nothing for are left out (no pill that opens nothing)", () => {
    const row = focusExamRow({ navExams: ["NDA"], focus, selectedExam: "NDA" });
    expect(row.pills.map((p) => p.exam)).toEqual(["NDA"]);
  });
});

describe("the Map page uses the Focus row", () => {
  it("renders focusExamRow's pills, not every exam in the nav", () => {
    const page = readFileSync(join(process.cwd(), "src/app/me/map/page.tsx"), "utf8");
    expect(page).toContain("focusExamRow(");
    expect(page).not.toMatch(/nav\.exams\.map\(/);
  });
});
