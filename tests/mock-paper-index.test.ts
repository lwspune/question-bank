/**
 * The "Read the past papers with answers" section under a mock hub's tabs
 * (2026-11-29). A hub showed a crawler 49-189 words: five tests of the first
 * tab and a "Show all". This lists every past paper as a link to its reading
 * page (3,000-9,000 words each), newest year first, plus how the exam is
 * marked, all derived from the mock rows.
 */
import { describe, expect, it } from "vitest";
import { buildPaperIndex, markingLine, splitRecentYears } from "@/lib/mocks/paperIndex";
import type { MockListItem } from "@/lib/mocks/query";

function mock(p: Partial<MockListItem> & { slug: string; title: string; pyqYear: number | null }): MockListItem {
  return {
    id: p.slug,
    paperCode: p.slug,
    pyqMonth: null,
    source: "pyq",
    scope: "full",
    durationSecs: 9000,
    marking: { correct: 2.5, wrong: -0.83 },
    sections: [],
    totalQuestions: 120,
    totalMarks: 300,
    examName: "NDA",
    examFreesMarkedOnly: false,
    isFree: false,
    ...p,
  };
}

const NDA = [
  mock({ slug: "nda-2025-apr-maths", paperCode: "maths", title: "NDA 2025 (I) — Paper I — Mathematics", pyqYear: 2025 }),
  mock({ slug: "nda-2026-apr-gat", paperCode: "gat", title: "NDA 2026 (I) — Paper II — GAT", pyqYear: 2026, totalQuestions: 150, marking: { correct: 4, wrong: -1.33 } }),
  mock({ slug: "nda-2026-apr-maths", paperCode: "maths", title: "NDA 2026 (I) — Paper I — Mathematics", pyqYear: 2026 }),
  mock({ slug: "nda-practice-1", title: "NDA Practice Mock 1", pyqYear: null, source: "practice" }),
  mock({ slug: "nda-sec-vectors", title: "NDA Vectors sectional test", pyqYear: null, scope: "sectional" }),
];

describe("buildPaperIndex", () => {
  const index = buildPaperIndex(NDA, "NDA");

  const papersOf = (i: typeof index) => i.years.flatMap((y) => y.sittings.flatMap((s) => s.papers));

  it("lists only past papers, grouped by year, newest year first", () => {
    expect(index.years.map((y) => y.year)).toEqual([2026, 2025]);
    expect(papersOf(index).map((p) => p.href)).toEqual([
      "/mock/nda-2026-apr-maths/paper",
      "/mock/nda-2026-apr-gat/paper",
      "/mock/nda-2025-apr-maths/paper",
    ]);
  });

  // Owner, 2026-11-29: one line per sitting, the year only in its heading.
  it("puts a sitting's papers on one line, named by subject", () => {
    expect(index.years[0].sittings).toEqual([
      {
        label: "NDA I",
        papers: [
          { href: "/mock/nda-2026-apr-maths/paper", label: "Mathematics", fullLabel: "NDA 2026 (I) · Paper I · Mathematics" },
          { href: "/mock/nda-2026-apr-gat/paper", label: "GAT", fullLabel: "NDA 2026 (I) · Paper II · GAT" },
        ],
      },
    ]);
  });

  it("names a dated sitting by its date and shift, without the year", () => {
    const cet = buildPaperIndex(
      [
        mock({ slug: "c1", paperCode: "maths", examName: "MHT-CET", title: "MHT-CET 2026 (19 May Shift II) — Paper I — Mathematics", pyqYear: 2026 }),
        mock({ slug: "c2", paperCode: "phy-chem", examName: "MHT-CET", title: "MHT-CET 2026 (19 May Shift II) — Paper II — Physics & Chemistry", pyqYear: 2026 }),
      ],
      "MHT-CET"
    );
    expect(cet.years[0].sittings.map((s) => [s.label, s.papers.map((p) => p.label)])).toEqual([
      ["19 May Shift II", ["Mathematics", "Physics & Chemistry"]],
    ]);
  });

  it("puts a day's shifts on one line, the year only in its heading", () => {
    const ssc = buildPaperIndex(
      [
        mock({ slug: "s2", examName: "SSC CGL", title: "SSC CGL Tier I, 12 Sep 2025, Shift 2", pyqYear: 2025 }),
        mock({ slug: "s1", examName: "SSC CGL", title: "SSC CGL Tier I, 12 Sep 2025, Shift 1", pyqYear: 2025 }),
      ],
      "SSC CGL"
    );
    expect(ssc.years[0].sittings).toEqual([
      {
        label: "12 Sep",
        papers: [
          { href: "/mock/s2/paper", label: "Shift 2", fullLabel: "SSC CGL Tier I, 12 Sep 2025, Shift 2" },
          { href: "/mock/s1/paper", label: "Shift 1", fullLabel: "SSC CGL Tier I, 12 Sep 2025, Shift 1" },
        ],
      },
    ]);
  });

  it("keeps any other one-part title whole, as the link itself", () => {
    const one = buildPaperIndex([mock({ slug: "a6", examName: "AISSEE Class 6", title: "AISSEE 2026 Class 6", pyqYear: 2026 })], "AISSEE Class 6");
    expect(one.years[0].sittings).toEqual([
      { label: "AISSEE 2026 Class 6", papers: [{ href: "/mock/a6/paper", label: "AISSEE 2026 Class 6", fullLabel: "AISSEE 2026 Class 6" }] },
    ]);
  });

  it("never prints an em dash", () => {
    for (const p of papersOf(index)) expect(`${p.label}${p.fullLabel}`).not.toMatch(/[—–]/);
  });

  it("gives one marking line per scheme the newest year uses", () => {
    expect(index.marking).toEqual([
      "Mathematics: 120 questions in 150 minutes, +2.5 for a right answer, -0.83 for a wrong one",
      "GAT: 150 questions in 150 minutes, +4 for a right answer, -1.33 for a wrong one",
    ]);
  });

  it("is empty for an exam with no past papers", () => {
    const none = buildPaperIndex(NDA.filter((m) => m.source !== "pyq"), "NDA");
    expect(none.years).toEqual([]);
    expect(none.marking).toEqual([]);
  });
});

describe("splitRecentYears", () => {
  // Owner, 2026-11-29: the newest two years open, older ones folded, so a
  // phone is not scrolling past 84 MHT-CET links; folded links stay in the HTML.
  it("keeps the newest two years open and folds the rest", () => {
    const years = [2026, 2025, 2024, 2023].map((year) => ({ year, sittings: [] }));
    const { recent, older } = splitRecentYears(years);
    expect(recent.map((y) => y.year)).toEqual([2026, 2025]);
    expect(older.map((y) => y.year)).toEqual([2024, 2023]);
  });

  it("folds nothing when there are two years or fewer", () => {
    expect(splitRecentYears([{ year: 2026, sittings: [] }]).older).toEqual([]);
  });
});

describe("markingLine", () => {
  it("says so when a wrong answer costs nothing", () => {
    expect(markingLine(mock({ slug: "cet", title: "x", pyqYear: 2026, totalQuestions: 50, durationSecs: 5400, marking: { correct: 1, wrong: 0 } }))).toBe(
      "50 questions in 90 minutes, +1 for a right answer, nothing lost for a wrong one"
    );
  });

  it("returns null when the paper carries no marking numbers", () => {
    expect(markingLine(mock({ slug: "b", title: "x", pyqYear: 2026, marking: {} as MockListItem["marking"] }))).toBeNull();
  });
});
