import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PAPER_RULES, SUBJECTS, mcqCountFor, subtopicCatalog } from "../scripts/mpbse-12/config";
import { mpManifest, paperIssues, type MpPaper } from "../scripts/mpbse-12/lib";

// MP Board (MPBSE) Class 12 papers: Q1-Q5 objective (every part compulsory),
// then whole questions each offering an OR. Every committed paper must reach
// its printed maximum (70, Maths 80) with one side of each OR, or
// /question-papers would refuse it.
const DATA = join(__dirname, "..", "scripts", "mpbse-12", "data");
const papers = readdirSync(DATA)
  .filter((f) => /^\d{4}-[A-Z]?\d{3,6}-[A-Z]\.questions\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as MpPaper);

describe("mpManifest (MP Board Class 12)", () => {
  it("has all sixteen papers", () => {
    expect(papers.length).toBe(16);
  });

  it.each(papers.map((p) => [`${p.year}-${p.paper}`, p] as const))("%s passes the solved gate and reaches its printed maximum", (_id, paper) => {
    expect(paperIssues(paper, subtopicCatalog(SUBJECTS[paper.subject]), { expectMcq: mcqCountFor(`${paper.year}-${paper.paper}`) })).toEqual([]);
    const r = mpManifest(paper);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(PAPER_RULES[paper.subject].maxMarks);
    expect(r.manifest.durationMinutes).toBe(180);
  });
});
