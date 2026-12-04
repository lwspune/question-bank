import { describe, expect, it } from "vitest";
import {
  pilotYearsMissing,
  staleBuilds,
  staleYearRanges,
  subjectsWithoutTwinPlan,
  textClaims,
  twinPlansFor,
  uncoveredSources,
} from "../scripts/lib/ingestTouchpoints";

/**
 * The pure core of `npm run ingest:touchpoints` (PYQ_TOUCHPOINTS.md): the checks
 * for the touchpoints that no daily test watches. Each takes plain data so the
 * live loader stays a thin read.
 */

describe("uncoveredSources: a sitting no published mock (or paper) carries", () => {
  const rows = (file: string, n: number, from = 0) =>
    Array.from({ length: n }, (_, i) => ({ id: `${file}-${i + from}`, sourceFile: file }));

  it("names a sitting whose rows are mostly outside every mock", () => {
    const all = [...rows("a.pdf", 100), ...rows("b.pdf", 100)];
    const covered = new Set(rows("a.pdf", 100).map((r) => r.id));
    expect(uncoveredSources(all, covered)).toEqual([{ sourceFile: "b.pdf", total: 100, missing: 100 }]);
  });

  it("passes a sitting whose mock leaves out a few rows (held or grace-dropped)", () => {
    const all = rows("a.pdf", 100);
    const covered = new Set(rows("a.pdf", 97).map((r) => r.id));
    expect(uncoveredSources(all, covered)).toEqual([]);
  });

  it("ignores a source too small to be a sitting (a stray row or two)", () => {
    expect(uncoveredSources(rows("x.pdf", 3), new Set())).toEqual([]);
  });

  it("names a half-built sitting at the threshold, and sorts by source file", () => {
    const all = [...rows("z.pdf", 20), ...rows("m.pdf", 20)];
    const covered = new Set([...rows("z.pdf", 9).map((r) => r.id), ...rows("m.pdf", 10).map((r) => r.id)]);
    expect(uncoveredSources(all, covered).map((u) => u.sourceFile)).toEqual(["m.pdf", "z.pdf"]);
  });
});

describe("staleBuilds: a stored build older than the exam's newest question", () => {
  const items = [
    { slug: "old", builtAt: "2026-10-28T10:00:00Z" },
    { slug: "new", builtAt: "2026-12-01T10:00:00Z" },
    { slug: "never", builtAt: null },
  ];

  it("returns builds made before the latest change, and ones never built", () => {
    expect(staleBuilds(items, "2026-11-30T00:00:00Z").map((i) => i.slug)).toEqual(["old", "never"]);
  });

  it("returns nothing when the exam has no questions yet", () => {
    expect(staleBuilds(items, null)).toEqual([]);
  });
});

describe("pilotYearsMissing: a new sitting the question pages pilot leaves out", () => {
  it("lists bank years newer than a one-year pilot slice", () => {
    expect(pilotYearsMissing({ inPilot: true, year: 2025 }, [2023, 2024, 2025, 2026])).toEqual([2026]);
  });

  it("is empty for an exam the pilot takes whole", () => {
    expect(pilotYearsMissing({ inPilot: true, year: null }, [2025, 2026])).toEqual([]);
  });

  it("is empty for an exam outside the pilot", () => {
    expect(pilotYearsMissing({ inPilot: false, year: null }, [2026])).toEqual([]);
  });
});

describe("textClaims: counts and year ranges written into prose", () => {
  it("finds question counts and year ranges", () => {
    const t = "Biochemistry has 11 questions in the bank: 1,766 past-year questions, 2023-2026 and 2017 – 2025.";
    expect(textClaims(t)).toEqual({
      counts: ["11 questions", "1,766 past-year questions"],
      yearRanges: [
        { from: 2023, to: 2026, text: "2023-2026" },
        { from: 2017, to: 2025, text: "2017 – 2025" },
      ],
    });
  });

  it("does not read a page number or a plain year as a count", () => {
    expect(textClaims("Page 12 of the 2024 paper").counts).toEqual([]);
  });
});

describe("staleYearRanges: a range that ends before the newest sitting", () => {
  it("returns only the ranges ending before the given year", () => {
    expect(staleYearRanges("2023-2025 here, 2022-2026 there", 2026).map((r) => r.text)).toEqual(["2023-2025"]);
  });
});

describe("twinPlansFor: the exam-twin plans an ingest into this exam leaves work for", () => {
  const plans = [
    { file: "nda-physics-sb.json", exam: "NDA", subject: "Physics", boardExams: { X1: "Maharashtra State Board Class 10", XI: "Maharashtra State Board Class 11" } },
    { file: "nda-maths-cbse.json", exam: "NDA", subject: "Mathematics", boardExams: { XI: "CBSE Class 11", XII: "CBSE Class 12" } },
    { file: "nda-biology-cbse.json", exam: "NDA", subject: "Biology", boardExams: { X: "CBSE Class 10" } },
  ];

  it("names every plan whose exam side is this exam", () => {
    expect(twinPlansFor(plans, "NDA").map((p) => `${p.side}:${p.plan.file}`)).toEqual([
      "exam:nda-biology-cbse.json",
      "exam:nda-maths-cbse.json",
      "exam:nda-physics-sb.json",
    ]);
  });

  it("names a plan whose board side is this exam, so a board ingest is caught too", () => {
    expect(twinPlansFor(plans, "CBSE Class 10").map((p) => `${p.side}:${p.plan.file}`)).toEqual(["board:nda-biology-cbse.json"]);
  });

  it("names a plan once even when two class keys map to the same board exam", () => {
    const twice = [{ file: "p.json", exam: "NDA", subject: "Physics", boardExams: { X1: "MH 10", X2: "MH 10" } }];
    expect(twinPlansFor(twice, "MH 10")).toHaveLength(1);
  });

  it("returns nothing for an exam no plan names", () => {
    expect(twinPlansFor(plans, "JEE Mains")).toEqual([]);
  });
});

describe("subjectsWithoutTwinPlan: what a twin check cannot cover", () => {
  const plans = [
    { file: "a.json", exam: "NDA", subject: "Physics", boardExams: {} },
    { file: "b.json", exam: "NDA", subject: "Physics", boardExams: {} },
    { file: "c.json", exam: "CDS", subject: "English", boardExams: {} },
  ];

  it("lists this exam's subjects that no exam-side plan names, sorted, once each", () => {
    expect(subjectsWithoutTwinPlan(["Physics", "English", "Geography", "English"], plans, "NDA")).toEqual(["English", "Geography"]);
  });

  it("does not count another exam's plan for the same subject", () => {
    expect(subjectsWithoutTwinPlan(["English"], plans, "NDA")).toEqual(["English"]);
  });
});
