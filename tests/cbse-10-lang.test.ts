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
    expect(() => specFor("english", 2027)).toThrow(/not read/);
  });
});
