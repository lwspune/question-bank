/**
 * A notes chapter in a second language (src/lib/notes/translation.ts): the translation holds words
 * only, and everything else (slugs, bank names, question ids, order) comes from the English chapter,
 * so the two can never teach from different questions or drift in shape.
 */
import { describe, it, expect } from "vitest";
import { applyTranslation, type ChapterTranslation } from "@/lib/notes/translation";
import type { ChapterContent } from "@/lib/notes/contentFiles";

const english: ChapterContent = {
  chapter: { chapterName: "History", title: "History: Exam", intro: "Intro.", cardBlurb: "Blurb.", subtopicOrder: ["a"] },
  notes: {
    a: {
      subtopicName: "The Revolt",
      title: "The Revolt",
      oneLineDefinition: "One line.",
      whyItMatters: "Why.",
      concepts: [
        {
          kind: "reference",
          slug: "a-one",
          name: "One",
          intuition: "i",
          definition: "d",
          table: { columns: ["Place", "Leader"], rows: [{ cells: ["Peth", "B"], pyqExampleId: "q1" }] },
          pyqExampleId: "q2",
          selfCheckExample: { prompt: "p", steps: ["s"], answer: "x" },
          practiceSet: [{ prompt: "p", answer: "x" }],
          traps: [{ title: "t", body: "b" }],
        },
      ],
      related: [{ label: "Other", href: "/notes/x/y" }],
    },
  },
};

const marathi = (): ChapterTranslation => ({
  name: "इतिहास",
  subject: "परीक्षा इतिहास",
  title: "इतिहास: परीक्षा",
  intro: "ओळख.",
  cardBlurb: "सारांश.",
  notes: {
    a: {
      title: "उठाव",
      oneLineDefinition: "एक ओळ.",
      whyItMatters: "का.",
      concepts: {
        "a-one": {
          name: "एक",
          intuition: "क",
          definition: "ख",
          table: { columns: ["ठिकाण", "नेता"], rows: [["पेठ", "भ"]] },
          selfCheckExample: { prompt: "प्र", steps: ["प", "फ"], answer: "उ" },
          practiceSet: [{ prompt: "प्र", answer: "उ" }],
          traps: [{ title: "सा", body: "व" }],
        },
      },
    },
  },
});

describe("applyTranslation", () => {
  it("replaces the words and keeps the English chapter's names, slugs, order and question ids", () => {
    const out = applyTranslation(english, marathi(), "k");
    expect(out.chapter).toMatchObject({ chapterName: "History", displayName: "इतिहास", displaySubject: "परीक्षा इतिहास", title: "इतिहास: परीक्षा", subtopicOrder: ["a"] });
    const n = out.notes.a;
    expect(n.subtopicName).toBe("The Revolt");
    expect(n.title).toBe("उठाव");
    const c = n.concepts[0];
    expect(c).toMatchObject({ kind: "reference", slug: "a-one", name: "एक", pyqExampleId: "q2" });
    expect(c.kind === "reference" && c.table.rows).toEqual([{ cells: ["पेठ", "भ"], pyqExampleId: "q1" }]);
    expect(c.selfCheckExample?.steps).toHaveLength(2);
  });

  it("does not change the English chapter", () => {
    const before = JSON.stringify(english);
    applyTranslation(english, marathi(), "k");
    expect(JSON.stringify(english)).toBe(before);
  });

  it("drops related links, whose labels are English", () => {
    expect(applyTranslation(english, marathi(), "k").notes.a.related).toBeUndefined();
  });

  const refuse = (name: string, change: (t: ChapterTranslation) => void, message: RegExp) =>
    it(`refuses ${name}`, () => {
      const t = marathi();
      change(t);
      expect(() => applyTranslation(english, t, "k")).toThrow(message);
    });
  refuse("a missing topic", (t) => { delete t.notes.a; }, /k: no translation for topic a/);
  refuse("an unknown topic", (t) => { t.notes.zz = t.notes.a; }, /unknown topic zz/);
  refuse("a missing concept", (t) => { t.notes.a.concepts = {}; }, /a-one/);
  refuse("an unknown concept", (t) => { t.notes.a.concepts.zz = t.notes.a.concepts["a-one"]; }, /unknown concept zz/);
  refuse("a short table", (t) => { t.notes.a.concepts["a-one"].table!.rows = []; }, /a-one.*table rows/);
  refuse("a row with a cell missing", (t) => { t.notes.a.concepts["a-one"].table!.rows = [["पेठ"]]; }, /a-one.*cells/);
  refuse("a lost trap", (t) => { t.notes.a.concepts["a-one"].traps = []; }, /a-one.*traps/);
  refuse("a lost practice question", (t) => { delete t.notes.a.concepts["a-one"].practiceSet; }, /a-one.*practiceSet/);
  refuse("a lost self-check", (t) => { delete t.notes.a.concepts["a-one"].selfCheckExample; }, /a-one.*selfCheckExample/);
});
