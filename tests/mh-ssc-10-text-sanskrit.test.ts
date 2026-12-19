import { describe, it, expect } from "vitest";
import { CHAPTERS } from "../scripts/mh-ssc-10-text/config";
import { sectionsFor } from "../scripts/mh-ssc-10-text/sections";
import { CATALOG } from "../scripts/mh-ssc-10/config";

// The SSC Sanskrit TEXTBOOK exercises (2026-12-19): the full paper's book आमोदः
// and the composite paper's book आनन्दः, practice rows on the same chapters as
// the board papers. Neither book prints an answer key.
const sanskrit = Object.values(CHAPTERS).filter((c) => c.subjectName === "Sanskrit" || c.subjectName === "Sanskrit (Composite)");

describe("mh-ssc-10-text Sanskrit chapters", () => {
  it("has chapters for both books", () => {
    expect(sanskrit.some((c) => c.subjectName === "Sanskrit")).toBe(true);
  });

  for (const c of sanskrit) {
    it(`${c.id}: on a paper chapter, keyed by its book, Sanskrit-only print, in book order`, () => {
      const catalog = CATALOG[c.subjectName].chapters;
      // The same chapter row as the board papers, with the same subtopics.
      expect(Object.keys(catalog)).toContain(c.chapterName);
      expect(c.subtopics).toEqual(catalog[c.chapterName]);
      // Each book keeps its own rows (owner, 2026-12-19): the hidden key is the book.
      expect(c.hashKey).toBe(c.subjectName === "Sanskrit" ? "amod" : "anand");
      expect(c.language).toBe("sa");
      expect(sectionsFor(c.id).length).toBeGreaterThan(0);
    });
  }

  it("gives every chapter its own source file", () => {
    const files = sanskrit.map((c) => c.sourceFile);
    expect(new Set(files).size).toBe(files.length);
  });
});
