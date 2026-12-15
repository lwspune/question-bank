import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PC_COMPLETE_NOTE: SubtopicNote = {
  subtopicName: "Completing Patterns",
  title: "Completing Patterns",
  oneLineDefinition:
    "Finding the piece that fills a gap in a pattern, rebuilding a whole figure from a quarter, and counting shapes in a symmetric design.",
  whyItMatters:
    "This page has 9 questions, from 2015 to 2024, 5 of them HARD. The right piece is the one that continues every line at every edge of the gap, and the wrong ones fail at a single edge.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpc-missing-piece",
      name: "The missing piece",
      intuition:
        "A gap in a pattern has edges, and every line, colour and shape that reaches an edge must carry on into the missing piece at the same point and angle. Check the edges, one at a time.",
      definition:
        "- **Edges first:** mark where each line meets the gap's border, then look for an option with lines at exactly those points.\n" +
        "- **Repeating backgrounds:** find how often the pattern repeats; the missing piece is the part one repeat away from a part you can see.\n" +
        "- **Turned gaps:** if the gap is a tilted square or a triangle pointing down, turn each option to match before comparing.\n" +
        "- **Two pieces into one:** when two pieces make a whole, place each segment of both pieces in its spot and read off what is left.\n" +
        "- **Colour patterns:** a colour pattern repeating along diagonals or rows fixes the colour of every missing cell.",
      table: {
        columns: ["Wrong option", "How to spot it"],
        rows: [
          { cells: ["Shifted copy of the pattern", "Lines meet the edge at the wrong points"] },
          { cells: ["Another part of the pattern", "Right style, wrong position in the repeat"] },
          { cells: ["Mirrored piece", "Fits one edge, fails the opposite one"] },
        ],
      },
      selfCheckExample: {
        prompt: "A striped wall has diagonal stripes, red then white, each stripe 1 cell wide, rising to the right. A square of 2 by 2 cells is missing. The stripe entering the gap at its bottom-left corner is red. What colour is the top-right cell of the gap?",
        steps: ["Stripes rise to the right, so the bottom-left and top-right cells lie on the same diagonal.", "That diagonal is red."],
        answer: "Red",
      },
      practiceSet: [
        { prompt: "What do you check first for a missing piece?", answer: "Where each line meets the gap's edges" },
        { prompt: "The gap is a square turned 45 degrees. What do you do to the options?", answer: "Turn them by 45 degrees to match" },
        { prompt: "An option matches three edges but not the fourth. Is it right?", answer: "No, every edge must match" },
      ],
      pyqExampleId: "00daa232-2605-44fd-85ed-8bf59a98b0d8",
      traps: [
        {
          title: "Matching the style",
          body: "Every option is drawn in the pattern's style. Style is not enough; positions at the edges decide.",
        },
        {
          title: "Checking one edge",
          body: "Wrong options are often shifted copies that fit one edge. Check all four edges.",
        },
        {
          title: "Forgetting to turn",
          body: "A tilted gap needs the options turned to the same angle before lines can be compared.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpc-symmetry",
      name: "Symmetry: rebuilding and counting",
      intuition:
        "A quarter of a symmetric design is enough to rebuild the whole: mirror it across both axes. And to count shapes in the whole, multiply what lies fully inside one part, then add the shapes that the axes cut, counted once each.",
      definition:
        "- **Mirroring twice:** mirroring a quarter across the x-axis and then the y-axis gives a design symmetric both ways.\n" +
        "- **Check details near the axes:** the parts next to an axis meet their mirror images, so they decide which whole figure is right.\n" +
        "- **Counting with rotation:** count the shapes fully inside one part and multiply by the number of parts.\n" +
        "- **Shapes cut by an axis:** a half shape on a dividing line joins its other half from the next part, so it counts once in the whole, not twice.\n" +
        "- **The centre:** a shape at the centre is shared by every part and counts once.",
      table: {
        columns: ["Where the shape is", "How it counts in the whole"],
        rows: [
          { cells: ["Fully inside one part", "Once per part"] },
          { cells: ["Cut by one dividing line", "Once per line"] },
          { cells: ["At the centre", "Once"] },
        ],
      },
      selfCheckExample: {
        prompt: "One half of a symmetric butterfly shows 3 spots inside its wing and 1 spot cut in half by the middle line. How many spots does the whole butterfly have?",
        steps: ["Spots inside: 3 in each half, so 6.", "The cut spot joins its other half: 1 spot."],
        answer: "7",
      },
      practiceSet: [
        { prompt: "A quarter of a symmetric tile holds 2 full stars. How many full stars in the whole tile, ignoring cut ones?", answer: "8" },
        { prompt: "Does a half circle on a dividing line count as two shapes in the whole?", answer: "No, it joins into one circle" },
        { prompt: "Which details decide between two mirrored whole figures?", answer: "The ones next to the axes" },
      ],
      pyqExampleId: "4d30c4cc-4fd2-44a1-80b5-bbc7778866f9",
      traps: [
        {
          title: "Double counting on the lines",
          body: "A shape cut by a dividing line belongs to two parts. Count it once.",
        },
        {
          title: "Missing the centre",
          body: "A notch at the centre of each part joins into one central shape. Count it once, not once per part.",
        },
        {
          title: "Mirror order",
          body: "Mirroring across both axes gives the same result in either order, but each mirror must flip the details, not copy them.",
        },
      ],
    },
  ],
};
