import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PC_TILES_NOTE: SubtopicNote = {
  subtopicName: "Tiles and Repeating Units",
  title: "Tiles and Repeating Units",
  oneLineDefinition:
    "Finding the unit that repeats to make a pattern, which printing blocks or tiles can make it, and which tiles fit together without gaps.",
  whyItMatters:
    "This page has 10 questions, from 2015 to 2026, 7 of them HARD. Each turns on what a unit is allowed to do: turn, flip, or neither.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpc-repeat-units",
      name: "Repeating units and printing blocks",
      intuition:
        "A big pattern is one small unit repeated, turned or flipped. Find the smallest piece that, copied, rebuilds everything, and check that nothing extra is left over.",
      definition:
        "- **Smallest unit:** look for the piece that repeats; a symmetric tile can often be built from a quarter of itself, reflected.\n" +
        "- **Printing blocks:** a block prints its own mirror image. Check whether repeating it (turned or flipped as the question allows) gives the pattern.\n" +
        "- **Several right answers:** in multiple-answer questions, a unit and its mirror or turned copy can both work.\n" +
        "- **Changed patterns:** when a question cuts, turns or flips one shape in a pattern, check each change in every option.\n" +
        "- **Fractals:** the smallest branches show the unit; its angles and proportions must match.\n" +
        "- **Circle patterns:** where circles meet, count how many circles touch each gap to find the grid they sit on.",
      table: {
        columns: ["Allowed move", "What it means for the unit"],
        rows: [
          { cells: ["Turn", "Any rotation of the unit can appear"] },
          { cells: ["Flip", "Mirror images of the unit can appear"] },
          { cells: ["Neither", "Only exact copies, side by side"] },
        ],
      },
      selfCheckExample: {
        prompt: "A rubber stamp has the letter F carved on it. What does the printed mark look like?",
        steps: ["A stamp prints its own mirror image."],
        answer: "A backwards F",
      },
      practiceSet: [
        { prompt: "A tile is symmetric left to right and top to bottom. What part of it is enough to rebuild it?", answer: "One quarter, reflected" },
        { prompt: "To print a capital R correctly, what must be carved on the block?", answer: "A mirror-image R" },
        { prompt: "In a fractal, where do you look to find the unit?", answer: "At the smallest branches" },
      ],
      pyqExampleId: "9858cb88-1d91-426b-b331-e7faff059b9d",
      traps: [
        {
          title: "Forgetting the mirror",
          body: "A printing block prints back to front. A block that looks like the pattern may print its mirror image.",
        },
        {
          title: "Leftover parts",
          body: "A unit that rebuilds most of the pattern but leaves an extra or missing line is wrong.",
        },
        {
          title: "Only one answer",
          body: "In multiple-answer questions, a unit and its flipped copy may both work. Check every option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpc-tiles",
      name: "Tiles: turning, flipping and fitting",
      intuition:
        "A real tile can be turned on the floor but not flipped face down, since its pattern is only on one side. And tiles meet without gaps only when every bump on one edge fits a dent on the opposite edge.",
      definition:
        "- **Turn, not flip:** a ceramic tile shows only its top face, so every copy is the tile turned by 0, 90, 180 or 270 degrees.\n" +
        "- **Spotting a flip:** a quarter that is a mirror image of the tile needs a flipped tile, so that option is impossible.\n" +
        "- **Small details:** check small marks (a dot, a strip, a corner square) in each quarter; they show the turn.\n" +
        "- **Seamless tiling:** each edge's bump must match a same-shaped dent on the opposite edge, so copies lock side by side and top to bottom.\n" +
        "- **Patterns of bricks:** turn the pattern until its bricks are level, then look for each tile's group of bricks.",
      table: {
        columns: ["What you see in a quarter", "Possible with one-sided tiles?"],
        rows: [
          { cells: ["The tile turned 90, 180 or 270 degrees", "Yes"] },
          { cells: ["A mirror image of the tile", "No"] },
          { cells: ["Details that match no turn", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "A tile shows a small dot in its top-left corner and a stripe along its top edge. A quarter of a floor shows the dot in the top-right corner and the stripe along the right edge. Is that a turned tile?",
        steps: ["Turn the tile 90 degrees clockwise: the top-left corner goes to top-right and the top edge goes to the right edge.", "Both details match."],
        answer: "Yes, turned 90 degrees clockwise",
      },
      practiceSet: [
        { prompt: "A quarter shows the dot in the top-right corner and the stripe along the top edge. Turned or flipped?", answer: "Flipped left to right, so not possible" },
        { prompt: "How many ways can a square tile be turned?", answer: "4: 0, 90, 180 and 270 degrees" },
        { prompt: "What must a bump on one edge of a tile meet?", answer: "A dent of the same shape on the opposite edge" },
      ],
      pyqExampleId: "62cde5ea-a9ab-4d69-8fd2-1b4b57441ae6",
      traps: [
        {
          title: "Allowing a flip",
          body: "One-sided tiles cannot be flipped. A mirror-image quarter rules an option out.",
        },
        {
          title: "Looking at the outline only",
          body: "A square tile's outline looks the same in every turn. Use the small details inside to tell turns apart.",
        },
        {
          title: "Bumps on the same edge",
          body: "A bump must fit a dent on the opposite edge, not an adjacent one, for copies to lock in a grid.",
        },
      ],
    },
  ],
};
