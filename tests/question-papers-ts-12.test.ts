import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { KINDS, PAPERS, PAPER_RULES, SECTIONS, subtopicCatalog } from "../scripts/ts-12/config";
import { tsManifest, paperIssues, type TsPaper } from "../scripts/ts-12/lib";

// Telangana Board (TGBIE) Class 12 papers: Sections A (all), B and C ("answer
// any N"). Every committed paper must reach its printed maximum (60, Maths 75),
// or /question-papers would refuse it.
const DATA = join(__dirname, "..", "scripts", "ts-12", "data");
const papers = readdirSync(DATA)
  .filter((f) => /^\d{4}-\d{4}\.questions\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as TsPaper);

describe("tsManifest (Telangana Board Class 12)", () => {
  it("has all twenty-one papers", () => {
    // 2025 and 2026: all six. 2024: no open scan of Zoology or Maths IIB. 2023: no open scan of Chemistry.
    expect(papers.map((p) => `${p.year}-${p.paper}`).sort()).toEqual([
      "2023-0219", "2023-0227", "2023-0231", "2023-0266", "2023-0293",
      "2024-0219", "2024-0223", "2024-0227", "2024-0266",
      "2025-0219", "2025-0223", "2025-0227", "2025-0231", "2025-0266", "2025-0293",
      "2026-0219", "2026-0223", "2026-0227", "2026-0231", "2026-0266", "2026-0293",
    ]);
  });

  it("every data file is listed in PAPERS with its kind", () => {
    for (const p of papers) expect(PAPERS[`${p.year}-${p.paper}`]?.kind).toBe(p.kind);
  });

  it.each(papers.map((p) => [`${p.year}-${p.paper}`, p] as const))("%s passes the solved gate and reaches its printed maximum", (_id, paper) => {
    expect(paperIssues(paper, subtopicCatalog(KINDS[paper.kind].subjectName))).toEqual([]);
    const r = tsManifest(paper);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(PAPER_RULES[paper.kind].maxMarks);
    expect(r.manifest.durationMinutes).toBe(180);
    expect(r.manifest.sections.map((s) => s.key)).toEqual(SECTIONS);
  });
});
