import { describe, it, expect } from "vitest";
import {
  SITTINGS,
  requireSitting,
  requirePaper,
  noteFor,
  expectedNumbers,
  isPaperRow,
  checkNumbering,
} from "../scripts/cds-hindi/lib";

describe("CDS sittings", () => {
  it("lists every sitting in the bank, 2016-II to 2026-II", () => {
    expect(SITTINGS.map((s) => s.id)).toEqual([
      "2016-2",
      ...[2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].flatMap((y) => [`${y}-1`, `${y}-2`]),
    ]);
  });

  it("has no GK paper for 2017-I (never ingested) and both papers elsewhere", () => {
    expect(requireSitting("2017-1").papers.gk).toBeUndefined();
    expect(requireSitting("2017-1").papers.maths).toBeDefined();
    for (const s of SITTINGS.filter((x) => x.id !== "2017-1")) {
      expect(s.papers.gk, s.id).toBeDefined();
      expect(s.papers.maths, s.id).toBeDefined();
    }
  });

  it("refuses an unknown sitting, an unknown paper and a paper the sitting lacks", () => {
    expect(() => requireSitting("2015-1")).toThrow(/unknown sitting/);
    expect(() => requirePaper("gat")).toThrow(/maths or gk/);
    expect(() => expectedNumbers(requireSitting("2017-1"), "gk")).toThrow(/no gk paper/);
  });
});

describe("noteFor", () => {
  it("builds the pyq_note prefix each paper's rows carry", () => {
    expect(noteFor(requireSitting("2018-2"), "maths")).toBe("CDS (II) 2018 — Elementary Mathematics");
    expect(noteFor(requireSitting("2023-1"), "gk")).toBe("CDS (I) 2023 — General Knowledge");
  });
});

describe("isPaperRow", () => {
  const maths = "CDS (I) 2020 — Elementary Mathematics";
  const gk = "CDS (I) 2020 — General Knowledge [No official answer key is published …]";
  it("matches a paper by its note prefix, so GK's bracketed tail is allowed", () => {
    expect(isPaperRow(maths, requireSitting("2020-1"), "maths")).toBe(true);
    expect(isPaperRow(gk, requireSitting("2020-1"), "gk")).toBe(true);
  });
  it("does not match the other paper, the other sitting or a note that merely contains the prefix", () => {
    expect(isPaperRow(gk, requireSitting("2020-1"), "maths")).toBe(false);
    expect(isPaperRow(maths, requireSitting("2020-2"), "maths")).toBe(false);
    expect(isPaperRow(`x ${maths}`, requireSitting("2020-1"), "maths")).toBe(false);
    expect(isPaperRow(null, requireSitting("2020-1"), "maths")).toBe(false);
  });
});

describe("expectedNumbers", () => {
  it("is 1-100 for Maths and 1-120 for GK", () => {
    expect(expectedNumbers(requireSitting("2023-1"), "maths")).toEqual(Array.from({ length: 100 }, (_, i) => i + 1));
    expect(expectedNumbers(requireSitting("2023-1"), "gk")).toHaveLength(120);
  });
  it("leaves out the questions the bank never carried", () => {
    const n = expectedNumbers(requireSitting("2018-2"), "maths");
    expect(n).toHaveLength(98);
    expect(n).not.toContain(39);
    expect(n).not.toContain(42);
    expect(expectedNumbers(requireSitting("2021-1"), "maths")).not.toContain(49);
    expect(expectedNumbers(requireSitting("2021-2"), "maths")).not.toContain(39);
  });
});

describe("checkNumbering", () => {
  it("accepts exactly the expected numbers", () => {
    expect(() => checkNumbering([1, 2, 4], [1, 2, 4], "x")).not.toThrow();
  });
  it("refuses a missing, an unexpected or a repeated number, naming them", () => {
    expect(() => checkNumbering([1, 2], [1, 2, 3], "x")).toThrow(/missing 3/);
    expect(() => checkNumbering([1, 2, 3, 9], [1, 2, 3], "x")).toThrow(/unexpected 9/);
    expect(() => checkNumbering([1, 1, 2, 3], [1, 2, 3], "x")).toThrow(/twice 1/);
  });
});

describe("CDS in the exam registry", () => {
  it("is bilingual with Hindi second, opening in English", async () => {
    const { getExamBySlug } = await import("@/lib/exam/examContext");
    const cds = getExamBySlug("cds");
    expect(cds?.bilingual).toBe(true);
    expect(cds?.secondLang).toBe("hi");
    expect(cds?.defaultLang).toBeUndefined();
  });
});
