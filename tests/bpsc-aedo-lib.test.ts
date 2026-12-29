import { describe, expect, it } from "vitest";
import { languageIssues, parityIssuesFor, waivedStructureErrors, type AedoQuestion } from "../scripts/bpsc-aedo/lib";
import { PAPERS, languageLanguagePaper, subjectsFor } from "../scripts/bpsc-aedo/config";

const opts = (xs: string[]) => xs.map((text, i) => ({ label: "ABCD"[i], text }));

const bilingual: AedoQuestion = {
  number: 12,
  stem: "What is the largest 4 digit number that is divisible by 3, 7, 11, 13 ?",
  options: opts(["9799", "9009", "9899", "9999"]),
  hi: {
    stem: "3, 7, 11, 13 से विभाज्य 4 अंकों की सबसे बड़ी संख्या क्या है ?",
    options: ["9799", "9009", "9899", "9999"],
  },
  subject: "Basic Numeracy",
  chapter: "Number System",
} as AedoQuestion;

const english: AedoQuestion = {
  number: 3,
  stem: "I asked ______ a ticket.",
  options: opts(["over", "of", "for", "None of the above"]),
  subject: "General English",
  chapter: "Grammar and Usage",
} as AedoQuestion;

const hindi: AedoQuestion = {
  number: 40,
  stem: "'विद्यालय' शब्द में कौन-सी संधि है ?",
  options: opts(["दीर्घ संधि", "गुण संधि", "वृद्धि संधि", "यण संधि"]),
  subject: "General Hindi",
  chapter: "Sandhi and Samas",
} as AedoQuestion;

describe("BPSC AEDO language gates", () => {
  it("a General Studies or Aptitude item needs its Hindi version", () => {
    expect(languageIssues(bilingual, "both")).toEqual([]);
    const { hi: _drop, ...noHi } = bilingual;
    expect(languageIssues(noHi as AedoQuestion, "both")).toEqual(["Q12: no Hindi version (hi)"]);
  });

  it("an English-only item (Language Part I) must not carry a Hindi version", () => {
    expect(languageIssues(english, "en")).toEqual([]);
    expect(languageIssues({ ...english, hi: bilingual.hi }, "en")).toEqual([
      "Q3: an English-only item carries a Hindi version (hi)",
    ]);
  });

  it("an English-only item written in Devanagari is caught", () => {
    expect(languageIssues({ ...english, stem: hindi.stem }, "en")).toEqual([
      "Q3: an English-only item's stem is in Devanagari",
    ]);
  });

  it("a Hindi-only item (Language Part II) is a Hindi row with no translation", () => {
    expect(languageIssues(hindi, "hi")).toEqual([]);
    expect(languageIssues({ ...hindi, hi: bilingual.hi }, "hi")).toEqual([
      "Q40: a Hindi-only item carries a translation (hi); its Hindi goes in the main fields",
    ]);
    expect(languageIssues({ ...hindi, stem: "Which sandhi is in this word ?" }, "hi")).toEqual([
      "Q40: a Hindi-only item's stem carries no Devanagari",
    ]);
  });

  it("checks Hindi/English number parity only where both languages are printed", () => {
    const misread = { ...bilingual, hi: { ...bilingual.hi!, options: ["9799", "9009", "9899", "9998"] } };
    expect(parityIssuesFor(misread, "both").length).toBe(1);
    expect(parityIssuesFor(hindi, "hi")).toEqual([]);
    expect(parityIssuesFor(english, "en")).toEqual([]);
  });
});

describe("BPSC AEDO config", () => {
  it("General Language is English for Q1-30 and Hindi for Q31-100 (cover instruction 3)", () => {
    expect(languageLanguagePaper(1)).toBe("en");
    expect(languageLanguagePaper(30)).toBe("en");
    expect(languageLanguagePaper(31)).toBe("hi");
    expect(languageLanguagePaper(100)).toBe("hi");
  });

  it("holds eight papers over three phases, each with a unique source file", () => {
    const papers = Object.values(PAPERS);
    expect(papers).toHaveLength(8);
    expect(new Set(papers.map((p) => p.sourceFile)).size).toBe(8);
    const inPhase = (phase: number) => papers.filter((p) => p.phase === phase).map((p) => p.paper).sort();
    expect(inPhase(1)).toEqual([1, 2, 3]);
    expect(inPhase(2)).toEqual([1, 2, 3]);
    // The saved 20 April General Studies file is a second copy of 17 April's.
    expect(inPhase(3)).toEqual([1, 3]);
    expect(PAPERS["2026-gs-2"].languageOf(57)).toBe("both");
    expect(PAPERS["2026-gl-2"].languageOf(57)).toBe("hi");
  });

  it("keeps a public pyq_note under 48 characters, so the sitting shows", () => {
    for (const p of Object.values(PAPERS)) expect(p.pyqNote.length).toBeLessThan(48);
  });

  it("files General Language only under the two language subjects", () => {
    expect(subjectsFor(1)).toEqual(["General English", "General Hindi"]);
  });
});

describe("waivedStructureErrors", () => {
  const errs = [
    "Q43: duplicate option text at A and C — check the page",
    "Q44: duplicate option text at B and D — check the page",
    "Q12: 3 options, expected 4",
  ];

  it("drops a duplicate-option error only for an item with a written waiver", () => {
    expect(waivedStructureErrors(errs, { "43": "options (A) and (C) are printed the same" })).toEqual([
      "Q44: duplicate option text at B and D — check the page",
      "Q12: 3 options, expected 4",
    ]);
  });

  it("never waives any other structure error, and ignores a blank waiver", () => {
    expect(waivedStructureErrors(errs, { "12": "printed so", "44": "  " })).toEqual(errs);
  });
});
