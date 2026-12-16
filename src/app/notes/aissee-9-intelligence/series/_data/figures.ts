import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SE_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Figure Series",
  title: "Figure Series",
  oneLineDefinition:
    "In a figure series each figure changes into the next by the same kind of step, either something moving or turning round the box, or parts being added; find the step and take it once more.",
  whyItMatters:
    "Six of the eighteen questions, three EASY and three MODERATE, and each needs its picture. Three move or turn something (a dot that moves 1, 2, 3 spots, a clock hand that moves 1, 2, 3 hours, arrows that each turn 90°), and three add parts (5 lines a figure, one arrow a box, lines added to the arms of a cross by turns).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9sefi-move",
      name: "Moving and turning",
      intuition:
        "Follow one thing through the figures: a dot, a clock hand, an arrow. Count how far it moves at each step. The steps may be equal (2 spots every time) or grow (1, 2, 3), just like the gaps in a number series. Then take the next step.",
      definition:
        "- Number the places a thing can be in: the **8 spots** of a square (4 corners and 4 side middles), the **12 hours** of a clock.\n" +
        "- Count the **step** each time and note the **direction** (clockwise or anticlockwise).\n" +
        "- Steps can be **equal** or **grow** (1, 2, 3, 4).\n" +
        "- An arrow can also **turn on the spot**: 90° (a quarter turn) or 45° at each step.\n" +
        "- Going past the start, **keep counting round**: after 12 on a clock comes 1.",
      table: {
        columns: ["What moves", "Count in", "One full round"],
        rows: [
          { cells: ["A dot round a square", "spots (corners and side middles)", "8 spots"] },
          { cells: ["A clock hand", "hours", "12 hours"] },
          { cells: ["An arrow turning on the spot", "quarter turns of 90°", "4 quarter turns"] },
          { cells: ["An arrow turning on the spot", "eighth turns of 45°", "8 eighth turns"] },
        ],
        caption: "Moving 9 spots round a square ends in the same place as moving 1, because 8 spots make a full round.",
      },
      selfCheckExample: {
        prompt: "A clock hand points to 2, then 4, then 7, then 11. If the steps keep growing by 1, where does it point next?",
        steps: ["The steps are 2, 3, 4 hours, so the next is 5 hours: 11 + 5 = 16, which is 4 on a clock."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "A dot starts at the top left corner of a square and moves clockwise round its 8 spots (corners and side middles), 2 spots at a time. Where is it after two moves?", answer: "The bottom right corner" },
        { prompt: "An arrow points up and turns 90° clockwise at every step. Which way does it point after 3 steps?", answer: "Left" },
        { prompt: "A clock hand points to 12 and moves 3 hours at each step. Where does it point after 5 steps?", answer: "3" },
        { prompt: "An arrow points up and turns 45° clockwise at every step. Which way does it point after 4 steps?", answer: "Down" },
      ],
      pyqExampleId: "6c7bdab0-84ef-4670-901d-7ecb07ccfea1",
      traps: [
        {
          title: "Assuming the steps are equal",
          body: "A dot that moves 1 spot, then 2, then 3 will move 4 next, not 3 again. Count every step before taking the next one.",
        },
        {
          title: "Turning one arrow but not the others",
          body: "When a box holds four arrows and each turns 90° clockwise, all four turn. An option where one arrow has not turned is wrong.",
        },
        {
          title: "Losing count past the start",
          body: "On a clock, 8 + 3 is 11 and 11 + 5 is 4. Take away 12 whenever the count goes past 12.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9sefi-grow",
      name: "Parts added at each step",
      intuition:
        "Some figure series grow: every figure has a few more lines, arrows or shapes than the one before. Count the parts in each figure and write the counts as a number series. Then check where the new parts go and in what order they are drawn.",
      definition:
        "- **Count** the lines, arrows or shapes in each figure and find the pattern of the counts (+1 each time, +5 each time).\n" +
        "- Find the **order** in which parts are drawn (left side, bottom, right side, top) or the **pattern** they follow (right, left, right, left).\n" +
        "- Parts may be added to **two places by turns**: first here, then there.\n" +
        "- The answer must have **both** the right count and the right arrangement.",
      table: {
        columns: ["How it grows", "What to check in the answer"],
        rows: [
          { cells: ["Same number of parts added each time", "the count is the last count plus that number"] },
          { cells: ["Parts that take turns (right, left, right)", "the new part continues the pattern"] },
          { cells: ["Two places grow by turns", "only the place whose turn it is has grown"] },
          { cells: ["A frame drawn side by side", "the sides appear in the same order as before"] },
        ],
        caption: "Two options often have the right count; only one has the parts in the right places.",
      },
      selfCheckExample: {
        prompt: "Boxes hold 1, 3, 5 and 7 stars. How many stars does the next box hold?",
        steps: ["Two stars are added each time: 7 + 2."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Boxes hold 2, 4, 7 and 11 lines. How many lines does the next box hold?", answer: "16", method: "2, 3, 4 lines are added, then 5." },
        { prompt: "Stars are added one at a time, black and white by turns, starting with black. What colour is the 7th star?", answer: "Black", method: "Odd places are black." },
        { prompt: "A cross starts with 1 line on each arm. A line is added to the up and down arms, then to the side arms, by turns. After three steps, how many lines are on each?", answer: "3 on the up and down arms, 2 on the side arms" },
        { prompt: "Each figure has 3 more lines than the one before. The first figure has 4 lines. How many lines does the fifth figure have?", answer: "16", method: "4 + 3 × 4." },
      ],
      pyqExampleId: "b4500b20-fe5d-4089-b7fa-ef006bf4e0b4",
      traps: [
        {
          title: "Getting the count right but the order wrong",
          body: "When arrows take turns pointing right and left, a box with four arrows must end with the one that comes fourth in the pattern. Check the order, not just the number.",
        },
        {
          title: "Growing both places at once",
          body: "If lines are added to the up and down arms and the side arms by turns, only one of them grows at each step.",
        },
      ],
    },
  ],
};
