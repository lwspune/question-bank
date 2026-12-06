import { describe, expect, it } from "vitest";
import { upManifest, type UpRules, type UpSourceRow } from "@/lib/questionPapers/upManifest";

// A Tamil Nadu HSC paper prints "Part II: Answer any six questions. Question
// No. 24 is compulsory." over WHOLE questions, like Karnataka's blocks, but one
// question of the block must be answered: the block carries `compulsory`.
// Part IV prints each question as (a) OR (b). The combined Biology paper is two
// papers in one (Bio-Botany, Bio-Zoology), each with Sections 1-4, so its
// section keys (B1 ... Z4) are titled by `sectionTitles`.
const meta = { slug: "2026-9017", groupSlug: "2026-9017", title: "Tamil Nadu Physics 2026 (9017)", year: 2026, paperCode: "9017" };

const row = (ref: string, questionNumber: string, section: string, marks: number, alternativeTo: string | null = null): UpSourceRow => ({
  ref,
  questionNumber,
  section,
  marks,
  alternativeTo,
});

const rows: UpSourceRow[] = [
  row("Q1", "1", "I", 1),
  row("Q2", "2", "I", 1),
  row("Q3", "3", "II", 2),
  row("Q4", "4", "II", 2),
  row("Q5", "5", "II", 2),
  row("Q6a", "6 (a)", "IV", 5),
  row("Q6b", "6 (b)", "IV", 5, "Q6a"),
];
const fp = rows.map((r) => `hash-${r.ref}`);
const rules: UpRules = {
  maxMarks: 11,
  minutes: 180,
  sectionWord: "Part",
  blocks: [{ refs: ["Q3", "Q4", "Q5"], attempt: 2, compulsory: "Q5" }],
};

describe("upManifest for a Tamil Nadu HSC paper", () => {
  it("counts the block at attempt x marks and an (a)/(b) pair once", () => {
    const r = upManifest(meta, rows, fp, rules);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(11);
    expect(r.manifest.items.map((i) => i.alternativeTo)).toEqual([null, null, null, null, null, null, 6]);
  });

  it("says which question of a block is compulsory", () => {
    const r = upManifest(meta, rows, fp, rules);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.sections).toEqual([
      { key: "I", title: "Part I", note: "1 mark each" },
      { key: "II", title: "Part II", note: "Answer any 2 of Q.3 to Q.5; Q.5 is compulsory" },
      { key: "IV", title: "Part IV", note: "5 marks each" },
    ]);
  });

  it("refuses a compulsory question that is not in its block", () => {
    const r = upManifest(meta, rows, fp, { ...rules, blocks: [{ refs: ["Q3", "Q4", "Q5"], attempt: 2, compulsory: "Q1" }] });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toMatch(/compulsory Q1 is not in block Q3-Q5/);
  });

  it("titles a section by sectionTitles when the paper names its own sections", () => {
    const bio: UpSourceRow[] = [row("B1", "1", "B1", 1), row("Z1", "1", "Z1", 1)];
    const r = upManifest({ ...meta, slug: "2026-9027" }, bio, ["h1", "h2"], {
      maxMarks: 2,
      minutes: 180,
      sectionTitles: { B1: "Bio-Botany Section 1", Z1: "Bio-Zoology Section 1" },
    });
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.sections.map((s) => s.title)).toEqual(["Bio-Botany Section 1", "Bio-Zoology Section 1"]);
  });
});
