import { describe, expect, it } from "vitest";
import { judgeHint, hintSql, subjectWanted, vocabularySkip } from "../scripts/hints/lib";
import type { HintQuestion } from "@/lib/questions/hintCheck";

const q: HintQuestion = {
  format: "mcq",
  text: "The refractive index of glass is 1.5. What is the speed of light in glass?",
  context: null,
  options: [
    { label: "A", text: "\\(1 \\times 10^8\\) m/s", isCorrect: false },
    { label: "B", text: "\\(2 \\times 10^8\\) m/s", isCorrect: true },
  ],
  numericAnswer: null,
};
const good = "The refractive index links the speed of light in air (c) to its speed in the glass (v). Which way round do you divide?";

describe("judgeHint", () => {
  it("writes a clean hint", () => {
    expect(judgeHint({ hint: good }, q, { hasImage: false })).toEqual({ kind: "write", hint: good });
  });

  it("trims the hint before writing", () => {
    expect(judgeHint({ hint: `  ${good} ` }, q, { hasImage: false })).toEqual({ kind: "write", hint: good });
  });

  it("refuses a Devanagari hint on a stem with no Devanagari (42 MPSC + 24 HSC rows, 2026-12-23)", () => {
    const v = judgeHint({ hint: "अपवर्तनांक हवेतील प्रकाशाचा वेग आणि काचेतील वेग यांना जोडतो. कोणाला कोणाने भागायचे?" }, q, { hasImage: false });
    expect(v).toEqual({ kind: "reject", problems: ["not in the question's language (Devanagari on an English stem)"] });
  });

  it("allows a Devanagari hint on a Devanagari stem (a Marathi-only paper)", () => {
    const mr: HintQuestion = { ...q, text: "काचेचा अपवर्तनांक 1.5 आहे. काचेतील प्रकाशाचा वेग किती?", options: q.options };
    const hint = "अपवर्तनांक हवेतील प्रकाशाचा वेग आणि काचेतील वेग यांना जोडतो. कोणाला कोणाने भागायचे ते ठरवा.";
    expect(judgeHint({ hint }, mr, { hasImage: false })).toEqual({ kind: "write", hint });
  });

  it("passes a skip through with its reason", () => {
    expect(judgeHint({ skip: "pure recall" }, q, { hasImage: false })).toEqual({ kind: "skip", reason: "pure recall" });
  });

  it("refuses a draft with neither a hint nor a skip", () => {
    expect(judgeHint({}, q, { hasImage: false }).kind).toBe("reject");
  });

  it("refuses a figure question whose figure was not opened", () => {
    const v = judgeHint({ hint: good }, q, { hasImage: true });
    expect(v.kind).toBe("reject");
    expect(v.kind === "reject" && v.problems.join()).toContain("figure not opened");
    expect(judgeHint({ hint: good, imageSeen: true }, q, { hasImage: true }).kind).toBe("write");
  });

  it("refuses a hint that gives the answer away", () => {
    const v = judgeHint({ hint: "Divide c by 1.5 and you get \\(2 \\times 10^8\\) m/s." }, q, { hasImage: false });
    expect(v.kind === "reject" && v.problems.join()).toContain("gives the correct option");
  });

  it("refuses LaTeX that lost its backslashes or sits outside maths", () => {
    expect(judgeHint({ hint: "Use the relation n = c/v and apply \\frac to rearrange it for v." }, q, { hasImage: false }).kind).toBe("reject");
    expect(judgeHint({ hint: "Use the relation n = c\tv and rearrange it for the speed in glass." }, q, { hasImage: false }).kind).toBe("reject");
  });
});

describe("hintSql", () => {
  it("writes only where the row still has no hint, dollar-quoted so quotes and backslashes survive", () => {
    const sql = hintSql([{ id: "00000000-0000-4000-8000-000000000001", hint: "It's \\(c/v\\), isn't it? Think again." }], "tag123");
    expect(sql).toContain("UPDATE public.questions SET hint = $tag123$It's \\(c/v\\), isn't it? Think again.$tag123$");
    expect(sql).toContain("WHERE id = '00000000-0000-4000-8000-000000000001' AND hint IS NULL;");
  });

  it("refuses an id that is not a uuid and a hint holding the quote tag", () => {
    expect(() => hintSql([{ id: "x'; drop", hint: good }], "t")).toThrow();
    expect(() => hintSql([{ id: "00000000-0000-4000-8000-000000000001", hint: "a $t$ b and more words here" }], "t")).toThrow();
  });
});

describe("subjectWanted (export --subject filter)", () => {
  it("takes every subject when no filter is given", () => {
    expect(subjectWanted("History", [])).toBe(true);
    expect(subjectWanted(null, [])).toBe(true);
  });
  it("takes only the named subjects, by exact name", () => {
    expect(subjectWanted("Quantitative Aptitude", ["Quantitative Aptitude", "English"])).toBe(true);
    expect(subjectWanted("History", ["Quantitative Aptitude", "English"])).toBe(false);
    expect(subjectWanted("English (First Language)", ["English"])).toBe(false);
  });
  it("leaves out a row with no subject once a filter is given", () => {
    expect(subjectWanted(null, ["English"])).toBe(false);
  });
});

describe("vocabularySkip (no hint on a vocabulary question)", () => {
  const base = { subject: "English", chapter: "Grammar", text: "Fill in the blank.", context: null };
  it("skips a synonym, antonym, idiom, one-word or spelling stem in a language paper", () => {
    expect(vocabularySkip({ ...base, text: "Select the most appropriate ANTONYM of the underlined word." })).toMatch(/vocabulary/);
    expect(vocabularySkip({ ...base, text: "Choose the word most nearly the same in meaning." })).toMatch(/vocabulary/);
    expect(vocabularySkip({ ...base, text: "Select the correctly spelt word." })).toMatch(/vocabulary/);
  });
  it("skips every question of a vocabulary chapter, where the instruction sits in the context", () => {
    expect(vocabularySkip({ ...base, chapter: "Vocabulary", text: "The witness corroborated the statement." })).toMatch(/vocabulary/);
    expect(vocabularySkip({ ...base, chapter: "Idioms and Phrases", text: "Via media" })).toMatch(/vocabulary/);
    expect(vocabularySkip({ ...base, subject: "Marathi", chapter: "समानार्थी व विरुद्धार्थी शब्द (Synonyms and Antonyms)", text: "x" })).toMatch(/vocabulary/);
  });
  it("keeps grammar, cloze and passage questions, and every non-language subject", () => {
    expect(vocabularySkip(base)).toBeNull();
    expect(vocabularySkip({ ...base, chapter: "Cloze Test", text: "Select the most appropriate option to fill in blank no. 4." })).toBeNull();
    expect(vocabularySkip({ ...base, subject: "Physics", chapter: "Waves", text: "Which is opposite in meaning to damping?" })).toBeNull();
  });
});
