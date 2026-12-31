import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_FI_SERIES_NOTE: SubtopicNote = {
  subtopicName: "Figure Series",
  title: "Figure Series",
  oneLineDefinition:
    "Finding the next figure from the way parts turn and move.",
  whyItMatters:
    "5 questions, 3 of them EASY. Follow one part at a time and drop options after each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrfi-turn",
      name: "One steady turn or move",
      intuition:
        "A part usually turns by a fixed angle or moves a fixed number of places at every step. Read the first few steps and continue.",
      definition:
        "- **Clockwise**: top left, top right, bottom right, bottom left.\n" +
        "- **Turns**: \\(45^\\circ\\), \\(90^\\circ\\) or \\(135^\\circ\\), often the same every time.\n" +
        "- **Corner items**: they move round one place together.\n" +
        "- **Tail and head**: a part attached to an arrow turns with it.\n" +
        "- **Cycle**: four quarter turns bring the start back.",
      visualizationSlug: "ssc-turning-arrow",
      formula: {
        label: "Quarter turns repeat every four steps",
        latex: "4\\times90^\\circ=360^\\circ",
      },
      authoredExample: {
        prompt: "An arrow points up, then right, then down. What comes fifth?",
        steps: [
          "It turns \\(90^\\circ\\) clockwise each time.",
          "Fourth is left and fifth is up.",
        ],
        answer: "Up",
      },
      selfCheckExample: {
        prompt: "A dot sits in the top left corner of a square and moves two corners clockwise each step. Where is it after three steps?",
        steps: [
          "Three steps of 2 give 6 corners.",
          "\\(6-4=2\\) corners past the start.",
        ],
        answer: "Bottom right",
      },
      practiceSet: [
        { prompt: "Arrow up turns \\(135^\\circ\\) clockwise. It points?", answer: "down and to the right" },
        { prompt: "Arrow right turns \\(90^\\circ\\) clockwise. It points?", answer: "down" },
        { prompt: "A corner item moves one place clockwise from top right. Where now?", answer: "bottom right" },
        { prompt: "After 4 quarter turns a figure looks?", answer: "as at the start" },
      ],
      pyqExampleId: "9e40938f-1ee0-459c-8217-2095b77ef735",
      traps: [
        {
          title: "Turning the wrong way",
          body: "An option may show the right angle turned the opposite way. Check two steps to fix clockwise or anticlockwise.",
        },
        {
          title: "One part checked",
          body: "Options often agree on the arrow and differ in the corner items. Check every part before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrfi-multi",
      name: "Several parts, separate rules",
      intuition:
        "Each shape keeps its own rule. Write the path of one shape, reject the options that break it, and then take the next.",
      definition:
        "- **Path**: note where the shape is in each picture.\n" +
        "- **Shading**: it may switch on and off in turn.\n" +
        "- **Alternating shapes**: two forms may take turns.\n" +
        "- **Moving one at a time**: sometimes only one symbol moves in each step.",
      visualizationSlug: "ssc-t2-figure-series",
      formula: {
        label: "Alternation",
        latex: "\\text{odd steps one form, even steps the other}",
      },
      authoredExample: {
        prompt: "A square sits top left, then top right, then bottom right. It is black, white, black. Describe the fourth.",
        steps: [
          "Path goes clockwise, so bottom left.",
          "Shading alternates, so white.",
        ],
        answer: "White square at bottom left",
      },
      selfCheckExample: {
        prompt: "A shape reads circle, triangle, circle, triangle. What is the fifth and sixth?",
        steps: [
          "Odd places hold circles.",
        ],
        answer: "Circle, then triangle",
      },
      practiceSet: [
        { prompt: "Black, white, black, white: the next?", answer: "black" },
        { prompt: "Positions 1, 3, 5 on a border: next?", answer: "7" },
        { prompt: "If two options share a wrong path, what do you do?", answer: "reject both" },
        { prompt: "Moves of 1, 2, 3 places: next move?", answer: "4 places" },
      ],
      pyqExampleId: "f850360b-8766-44a6-a1ad-ba276cf5af11",
      traps: [
        {
          title: "Forgetting the shading",
          body: "Two options may place every shape correctly and differ only in black or white. Track shading separately.",
        },
        {
          title: "One rule for all",
          body: "Different shapes may move at different speeds or by different paths. Do not assume they move together.",
        },
      ],
    },
  ],
};
