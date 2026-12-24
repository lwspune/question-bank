/**
 * A superscript or subscript with nothing in front of it must not leave an
 * EMPTY base in the Word/PowerPoint math.
 *
 * Why this test exists: stored text like `m/s\(^2\)`, `X\(_2\)`, `\(^{14}_{6}C\)`
 * or `\({}^{4}C_{3}\)` is valid LaTeX (the site renders it), but temml →
 * mml2omml turns the missing base into `<m:e/>`, and Word draws an empty base
 * as a dotted placeholder box on screen and a gap in print ("m/s □²"). A
 * teacher's downloaded paper showed it on 2026-12-23. On 2026-12-24 the bank
 * held 12,648 such script zones in 4,010 public questions across 74 exams,
 * about 1,700 of them prescripts (isotopes, nCr) that no source edit can avoid,
 * so the fix belongs in the converter: the empty base gets a zero-width space.
 * Checked in real Word on 2026-12-24: "m/s²", "X₂", "¹⁴₆C" print tight.
 */
import { describe, it, expect } from "vitest";
import JSZip from "jszip";
import { latexToOmml, textWithMathToOmmlSegments } from "@/lib/export/ommlBuilder";
import { buildAnswerKey, buildQuestionPaper } from "@/lib/export/docxBuilder";
import { buildQuestionSlides } from "@/lib/export/pptxBuilder";
import type { QuestionRow } from "@/lib/questions/query";

const ZWSP = "\u200B";
const EMPTY_BASE = /<m:e\s*\/>|<m:e>\s*<\/m:e>/;

describe("latexToOmml: a script with no base", () => {
  it.each([
    ["^2", "sSup"],
    ["^{-1}", "sSup"],
    ["_2", "sSub"],
    ["^{14}_{6}C", "sSubSup"],
    ["{}^{4}C_{3}", "sSup"],
    ["^{14}C", "sSup"],
  ])("%s keeps its %s but no empty base", (latex, element) => {
    const omml = latexToOmml(latex);
    expect(omml).not.toBeNull();
    expect(omml!).toContain(`<m:${element}>`);
    expect(omml!).not.toMatch(EMPTY_BASE);
    expect(omml!).toContain(`<m:e><m:r><m:t>${ZWSP}</m:t></m:r></m:e>`);
  });

  it("keeps the script itself: ^{-1} still carries -1 in its superscript", () => {
    const omml = latexToOmml("^{-1}")!;
    expect(omml).toMatch(/<m:sup>.*1.*<\/m:sup>/);
  });

  it("leaves a script that HAS a base untouched (x^2, \\text{m/s}^2)", () => {
    for (const latex of ["x^2", "\\text{m/s}^2", "10^{-19}", "a_n"]) {
      const omml = latexToOmml(latex)!;
      expect(omml).not.toContain(ZWSP);
    }
  });

  it("does not add a zero-width space to math with no scripts", () => {
    expect(latexToOmml("\\frac{1}{2}")!).not.toContain(ZWSP);
  });
});

describe("textWithMathToOmmlSegments: the shared path for Word and slides", () => {
  it("fills the base of m/s\\(^2\\)", () => {
    const math = textWithMathToOmmlSegments("g = 9.8 m/s\\(^2\\)").filter((s) => s.type === "math");
    expect(math).toHaveLength(1);
    const omml = (math[0] as { content: string }).content;
    expect(omml).toContain("<m:sSup>");
    expect(omml).not.toMatch(EMPTY_BASE);
  });
});

const base = {
  context: null,
  difficulty: "EASY" as const,
  imageUrl: null,
  solutionImageUrl: null,
  setId: null,
  exam: { id: "e", name: "MHT-CET" },
  subject: { id: "s", name: "Physics" },
  chapter: { id: "c", name: "Electrostatics" },
  subtopic: null,
  questionNumber: null,
  pyqYear: null,
  pyqMonth: null,
  pyqNote: null,
};

const Q: QuestionRow = {
  ...base,
  id: "q1",
  text: "The mass of the particle is \\(g = 9.8\\) m/s\\(^2\\), for the ion X\\(_2\\).",
  solution: "Use \\(^{14}_{6}C\\) and \\({}^{4}C_{3} = 4\\).",
  options: [
    { label: "A" as const, text: "\\(2 \\times 10^{-16}\\) kg", isCorrect: true, imageUrl: null },
    { label: "B" as const, text: "8.3 J K\\(^{-1}\\)", isCorrect: false, imageUrl: null },
    { label: "C" as const, text: "Na\\(^+\\)", isCorrect: false, imageUrl: null },
    { label: "D" as const, text: "4", isCorrect: false, imageUrl: null },
  ],
};

async function partsXml(buf: Buffer, match: RegExp): Promise<string> {
  const zip = await JSZip.loadAsync(buf);
  const names = Object.keys(zip.files).filter((n) => match.test(n));
  expect(names.length).toBeGreaterThan(0);
  const xml = await Promise.all(names.map((n) => zip.file(n)!.async("string")));
  return xml.join("\n");
}

describe("downloaded files carry no empty math base", () => {
  it("question paper (Word)", async () => {
    const xml = await partsXml(await buildQuestionPaper({ title: "T", questions: [Q] }), /^word\/document\.xml$/);
    expect(xml).toContain("<m:sSup>");
    expect(xml).not.toMatch(EMPTY_BASE);
  });

  it("answer key with solutions (Word)", async () => {
    const xml = await partsXml(
      await buildAnswerKey({ title: "T", questions: [Q], includeSolutions: true }),
      /^word\/document\.xml$/
    );
    expect(xml).toContain("<m:sSubSup>");
    expect(xml).not.toMatch(EMPTY_BASE);
  });

  it("slides (PowerPoint)", async () => {
    const xml = await partsXml(await buildQuestionSlides({ title: "T", questions: [Q] }), /^ppt\/slides\/slide\d+\.xml$/);
    expect(xml).toContain("sSup");
    expect(xml).not.toMatch(EMPTY_BASE);
  });
});
