import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_CL_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Letters, Numbers and Figures",
  title: "Letters, Numbers and Figures",
  oneLineDefinition:
    "When the four choices are letter groups, numbers or figures, three follow one rule (equal letter gaps, prime numbers, squares, equal parts) and the odd one breaks it.",
  whyItMatters:
    "Nine of the twenty-two questions, three EASY and six MODERATE. Three are letter groups (four letters against five, and gaps of 2 broken by uneven gaps), three are numbers (primes, multiples of 11, squares) and three are figures (sides of inner and outer shapes, equal parts, where matching symbols sit).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6clpa-letters",
      name: "Odd letter group",
      intuition:
        "Turn each letter into its place in the alphabet (A = 1 to Z = 26) and find the gaps inside each group. Three groups will share the same gaps, such as +2, +2, +2. The group with different gaps, or a different number of letters, is the odd one.",
      definition:
        "- Write the **place numbers** of the letters (E = 5, J = 10, O = 15, T = 20, Y = 25 help).\n" +
        "- Find the **gaps** inside each group.\n" +
        "- Three groups share the **same gaps**; the odd group has a gap that is different.\n" +
        "- Also compare the **number of letters**: four letters against five is a difference too.\n" +
        "- **Opposite letters** (A and Z, B and Y, C and X) have places that add to 27.",
      formula: {
        label: "Gap inside a group",
        latex: "\\text{gap} = \\text{place of a letter} - \\text{place of the letter before it}",
        symbols: [{ symbol: "place", meaning: "the letter's number in the alphabet, A = 1 to Z = 26" }],
      },
      authoredExample: {
        prompt: "Find the odd one out: DFHJ, KMOQ, PRTV, SUXZ",
        steps: [
          "DFHJ: 4, 6, 8, 10, gaps 2, 2, 2. KMOQ: 11, 13, 15, 17, gaps 2, 2, 2. PRTV: 16, 18, 20, 22, gaps 2, 2, 2.",
          "SUXZ: 19, 21, 24, 26, gaps 2, 3, 2.",
        ],
        answer: "SUXZ",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: ABCD, MNOP, RSTU, GHJK",
        steps: ["Three groups have letters next to each other. In GHJK the letter I is skipped."],
        answer: "GHJK",
      },
      practiceSet: [
        { prompt: "Find the odd one out: ACEG, JLNP, QSUW, BCEG", answer: "BCEG", method: "Its gaps are 1, 2, 2; the others are 2, 2, 2." },
        { prompt: "Find the odd one out: CFIL, ADGJ, MPSV, BEHL", answer: "BEHL", method: "Gaps of 3 except H to L, which is 4." },
        { prompt: "Find the odd one out: PQR, XYZ, DEF, KLMN", answer: "KLMN", method: "It has four letters; the others have three." },
        { prompt: "Find the odd one out: AZ, BY, CX, DV", answer: "DV", method: "The others are opposite letters, whose places add to 27; D and V add to 26." },
      ],
      pyqExampleId: "bcf595ff-2edd-453f-96a5-5d6e98be4d6b",
      traps: [
        {
          title: "Checking only the first gap",
          body: "BEIK looks like CEGI at a glance, but its gaps are 3, 4, 2, not 2, 2, 2. Check every gap in every group.",
        },
        {
          title: "Missing a difference in length",
          body: "PQRS, BCDE and FGHI are in alphabetical order, and so is LMNOP. What makes LMNOP odd is that it has five letters, not four.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6clpa-numbers",
      name: "Odd number",
      intuition:
        "With numbers, three usually share a property: they are prime, or perfect squares, or all in one times table. Test each number for these, starting with the one that looks different.",
      definition:
        "- A **prime** number has exactly two factors, 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.\n" +
        "- **1 is not prime**, and every even number except 2 is not prime.\n" +
        "- A **perfect square** is a number times itself: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.\n" +
        "- **Same times table:** check whether each number divides exactly by 3, 7, 11 and so on.\n" +
        "- Test the property on **all four** numbers before answering.",
      formula: {
        label: "Perfect squares",
        latex: "n^2:\\; 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144",
        symbols: [{ symbol: "n²", meaning: "n times n" }],
      },
      authoredExample: {
        prompt: "Find the odd one out: 23, 29, 31, 39",
        steps: [
          "23, 29 and 31 have no factors except 1 and themselves, so they are prime.",
          "\\(39 = 3 \\times 13\\), so 39 is not prime.",
        ],
        answer: "39",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: 14, 21, 35, 40",
        steps: ["14, 21 and 35 are in the 7 times table; 40 is not."],
        answer: "40",
      },
      practiceSet: [
        { prompt: "Find the odd one out: 16, 25, 50, 81", answer: "50", method: "The others are perfect squares." },
        { prompt: "Find the odd one out: 2, 3, 9, 11", answer: "9", method: "9 = 3 × 3 is not prime." },
        { prompt: "Find the odd one out: 26, 39, 52, 60", answer: "60", method: "The others are in the 13 times table." },
        { prompt: "Find the odd one out: 12, 18, 24, 31", answer: "31", method: "The others are in the 6 times table." },
      ],
      pyqExampleId: "dfea2753-dad0-4225-81d7-6513d07f15ca",
      traps: [
        {
          title: "Calling every odd number prime",
          body: "81 is odd but 9 × 9, and 91 is odd but 7 × 13. Odd is not the same as prime.",
        },
        {
          title: "Taking a near square for a square",
          body: "99 is close to 100 = 10 × 10, but it is not the square of any whole number.",
        },
        {
          title: "Trying only 2, 3 and 5",
          body: "121, 99 and 143 share the factor 11. If small factors do not help, try 7, 11 and 13.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6clpa-figures",
      name: "Odd figure",
      intuition:
        "Look at the four figures one feature at a time: how many sides each shape has, how many parts the lines make and whether the parts are equal, and where matching marks sit. The feature that three share and one breaks gives the answer.",
      definition:
        "- **Count sides**: compare the outer shape with the shapes inside it.\n" +
        "- **Count parts**: how many parts do the lines cut the figure into, and are the parts **equal**?\n" +
        "- **Positions**: are matching symbols in opposite corners or side by side?\n" +
        "- Check **one feature at a time** until exactly one figure is different.",
      table: {
        columns: ["Feature", "What to compare"],
        rows: [
          { cells: ["Sides", "inner shapes with one more side, or one fewer, than the outer shape"] },
          { cells: ["Parts", "the number of parts, and whether they are all the same size"] },
          { cells: ["Positions", "matching marks across a diagonal, or in the same row"] },
          { cells: ["Count of marks", "the same number of dots, lines or small shapes"] },
          { cells: ["Shading", "which part, or how many parts, are dark"] },
        ],
        caption: "Sides to know: triangle 3, square and rectangle 4, pentagon 5, hexagon 6.",
      },
      selfCheckExample: {
        prompt: "A triangle, a square and a pentagon each have one dot inside. A hexagon has two dots inside. Which figure is the odd one?",
        steps: ["Three figures have one dot; the hexagon has two."],
        answer: "The hexagon",
      },
      practiceSet: [
        { prompt: "Three squares are each cut into 4 equal parts. A fourth square is cut into 3 parts. Which square is the odd one?", answer: "The square cut into 3 parts" },
        { prompt: "In three figures the inner shapes have two more sides than the outer shape: a triangle holds pentagons, a square holds hexagons, a pentagon holds heptagons. Does a pentagon holding squares fit the same rule?", answer: "No: its inner shapes have one side fewer" },
        { prompt: "Which shape has a different number of sides: rectangle, rhombus, square, pentagon?", answer: "Pentagon (5 sides; the others have 4)" },
        { prompt: "In three boxes the two matching symbols sit in opposite corners. In the fourth box they sit side by side. Which box is the odd one?", answer: "The box with the symbols side by side" },
      ],
      pyqExampleId: "ce01a0dc-f115-4d0e-9bbb-cf9d425d200b",
      traps: [
        {
          title: "Counting parts but not checking they are equal",
          body: "A house shape cut by a middle line and a roof line has 4 parts, but two are triangles and two are rectangles. Figures cut into 4 equal parts are a different group.",
        },
        {
          title: "Miscounting sides",
          body: "A house shape is a pentagon (5 sides), not a square. Count the sides one by one.",
        },
      ],
    },
  ],
};
