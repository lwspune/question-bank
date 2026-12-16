import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AN_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Figure Analogies",
  title: "Figure Analogies",
  oneLineDefinition:
    "In a figure analogy the first figure changes into the second by one move, such as a half turn, parts moving round or a mirror flip, and the third figure must change by exactly the same move.",
  whyItMatters:
    "Three of the twenty-nine questions, all MODERATE, and each needs its picture. One turns a flag upside down (a half turn), one moves shaded quarters one place clockwise, and one flips a figure from left to right.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9anfi-turn",
      name: "Turning and moving parts",
      intuition:
        "Pick one clear part of the first figure, like the tip of a flag or one shaded quarter, and see where it has gone in the second figure. Say how far it went and which way: clockwise (the way a clock's hands move) or anticlockwise. Then move the matching part of the third figure by exactly that much, the same way.",
      definition:
        "- Follow **one part** from the first figure to the second.\n" +
        "- A **half turn** (180°) sends top left to bottom right and turns everything upside down.\n" +
        "- A **quarter turn** (90°) clockwise sends top to right, right to bottom, bottom to left, left to top.\n" +
        "- Sometimes only the **shaded parts move round** one place while the outline stays still; check whether a part keeps its own pattern of lines as it moves.\n" +
        "- Move **every** part of the third figure the same way, then compare with each option.",
      table: {
        columns: ["Part at the start", "After a quarter turn clockwise", "After a half turn"],
        rows: [
          { cells: ["Top", "Right", "Bottom"] },
          { cells: ["Right", "Bottom", "Left"] },
          { cells: ["Top left corner", "Top right corner", "Bottom right corner"] },
          { cells: ["Top right corner", "Bottom right corner", "Bottom left corner"] },
          { cells: ["Bottom left corner", "Top left corner", "Top right corner"] },
          { cells: ["Upper left half shaded", "Upper right half shaded", "Lower right half shaded"] },
        ],
        caption: "A half turn clockwise and a half turn anticlockwise end in the same place; a quarter turn does not.",
      },
      selfCheckExample: {
        prompt: "In a square, the top left corner is shaded. The square is given a half turn. Which corner is shaded now?",
        steps: ["A half turn sends the top left corner to the bottom right."],
        answer: "The bottom right corner",
      },
      practiceSet: [
        { prompt: "An arrow points to the top right corner of a box. The box is given a quarter turn clockwise. Where does the arrow point now?", answer: "The bottom right corner" },
        { prompt: "A flag flies at the top of its pole, to the right. The figure is turned upside down by a half turn. Where is the flag now?", answer: "At the bottom of the pole, to the left" },
        { prompt: "In a square cut into four quarters, only the top right quarter is shaded. The shading moves one quarter clockwise. Which quarter is shaded now?", answer: "The bottom right quarter" },
        { prompt: "The upper left half of a square, cut by a diagonal, is shaded. The square is given a half turn. Which half is shaded now?", answer: "The lower right half" },
      ],
      pyqExampleId: "41a6252d-74bf-4728-a8ab-2ba0afab823f",
      traps: [
        {
          title: "Moving only one part",
          body: "After a half turn the shading moves too. An option where the pole has turned but the shaded half has stayed where it was is wrong.",
        },
        {
          title: "Turning the wrong way",
          body: "A quarter turn clockwise and a quarter turn anticlockwise end in different places. Find the direction from the first pair before moving the third figure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9anfi-flip",
      name: "Flipping a figure",
      intuition:
        "A flip is what you see in a mirror. In a left to right flip, everything on the left goes to the right and everything on the right goes to the left, but the top stays at the top. A sloping line changes the way it slopes.",
      definition:
        "- **Left to right flip:** left and right swap; top and bottom stay where they are.\n" +
        "- **Top to bottom flip:** top and bottom swap; left and right stay where they are.\n" +
        "- A **sloping line** changes its slope in either flip: a line rising to the right becomes a line rising to the left.\n" +
        "- A part in the **middle** of the flip line stays in the middle.\n" +
        "- To tell a flip from a turn, look at the top: a half turn moves the top part to the bottom, a left to right flip does not.",
      table: {
        columns: ["Part at the start", "After a left to right flip", "After a top to bottom flip"],
        rows: [
          { cells: ["Top left", "Top right", "Bottom left"] },
          { cells: ["Bottom right", "Bottom left", "Top right"] },
          { cells: ["Middle of the top", "Middle of the top", "Middle of the bottom"] },
          { cells: ["Line rising to the right", "Line rising to the left", "Line rising to the left"] },
        ],
        caption: "A shape that looks the same in a mirror, such as a circle or an upright triangle, stays the same after a left to right flip.",
      },
      selfCheckExample: {
        prompt: "A star is in the bottom left corner of a square. The square is flipped left to right. Where is the star now?",
        steps: ["Left and right swap; the bottom stays at the bottom."],
        answer: "The bottom right corner",
      },
      practiceSet: [
        { prompt: "A dot is in the top right corner of a box. The box is flipped top to bottom. Where is the dot now?", answer: "The bottom right corner" },
        { prompt: "A box has a diagonal rising from the bottom left corner to the top right corner. The box is flipped left to right. Which way does the diagonal run now?", answer: "From the bottom right corner up to the top left corner" },
        { prompt: "A triangle sits in the middle of the top edge of a box. The box is flipped left to right. Where is the triangle now?", answer: "Still in the middle of the top edge" },
        { prompt: "A dot is in the top left corner of a box. Where is it after a left to right flip, and where after a half turn?", answer: "Top right after the flip; bottom right after the half turn" },
      ],
      pyqExampleId: "c482880a-527f-4e89-885d-3ab83f30071c",
      traps: [
        {
          title: "Taking a flip for a turn",
          body: "A half turn moves a top part to the bottom; a left to right flip keeps it at the top. If the first pair keeps the top part at the top, the change is a flip.",
        },
        {
          title: "Forgetting to flip the line",
          body: "When a box is flipped left to right, its diagonal changes slope as well. An option with the shapes moved but the diagonal unchanged is wrong.",
        },
      ],
    },
  ],
};
