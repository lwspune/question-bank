import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_FI_ANALOGY_NOTE: SubtopicNote = {
  subtopicName: "Figure Analogy and Odd Figure",
  title: "Figure Analogy and Odd Figure",
  oneLineDefinition:
    "Applying a change from one pair to another, and spotting the figure that does not belong.",
  whyItMatters:
    "3 questions, 1 of them EASY. Name the change in words before you look at the choices.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrfi-pair",
      name: "Same change in both pairs",
      intuition:
        "In A : B :: C : ?, find what happens to A to give B, then do exactly that to C. Sides, dots and lines are the usual things to count.",
      definition:
        "- **Count sides**: does the shape gain or lose sides?\n" +
        "- **Count items**: are dots or lines added, doubled or removed?\n" +
        "- **Position**: is the figure turned or flipped?\n" +
        "- **One rule**: the rule must fit the first pair and apply to the second.",
      formula: {
        label: "Sides rule",
        latex: "\\text{sides of answer}=\\text{sides of C}+(\\text{sides of B}-\\text{sides of A})",
      },
      authoredExample: {
        prompt: "Triangle : square :: hexagon : ?",
        steps: [
          "3 sides become 4, so one side is added.",
          "6 sides become 7.",
        ],
        answer: "A heptagon",
      },
      selfCheckExample: {
        prompt: "Two dots : four dots :: five dots : ? (the number is doubled)",
        steps: [
          "\\(5\\times2\\).",
        ],
        answer: "Ten dots",
      },
      practiceSet: [
        { prompt: "Square : pentagon :: pentagon : ?", answer: "hexagon" },
        { prompt: "Hexagon : square :: pentagon : ? (sides fall by the same number)", answer: "triangle" },
        { prompt: "One line : three lines :: two lines : ? (two added)", answer: "four lines" },
        { prompt: "Arrow up : arrow right :: arrow left : ?", answer: "arrow up" },
      ],
      pyqExampleId: "22f8d073-5422-4dd6-b824-36599039edc2",
      traps: [
        {
          title: "Using the wrong direction",
          body: "If sides fall in the first pair they must fall in the second. A choice with one more side than the given shape reverses the rule.",
        },
        {
          title: "Picking the look alike",
          body: "The same shape as in the first pair may be offered. Apply the change and do not copy a picture.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrfi-odd",
      name: "The odd figure",
      intuition:
        "Three figures share a property. Find it by asking what the inside line does in each one.",
      definition:
        "- **Equal halves**: does the line split the figure into two same parts?\n" +
        "- **Line of symmetry**: a fold along it makes the parts match.\n" +
        "- **Ends of the line**: corner to corner, corner to mid side, or side to side.\n" +
        "- **Count**: sides, regions and lines of each figure.",
      formula: {
        label: "Common test",
        latex: "\\text{line of symmetry}\\Rightarrow\\text{two equal halves}",
      },
      authoredExample: {
        prompt: "Three figures are cut into two equal halves and the fourth is a square cut by a line near one side. Which is odd?",
        steps: [
          "The line near one side gives unequal parts.",
        ],
        answer: "The fourth",
      },
      selfCheckExample: {
        prompt: "A rectangle is cut by a line joining the midpoints of its long sides. Are the halves equal?",
        steps: [
          "The line is a line of symmetry.",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Does a diameter halve a circle?", answer: "Yes" },
        { prompt: "Does any chord halve a circle?", answer: "No" },
        { prompt: "Line from a corner of an equilateral triangle to the middle of the opposite side: equal halves?", answer: "Yes" },
        { prompt: "Does a square's diagonal halve it?", answer: "Yes" },
      ],
      pyqExampleId: "a4f37833-9b42-4fe5-9603-b20365fcd610",
      traps: [
        {
          title: "Choosing by outline",
          body: "One figure may look different only because its outline is a circle. Compare what the lines do, since every outline differs.",
        },
        {
          title: "Corner to corner is not always half",
          body: "In a square a diagonal halves the figure, but a diagonal of a five-sided figure does not.",
        },
      ],
    },
  ],
};
