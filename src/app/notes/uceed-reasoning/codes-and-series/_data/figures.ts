import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_CS_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Figure Series",
  title: "Figure Series",
  oneLineDefinition:
    "Finding the next figure in a sequence where parts move, turn, roll, flip or change colour and number at each step.",
  whyItMatters:
    "This page has 11 questions, from 2015 to 2024, 4 of them HARD. Several things change at once, so tracking one element at a time is the whole method.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucacs-moving-elements",
      name: "Elements that move and turn",
      intuition:
        "In a moving series, each element travels a fixed path at a fixed speed: a quarter turn, one cell along, one step round the edge. Pick one element, follow it through every frame, and repeat for the next.",
      definition:
        "- **One element at a time:** choose a distinctive element, note where it is in each frame, find its step.\n" +
        "- **Common moves:** a quarter or eighth turn about the centre, one place along a fixed path, one cell to the right with wrap-around.\n" +
        "- **Two things at once:** the tile may turn while its contents also move; track the turn and the movement separately.\n" +
        "- **Rolling squares:** a square rolling over a shape turns 90 degrees about its corner at each step; a mark on it turns with it.\n" +
        "- **Repeating strings:** read a grid row by row as one line; it often repeats a block of fixed length.",
      table: {
        columns: ["Move", "What to check"],
        rows: [
          { cells: ["Rotation", "Angle per step, direction"] },
          { cells: ["Travel along a path", "Places per step, wrap-around"] },
          { cells: ["Rolling", "Pivot corner, mark turns 90 degrees"] },
          { cells: ["Repeating block", "Block length"] },
        ],
      },
      selfCheckExample: {
        prompt: "A dot sits at the top of a square in frame 1 and moves a quarter turn clockwise each frame. Where is it in frame 4?",
        steps: ["Frame 2: right. Frame 3: bottom.", "Frame 4: left."],
        answer: "On the left",
      },
      practiceSet: [
        { prompt: "An arrow turns 45 degrees clockwise per step from pointing up. Where after 4 steps?", answer: "Down" },
        { prompt: "A string repeats a block of 7. What is position 15 the same as?", answer: "Position 1" },
        { prompt: "What is the first thing to do with a busy figure series?", answer: "Pick one element and track it" },
      ],
      pyqExampleId: "b5e8e312-e201-4d19-a3a0-a776b321d3a6",
      traps: [
        {
          title: "Two options agree on one element",
          body: "Wrong options are usually right about most elements. Check every element, including small ones like orientation.",
        },
        {
          title: "Turning contents",
          body: "When a tile turns, the symbols on it may turn too. Check each symbol's own orientation, not just its place.",
        },
        {
          title: "Direction of travel",
          body: "Clockwise and anticlockwise give mirror answers. Confirm the direction from the first two frames.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucacs-changing-elements",
      name: "Elements that change form or colour",
      intuition:
        "Some series keep their layout but change the elements themselves: a shape gains sides, a colour moves round the colour wheel, a symbol is mirrored. Name the property that changes and the step it changes by.",
      definition:
        "- **Counting changes:** sides, dots or lines rise or fall by a fixed amount, or by a rule tied to a position (an even tile adds, an odd tile removes).\n" +
        "- **Colour steps:** colours follow the colour wheel in a fixed direction and step size.\n" +
        "- **Mirroring:** symmetric symbols look the same mirrored; only asymmetric ones show a flip.\n" +
        "- **Swaps:** two properties (shape and mark) may change on alternate steps.",
      table: {
        columns: ["Property", "Typical rule"],
        rows: [
          { cells: ["Number of sides", "Plus or minus a fixed amount"] },
          { cells: ["Colour", "Steps round the colour wheel"] },
          { cells: ["Orientation", "Mirror or turn each step"] },
          { cells: ["Shape and mark", "Change on alternate steps"] },
        ],
      },
      selfCheckExample: {
        prompt: "A shape starts as a triangle. Each step adds 2 sides. What is it after three steps?",
        steps: ["3, then 5, 7, 9 sides.", "Three steps: 9 sides."],
        answer: "A nine-sided shape (nonagon)",
      },
      practiceSet: [
        { prompt: "Which symbols look unchanged in a mirror: +, F, =?", answer: "+ and =" },
        { prompt: "A tile rule: even tiles add 2 sides, odd tiles remove 1. A square passes tiles 2 then 3. How many sides?", answer: "5" },
        { prompt: "What should you name first in a changing series?", answer: "The property that changes" },
      ],
      pyqExampleId: "546f999a-0b24-48b0-b752-ff24e1e4b17f",
      traps: [
        {
          title: "Invisible flips",
          body: "A mirrored + or circle looks the same, so a flip can only be seen on asymmetric symbols.",
        },
        {
          title: "Alternating rules",
          body: "If changes seem irregular, check whether two rules take turns on alternate steps.",
        },
        {
          title: "Count, do not estimate",
          body: "Dots and sides must be counted exactly; options often differ by one.",
        },
      ],
    },
  ],
};
