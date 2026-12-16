import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_AN_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Numbers and Letter Values",
  title: "Numbers and Letter Values",
  oneLineDefinition:
    "In a number analogy one rule turns the first number into the second (multiply, square, square and take away, halve and take away); in a letter-value analogy the letters stand for their places in the alphabet.",
  whyItMatters:
    "Ten of the thirty-six questions, three EASY and seven MODERATE. Five turn one number into another (multiply by 8 or 14, a square, a square minus 3, half minus 1) and five turn letters into a number: a letter's place, the square of its place, or the sum of the places of three letters.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6annu-rules",
      name: "Rules that turn one number into another",
      intuition:
        "Look at the first pair and ask a short list of questions. Is the second number a multiple of the first? Is it the square? A little more or less than the square? Half of it, with a bit taken away? When one rule works, use it on the third number and check that the answer is among the options.",
      definition:
        "- Try **multiplying**: is the second number the first times something? (\\(6 \\to 42\\) is \\(\\times 7\\).)\n" +
        "- Try the **square** \\(n^2\\), then the square **plus or minus** a small number.\n" +
        "- Try **half**, or half plus or minus a small number.\n" +
        "- More than one rule may fit the first pair. Use the **options** to decide which rule the question means.\n" +
        "- Squares to learn: \\(11^2 = 121\\), \\(12^2 = 144\\), \\(13^2 = 169\\), \\(14^2 = 196\\), \\(15^2 = 225\\).",
      formula: {
        label: "Rules to try",
        latex: "n \\times k, \\quad n^2, \\quad n^2 \\pm k, \\quad \\frac{n}{2} \\pm k",
        symbols: [
          { symbol: "n", meaning: "the first number of the pair" },
          { symbol: "k", meaning: "a fixed number found from the first pair" },
        ],
      },
      authoredExample: {
        prompt: "5 : 35 :: 8 : ? (options 48, 56, 64, 72)",
        steps: [
          "Square? \\(5^2 = 25\\), not 35.",
          "Multiple? \\(35 = 5 \\times 7\\), so the rule is multiply by 7.",
          "\\(8 \\times 7 = 56\\), which is one of the options.",
        ],
        answer: "56",
      },
      selfCheckExample: {
        prompt: "9 : 80 :: 12 : ?",
        steps: ["\\(9^2 = 81\\) and \\(81 - 1 = 80\\). So take \\(12^2 = 144\\) and subtract 1."],
        answer: "143",
      },
      practiceSet: [
        { prompt: "6 : 36 :: 13 : ?", answer: "169", method: "The square." },
        { prompt: "20 : 9 :: 50 : ?", answer: "24", method: "Half, then 1 less." },
        { prompt: "4 : 17 :: 7 : ?", answer: "50", method: "The square, plus 1." },
        { prompt: "15 : 60 :: 9 : ?", answer: "36", method: "Multiply by 4." },
      ],
      pyqExampleId: "a46ba64c-9580-4a1b-9486-7dcbb69b6f6e",
      traps: [
        {
          title: "Using a rule that is not among the options",
          body: "7 : 56 fits both 7 × 8 and 7 × (7 + 1). For 9 these give 72 and 90; only the one in the options is meant, so check the options before you finish.",
        },
        {
          title: "Doing the steps in the wrong order",
          body: "Half of 30, then 1 less, is 14. Taking 1 away first and then halving gives 14.5, which is not the rule.",
        },
        {
          title: "Mixing up the square and double",
          body: "The square of 8 is 64, not 16. Double means times 2; square means the number times itself.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6annu-values",
      name: "Letters as numbers",
      intuition:
        "Here every letter stands for its place in the alphabet: A is 1, B is 2, up to Z, which is 26. A single letter may give its place or the square of its place; a group of letters usually gives the sum of their places. Find the rule from the first pair, then work out the second.",
      definition:
        "- Each letter's value is its **place in the alphabet**: A = 1, B = 2, ..., Z = 26.\n" +
        "- Remember **E = 5, J = 10, O = 15, T = 20, Y = 25**, and count on or back from the nearest one.\n" +
        "- **One letter:** the number may be its place (C : 3) or the square of its place (D : 16).\n" +
        "- **Several letters:** the number is usually the **sum** of the places.",
      formula: {
        label: "Value of a word",
        latex: "\\text{value} = \\text{sum of the place numbers of its letters}",
        symbols: [
          { symbol: "place number", meaning: "A = 1, B = 2, and so on to Z = 26" },
        ],
      },
      authoredExample: {
        prompt: "ACE : 9 :: BDF : ?",
        steps: [
          "A = 1, C = 3, E = 5, and \\(1 + 3 + 5 = 9\\). The rule is the sum of the places.",
          "B = 2, D = 4, F = 6, so \\(2 + 4 + 6 = 12\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "E : 25 :: H : ?",
        steps: ["E is 5th and \\(5^2 = 25\\). H is 8th."],
        answer: "\\(8^2 = 64\\)",
      },
      practiceSet: [
        { prompt: "J : 10 :: T : ?", answer: "20", method: "The letter's place." },
        { prompt: "D : 16 :: F : ?", answer: "36", method: "The square of the place: F is 6th." },
        { prompt: "ADD : 9 :: BEE : ?", answer: "12", method: "1 + 4 + 4 = 9, so 2 + 5 + 5 = 12." },
        { prompt: "PEN : 35 :: INK : ?", answer: "34", method: "16 + 5 + 14 = 35, so 9 + 14 + 11 = 34." },
      ],
      pyqExampleId: "4895e98e-853f-4b76-a119-bdcf2afce116",
      traps: [
        {
          title: "Miscounting a letter's place",
          body: "Count from the nearest anchor: O is 15, so M is 13 and Q is 17. Counting from A every time is slow and easy to get wrong.",
        },
        {
          title: "Choosing the wrong rule for one letter",
          body: "C : 3 is the place itself, but B : 4 is the square of the place (2 × 2). Test the rule on the first pair before using it.",
        },
      ],
    },
  ],
};
