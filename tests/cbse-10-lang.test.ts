/** CBSE Class 10 language papers lane (scripts/cbse-10-lang): pure core. */
import { describe, it, expect } from "vitest";
import { resolveCopies, langManifest, checkPaper, type LangPaperFile, type LangRow } from "../scripts/cbse-10-lang/lib";
import { CATALOG, parseId, specFor } from "../scripts/cbse-10-lang/config";

const row = (ref: string, marks: number, extra: Partial<LangRow> = {}): LangRow => ({
  ref,
  marks,
  format: "subjective",
  chapter: "Reading Comprehension",
  subtopic: "Descriptive and Factual Passages",
  difficulty: "EASY",
  stem: `stem ${ref}`,
  solution: "An answer.",
  ...extra,
});
const paper = (code: string, year: number, questions: LangPaperFile["questions"]): LangPaperFile => ({ paper: code, year, questions });

/** A full 2025-shaped paper: 11 questions, 80 marks. */
function full(): LangRow[] {
  const out: LangRow[] = [];
  const many = (q: string, n: number, marks: number[]) => {
    for (let i = 1; i <= n; i++) out.push(row(`${q}(${"i ii iii iv v vi vii viii ix x xi xii".split(" ")[i - 1]})`, marks[i - 1] ?? marks[0]));
  };
  many("Q1", 8, [1, 1, 2, 1, 2, 1, 1, 1]);
  many("Q2", 9, [2, 1, 1, 1, 1, 1, 1, 1, 1]);
  many("Q3", 12, [1]);
  for (const q of ["Q4", "Q5"]) for (const s of ["a", "b"]) out.push(row(`${q}(${s})`, 5));
  for (const q of ["Q6", "Q7"]) for (const s of ["a", "b"]) many(`${q}(${s})`, 4, [1, 1, 2, 1]);
  many("Q8", 5, [3]);
  many("Q9", 3, [3]);
  for (const q of ["Q10", "Q11"]) for (const s of ["a", "b"]) out.push(row(`${q}(${s})`, 6));
  return out;
}

describe("parseId", () => {
  it("reads the language, series and set off the paper code", () => {
    expect(parseId("2025-2-1-3")).toMatchObject({ year: 2025, code: "2/1/3", lang: "english", leader: "2025-2-1-1", set: 3 });
    expect(parseId("2024-3-5-1")).toMatchObject({ lang: "hindi-a", set: 1 });
    expect(parseId("2023-4-1-2")).toMatchObject({ lang: "hindi-b" });
    expect(() => parseId("2025-30-1-1")).toThrow(/not a CBSE 10 language paper/);
  });
});

describe("resolveCopies", () => {
  const lead = paper("2/1/1", 2025, [row("Q3(i)", 1, { stem: "shared" }), row("Q3(ii)", 1, { setLabel: "2025-2-1-1-P1" })]);
  const read = (id: string) => {
    if (id !== "2025-2-1-1") throw new Error(`no ${id}`);
    return lead;
  };
  it("takes the leader's row whole under this paper's own number", () => {
    const f = paper("2/1/2", 2025, [{ ref: "Q3(iv)", copyOf: "2025-2-1-1#Q3(i)" }, row("Q3(v)", 1)]);
    const out = resolveCopies(f, read);
    expect(out.questions[0]).toMatchObject({ ref: "Q3(iv)", stem: "shared", marks: 1 });
    expect(out.questions[0]).not.toHaveProperty("copyOf");
    expect(out.questions[1].stem).toBe("stem Q3(v)");
  });
  it("puts a new question on the leader's passage under the leader's own set label", () => {
    const shared = { context: "Read the passage.", setLabel: "2025-2-1-1-P1" };
    const lead = paper("2/1/1", 2025, [{ ...row("Q1(i)", 1), ...shared }]);
    const f = paper("2/1/2", 2025, [
      { ...row("Q1(i)", 1), ...shared, setLabel: "2025-2-1-2-P1" },
      { ref: "Q1(ii)", copyOf: "2025-2-1-1#Q1(i)" },
    ]);
    expect(resolveCopies(f, () => lead).questions.map((q) => q.setLabel)).toEqual(["2025-2-1-1-P1", "2025-2-1-1-P1"]);
  });
  it("refuses a copy of a question the leader does not print", () => {
    const f = paper("2/1/2", 2025, [{ ref: "Q3(iv)", copyOf: "2025-2-1-1#Q9(i)" }]);
    expect(() => resolveCopies(f, read)).toThrow(/2025-2-1-1 has no Q9\(i\)/);
  });
  it("refuses a copy that also rewrites the text", () => {
    const f = paper("2/1/2", 2025, [{ ref: "Q3(iv)", copyOf: "2025-2-1-1#Q3(i)", stem: "changed" } as never]);
    expect(() => resolveCopies(f, read)).toThrow(/only ref, marks/);
  });
});

describe("langManifest", () => {
  const hash = (q: { ref: string }) => `h-${q.ref}`;
  it("adds a whole 80-mark paper up, any N of M and OR sides counted once", () => {
    const r = langManifest(paper("2/1/1", 2025, full()) as never, "CBSE Class 10 English", hash as never);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest).toMatchObject({ slug: "2025-2-1-1", groupSlug: "2025-2-1", setNumber: 1, totalMarks: 80, durationMinutes: 180, title: "CBSE Class 10 English 2025 (2/1/1)" });
    expect(r.manifest.sections.map((s) => s.key)).toEqual(["A", "B", "C"]);
  });
  it("refuses a paper with a dropped question", () => {
    const rows = full().filter((q) => q.ref !== "Q1(iii)");
    const r = langManifest(paper("2/1/1", 2025, rows) as never, "x", hash as never);
    expect(r.ok).toBe(false);
  });
});

describe("checkPaper", () => {
  it("passes a clean paper", () => {
    expect(checkPaper(paper("2/1/1", 2025, full()) as never, CATALOG.english)).toEqual([]);
  });
  it("names an unknown chapter, a dash, a method note and a bad MCQ ending", () => {
    const rows = full();
    rows[0] = row("Q1(i)", 1, { chapter: "Readng" });
    rows[1] = row("Q1(ii)", 1, { solution: "It is warm — and wet." });
    rows[2] = row("Q1(iii)", 2, { solution: "As per the marking scheme, two points." });
    rows[3] = row("Q1(iv)", 1, { format: "mcq", options: ["A", "B", "C", "D"].map((label) => ({ label, text: label })), answer: "B", solution: "Because." });
    const issues = checkPaper(paper("2/1/1", 2025, rows) as never, CATALOG.english).join("\n");
    expect(issues).toMatch(/Q1\(i\): unknown chapter/);
    expect(issues).toMatch(/Q1\(ii\): .*dash/);
    expect(issues).toMatch(/Q1\(iii\): .*marking scheme/);
    expect(issues).toMatch(/Q1\(iv\): .*This is option \(B\)/);
  });
});

describe("specFor", () => {
  it("knows every English year and refuses one nobody read", () => {
    for (const y of [2022, 2023, 2024, 2025, 2026]) expect(specFor("english", y).maxMarks).toBe(y === 2022 ? 40 : 80);
    expect(() => specFor("hindi-a", 2027)).toThrow(/not read/);
  });
});

describe("Hindi papers add up to their printed totals", () => {
  const HINDI = ["क", "ख", "ग", "घ", "ङ", "च"];
  const ROMAN = ["i", "ii", "iii", "iv", "v", "vi"];
  const q = (ref: string, n: number, marks: number, names = ROMAN) => names.slice(0, n).map((x) => row(`${ref}(${x})`, marks));
  const passage = (ref: string) => [1, 1, 1, 2, 2].map((m, i) => row(`${ref}(${ROMAN[i]})`, m));
  const pair = (n: number) => ["i", "ii"].flatMap((r) => q(`Q${n}(${r})`, 2, 2.5, HINDI));
  const objective = (q2: ReturnType<typeof q>, idioms: number) => [
    ...q("Q1", 5, 1), ...q2, ...q("Q3", 5, 1), ...q("Q4", 5, 1), ...q("Q5", 5, 1), ...q("Q6", idioms, 1),
    ...q("Q7", 5, 1), ...q("Q8", 2, 1), ...q("Q9", 5, 1), ...q("Q10", 2, 1),
  ];
  const writtenA = [...q("Q11", 4, 2, HINDI), ...q("Q12", 4, 2, HINDI), ...q("Q13", 3, 4, HINDI), ...q("Q14", 3, 6, HINDI), ...q("Q15", 2, 5, HINDI), ...q("Q16", 2, 5, HINDI), ...q("Q17", 2, 4, HINDI)];
  const four = [...passage("Q1"), ...passage("Q2"), ...[3, 4, 5, 6].flatMap((n) => q(`Q${n}`, 5, 1, HINDI)), ...q("Q7", 5, 1), ...q("Q8", 4, 2, HINDI), ...q("Q9", 5, 1), ...q("Q10", 4, 2, HINDI)];
  const PAPERS: [string, string, number, number, ReturnType<typeof q>][] = [
    ["A 2022", "3/1/1", 2022, 40, [...q("Q1", 4, 2, HINDI), ...q("Q2", 4, 2, HINDI), ...q("Q3", 3, 3, HINDI), ...q("Q4", 3, 5, HINDI), ...q("Q5", 2, 5, HINDI), ...pair(6), ...pair(7)]],
    ["A 2023, a choice of two poems", "3/4/1", 2023, 80, [...objective([...q("Q2(एक)", 5, 1), ...q("Q2(दो)", 5, 1)], 5), ...writtenA]],
    ["A 2023, the poems printed first", "3/1/2", 2023, 80, [...q("Q1(एक)", 5, 1), ...q("Q1(दो)", 5, 1), ...objective(q("Q2", 5, 1), 5).slice(5), ...writtenA]],
    ["A 2024", "3/1/1", 2024, 80, [...objective(q("Q2", 5, 1), 5), ...writtenA]],
    ["A 2025", "3/1/1", 2025, 80, [...four, ...q("Q11", 3, 4, HINDI), ...q("Q12", 3, 6, HINDI), ...q("Q13", 2, 5, HINDI), ...q("Q14", 2, 5, HINDI), ...q("Q15", 2, 4, HINDI)]],
    ["A 2024, the 4-mark choice printed at Q14", "3/1/2", 2024, 80, [...objective(q("Q2", 5, 1), 5), ...q("Q11", 4, 2, HINDI), ...q("Q12", 4, 2, HINDI), ...q("Q13", 3, 4, HINDI), ...q("Q14", 2, 4, HINDI), ...q("Q15", 2, 5, HINDI), ...q("Q16", 2, 5, HINDI), ...q("Q17", 3, 6, HINDI)]],
    ["A 2025, printed in another order", "3/4/2", 2025, 80, [...passage("Q1"), ...passage("Q2"), ...[3, 4, 5, 6].flatMap((n) => q(`Q${n}`, 5, 1, HINDI)), ...q("Q7", 5, 1), ...q("Q8", 5, 1), ...q("Q9", 4, 2, HINDI), ...q("Q10", 3, 4, HINDI), ...q("Q11", 4, 2, HINDI), ...q("Q12", 2, 5), ...q("Q13", 2, 5), ...q("Q14", 3, 6), ...q("Q15", 2, 4)]],
    ["A 2022, the half-question pairs printed first", "3/2/2", 2022, 40, [...q("Q1", 4, 2, HINDI), ...q("Q2", 3, 3, HINDI), ...q("Q3", 4, 2, HINDI), ...pair(4), ...pair(5), ...q("Q6", 3, 5, HINDI), ...q("Q7", 2, 5, HINDI)]],
    ["B 2022", "4/1/1", 2022, 40, [...q("Q1", 3, 2, HINDI), ...q("Q2", 2, 4, HINDI), ...q("Q3", 3, 3, HINDI), ...q("Q4", 3, 6, HINDI), ...q("Q5", 2, 5, HINDI), ...pair(6), ...pair(7), ...q("Q8", 2, 5, HINDI)]],
    ["B 2023, six idioms", "4/4/1", 2023, 80, [...objective(q("Q2", 5, 1), 6), ...[11, 12, 13].flatMap((n) => q(`Q${n}`, 3, 3)), ...q("Q14", 3, 5, HINDI), ...q("Q15", 2, 5, HINDI), ...q("Q16", 2, 4, HINDI), ...q("Q17", 2, 3, HINDI), ...q("Q18", 2, 5, HINDI)]],
    ["B 2023, the 3-mark questions printed last", "4/5/2", 2023, 80, [...objective(q("Q2", 5, 1), 5), ...q("Q11", 3, 5, HINDI), ...q("Q12", 2, 5, HINDI), ...q("Q13", 2, 4, HINDI), ...q("Q14", 2, 3, HINDI), ...q("Q15", 2, 5, HINDI), ...[16, 17, 18].flatMap((n) => q(`Q${n}`, 3, 3, HINDI))]],
    ["B 2025", "4/1/1", 2025, 80, [...four, ...q("Q11", 3, 3, HINDI), ...q("Q12", 3, 5, HINDI), ...q("Q13", 2, 5, HINDI), ...q("Q14", 2, 4, HINDI), ...q("Q15", 2, 3, HINDI), ...q("Q16", 2, 5, HINDI)]],
  ];
  it.each(PAPERS)("%s", (_name, code, year, total, rows) => {
    const r = langManifest(paper(code, year, rows) as never, "x", ((x: { ref: string }) => x.ref) as never);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(total);
  });
});

describe("a pair of half-questions printed at another number", () => {
  it("stays two compulsory halves, never one 5-mark choice", () => {
    const h = (n: number, k: number, m: number) => Array.from({ length: k }, (_, i) => row(`Q${n}(${"कखगघ"[i]})`, m));
    const halves = (n: number) => ["i", "ii"].flatMap((r) => ["क", "ख"].map((l) => row(`Q${n}(${r})(${l})`, 2.5)));
    const rows = [...h(1, 4, 2), ...h(2, 4, 2), ...h(3, 3, 3), ...halves(4), ...halves(5), ...h(6, 2, 5), ...h(7, 3, 5)];
    const r = langManifest(paper("3/2/3", 2022, rows) as never, "x", ((x: { ref: string }) => x.ref) as never);
    if (!r.ok) throw new Error(r.reason);
    const at = (n: string) => JSON.stringify(r.manifest).includes(`"${n}"`);
    expect(at("Q4(ii)(क)")).toBe(true);
    expect(r.manifest.totalMarks).toBe(40);
  });
});

describe("a question CBSE gave to everyone", () => {
  const mcq = { format: "mcq" as const, options: ["A", "B", "C", "D"].map((label) => ({ label, text: label })), _noCorrectOption: true as const };
  it("passes with no answer, and may not call an option right", () => {
    const rows = full();
    rows[3] = row("Q1(iv)", 1, { ...mcq, solution: "None of the four choices fits the passage." });
    expect(checkPaper(paper("2/1/1", 2025, rows) as never, CATALOG.english)).toEqual([]);
    rows[3] = row("Q1(iv)", 1, { ...mcq, answer: "A", solution: "x\n\nThis is option (A) A." });
    expect(checkPaper(paper("2/1/1", 2025, rows) as never, CATALOG.english).join("\n")).toMatch(/must have no answer[\s\S]*names an option/);
  });
});
