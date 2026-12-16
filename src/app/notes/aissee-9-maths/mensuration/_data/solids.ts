import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_ME_SOLIDS_NOTE: SubtopicNote = {
  subtopicName: "Solid Shapes and Polyhedra",
  title: "Solid Shapes and Polyhedra",
  oneLineDefinition:
    "A polyhedron is a solid made only of flat polygon faces, and for every one of them faces plus vertices minus edges equals 2.",
  whyItMatters:
    "Six of the chapter's 39 questions are on solid shapes. Four use Euler's formula (two pick the set of numbers that cannot belong to a polyhedron, one finds the vertices and one the faces), one asks for another name of a cylinder, and one picks the top view of a stack of cubes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9meso-euler",
      name: "Euler's formula for polyhedra",
      intuition:
        "Count a cube: 6 faces, 8 corners and 12 edges. Then 6 + 8 − 12 = 2. Try a square pyramid: 5 faces, 5 corners, 8 edges, and 5 + 5 − 8 = 2 again. Every polyhedron gives 2, so if you know two of the three counts, the third is fixed.",
      definition:
        "- A **polyhedron** is a solid whose faces are all flat polygons, with straight **edges** and corner points called **vertices**. Cubes, cuboids, prisms and pyramids are polyhedra.\n" +
        "- A cylinder, a cone and a sphere have curved surfaces, so they are **not** polyhedra.\n" +
        "- **Euler's formula**: F + V − E = 2 (F faces, V vertices, E edges).\n" +
        "- To find a missing count, put the two known counts in and solve.\n" +
        "- To test a set of numbers, work out F + V − E. If it is **not 2**, those numbers cannot belong to a polyhedron.",
      formula: {
        label: "Euler's formula",
        latex: "F + V - E = 2",
        symbols: [
          { symbol: "F", meaning: "number of faces" },
          { symbol: "V", meaning: "number of vertices (corners)" },
          { symbol: "E", meaning: "number of edges" },
        ],
      },
      authoredExample: {
        prompt: "A polyhedron has 9 faces and 16 edges. How many vertices does it have?",
        steps: [
          "\\(F + V - E = 2\\) gives \\(9 + V - 16 = 2\\).",
          "So \\(V - 7 = 2\\) and \\(V = 9\\).",
        ],
        answer: "9 vertices",
      },
      selfCheckExample: {
        prompt: "Can a polyhedron have 7 faces, 10 vertices and 15 edges?",
        steps: ["\\(7 + 10 - 15 = 2\\), so Euler's formula holds."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "A polyhedron has 8 vertices and 12 edges. How many faces does it have?", answer: "F + 8 − 12 = 2, so F = 6" },
        { prompt: "A polyhedron has 12 faces and 30 edges. How many vertices does it have?", answer: "12 + V − 30 = 2, so V = 20" },
        { prompt: "Can a polyhedron have 6 faces, 6 vertices and 10 edges?", answer: "Yes: 6 + 6 − 10 = 2" },
        { prompt: "Can a polyhedron have 5 faces, 7 vertices and 9 edges?", answer: "No: 5 + 7 − 9 = 3, not 2" },
      ],
      pyqExampleId: "dd609780-9d53-46ec-b4ef-663278d59574",
      traps: [
        {
          title: "Flipping a sign",
          body: "The edges are the ones taken away: F + V − E = 2. Writing F + E − V gives the wrong count every time.",
        },
        {
          title: "Picking a set that works when the question asks which cannot",
          body: "In a \"cannot be true\" question, check every option. Three of them give F + V − E = 2; the answer is the one that gives any other number.",
        },
        {
          title: "Using Euler's formula on a curved solid",
          body: "A cylinder, cone or sphere is not a polyhedron, so the formula is not meant for it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9meso-views",
      name: "Names of solids, and their views",
      intuition:
        "A prism is like a loaf of bread: every slice cut parallel to the end has the same shape as the end. Name the shape of the slice and you have named the prism. Looking at a solid from straight above, from the front or from the side gives its three views.",
      definition:
        "- A **prism** has two identical, parallel bases joined by flat side faces. It is named by its base: triangular prism, rectangular prism (a cuboid).\n" +
        "- A **cylinder** has two identical, parallel circles for bases, so it can be called a **circular prism**. Its side is curved.\n" +
        "- A **pyramid** has one base, and triangular faces that meet at one point on top.\n" +
        "- The **top view** is what you see looking straight down. Each column of cubes shows as **one square**, however tall the column is.\n" +
        "- The **front view** and **side view** show the heights of the columns.",
      table: {
        columns: ["Solid", "Another name or kind", "Faces, vertices, edges"],
        rows: [
          { cells: ["Cube", "A prism with a square base", "6, 8, 12"] },
          { cells: ["Cuboid", "Rectangular prism", "6, 8, 12"] },
          { cells: ["Triangular prism", "A prism with a triangle base", "5, 6, 9"] },
          { cells: ["Square pyramid", "A pyramid with a square base", "5, 5, 8"] },
          { cells: ["Triangular pyramid", "Tetrahedron", "4, 4, 6"] },
          { cells: ["Cylinder", "Circular prism", "Not a polyhedron: 2 flat circles and 1 curved surface"] },
        ],
        caption: "Every polyhedron in the table gives F + V − E = 2.",
      },
      selfCheckExample: {
        prompt: "Four cubes stand in a row and two more cubes are stacked on the first cube of the row. How many squares does the top view show?",
        steps: ["Looking down, each column shows as one square, and there are 4 columns."],
        answer: "4 squares in a row",
      },
      practiceSet: [
        { prompt: "How many faces, vertices and edges does a triangular prism have?", answer: "5 faces, 6 vertices, 9 edges" },
        { prompt: "What is a cuboid called when it is named as a prism by its base?", answer: "A rectangular prism" },
        { prompt: "Is a cone a polyhedron?", answer: "No: it has a curved surface" },
        { prompt: "Three cubes stand in a row and a fourth cube sits on top of the middle one. How many squares does the top view show?", answer: "3" },
      ],
      pyqExampleId: "75de0607-5aae-4076-a654-cf8a14dc7a98",
      traps: [
        {
          title: "Counting stacked cubes in a top view",
          body: "A cube resting on another cube hides it from above, so the top view shows one square for that column, not two.",
        },
        {
          title: "Calling a cylinder a polyhedron",
          body: "A cylinder can be called a circular prism, but its side is curved, so it is not a polyhedron.",
        },
      ],
    },
  ],
};
