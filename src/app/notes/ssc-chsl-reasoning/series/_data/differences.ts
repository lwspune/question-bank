import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RSE_DIFFERENCES_NOTE: SubtopicNote = {
  subtopicName: "Difference Series",
  title: "Difference Series",
  oneLineDefinition:
    "Write the gap between each pair of neighbouring terms; the gaps are either equal, or change in a pattern you can carry on.",
  whyItMatters:
    "Thirty-three questions, the biggest page in this chapter, and twenty-nine of them are EASY. Twenty-four are settled by the first or second differences, four by steps that take turns, three ask for a term by its number or for how many terms there are, and two ask which term is wrong. This is where easy marks in Reasoning come from, so it pays to solve these in well under half a minute.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrsedi-steps",
      name: "First and second differences",
      intuition:
        "Most number series in CHSL are built by adding. Take each term away from the next one and look at what you get. If the gaps are all the same, you are done. If they are not, the gaps themselves usually form an easy series.",
      definition:
        "- **First differences:** next term minus this term, all the way along. Equal gaps mean a fixed step.\n" +
        "- **Second differences:** if the gaps are 6, 10, 14, 18, the gaps of the gaps are all 4, so the next gap is 22.\n" +
        "- **Gaps with a pattern of their own:** gaps that double (3, 6, 12), gaps that are the odd numbers (5, 7, 9), or gaps equal to earlier terms. In 2, 3, 5, 8, 13 each term is the sum of the two before it.\n" +
        "- **A gap in the middle:** the number you choose must give the right gap on both sides of the blank.\n" +
        "- **Order of checks for any number series:** differences first; if the terms grow very fast, try multiplying (next page); if the gaps look like 1, 4, 9 or 1, 8, 27, think of squares and cubes; if the terms go up and down, split odd and even places.\n" +
        "- **Fast route:** you often know the last digit of the answer before the whole answer. 893 plus a gap ending in 4 must end in 7, so cross out options that do not. This is safe only when the options differ in the last digit.",
      formula: {
        label: "First difference",
        latex: "d_k = t_{k+1} - t_k",
        symbols: [
          { symbol: "\\(t_k\\)", meaning: "the term in place k" },
          { symbol: "\\(d_k\\)", meaning: "the gap from that term to the next" },
        ],
      },
      authoredExample: {
        prompt: "What comes next: 7, 12, 22, 37, 57, ?",
        steps: [
          "Gaps: 5, 10, 15, 20. They are not equal, so look at the gaps of the gaps.",
          "Each gap is 5 more than the last, so the next gap is 25.",
          "\\(57 + 25 = 82\\).",
        ],
        answer: "82",
      },
      selfCheckExample: {
        prompt: "Fill the gap: 150, 141, ?, 117, 102",
        steps: [
          "The known gaps at the ends are 9 (150 to 141) and 15 (117 to 102).",
          "Try gaps rising by 2: 9, 11, 13, 15. Then the blank is \\(141 - 11 = 130\\).",
          "Check: \\(130 - 13 = 117\\), which is the next term.",
        ],
        answer: "130",
      },
      practiceSet: [
        { prompt: "What comes next: 18, 25, 32, 39, ?", answer: "46", method: "The gap is 7 every time." },
        { prompt: "What comes next: 5, 7, 11, 17, 25, ?", answer: "35", method: "Gaps 2, 4, 6, 8, so the next gap is 10." },
        { prompt: "What comes next: 3, 4, 6, 10, 18, ?", answer: "34", method: "Gaps 1, 2, 4, 8 double, so the next gap is 16." },
        { prompt: "What comes next: 4, 7, 11, 18, 29, ?", answer: "47", method: "Each term is the sum of the two before it: \\(18 + 29 = 47\\)." },
        { prompt: "Fill the gap: 200, 188, 172, ?, 128", answer: "152", method: "Drops of 12, 16, 20, 24: \\(172 - 20 = 152\\) and \\(152 - 24 = 128\\)." },
      ],
      pyqExampleId: "4bc9a36a-86ec-4228-9bf1-15e6f7e99ec3",
      traps: [
        {
          title: "Giving up when the first gaps are not equal",
          body:
            "In 6, 9, 15, 24 the gaps are 3, 6, 9. They are not equal, but they rise by 3, so the next gap is 12 and the next term is 36. Always take the second differences before trying something harder.",
        },
        {
          title: "Losing the sign in a falling series",
          body:
            "In 140, 131, 120 the drops are 9 and 11, so the next drop is 13. Adding 13 instead of taking it away gives 133, but the next term is 107. Decide once whether the series rises or falls and keep to it.",
        },
        {
          title: "Not testing the term after the blank",
          body:
            "A number that fits the gap before the blank but not the gap after it is wrong. One extra subtraction catches this.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsedi-nth",
      name: "A term by its number, and how many terms",
      intuition:
        "When the step is fixed, you never need to write out fifty terms. The 50th term is the first term plus 49 steps, and the number of terms between two values is the number of steps plus one.",
      definition:
        "- **The nth term:** start at the first term and add the step \\(n - 1\\) times.\n" +
        "- **Which term is a value:** take the first term away from the value, divide by the step, and add 1.\n" +
        "- **How many terms:** the same calculation with the last term as the value.\n" +
        "- **Check:** put your n back into the nth-term rule and see that it gives the value in the question.",
      formula: {
        label: "nth term and number of terms of an equal-step series",
        latex: "t_n = a + (n - 1)d \\qquad n = \\frac{l - a}{d} + 1",
        symbols: [
          { symbol: "\\(a\\)", meaning: "the first term" },
          { symbol: "\\(d\\)", meaning: "the fixed step" },
          { symbol: "\\(l\\)", meaning: "the last term, or the value you are looking for" },
        ],
      },
      authoredExample: {
        prompt: "Which term of the series 7, 13, 19, 25, ... is 139?",
        steps: [
          "First term 7, step 6.",
          "\\(\\frac{139 - 7}{6} + 1 = \\frac{132}{6} + 1 = 22 + 1 = 23\\).",
          "Check: \\(7 + 22 \\times 6 = 139\\).",
        ],
        answer: "The 23rd term",
      },
      selfCheckExample: {
        prompt: "What is the 30th term of the series 11, 15, 19, 23, ...?",
        steps: [
          "First term 11, step 4, and 29 steps to reach the 30th term.",
          "\\(11 + 29 \\times 4 = 11 + 116 = 127\\).",
        ],
        answer: "127",
      },
      practiceSet: [
        { prompt: "How many terms are there in the series 6, 9, 12, ..., 96?", answer: "31", method: "\\(\\frac{96 - 6}{3} + 1 = 30 + 1 = 31\\)." },
        { prompt: "What is the 15th term of the series 100, 93, 86, ...?", answer: "2", method: "The step is \\(-7\\): \\(100 - 14 \\times 7 = 2\\)." },
        { prompt: "Which term of the series 3, 8, 13, ... is 98?", answer: "The 20th term", method: "\\(\\frac{98 - 3}{5} + 1 = 19 + 1 = 20\\)." },
      ],
      pyqExampleId: "674cfd22-9d1e-43c5-b218-a9d5355d203b",
      traps: [
        {
          title: "Forgetting the plus one",
          body:
            "From 10 to 50 in steps of 10 there are five terms (10, 20, 30, 40, 50), though there are only four steps. The count of terms is always the count of steps plus one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsedi-alternate",
      name: "Steps that take turns, and two series in one",
      intuition:
        "If the gaps go big, small, big, small, the series is using two steps in turn. If the terms jump up and down, two different series have been shuffled together. Either way, look at every second term or every second gap.",
      definition:
        "- **Two steps in turn:** gaps of +7, +2, +7, +2 go on as +7. Find which step comes next by counting where you are.\n" +
        "- **Two series in alternate places:** when the terms rise and fall, read places 1, 3, 5, ... as one series and places 2, 4, 6, ... as another. Each one is usually an easy step series.\n" +
        "- **Which series holds the blank:** count the blank's place. An odd place belongs to the first series, an even place to the second.\n" +
        "- **Decimals behave the same way:** gaps of 4 and 2 in turn work just as well on 7.5 and 11.5 as on whole numbers.",
      authoredExample: {
        prompt: "What comes next: 12, 19, 21, 28, 30, ?",
        steps: [
          "Gaps: 7, 2, 7, 2. Two steps take turns.",
          "The last gap was 2, so the next gap is 7.",
          "\\(30 + 7 = 37\\).",
        ],
        answer: "37",
      },
      selfCheckExample: {
        prompt: "What comes next: 80, 5, 72, 10, 64, 15, ?",
        steps: [
          "The terms go down and up, so split them.",
          "Odd places: 80, 72, 64, falling by 8. Even places: 5, 10, 15, rising by 5.",
          "The blank is the 7th place, an odd place: \\(64 - 8 = 56\\).",
        ],
        answer: "56",
      },
      practiceSet: [
        { prompt: "What comes next: 3, 8, 10, 15, 17, ?", answer: "22", method: "Gaps of 5 and 2 take turns; the next gap is 5." },
        { prompt: "What comes next: 50, 44, 41, 35, 32, ?", answer: "26", method: "Drops of 6 and 3 take turns; the next drop is 6." },
        { prompt: "Fill the gap: 9, 100, 18, 90, ?, 80", answer: "27", method: "Odd places 9, 18, 27 rise by 9; even places 100, 90, 80 fall by 10." },
      ],
      pyqExampleId: "40830033-ca40-474f-a461-bfd5c8562c68",
      traps: [
        {
          title: "Reading a zigzag as one series",
          body:
            "In 40, 3, 36, 6, 32, 9 the neighbouring gaps (37, 33, 30, 26, 23) look random. Read every second term instead: 40, 36, 32 fall by 4 and 3, 6, 9 rise by 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsedi-wrong",
      name: "Spotting the wrong term",
      intuition:
        "One wrong number spoils two gaps at once: the gap into it and the gap out of it. Find the two neighbouring gaps that break the pattern, and the wrong term is the one sitting between them.",
      definition:
        "- **Write all the gaps** and find the rule that most of them follow.\n" +
        "- **Look for a broken pair:** one gap too big next to one gap too small. The term between them is the wrong one.\n" +
        "- **At the very end:** if only the last gap breaks the rule, the last term is wrong.\n" +
        "- **Work out the correct value** and check it mends both gaps.\n" +
        "- **Fast route:** the wrong term must be one of the four options, so test only those four places.",
      authoredExample: {
        prompt: "Which number is wrong in the series 5, 9, 14, 21, 27, 35?",
        steps: [
          "Gaps: 4, 5, 7, 6, 8.",
          "The rule 4, 5, 6, 7, 8 is broken by the pair 7 and 6, which sit on either side of 21.",
          "With 20 in its place the gaps are 4, 5, 6, 7, 8. So 21 is wrong.",
        ],
        answer: "21 (it should be 20)",
      },
      selfCheckExample: {
        prompt: "Which number is wrong in the series 2, 6, 12, 20, 31, 42?",
        steps: [
          "Gaps: 4, 6, 8, 11, 11. They should rise by 2: 4, 6, 8, 10, 12.",
          "The pair 11, 11 sits on either side of 31; 30 mends both.",
        ],
        answer: "31 (it should be 30)",
      },
      practiceSet: [
        { prompt: "Which number is wrong in the series 10, 17, 24, 30, 38?", answer: "30", method: "The gap should be 7 every time: 10, 17, 24, 31, 38." },
        { prompt: "Which number is wrong in the series 1, 3, 7, 13, 21, 32?", answer: "32", method: "Gaps 2, 4, 6, 8 should go on with 10, so the last term should be 31." },
      ],
      pyqExampleId: "36b1e118-22fd-457c-840a-ffebefccaa00",
      traps: [
        {
          title: "Blaming the term after the first odd gap",
          body:
            "When one gap is too big and the next is too small, the wrong number is the term between those two gaps. The term after them is fine, and SSC often prints it as an option.",
        },
      ],
    },
  ],
};
