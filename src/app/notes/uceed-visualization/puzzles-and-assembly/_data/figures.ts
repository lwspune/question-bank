import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PA_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Numbers and Pictures from Pieces",
  title: "Numbers and Pictures from Pieces",
  oneLineDefinition:
    "Pieces or strips that join into digits, a picture or complete circles, and figures built by overlapping transparent copies.",
  whyItMatters:
    "This page has 7 questions, from 2015 to 2026, 5 of them HARD. The answer is often a number you type, so there are no options to check against.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpa-digit-puzzles",
      name: "Digits and pictures from pieces",
      intuition:
        "When pieces carry parts of digits or of a picture, the cut edges and the strokes both have to join. Sort pieces into tops and bottoms, or lefts and rights, first; then match strokes across the cuts.",
      definition:
        "- **Turn each piece upright:** strokes of a digit have a right way up; a piece whose strokes look upside down needs turning.\n" +
        "- **Sort by edges:** pieces showing a top bar or top curve belong to the tops of digits; those showing a bottom curve to the bottoms.\n" +
        "- **Join the background:** the cut edges must also make one clean rectangle or square.\n" +
        "- **Map on spines:** a picture split across book spines has its left edge on one book and its right edge on another; colour at an edge shows where a book sits.\n" +
        "- **Circles across strips:** a part-circle on one strip's right edge joins a part-circle of the same height and size on another's left edge.",
      table: {
        columns: ["Clue", "What it tells you"],
        rows: [
          { cells: ["Top bar or curve", "Top half of a digit"] },
          { cells: ["Bottom curve", "Bottom half of a digit"] },
          { cells: ["Straight outer edge", "The piece sits on the border"] },
          { cells: ["Same height and size", "Two part-shapes can join"] },
        ],
      },
      selfCheckExample: {
        prompt: "A seven-segment style digit is cut into a top half and a bottom half. The top half shows a closed loop; the bottom half shows a closed loop. Which digit is it?",
        steps: ["Closed loops in both halves.", "Only 8 has two closed loops."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "A top half shows a closed loop and the bottom half shows one straight stroke down the right side. Which digit?", answer: "9" },
        { prompt: "How do you know a piece is upside down?", answer: "Its strokes read wrongly; turn until they read upright" },
        { prompt: "A strip has half a circle on its right edge 2 cm up. What must its neighbour have?", answer: "A matching half circle 2 cm up on its left edge" },
      ],
      pyqExampleId: "6dff608b-a82e-4d05-b8c3-eb5b191072b3",
      traps: [
        {
          title: "Ignoring the background",
          body: "Strokes can line up while the cut edges do not. Both must join.",
        },
        {
          title: "Digits that look alike",
          body: "6 and 9, or 2 and 5, are each other turned or flipped. Fix which way up each piece is before reading the digit.",
        },
        {
          title: "Count the pieces",
          body: "Every piece must be used. If a digit seems finished with a piece spare, the match is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpa-overlaps",
      name: "Overlapping transparent copies and letters",
      intuition:
        "On transparent sheets nothing hides: every line of every copy shows. So a figure can be built from overlapping copies only if every line belongs to some copy and every copy's whole outline is there.",
      definition:
        "- **Every line accounted for:** each line in the figure must be part of at least one copy.\n" +
        "- **Every copy complete:** each copy placed brings its whole outline; a missing line rules that copy out.\n" +
        "- **Start at a forced spot:** a corner or a lone stroke that only one copy can explain fixes where that copy sits.\n" +
        "- **Letters in a figure:** a letter fits a figure only if every stroke lies along a stroke of the figure, at some size and turn.",
      table: {
        columns: ["What you see", "What it means"],
        rows: [
          { cells: ["A line no copy can make", "Figure impossible"] },
          { cells: ["A copy needing a missing line", "That copy cannot be there"] },
          { cells: ["A spot only one copy explains", "Place that copy first"] },
        ],
      },
      selfCheckExample: {
        prompt: "A transparent sheet has a plus sign on it. Can two copies, overlapped and turned, make a figure that is just a single straight line?",
        steps: ["Each copy brings both of its strokes.", "A single line has no second stroke."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Can a line disappear when transparent copies overlap?", answer: "No" },
        { prompt: "An L-shaped copy is turned 90 degrees. Is it still an L?", answer: "Yes, turned" },
        { prompt: "Where do you start fitting copies into a figure?", answer: "At a spot only one placement can explain" },
      ],
      pyqExampleId: "e712aca3-28c7-4161-9b63-c3ec846078a5",
      traps: [
        {
          title: "Extra lines",
          body: "A copy that adds a line the figure lacks is not allowed. Overlap never hides a line on transparent sheets.",
        },
        {
          title: "Only checking coverage",
          body: "Covering every line is half the test. Each copy must also have all its own lines present.",
        },
        {
          title: "Turning versus flipping",
          body: "Rotating a sheet keeps its face; flipping it shows a mirror image. Check which the question allows.",
        },
      ],
    },
  ],
};
