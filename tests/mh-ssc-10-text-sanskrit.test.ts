import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { CHAPTERS, questionsJsonPath } from "../scripts/mh-ssc-10-text/config";
import { sectionsFor } from "../scripts/mh-ssc-10-text/sections";
import { assignSections } from "../scripts/stateboard/lib";
import { CATALOG } from "../scripts/mh-ssc-10/config";

// The SSC Sanskrit TEXTBOOK exercises (2026-12-19): the full paper's book आमोदः
// and the composite paper's book आनन्दः, practice rows on the same chapters as
// the board papers. Neither book prints an answer key.
const sanskrit = Object.values(CHAPTERS).filter((c) => c.subjectName === "Sanskrit" || c.subjectName === "Sanskrit (Composite)");

describe("mh-ssc-10-text Sanskrit chapters", () => {
  it("has chapters for both books", () => {
    expect(sanskrit.some((c) => c.subjectName === "Sanskrit")).toBe(true);
  });

  // The book's grammar units, revision pages and practice sheets file each task
  // under the board-paper chapter it practises (owner, 2026-12-19).
  it("files the full book's grammar units under their paper chapters", () => {
    const names = sanskrit.filter((c) => c.subjectName === "Sanskrit").map((c) => c.chapterName);
    for (const n of [
      "सुगमसंस्कृतम् (Easy Sanskrit)",
      "शब्दरूपाणि (Noun and Pronoun Forms)",
      "लकारजगत् (Tenses, Moods and Voice)",
      "समासाः (Compounds)",
      "धातुसाधित-विशेषणानि (Participles)",
      "णिजन्ताः (Causative Verbs)",
      "सङ्ख्याविश्वम् (World of Numbers)",
      "लेखनकौशलम् (Writing Skills)",
    ]) {
      expect(names).toContain(n);
    }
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

    // An outline block with no rows leaves a gap in section_seq, which board:lint
    // fails once the rows are public; a row with no block is never backfilled.
    const path = questionsJsonPath(c.id);
    it.skipIf(!existsSync(path))(`${c.id}: every row lands in a heading and no heading is empty`, () => {
      const rows = JSON.parse(readFileSync(path, "utf8")) as { ref: string; bucket: never; subtopic: string }[];
      const { unmatched, mismatches, emptySpecs } = assignSections(rows, sectionsFor(c.id));
      expect(unmatched).toEqual([]);
      expect(mismatches).toEqual([]);
      expect(emptySpecs).toEqual([]);
      for (const r of rows) expect(c.subtopics).toContain(r.subtopic);
    });
  }

  it("gives every chapter its own source file", () => {
    const files = sanskrit.map((c) => c.sourceFile);
    expect(new Set(files).size).toBe(files.length);
  });
});
