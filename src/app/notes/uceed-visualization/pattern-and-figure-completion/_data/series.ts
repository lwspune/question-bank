import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PC_SERIES_NOTE: SubtopicNote = {
  subtopicName: "Figure Series",
  title: "Figure Series",
  oneLineDefinition:
    "A row of figures where each one follows from the one before by a turn, a move or a change, and you pick the figure that comes next.",
  whyItMatters:
    "This page has 14 questions, from 2015 to 2026, 7 of them HARD. Each figure usually changes in two or three ways at once, and the wrong options get one of them wrong.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpc-turns",
      name: "Turning figures and step sizes",
      intuition:
        "Many series turn the whole figure, or one part of it, by a set angle each step. Find the angle from the first two figures, check it on the next pair, and see whether the step itself changes.",
      definition:
        "- **Measure the turn:** pick one clear feature (a corner, a dot, a notch) and see how far it moves between figures.\n" +
        "- **The step can change:** it may stay the same, grow by a fixed amount, or alternate between two sizes. Check every pair before deciding.\n" +
        "- **Full turns:** a turn of 360 degrees brings a shape back to where it started, so large total turns reduce to what is left over.\n" +
        "- **Rings of symbols:** when symbols sit on a ring, count how many places they move each step.\n" +
        "- **Parts turning differently:** an inner and an outer part may turn by different angles or in opposite directions; track them separately.\n" +
        "- **Views of a solid:** when the figures are views of a cube, follow the marked face as it moves from face to face.",
      table: {
        columns: ["Step pattern", "Example of steps"],
        rows: [
          { cells: ["Same each time", "45, 45, 45 degrees"] },
          { cells: ["Alternating", "1 place, 3 places, 1 place"] },
          { cells: ["Growing", "30, 60, 90 degrees"] },
        ],
      },
      selfCheckExample: {
        prompt: "An arrow points up, then right, then down. Each figure turns it by the same amount. Where does it point in the fifth figure?",
        steps: ["Each step is a quarter turn clockwise.", "Figure 4 points left, figure 5 points up again."],
        answer: "Up",
      },
      practiceSet: [
        { prompt: "A shape turns 45 degrees clockwise each step. After 8 steps, where is it?", answer: "Back where it started (8 × 45 = 360 degrees)" },
        { prompt: "Symbols on a ring of 12 move 2, 4, 2, 4 places. What is the next move?", answer: "2 places" },
        { prompt: "An inner square turns clockwise and the outer ring anticlockwise. How do you check an option?", answer: "Check each part separately against its own rule" },
      ],
      pyqExampleId: "c64adeda-eb73-45da-bc76-f7d34821bc84",
      traps: [
        {
          title: "Assuming a fixed step",
          body: "Check every pair. A step that grows or alternates looks fixed if you only compare the first two figures.",
        },
        {
          title: "Clockwise or anticlockwise",
          body: "A quarter turn one way equals three quarter turns the other way. Decide the direction from a clear feature, not the outline.",
        },
        {
          title: "Turned versus flipped",
          body: "A flipped (mirrored) shape is not the same as a turned one. An asymmetric detail shows which happened.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpc-moving-parts",
      name: "Parts that change on their own",
      intuition:
        "A busy figure is usually several simple parts, each with its own rule: one moves around the border, one changes colour, one grows. Follow each part through the whole series, then pick the option where every part is right.",
      definition:
        "- **List the parts:** name each object, dot or shape before looking for rules.\n" +
        "- **One rule per part:** a part may move a fixed number of cells, cycle through colours, face alternate ways, grow, or stay put.\n" +
        "- **Hidden parts:** a part that lands on another part's cell may be hidden under it; it is still there.\n" +
        "- **Eliminate:** check one part across all options and strike out the misses, then check the next part.\n" +
        "- **Sequences of shapes for sounds or motions:** match each frame to the sound or pose it shows, in order.",
      table: {
        columns: ["Kind of change", "What to track"],
        rows: [
          { cells: ["Position", "Cells moved, which way round"] },
          { cells: ["Colour", "The order of colours, and whether it repeats"] },
          { cells: ["Direction", "Facing left or right, up or down"] },
          { cells: ["Size or count", "How much bigger or how many more each step"] },
        ],
      },
      selfCheckExample: {
        prompt: "In three boxes a star moves one corner clockwise each time (top-left, top-right, bottom-right) and a circle goes white, black, white. What is in box 4?",
        steps: ["The star moves on to the bottom-left corner.", "The circle alternates, so it is black."],
        answer: "Star at bottom-left, black circle",
      },
      practiceSet: [
        { prompt: "A dot moves 2 cells clockwise round an 8-cell border each step. After 4 steps, how far has it moved?", answer: "8 cells, back to its start" },
        { prompt: "Colours go red, blue, green, red, blue. What comes next?", answer: "Green" },
        { prompt: "Two options differ only in one part. What do you check?", answer: "That part's rule across the whole series" },
      ],
      pyqExampleId: "009cc35a-1da9-4d9b-b132-6c5c4b3fb4a6",
      traps: [
        {
          title: "Checking only one part",
          body: "Most wrong options get one part right and another wrong. Check every part before choosing.",
        },
        {
          title: "Size by eye",
          body: "When a part grows, the next one is one step larger, not much larger. Compare the step sizes.",
        },
        {
          title: "Parts that do not move",
          body: "Some parts stay fixed in every figure. Spotting them early leaves fewer things to track.",
        },
      ],
    },
  ],
};
