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

  // The composite book आनन्दः: 11 lessons in its own order, then its grammar units.
  it("gives the composite book its 11 lessons and its grammar units", () => {
    const anand = sanskrit.filter((c) => c.subjectName === "Sanskrit (Composite)");
    const ids = anand.map((c) => c.id);
    for (let n = 1; n <= 11; n++) expect(ids).toContain(`san-anand-${String(n).padStart(2, "0")}`);
    for (const g of ["easy", "forms", "verbs", "compounds", "participles", "causative", "numbers", "writing", "vocab"]) {
      expect(ids).toContain(`san-anand-${g}`);
    }
    expect(CHAPTERS["san-anand-06"].chapterName).toBe("संस्कृतनाट्ययुग्मम् (A Pair of Sanskrit Plays)");
    expect(CHAPTERS["san-anand-09"].chapterName).toBe("आदिशङ्कराचार्यः (Adi Shankaracharya)");
  });

  // A sheet heading sits where that sheet is printed in ITS book, so a
  // composite chapter's sheet block follows its own exercises.
  it("places a composite sheet block by the composite book's pages", () => {
    const groups = sectionsFor("san-anand-compounds").map((s) => s.group);
    // आनन्दः prints sheet 2 (p. 25) before समासाः (p. 37) and sheet 3 (p. 48) after.
    expect(groups.indexOf("अभ्यासपत्रम्-2")).toBeGreaterThanOrEqual(0);
    expect(groups.indexOf("अभ्यासपत्रम्-2")).toBeLessThan(groups.indexOf("समासाः"));
    expect(groups.indexOf("समासाः")).toBeLessThan(groups.indexOf("अभ्यासपत्रम्-3"));
  });

  // आनन्दः's four sheets, split by topic: lesson tasks on their lessons, the
  // rest on the grammar chapters (sheet 4 has no lesson task at all).
  it("files each composite sheet's tasks under the chapters they practise", () => {
    const sheets = (id: string) => sectionsFor(id).flatMap((s) => s.refPrefixes ?? []).filter((p) => /^AP\d /.test(p));
    expect(sheets("san-anand-01")).toEqual(["AP1 "]);
    expect(sheets("san-anand-02")).toEqual(["AP1 "]);
    expect(sheets("san-anand-04")).toEqual(["AP2 "]);
    expect(sheets("san-anand-09")).toEqual(["AP3 "]);
    expect(sheets("san-anand-10")).toEqual([]);
    expect(sheets("san-anand-verbs")).toEqual(["AP1 ", "AP2 ", "AP3 ", "AP4 "]);
    expect(sheets("san-anand-compounds")).toEqual(["AP1 ", "AP2 ", "AP3 ", "AP4 "]);
    expect(sheets("san-anand-participles")).toEqual(["AP4 "]);
    expect(sheets("san-anand-vocab")).toEqual(["AP4 "]);
  });

  it("files the composite व्यञ्जनान्ताः synonym task under its own heading in the vocab chapter", () => {
    const s = sectionsFor("san-anand-vocab");
    const groups = s.map((b) => b.group);
    // आनन्दः prints the sentence-meaning match on the व्यञ्जनान्ताः pages (p. 20),
    // long before its अमरकोषः page (p. 72).
    const vy = s.find((b) => b.group === "व्यञ्जनान्ताः");
    expect(vy?.refPrefixes).toEqual(["VY "]);
    expect(groups.indexOf("व्यञ्जनान्ताः")).toBeLessThan(groups.indexOf("अमरकोषः"));
  });

  it("files the composite योग्यं पर्यायं चिनुत page (vocab pages, grammar tasks) in the verbs chapter", () => {
    const s = sectionsFor("san-anand-verbs");
    const groups = s.map((b) => b.group);
    const yp = s.find((b) => b.group === "योग्यः पर्यायः");
    expect(yp?.refPrefixes).toEqual(["YP "]);
    // p. 73 comes after the verbs' own pages (pp. 26-31).
    expect(groups.indexOf("लकारजगत्")).toBeLessThan(groups.indexOf("योग्यः पर्यायः"));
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
