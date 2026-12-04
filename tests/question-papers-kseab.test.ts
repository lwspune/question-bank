import { describe, expect, it } from "vitest";
import { upManifest, type UpRules, type UpSourceRow } from "@/lib/questionPapers/upManifest";

// A Karnataka II PUC paper prints its choice over WHOLE questions ("III. Answer
// any FIVE of the following", Q21-Q27), not over the parts of one question as
// UP does. Part A compulsory; Part B any 2 of Q3-Q5 at 2 each; Part D two
// blocks (any 1 of Q6-Q7 and any 1 of Q8-Q9, 5 each); Part E Q10 at 4 OR its
// alternative. Best score: 2 + 4 + 5 + 5 + 4 = 20.
const meta = {
  slug: "2026-physics-exam-1",
  groupSlug: "2026-physics-exam-1",
  title: "Karnataka II PUC Physics 2026 (Exam 1)",
  year: 2026,
  paperCode: "33 (Exam 1)",
};

const row = (ref: string, section: string, marks: number, alternativeTo: string | null = null): UpSourceRow => ({
  ref,
  questionNumber: ref.replace(/^Q/, "").replace(/OR$/, " (OR)"),
  section,
  marks,
  alternativeTo,
});

const rows: UpSourceRow[] = [
  row("Q1", "A", 1),
  row("Q2", "A", 1),
  row("Q3", "B", 2),
  row("Q4", "B", 2),
  row("Q5", "B", 2),
  row("Q6", "D", 5),
  row("Q7", "D", 5),
  row("Q8", "D", 5),
  row("Q9", "D", 5),
  row("Q10", "E", 4),
  row("Q10OR", "E", 4, "Q10"),
];
const fp = rows.map((r) => `hash-${r.ref}`);
const rules: UpRules = {
  maxMarks: 20,
  minutes: 180,
  sectionWord: "Part",
  blocks: [
    { refs: ["Q3", "Q4", "Q5"], attempt: 2 },
    { refs: ["Q6", "Q7"], attempt: 1 },
    { refs: ["Q8", "Q9"], attempt: 1 },
  ],
};

describe("upManifest with whole-question blocks (Karnataka II PUC)", () => {
  it("counts a block at attempt x marks, an OR once, and accepts a paper that reaches its maximum", () => {
    const r = upManifest(meta, rows, fp, rules);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest).toMatchObject({ totalMarks: 20, durationMinutes: 180 });
    expect(r.manifest.items.map((i) => i.alternativeTo)).toEqual([null, null, null, null, null, null, null, null, null, null, 10]);
  });

  it("names each part with the paper's own word and says which questions offer a choice", () => {
    const r = upManifest(meta, rows, fp, rules);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.sections).toEqual([
      { key: "A", title: "Part A", note: "1 mark each" },
      { key: "B", title: "Part B", note: "Answer any 2 of Q.3 to Q.5" },
      { key: "D", title: "Part D", note: "Answer any 1 of Q.6 to Q.7; Answer any 1 of Q.8 to Q.9" },
      { key: "E", title: "Part E", note: "4 marks each" },
    ]);
  });

  it("refuses a paper whose blocks do not reach the printed maximum", () => {
    const r = upManifest(meta, rows, fp, { ...rules, maxMarks: 70 });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toMatch(/a student can score 20 under these rules, the paper prints 70/);
  });

  it("refuses a block with mixed marks, a ref not on the paper, or more attempts than questions", () => {
    const bad = (blocks: UpRules["blocks"]) => upManifest(meta, rows, fp, { ...rules, blocks });
    const mixed = bad([{ refs: ["Q2", "Q3"], attempt: 1 }]);
    expect(!mixed.ok && mixed.reason).toMatch(/block Q2-Q3 mixes 1 and 2 marks/);
    const ghost = bad([{ refs: ["Q3", "Q99"], attempt: 1 }]);
    expect(!ghost.ok && ghost.reason).toMatch(/block names Q99, which is not on the paper/);
    const many = bad([{ refs: ["Q3", "Q4"], attempt: 3 }]);
    expect(!many.ok && many.reason).toMatch(/block Q3-Q4 asks for 3 of 2 questions/);
  });

  it("keeps UP's section word when none is given", () => {
    const r = upManifest(meta, rows, fp, { ...rules, sectionWord: undefined });
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.sections[0].title).toBe("Section A");
  });
});
