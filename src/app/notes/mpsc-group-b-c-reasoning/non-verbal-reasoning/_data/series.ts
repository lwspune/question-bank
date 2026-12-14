import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_NV_SERIES_NOTE: SubtopicNote = {
  subtopicName: "Figure Series and Odd Figures",
  title: "Figure Series and Odd Figures",
  oneLineDefinition:
    "Find the rule that turns one figure into the next, whether a movement, a turn or a count, and pick the figure that breaks the rule the others share.",
  whyItMatters:
    "Fifteen questions in the bank: ten continue a series or fill a matrix of figures, and five ask for the odd figure out.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgnvse-series",
      name: "Figure series and matrices",
      intuition:
        "A figure series is a number series drawn in shapes. Follow one element at a time across the boxes, write down what it does, and the missing figure is whatever every element does next.",
      definition:
        "1. Pick one element (a dot, an arrow, a symbol) and track it through every box.\n" +
        "2. Name its move: steps round the corners, turns by 45° or 90°, flips, or grows in number.\n" +
        "3. Do the same for each element. Two rules may take turns: one for odd steps, another for even steps.\n" +
        "4. Apply every rule once more and match the option.\n" +
        "- **Matrices:** the rule runs along each row (or down each column). The third figure is often the first two put together, or the first with one part removed.\n" +
        "- **Missing middle place:** work forward from the first box and backward from the next, and check both give the same figure.",
      authoredExample: {
        prompt: "In a row of square boxes, a single black dot sits in the top-left corner of box 1, the top-right of box 2 and the bottom-right of box 3. Where is it in box 5?",
        steps: [
          "The dot moves one corner clockwise each step.",
          "Box 4: bottom-left. Box 5: back to top-left.",
          "Check every other element in the boxes against the same count of steps.",
        ],
        answer: "Top-left corner",
      },
      selfCheckExample: {
        prompt: "An arrow points up in box 1, right in box 2 and down in box 3. Which way does it point in box 6?",
        steps: ["It turns 90° clockwise each step.", "Box 4 left, box 5 up, box 6 right."],
        answer: "Right",
      },
      practiceSet: [
        { prompt: "Box 1 has one line, box 2 three lines, box 3 five lines. How many lines in box 4?", answer: "7", method: "Two more each time." },
        { prompt: "In a 3 × 3 grid of figures, each row's third figure is the first two drawn on top of each other. Row three shows a circle and then a cross. What is the third?", answer: "A circle with a cross inside", method: "Overlay the two." },
      ],
      pyqExampleId: "3112db1f-d2ce-44f8-94fb-6ec398a6a023",
      traps: [
        {
          title: "Following only one element",
          body: "Several options often get the first element right. Check every element in your chosen figure before marking it.",
        },
        {
          title: "Missing the alternating rule",
          body: "If no single move fits all steps, test odd and even steps separately. Many MPSC series swap between two moves.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgnvse-odd",
      name: "The odd figure out",
      intuition:
        "Four figures share a property and one does not (विसंगत). Test the simple properties first: number of lines, number of parts, open or closed, a turn of the same figure or a mirror image.",
      definition:
        "Check, in this order, until one figure stands apart:\n" +
        "1. **Count:** strokes, sides, dots or parts.\n" +
        "2. **Turns and mirrors:** four may be the same figure turned, one a mirror image.\n" +
        "3. **Placement:** where a small element sits relative to a big one.\n" +
        "4. **Shape kind:** straight lines only, curves, closed or open figures.\n",
      authoredExample: {
        prompt: "Which letter is the odd one out: H, K, T, X, M?",
        steps: [
          "Count straight strokes: H 3, K 3, T 2, X 2, M 4.",
          "Strokes do not separate one letter, so try symmetry about a vertical line: H, T, X and M are symmetric; K is not.",
          "K is the odd one.",
        ],
        answer: "K",
      },
      selfCheckExample: {
        prompt: "Four arrows point up, right, down and left; the fifth points up but has two heads. Which is odd?",
        steps: ["The first four are one arrow turned by 90° steps.", "Only the fifth changes the figure itself."],
        answer: "The two-headed arrow",
      },
      practiceSet: [
        { prompt: "A triangle, a square, a pentagon, a circle and a hexagon: which is odd?", answer: "The circle", method: "It has no straight sides." },
      ],
      pyqExampleId: "4eb76e79-d02f-4066-bb96-5fa3e33c3f4b",
      traps: [
        {
          title: "Settling on the first difference you see",
          body: "Every figure differs from the others somehow. The answer is the one property that four share exactly and one lacks; test it on all five.",
        },
        {
          title: "Turned versus flipped",
          body: "A figure turned on the page is the same figure. A mirror image is not, and it is often the odd one.",
        },
      ],
    },
  ],
};
