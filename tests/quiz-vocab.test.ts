import { describe, it, expect } from "vitest";
import {
  underlinedWord,
  plainSentence,
  vocabStem,
  toVocabAtom,
  planVocabQuizzes,
  buildNotesWordIndex,
  notesTargetFor,
  vocabQuizTitle,
  vocabQuizSlug,
  type VocabSource,
  type VocabAtom,
} from "@/lib/quiz/vocab";

const opts = (correct: "A" | "B" | "C" | "D", words = ["observant", "obnoxious", "obstinate", "corpulent"]) =>
  (["A", "B", "C", "D"] as const).map((label, i) => ({ label, text: words[i], isCorrect: label === correct }));

const SYN: VocabSource = {
  id: "11111111-1111-4111-8111-111111111111",
  kind: "synonym",
  text: "My friend is as \\(\\underline{\\text{stubborn}}\\) as a mule.",
  context: "Directions : Each item ... Select the word or group of words that is most similar in meaning to the underlined word.",
  options: opts("C"),
};

describe("underlinedWord", () => {
  it("reads the one underlined word", () => {
    expect(underlinedWord(SYN.text)).toBe("stubborn");
  });
  it("keeps a multi-word phrase", () => {
    expect(underlinedWord("He \\(\\underline{\\text{set off}}\\) early.")).toBe("set off");
  });
  it("reads a full stop printed inside the maths markers", () => {
    const t = "This boy is very \\(\\underline{\\text{timid}}.\\)";
    expect(underlinedWord(t)).toBe("timid");
    expect(plainSentence(t)).toBe("This boy is very timid.");
  });
  it("reads the plain [underlined] markers some rows carry", () => {
    const a = "Cleaning this mess is a mammoth [underlined] task";
    expect(underlinedWord(a)).toBe("mammoth");
    expect(plainSentence(a)).toBe("Cleaning this mess is a mammoth task");
    const b = "All human beings are fallible [underlined: fallible]";
    expect(underlinedWord(b)).toBe("fallible");
    expect(plainSentence(b)).toBe("All human beings are fallible");
  });
  it("refuses no underline or two", () => {
    expect(underlinedWord("No underline here.")).toBeNull();
    expect(underlinedWord("\\(\\underline{\\text{a}}\\) and \\(\\underline{\\text{b}}\\)")).toBeNull();
  });
});

describe("plainSentence", () => {
  it("replaces the underline with the bare word", () => {
    expect(plainSentence(SYN.text)).toBe("My friend is as stubborn as a mule.");
  });
  it("refuses a sentence with other maths left in it", () => {
    expect(plainSentence("Cost is \\(\\underline{\\text{high}}\\) at \\(x^2\\).")).toBeNull();
  });
});

describe("vocabStem", () => {
  it("names the word and the direction, in plain text", () => {
    expect(vocabStem("synonym", "stubborn", "My friend is as stubborn as a mule.")).toBe(
      'Choose the word closest in meaning to "stubborn": My friend is as stubborn as a mule.'
    );
    expect(vocabStem("antonym", "praiseworthy", "His work is praiseworthy.")).toBe(
      'Choose the word opposite in meaning to "praiseworthy": His work is praiseworthy.'
    );
  });
});

describe("toVocabAtom", () => {
  it("builds a plain-text atom keyed by the question", () => {
    const a = toVocabAtom(SYN)!;
    expect(a.atomKey).toBe(`pyq:${SYN.id}`);
    expect(a.word).toBe("stubborn");
    expect(a.answer).toBe("C");
    expect(a.correct).toBe("obstinate");
    expect(a.options).toEqual({ A: "observant", B: "obnoxious", C: "obstinate", D: "corpulent" });
    expect(a.stem).not.toContain("\\(");
  });

  it("refuses rows that are not a clean four-option, one-key word question", () => {
    expect(toVocabAtom({ ...SYN, options: opts("C").slice(0, 3) })).toBeNull();
    expect(toVocabAtom({ ...SYN, options: opts("C").map((o) => ({ ...o, isCorrect: true })) })).toBeNull();
    expect(toVocabAtom({ ...SYN, options: opts("C", ["a", "\\(b\\)", "c", "d"]) })).toBeNull();
    expect(toVocabAtom({ ...SYN, options: opts("C", ["a", " ", "c", "d"]) })).toBeNull();
    expect(toVocabAtom({ ...SYN, text: "No underline." })).toBeNull();
  });

  it("refuses a row whose printed directions say the other kind", () => {
    expect(toVocabAtom({ ...SYN, kind: "antonym" })).toBeNull();
    const ant = { ...SYN, kind: "antonym" as const, context: "Select the word that is opposite in meaning to the underlined word." };
    expect(toVocabAtom(ant)).not.toBeNull();
    expect(toVocabAtom({ ...ant, kind: "synonym" })).toBeNull();
  });

  it("refuses a cancelled question", () => {
    expect(toVocabAtom({ ...SYN, cancelled: true })).toBeNull();
  });
});

const atom = (n: number, kind: "synonym" | "antonym"): VocabAtom => ({
  atomKey: `pyq:${n}`,
  questionId: `${kind}-${String(n).padStart(3, "0")}`,
  kind,
  word: `w${n}`,
  stem: `s${n}`,
  options: { A: "a", B: "b", C: "c", D: "d" },
  answer: "A",
  correct: "a",
});

describe("planVocabQuizzes", () => {
  const syn = Array.from({ length: 6 }, (_, i) => atom(i, "synonym"));
  const ant = Array.from({ length: 6 }, (_, i) => atom(100 + i, "antonym"));

  it("makes full quizzes only, each mixing both kinds, with no atom twice", () => {
    const quizzes = planVocabQuizzes([...ant, ...syn], 5);
    expect(quizzes).toHaveLength(2); // 12 atoms -> two of 5, the last 2 wait
    for (const q of quizzes) {
      expect(q).toHaveLength(5);
      const kinds = new Set(q.map((a) => a.kind));
      expect(kinds.size).toBe(2);
    }
    const keys = quizzes.flat().map((a) => a.atomKey);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("does not depend on the order rows came back in", () => {
    const a = planVocabQuizzes([...ant, ...syn], 5);
    const b = planVocabQuizzes([...syn].reverse().concat([...ant].reverse()), 5);
    expect(b.map((q) => q.map((x) => x.atomKey))).toEqual(a.map((q) => q.map((x) => x.atomKey)));
  });

  it("still fills quizzes when one kind runs out", () => {
    const quizzes = planVocabQuizzes([...syn, atom(200, "antonym")], 5);
    expect(quizzes.flat()).toHaveLength(5);
  });
});

describe("notes links", () => {
  const index = buildNotesWordIndex({
    "cdsen-syn-character": {
      concepts: [
        { slug: "cdsensyn-temper", table: { rows: [{ cells: ["Haughty", "proud"] }, { cells: ["stubborn", "obstinate"] }] } },
        { slug: "cdsensyn-formula" },
      ],
    },
  });

  it("points a word in the CDS tables at its concept", () => {
    expect(notesTargetFor("Stubborn", index)).toEqual({
      subjectRoute: "cds-english",
      chapterSlug: "vocabulary",
      subtopicSlug: "cdsen-syn-character",
      conceptSlug: "cdsensyn-temper",
    });
  });

  it("points any other word at the Vocabulary chapter", () => {
    expect(notesTargetFor("perplexed", index)).toEqual({
      subjectRoute: "cds-english",
      chapterSlug: "vocabulary",
      subtopicSlug: "",
      conceptSlug: "",
    });
  });
});

describe("naming", () => {
  it("numbers the quizzes, no dashes in the title", () => {
    expect(vocabQuizSlug(3)).toBe("nda-english-vocabulary-easy-3");
    expect(vocabQuizTitle(3)).toBe("NDA Easy Vocab Quiz 3");
  });
});
