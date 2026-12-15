import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_CS_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number Series and Patterns",
  title: "Number Series and Patterns",
  oneLineDefinition:
    "Finding the rule behind a series of numbers, or behind the numbers placed in a grid, wheel or set of shapes.",
  whyItMatters:
    "This page has 16 questions, from 2016 to 2026, 12 of them MODERATE. Most rules come from a short list of families, so testing them in order finds the answer fast.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucacs-number-series",
      name: "Number series",
      intuition:
        "A series is built by one rule applied again and again. Write the gaps between terms underneath; if the gaps do not settle, write the gaps between the gaps. Most series give way within two rows.",
      definition:
        "- **Constant gap:** arithmetic series (5, 9, 13, 17).\n" +
        "- **Growing gaps:** gaps rise by a fixed step, or the gaps themselves form a known series (odd numbers, squares, Fibonacci).\n" +
        "- **Ratios:** each term a fixed multiple of the last (3, 6, 12, 24), or slabs that double.\n" +
        "- **Known families:** primes (2, 3, 5, 7, 11, 13 ...), squares, cubes, Fibonacci (each term the sum of the two before), and each of these plus or minus a constant.\n" +
        "- **Letters as numbers:** turn letters into alphabet positions (A = 1) and look for a series.\n" +
        "- **Counting ways:** when each step can be reached from the one or two before it, the counts follow Fibonacci.",
      table: {
        columns: ["Family", "Example", "Test"],
        rows: [
          { cells: ["Arithmetic", "4, 10, 16, 22", "Equal gaps"] },
          { cells: ["Second differences", "2, 5, 10, 17", "Gaps 3, 5, 7"] },
          { cells: ["Squares or cubes plus k", "3, 10, 29, 66", "Cubes plus 2"] },
          { cells: ["Fibonacci", "1, 1, 2, 3, 5, 8", "Sum of two before"] },
          { cells: ["Primes", "23, 29, 31, 37", "Only divisible by 1 and itself"] },
        ],
      },
      selfCheckExample: {
        prompt: "What comes next: 2, 6, 12, 20, 30, ?",
        steps: ["Gaps: 4, 6, 8, 10, rising by 2.", "Next gap 12, so 30 + 12."],
        answer: "42",
      },
      practiceSet: [
        { prompt: "Next prime after 61?", answer: "67" },
        { prompt: "Next term: 0, 7, 26, 63, ?", answer: "124 (cubes minus 1)" },
        { prompt: "Next term: 1, 2, 3, 5, 8, 13, ?", answer: "21" },
      ],
      pyqExampleId: "fde01b19-77d9-444b-94de-d39e52d6ec55",
      traps: [
        {
          title: "Stop too early",
          body: "If the first row of gaps looks irregular, take gaps of the gaps before trying anything exotic.",
        },
        {
          title: "Check every term",
          body: "A rule that fits three terms may break on the fourth. Test it on all of them.",
        },
        {
          title: "Near a power",
          body: "Terms just above or below squares or cubes (26, 63, 124) hide a power plus or minus a constant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucacs-number-grids",
      name: "Numbers in grids, wheels and shapes",
      intuition:
        "When numbers sit in a picture, the rule links numbers that sit together: a row, opposite sectors, the corners of a shape. Find which numbers belong together, then find the operation.",
      definition:
        "- **Find the groups:** rows, columns, opposite sectors (often marked by matching colours), or the parts of one figure.\n" +
        "- **Try simple operations first:** sum, difference, product, then squares and combinations such as a times b plus c.\n" +
        "- **Pairs:** one number may be the sum and the other the difference of a hidden pair, or one may be a product built from the other.\n" +
        "- **Magic squares:** every row, column and diagonal adds to the same total, which is the total of all numbers divided by the number of rows.\n" +
        "- **Binary pictures:** marks that are on or off (shaded or plain, two symbols) can be read as binary digits.\n" +
        "- **Matrix reshuffles:** the same move of rows and columns turns each matrix into the next.",
      table: {
        columns: ["Layout", "Usual link"],
        rows: [
          { cells: ["Wheel", "Opposite sectors"] },
          { cells: ["Triangle or diamond", "Corners give the centre"] },
          { cells: ["Grid", "Rows or columns"] },
          { cells: ["Two symbols repeated", "Binary digits"] },
        ],
      },
      selfCheckExample: {
        prompt: "The numbers 1 to 9 fill a 3 by 3 magic square. What does each row add to?",
        steps: ["1 + 2 + ... + 9 = 45.", "Three rows share it equally: 45 / 3."],
        answer: "15",
      },
      practiceSet: [
        { prompt: "Read shaded = 1, plain = 0: shaded, plain, shaded, shaded. Which number?", answer: "11" },
        { prompt: "A diamond holds 9 and 3, built from a hidden pair by sum and difference. What is the pair?", answer: "6 and 3" },
        { prompt: "In a wheel, which numbers usually go together?", answer: "Opposite sectors" },
      ],
      pyqExampleId: "afbec84f-9657-43a8-95d9-c5f33e775a16",
      traps: [
        {
          title: "Wrong grouping",
          body: "Trying operations on numbers that do not belong together wastes time. Use colours and positions to fix the groups first.",
        },
        {
          title: "One example is not proof",
          body: "Confirm the rule on every group in the figure before applying it to the missing one.",
        },
        {
          title: "Order of the digits",
          body: "In binary pictures, decide which end is the units place. Reading it backwards gives a different number.",
        },
      ],
    },
  ],
};
