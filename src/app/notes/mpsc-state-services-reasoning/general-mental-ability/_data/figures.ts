import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_MN_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Figure Series and Analogies",
  title: "Figure Series and Analogies",
  oneLineDefinition:
    "Follow one part of a figure at a time, write down the rule it obeys from step to step, and keep the option that obeys every rule at once.",
  whyItMatters:
    "Sixteen questions in the bank: ten figure series and figure grids, and six analogies, completions, odd figures and dot placements.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsmnfi-series",
      name: "Figure series and grids",
      intuition:
        "A figure series (आकृती मालिका) changes by a fixed rule. Several parts may move at once, so track them one at a time rather than looking at the whole picture.",
      definition:
        "1. Pick one part (a letter, a dot, an arrow, a shaded piece) and note where it goes, how it turns, or how many there are in each figure.\n" +
        "2. Check whether the change is the same each step, or whether **two moves take turns** (one move on odd steps, another on even steps).\n" +
        "3. In a grid of figures, find the rule along a row or down a column, and apply it to the incomplete row.\n" +
        "4. Strike out every option that breaks any one rule; usually only one survives.\n" +
        "- Common moves: a turn of 45° or 90°, one place round the corners, one line added, the next part shaded.",
      authoredExample: {
        prompt: "A square has a dot in its top-left corner. In each next figure the dot moves one corner clockwise and one line is added inside the square; figure 1 has no line. What does figure 4 show?",
        steps: [
          "The dot goes top-left, top-right, bottom-right, bottom-left.",
          "Lines: 0, 1, 2, 3.",
        ],
        answer: "The dot in the bottom-left corner, with three lines",
      },
      selfCheckExample: {
        prompt: "An arrow points up in figure 1 and turns 45° clockwise in each next figure. Where does it point in figure 5?",
        steps: ["Four turns of 45° make 180°."],
        answer: "Down",
      },
      practiceSet: [
        { prompt: "Letters at the corners of a square move one corner clockwise each step. A is top-left in figure 1. Where is it in figure 3?", answer: "Bottom-right", method: "Top-left, top-right, bottom-right." },
        { prompt: "A circle in eight parts has 1, 3 and 5 parts shaded in the first three figures. How many in figure 4?", answer: "7", method: "Two more each step." },
      ],
      pyqExampleId: "7a3e77ec-d928-4655-bb10-d2b3e366a08d",
      traps: [
        {
          title: "Looking for one move only",
          body: "When no single move works from every figure to the next, test whether two moves take turns. Series in these papers often alternate.",
        },
        {
          title: "Turning the wrong way",
          body: "Clockwise and anticlockwise turns give mirror answers, and both are usually among the options. Check the direction on two steps.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsmnfi-analogy",
      name: "Analogies, completion, odd figures and dots",
      intuition:
        "Each of these asks for one rule: what changed between two figures, what keeps a pattern whole, what all but one share, or which regions the dots sit in.",
      definition:
        "1. **Analogy:** find what changes from the first figure to the second (a turn, a mirror, shading, a count) and do the same to the third.\n" +
        "2. **Completion:** the missing piece continues every line and keeps the figure's symmetry.\n" +
        "3. **Odd one out:** all but one figure share a rule (same count, same turn, same shading); find the one that breaks it.\n" +
        "4. **Dot placement:** for each dot, write which shapes it is inside and which it is outside. A figure works only if it has a region matching every dot.",
      authoredExample: {
        prompt: "Figure X has one dot inside a circle but outside a square, and one dot inside both. Which figure cannot hold both dots: (i) the circle and square partly overlap, or (ii) the circle lies wholly inside the square?",
        steps: [
          "The first dot needs a part of the circle outside the square.",
          "In (ii) every point of the circle is inside the square, so no such part exists.",
        ],
        answer: "(ii)",
      },
      selfCheckExample: {
        prompt: "In an analogy the first figure turns 90° clockwise to give the second. The third figure is an arrow pointing left. What is the fourth?",
        steps: ["Left turned 90° clockwise points up."],
        answer: "An arrow pointing up",
      },
      practiceSet: [
        { prompt: "Four shapes have 3, 5, 7 and 8 sides. Which is the odd one?", answer: "The 8-sided shape", method: "The others have an odd number of sides." },
      ],
      pyqExampleId: "ea67b841-3139-4e2e-937e-eee17217fed5",
      traps: [
        {
          title: "Judging by the look",
          body: "Two options often look alike. Put the rule into words, then test each option against it, part by part.",
        },
        {
          title: "Mirror taken as a turn",
          body: "A mirror image cannot be made by turning. Check a part that is not symmetric, such as a flag or a letter, to tell them apart.",
        },
      ],
    },
  ],
};
