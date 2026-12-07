import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MAX_SCORE, MINUTES, SUBJECTS, subtopicCatalog } from "../scripts/dhse-12/config";
import { klManifest, paperIssues, type KlPaper } from "../scripts/dhse-12/lib";

// Kerala Plus Two (DHSE) papers, March 2024-2026: "answer any N" blocks
// (Biology: Botany and Zoology blocks in one paper). Every committed paper
// must reach its printed 60 scores, or /question-papers would refuse it.
const DATA = join(__dirname, "..", "scripts", "dhse-12", "data");
const papers = readdirSync(DATA)
  .filter((f) => /^\d{4}-\d{3}\.questions\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as KlPaper);

describe("klManifest (Kerala Plus Two)", () => {
  it("has all twelve papers", () => {
    expect(papers.length).toBe(12);
  });

  it.each(papers.map((p) => [`${p.year}-${p.code}`, p] as const))("%s passes the solved gate and reaches its printed maximum", (_id, paper) => {
    expect(paperIssues(paper, subtopicCatalog(SUBJECTS[paper.subject]))).toEqual([]);
    const r = klManifest(paper);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(MAX_SCORE);
    expect(r.manifest.durationMinutes).toBe(MINUTES);
  });
});
