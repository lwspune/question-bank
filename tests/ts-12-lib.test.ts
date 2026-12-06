import { describe, it, expect } from "vitest";
import { sourceFileFor, pyqNoteFor, paperIssues, buildRows, tsManifest, type TsPaper, type TsQuestion } from "../scripts/ts-12/lib";
import { KINDS, PAPERS, PAPER_RULES, subtopicCatalog } from "../scripts/ts-12/config";

const catalog = new Map<string, string[]>([["Current Electricity", ["Wheatstone Bridge", "Kirchhoff's Rules"]]]);

const row = (n: number, over: Partial<TsQuestion> = {}): TsQuestion => {
  const section = n <= 10 ? "A" : n <= 18 ? "B" : "C";
  return {
    ref: `Q${n}`,
    questionNumber: String(n),
    section,
    marks: section === "A" ? 2 : section === "B" ? 4 : 8,
    format: "subjective",
    chapter: "Current Electricity",
    subtopic: "Wheatstone Bridge",
    difficulty: "EASY",
    stem: `State the balancing condition of a Wheatstone bridge (part ${n}).`,
    solution: "The bridge is balanced when \\(P/Q = R/S\\); then no current flows through the galvanometer.",
    ...over,
  };
};

const paper = (over: Partial<TsPaper> = {}, rows?: TsQuestion[]): TsPaper => ({
  paper: "0219",
  year: 2025,
  kind: "physics",
  pages: 2,
  questions: rows ?? Array.from({ length: 21 }, (_, i) => row(i + 1)),
  ...over,
});

describe("ts-12 lib", () => {
  it("names a paper's source file and sitting note", () => {
    expect(sourceFileFor(paper())).toBe("ts-12-pyq-2025-0219");
    expect(pyqNoteFor(paper())).toBe("0219");
  });

  it("passes a well-formed science paper", () => {
    expect(paperIssues(paper(), catalog)).toEqual([]);
  });

  it("refuses a mark that is not the section's printed mark", () => {
    const rows = Array.from({ length: 21 }, (_, i) => row(i + 1));
    rows[19] = row(20, { marks: 7 });
    expect(paperIssues(paper({}, rows), catalog)).toContain("Q20: marks 7 (Section C prints 8)");
  });

  it("knows Maths Section C carries 7 marks", () => {
    const rows = Array.from({ length: 24 }, (_, i) => {
      const n = i + 1;
      const section = n <= 10 ? "A" : n <= 17 ? "B" : "C";
      return row(n, { section, marks: section === "A" ? 2 : section === "B" ? 4 : 7 });
    });
    expect(paperIssues(paper({ kind: "maths2b", paper: "0293" }, rows), catalog)).toEqual([]);
  });

  it("refuses a row out of printed order, a missing row and an unknown subtopic", () => {
    const rows = Array.from({ length: 20 }, (_, i) => row(i + 1));
    rows[2] = row(3, { subtopic: "Meter Bridge" });
    const issues = paperIssues(paper({}, rows), catalog);
    expect(issues).toContain('Q3: subtopic "Meter Bridge" is not under Current Electricity');
    expect(issues).toContain("paper: 20 rows, the Physics Paper II prints 21");
    const swapped = Array.from({ length: 21 }, (_, i) => row(i + 1));
    [swapped[4], swapped[5]] = [swapped[5], swapped[4]];
    expect(paperIssues(paper({}, swapped), catalog)).toContain("Q6: row 5 (want the printed order Q1, Q2, ...)");
  });

  it("refuses Telugu text, a missing solution and a LaTeX command eaten by a newline", () => {
    const rows = Array.from({ length: 21 }, (_, i) => row(i + 1));
    rows[0] = row(1, { stem: "వీట్‌స్టోన్ బ్రిడ్జి" });
    rows[1] = row(2, { solution: "" });
    rows[2] = row(3, { solution: "If \\(p\\) then\neg p is false." });
    const issues = paperIssues(paper({}, rows), catalog);
    expect(issues).toContain("Q1: stem carries Telugu, Urdu or Hindi (English only)");
    expect(issues).toContain("Q2: no solution");
    expect(issues.some((s) => s.startsWith("Q3: solution: a line starts with the tail of a LaTeX command"))).toBe(true);
  });

  it("builds written rows only, on the kind's DB subject", () => {
    const rows = buildRows(paper({ kind: "zoology", paper: "0231" }));
    expect(rows).toHaveLength(21);
    expect(rows.every((r) => r.questionFormat === "subjective" && r.options.length === 0 && r.subjectName === "Biology")).toBe(true);
  });

  it("prints a science paper at its 60 marks: all of A, 6 of B, 2 of C", () => {
    const r = tsManifest(paper());
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(60);
    expect(r.manifest.durationMinutes).toBe(180);
    expect(r.manifest.title).toBe("Telangana Board Class 12 Physics Paper II 2025 (0219)");
  });

  it("maps every paper to a kind with rules", () => {
    for (const [id, p] of Object.entries(PAPERS)) {
      expect(id).toMatch(/^\d{4}-\d{4}$/);
      expect(KINDS[p.kind]).toBeDefined();
      expect(PAPER_RULES[p.kind].maxMarks).toBeGreaterThan(0);
    }
  });

  it("files Telangana's extra chapters (old NCERT Class 11) under Biology", () => {
    const bio = subtopicCatalog("Biology");
    expect(bio.get("Mineral Nutrition")).toContain("Metabolism of Nitrogen");
    expect(bio.get("Digestion and Absorption")).toContain("Digestion of Food");
    expect(bio.get("Respiration in Plants")).toContain("Aerobic Respiration");
    expect(bio.get("Molecular Basis of Inheritance")).toContain("The DNA");
  });
});
