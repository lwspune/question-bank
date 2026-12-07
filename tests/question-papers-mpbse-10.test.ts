import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PAPER_RULES } from "../scripts/mpbse-10/config";
import { mpManifest, type MpPaper } from "../scripts/mpbse-10/lib";

// MP Board (MPBSE) High School papers: every question compulsory, Q6 onward
// each with an OR. Every committed paper must reach its printed 75 marks
// counting one side of each OR, or /question-papers would refuse it.
const DATA = join(__dirname, "..", "scripts", "mpbse-10", "data");
const papers = readdirSync(DATA)
  .filter((f) => /^\d{4}-[A-Z]?\d+-[A-Z]\.questions\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as MpPaper);

describe("mpManifest (MP Board Class 10)", () => {
  it("has all twelve papers", () => {
    expect(papers.length).toBe(12);
  });

  it.each(papers.map((p) => [`${p.year}-${p.paper}`, p] as const))("%s reaches its printed maximum", (_id, paper) => {
    const r = mpManifest(paper);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(PAPER_RULES[paper.subject].maxMarks);
    expect(r.manifest.durationMinutes).toBe(PAPER_RULES[paper.subject].minutes);
    expect(r.manifest.slug).toBe(`${paper.year}-${paper.paper.toLowerCase()}`);
  });
});
