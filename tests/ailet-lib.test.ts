import { describe, expect, it } from "vitest";
import { MOCK_YEARS, YEARS, marking, pyqMonth, pyqNote, pyqYear, sectionCounts, sourceFile, yearCfg } from "../scripts/ailet/config";
import { applyFixes, assembleYear, derivedIssues, forStorage, keyNoticeIssues, paperIssues, type AiletPaper, type DerivedEntry } from "../scripts/ailet/lib";

/**
 * AILET (NLU Delhi BA LLB) lane: NLU Delhi's own booklets 2018-2027, read from
 * the scan's OCR or the text layer, keyed from NLU's printed keys.
 */
describe("AILET config", () => {
  it("holds 2018 to 2027", () => {
    expect(YEARS).toEqual([2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027]);
  });

  it("names a paper by the month it was sat: AILET 2023 was sat in December 2022", () => {
    expect(sourceFile(2023)).toBe("AILET 2023 (sat Dec 2022)");
    expect(sourceFile(2027)).toBe("AILET 2027 (sat Dec 2026, Set A)");
    expect(pyqNote(2023)).toBe("AILET 2023");
    expect(pyqYear(2023)).toBe(2022);
    expect(pyqMonth(2023)).toBe("December");
    expect(pyqMonth(2018)).toBe("May");
  });

  it("counts each section from its printed runs, 2023's interleaved English and Logical Reasoning included", () => {
    expect(sectionCounts(2023)).toEqual({ English: 50, "Logical Reasoning": 70, "Current Affairs and General Knowledge": 30 });
    expect(sectionCounts(2018)).toEqual({ English: 35, "Current Affairs and General Knowledge": 35, "Legal Aptitude": 35, "Logical Reasoning": 35, Mathematics: 10 });
    expect(sectionCounts(2026)).toEqual({ English: 50, "Current Affairs and General Knowledge": 30, "Logical Reasoning": 70 });
  });

  it("marks every year +1 / -0.25 at its printed duration", () => {
    for (const y of YEARS) expect(marking(y)).toEqual({ correct: 1, wrong: -0.25 });
    expect(yearCfg(2018).minutes).toBe(90);
    expect(yearCfg(2024).minutes).toBe(120);
  });

  it("gives every year a mock except 2020, whose file lacks four pages", () => {
    expect(MOCK_YEARS).toEqual([2018, 2019, 2021, 2022, 2023, 2024, 2025, 2026, 2027]);
    expect(yearCfg(2020).absent?.length).toBe(25);
  });
});

const paper = (rows: AiletPaper["rows"], passages: AiletPaper["passages"] = []): AiletPaper => ({ year: 2026, passages, instructions: [], rows });
const row = (ref: string, section: string, options = ["w", "x", "y", "z"], passage: string | null = null) => ({ ref, section, page: 1, pages: [1], y: 0, passage, text: `Question ${ref}?`, options });

describe("applyFixes", () => {
  const base = paper([row("1", "English", ["toid", "b", "", "d"])], [{ id: "P01", page: 1, y: 0, lastPage: 1, y1: 0, refs: [1, 1], text: "The quick brovvn fox." }]);

  it("replaces a find that occurs exactly once", () => {
    const out = applyFixes(base, [{ target: "Q1", field: "A", find: "toid", replace: "told", why: "OCR" }]);
    expect(out.rows[0].options[0]).toBe("told");
    expect(base.rows[0].options[0]).toBe("toid");
  });

  it("sets a whole field, which is how an option OCR lost is filled", () => {
    const out = applyFixes(base, [{ target: "Q1", field: "C", set: "II, IV", why: "OCR dropped option (c)" }]);
    expect(out.rows[0].options[2]).toBe("II, IV");
  });

  it("fixes a passage", () => {
    const out = applyFixes(base, [{ target: "P01", find: "brovvn", replace: "brown", why: "OCR" }]);
    expect(out.passages[0].text).toBe("The quick brown fox.");
  });

  it("refuses a find that does not occur exactly once", () => {
    expect(() => applyFixes(base, [{ target: "Q1", find: "nothing here", replace: "x", why: "" }])).toThrow(/occurs 0 times/);
    expect(() => applyFixes(base, [{ target: "Q9", find: "a", replace: "b", why: "" }])).toThrow(/no question Q9/);
  });
});

describe("paperIssues", () => {
  const sections: [string, number, number][] = [["English", 1, 2], ["Logical Reasoning", 3, 3]];

  it("passes a whole paper whose rows run in order inside their sections", () => {
    expect(paperIssues(paper([row("1", "English"), row("2", "English"), row("3", "Logical Reasoning")]), sections)).toEqual([]);
  });

  it("names an empty or repeated option, a misplaced section and a gap", () => {
    const issues = paperIssues(paper([row("1", "English", ["a", "", "c", "d"]), row("3", "English", ["a", "a", "c", "d"])]), sections);
    expect(issues.join("\n")).toMatch(/Q1: empty option/);
    expect(issues.join("\n")).toMatch(/Q3: section English/);
    expect(issues.join("\n")).toMatch(/duplicate option/);
    expect(issues.join("\n")).toMatch(/expected 1\.\.3/);
  });

  it("skips the questions a year's file lacks", () => {
    expect(paperIssues(paper([row("1", "English"), row("3", "Logical Reasoning")]), sections, [2])).toEqual([]);
  });
});

describe("keyNoticeIssues", () => {
  it("checks the key table against the questions NLU dropped", () => {
    expect(keyNoticeIssues({ "1": "A", "2": "W" }, { withdrawn: ["2"], source: "" })).toEqual([]);
    expect(keyNoticeIssues({ "1": "A", "2": "B" }, { withdrawn: ["2"], source: "" })[0]).toMatch(/Q2/);
  });
});

const d = (ref: string, label: string, extra: Partial<DerivedEntry> = {}): DerivedEntry => ({
  ref,
  label,
  working: `Working for ${ref}, so the answer is option (${label}).`,
  difficulty: "Easy",
  confidence: "HIGH",
  chapter: "Reading Comprehension",
  subtopic: "Inference and detail",
  ...extra,
});

describe("derivedIssues", () => {
  it("refuses a chapter or subtopic outside the taxonomy", () => {
    const p = paper([row("1", "English")]);
    expect(derivedIssues(p, [d("1", "A")])).toEqual([]);
    expect(derivedIssues(p, [d("1", "A", { chapter: "Legal Knowledge" })])[0]).toMatch(/not a English chapter/);
  });
});

describe("assembleYear", () => {
  const p = paper([row("1", "English", ["w", "x", "y", "z"], "P01"), row("2", "English"), row("3", "English"), row("4", "English")], [
    { id: "P01", page: 1, y: 0, lastPage: 1, y1: 0, refs: [1, 1], text: "A passage." },
  ]);

  it("takes NLU's key where the solve agrees, with the passage as context", () => {
    const { rows, issues } = assembleYear({ paper: p, key: { "1": "B", "2": "A", "3": "C", "4": "D" }, derived: [d("1", "B"), d("2", "A"), d("3", "C"), d("4", "D")] });
    expect(issues).toEqual([]);
    expect(rows[0]).toMatchObject({ answer: "B", context: "A passage.", subject: "English" });
    expect(rows[0].options.filter((o) => o.isCorrect).map((o) => o.label)).toEqual(["B"]);
  });

  it("refuses an unread disagreement, keeps the key when a person rewrites the solution, and needs a notice to correct it", () => {
    const key = { "1": "B", "2": "A", "3": "C", "4": "D" };
    const derived = [d("1", "C"), d("2", "B"), d("3", "A"), d("4", "D")];
    const { rows, issues } = assembleYear({
      paper: p,
      key,
      derived,
      adjudications: [
        { ref: "2", solution: "The key's reading: option (A)." },
        { ref: "3", correctKey: "A" },
      ],
    });
    expect(issues.join("\n")).toMatch(/Q1: solver C and NLU's key B disagree/);
    expect(issues.join("\n")).toMatch(/Q3: correcting NLU's key/);
    expect(rows.find((r) => r.ref === "2")?.answer).toBe("A");
  });

  it("graces a dropped question with a notice and keeps the solver's answer", () => {
    const { rows, issues } = assembleYear({ paper: p, key: { "1": "B", "2": "W", "3": "C", "4": "D" }, derived: [d("1", "B"), d("2", "D"), d("3", "C"), d("4", "D")] });
    expect(issues).toEqual([]);
    const r2 = rows.find((r) => r.ref === "2")!;
    expect(r2.grace).toBe(true);
    expect(r2.answer).toBe("D");
    expect(r2.solution).toMatch(/^\*\*Note:\*\* NLU Delhi dropped this question/);
  });

  it("graces a question with two accepted answers, keeping one of them", () => {
    const { rows } = assembleYear({ paper: p, key: { "1": "B", "2": "B/C", "3": "C", "4": "D" }, derived: [d("1", "B"), d("2", "C"), d("3", "C"), d("4", "D")] });
    const r2 = rows.find((r) => r.ref === "2")!;
    expect(r2).toMatchObject({ answer: "C", grace: true });
    expect(r2.solution).toMatch(/accepted both \(B\) and \(C\)/);
  });
});

describe("forStorage", () => {
  it("escapes money dollars in every long-form field and option, leaving maths and the hash's text alone", () => {
    const row = {
      ref: "37", subject: "Current Affairs and General Knowledge", chapter: "c", subtopic: "s", difficulty: "Easy" as const,
      context: "a $300 fine and a $2,000 GPU", text: "worth US $ 900 billion?", solution: "So \\(x = 2\\) and \\$5 stays. So the answer is option (A).",
      answer: "A" as const, options: [{ label: "A" as const, text: "US $ 900 billion", isCorrect: true }],
    };
    const out = forStorage(row);
    expect(out.context).toBe("a \\$300 fine and a \\$2,000 GPU");
    expect(out.text).toBe("worth US \\$ 900 billion?");
    expect(out.solution).toBe(row.solution);
    expect(out.options[0].text).toBe("US \\$ 900 billion");
    expect(row.text).toBe("worth US $ 900 billion?");
  });
});
