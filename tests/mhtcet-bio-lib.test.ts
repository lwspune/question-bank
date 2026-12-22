import { describe, expect, it } from "vitest";
import { CHAPTERS, SHIFTS } from "../scripts/mhtcet-bio/config";
import { bioSitting, parseAuthored, planBioShift, type Draft } from "../scripts/mhtcet-bio/lib";

const draft = (n: number, extra: Partial<Draft> = {}): Draft => ({
  n,
  text: `Stem ${n}?`,
  options: ["one", "two", "three", "four"],
  figure: false,
  math: false,
  ...extra,
});

describe("MHT-CET Biology chapters", () => {
  it("are the 31 Balbharati Class 11 and 12 chapters, each with subtopics", () => {
    expect(Object.keys(CHAPTERS)).toHaveLength(31);
    for (const c of Object.values(CHAPTERS)) expect(c.subtopics.length).toBeGreaterThan(0);
    expect(CHAPTERS["12.3"].name).toBe("Inheritance and Variation");
  });
});

describe("bioSitting", () => {
  it("names a shift's source file, note and mock", () => {
    expect(bioSitting("2026-apr-21-s1")).toEqual({
      id: "2026-apr-21-s1",
      year: 2026,
      month: "April",
      sourceFile: "MHT_CET_PCB_2026_Apr_21_S1.pdf",
      pyqNote: "21 April Shift I",
      mockSlug: "mht-cet-biology-2026-apr-21-s1",
      mockTitle: "MHT-CET 2026 Biology, 21 April Shift I",
    });
    expect(bioSitting("2026-may-10-s1").pyqNote).toBe("10 May Shift I");
    expect(bioSitting("2025-apr-09-s2").pyqNote).toBe("9 April Shift II");
  });
  it("knows the 14 shifts of 2025 and 2026", () => {
    expect(SHIFTS).toHaveLength(14);
    for (const s of SHIFTS) expect(() => bioSitting(s)).not.toThrow();
  });
});

describe("parseAuthored", () => {
  it("reads each question's header, solution and overrides", () => {
    const a = parseAuthored(
      [
        "=== 1 | 12.3 | Mendel's Laws of Inheritance | M | B",
        "The dihybrid ratio is 9:3:3:1.",
        "",
        "So one in sixteen.",
        "=== 2 | 11.6 | Lipids | E | A",
        ">text: Which lipid is in \\(\\mathrm{F_2}\\)?",
        ">C: three \\(\\mathrm{CO_2}\\)",
        "Short solution.",
        "=== 3 | hold | figure: a labelled heart",
      ].join("\n")
    );
    expect(a.get(1)).toEqual({
      n: 1,
      chapter: "12.3",
      subtopic: "Mendel's Laws of Inheritance",
      difficulty: "MODERATE",
      answer: "B",
      solution: "The dihybrid ratio is 9:3:3:1.\n\nSo one in sixteen.",
      text: undefined,
      options: {},
    });
    expect(a.get(2)).toMatchObject({
      text: "Which lipid is in \\(\\mathrm{F_2}\\)?",
      options: { C: "three \\(\\mathrm{CO_2}\\)" },
    });
    expect(a.get(3)).toEqual({ n: 3, hold: "figure: a labelled heart" });
  });
});

describe("planBioShift", () => {
  const authored = (lines: string[]) => parseAuthored(lines.join("\n"));
  const ok = (n: number, ans = "A") => [`=== ${n} | 12.3 | Genetic Terminology | E | ${ans}`, "Because."];

  it("merges draft and authored rows, and counts answers that differ from the PDF key", () => {
    const drafts = [draft(1), draft(2)];
    const plan = planBioShift(drafts, authored([...ok(1), ...ok(2, "C")]), { "1": "A", "2": "B" }, { complete: false });
    expect(plan.issues).toEqual([]);
    expect(plan.rows.map((r) => [r.n, r.answer, r.chapter])).toEqual([
      [1, "A", "Inheritance and Variation"],
      [2, "C", "Inheritance and Variation"],
    ]);
    expect(plan.differs).toEqual([{ n: 2, ours: "C", pdf: "B" }]);
  });

  it("refuses an unknown chapter code or subtopic, a missing solution, a flagged question left unfixed", () => {
    const drafts = [draft(1), draft(2), draft(3, { math: true }), draft(4)];
    const plan = planBioShift(
      drafts,
      authored(["=== 1 | 13.1 | X | E | A", "S.", "=== 2 | 12.3 | Not a subtopic | E | A", "S.", ...ok(3), "=== 4 | 12.3 | Genetic Terminology | E | A"]),
      { "1": "A", "2": "A", "3": "A", "4": "A" },
      { complete: false }
    );
    expect(plan.issues.join("\n")).toMatch(/Q1: unknown chapter code 13\.1/);
    expect(plan.issues.join("\n")).toMatch(/Q2: "Not a subtopic" is not a subtopic of Inheritance and Variation/);
    expect(plan.issues.join("\n")).toMatch(/Q3: flagged \(drawn maths\) but no >text or option fix/);
    expect(plan.issues.join("\n")).toMatch(/Q4: no solution/);
  });

  it("accepts a flagged question once it is marked checked, and lists holds apart", () => {
    const drafts = [draft(1, { math: true }), draft(2, { figure: true })];
    const plan = planBioShift(
      drafts,
      authored(["=== 1 | 12.3 | Genetic Terminology | E | A", ">checked", "S.", "=== 2 | hold | figure: a labelled heart"]),
      { "1": "A", "2": "A" },
      { complete: false }
    );
    expect(plan.issues).toEqual([]);
    expect(plan.rows.map((r) => r.n)).toEqual([1]);
    expect(plan.held).toEqual([{ n: 2, reason: "figure: a labelled heart" }]);
  });

  it("a complete shift needs all 100 questions accounted for", () => {
    const plan = planBioShift([draft(1)], authored(ok(1)), { "1": "A" }, { complete: true });
    expect(plan.issues.join("\n")).toMatch(/99 question\(s\) not authored/);
  });

  it("refuses LaTeX or a literal backslash-n the renderer would break on", () => {
    const plan = planBioShift([draft(1)], authored(["=== 1 | 12.3 | Genetic Terminology | E | A", "Bad \\(x\\)\\n more \\(open"]), { "1": "A" }, { complete: false });
    expect(plan.issues.join("\n")).toMatch(/Q1: solution/);
  });
});

describe("planBioShift subtopic prefixes", () => {
  const one = (sub: string) =>
    parseAuthored(`=== 1 | 12.4 | ${sub} | E | A\nHelicase unwinds DNA.\n`);
  it("resolves a unique case-insensitive prefix to the full subtopic", () => {
    const plan = planBioShift([draft(1)], one("dna rep"), { "1": "A" }, { complete: false });
    expect(plan.issues).toEqual([]);
    expect(plan.rows[0].subtopic).toBe("DNA Replication");
  });
  it("refuses a prefix that matches two subtopics", () => {
    const plan = planBioShift([draft(1)], one("DNA"), { "1": "A" }, { complete: false });
    expect(plan.issues.join()).toMatch(/matches 3 subtopics/);
  });
});

describe("planBioShift >sub: stem replacements", () => {
  it("replaces a literal piece of the draft stem and counts as a fix", () => {
    const d = draft(1, { text: "Para one.\n\nusing NAD FAD or as the coenzyme.", math: true });
    const plan = planBioShift(
      [d],
      parseAuthored("=== 1 | 11.13 | Krebs | M | C\n>sub: NAD FAD or => \(\text{NAD}^+\) or FAD\nOne GTP per turn.\n"),
      { "1": "C" },
      { complete: false }
    );
    expect(plan.issues).toEqual([]);
    expect(plan.rows[0].text).toBe("Para one.\n\nusing \(\text{NAD}^+\) or FAD as the coenzyme.");
  });
  it("refuses a replacement whose old text is not in the stem", () => {
    const plan = planBioShift(
      [draft(1)],
      parseAuthored("=== 1 | 11.13 | Krebs | M | C\n>sub: nowhere => x\nWhy.\n"),
      { "1": "C" },
      { complete: false }
    );
    expect(plan.issues.join()).toMatch(/>sub: "nowhere" not found/);
  });
});

describe("parseAuthored line breaks", () => {
  it("reads ¶ in an override as a line break", () => {
    const a = parseAuthored("=== 1 | 11.6 | Lipids | E | A\n>text: Match:¶¶| a | b |¶|---|---|\n>sub: x => y¶z\nWhy.\n").get(1);
    expect(a && "text" in a ? a.text : "").toBe("Match:\n\n| a | b |\n|---|---|");
    expect(a && "subs" in a ? a.subs : []).toEqual([["x", "y\nz"]]);
  });

  it("reads a Windows (CRLF) checkout the same as LF, so no carriage return reaches a solution", () => {
    const lf = "=== 1 | 12.11 | Antibiotics | E | A\n>B: B Lymphocytes\nFirst paragraph.\n\nSecond paragraph.\n";
    expect(parseAuthored(lf.replace(/\n/g, "\r\n"))).toEqual(parseAuthored(lf));
  });
});
