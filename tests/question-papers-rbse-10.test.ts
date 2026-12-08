import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PAPER_RULES } from "../scripts/rbse-10/config";
import { rbseManifest, type RbsePaper } from "../scripts/rbse-10/lib";

// Rajasthan Board (BSER) Secondary papers: every question compulsory, the later
// ones each with an OR. Every committed paper must reach its printed 80 marks
// counting one side of each OR, or /question-papers would refuse it.
const DATA = join(__dirname, "..", "scripts", "rbse-10", "data");
const papers = readdirSync(DATA)
  .filter((f) => /^\d{4}-S\d{2}\.questions\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as RbsePaper);

describe("rbseManifest (Rajasthan Board Class 10)", () => {
  it("has all twelve papers", () => {
    expect(papers.length).toBe(12);
  });

  it.each(papers.map((p) => [`${p.year}-${p.paper}`, p] as const))("%s reaches its printed maximum", (_id, paper) => {
    const r = rbseManifest(paper);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(PAPER_RULES[paper.subject].maxMarks);
    expect(r.manifest.durationMinutes).toBe(PAPER_RULES[paper.subject].minutes);
    expect(r.manifest.slug).toBe(`${paper.year}-${paper.paper.toLowerCase()}`);
  });
});
