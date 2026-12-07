/**
 * V links the exact past paper a student asks for (owner, 2026-12-07). In 60
 * days 19 messages asked V for a whole paper ("HSC 2026 maths paper", "UP
 * board class 10 2026 set 1", "2026 March paper") and V linked that paper zero
 * times: it said "look on /question-papers", once "I couldn't find a 2026
 * Maths paper" while four were live. find_paper searches the published board
 * papers and the whole past-paper mocks and hands V each paper's own page.
 * Pure core src/lib/chat/paperSearch.ts.
 */
import { describe, it, expect, vi } from "vitest";
import {
  boardPaperEntries,
  mockPaperEntries,
  findPapers,
  formatPaperResult,
  findPaperTool,
  MAX_PAPER_HITS,
  type PaperEntry,
  type BoardPaperRow,
  type MockPaperRow,
  type PaperExamInfo,
} from "@/lib/chat/paperSearch";
import { buildSystemPrompt, NAV_FACTS } from "@/lib/chat/facts";

const EXAMS: Record<string, PaperExamInfo> = {
  "Maharashtra HSC Class 12": { slug: "mh-hsc-12", displayName: "MH HSC 12" },
  "Maharashtra State Board Class 10": { slug: "mh-ssc-10", displayName: "MH SSC 10" },
  "UP Board Class 10": { slug: "up-board-10", displayName: "UP Board Class 10" },
  "CBSE Class 12": { slug: "cbse-12", displayName: "CBSE Class 12" },
  "Homi Bhabha Class 6": { slug: "homi-bhabha-6", displayName: "Homi Bhabha Class 6" },
  "Homi Bhabha Class 9": { slug: "homi-bhabha-9", displayName: "Homi Bhabha Class 9" },
  NDA: { slug: "nda", displayName: "NDA" },
  "SSC CGL": { slug: "ssc-cgl", displayName: "SSC CGL" },
};
const examOf = (name: string) => EXAMS[name] ?? null;

const board = (
  examName: string,
  subjectName: string,
  year: number,
  groupSlug: string,
  extra: Partial<BoardPaperRow> = {}
): BoardPaperRow => ({
  examName,
  subjectName,
  year,
  groupSlug,
  sitting: null,
  setNumber: null,
  paperCode: null,
  ...extra,
});

const BOARD: BoardPaperRow[] = [
  board("Maharashtra HSC Class 12", "Mathematics", 2026, "2026-february", { sitting: "February", paperCode: "J-165" }),
  board("Maharashtra HSC Class 12", "Mathematics", 2026, "2026-june", { sitting: "June", paperCode: "J-276" }),
  board("Maharashtra HSC Class 12", "Mathematics", 2025, "2025-july", { sitting: "July" }),
  board("Maharashtra State Board Class 10", "Science and Technology I", 2026, "2026", { sitting: "March" }),
  board("Maharashtra State Board Class 10", "Science and Technology I", 2026, "2026-june", { sitting: "June", paperCode: "N 405" }),
  board("Maharashtra State Board Class 10", "Science and Technology II", 2026, "2026", { sitting: "March" }),
  board("UP Board Class 10", "Mathematics", 2026, "2026-822-gb", { paperCode: "822 (GB)" }),
  board("UP Board Class 10", "Mathematics", 2026, "2026-822-fx", { paperCode: "822 (FX)" }),
  board("CBSE Class 12", "Physics", 2024, "2024-55-2", { setNumber: 1, paperCode: "55/2/1" }),
  board("CBSE Class 12", "Physics", 2024, "2024-55-2", { setNumber: 2, paperCode: "55/2/2" }),
  board("CBSE Class 12", "Physics", 2024, "2024-55-2", { setNumber: 3, paperCode: "55/2/3" }),
  board("CBSE Class 12", "Physics", 2024, "2024-55-3", { setNumber: 1, paperCode: "55/3/1" }),
  // An exam the registry does not know: no page to link, so it is left out.
  board("Old Board", "Physics", 2020, "2020"),
];

const mock = (examName: string, slug: string, title: string, pyqYear: number | null, extra: Partial<MockPaperRow> = {}): MockPaperRow => ({
  examName,
  slug,
  title,
  pyqYear,
  pyqMonth: null,
  scope: "full",
  source: "pyq",
  ...extra,
});

const MOCKS: MockPaperRow[] = [
  mock("Homi Bhabha Class 6", "hb6-2025", "Homi Bhabha Class 6 2025 — Paper", 2025),
  mock("Homi Bhabha Class 9", "hb9-2025", "Homi Bhabha Class 9 2025 — Paper", 2025),
  mock("NDA", "nda-2022-apr-maths", "NDA 2022 (I) — Paper I — Mathematics", 2022, { pyqMonth: "Apr" }),
  mock("NDA", "nda-2022-apr-gat", "NDA 2022 (I) — Paper II — General Ability Test", 2022, { pyqMonth: "Apr" }),
  mock("NDA", "nda-2022-sep-maths", "NDA 2022 (II) — Paper I — Mathematics", 2022, { pyqMonth: "Sep" }),
  mock("SSC CGL", "ssc-cgl-2024-s1", "SSC CGL 2024 Tier I (Shift 1)", 2024),
  // Not whole past papers: a chapter test, a practice paper, an undated row.
  mock("NDA", "nda-chapter-maths-01", "NDA Sets — Chapter test", null, { scope: "sectional" }),
  mock("NDA", "nda-practice-1", "NDA Practice Paper 1", 2026, { source: "practice" }),
];

const ENTRIES: PaperEntry[] = [...boardPaperEntries(BOARD, examOf), ...mockPaperEntries(MOCKS, examOf)];
const paths = (r: ReturnType<typeof findPapers>) => (r.kind === "found" ? r.papers.map((p) => p.path) : []);

describe("boardPaperEntries", () => {
  it("makes one entry per paper page: a CBSE group's sets are tabs on one page", () => {
    const cbse = boardPaperEntries(BOARD, examOf).filter((e) => e.path.startsWith("/question-papers/cbse-12/"));
    expect(cbse.map((e) => e.path)).toEqual(["/question-papers/cbse-12/physics/2024-55-2", "/question-papers/cbse-12/physics/2024-55-3"]);
    expect(cbse[0].sets).toEqual([1, 2, 3]);
    expect(cbse[0].title).toBe("CBSE Class 12 Physics 2024 (55/2)");
  });

  it("names a board sitting by its month, and links the subject's own slug", () => {
    const sci = boardPaperEntries(BOARD, examOf).find((e) => e.path === "/question-papers/mh-ssc-10/science-and-technology-i/2026");
    expect(sci?.title).toBe("MH SSC 10 Science and Technology I, March 2026");
    expect(sci?.kind).toBe("board");
  });

  it("leaves out a paper whose exam has no page", () => {
    expect(boardPaperEntries(BOARD, examOf).some((e) => e.title.includes("Old Board"))).toBe(false);
  });
});

describe("mockPaperEntries", () => {
  it("keeps only whole past papers, linked to their timed test, with no long dash in the name", () => {
    const m = mockPaperEntries(MOCKS, examOf);
    expect(m.map((e) => e.path)).toEqual([
      "/mock/hb6-2025",
      "/mock/hb9-2025",
      "/mock/nda-2022-apr-maths",
      "/mock/nda-2022-apr-gat",
      "/mock/nda-2022-sep-maths",
      "/mock/ssc-cgl-2024-s1",
    ]);
    expect(m.find((e) => e.path === "/mock/nda-2022-apr-maths")?.title).toBe("NDA 2022 (I), Paper I, Mathematics");
    expect(m.every((e) => e.kind === "mock")).toBe(true);
  });
});

describe("findPapers", () => {
  it("finds a board's papers by exam, subject and year, newest sitting first", () => {
    const r = findPapers(ENTRIES, { exam: "HSC 12", subject: "maths", year: 2026 });
    expect(paths(r)).toEqual(["/question-papers/mh-hsc-12/mathematics/2026-june", "/question-papers/mh-hsc-12/mathematics/2026-february"]);
  });

  it("a month with no sitting that year still shows that year's papers, and says so", () => {
    const r = findPapers(ENTRIES, { exam: "HSC 12", subject: "maths", year: 2026, month: "March" });
    expect(paths(r)).toHaveLength(2);
    expect(r.kind === "found" && r.note).toMatch(/no March/i);
  });

  it("a month that matches narrows to that sitting, and 'science 1' is not Science and Technology II", () => {
    const r = findPapers(ENTRIES, { exam: "SSC 10", subject: "science 1", year: 2026, month: "march" });
    expect(paths(r)).toEqual(["/question-papers/mh-ssc-10/science-and-technology-i/2026"]);
  });

  it("reads an exam the way students type it ('ssc board std 10th') without matching SSC CGL", () => {
    const r = findPapers(ENTRIES, { exam: "ssc board std 10th", subject: "science 2" });
    expect(paths(r)).toEqual(["/question-papers/mh-ssc-10/science-and-technology-ii/2026"]);
  });

  it("finds a CBSE paper by its set", () => {
    const r = findPapers(ENTRIES, { exam: "CBSE 12", subject: "physics", year: 2024, set: 2 });
    expect(paths(r)).toEqual(["/question-papers/cbse-12/physics/2024-55-2"]);
  });

  it("a board that prints no set numbers keeps its papers and says so", () => {
    const r = findPapers(ENTRIES, { exam: "UP board class 10", subject: "maths", year: 2026, set: 1 });
    expect(paths(r)).toHaveLength(2);
    expect(r.kind === "found" && r.note).toMatch(/set/i);
  });

  it("finds a competitive exam's paper among the mocks, by month", () => {
    const r = findPapers(ENTRIES, { exam: "NDA", subject: "maths", year: 2022, month: "april" });
    expect(paths(r)).toEqual(["/mock/nda-2022-apr-maths"]);
  });

  it("asks which exam when the papers found are in several", () => {
    const r = findPapers(ENTRIES, { exam: "Homi Bhabha", year: 2025 });
    expect(r.kind).toBe("askExam");
    expect(r.kind === "askExam" && r.exams).toEqual(["Homi Bhabha Class 6", "Homi Bhabha Class 9"]);
  });

  it("names the subjects that do have papers when the one asked for has none", () => {
    const r = findPapers(ENTRIES, { exam: "SSC 10", subject: "urdu" });
    expect(r.kind).toBe("noSubject");
    expect(r.kind === "noSubject" && r.subjects).toEqual(["Science and Technology I", "Science and Technology II"]);
  });

  // v:eval 2026-12-07: "give me 2025 year paper" (Homi Bhabha Class 9 has 2024 and 2026) got a list of years and no link.
  it("a year with no paper offers the nearest year's papers, and names every sitting there is", () => {
    const r = findPapers(ENTRIES, { exam: "HSC 12", subject: "maths", year: 2019 });
    expect(paths(r)).toEqual(["/question-papers/mh-hsc-12/mathematics/2025-july"]);
    expect(r.kind === "found" && r.note).toMatch(/no 2019 paper/i);
    expect(r.kind === "found" && r.note).toContain("June 2026, February 2026, July 2025");
  });

  it("two years equally near are both offered", () => {
    const hb = mockPaperEntries(
      [mock("Homi Bhabha Class 9", "hb-9-2024", "Homi Bhabha 2024 Class 9", 2024), mock("Homi Bhabha Class 9", "hb-9-2026", "Homi Bhabha 2026 Class 9", 2026)],
      examOf
    );
    expect(paths(findPapers(hb, { exam: "Homi Bhabha Class 9", year: 2025 }))).toEqual(["/mock/hb-9-2026", "/mock/hb-9-2024"]);
  });

  it("says so when no exam with papers matches", () => {
    expect(findPapers(ENTRIES, { exam: "Kerala SSLC" }).kind).toBe("noExam");
  });

  it("uses the page's exam when the student names none, and asks when there is no page either", () => {
    expect(paths(findPapers(ENTRIES, { subject: "physics", year: 2024, set: 3 }, "CBSE Class 12"))).toEqual([
      "/question-papers/cbse-12/physics/2024-55-2",
    ]);
    expect(findPapers(ENTRIES, { year: 2026 }).kind).toBe("needExam");
  });

  it("returns at most MAX_PAPER_HITS papers and counts the rest", () => {
    const many: PaperEntry[] = Array.from({ length: MAX_PAPER_HITS + 3 }, (_, i) => ({
      kind: "mock",
      examName: "SSC CGL",
      examText: "ssc cgl",
      subjectName: null,
      subjectText: "ssc cgl tier",
      title: `SSC CGL 2024 Tier I (Shift ${i + 1})`,
      year: 2024,
      sitting: null,
      sets: [],
      path: `/mock/ssc-cgl-2024-s${i + 1}`,
    }));
    const r = findPapers(many, { exam: "SSC CGL", year: 2024 });
    expect(r.kind === "found" && r.papers.length).toBe(MAX_PAPER_HITS);
    expect(r.kind === "found" && r.more).toBe(3);
  });
});

describe("formatPaperResult", () => {
  it("gives each paper's page, and says what opening it does", () => {
    const text = formatPaperResult(findPapers(ENTRIES, { exam: "HSC 12", subject: "maths", year: 2026 }));
    expect(text).toContain("/question-papers/mh-hsc-12/mathematics/2026-june");
    expect(text).toMatch(/with answers/i);
    const mockText = formatPaperResult(findPapers(ENTRIES, { exam: "NDA", subject: "maths", year: 2022, month: "apr" }));
    expect(mockText).toMatch(/timed/i);
  });

  it("a long list asks which subject, year or sitting", () => {
    const many = Array.from({ length: 10 }, (_, i) => ({ ...ENTRIES[0], path: `/p/${i}` }));
    expect(formatPaperResult({ kind: "found", papers: many.slice(0, 8), more: 2, note: null })).toMatch(/which subject, year or sitting/);
  });

  it("a missing exam or subject points V at send_feedback, never at guessing", () => {
    expect(formatPaperResult(findPapers(ENTRIES, { exam: "Kerala SSLC" }))).toMatch(/send_feedback/);
    expect(formatPaperResult(findPapers(ENTRIES, { exam: "SSC 10", subject: "urdu" }))).toMatch(/send_feedback/);
  });
});

describe("find_paper: the tool", () => {
  const deps = (pageExam: string | null = null) => {
    const onPaths = vi.fn();
    return { d: { loadPapers: async () => ENTRIES, pageExam, onPaths }, onPaths };
  };

  it("is offered under one stable name with exam, subject, year, month and set", () => {
    const t = findPaperTool(deps().d);
    expect(t.name).toBe("find_paper");
    expect(Object.keys((t.input_schema as { properties: object }).properties).sort()).toEqual(["exam", "month", "set", "subject", "year"]);
  });

  it("lets V link every paper it returns", async () => {
    const { d, onPaths } = deps();
    const out = await findPaperTool(d).run({ exam: "UP board class 10", subject: "maths", year: "2026" });
    expect(onPaths).toHaveBeenCalledWith(["/question-papers/up-board-10/mathematics/2026-822-gb", "/question-papers/up-board-10/mathematics/2026-822-fx"]);
    expect(out).toContain("/question-papers/up-board-10/mathematics/2026-822-gb");
  });

  it("falls back to the page's exam", async () => {
    const { d, onPaths } = deps("MH HSC 12");
    await findPaperTool(d).run({ subject: "mathematics", year: 2025 });
    expect(onPaths).toHaveBeenCalledWith(["/question-papers/mh-hsc-12/mathematics/2025-july"]);
  });

  it("says so, and links nothing, when the paper list cannot be read", async () => {
    const onPaths = vi.fn();
    const t = findPaperTool({ loadPapers: async () => Promise.reject(new Error("down")), pageExam: null, onPaths });
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await t.run({ exam: "NDA" })).toMatch(/could not be read/i);
    expect(onPaths).not.toHaveBeenCalled();
    err.mockRestore();
  });
});

describe("rule 4: a whole past paper", () => {
  it("tells V to find the paper, not to point at /mock", () => {
    const prompt = buildSystemPrompt({ exams: ["NDA: senior stage."], plans: [], bankTotal: 1, nav: NAV_FACTS, explainEnabled: true });
    expect(prompt).toMatch(/4\. [^\n]*call find_paper[^\n]*their profile lists[^\n]*link the paper it returns/);
    expect(prompt).not.toMatch(/For a whole past paper, point to \/mock/);
    // Search first: "which subject?" asked blind offered a March 2026 HSC paper that does not exist.
    expect(prompt).toMatch(/4\. [^\n]*before asking which subject/);
    // Rule 2 lets V link only pages its facts or named tools give: find_paper must be one.
    expect(prompt).toMatch(/2\. [^\n]*returned by [^\n]*find_paper/);
    expect(prompt).toMatch(/1\. Answer ONLY [^\n]*find_paper/);
  });
});
