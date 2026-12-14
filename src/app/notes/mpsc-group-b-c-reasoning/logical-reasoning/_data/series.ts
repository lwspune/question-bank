import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LR_SERIES_NOTE: SubtopicNote = {
  subtopicName: "Number and Letter Series",
  title: "Number and Letter Series",
  oneLineDefinition:
    "Find the rule of a number or letter series, the term that breaks it, the odd one out of a group, and the rule that links the two halves of an analogy.",
  whyItMatters:
    "Forty-four questions in the bank, the biggest page of the chapter: 21 ask for a missing term, nine for a wrong term or the odd one out, eight are letter series and letter positions, and six are number analogies.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscglrse-rule",
      name: "Finding the rule of a number series",
      intuition:
        "Every series (मालिका) is built by one rule applied again and again. Try the rules in a fixed order, from the simplest, and stop at the first one that fits every step.",
      definition:
        "1. **Differences:** write the gap between each pair of neighbours. Equal gaps mean the series adds a fixed number.\n" +
        "2. **Second differences:** if the gaps themselves rise by a fixed step (3, 6, 9, 12), the next gap follows that step.\n" +
        "3. **Ratios:** if the terms grow fast, divide each term by the one before. Look for ×2, ×3, or ×2 then +1.\n" +
        "4. **Squares and cubes:** compare the terms with 1, 4, 9, 16, 25 and 1, 8, 27, 64, 125. A series is often n² + 1, n³ − 1 or n(n + 1).\n" +
        "5. **Two series in one:** if the terms go up and down, read the odd places and the even places as two separate series.\n" +
        "- **Fast route:** once a rule fits three steps, check it on the last given term before you trust it. A rule that fits the first steps only is the most common wrong answer.",
      authoredExample: {
        prompt: "Which number comes next: 5, 8, 14, 23, 35, ?",
        steps: [
          "The differences are 3, 6, 9, 12.",
          "They rise by 3 each time, so the next difference is 15.",
          "35 + 15 = 50.",
        ],
        answer: "50",
      },
      selfCheckExample: {
        prompt: "Which number comes next: 2, 5, 11, 23, 47, ?",
        steps: [
          "The differences 3, 6, 12, 24 double, so try a ratio rule.",
          "Each term is the one before ×2, then +1: 2×2+1 = 5, 5×2+1 = 11.",
          "47×2 + 1 = 95.",
        ],
        answer: "95",
      },
      practiceSet: [
        { prompt: "Which number comes next: 7, 11, 19, 35, ?", answer: "67", method: "The differences 4, 8, 16 double, so the next is 32: 35 + 32 = 67." },
        { prompt: "Which number comes next: 3, 20, 6, 17, 12, 14, ?", answer: "24", method: "Two series: 3, 6, 12 doubles and 20, 17, 14 falls by 3. The 7th term belongs to the first." },
        { prompt: "Which number comes next: 2, 6, 12, 20, 30, ?", answer: "42", method: "n(n + 1): 1×2, 2×3, 3×4, 4×5, 5×6, so 6×7." },
      ],
      pyqExampleId: "43142cce-199d-4e06-8751-bbfb16b47669",
      traps: [
        {
          title: "Stopping at the first differences",
          body: "Unequal gaps do not mean there is no rule. Write the gaps of the gaps: 13, 17, 21, 25 rise by 4, a second-difference series.",
        },
        {
          title: "Missing the split series",
          body: "When terms go up and down, as in 11, 5, 20, 12, 38, read the odd places and even places separately before trying anything harder.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrse-odd",
      name: "The wrong term and the odd one out",
      intuition:
        "Find the rule from the terms that agree, then predict every term. The one that does not match the prediction is the wrong term.",
      definition:
        "- **Wrong term in a series:** find the rule using most of the terms, then rebuild the series from the first term. The printed term that differs from the rebuilt one is the answer.\n" +
        "- **Odd one out (विसंगत) in a group:** test the numbers for one shared property: prime, a perfect square, a perfect cube, a multiple of one number, the same digit sum.\n" +
        "- Learn by heart the squares to 30² and the cubes to 20³ (1,000, 3,375 = 15³, 8,000 = 20³). Most odd-one questions turn on them.",
      authoredExample: {
        prompt: "Find the wrong term: 4, 9, 19, 39, 78, 159",
        steps: [
          "4×2 + 1 = 9, 9×2 + 1 = 19, 19×2 + 1 = 39: the rule is ×2 + 1.",
          "The next term should be 39×2 + 1 = 79, and 79×2 + 1 = 159 fits the last term.",
          "78 breaks the rule.",
        ],
        answer: "78",
      },
      selfCheckExample: {
        prompt: "Which number does not belong to the group: 11, 17, 23, 27, 29?",
        steps: ["11, 17, 23 and 29 are prime numbers.", "27 = 3 × 9 is not."],
        answer: "27",
      },
      practiceSet: [
        { prompt: "Find the wrong term: 5, 10, 20, 40, 82, 160", answer: "82", method: "Each term doubles, so 40 should be followed by 80." },
        { prompt: "Which number does not belong to the group: 16, 25, 36, 48, 64?", answer: "48", method: "The others are perfect squares: 4², 5², 6², 8²." },
      ],
      pyqExampleId: "bfd21d90-e0cf-43b5-bb61-063ed39a6942",
      traps: [
        {
          title: "Answering with the corrected value",
          body: "The question asks which printed term is wrong. Mark the printed number (78), not the value it should have been (79).",
        },
        {
          title: "Trusting a rule from one end only",
          body: "A rule found from the first three terms may break at the end. Rebuild the whole series; the wrong term is the only place it breaks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrse-analogy",
      name: "Number analogies",
      intuition: "The first pair shows a rule. Apply the same rule to the third term, and check that only one option fits.",
      definition:
        "- Read a : b :: c : ? as 'a is to b as c is to ?'.\n" +
        "- Rules to try on the first pair, in order: a square or cube with a small change (n² + 1, n³), the product or sum of the digits, a fixed multiple, and for letters their place in the alphabet.\n" +
        "- A letter's place from the end of the alphabet is 27 minus its place from the start: Y is 2nd from the end, V is 5th.",
      authoredExample: {
        prompt: "36 : 18 :: 45 : ?",
        steps: ["In the first pair, 3 × 6 = 18: the digits are multiplied.", "For 45, 4 × 5 = 20."],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "4 : 64 :: 6 : ?",
        steps: ["64 = 4³, so the second term is the cube of the first.", "6³ = 216."],
        answer: "216",
      },
      practiceSet: [
        { prompt: "C : 9 :: E : ?", answer: "25", method: "C is the 3rd letter and 3² = 9; E is the 5th letter, so 5² = 25." },
        { prompt: "25 : 5 :: 81 : ?", answer: "9", method: "The second term is the square root of the first." },
      ],
      pyqExampleId: "fa07711f-74d3-4830-81e4-2a6d3650d122",
      traps: [
        {
          title: "A rule that fits by chance",
          body: "Many rules fit a single pair. Apply your rule to the third term and look for it among the options; if two options could fit, look for a rule that picks one.",
        },
        {
          title: "Counting from the wrong end",
          body: "If the start-of-alphabet places give no option, try places from the end: Z = 1, Y = 2. The reverse place is 27 minus the forward place.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrse-letters",
      name: "Letter series and alphabet positions",
      intuition: "Turn letters into numbers (A = 1 to Z = 26) and a letter series (अक्षरमालिका) becomes a number series.",
      definition:
        "- **Positions:** A = 1, E = 5, J = 10, O = 15, T = 20, Y = 25 (remember EJOTY). Reverse place = 27 minus forward place.\n" +
        "- **Opposite letters** add to 27: A and Z, B and Y, M and N.\n" +
        "- **Letters skipped** between two letters = the difference of their places minus 1. Between C (3) and H (8), four letters are skipped.\n" +
        "- **Repeating patterns** such as aa_aaa_: write the gaps and look for a block that repeats.\n" +
        "- **Arranging a word's letters** in alphabetical order: write the sorted row under the word, keep repeated letters, and compare column by column.",
      authoredExample: {
        prompt: "Which letter comes next: B, E, I, N, ?",
        steps: ["The places are 2, 5, 9, 14.", "The gaps 3, 4, 5 rise by one, so the next gap is 6.", "14 + 6 = 20, which is T."],
        answer: "T",
      },
      selfCheckExample: {
        prompt: "Which letter is 8th from the right end of the English alphabet?",
        steps: ["The 8th from the right is the (27 − 8)th from the left.", "The 19th letter is S."],
        answer: "S",
      },
      practiceSet: [
        { prompt: "Which pair comes next: AZ, BY, CX, ?", answer: "DW", method: "The first letter moves forward, and each pair adds to 27." },
        { prompt: "How many letters keep their place when the letters of the word BRAIN are arranged in alphabetical order?", answer: "None", method: "Sorted: A B I N R. No column matches B R A I N." },
      ],
      pyqExampleId: "c88877c0-549c-44e2-b927-577729f0d8ad",
      traps: [
        {
          title: "Counting the end letters as skipped",
          body: "From C to H the gap is 5 places, but only four letters (D, E, F, G) are skipped. Subtract one from the difference.",
        },
        {
          title: "Dropping a repeated letter",
          body: "When sorting a word with repeated letters, keep every copy. Dropping one shifts the rest of the row and changes the count.",
        },
      ],
    },
  ],
};
