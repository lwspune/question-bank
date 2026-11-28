import { describe, expect, it } from "vitest";
import { keyPartOf, looksLikeLegacyHindi, parseKey, splitBooklet, type Line } from "../scripts/ctet/lib";

// ---------------------------------------------------------------------------
// Answer keys. CBSE's final keys are text PDFs (pdftotext -layout): one table
// per set and per part, with a legend for answers that accept more than one
// option. The fixture mirrors the real 2026 layout.
// ---------------------------------------------------------------------------

const KEY = `
   CTET FEB-2026 ANSWER KEY EXAM-DATE-07-02-2026 Page No. 1
   Set :- W PAPER-II-Math & Science
   ----------------------------------------------------------------------
   | QNO ANS | QNO ANS | QNO ANS | QNO ANS |  |  |
   ----------------------------------------------------------------------
   | 1 1 | 26 4 | 51 4 | 76 Z |  |  |
   ----------------------------------------------------------------------
   | 2 3 | 27 E | 52 4 | 77 3 |  |  |
   Set :- W PAPER-II-Social Science
   | 1 1 | 26 4 | 51 2 | 76 1 |  |  |
   Set :- W PAPER-II-01-English
   | 91 2 | 116 DROP |
   Set :- W PAPER-II-02-Hindi
   | 91 4 |
   Set :- W PAPER-II-03-Assamese
   | 91 1 |
   Set :- X PAPER-II-Math & Science
   | 1 4 |
   A=1,2/B=1,3/C=1,4/D=2,3/E=2,4/F=3,4/Z=ALL
`;

describe("keyPartOf", () => {
  it("maps every main-part label CBSE has used to a part", () => {
    expect(keyPartOf("PAPER-I (MAIN)")).toBe("main");
    expect(keyPartOf("PAPER-I MAIN")).toBe("main");
    expect(keyPartOf("PAPER-I- MAIN")).toBe("main");
    expect(keyPartOf("PAPER-I-MAIN")).toBe("main");
    expect(keyPartOf("PAPER-II (MAT.&SCI)")).toBe("math-sci");
    expect(keyPartOf("PAPER-II (MAIN MATH)")).toBe("math-sci"); // contains MAIN: maths must win
    expect(keyPartOf("PAPER-II (MATH)")).toBe("math-sci");
    expect(keyPartOf("PAPER-II-Math & Science")).toBe("math-sci");
    expect(keyPartOf("PAPER-II (SOC.)")).toBe("social");
    expect(keyPartOf("PAPER-II (MAIN SOS)")).toBe("social");
    expect(keyPartOf("PAPER-II (SOS)")).toBe("social");
    expect(keyPartOf("PAPER-II-Social Science")).toBe("social");
  });

  it("maps the English and Hindi language parts and ignores every other language", () => {
    expect(keyPartOf("PAPER-I 01-ENGLISH")).toBe("english");
    expect(keyPartOf("PAPER-II-01-English")).toBe("english");
    expect(keyPartOf("PAPER-II-01-E")).toBe("english");
    expect(keyPartOf("PAPER-I 02-HINDI")).toBe("hindi");
    expect(keyPartOf("PAPER-II-02-Hi")).toBe("hindi");
    expect(keyPartOf("PAPER-I 03-ASSAMESE")).toBeNull();
    expect(keyPartOf("PAPER-II-16-Sanskrit")).toBeNull();
    expect(keyPartOf("PAPER-II-20-Urdu")).toBeNull();
  });
});

describe("parseKey", () => {
  const key = parseKey(KEY);

  it("reads one table per set and part", () => {
    expect([...key.keys()]).toEqual(["W", "X"]);
    expect([...key.get("W")!.keys()]).toEqual(["math-sci", "social", "english", "hindi"]);
  });

  it("reads single answers", () => {
    expect(key.get("W")!.get("math-sci")!.get(1)).toEqual({ kind: "one", option: 1 });
    expect(key.get("W")!.get("math-sci")!.get(52)).toEqual({ kind: "one", option: 4 });
    expect(key.get("W")!.get("social")!.get(51)).toEqual({ kind: "one", option: 2 });
    expect(key.get("X")!.get("math-sci")!.get(1)).toEqual({ kind: "one", option: 4 });
  });

  it("decodes the legend: two accepted, all accepted, dropped", () => {
    expect(key.get("W")!.get("math-sci")!.get(27)).toEqual({ kind: "any", options: [2, 4] });
    expect(key.get("W")!.get("math-sci")!.get(76)).toEqual({ kind: "all" });
    expect(key.get("W")!.get("english")!.get(116)).toEqual({ kind: "drop" });
  });

  it("leaves out the other-language supplements", () => {
    expect(key.get("W")!.has("hindi")).toBe(true);
    expect([...key.get("W")!.values()].some((m) => m.has(91) && m.get(91)!.kind === "one" && (m.get(91) as { option: number }).option === 1)).toBe(false);
  });

  it("refuses an answer token it does not know, instead of guessing", () => {
    expect(() => parseKey("Set :- A PAPER-I (MAIN)\n| 1 Q |")).toThrow(/unknown answer token "Q"/);
  });
});

// ---------------------------------------------------------------------------
// Booklets. The English is read from the PDF's text layer (Hindi spans are
// filtered out upstream by font), as lines in reading order.
// ---------------------------------------------------------------------------

const L = (p: number, t: string, x = 40): Line => ({ p, x, t });

const COVER = [
  L(1, "1. The OMR Answer Sheet is inside this Test Booklet. When you are directed"),
  L(1, "2. The test is of 2 hours duration and consists of 150 questions."),
  L(1, "Part–I : Child Development and Pedagogy (Q. Nos. 1–30)"),
];

describe("splitBooklet", () => {
  it("skips the cover instructions and starts at PART I", () => {
    const out = splitBooklet(
      [
        ...COVER,
        L(2, "PART—I / I", 240),
        L(2, "Direction : Answer the following questions (Q. Nos. 1 to 30) by selecting the correct/most"),
        L(2, "appropriate option."),
        L(2, "1. Dysgraphia is a :"),
        L(2, "(1) Speech disorder"),
        L(2, "(2) Locomotor disorder"),
        L(2, "(3) Neurological disorder characterized by"),
        L(2, "trouble in forming letters and shapes."),
        L(2, "(4) Psychological disorder"),
      ],
      1
    );
    expect(out).toHaveLength(1);
    expect(out[0]).toMatchObject({
      section: "cdp",
      number: 1,
      page: 2,
      stem: "Dysgraphia is a :",
      options: [
        "Speech disorder",
        "Locomotor disorder",
        "Neurological disorder characterized by trouble in forming letters and shapes.",
        "Psychological disorder",
      ],
    });
    expect(out[0].issues).toEqual([]);
  });

  it("drops page furniture: footers, page numbers, set letters, rough-work boxes", () => {
    const out = splitBooklet(
      [
        L(2, "PART - I / - I"),
        L(2, "1. Kinesthetic learners prefer to learn through"),
        L(2, "P-I H", 43),
        L(2, "!SED-24-I! 2", 69),
        L(3, "( 3 )", 253),
        L(3, "P-I/A ( 2 )", 14),
        L(3, "A", 125),
        L(3, "SPACE FOR ROUGH WORK /", 166),
        L(3, "__________."),
        L(3, "(1) movement (2) listening (3) reading (4) observing"),
      ],
      1
    );
    expect(out[0].stem).toBe("Kinesthetic learners prefer to learn through __________.");
    expect(out[0].options).toEqual(["movement", "listening", "reading", "observing"]);
  });

  it("keeps (i)-(iv) statement lists in the stem and takes the last full (1)-(4) run as options", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        L(2, "3. Teachers who are working towards inclusive classrooms :"),
        L(2, "(i) Create curriculum adaptations"),
        L(2, "(ii) Incorporate diverse perspectives"),
        L(2, "Which of the above are correct ?"),
        L(2, "(1) (i), (ii) (2) (i) only"),
        L(2, "(3) (ii) only (4) neither"),
      ],
      1
    );
    expect(out[0].stem).toBe(
      "Teachers who are working towards inclusive classrooms :\n(i) Create curriculum adaptations\n(ii) Incorporate diverse perspectives\nWhich of the above are correct ?"
    );
    expect(out[0].options).toEqual(["(i), (ii)", "(i) only", "(ii) only", "neither"]);
  });

  it("drops a repeated number that carries no English: the Hindi copy of the question", () => {
    const out = splitBooklet(
      [L(2, "PART I"), L(2, "2. Which is right ?"), L(2, "(1) a (2) b (3) c (4) d"), L(2, "2."), L(2, "(1) (2) (3) (4)")],
      1
    );
    expect(out.map((q) => q.number)).toEqual([2]);
    expect(out[0].options).toEqual(["a", "b", "c", "d"]);
  });

  const q = (n: number, p = 2) => [L(p, `${n}. Question ${n} text here ?`), L(p, "(1) w (2) x (3) y (4) z")];
  /** Questions a..b in order, as a real booklet prints them. */
  const run = (a: number, b: number, p = 2) => Array.from({ length: b - a + 1 }, (_, i) => q(a + i, p)).flat();
  const sections = (out: ReturnType<typeof splitBooklet>, ns: number[]) =>
    out.filter((d) => ns.includes(d.number)).map((d) => [d.number, d.section]);

  it("Paper I: 1-30 CDP, 31-60 Mathematics, 61-90 EVS, 91-150 English language", () => {
    const out = splitBooklet([L(2, "PART I"), ...run(1, 150)], 1);
    expect(out).toHaveLength(150);
    expect(sections(out, [30, 31, 60, 61, 90, 91, 121])).toEqual([
      [30, "cdp"],
      [31, "maths"],
      [60, "maths"],
      [61, "evs"],
      [90, "evs"],
      [91, "english-l1"],
      [121, "english-l2"],
    ]);
  });

  it("Paper II: the first run of 31-90 is Maths & Science, the second Social Studies", () => {
    const out = splitBooklet([L(2, "PART I"), ...run(1, 90), L(9, "PART - III"), ...run(31, 91, 9)], 2);
    expect(out).toHaveLength(151);
    expect(sections(out, [30, 31, 90, 91])).toEqual([
      [30, "cdp"],
      [31, "math-sci"],
      [90, "math-sci"],
      [31, "social"],
      [90, "social"],
      [91, "english-l1"],
    ]);
  });

  it("skips the 'Candidates have to do Question Nos. 31 to 90 EITHER...' notice up to the next PART", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        ...q(30),
        L(13, "Can di dates have to do Ques tion Nos. 31 to 90 Ei ther from Part—II (Math e mat ics and"),
        L(13, "Sci ence) Or from Part—III (Social Studies/So cial Science)."),
        L(13, "PART—II / II"),
        ...q(31, 13),
      ],
      2
    );
    expect(out.map((d) => d.number)).toEqual([30, 31]);
    expect(out[0].options).toEqual(["w", "x", "y", "z"]);
  });

  it("a passage direction becomes the context of the questions it names, not the tail of an option", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        ...q(90),
        L(20, "PART - IV"),
        L(20, "Directions : Read the passage given below and answer the questions that follow (Q. Nos. 91 to 92) :"),
        L(20, "The cage-bird sang of freedom."),
        L(20, "It never flew."),
        ...q(91, 20),
        ...q(92, 20),
        ...q(93, 21),
      ],
      1
    );
    const by = new Map(out.map((d) => [d.number, d]));
    expect(by.get(90)!.options).toEqual(["w", "x", "y", "z"]);
    // Soft-wrapped, like all prose; a poem's real line breaks are restored by the agents from the page.
    expect(by.get(91)!.context).toBe("The cage-bird sang of freedom. It never flew.");
    expect(by.get(92)!.context).toBe("The cage-bird sang of freedom. It never flew.");
    expect(by.get(93)!.context).toBeUndefined();
    // The printed lines too, so a poem can keep its line breaks without anyone retyping it.
    expect(by.get(91)!.contextLines).toEqual(["The cage-bird sang of freedom.", "It never flew."]);
  });

  it("does not mistake the cover's 'Part–I : Child Development...' line for the PART I header", () => {
    const out = splitBooklet(
      [
        L(1, "Part–I : Child Development and Pedagogy (Q. Nos. 1–30)"),
        L(1, "6. Part–IV contains 30 questions for Language–I and Part–V contains 30"),
        L(1, "questions for Language–II. In this Test Booklet, only questions"),
        L(2, "PART—I / I"),
        ...q(1),
      ],
      1
    );
    expect(out.map((d) => d.number)).toEqual([1]);
  });

  it("stops at the back-cover instructions, which are numbered from 1 again", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        ...q(150, 46),
        L(48, "READ THE FOL LOW ING IN STRUC TIONS CARE FULLY :"),
        L(48, "1. The manner in which the different questions are to be answered has"),
        L(48, "been explained in the Test Booklet which you should read carefully."),
        L(48, "(1) a (2) b (3) c (4) d"),
      ],
      1
    );
    expect(out.map((d) => d.number)).toEqual([150]);
  });

  it("a question number at or below 90 after the language parts is back matter, not a new question", () => {
    const out = splitBooklet([L(2, "PART I"), ...q(150, 46), ...q(2, 48)], 1);
    expect(out.map((d) => d.number)).toEqual([150]);
  });

  it("drops the 2026 running footer 'CEF–26–I (S)/P1 46' and 'P.T.O.'", () => {
    const out = splitBooklet(
      [L(2, "PART I"), L(2, "7. Which is right ?"), L(2, "CEF–26–I (S)/P1 46 H H H"), L(2, "[ P.T.O."), L(3, "(1) a (2) b (3) c (4) d")],
      1
    );
    expect(out[0].stem).toBe("Which is right ?");
    expect(out[0].options).toEqual(["a", "b", "c", "d"]);
  });

  it("drops the Dec 2024 and Paper II footers 'DET–24–II (L) 71 [ P.T.O.' and 'ACF-26-II/O ( 49 )' inside a passage", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        L(2, "Directions : Read the passage and answer the questions that follow (Q. Nos. 1 to 1) :"),
        L(2, "Food gives vital nourishment."),
        L(2, "DET–24–II (L) 71 [ P.T.O."),
        L(3, "It is important that children eat well."),
        L(3, "ACF-26-II/O ( 49 )"),
        L(3, "DET–24–II 80 KC25"),
        L(3, "1. What does food give ?"),
        L(3, "(1) a (2) b (3) c (4) d"),
      ],
      1
    );
    expect(out[0].contextLines).toEqual(["Food gives vital nourishment.", "It is important that children eat well."]);
  });

  it("starts at the first 'Directions : Answer the following questions' when no English PART header is printed", () => {
    const out = splitBooklet(
      [
        ...COVER,
        L(2, "ACF-26-I/K ( 2 )"),
        L(2, "Directions : Answer the following questions by selecting the correct/most appropriate option."),
        ...q(1),
      ],
      1
    );
    expect(out.map((d) => d.number)).toEqual([1]);
  });

  it("the notice ends at its own last line, so a booklet with no PART III header still reads Social Studies", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        ...q(90, 30),
        L(31, "Candidates have to do Question Nos. 31 to 90 Either from Part—II (Mathematics and"),
        L(31, "Science) Or from Part—III (Social Studies/Social Science)."),
        ...q(31, 31),
        ...q(32, 31),
      ],
      2
    );
    expect(out.map((d) => [d.number, d.section])).toEqual([
      [90, "math-sci"],
      [31, "social"],
      [32, "social"],
    ]);
  });

  it("ignores a line of legacy-font Hindi that slipped past the font filter", () => {
    const out = splitBooklet(
      [L(2, "PART I"), L(2, "4. Which is right ?"), L(2, "¬Îc∆U -1 ∞ﬂ¥ ¬Îc∆-U 2 ¬⁄U ∑§Ë •ﬂÁœ"), L(2, "(1) a (2) b (3) c (4) d")],
      1
    );
    expect(out[0].stem).toBe("Which is right ?");
  });

  it("keeps maths symbols: × ÷ √ π ≤ ° are English, not Hindi junk", () => {
    expect(looksLikeLegacyHindi("Find √49 × 3 ÷ 7 when π ≈ 3.14 and x ≤ 5°")).toBe(false);
    expect(looksLikeLegacyHindi("¬Îc∆U -1 ∞ﬂ¥ ¬Îc∆-U 2 ¬⁄U")).toBe(true);
    expect(looksLikeLegacyHindi("‚ÊÕ¸∑§ •Áœª◊ ‚ÈÁŸÁ‡øÃ ∑§⁄UŸ")).toBe(true);
  });

  it("a passage's numbered paragraphs stay in the passage: a number only starts a question if it can come next", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        ...q(120, 69),
        L(70, "IMPORTANT : Candidates should attempt questions from Part-V (Q. No. 121-150), if they"),
        L(70, "have opted for ENGLISH as LANGUAGE-II only."),
        L(70, "Read the given passage and answer the questions that follow, (121-122)"),
        L(70, "1. The loss in earnings that farmers see due to extreme weather events is, by"),
        L(70, "now, accepted as the most widely felt impact."),
        L(70, "2. A significant number of farming households produce food for their own consumption."),
        ...q(121, 70),
        ...q(122, 70),
      ],
      1
    );
    expect(out.map((d) => d.number)).toEqual([120, 121, 122]);
    expect(out[0].options).toEqual(["w", "x", "y", "z"]);
    expect(out[1].context).toBe(
      "1. The loss in earnings that farmers see due to extreme weather events is, by now, accepted as the most widely felt impact.\n2. A significant number of farming households produce food for their own consumption."
    );
  });

  it("drops the LANGUAGE headers and the 'IMPORTANT : Candidates should attempt...' notes", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        ...q(90, 20),
        L(21, "LANGUAGE – I : ENGLISH"),
        L(21, "Direction : Candidates should attempt questions from Part–V (Q. Nos. 121–150), if they have"),
        L(21, "IMPORTANT : Candidates should attempt questions from Part-IV (Q. No. 91-120), if they"),
        L(21, "have opted for ENGLISH as LANGUAGE-I only."),
        ...q(91, 21),
      ],
      1
    );
    expect(out.map((d) => d.number)).toEqual([90, 91]);
    expect(out[0].options).toEqual(["w", "x", "y", "z"]);
  });

  it("an implausible number (a list item, a year) is text, not a new question", () => {
    const out = splitBooklet([L(2, "PART I"), L(2, "7. Arrange in order :"), L(2, "1. Plan"), L(2, "2. Teach"), L(2, "(1) a (2) b (3) c (4) d"), ...q(8)], 1);
    expect(out.map((d) => d.number)).toEqual([7, 8]);
    expect(out[0].stem).toBe("Arrange in order :\n1. Plan\n2. Teach");
  });

  it("skips a trailing run of bare (1)-(4) markers (the Hindi copy's) and takes the run that has text", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        L(2, "71. Which is not caused by excessive use of fertilizer ?"),
        L(2, "(1) Soil erosion (2) Nitrification"),
        L(2, "(3) Eutrophication (4) Biomagnification"),
        L(2, "(1) (2)"),
        L(2, "(3) (4)"),
      ],
      1
    );
    expect(out[0].stem).toBe("Which is not caused by excessive use of fertilizer ?");
    expect(out[0].options).toEqual(["Soil erosion", "Nitrification", "Eutrophication", "Biomagnification"]);
  });

  it("the Hindi language run yields no drafts, and sparse Hindi numbers cannot lose Language II", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        ...run(118, 120, 31),
        // Hindi Language I: few numbers survive the font filter, with stray Latin.
        L(33, "91."),
        L(33, "92. II – the LANGUAGE I part"),
        L(33, "(1) (2) (3) (4)"),
        L(33, "94."),
        L(34, "98."),
        L(36, "114."),
        L(38, "PART V"),
        ...run(121, 122, 38),
      ],
      1
    );
    expect(out.map((d) => [d.number, d.section])).toEqual([
      [118, "english-l1"],
      [119, "english-l1"],
      [120, "english-l1"],
      [121, "english-l2"],
      [122, "english-l2"],
    ]);
  });

  it("takes the English options over the Hindi copy's leftover Latin letters ('A R A R')", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        L(2, "3. Read the following statements :"),
        L(2, "Assertion (A) : Speech depends on physical development."),
        L(2, "Reason (R) : Emotional development is related to physical growth."),
        L(2, "Choose the correct option."),
        L(2, "(1) Both A and R are true and R is the correct explanation of A."),
        L(2, "(2) Both A and R are true but R is not the correct explanation of A."),
        L(2, "(3) A is true but R is false."),
        L(2, "(4) Both A and R are false."),
        L(2, "(A) : (R) :"),
        L(2, "(1) A R A R"),
        L(2, "(2) A R A R"),
        L(2, "(3) A R"),
        L(2, "(4) A R"),
      ],
      1
    );
    expect(out[0].options).toEqual([
      "Both A and R are true and R is the correct explanation of A.",
      "Both A and R are true but R is not the correct explanation of A.",
      "A is true but R is false.",
      "Both A and R are false.",
    ]);
    expect(out[0].stem.endsWith("Choose the correct option.")).toBe(true);
  });

  it("a passage direction that wraps onto a second line keeps that line out of the passage, and reads its range from it", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        ...run(104, 105, 30),
        // 2023: the range is on the wrapped line; 2026 (1 March): the tail is "selecting the correct...".
        L(31, "Directions : Read the passage given below and"),
        L(31, "answer the questions that follow (Q. Nos. 106 to 107) :"),
        L(31, "The river ran low that summer."),
        ...run(106, 108, 31),
        L(40, "Directions : Read the passage given below and answer the questions that follow (Q. Nos. 121 to 121 ) by"),
        L(40, "selecting the correct/most appropriate options."),
        L(40, "For a few days, no one knew where he had gone."),
        ...run(109, 121, 40),
      ],
      1
    );
    const by = new Map(out.map((d) => [d.number, d]));
    expect(by.get(106)!.contextLines).toEqual(["The river ran low that summer."]);
    expect(by.get(107)!.context).toBe("The river ran low that summer.");
    expect(by.get(108)!.context).toBeUndefined(); // the range, read from the wrapped line, ended at 107
    expect(by.get(121)!.contextLines).toEqual(["For a few days, no one knew where he had gone."]);
  });

  it("1 March 2026: a lone hyphen row is dropped, and 'correct/most appropriate options.' is the direction's tail", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        ...run(126, 127, 54),
        L(55, "Directions : Read the passage given below and answer the questions (Q. Nos. 128 to 128) that follow"),
        L(55, "correct/most appropriate options."),
        L(55, "‑", 252),
        L(55, "The Japanese economy is being driven by small enterprises."),
        L(55, "‑", 258),
        ...run(128, 129, 55),
      ],
      1
    );
    const by = new Map(out.map((d) => [d.number, d]));
    expect(by.get(128)!.contextLines).toEqual(["The Japanese economy is being driven by small enterprises."]);
    expect(by.get(129)!.context).toBeUndefined();
  });

  it("1 March 2026 Paper II: 'the correct/most appropriate options.' is the direction's tail too", () => {
    const out = splitBooklet(
      [
        L(2, "PART I"),
        ...run(110, 111, 47),
        L(48, "Directions : Read the passage given below and answer the questions (Q. Nos. 112 to 112) that follow by selecting"),
        L(48, "the correct/most appropriate options."),
        L(48, "Aimee had a painful childhood."),
        ...run(112, 113, 48),
      ],
      1
    );
    const by = new Map(out.map((d) => [d.number, d]));
    expect(by.get(112)!.contextLines).toEqual(["Aimee had a painful childhood."]);
  });

  it("flags a question whose options it cannot find, rather than inventing them", () => {
    const out = splitBooklet([L(2, "PART I"), L(2, "5. A figure question with options as pictures")], 1);
    expect(out[0].options).toBeNull();
    expect(out[0].issues).toContain("no (1)-(4) options");
  });
});
