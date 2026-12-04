import { describe, expect, it } from "vitest";
import {
  pilotYearsMissing,
  staleBuilds,
  staleYearRanges,
  textClaims,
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
