import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PAPER_RULES, SECTIONS, SUBJECTS, subtopicCatalog } from "../scripts/tn-12/config";
import { tnManifest, paperIssues, type TnPaper } from "../scripts/tn-12/lib";
import { EXPECT_MCQ } from "../scripts/tn-12/validate";

// Tamil Nadu Board (DGE) Class 12 papers: Parts I-IV (Biology: Bio-Botany and
// Bio-Zoology Sections 1-4), Parts II-III printed as "answer any N" blocks
// with one compulsory question, Part IV as (a) OR (b). Every committed paper
// must reach its printed maximum (70, Maths 90), or /question-papers would
// refuse it.
const DATA = join(__dirname, "..", "scripts", "tn-12", "data");
const papers = readdirSync(DATA)
  .filter((f) => /^\d{4}-\d{4}\.questions\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as TnPaper);

describe("tnManifest (Tamil Nadu Board Class 12)", () => {
  it("has all seventeen papers", () => {
    expect(papers.length).toBe(17);
  });

  it.each(papers.map((p) => [`${p.year}-${p.paper}`, p] as const))("%s passes the solved gate and reaches its printed maximum", (_id, paper) => {
    expect(paperIssues(paper, subtopicCatalog(SUBJECTS[paper.subject]), { expectMcq: EXPECT_MCQ[paper.subject] })).toEqual([]);
    const r = tnManifest(paper);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(PAPER_RULES[paper.subject].maxMarks);
    expect(r.manifest.durationMinutes).toBe(180);
    expect(r.manifest.sections.map((s) => s.key)).toEqual(SECTIONS[paper.subject]);
  });
});
