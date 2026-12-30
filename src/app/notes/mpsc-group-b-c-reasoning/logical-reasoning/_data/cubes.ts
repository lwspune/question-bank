import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LR_CUBES_NOTE: SubtopicNote = {
  subtopicName: "Cubes, Dice and Figure Counting",
  title: "Cubes, Dice and Figure Counting",
  oneLineDefinition:
    "Find opposite faces of a cube (घन) from its views, count the squares and triangles in a figure without missing any, and follow a figure pattern, a fold or a missing piece.",
  whyItMatters:
    "Twelve questions in the bank, every one built on a picture: five on cubes and their nets, four on counting squares or triangles, and three on figure patterns, folds and missing pieces.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscglrcu-dice",
      name: "Cubes and dice: opposite faces",
      intuition: "A face can never be next to the face opposite it. Every face seen beside a number rules that face out as its opposite.",
      definition:
        "1. From each view, list the faces seen next to each number.\n" +
        "2. A number's opposite is the one face never seen next to it.\n" +
        "3. If two views share exactly one number and it is in the same place, the other faces in matching places are opposite each other.\n" +
        "- **Net of a cube:** in a straight row of faces, the 1st and 3rd are opposite. Two faces that touch in the net are never opposite.\n" +
        "- When a cube is turned, its opposite pairs never change. Work out the pairs first, then turn it.",
      authoredExample: {
        prompt: "One view of a cube shows 1, 2 and 3. Another view shows 1, 4 and 5. Which number is opposite 1?",
        steps: ["1 is seen next to 2, 3, 4 and 5.", "The only number never seen next to 1 is 6."],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "In a net, four faces A, B, C and D are in one straight row, with E above B and F below B. Which face is opposite A?",
        steps: ["In a straight row of faces, the 1st and 3rd are opposite.", "A is 1st and C is 3rd."],
        answer: "C",
      },
      practiceSet: [
        { prompt: "On a cube, 2 is opposite 5 and 3 is opposite 6. Which number is opposite 1?", answer: "4", method: "Three opposite pairs use all six numbers, so 1 pairs with the one left." },
      ],
      pyqExampleId: "911c6c85-f77e-48ad-a2a0-80cf7867ce64",
      traps: [
        {
          title: "Deciding from a single view",
          body: "One view shows only three faces. A face you cannot see is not yet known to be opposite; use every view before deciding.",
        },
        {
          title: "Changing the pairs while turning",
          body: "Turning a cube moves faces around, but the opposite pairs stay the same. Fix the pairs before you turn it in your head.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrcu-count",
      name: "Counting squares and triangles",
      intuition: "Count by size or by corner, never by eye. A fixed order makes sure each shape is counted once.",
      definition:
        "- **Squares in an n by n grid:** 1² + 2² + ... + n² = n(n + 1)(2n + 1) ÷ 6. A chessboard is 8 by 8.\n" +
        "- **Triangles in a fan:** if k lines run from one corner to the opposite side, any two of them make a triangle: k(k − 1) ÷ 2.\n" +
        "- For other figures, label every corner and count the triangles at each size, smallest first.",
      authoredExample: {
        prompt: "How many squares of all sizes are there in a 3 by 3 grid of small squares?",
        steps: ["1 by 1 squares: 9. 2 by 2 squares: 4. 3 by 3 squares: 1.", "9 + 4 + 1 = 14."],
        answer: "14",
      },
      selfCheckExample: {
        prompt: "In a triangle, two extra lines are drawn from the top corner to the base, so four lines in all run from the top corner to the base. How many triangles are there?",
        steps: ["Any two of the four lines, with the base, make a triangle.", "4 × 3 ÷ 2 = 6."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "How many squares of all sizes are there in a 4 by 4 grid?", answer: "30", method: "16 + 9 + 4 + 1." },
      ],
      pyqExampleId: "2b361f59-dd2a-48ee-9d0b-f2cf5b19cb6c",
      traps: [
        {
          title: "Counting only the smallest shapes",
          body: "A grid also holds larger squares made of several small ones. Count every size.",
        },
        {
          title: "Counting a shape twice",
          body: "Counting by eye in no fixed order repeats some shapes and misses others. Go size by size or corner by corner.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrcu-pattern",
      name: "Figure patterns, folds and missing pieces",
      intuition: "A figure question changes one or two things at a time: position, colour, number or turn. Name each change, then apply it.",
      definition:
        "1. **Figure analogy:** compare the first pair and name every change (moved to the opposite corner, filled in, turned 90°). Make the same changes to the third figure.\n" +
        "2. **Paper folding and punching:** each fold doubles the layers. A hole punched through all layers appears once in each layer, mirrored across every fold line.\n" +
        "3. **Missing piece:** match the edges and the lines that run into the gap. Do not turn or flip the piece unless the question allows it.",
      authoredExample: {
        prompt: "A square sheet is folded in half from left to right, and one hole is punched near the fold. How many holes show when it is opened, and where?",
        steps: ["The fold makes two layers, so the punch makes two holes.", "They are mirror images of each other across the fold line."],
        answer: "Two holes, one on each side of the fold",
      },
      selfCheckExample: {
        prompt: "A square sheet is folded in half twice, first left to right and then top to bottom, and one hole is punched through all the layers. How many holes show when it is opened?",
        steps: ["Two folds make four layers.", "The punch makes one hole in each layer."],
        answer: "Four",
      },
      practiceSet: [
        { prompt: "In a figure pair, an arrow pointing up turns to point right. By the same rule, which way does an arrow pointing left end up?", answer: "Up", method: "The rule is a quarter turn clockwise: left turns to up." },
      ],
      pyqExampleId: "284b34d8-300a-4876-a9df-d37845c836d3",
      traps: [
        {
          title: "Catching only one change",
          body: "Figure pairs often change two things at once, such as position and colour. Name every change before you look at the options.",
        },
        {
          title: "Forgetting the mirror",
          body: "An unfolded hole is a mirror image across the fold, not a copy shifted sideways. A hole near the fold stays near it on both sides.",
        },
      ],
    },
  ],
};
