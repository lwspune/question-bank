import { describe, expect, it } from "vitest";
import { answerFor, parseCuetKey, type CuetKey } from "../scripts/cuet/lib";

// Real lines from NTA's final keys (pdftotext -layout), C:\Vilas\PYQVault\CUET_UG\keys.

// 2026: question id (12 digits) -> correct OPTION ID (13 digits); a comma joins two accepted.
const KEY_2026 = `
Exam Date: 11-05-2026 (First)        NATIONAL TESTING AGENCY
                               Subject : 101 - English
Question Id.  Key                          Question Id.  Key
226895771725 2268952992331                 226895771772 2268952992512
226895771726 2268952992333                 226895771773 2268952992513
226895771766 2268952992489, 2268952992491
226895775439 Drop
`;

// 2025 and 2024 (CBT): question id -> option NUMBER; "1,4" two accepted.
const KEY_2025 = `
Exam Date: 13.05.2025 (First )                                      Subject :101 - English
Question Id.  Key                               Question Id.  Key
226895668074 3                                  226895668122 2
226895668079 1,4
226895672531    Drop            226895672566 1
`;

// 2023: three columns, question id (10) -> option id (11); a second accepted id
// wraps onto the next line in the same column.
const KEY_2023 = `
Question ID  Correct Option ID    Question ID  Correct Option ID    Question ID  Correct Option ID
Exam Date : 21.05.2023 Shift : 1  Exam Date : 21.05.2023 Shift : 1  Exam Date : 21.05.2023 Shift : 1
Subject : English (101)
                                  Subject : General Test (501)      Subject : General Test (501)
6323865326   63238621302          6323865376   63238621504          6323865430   63238621717,
6323865327   63238621305
6323865328   63238621310          6323865377   63238621506                       63238621719
6323865353   DROP
`;

const opts = (base: string, n = 4) => Array.from({ length: n }, (_, i) => String(BigInt(base) + BigInt(i)));

// 2023, later pages: option ids the SAME length as question ids (10 digits).
const KEY_2023_SAME_LENGTH = `
Question ID  Correct Option ID    Question ID  Correct Option ID    Question ID  Correct Option ID
4855844479      48558417915        4855841761   4855847041           4855843145   48558412579
4855844480      48558417920        4855841762   4855847045           4855843146   48558412583
`;

describe("parseCuetKey: option-id keys (2023, 2026)", () => {
  const k26 = parseCuetKey(KEY_2026, { answers: "option-id" });
  const k23 = parseCuetKey(KEY_2023, { answers: "option-id" });
  const k23b = parseCuetKey(KEY_2023_SAME_LENGTH, { answers: "option-id" });

  it("pairs each question id with its answer option id, column by column", () => {
    expect(k26.optionAnswers.get("226895771725")).toEqual(["2268952992331"]);
    expect(k26.optionAnswers.get("226895771772")).toEqual(["2268952992512"]);
    expect(k23.optionAnswers.get("6323865376")).toEqual(["63238621504"]);
  });

  it("reads two accepted answers on one line", () => {
    expect(k26.optionAnswers.get("226895771766")).toEqual(["2268952992489", "2268952992491"]);
  });

  it("attaches a wrapped second answer to the question above it in the same column", () => {
    expect(k23.optionAnswers.get("6323865430")).toEqual(["63238621717", "63238621719"]);
    expect(k23.optionAnswers.get("6323865328")).toEqual(["63238621310"]);
    expect(k23.optionAnswers.get("6323865377")).toEqual(["63238621506"]);
  });

  it("does not take an option id for a question id when both are 10 digits", () => {
    expect(k23b.optionAnswers.get("4855841761")).toEqual(["4855847041"]);
    expect(k23b.qids.has("4855847041")).toBe(false);
    expect(k23b.optionAnswers.get("4855843146")).toEqual(["48558412583"]);
  });

  it("records dropped questions in either spelling", () => {
    expect(k26.dropped.has("226895775439")).toBe(true);
    expect(k23.dropped.has("6323865353")).toBe(true);
    expect(k26.qids.has("226895775439")).toBe(true);
  });

  it("does not read a date or a subject code as an id", () => {
    expect([...k23.qids].every((q) => q.length === 10)).toBe(true);
  });
});

describe("parseCuetKey: option-number keys (2024 CBT, 2025)", () => {
  const k = parseCuetKey(KEY_2025, { answers: "option-number", qidDigits: 12 });
  it("maps each question id to its option number, two numbers, or a drop", () => {
    expect(k.numbered.get("226895668074")).toEqual({ kind: "single", option: 3 });
    expect(k.numbered.get("226895668122")).toEqual({ kind: "single", option: 2 });
    expect(k.numbered.get("226895668079")).toEqual({ kind: "multi", options: [1, 4] });
    expect(k.dropped.has("226895672531")).toBe(true);
    expect(k.numbered.get("226895672566")).toEqual({ kind: "single", option: 1 });
  });

  it("keeps a medium-tagged line (an extra answer accepted for one language's candidates) apart from the answer", () => {
    // Real: 2025 Psychology, 16 May. English answer 2; Punjabi-medium candidates also got 4.
    const text = `${KEY_2025}\n226895681939 2\n226895681939 2,4                (Punjabi)\n`;
    const k2 = parseCuetKey(text, { answers: "option-number", qidDigits: 12 });
    expect(k2.numbered.get("226895681939")).toEqual({ kind: "single", option: 2 });
    expect(k2.mediumVariants.get("226895681939")).toEqual([{ medium: "Punjabi", value: { kind: "multi", options: [2, 4] } }]);
  });

  it("a medium-tagged drop is that medium's allowance, not a drop for everyone", () => {
    // Real: 2025, "226895695063    Drop            (Hindi)".
    const k2 = parseCuetKey(`226895695063 2\n226895695063    Drop            (Hindi)\n`, { answers: "option-number", qidDigits: 12 });
    expect(k2.dropped.has("226895695063")).toBe(false);
    expect(answerFor(k2, { qid: "226895695063" })).toEqual({ kind: "single", option: 2 });
    expect(k2.mediumVariants.get("226895695063")).toEqual([{ medium: "Hindi", value: { kind: "dropped" } }]);
  });

  it("an id listed twice with different untagged answers is a conflict: parsing goes on, asking for it throws", () => {
    // Real: 2025, 226895695359 is "3", then ten language-tagged "1"s, one of which lost its tag in extraction.
    const k2 = parseCuetKey(`${KEY_2025}\n226895668074 2\n`, { answers: "option-number", qidDigits: 12 });
    expect(k2.numbered.get("226895668122")).toEqual({ kind: "single", option: 2 });
    expect(() => answerFor(k2, { qid: "226895668074" })).toThrow(/conflicting/);
  });

  it("a question whose only answers are medium-tagged is a conflict, never silently missing", () => {
    const k2 = parseCuetKey(`226895681940 3   (Hindi)\n`, { answers: "option-number", qidDigits: 12 });
    expect(() => answerFor(k2, { qid: "226895681940" })).toThrow(/conflicting|medium/);
  });
});

describe("answerFor: one row's answer from the key", () => {
  const k26: CuetKey = parseCuetKey(KEY_2026, { answers: "option-id" });
  const k25: CuetKey = parseCuetKey(KEY_2025, { answers: "option-number", qidDigits: 12 });

  it("option-id key: the option whose id the key lists", () => {
    // options ...329-...332; the key lists ...331 (option 3). (...333 belongs to the next question.)
    expect(answerFor(k26, { qid: "226895771725", optionIds: opts("2268952992329") })).toEqual({ kind: "single", option: 3 });
  });

  it("option-id key: two listed ids are two accepted answers", () => {
    expect(answerFor(k26, { qid: "226895771766", optionIds: opts("2268952992488") })).toEqual({ kind: "multi", options: [2, 4] });
  });

  it("option-id key: a dropped question", () => {
    expect(answerFor(k26, { qid: "226895775439", optionIds: opts("2268952999990") })).toEqual({ kind: "dropped" });
  });

  it("option-id key: refuses a row whose option ids were not transcribed", () => {
    expect(() => answerFor(k26, { qid: "226895771725" })).toThrow(/option ids/);
  });

  it("option-id key: refuses a question in the key none of whose options is listed (a misread option id)", () => {
    expect(() => answerFor(k26, { qid: "226895771725", optionIds: opts("2268950000000") })).toThrow(/none of its option ids/);
  });

  it("either key: an id the key does not hold is undefined (a misread question id surfaces as NO_KEY)", () => {
    expect(answerFor(k26, { qid: "226895700000", optionIds: opts("2268950000000") })).toBeUndefined();
    expect(answerFor(k25, { qid: "226895600000" })).toBeUndefined();
  });

  it("option-number key: looked up by question id", () => {
    expect(answerFor(k25, { qid: "226895668079" })).toEqual({ kind: "multi", options: [1, 4] });
    expect(answerFor(k25, { qid: "226895672531" })).toEqual({ kind: "dropped" });
  });
});
