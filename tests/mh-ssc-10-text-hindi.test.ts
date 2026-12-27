import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { CHAPTERS, questionsJsonPath } from "../scripts/mh-ssc-10-text/config";
import { sectionsFor } from "../scripts/mh-ssc-10-text/sections";
import { languageIssues } from "../scripts/mh-ssc-10/lib";
import { CATALOG } from "../scripts/mh-ssc-10/config";

// The SSC Hindi TEXTBOOK exercises (2026-12-28): the full paper's book लोकभारती
// and the composite paper's book लोकवाणी, practice rows on the same chapters as
// the board papers. Neither book prints an answer key. A lesson's स्वाध्याय stays
// on the lesson; its भाषा बिंदु goes to the grammar chapter and its उपयोजित लेखन
// to the writing chapter, the chapters those tasks practise on the paper.
const hindi = Object.values(CHAPTERS).filter((c) => c.subjectName === "Hindi" || c.subjectName === "Hindi (Composite)");
const ofBook = (book: "lb" | "lv") => hindi.filter((c) => c.id.startsWith(`hin-${book}-`));

describe("mh-ssc-10-text Hindi chapters", () => {
  it("gives the full book its 22 lessons plus grammar and writing", () => {
    const ids = ofBook("lb").map((c) => c.id);
    for (let n = 1; n <= 22; n++) expect(ids).toContain(`hin-lb-${String(n).padStart(2, "0")}`);
    expect(ids).toContain("hin-lb-grammar");
    expect(ids).toContain("hin-lb-writing");
    expect(CHAPTERS["hin-lb-01"].chapterName).toBe("भारत महिमा (The Glory of India)");
    expect(CHAPTERS["hin-lb-12"].chapterName).toBe("बरषहिं जलद (The Clouds Pour Down)");
    expect(CHAPTERS["hin-lb-22"].chapterName).toBe("समता की ओर (Towards Equality)");
  });

  it("gives the composite book its 16 lessons plus grammar and writing", () => {
    const ids = ofBook("lv").map((c) => c.id);
    for (let n = 1; n <= 16; n++) expect(ids).toContain(`hin-lv-${String(n).padStart(2, "0")}`);
    expect(ids).toContain("hin-lv-grammar");
    expect(ids).toContain("hin-lv-writing");
    expect(CHAPTERS["hin-lv-11"].chapterName).toBe("मुकदमा (The Lawsuit)");
    expect(CHAPTERS["hin-lv-14"].chapterName).toBe("अति सोहत स्याम जू (How Lovely Shyam Looks)");
  });

  it("names every chapter after a paper chapter of its subject, with its subtopics", () => {
    for (const c of hindi) {
      const cat = CATALOG[c.subjectName].chapters[c.chapterName];
      expect(cat, `${c.id}: ${c.chapterName}`).toBeDefined();
      expect(c.subtopics).toEqual(cat);
    }
  });

  // The two books print different lessons, but each keeps its own rows anyway,
  // as the Sanskrit books do.
  it("keys every chapter by its book and marks it Hindi", () => {
    for (const c of ofBook("lb")) expect([c.hashKey, c.language]).toEqual(["lb", "hi"]);
    for (const c of ofBook("lv")) expect([c.hashKey, c.language]).toEqual(["lv", "hi"]);
    expect(CHAPTERS["hin-lb-01"].sourceFile).toBe("StateBoard_10_Hindi_Lokbharati__01_Bharat_Mahima.pdf");
  });

  it("gives a lesson one स्वाध्याय block", () => {
    expect(sectionsFor("hin-lb-01")).toEqual([{ group: "स्वाध्याय", label: "स्वाध्याय", kind: "exercise", refPrefixes: ["Ex "] }]);
  });

  // Some lessons print a passage task inside the lesson, before its स्वाध्याय.
  it("puts a lesson's in-text passage task before its स्वाध्याय", () => {
    expect(sectionsFor("hin-lb-02").map((s) => [s.group, s.refPrefixes])).toEqual([
      ["परिच्छेद पर आधारित कृतियाँ", ["PK "]],
      ["स्वाध्याय", ["Ex "]],
    ]);
  });

  // One block per lesson that prints the task, named after the lesson, in book order.
  it("gives the grammar and writing chapters one block per lesson, in book order", () => {
    for (const [id, word, prefix] of [
      ["hin-lb-grammar", "भाषा बिंदु", "BB"],
      ["hin-lb-writing", "उपयोजित लेखन", "UL"],
      ["hin-lv-grammar", "भाषा बिंदु", "BB"],
      ["hin-lv-writing", "उपयोजित लेखन", "UL"],
    ] as const) {
      const s = sectionsFor(id);
      expect(s.length, id).toBeGreaterThan(0);
      const nums = s.map((b) => {
        expect(b.group.startsWith(`${word}: `), b.group).toBe(true);
        expect(b.refPrefixes).toHaveLength(1);
        const m = b.refPrefixes[0].match(new RegExp(`^${prefix}(\\d\\d) $`));
        expect(m, b.refPrefixes[0]).not.toBeNull();
        const lesson = CHAPTERS[`${id.slice(0, 7)}${m![1]}`];
        expect(b.group).toBe(`${word}: ${lesson.chapterName.replace(/ \(.*\)$/, "")}`);
        return Number(m![1]);
      });
      expect(nums).toEqual([...nums].sort((a, b) => a - b));
    }
  });

  // The full book's unseen passages and poems (अपठित पद्यांश/गद्यांश) go to the
  // full paper's unseen-passage chapter, one block per lesson that prints one.
  it("files the full book's unseen poems on the unseen-passage chapter", () => {
    expect(CHAPTERS["hin-lb-unseen"].chapterName).toBe("अपठित गद्यांश (Unseen Passage)");
    const s = sectionsFor("hin-lb-unseen");
    expect(s[0]).toEqual({ group: "अपठित पद्यांश: गिरिधर नागर", label: "अपठित पद्यांश: गिरिधर नागर", kind: "exercise", refPrefixes: ["AP06 "] });
  });

  // Whatever has been transcribed: Hindi as printed, a known subtopic, and a
  // ref that lands in a block of the chapter's outline.
  it("keeps every transcribed row in Hindi, on a known subtopic and block", () => {
    for (const c of hindi) {
      const p = questionsJsonPath(c.id);
      if (!existsSync(p)) continue;
      const rows = JSON.parse(readFileSync(p, "utf8")) as Array<{ ref: string; subtopic: string }>;
      const prefixes = sectionsFor(c.id).flatMap((s) => s.refPrefixes);
      for (const r of rows) {
        expect(c.subtopics, `${c.id} ${r.ref}`).toContain(r.subtopic);
        expect(prefixes.some((x) => r.ref.startsWith(x)), `${c.id} ${r.ref}`).toBe(true);
        expect(languageIssues(r as never, "hi"), `${c.id} ${r.ref}`).toEqual([]);
      }
      // Every block of the outline holds a row: an empty one leaves a gap in section_seq.
      for (const s of sectionsFor(c.id)) {
        expect(rows.some((r) => s.refPrefixes.some((x) => r.ref.startsWith(x))), `${c.id} ${s.group}`).toBe(true);
      }
    }
  });
});
