import { describe, it, expect } from "vitest";
import { manifestJobs } from "../scripts/solution-figures/manifestJobs";

// The crops recorded in scripts/figures-fix/manifest were never re-cropped when
// the NCERT watermark was removed on 2026-10-19: about 50 stayed marked on the live site.
describe("manifestJobs", () => {
  const book = "C:/x/NCERT/Books/12th/Physics/a.pdf";

  it("makes one job a row, from the figure's own book or the batch's", () => {
    const jobs = manifestJobs({
      batch: "b", pdf: book,
      figures: { f1: { page: 3, bbox: [0, 0, 1, 1] }, f2: { page: 4, bbox: [0, 0, 0.5, 1], pdf: "C:/y/NCERT/b.pdf" } },
      rows: [{ id: "r1", figure: "f1" }, { id: "r2", figure: "f1" }, { id: "r3", figure: "f2" }],
    });
    expect(jobs.map((j) => [j.id, j.pdf, j.parts[0].page])).toEqual([["r1", book, 3], ["r2", book, 3], ["r3", "C:/y/NCERT/b.pdf", 4]]);
    expect(new Set(jobs.map((j) => j.key)).size).toBe(3);
  });

  it("stacks a figure printed in two parts, and keeps its masks", () => {
    const [job] = manifestJobs({
      batch: "b", pdf: book,
      figures: { f: { stack: [{ page: 1, bbox: [0, 0, 1, 0.5], mask: [[0, 0, 0.1, 0.1]] }, { page: 2, bbox: [0, 0.5, 1, 1] }] } },
      rows: [{ id: "r", figure: "f" }],
    });
    expect(job.parts).toEqual([{ page: 1, bbox: [0, 0, 1, 0.5], mask: [[0, 0, 0.1, 0.1]] }, { page: 2, bbox: [0, 0.5, 1, 1] }]);
  });

  it("leaves out other books, drawn pictures and rows with no figure", () => {
    expect(manifestJobs({ batch: "b", pdf: "C:/x/CDS/p.pdf", figures: { f: { page: 1, bbox: [0, 0, 1, 1] } }, rows: [{ id: "r", figure: "f" }] })).toEqual([]);
    expect(manifestJobs({ batch: "b", pdf: book, figures: { f: { file: "drawn/a.svg" } }, rows: [{ id: "r", figure: "f" }, { id: "s" }] })).toEqual([]);
  });
});
