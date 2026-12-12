import { describe, expect, it } from "vitest";
import { answerFor, cuetPaperIssues, keySectionFor, parseCuetKey, parseOmrKey, sittingOf, withPrintNotes, type CuetKey, type CuetPaper, type CuetRow } from "../scripts/cuet/lib";
import { hasHindi, omrOf, paperById, pyqNote, rowsIn } from "../scripts/cuet/config";

// Real lines from NTA's final keys (pdftotext -layout), C:\Vilas\PYQVault\PYQs\CUET_UG\keys.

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

  it("does not call a question listed twice a conflict when each listing wraps the same second answer", () => {
    // Real: 2023 Chemistry 4855841952 sits in two key tables, each "4855847805," with 4855847807 on the next line.
    const text = `
Question ID  Correct Option ID    Question ID  Correct Option ID    Question ID  Correct Option ID
4855844670      48558418679        4855841952   4855847805,          4855843334   48558413334

                                                4855847807           4855843335   48558413337
Question ID  Correct Option ID    Question ID  Correct Option ID    Question ID  Correct Option ID
4855844717   48558418865          4855841952      4855847805,        4855843334      48558413334

4855844718   48558418870                          4855847807         4855843335      48558413337
`;
    const k = parseCuetKey(text, { answers: "option-id" });
    expect(k.conflicts.has("4855841952")).toBe(false);
    expect(k.optionAnswers.get("4855841952")).toEqual(["4855847805", "4855847807"]);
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

  it("a mismatch never prints the key's option id (the error is read before the paper is solved)", () => {
    let msg = "";
    try { answerFor(k26, { qid: "226895771725", optionIds: opts("2268950000000") }); } catch (e) { msg = (e as Error).message; }
    expect(msg).toMatch(/none of its option ids/);
    expect(msg).not.toContain("2268952992331");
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

describe("sittingOf: the key section a question id sits under", () => {
  const K26 = [
    "Exam Date: 11-05-2026 (First)        NATIONAL TESTING AGENCY",
    "                               Subject : 101 - English",
    "Question Id.  Key                          Question Id.  Key",
    "226895771725 2268952992331                 226895771772 2268952992512",
    "Exam Date: 24-05-2026 (Second) Subject : 322 - Physics",
    "Question Id.  Key           Question Id.  Key",
    "226895791657 2268953070049  226895791702 2268953070230",
  ].join("\n");
  const K25 = [
    "Exam Date: 13.05.2025 (First )                                      Subject :101 - English",
    "Question Id.  Key                               Question Id.  Key",
    "226895668074 3                                  226895668122 2",
  ].join("\n");
  const K23 = [
    "Question ID  Correct Option ID    Question ID  Correct Option ID    Question ID  Correct Option ID",
    "Exam Date : 21.05.2023 Shift : 1  Exam Date : 21.05.2023 Shift : 1  Exam Date : 21.05.2023 Shift : 2",
    "Subject : English (101)",
    "                                  Subject : General Test (501)      Subject : Physics (322)",
    "6323865326   63238621302          6323865376   63238621504          6323865430   63238621717,",
  ].join("\n");

  it("2026: the nearest header above, date and shift word", () => {
    expect(sittingOf(K26, "226895771772")).toEqual({ date: "2026-05-11", shift: 1, subject: "101 - English" });
    expect(sittingOf(K26, "226895791702")).toEqual({ date: "2026-05-24", shift: 2, subject: "322 - Physics" });
  });
  it("2025: dotted date, '(First )'", () => {
    expect(sittingOf(K25, "226895668122")).toEqual({ date: "2025-05-13", shift: 1, subject: "101 - English" });
  });
  it("2025: a right-column id the layout printed far left of its header still counts", () => {
    const shifted = [
      "Exam Date: 13.05.2025 (Second)                                      Subject :322 - Physics",
      "Question Id.  Key                                Question Id.  Key",
      "226895671222 4                  226895671268 3",
    ].join("\n");
    expect(sittingOf(shifted, "226895671268")).toEqual({ date: "2025-05-13", shift: 2, subject: "322 - Physics" });
  });
  it("2023: the header of the id's own column", () => {
    expect(sittingOf(K23, "6323865326")).toEqual({ date: "2023-05-21", shift: 1, subject: "English (101)" });
    expect(sittingOf(K23, "6323865376")).toEqual({ date: "2023-05-21", shift: 1, subject: "General Test (501)" });
    expect(sittingOf(K23, "6323865430")).toEqual({ date: "2023-05-21", shift: 2, subject: "Physics (322)" });
  });
  it("2024 online key: the date line prints no shift, so the sitting is the date alone (shift 0)", () => {
    const K24 = [
      "\fExam Date : 19.07.2024          NATIONAL TESTING AGENCY                Subject :501 - General Test",
      "                                                                                  Page 135",
      "   Question Id. Key                CUET (UG) 2024 : Final Answer Keys",
      "             ENGLISH",
      "                          Question Id. Key",
      "4641992290 3                        ENGLISH",
      "4641992292 2            4641992335 4",
    ].join("\n");
    expect(sittingOf(K24, "4641992290")).toEqual({ date: "2024-07-19", shift: 0, subject: "501 - General Test" });
    expect(sittingOf(K24, "4641992335")).toEqual({ date: "2024-07-19", shift: 0, subject: "501 - General Test" });
  });
  it("an id the key does not hold: undefined; an option id is not a question id", () => {
    expect(sittingOf(K26, "999999999999")).toBeUndefined();
    expect(sittingOf(K26, "2268953070049")).toBeUndefined();
  });
});

describe("cuetPaperIssues: a transcription before anything is solved", () => {
  const TAX = [{ name: "Electric Charges and Fields", subtopics: ["Electric Flux and Gauss's Law"] }];
  const row = (n: number, extra: Record<string, unknown> = {}) => ({
    ref: String(n),
    qid: String(226895791656 + n),
    optionIds: [0, 1, 2, 3].map((k) => String(2268953070049n + BigInt(4 * (n - 1) + k))),
    chapter: "Electric Charges and Fields",
    subtopic: "Electric Flux and Gauss's Law",
    text: `Charge ${n} C is enclosed. The flux is`,
    options: ["zero", "q/e0", "2q", "q/2"],
    hi: { text: `${n} C आवेश घिरा है। फ्लक्स है`, options: ["शून्य", "q/e0", "2q", "q/2"] },
    ...extra,
  });
  const paper = (rows: unknown[]): CuetPaper => ({ paper: "2026-physics", rows: rows as CuetPaper["rows"] });
  const opts = { taxonomy: TAX, hindi: true, count: 2 };

  it("a clean paper has no issues", () => {
    expect(cuetPaperIssues(paper([row(1), row(2)]), opts)).toEqual([]);
  });
  it("names an unknown chapter or subtopic", () => {
    const out = cuetPaperIssues(paper([row(1, { chapter: "Optics" }), row(2, { subtopic: "Lenses" })]), opts);
    expect(out.join("\n")).toMatch(/Q1: chapter "Optics"/);
    expect(out.join("\n")).toMatch(/Q2: subtopic "Lenses"/);
  });
  it("needs four consecutive option ids and ids in printed order", () => {
    const bad = row(2, { optionIds: ["2268953070053", "2268953070054", "2268953070056", "2268953070057"] });
    expect(cuetPaperIssues(paper([row(1), bad]), opts).join("\n")).toMatch(/Q2: option ids are not four consecutive/);
    const skip = row(2, { qid: "226895791600" });
    expect(cuetPaperIssues(paper([row(1), skip]), opts).join("\n")).toMatch(/Q2: question id .* does not follow/);
  });
  it("counts rows and refuses an answer-shaped field", () => {
    expect(cuetPaperIssues(paper([row(1)]), opts).join("\n")).toMatch(/1 rows, expected 2/);
    expect(cuetPaperIssues(paper([row(1), row(2, { answer: "A" })]), opts).join("\n")).toMatch(/answer-shaped/);
  });
  it("Hindi: a question that is maths alone needs no Devanagari (its words sit inside \( \))", () => {
    const m = String.raw`\(\displaystyle\int_{-\pi/2}^{\pi/2} \frac{\cos x}{1 + e^x}\,dx =\)`;
    expect(cuetPaperIssues(paper([row(1), row(2, { text: m, hi: { text: m, options: ["zero", "q/e0", "2q", "q/2"] } })]), opts)).toEqual([]);
  });
  it("Hindi: required when the paper prints it, Devanagari, 4 options", () => {
    expect(cuetPaperIssues(paper([row(1), row(2, { hi: undefined })]), opts).join("\n")).toMatch(/Q2: no Hindi/);
    expect(cuetPaperIssues(paper([row(1), row(2, { hi: { text: "Charge is enclosed", options: ["a", "b", "c", "d"] } })]), opts).join("\n")).toMatch(/Q2: Hindi text carries no Devanagari/);
    expect(cuetPaperIssues(paper([row(1), row(2, { hi: { text: "घिरा", options: ["a", "b", "c"] } })]), opts).join("\n")).toMatch(/Q2: Hindi has 3 options/);
    expect(cuetPaperIssues(paper([row(1), row(2, { hi: undefined })]), { ...opts, hindi: false })).toEqual([]);
  });
  it("Hindi: a number that differs from the English is an issue unless a printNote explains it", () => {
    const differ = { hi: { text: "2.5 C आवेश घिरा है।", options: ["शून्य", "q/e0", "2q", "q/2"] } };
    expect(cuetPaperIssues(paper([row(1), row(2, differ)]), opts).join("\n")).toMatch(/Q2: text numbers differ/);
    expect(cuetPaperIssues(paper([row(1), row(2, { ...differ, printNote: "The Hindi paper prints 2.5 C." })]), opts)).toEqual([]);
  });
  it("Hindi: a leading zero is the same number (April 01, 2024 vs 1 अप्रैल, 2024)", () => {
    const dated = { text: "On April 01, 2024, 2 C is enclosed.", hi: { text: "1 अप्रैल, 2024 को 2 C आवेश घिरा है।", options: ["शून्य", "q/e0", "2q", "q/2"] } };
    expect(cuetPaperIssues(paper([row(1), row(2, dated)]), opts)).toEqual([]);
  });
});

describe("rowsIn: how many questions a paper prints", () => {
  it("50 by default; a paper with optional sections prints its core plus every section", () => {
    expect(rowsIn(paperById("2026-physics"))).toBe(50);
    expect(rowsIn(paperById("2026-accountancy"))).toBe(55);
    expect(rowsIn(paperById("2023-general-test"))).toBe(60);
  });
});

describe("keySectionFor: each row's answer from the key, as a KeySection for assemblePaper", () => {
  const k = parseCuetKey(KEY_2026, { answers: "option-id" });
  it("resolves rows and reports a misread option id or an id the key lacks", () => {
    const res = keySectionFor(k, [
      { ref: "1", qid: "226895771725", optionIds: opts("2268952992329") },
      { ref: "2", qid: "226895771725", optionIds: opts("2268952992400") },
      { ref: "3", qid: "999999999999", optionIds: opts("2268952992329") },
    ]);
    expect(res.section.answers.get("226895771725")).toEqual({ kind: "single", option: 3 });
    expect(res.issues.join("\n")).toMatch(/Q2: .*re-read the option ids/);
    expect(res.issues.join("\n")).toMatch(/Q3: question id 999999999999 is not in the key/);
  });
});

describe("withPrintNotes", () => {
  const row = (ref: string, printNote?: string) =>
    ({ ref, qid: "1", optionIds: [], chapter: "", subtopic: "", text: "", options: [], ...(printNote ? { printNote } : {}) }) as CuetRow;

  it("makes a notice from a printNote, saying the two languages differ", () => {
    const out = withPrintNotes([row("1"), row("2", "Hindi prints 2.5.")], []);
    expect(out).toEqual([{ ref: "2", notice: "The Hindi and English versions of this question differ. Hindi prints 2.5." }]);
  });

  it("joins an adjudication's own notice and keeps its other fields", () => {
    const out = withPrintNotes([row("3", "Hindi prints 4.")], [{ ref: "3", notice: "Read 1 as I.", solution: "S" }]);
    expect(out).toEqual([{ ref: "3", notice: "Read 1 as I. The Hindi and English versions of this question differ. Hindi prints 4.", solution: "S" }]);
  });

  it("does not change the adjudications it was given", () => {
    const adj = [{ ref: "3", notice: "x" }];
    withPrintNotes([row("3", "y")], adj);
    expect(adj[0].notice).toBe("x");
  });
});

describe("hasHindi", () => {
  it("is true for a 2025-2026 subject paper and false for 2023-2024", () => {
    expect(hasHindi(paperById("2026-biology"))).toBe(true);
    expect(hasHindi(paperById("2025-physics"))).toBe(true);
    expect(hasHindi(paperById("2024-physics"))).toBe(false);
  });
  it("is false for English, whose paper is printed in English alone every year", () => {
    expect(hasHindi(paperById("2026-english"))).toBe(false);
    expect(hasHindi(paperById("2025-english"))).toBe(false);
  });
});

// 2024 OFFLINE (OMR) subjects: keyed by subject code, medium, booklet set and booklet
// question number. scripts/cuet/omr_key.py turns NTA's PDF into this table.
describe("parseOmrKey: the 2024 offline (OMR) key table", () => {
  const H = "page\tcode\tsubject\tmedium\tdate\tbooklet\tq\tkey";
  const line = (page: number, code: string, medium: string, booklet: string, q: number, key: string, date = "2024-05-16") =>
    [page, code, code === "322" ? "Physics" : "Chemistry", medium, date, booklet, q, key].join("\t");
  const TSV = [
    H,
    line(5, "322", "Assamese", "A", 1, "3"),
    line(5, "322", "Assamese", "A", 2, "2,3"),
    line(5, "322", "Assamese", "A", 3, "Drop"),
    line(5, "322", "Assamese", "B", 1, "4"),
    line(5, "322", "Assamese", "B", 2, "4"),
    line(5, "322", "Assamese", "B", 3, "4"),
    line(6, "322", "English", "A", 1, "1"),
    line(6, "322", "English", "A", 2, "1"),
    line(6, "322", "English", "A", 3, "1"),
    line(1, "306", "English", "A", 1, "1", "2024-05-15"),
    line(1, "306", "English", "A", 2, "2", "2024-05-15"),
    line(2, "306", "English", "A", 1, "3", "2024-05-15"),
    line(2, "306", "English", "A", 2, "4", "2024-05-15"),
    line(3, "306", "Hindi", "A", 1, "1", "2024-05-15"),
    line(3, "306", "Hindi", "A", 3, "1", "2024-05-15"),
  ].join("\n");

  it("reads one booklet, keyed by its question number, with its date and subject", () => {
    const o = parseOmrKey(TSV, { code: "322", medium: "Assamese", booklet: "A" });
    expect(o).toMatchObject({ page: 5, date: "2024-05-16", subject: "322 - Physics (Assamese)", count: 3 });
    expect(answerFor(o.key, { qid: "1" })).toEqual({ kind: "single", option: 3 });
    expect(answerFor(o.key, { qid: "2" })).toEqual({ kind: "multi", options: [2, 3] });
    expect(answerFor(o.key, { qid: "3" })).toEqual({ kind: "dropped" });
    expect(answerFor(o.key, { qid: "4" })).toBeUndefined();
  });
  it("never mixes in another booklet set or medium", () => {
    expect(answerFor(parseOmrKey(TSV, { code: "322", medium: "Assamese", booklet: "B" }).key, { qid: "1" })).toEqual({ kind: "single", option: 4 });
    expect(answerFor(parseOmrKey(TSV, { code: "322", medium: "English", booklet: "A" }).key, { qid: "1" })).toEqual({ kind: "single", option: 1 });
  });
  it("a booklet printed on two pages with different keys must have its page pinned", () => {
    expect(() => parseOmrKey(TSV, { code: "306", medium: "English", booklet: "A" })).toThrow(/pages 1, 2.*pin/);
    expect(answerFor(parseOmrKey(TSV, { code: "306", medium: "English", booklet: "A", page: 2 }).key, { qid: "1" })).toEqual({ kind: "single", option: 3 });
  });
  it("refuses a booklet the table lacks, or one with a gap in its question numbers", () => {
    expect(() => parseOmrKey(TSV, { code: "322", medium: "Odia", booklet: "A" })).toThrow(/no booklet/);
    expect(() => parseOmrKey(TSV, { code: "306", medium: "Hindi", booklet: "A" })).toThrow(/Q2 missing/);
  });
});

describe("cuetPaperIssues: an OMR paper has no NTA ids", () => {
  const TAX = [{ name: "Electric Charges and Fields", subtopics: ["Electric Flux and Gauss's Law"] }];
  const row = (n: number, extra: Record<string, unknown> = {}) => ({
    ref: String(n), qid: String(n), optionIds: [], chapter: "Electric Charges and Fields", subtopic: "Electric Flux and Gauss's Law",
    text: `Charge ${n} C is enclosed. The flux is`, options: ["zero", "q/e0", "2q", "q/2"], ...extra,
  });
  const paper = (rows: unknown[]): CuetPaper => ({ paper: "2024-physics", rows: rows as CuetPaper["rows"] });
  const opts = { taxonomy: TAX, hindi: false, count: 2, omr: true };
  it("its question id is the booklet question number, in order, and it needs no option ids", () => {
    expect(cuetPaperIssues(paper([row(1), row(2)]), opts)).toEqual([]);
    expect(cuetPaperIssues(paper([row(1), row(2, { qid: "3" })]), opts).join("\n")).toMatch(/Q2: booklet question number 3/);
  });
});

describe("cuetPaperIssues: a computer-based paper keyed by option NUMBER may print no option ids", () => {
  const TAX = [{ name: "Numerical Ability", subtopics: ["Averages"] }];
  const row = (n: number, extra: Record<string, unknown> = {}) => ({
    ref: String(n), qid: String(4641992289 + n), optionIds: [], chapter: "Numerical Ability", subtopic: "Averages",
    text: `Average ${n}`, options: ["1", "2", "3", "4"], ...extra,
  });
  const paper = (rows: unknown[]): CuetPaper => ({ paper: "2024-general-test", rows: rows as CuetPaper["rows"] });
  const base = { taxonomy: TAX, hindi: false, count: 2 };
  it("accepts empty option ids when the key answers by option number, and still checks the question ids", () => {
    expect(cuetPaperIssues(paper([row(1), row(2)]), { ...base, keyByNumber: true })).toEqual([]);
    expect(cuetPaperIssues(paper([row(1), row(2, { qid: "x" })]), { ...base, keyByNumber: true }).join("\n")).toMatch(/Q2: no NTA question id/);
  });
  it("still refuses option ids that are printed but broken, and empty ids when the key needs them", () => {
    expect(cuetPaperIssues(paper([row(1), row(2, { optionIds: ["5", "7", "8", "9"] })]), { ...base, keyByNumber: true }).join("\n")).toMatch(/Q2: option ids are not four consecutive/);
    expect(cuetPaperIssues(paper([row(1), row(2)]), base).join("\n")).toMatch(/Q1: option ids are not four consecutive/);
  });
});

describe("omrOf: which 2024 papers are OMR booklets", () => {
  it("names the subject code, the booklet's medium and set; CBT papers have none", () => {
    expect(omrOf(paperById("2024-physics"))).toMatchObject({ code: "322", medium: "Assamese", booklet: "A" });
    expect(omrOf(paperById("2025-physics"))).toBeUndefined();
  });
});

describe("pyqNote: the sitting label on a question", () => {
  it("names the shift; an OMR sitting (shift 0) has none", () => {
    expect(pyqNote({ date: "2026-05-24", shift: 2 })).toBe("24 May 2026 Shift 2");
    expect(pyqNote({ date: "2024-05-16", shift: 0 })).toBe("16 May 2024");
  });
});
