import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PAPER_RULES } from "../scripts/bseb-matric/config";
import { biManifest, type BiPaper } from "../scripts/bseb-matric/lib";

// Bihar Board (BSEB) Matric (Class 10) papers print their choice over whole
// questions: Section A "answer any 40" of 80 MCQs (Maths 50 of 100), Section B in
// blocks by subject part (Science: Physics, Chemistry, Biology; Social
// Science: History, Political Science, Economics, Geography, Disaster
// Management). Every
// committed paper must reach its printed maximum under those rules, or
// /question-papers would refuse it.
const DATA = join(__dirname, "..", "scripts", "bseb-matric", "data");
const papers = readdirSync(DATA)
  .filter((f) => /^\d{4}-\d{3}-[A-Z]\.questions\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as BiPaper);

describe("biManifest (Bihar Board Class 10)", () => {
  it("has all nine papers", () => {
    expect(papers.length).toBe(9);
  });

  it.each(papers.map((p) => [`${p.year}-${p.paper}`, p] as const))("%s reaches its printed maximum", (_id, paper) => {
    const r = biManifest(paper);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(PAPER_RULES[paper.subject].maxMarks);
    expect(r.manifest.durationMinutes).toBe(PAPER_RULES[paper.subject].minutes);
    expect(r.manifest.slug).toBe(`${paper.year}-${paper.paper.toLowerCase()}`);
  });

  it("names each section's choice", () => {
    const sci = papers.find((p) => p.subject === "science")!;
    const r = biManifest(sci);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.sections.map((s) => s.note)[0]).toBe("Answer any 40 of Q.1 to Q.80");
  });
});
