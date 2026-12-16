import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_NV_MIRROR_NOTE: SubtopicNote = {
  subtopicName: "Mirror Images and Folding",
  title: "Mirror Images and Folding",
  oneLineDefinition:
    "A mirror at the side swaps left and right, a water surface swaps top and bottom, and a transparent sheet folded on a line lays one half over the other as a mirror image of itself.",
  whyItMatters:
    "Six of the fifteen questions, all MODERATE, and each needs its picture. Three ask for the mirror image of a figure, one for the water image of the number 5374, and two for what a transparent sheet shows after it is folded along a dotted line.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6nvmi-images",
      name: "Mirror and water images",
      intuition:
        "Hold a page up to a mirror: whatever was on the right now appears on the left, but the top is still at the top. A reflection in still water is the other way round: the top goes to the bottom, while left and right stay where they are.",
      definition:
        "- **Mirror image** (mirror on the left or right): **left and right swap**; top and bottom stay.\n" +
        "- **Water image** (water below the figure): **top and bottom swap**; left and right stay.\n" +
        "- In a mirror image of a number or word, the **order reverses** and **each character flips**.\n" +
        "- In a water image, the **order stays** and each character turns **upside down**.\n" +
        "- Check one small part at a time: which side a circle is on, which way an arrow points, which side is shaded.",
      table: {
        columns: ["Looks the same in", "Digits", "Capital letters"],
        rows: [
          { cells: ["A mirror", "0, 1, 8", "A, H, I, M, O, T, U, V, W, X, Y"] },
          { cells: ["Water", "0, 1, 3, 8", "B, C, D, E, H, I, K, O, X"] },
        ],
        caption: "3 has a level line of symmetry, so it is unchanged in water but reversed in a mirror.",
      },
      selfCheckExample: {
        prompt: "A figure has a star in its top left corner. A mirror stands on its right side. Where is the star in the mirror image?",
        steps: ["Left and right swap; top stays top."],
        answer: "Top right corner",
      },
      practiceSet: [
        { prompt: "A figure has a shaded part at its bottom left. Where is the shaded part in its water image?", answer: "Top left" },
        { prompt: "An arrow points to the upper right. Which way does its mirror image point (mirror at the side)?", answer: "Upper left" },
        { prompt: "Which digit looks the same in water but not in a mirror: 3, 0 or 8?", answer: "3" },
        { prompt: "Which capital letter looks the same in a mirror: P, T or R?", answer: "T" },
      ],
      pyqExampleId: "69071278-8375-4ffc-b5e4-7b67cad9ff9b",
      traps: [
        {
          title: "Mixing up a mirror and a turn",
          body: "A figure turned upside down is not a mirror image. In a mirror at the side only left and right change; the top stays at the top.",
        },
        {
          title: "Forgetting to flip each character",
          body: "A mirror image of a number reverses the order and also flips every digit. Writing the digits backwards in their normal shape is wrong.",
        },
        {
          title: "Reversing the order in a water image",
          body: "Water swaps top and bottom only, so the digits of 5374 stay in the same order, each turned upside down.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6nvmi-fold",
      name: "Folding a transparent sheet",
      intuition:
        "Draw on a clear plastic sheet and fold it along a line. The folded half lands on the other half as its mirror image in the fold line, and because the sheet is clear you see both halves' lines at once.",
      definition:
        "- The half that is folded over becomes its **mirror image in the fold line**.\n" +
        "- A mark at some distance from the fold lands the **same distance** on the other side.\n" +
        "- A slanting line **changes its slant**: one going down to the right goes down to the left.\n" +
        "- The final picture shows the **marks of both halves** together.",
      table: {
        columns: ["On the folded half", "After folding over an upright fold"],
        rows: [
          { cells: ["A dot 2 cm left of the fold", "a dot 2 cm right of the fold"] },
          { cells: ["A line going down to the right", "a line going down to the left"] },
          { cells: ["A line touching the fold", "still touches the fold at the same point"] },
          { cells: ["Shapes on the half that stays", "unchanged, with the folded marks laid on top"] },
        ],
        caption: "Ask which half moves, then flip only that half.",
      },
      selfCheckExample: {
        prompt: "A clear sheet has a dot 3 cm to the left of an upright fold line. The left half is folded over onto the right half. Where is the dot now?",
        steps: ["It lands the same distance on the other side of the fold."],
        answer: "3 cm to the right of the fold",
      },
      practiceSet: [
        { prompt: "On a clear sheet, the left half has a line from the bottom of an upright fold up to the top left corner. The left half is folded onto the right. Where does the line run now?", answer: "From the bottom of the fold up to the top right corner" },
        { prompt: "A clear sheet is folded along an upright line in its middle. A small circle sits exactly on the fold. Where is it after folding?", answer: "In the same place, on the fold" },
        { prompt: "A clear sheet has a line down to the right on its left half and a line down to the left on its right half, mirror images of each other. The sheet is folded in the middle. What do you see?", answer: "One line: the two lines land on top of each other" },
        { prompt: "A clear sheet is folded along a level line in its middle, top half down onto the bottom. A dot was near the top edge. Where does it land?", answer: "Near the bottom edge" },
      ],
      pyqExampleId: "aa838e9b-c27b-4473-82f3-84aa427750c7",
      traps: [
        {
          title: "Moving the half without flipping it",
          body: "The folded half does not slide across; it flips. A line sloping down to the right ends up sloping down to the left.",
        },
        {
          title: "Losing the lines of the other half",
          body: "The sheet is transparent, so the marks that were already on the half that stays are still seen. The answer shows both sets of marks.",
        },
      ],
    },
  ],
};
