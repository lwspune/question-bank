import { describe, expect, it } from "vitest";
import { buildCtetRows, type CtetAnswer, type CtetQuestion, type HindiNotices } from "../scripts/ctet/commit-lib";

const hi = (n: number) => ({ stem: `प्रश्न ${n}`, options: ["क", "ख", "ग", "घ"] });
const q = (section: CtetQuestion["section"], number: number, extra: Partial<CtetQuestion> = {}): CtetQuestion => {
  const lang = section.startsWith("english") ? "en" : section.startsWith("hindi") ? "hi" : "both";
  return {
    section,
    number,
    ...(lang !== "hi" ? { stem: `Question ${section} ${number} ?`, options: ["a", "b", "c", "d"] } : {}),
    ...(lang !== "en" ? { hi: hi(number) } : {}),
    subject: "S",
    chapter: "C",
    subtopic: "T",
    difficulty: "EASY",
    ...extra,
  };
};
const a = (id: string, extra: Partial<CtetAnswer> = {}): CtetAnswer => ({ id, answer: "B", reasoning: `Working for ${id}.`, ...extra });

describe("buildCtetRows", () => {
  it("lays rows out in the booklet's section order, numbered as printed", () => {
    const qs = [q("social", 31), q("hindi-l1", 91), q("cdp", 1), q("math-sci", 31), q("english-l1", 91)];
    const out = buildCtetRows(2, qs, qs.map((x) => a(`${x.section}:${x.number}`)), {});
    expect(out.errors).toEqual([]);
    expect(out.rows.map((r) => [r.sourceRow, r.questionNumber])).toEqual([
      [1, "1"], [2, "31"], [3, "31"], [4, "91"], [5, "91"],
    ]);
    expect(out.keys).toEqual(["cdp:1", "math-sci:31", "social:31", "english-l1:91", "hindi-l1:91"]);
  });

  it("keeps English as the row and Hindi as its translation on a bilingual section", () => {
    const out = buildCtetRows(1, [q("cdp", 1)], [a("cdp:1")], {});
    expect(out.rows[0]).toMatchObject({ question: "Question cdp 1 ?", optionA: "a", optionD: "d", answer: "B", solution: "Working for cdp:1." });
    expect(out.translations).toEqual([{ sourceRow: 1, stem: "प्रश्न 1", options: ["क", "ख", "ग", "घ"], solution: null }]);
  });

  it("stores a language section in its own language, with no translation", () => {
    const qs = [q("english-l1", 91), q("hindi-l1", 91)];
    const out = buildCtetRows(1, qs, [a("english-l1:91"), a("hindi-l1:91")], {});
    expect(out.rows[0].question).toBe("Question english-l1 91 ?");
    expect(out.rows[1]).toMatchObject({ question: "प्रश्न 91", optionA: "क" });
    expect(out.translations).toEqual([]);
  });

  it("heads the solution with the print note, then the notice; the translation carries the Hindi print note", () => {
    const out = buildCtetRows(1, [q("cdp", 1, { printNote: "The Hindi says five." })], [a("cdp:1", { notice: "Two options are right.", grace: true })], {});
    expect(out.rows[0].solution).toBe(
      "**Note on the printed paper:** the Hindi and English versions of this question differ. The Hindi says five.\n\n**Note:** Two options are right.\n\nWorking for cdp:1."
    );
    expect(out.translations[0].solution).toMatch(/^\*\*मुद्रित प्रश्न-पत्र पर टिप्पणी:\*\*.*The Hindi says five\.$/);
    expect(out.grace).toEqual([{ sourceRow: 1, key: "cdp:1", notice: "Two options are right." }]);
  });

  it("gives a Hindi section's notice in Hindi, and refuses one with no Hindi or a stale one", () => {
    const qs = [q("hindi-l1", 91), q("hindi-l1", 92), q("hindi-l1", 93)];
    const ans = [a("hindi-l1:91", { notice: "N91" }), a("hindi-l1:92", { notice: "N92" }), a("hindi-l1:93", { notice: "N93 now" })];
    const notices: HindiNotices = { "hindi-l1:91": { en: "N91", hi: "टिप्पणी 91" }, "hindi-l1:93": { en: "N93", hi: "टिप्पणी 93" } };
    const out = buildCtetRows(1, qs, ans, notices);
    expect(out.rows[0].solution).toBe("**टिप्पणी:** टिप्पणी 91\n\nWorking for hindi-l1:91.");
    expect(out.errors).toEqual([
      "hindi-l1:92: notice has no Hindi version in data/<booklet>.notices-hi.json",
      "hindi-l1:93: Hindi notice was written for a different English notice",
    ]);
  });

  it("puts one passage's questions in one set, and a new passage in a new set", () => {
    const qs = [
      q("english-l1", 91, { context: "P1" }),
      q("english-l1", 92, { context: "P1" }),
      q("english-l1", 93, { context: "P2" }),
      q("english-l1", 94),
      q("hindi-l1", 91, { hi: { ...hi(91), context: "P1" } }),
    ];
    const out = buildCtetRows(1, qs, qs.map((x) => a(`${x.section}:${x.number}`)), {});
    expect(out.rows.map((r) => r.setLabel ?? null)).toEqual(["english-l1-1", "english-l1-1", "english-l1-2", null, "hindi-l1-1"]);
    expect(out.rows[4].context).toBe("P1");
  });

  it("refuses a missing answer, an unfilled passage and a print note on a language section", () => {
    const qs = [q("cdp", 1), q("cdp", 2, { context: "@draft" }), q("english-l1", 91, { printNote: "x" })];
    const out = buildCtetRows(1, qs, [a("cdp:2"), a("english-l1:91")], {});
    expect(out.errors).toEqual([
      "cdp:1: no answer",
      "cdp:2: passage placeholder left in context",
      "english-l1:91: print note on a single-language section",
    ]);
  });

  it("lists the figures with the row they belong to", () => {
    const out = buildCtetRows(2, [q("cdp", 1), q("math-sci", 75, { figure: { page: 29, region: [0, 0, 1, 1] } })], [a("cdp:1"), a("math-sci:75")], {});
    expect(out.figures).toEqual([{ sourceRow: 2, key: "math-sci:75", file: "math-sci-75.png" }]);
  });
});
