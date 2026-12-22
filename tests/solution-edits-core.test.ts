import { describe, expect, it } from "vitest";
import { applySolutionEdits, editKey, isSafeSourceMatch, parseEditKey } from "../scripts/notes-pipeline/hsc/solutionEditsCore";

const ID = "11111111-2222-3333-4444-555555555555";

describe("editKey", () => {
  it("keys an English edit by the question id alone", () => {
    expect(editKey({ id: ID, why: "w", find: "a", replace: "b" })).toBe(ID);
  });
  it("keys a translation edit by id and language, so it never shares the English text", () => {
    expect(editKey({ id: ID, lang: "hi", why: "w", find: "a", replace: "b" })).toBe(`${ID}#hi`);
  });
  it("round-trips", () => {
    expect(parseEditKey(`${ID}#hi`)).toEqual({ id: ID, lang: "hi" });
    expect(parseEditKey(ID)).toEqual({ id: ID, lang: null });
  });
});

describe("applySolutionEdits", () => {
  it("applies an English and a Hindi edit of one row to their own texts", () => {
    const live = new Map([
      [ID, "x = 2NaOH gives phenol"],
      [`${ID}#hi`, "x = 2NaOH से फ़ीनॉल"],
    ]);
    const { after, problems } = applySolutionEdits(
      [
        { id: ID, why: "balance", find: "2NaOH", replace: "2NaOH + NaCl" },
        { id: ID, lang: "hi", why: "balance", find: "2NaOH", replace: "2NaOH + NaCl" },
      ],
      live,
    );
    expect(problems).toEqual([]);
    expect(after.get(ID)).toBe("x = 2NaOH + NaCl gives phenol");
    expect(after.get(`${ID}#hi`)).toBe("x = 2NaOH + NaCl से फ़ीनॉल");
  });

  it("applies several edits to one text in order", () => {
    const live = new Map([[ID, "a b c"]]);
    const { after, problems } = applySolutionEdits(
      [
        { id: ID, why: "1", find: "a", replace: "A" },
        { id: ID, why: "2", find: "A b", replace: "AB" },
      ],
      live,
    );
    expect(problems).toEqual([]);
    expect(after.get(ID)).toBe("AB c");
  });

  it("refuses a find that is missing or repeated, and an edit without a why", () => {
    const live = new Map([[ID, "aa b"], [`${ID}#hi`, "c"]]);
    const { problems } = applySolutionEdits(
      [
        { id: ID, why: "x", find: "a", replace: "z" },
        { id: ID, lang: "hi", why: "x", find: "q", replace: "z" },
        { id: ID, why: " ", find: "b", replace: "y" },
      ],
      live,
    );
    expect(problems.some((p) => p.includes("occurs 2 times"))).toBe(true);
    expect(problems.some((p) => p.includes(`${ID}#hi`) && p.includes("occurs 0 times"))).toBe(true);
    expect(problems.some((p) => p.includes("needs a \"why\""))).toBe(true);
  });

  it("refuses an edit whose text was not read", () => {
    const { problems } = applySolutionEdits([{ id: ID, lang: "hi", why: "x", find: "a", replace: "b" }], new Map());
    expect(problems).toEqual([`${ID}#hi: no live solution`]);
  });

  it("treats $ patterns in replace literally", () => {
    const live = new Map([[ID, "cost x"]]);
    const { after } = applySolutionEdits([{ id: ID, why: "w", find: "x", replace: "$& $1" }], live);
    expect(after.get(ID)).toBe("cost $& $1");
  });
});

/**
 * 2026-12-22 (MP Board 12 notes): f0ec1be0's whole answer was "True.", found in 11 source files,
 * up to 4 times in one. Matched by its whole text, the edit would have rewritten every "True."
 * answer of the board. A source copy is only safe to rewrite when the text names one row.
 */
describe("isSafeSourceMatch", () => {
  it("accepts one copy, or one copy in each of up to 3 files", () => {
    expect(isSafeSourceMatch([{ hits: 1 }])).toBe(true);
    expect(isSafeSourceMatch([{ hits: 1 }, { hits: 1 }, { hits: 1 }])).toBe(true);
  });
  it("refuses a text found twice in one file", () => {
    expect(isSafeSourceMatch([{ hits: 2 }])).toBe(false);
  });
  it("refuses a text found in more than 3 files", () => {
    expect(isSafeSourceMatch([{ hits: 1 }, { hits: 1 }, { hits: 1 }, { hits: 1 }])).toBe(false);
  });
  it("refuses no copy at all", () => {
    expect(isSafeSourceMatch([])).toBe(false);
  });
});
