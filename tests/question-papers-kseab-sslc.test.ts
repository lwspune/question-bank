import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PAPER_RULES } from "../scripts/kseab-sslc/config";
import { kaManifest, type KaPaper } from "../scripts/kseab-sslc/lib";

// Karnataka SSLC (KSEAB) papers, Set A: every question compulsory, some
// with an OR. Every committed paper must reach its printed 80 marks
// counting one side of each OR, or /question-papers would refuse it.
const DATA = join(__dirname, "..", "scripts", "kseab-sslc", "data");
const papers = readdirSync(DATA)
  .filter((f) => /^\d{4}-\d+[A-Z]-[A-Z]\.questions\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as KaPaper);

describe("kaManifest (Karnataka SSLC)", () => {
  it("has all twelve papers", () => {
    expect(papers.length).toBe(12);
  });

  it.each(papers.map((p) => [`${p.year}-${p.paper}`, p] as const))("%s reaches its printed maximum", (_id, paper) => {
    const r = kaManifest(paper);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(PAPER_RULES[paper.subject].maxMarks);
    expect(r.manifest.durationMinutes).toBe(PAPER_RULES[paper.subject].minutes);
    expect(r.manifest.slug).toBe(`${paper.year}-${paper.paper.toLowerCase()}`);
  });
});
