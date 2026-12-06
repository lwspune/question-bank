import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PAPER_RULES, SUBJECTS, expectMcqFor, subtopicCatalog } from "../scripts/rbse-12/config";
import { rbseManifest, paperIssues, type RbsePaper } from "../scripts/rbse-12/lib";

// Rajasthan Board (BSER) Class 12 papers: Sections A-D, every question
// compulsory, Sections C and D each offering an OR. Every committed paper must
// reach its printed maximum (56, Maths 80) with one side of each OR, or
// /question-papers would refuse it.
const DATA = join(__dirname, "..", "scripts", "rbse-12", "data");
const papers = readdirSync(DATA)
  .filter((f) => /^\d{4}-SS\d+\.questions\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as RbsePaper);

describe("rbseManifest (Rajasthan Board Class 12)", () => {
  it("has all sixteen papers", () => {
    expect(papers.length).toBe(16);
  });

  it.each(papers.map((p) => [`${p.year}-${p.paper}`, p] as const))("%s passes the solved gate and reaches its printed maximum", (_id, paper) => {
    expect(paperIssues(paper, subtopicCatalog(SUBJECTS[paper.subject]), { expectMcq: expectMcqFor(paper.year, paper.subject) })).toEqual([]);
    const r = rbseManifest(paper);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(PAPER_RULES[paper.subject].maxMarks);
    expect(r.manifest.durationMinutes).toBe(195);
    expect(r.manifest.sections.map((s) => s.key)).toEqual(["A", "B", "C", "D"]);
  });
});
