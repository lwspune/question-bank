import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_MR_SURFACES_NOTE: SubtopicNote = {
  subtopicName: "Counting Surfaces",
  title: "Counting Surfaces",
  oneLineDefinition:
    "Counting the faces of a solid from its views, and how drilling, cutting, merging or extruding changes the count.",
  whyItMatters:
    "This page has 21 questions, from 2015 to 2026, 15 of them HARD. Most are numerical answers, so a careful, systematic count is the only check you get.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvmr-surface-count",
      name: "Counting faces from views",
      intuition:
        "Count surfaces group by group, never one by one across the whole solid. Take the top, then each band or ring of faces, then the bottom, and add. Symmetry lets you count one part and multiply.",
      definition:
        "- **A surface:** one flat face, or one continuous curved surface (a cylinder's side is one surface).\n" +
        "- **Count by layers:** top faces, then each band of side faces, then the base.\n" +
        "- **Use symmetry:** count one quarter or one repeated unit, multiply, then add the faces on the axes once.\n" +
        "- **Hidden faces:** when the question says hidden surfaces are flat, count the unseen base as one face.\n" +
        "- **Check with Euler:** for a solid without holes, vertices − edges + faces = 2.\n" +
        "- **Extruded shapes:** a flat shape with n straight sides, extruded, has n side faces plus top and bottom: n + 2.",
      table: {
        columns: ["Solid", "Surfaces"],
        rows: [
          { cells: ["Cube", "6"] },
          { cells: ["Square pyramid", "5"] },
          { cells: ["Cylinder", "3"] },
          { cells: ["Cone", "2"] },
          { cells: ["Extruded n-sided shape", "n + 2"] },
        ],
      },
      selfCheckExample: {
        prompt: "The letter L is drawn as a 6-sided outline and extruded into a solid. How many surfaces does it have?",
        steps: ["6 side faces.", "Plus top and bottom: 6 + 2."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "A hexagonal prism has how many surfaces?", answer: "8" },
        { prompt: "A solid has 8 vertices and 12 edges, and no holes. How many faces?", answer: "6 (8 − 12 + F = 2)" },
        { prompt: "How many surfaces does a hemisphere have?", answer: "2: the curved one and the flat one" },
      ],
      pyqExampleId: "63f8473b-be7c-4a6f-8704-22e25fce998b",
      traps: [
        {
          title: "Counting the same face twice",
          body: "A face seen in two views is one face. Track faces by position, not by view.",
        },
        {
          title: "Curved surfaces",
          body: "A cylinder's curved side is one surface, not many. Only an edge splits a surface.",
        },
        {
          title: "Forgetting the base",
          body: "The base is often hidden. If hidden surfaces are flat, it still counts once.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvmr-surfaces-after-change",
      name: "Surfaces after drilling, cutting and merging",
      intuition:
        "Every change adds or removes surfaces in a predictable way. A hole adds its walls; a cut adds two new faces; merging can hide faces where solids meet and split others where they poke through. Count what changes, not the whole solid again.",
      definition:
        "- **Drilling a round hole through:** adds one curved wall; the two faces it passes through stay one face each (now with a hole).\n" +
        "- **Drilling a blind hole:** adds a curved wall and a flat bottom.\n" +
        "- **Cutting a solid apart:** each straight cut adds two new faces, one on each piece, and every face it crosses becomes two.\n" +
        "- **Removing a pyramid from a face:** the face goes and the pyramid's sloping faces appear; neighbouring removals can share or merge faces.\n" +
        "- **Merging solids:** faces inside the other solid vanish; a face that pokes through splits into separate visible parts.\n" +
        "- **Same operations on another shape:** work out how many surfaces each operation adds per side of the shape, then apply that to the new shape.",
      table: {
        columns: ["Change", "Effect on surfaces"],
        rows: [
          { cells: ["Round hole right through", "+1 (the wall)"] },
          { cells: ["Square hole right through", "+4 (four walls)"] },
          { cells: ["Blind round hole", "+2 (wall and bottom)"] },
          { cells: ["One cut into two pieces", "+2 new faces, and each face it crosses splits in two"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cube has a square hole drilled straight through, from the middle of one face to the opposite face. How many surfaces does it have?",
        steps: ["The 6 faces remain (two of them now have a hole).", "The hole adds 4 walls."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "A cylinder is cut once across. How many surfaces do the two pieces have in total?", answer: "6: each piece has one old end, part of the side and the new cut face" },
        { prompt: "A round blind hole is drilled into a cube. Surfaces?", answer: "8" },
        { prompt: "A small cube is glued to the middle of a big cube's face. How many surfaces does the solid have?", answer: "11 (6 + 5)" },
      ],
      pyqExampleId: "16c7a526-2226-4292-9760-6b6eab6acd2e",
      traps: [
        {
          title: "Faces with holes",
          body: "A face with a hole through it is still one face. Do not count it twice.",
        },
        {
          title: "Shared faces after merging",
          body: "Where two solids meet, the touching faces disappear. Where a face pokes out on both sides, it becomes two.",
        },
        {
          title: "Several possible answers",
          body: "Where a change can be made in different places, the count can differ. Consider each placement.",
        },
      ],
    },
  ],
};
