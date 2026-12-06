import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PAPER_RULES } from "../scripts/bseb-inter/config";
import { biManifest, type BiPaper } from "../scripts/bseb-inter/lib";

// Bihar Board (BSEB) Intermediate papers print their choice over whole
// questions: Section A "answer any 35" of 70 MCQs (Maths 50 of 100), Section B
// "answer any 10" short and "any 3" long (Maths 15 of 30 and 4 of 8). Every
// committed paper must reach its printed maximum under those rules, or
// /question-papers would refuse it.
const DATA = join(__dirname, "..", "scripts", "bseb-inter", "data");
const papers = readdirSync(DATA)
  .filter((f) => /^\d{4}-\d{3}-[A-Z]\.questions\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as BiPaper);

describe("biManifest (Bihar Board Class 12)", () => {
  it("has all fifteen papers", () => {
    expect(papers.length).toBe(15);
  });

  it.each(papers.map((p) => [`${p.year}-${p.paper}`, p] as const))("%s reaches its printed maximum", (_id, paper) => {
    const r = biManifest(paper);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(PAPER_RULES[paper.subject].maxMarks);
    expect(r.manifest.durationMinutes).toBe(195);
    expect(r.manifest.slug).toBe(`${paper.year}-${paper.paper.toLowerCase()}`);
  });

  it("names each section's choice", () => {
    const bio = papers.find((p) => p.subject === "biology")!;
    const r = biManifest(bio);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.sections.map((s) => s.note)).toEqual(["Answer any 35 of Q.1 to Q.70", "Answer any 10 of Q.1 to Q.20; Answer any 3 of Q.21 to Q.26"]);
  });
});
