import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  BLANK_INK,
  GRADE_SCHEMA,
  SCHEME_SCHEMA,
  checkShape,
  cost,
  finish,
  gradeJob,
  gradingRules,
  imageTokens,
  isBlankPage,
  parsePrice,
  priceFor,
  schemeJob,
  type Usage,
} from "../scripts/grading/offline/api";
import { sampleScheme } from "./helpers/offlineScheme";

const GRADING_MD = [
  "# Grading answer sheets",
  "## The routine",
  "Run grading:pull.",
  "## grade.json",
  "The grade file.",
  "## Marking rules",
  "1. Mark what is written.",
  "## Rejecting a sheet",
  "Use --reject.",
  "## Privacy",
  "Scans go after 30 days.",
  "## Ledger",
  "- 2026-12-23: a learning.",
].join("\n");

describe("gradingRules", () => {
  it("keeps the marking sections and the ledger, not the online routine", () => {
    const rules = gradingRules(GRADING_MD);
    expect(rules).toContain("## grade.json");
    expect(rules).toContain("1. Mark what is written.");
    expect(rules).toContain("- 2026-12-23: a learning.");
    expect(rules).not.toContain("grading:pull");
    expect(rules).not.toContain("--reject");
    expect(rules).not.toContain("30 days");
  });

  it("fails loudly when GRADING.md's headings change", () => {
    expect(() => gradingRules("# Nothing here")).toThrow(/GRADING.md/);
  });

  it("cuts the real GRADING.md: the marking rules and feedback style are in, rejection is out", () => {
    const rules = gradingRules(readFileSync("scripts/grading/GRADING.md", "utf8"));
    expect(rules).toContain("## Marking rules");
    expect(rules).toContain("## Feedback style");
    expect(rules).toContain("## Ledger");
    expect(rules).not.toContain("## Rejecting a sheet");
    expect(rules).not.toContain("## The routine");
  });
});

const page = (n: number) => ({ page: n, base64: `IMG${n}` });

describe("gradeJob: one sheet to mark, in no provider's format", () => {
  const job = gradeJob({ id: "g-0-1-0", rules: "RULES", scheme: sampleScheme(), pages: [page(1), page(3)] });

  it("asks for the grade file's shape", () => {
    expect(job).toMatchObject({ id: "g-0-1-0", kind: "grade", schema: GRADE_SCHEMA });
  });

  it("keeps the rules apart from the scheme: the rules are the same for every request, the scheme for every sheet of a class", () => {
    expect(job.instructions).toContain("RULES");
    expect(job.instructions).toContain("printed `number`");
    expect(job.instructions).not.toContain('"number": "2.1"');
    expect(job.shared).toContain('"number": "2.1"');
  });

  it("keeps each page's own number, so a skipped page keeps the numbering", () => {
    expect(job.pages.map((p) => p.page)).toEqual([1, 3]);
    expect(job.ask).toMatch(/Mark this sheet/);
  });

  it("never carries the student's name", () => {
    expect(JSON.stringify(job)).not.toMatch(/student name|Aarav/i);
  });

  it("on a retry, shows the earlier answer and every problem found", () => {
    const retry = gradeJob({
      id: "g-0-1-1",
      rules: "RULES",
      scheme: sampleScheme(),
      pages: [page(1)],
      retry: { previous: '{"grades":[]}', errors: ["Q.1.1 has no grade.", "Q.1.2 has no grade."] },
    });
    expect(retry.ask).toContain('{"grades":[]}');
    expect(retry.ask).toContain("- Q.1.1 has no grade.\n- Q.1.2 has no grade.");
  });
});

describe("schemeJob", () => {
  it("sends the question paper's pages and asks for the scheme's shape, with nothing shared", () => {
    const job = schemeJob({ id: "s-0", rules: "RULES", pages: [page(1), page(2)] });
    expect(job).toMatchObject({ kind: "scheme", schema: SCHEME_SCHEMA, shared: null });
    expect(job.pages).toHaveLength(2);
    expect(job.instructions).toContain("RULES");
  });
});

describe("the output schemas", () => {
  it("close every object and use only keywords strict JSON modes accept", () => {
    const walk = (node: unknown, path: string): string[] => {
      if (!node || typeof node !== "object") return [];
      const n = node as Record<string, unknown>;
      const bad: string[] = [];
      if (n.type === "object" && n.additionalProperties !== false) bad.push(`${path}: additionalProperties`);
      if (n.type === "object" && JSON.stringify(Object.keys(n.properties as object)) !== JSON.stringify(n.required)) bad.push(`${path}: required`);
      for (const k of ["minimum", "maximum", "minLength", "maxLength", "nullable", "multipleOf"]) if (k in n) bad.push(`${path}: ${k}`);
      for (const [k, v] of Object.entries(n)) bad.push(...walk(v, `${path}.${k}`));
      return bad;
    };
    expect(walk(GRADE_SCHEMA, "grade")).toEqual([]);
    expect(walk(SCHEME_SCHEMA, "scheme")).toEqual([]);
  });
});

describe("checkShape: does an answer have the shape asked for (a provider without strict JSON can send anything)", () => {
  const good = { wentWell: "a", nextSteps: "b", grades: [], marks: [], checkThese: [] };

  it("passes an answer of the right shape", () => {
    expect(checkShape(good, GRADE_SCHEMA)).toEqual([]);
    const mark = { page: 1, number: "1.1", kind: "tick", x: 10, y: 20, w: null, h: null, text: null, to: null };
    expect(checkShape({ ...good, marks: [mark, { ...mark, kind: "note", text: "see", to: { x: 1, y: 2 } }] }, GRADE_SCHEMA)).toEqual([]);
  });

  it("names a missing field, an extra field, a wrong type and a value outside the list", () => {
    const { checkThese: _, ...missing } = good;
    expect(checkShape(missing, GRADE_SCHEMA).join()).toMatch(/checkThese/);
    expect(checkShape({ ...good, extra: 1 }, GRADE_SCHEMA).join()).toMatch(/extra/);
    expect(checkShape({ ...good, grades: "none" }, GRADE_SCHEMA).join()).toMatch(/grades.*array/);
    const grade = { number: "1.1", outcome: "maybe", awarded: 1, earned: "", missing: "", cause: "", topic: "" };
    expect(checkShape({ ...good, grades: [grade] }, GRADE_SCHEMA).join()).toMatch(/grades\[0\]\.outcome/);
  });

  it("takes a whole number where a number is asked, but not a fraction where a whole number is", () => {
    const mark = { page: 1.5, number: "1.1", kind: "tick", x: 10, y: 20, w: null, h: null, text: null, to: null };
    expect(checkShape({ ...good, marks: [mark] }, GRADE_SCHEMA).join()).toMatch(/page/);
    expect(checkShape({ ...good, marks: [{ ...mark, page: 2 }] }, GRADE_SCHEMA)).toEqual([]);
  });
});

describe("finish: a provider's raw answer, read and checked", () => {
  const schema = { type: "object", properties: { a: { type: "number" } }, required: ["a"], additionalProperties: false };
  const usage: Usage = { input: 1, output: 2, cacheRead: 0, cacheWrite1h: 0, cacheWrite5m: 0 };

  it("reads the JSON, even wrapped in a code fence", () => {
    expect(finish({ id: "x", ok: true, text: '{"a":1}', usage }, schema)).toEqual({ id: "x", ok: true, json: { a: 1 }, text: '{"a":1}', usage });
    expect(finish({ id: "x", ok: true, text: '```json\n{"a":1}\n```', usage }, schema)).toMatchObject({ ok: true, json: { a: 1 } });
  });

  it("fails unreadable JSON and the wrong shape, keeping the usage for the bill", () => {
    expect(finish({ id: "x", ok: true, text: "{not json", usage }, schema)).toMatchObject({ ok: false, error: expect.stringMatching(/not valid JSON/), usage });
    expect(finish({ id: "x", ok: true, text: '{"a":"one"}', usage }, schema)).toMatchObject({ ok: false, error: expect.stringMatching(/shape.*a/), usage });
  });

  it("passes a failure through", () => {
    expect(finish({ id: "x", ok: false, error: "boom", usage: null }, schema)).toEqual({ id: "x", ok: false, error: "boom", usage: null });
  });
});

describe("cost", () => {
  const opus = priceFor("anthropic", "claude-opus-5-6", null)!;

  it("knows Claude's prices, with cache reads at a tenth", () => {
    expect(opus).toEqual({ input: 4, output: 20, cachedInput: 0.4 });
  });

  it("bills a batch at half price, with 1-hour cache writes at 2x and 5-minute writes at 1.25x", () => {
    const u: Usage = { input: 1_000_000, output: 100_000, cacheRead: 1_000_000, cacheWrite1h: 1_000_000, cacheWrite5m: 0 };
    // (4 + 2 + 0.4 + 8) / 2 = 7.2
    expect(cost(u, opus, true)).toBeCloseTo(7.2, 6);
    expect(cost({ input: 0, output: 0, cacheRead: 0, cacheWrite1h: 0, cacheWrite5m: 1_000_000 }, opus, false)).toBeCloseTo(5, 6);
  });

  it("bills one-at-a-time requests at the full price", () => {
    expect(cost({ input: 1_000_000, output: 0, cacheRead: 0, cacheWrite1h: 0, cacheWrite5m: 0 }, opus, false)).toBeCloseTo(4, 6);
  });

  it("has no guessed price for another provider's model: it comes from --price", () => {
    expect(priceFor("openai", "some-model", null)).toBeNull();
    expect(priceFor("deepseek", "some-model", "0.3,1.2")).toEqual({ input: 0.3, output: 1.2 });
    expect(priceFor("anthropic", "claude-opus-5-6", "1,2,0.5")).toEqual({ input: 1, output: 2, cachedInput: 0.5 });
  });

  it("bills cached tokens at the full input price when no cached price was given, so the bill is never under", () => {
    expect(cost({ input: 0, output: 0, cacheRead: 1_000_000, cacheWrite1h: 0, cacheWrite5m: 0 }, { input: 2, output: 8 }, false)).toBeCloseTo(2, 6);
  });

  it("refuses a --price it cannot read", () => {
    expect(() => parsePrice("cheap")).toThrow(/--price/);
    expect(() => parsePrice("1")).toThrow(/--price/);
    expect(() => parsePrice("1,-2")).toThrow(/--price/);
  });
});

describe("pages", () => {
  it("counts an image's tokens the way Claude's API does", () => {
    expect(imageTokens(1240, 1754)).toBe(45 * 63);
  });

  it("skips only a page that is almost pure white", () => {
    expect(BLANK_INK).toBe(0.001);
    expect(isBlankPage(0.0004)).toBe(true);
    // UT2 at full size: the faintest answer page measured 2.2%, a one-line answer on ruled paper 3.5%.
    expect(isBlankPage(0.022)).toBe(false);
  });
});
