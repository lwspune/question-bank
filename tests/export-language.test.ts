import { describe, expect, it } from "vitest";
import { applyExportLanguage, englishOnlyFor, parseExportLang } from "../src/lib/export/exportLanguage";
import type { QuestionRow } from "../src/lib/questions/query";

const base = (over: Partial<QuestionRow> = {}): QuestionRow => ({
  id: "q1",
  text: "Who wrote it ?",
  context: null,
  difficulty: "EASY",
  solution: null,
  imageUrl: null,
  setId: null,
  questionNumber: "1",
  pyqYear: 2024,
  pyqMonth: null,
  pyqNote: null,
  exam: { id: "e", name: "MPSC Group B & C Prelims" },
  subject: { id: "s", name: "History" },
  chapter: { id: "c", name: "Modern India" },
  subtopic: null,
  options: [
    { label: "A", text: "One", isCorrect: true, imageUrl: null },
    { label: "B", text: "Two", isCorrect: false, imageUrl: null },
  ],
  translations: { mr: { text: "कोणी लिहिले ?", context: null, options: { A: "एक", B: "दोन" } } },
  ...over,
});

describe("parseExportLang", () => {
  it("defaults to English for anything unrecognised, so old clients export exactly as before", () => {
    expect(parseExportLang(undefined)).toBe("en");
    expect(parseExportLang("fr")).toBe("en");
    expect(parseExportLang("mr")).toBe("mr");
    expect(parseExportLang("both")).toBe("both");
  });
});

describe("applyExportLanguage", () => {
  it("English returns the rows untouched", () => {
    const rows = [base()];
    expect(applyExportLanguage(rows, "en")).toBe(rows);
  });

  it("Marathi swaps the stem and every option, keeping the key", () => {
    const [q] = applyExportLanguage([base()], "mr");
    expect(q.text).toBe("कोणी लिहिले ?");
    expect(q.options.map((o) => [o.text, o.isCorrect])).toEqual([
      ["एक", true],
      ["दोन", false],
    ]);
  });

  it("both prints Marathi then English, stem and options alike", () => {
    const [q] = applyExportLanguage([base()], "both");
    expect(q.text).toBe("कोणी लिहिले ?\n\nWho wrote it ?");
    expect(q.options[0].text).toBe("एक / One");
  });

  it("both joins contexts only where each version has one", () => {
    const withCtx = base({
      context: "Passage",
      translations: { mr: { text: "प्रश्न", context: "उतारा", options: {} } },
    });
    expect(applyExportLanguage([withCtx], "both")[0].context).toBe("उतारा\n\nPassage");
  });

  it("an English-only question prints in English whatever was asked", () => {
    const en = base({ translations: undefined });
    expect(applyExportLanguage([en], "mr")[0].text).toBe("Who wrote it ?");
  });

  it("the answer key's solution follows the chosen language", () => {
    const q = base({
      solution: "Because.",
      translations: { mr: { text: "प्रश्न", context: null, solution: "कारण.", options: {} } },
    });
    expect(applyExportLanguage([q], "mr")[0].solution).toBe("कारण.");
    expect(applyExportLanguage([q], "both")[0].solution).toBe("कारण.\n\nBecause.");
    expect(applyExportLanguage([q], "en")[0].solution).toBe("Because.");
  });
});

/**
 * The PDF prints with the fonts bundled in src/lib/export/pdf/fonts. A language with no font
 * there would print as empty boxes, so englishOnlyFor names it and the PDF prints that
 * question in English. Telugu was such a language from 2026-12-09 until its font was bundled
 * (2026-12-10); now every print language has one.
 */
describe("a print language in the PDF", () => {
  const te = base({ translations: { te: { text: "ఎవరు రాశారు ?", context: null, options: { A: "ఒకటి", B: "రెండు" } } } });

  it("prints Telugu in a PDF as in Word", () => {
    expect(englishOnlyFor("pdf")).toEqual(["bn"]);
    expect(englishOnlyFor("docx")).toEqual([]);
    expect(applyExportLanguage([te], "both", englishOnlyFor("pdf"))[0].text).toBe("ఎవరు రాశారు ?\n\nWho wrote it ?");
  });

  it("prints a language named English-only in English", () => {
    expect(applyExportLanguage([te], "both", ["te"])[0].text).toBe("Who wrote it ?");
    expect(applyExportLanguage([base()], "mr", ["te"])[0].text).toBe("कोणी लिहिले ?");
  });
});


/**
 * Bengali (WBJEE, 2026-12-11) has no PDF font bundled yet, so a PDF prints a Bengali
 * question in English; the Word file keeps the Bengali.
 */
describe("Bengali in a download", () => {
  const bn = base({ translations: { bn: { text: "কে লিখেছেন ?", context: null, options: { A: "এক", B: "দুই" } } } });

  it("is printed in English in a PDF, and in Bengali in Word", () => {
    expect(applyExportLanguage([bn], "both", englishOnlyFor("pdf"))[0].text).toBe("Who wrote it ?");
    expect(applyExportLanguage([bn], "both", englishOnlyFor("docx"))[0].text).toBe("কে লিখেছেন ?\n\nWho wrote it ?");
  });
});
