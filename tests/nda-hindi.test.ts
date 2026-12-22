import { describe, it, expect } from "vitest";
import { checkMarathiPaper, type MarathiQuestion } from "../scripts/mh-ssc-10/marathi";
import type { PaperQuestion } from "../scripts/mh-ssc-10/lib";
import { parseSolutionDraft, toEnglishPaper, requireSitting, HINDI_PAPERS } from "../scripts/nda-hindi/lib";

const en = (over: Partial<PaperQuestion> = {}): PaperQuestion => ({
  ref: "17",
  format: "mcq",
  chapter: "",
  subtopic: "",
  difficulty: "",
  stem: "How many sides are there in a polygon which has 20 diagonals?",
  options: [
    { label: "A", text: "\\(6\\)" },
    { label: "B", text: "\\(7\\)" },
    { label: "C", text: "\\(8\\)" },
    { label: "D", text: "\\(10\\)" },
  ],
  answer: "C",
  solution: "\\(\\frac{n(n-3)}{2} = 20\\), so \\(n=8\\).",
  ...over,
});

const hi = (over: Partial<MarathiQuestion> = {}): MarathiQuestion => ({
  ref: "17",
  stem: "उस बहुभुज में कितनी भुजाएँ हैं जिसके 20 विकर्ण हैं?",
  options: [
    { label: "A", text: "\\(6\\)" },
    { label: "B", text: "\\(7\\)" },
    { label: "C", text: "\\(8\\)" },
    { label: "D", text: "\\(10\\)" },
  ],
  solution: "\\(\\frac{n(n-3)}{2} = 20\\), अतः \\(n=8\\)।\n\nसही विकल्प: C।",
  ...over,
});

const errors = (f: ReturnType<typeof checkMarathiPaper>) => f.filter((x) => x.level === "error").map((x) => x.reason);

describe("checkMarathiPaper with the Hindi key line", () => {
  it("accepts a Hindi solution ending 'सही विकल्प: X।' that names the key", () => {
    expect(errors(checkMarathiPaper([en()], [hi()], { requireSolution: true, keyLine: "hi" }))).toEqual([]);
  });

  it("accepts a Latin full stop or none after the letter", () => {
    for (const end of ["सही विकल्प: C.", "सही विकल्प: C"]) {
      const q = hi({ solution: `\\(n=8\\) है।\n\n${end}` });
      expect(errors(checkMarathiPaper([en()], [q], { requireSolution: true, keyLine: "hi" }))).toEqual([]);
    }
  });

  it("refuses a Hindi solution that names a letter other than the key", () => {
    const q = hi({ solution: "\\(\\frac{n(n-3)}{2} = 20\\), अतः \\(n=8\\)।\n\nसही विकल्प: B।" });
    expect(errors(checkMarathiPaper([en()], [q], { requireSolution: true, keyLine: "hi" })).join()).toMatch(/names option B, the key is C/);
  });

  it("refuses a Hindi solution with no key line", () => {
    const q = hi({ solution: "\\(\\frac{n(n-3)}{2} = 20\\), अतः \\(n=8\\) है।" });
    expect(errors(checkMarathiPaper([en()], [q], { requireSolution: true, keyLine: "hi" })).join()).toMatch(/सही विकल्प/);
  });

  it("asks no key line of a question the exam body dropped (no key), and refuses one", () => {
    const dropped = en({ answer: undefined });
    const noLine = hi({ solution: "छपे चार विकल्पों में से कोई सही नहीं है।" });
    expect(errors(checkMarathiPaper([dropped], [noLine], { requireSolution: true, keyLine: "hi" }))).toEqual([]);
    expect(errors(checkMarathiPaper([dropped], [hi()], { requireSolution: true, keyLine: "hi" })).join()).toMatch(/no key/);
  });

  it("does not accept the Marathi line on a Hindi paper, nor the Hindi line by default", () => {
    const marathiEnd = hi({ solution: "\\(n=8\\) है।\n\nयोग्य पर्याय: C." });
    expect(errors(checkMarathiPaper([en()], [marathiEnd], { requireSolution: true, keyLine: "hi" }))).toHaveLength(1);
    expect(errors(checkMarathiPaper([en()], [hi()], { requireSolution: true }))).toHaveLength(1);
  });
});

describe("parseSolutionDraft", () => {
  it("reads one solution per block, keeping inner blank lines and backslashes", () => {
    const text = [
      "# 2025-1 maths",
      "Q 1",
      "solution: \\(T_k = 6k+2\\)।",
      "",
      "A: यह पंक्ति solution का भाग है।",
      "",
      "सही विकल्प: B।",
      "",
      "Q 2",
      "solution: \\(r=\\pm\\sqrt{2}\\)।",
      "सही विकल्प: B।",
    ].join("\n");
    expect(parseSolutionDraft(text)).toEqual([
      { ref: "1", solution: "\\(T_k = 6k+2\\)।\n\nA: यह पंक्ति solution का भाग है।\n\nसही विकल्प: B।" },
      { ref: "2", solution: "\\(r=\\pm\\sqrt{2}\\)।\nसही विकल्प: B।" },
    ]);
  });

  it("refuses a block with no solution and a block given twice", () => {
    expect(() => parseSolutionDraft("Q 1\n\nQ 2\nsolution: x")).toThrow(/Q 1: no solution/);
    expect(() => parseSolutionDraft("Q 1\nsolution: a\nQ 1\nsolution: b")).toThrow(/Q 1 given twice/);
  });

  it("refuses text before the first block", () => {
    expect(() => parseSolutionDraft("solution: a\nQ 1\nsolution: b")).toThrow(/before the first/);
  });
});

type Raw = Parameters<typeof toEnglishPaper>[0][number];
const raw = (n: string | null, over: Partial<Raw> = {}): Raw => ({
  id: `id-${n}`,
  question_number: n,
  text: `stem ${n}`,
  context: null,
  solution: `sol ${n}`,
  options: [
    { id: `${n}-b`, label: "B", text: "two", is_correct: true },
    { id: `${n}-a`, label: "A", text: "one", is_correct: false },
    { id: `${n}-c`, label: "C", text: "three", is_correct: false },
    { id: `${n}-d`, label: "D", text: "four", is_correct: false },
  ],
  ...over,
});

describe("toEnglishPaper", () => {
  it("orders rows by printed number and maps option labels to ids", () => {
    const rows = toEnglishPaper([raw("52"), raw("51"), raw("100")]);
    expect(rows.map((r) => r.paper.ref)).toEqual(["51", "52", "100"]);
    expect(rows[0].optionIds).toEqual({ A: "51-a", B: "51-b", C: "51-c", D: "51-d" });
    expect(rows[0].paper.answer).toBe("B");
    expect(rows[0].paper.options?.map((o) => o.label)).toEqual(["A", "B", "C", "D"]);
    expect(rows[0].questionId).toBe("id-51");
  });

  it("refuses a missing or repeated question number", () => {
    expect(() => toEnglishPaper([raw("1"), raw(null)])).toThrow(/no question number/);
    expect(() => toEnglishPaper([raw("1"), raw("1", { id: "other" })])).toThrow(/number 1 twice/);
  });
});

describe("sittings", () => {
  it("names the pilot sitting with both papers' Hindi pages", () => {
    const s = requireSitting("2025-1");
    expect(s.year).toBe(2025);
    expect(s.note).toBe("NDA 1");
    expect(s.papers.maths.hindiPages).toHaveLength(17);
    expect(s.papers.gat.hindiPages).toHaveLength(16);
    expect(s.papers.maths.hindiPages[0]).toBe(1);
    expect(s.papers.gat.hindiPages[0]).toBe(11);
  });

  it("knows which questions each paper prints in Hindi", () => {
    expect(HINDI_PAPERS.maths).toEqual({ first: 1, last: 120 });
    // GAT Part A (Q1-50) is English only
    expect(HINDI_PAPERS.gat).toEqual({ first: 51, last: 150 });
  });

  it("refuses an unknown sitting", () => {
    expect(() => requireSitting("1999-1")).toThrow(/unknown sitting/);
  });
});
