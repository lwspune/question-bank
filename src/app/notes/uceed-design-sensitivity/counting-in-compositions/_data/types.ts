import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_CC_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Counting Types and Solids",
  title: "Counting Types and Solids",
  oneLineDefinition:
    "Counting how many different kinds of thing a picture holds, and how many cubes or pieces make up a solid you can only partly see.",
  whyItMatters:
    "This page has 15 questions, from 2015 to 2026, 7 of them MODERATE and 8 HARD. Type counts hinge on near twins that differ in one small stroke; solid counts hinge on parts you cannot see, so both reward a written list.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucocc-types",
      name: "Counting distinct types",
      intuition:
        "A 'how many types' question is a sorting job. Build a list of types as you scan: add a new type only when a shape matches none already on the list, and compare carefully, because near twins are planted on purpose.",
      definition:
        "- **Running list:** scan row by row; for each item, compare it with every type on the list; if none matches, add it as a new type.\n" +
        "- **Decide what counts as different** before you start: the question often says colour, size or orientation do not count. Then group by outline or pattern alone.\n" +
        "- **Near twins:** characters or symbols may differ only in a short tick, a hooked tail or a filled centre. Check every stroke.\n" +
        "- **Appears only once:** for 'how many types occur once', first sort everything into types with a count each, then count the types with a count of 1.\n" +
        "- **Most frequent type:** sort into types, count each, report the largest.\n" +
        "- **Word puzzles:** apply the change to every word first (write the new words out), then count by the rule, one word at a time.",
      table: {
        columns: ["Question asks", "Do this"],
        rows: [
          { cells: ["How many types", "Running list, add only new shapes"] },
          { cells: ["Types that occur once", "Count per type, then count the 1s"] },
          { cells: ["Most used shape", "Count per type, take the largest"] },
          { cells: ["Colour or size not to count", "Group by outline alone"] },
        ],
      },
      selfCheckExample: {
        prompt: "Icons in a row: star, heart, star (bigger), moon, heart (red), sun, moon, cloud. Size and colour do not count. How many types occur only once?",
        steps: ["Star 2, heart 2, moon 2, sun 1, cloud 1.", "Types with a count of 1: sun and cloud."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "If orientation does not count, are a leaf and the same leaf turned sideways one type?", answer: "Yes" },
        { prompt: "What is the first step for 'which shape appears most often'?", answer: "Sort every item into types and count each" },
        { prompt: "How do you avoid missing a near twin?", answer: "Compare every stroke, not the overall look" },
      ],
      pyqExampleId: "28f1dfbd-1d24-49f9-9379-b79269d91952",
      traps: [
        {
          title: "Near twins are planted",
          body: "Two symbols may differ only in one small tick or a filled centre. Treat them as different types if the question counts shape.",
        },
        {
          title: "Read the 'do not count' rule",
          body: "If colour and size do not count, a big red leaf and a small green leaf of the same outline are one type.",
        },
        {
          title: "Once means exactly once",
          body: "A type that appears twice in different colours, when colour does not count, does not occur only once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ucocc-solids",
      name: "Counting cubes and faces of solids",
      intuition:
        "You see a solid from one side, but the question asks about all of it. Count in columns or layers, use any symmetry the question promises, and for pieces shared between faces, correct for the double counting.",
      definition:
        "- **Cube stacks:** look down from above and count the height of each column, then add the heights. A floating cube with a gap under it changes a column's count.\n" +
        "- **No hidden gaps:** if told nothing is missing from unseen parts, fill every hidden position.\n" +
        "- **Layers:** for a symmetric solid, count each horizontal layer and use the symmetry for the matching layers below.\n" +
        "- **Pieces on several faces:** count pieces face by face, then subtract the overcount: a corner piece on 3 faces is counted 3 times, an edge piece on 2 faces twice.\n" +
        "- **Faces of a polyhedron:** use shared edges: if every pentagon edge touches one square and each square touches two pentagons, squares \\(= \\frac{\\text{pentagons} \\times 5}{2}\\). Check with Euler's formula.",
      formula: {
        label: "Euler's formula for polyhedra",
        latex: "V - E + F = 2",
        symbols: [
          { symbol: "V", meaning: "vertices (corners)" },
          { symbol: "E", meaning: "edges" },
          { symbol: "F", meaning: "faces" },
        ],
      },
      authoredExample: {
        prompt: "A solid has 12 faces and 30 edges. How many vertices does it have?",
        steps: ["Euler: \\(V - E + F = 2\\).", "\\(V = 2 + E - F = 2 + 30 - 12 = 20\\)."],
        answer: "20 vertices",
      },
      selfCheckExample: {
        prompt: "A 3 by 3 by 3 cube is painted on the outside and cut into 27 small cubes. How many small cubes have paint on exactly two faces?",
        steps: ["Cubes with two painted faces sit on the edges, not at the corners.", "Each of 12 edges has 1 such cube: \\(12 \\times 1 = 12\\)."],
        answer: "12",
      },
      practiceSet: [
        { prompt: "How many vertices has a cube? Check with Euler's formula.", answer: "8 (8 - 12 + 6 = 2)" },
        { prompt: "In a stack seen from above, what do you add up?", answer: "The height of every column" },
        { prompt: "A corner piece shows on how many faces of a cube?", answer: "3" },
      ],
      pyqExampleId: "acefbade-be88-4f64-a9ef-d93f6e0a1822",
      traps: [
        {
          title: "Corners counted three times",
          body: "When counting pieces face by face, a corner piece is on three faces. Subtract the extra counts or the total is too high.",
        },
        {
          title: "Floating cubes",
          body: "A cube floating above a gap makes a column look full when it is not. Count the cubes actually in the column, not its height.",
        },
        {
          title: "Fill the hidden parts",
          body: "If the question says no cube is missing from unseen parts, every hidden position is full. Do not count only what you see.",
        },
      ],
    },
  ],
};
