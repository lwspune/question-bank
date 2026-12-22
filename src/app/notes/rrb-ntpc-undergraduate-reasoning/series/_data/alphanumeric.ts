import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RSE_ALPHANUMERIC_NOTE: SubtopicNote = {
  subtopicName: "Alphanumeric and Pattern Series",
  title: "Alphanumeric and Pattern Series",
  oneLineDefinition:
    "Split each term into its letters and its number, solve the letters as a cluster series and the number as a number series, then join the two answers.",
  whyItMatters:
    "Forty-four questions in the bank, thirty-two EASY and twelve MODERATE, and every one joins letters to a number. The two parts never share a rule. In twenty-four every letter takes the same step and the number has a fixed gap, in thirteen the letter columns take different steps, and in seven the number is a square, a cube or a product. Wrong options usually get one part right, so both parts must be checked.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurseal-split",
      name: "Letters and number as two separate series",
      intuition:
        "A term such as KSX 32 is a letter cluster and a number glued together. Pull them apart and each half is a series you already know how to solve.",
      definition:
        "- **Split** every term into a letter part and a number part. The number may come after the letters (KSX 32), before them, or between them (Q18N).\n" +
        "- **Letters:** read column by column with positions, going round past Z, exactly as in a letter cluster series.\n" +
        "- **Number:** write its gaps, as in a difference series. Negative numbers follow the same rule (6, \\(-7\\), \\(-20\\) falls by 13).\n" +
        "- **When the number sits between letters**, the last letter is its own column with its own step.\n" +
        "- **Speed move:** solve the quicker part first and strike out options. The number is often one subtraction, and it usually leaves one or two options for the letters to decide.",
      authoredExample: {
        prompt: "What comes next: CKP 14, GOT 23, KSX 32, OWB 41, ?",
        steps: [
          "Number: 14, 23, 32, 41 rise by 9, so 50.",
          "First letters C, G, K, O rise by 4: S. Second letters K, O, S, W: W23 + 4 = 27, which is A.",
          "Third letters P, T, X, B rise by 4: F.",
        ],
        answer: "SAF 50",
      },
      selfCheckExample: {
        prompt: "What comes next: Y 61, S 54, M 47, G 40, ?",
        steps: [
          "Letters Y25, S19, M13, G7 fall by 6: 1, which is A.",
          "Numbers fall by 7: \\(40 - 7 = 33\\).",
        ],
        answer: "A 33",
      },
      practiceSet: [
        { prompt: "What comes next: BD12, EG17, HJ22, KM27, ?", answer: "NP32", method: "Letters +3, number +5." },
        {
          prompt: "What comes next: T5V, R9X, P13Z, ?",
          answer: "N17B",
          method: "First letter \\(-2\\), number +4, last letter +2 going round past Z.",
        },
        { prompt: "What comes next: MKE 90, NLF 82, OMG 74, ?", answer: "PNH 66", method: "Letters +1, number \\(-8\\)." },
      ],
      pyqExampleId: "82cbc375-5add-4faa-ab13-a8a5b9dff526",
      traps: [
        {
          title: "Solving only the letters",
          body:
            "Two options often carry the same letters with numbers that differ by 1 or 2. The number part must be worked out every time, even when the letters already match.",
        },
        {
          title: "Giving the last letter the first letter's rule",
          body:
            "In terms like Q18N, the letter after the number is a separate column. Its step can be the opposite of the first letter's: one goes back by 2 while the other goes forward by 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurseal-columns",
      name: "Letter columns with different steps",
      intuition:
        "The letter part can hide the same twist as a plain cluster series: each column with its own step, or steps that grow from term to term. The number part stays simple, so the letters are where the time goes.",
      definition:
        "- Write a step for every letter column, then one for the number.\n" +
        "- **Different fixed steps:** +3, \\(-2\\) and +2 across three columns.\n" +
        "- **Growing steps:** +2, +3, +4 in one column, so the next step is +5. Falling ones work the same way.\n" +
        "- **Four-letter clusters** may have four columns with four different steps, such as +6, +5, +4 and +3.\n" +
        "- **Speed move:** after the number, check only the column whose step is easiest to see; it usually removes all but one option.",
      authoredExample: {
        prompt: "What comes next: DWK 8, GUM 15, JSO 22, MQQ 29, ?",
        steps: [
          "Number: rises by 7, so 36.",
          "First letters D4, G7, J10, M13 rise by 3: P. Second letters W23, U21, S19, Q17 fall by 2: O.",
          "Third letters K11, M13, O15, Q17 rise by 2: S.",
        ],
        answer: "POS 36",
      },
      selfCheckExample: {
        prompt: "What comes next: AZ3, CX6, FU9, JQ12, ?",
        steps: [
          "First letters A1, C3, F6, J10: steps +2, +3, +4, so next +5 gives 15, O.",
          "Second letters Z26, X24, U21, Q17: steps \\(-2\\), \\(-3\\), \\(-4\\), so next \\(-5\\) gives 12, L. Number +3 gives 15.",
        ],
        answer: "OL15",
      },
      practiceSet: [
        { prompt: "What comes next: HB40, JE34, LH28, NK22, ?", answer: "PN16", method: "+2 and +3 by column, number \\(-6\\)." },
        {
          prompt: "What comes next: KM5, LO10, NR15, QV20, ?",
          answer: "UA25",
          method: "First letters +1, +2, +3, then +4; second +2, +3, +4, then +5 going round to A.",
        },
        { prompt: "In the terms PR3, RQ7, TP11, by how many places do the second letters move each time?", answer: "1 back", method: "R18, Q17, P16." },
      ],
      pyqExampleId: "1648350f-e248-4a9a-a0d0-3f053210d20d",
      traps: [
        {
          title: "Reading growing steps as a fixed step",
          body:
            "C, D, F, I grows by +1, +2, +3, so the next step is +4 and the letter is M. Carrying on with the last step (+3) gives L, the kind of option printed to catch this.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurseal-numbers",
      name: "Number parts that are squares, cubes or products",
      intuition:
        "When the number part has no steady gap, it is usually a list you already know: squares, falling squares, cubes, or a number doubling or quartering. Recognise the list and the number is done.",
      definition:
        "- **Squares:** 9, 16, 25, 36 is \\(3^2\\) to \\(6^2\\), so next \\(7^2 = 49\\). Falling squares 49, 36, 25, 16 go on to 9.\n" +
        "- **Cubes:** 64, 27, 8 is \\(4^3, 3^3, 2^3\\), so next \\(1^3 = 1\\).\n" +
        "- **Products:** halving (32, 16, 8, 4) or multiplying by 4 (3, 12, 48, 192).\n" +
        "- The letters still follow their own rule and must be solved separately.\n" +
        "- **Signal:** a number part whose gaps grow by 2 each time (9, 11, 13) is a run of squares; naming the square is faster than extending the gaps.",
      authoredExample: {
        prompt: "What comes next: BQ 4, DO 9, FM 16, HK 25, ?",
        steps: [
          "Numbers \\(2^2, 3^2, 4^2, 5^2\\): next \\(6^2 = 36\\).",
          "First letters B, D, F, H rise by 2: J. Second letters Q, O, M, K fall by 2: I.",
        ],
        answer: "JI 36",
      },
      selfCheckExample: {
        prompt: "What comes next: PA125, NE64, LI27, JM8, ?",
        steps: [
          "Numbers \\(5^3, 4^3, 3^3, 2^3\\): next \\(1^3 = 1\\).",
          "First letters fall by 2: H. Second letters A, E, I, M rise by 4: Q.",
        ],
        answer: "HQ1",
      },
      practiceSet: [
        { prompt: "What comes next: XC 3, VF 6, TI 12, RL 24, ?", answer: "PO 48", method: "Letters \\(-2\\) and +3, number doubles." },
        { prompt: "What comes next: G 81, H 64, I 49, J 36, ?", answer: "K 25", method: "Falling squares \\(9^2\\) to \\(6^2\\), then \\(5^2\\)." },
        { prompt: "Which number continues 128, 64, 32, 16?", answer: "8", method: "Halve each time." },
      ],
      pyqExampleId: "7fe4168c-cd6e-4307-880c-0e4069a7d8e2",
      traps: [
        {
          title: "Stopping a falling cube run at 0",
          body:
            "After 64, 27 and 8 the next cube is \\(1^3 = 1\\), not 0. The run counts down 4, 3, 2, 1.",
        },
        {
          title: "Expecting a fixed gap in every number part",
          body:
            "A number part of 16, 25, 36, 49 has gaps 9, 11, 13. Seeing \\(4^2\\) to \\(7^2\\) gives 64 at once and avoids a slip in the gap sum.",
        },
      ],
    },
  ],
};
