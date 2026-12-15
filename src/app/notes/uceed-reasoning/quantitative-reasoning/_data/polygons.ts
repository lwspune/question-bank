import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_QR_POLYGONS_NOTE: SubtopicNote = {
  subtopicName: "Polygons, Lengths and Pieces",
  title: "Polygons, Lengths and Pieces",
  oneLineDefinition:
    "Areas and perimeters of triangles, squares and hexagons, overlapping and cut shapes, and counting the pieces, corners and cuts in a figure.",
  whyItMatters:
    "This page has 18 questions, from 2015 to 2026, 11 of them MODERATE and 3 HARD. Most yield to one move: split the figure into pieces you know, or compare shapes that share a side.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucaqr-polygon-area",
      name: "Areas of polygons and overlaps",
      intuition:
        "Hard-looking regions are almost always simple shapes added together or cut away. Find a split along existing lines, use symmetry, and compare shapes that share a side or a height.",
      definition:
        "- **Basic areas:** rectangle length times breadth; triangle half base times height; trapezium half the sum of the parallel sides times the height.\n" +
        "- **Equilateral triangle of side a:** area (√3/4) a², height (√3/2) a. Its inradius is a/(2√3) and circumradius a/√3.\n" +
        "- **Regular hexagon of side a:** six equilateral triangles, area (3√3/2) a². Halving the side quarters the area.\n" +
        "- **Scaling:** lengths times k means areas times k².\n" +
        "- **Overlaps:** a square with one corner at the centre of an equal or larger square covers a quarter of it, however it is turned.\n" +
        "- **Same thickness:** for flat objects of equal thickness, volume follows area.\n" +
        "- **Centre of gravity:** of a composite flat shape, the area-weighted average of the parts' centres.",
      table: {
        columns: ["Shape", "Area"],
        rows: [
          { cells: ["Triangle", "Half base times height"] },
          { cells: ["Equilateral triangle, side a", "(√3/4) a²"] },
          { cells: ["Regular hexagon, side a", "(3√3/2) a²"] },
          { cells: ["Trapezium", "Half sum of parallel sides times height"] },
        ],
      },
      selfCheckExample: {
        prompt: "A regular hexagon has area 600. A second hexagon has half its side. What is its area?",
        steps: ["Area scales with the square of the side.", "Half the side gives a quarter of the area."],
        answer: "150",
      },
      practiceSet: [
        { prompt: "Lengths of a figure are tripled. What happens to its area?", answer: "It becomes 9 times" },
        { prompt: "How many equilateral triangles make a regular hexagon?", answer: "Six" },
        { prompt: "Area of a trapezium with parallel sides 3 and 5 and height 4?", answer: "16" },
      ],
      pyqExampleId: "39081d60-79e0-432e-a260-180416d814d8",
      traps: [
        {
          title: "Perimeter is not area",
          body: "Two shapes with equal perimeters can have very different areas. Check which one the question compares.",
        },
        {
          title: "Squared scale",
          body: "Doubling every length quadruples the area. Do not scale areas by the length factor.",
        },
        {
          title: "Turning does not matter",
          body: "For a square pinned at the centre of another, the covered fraction stays the same as it turns. Do not compute each angle.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucaqr-counting-pieces",
      name: "Counting pieces, corners and cuts",
      intuition:
        "Some geometry questions are really counting questions: how many pages fit on a roll, how many corners a ball has, how many small cubes show a colour. Count each kind once, and watch for things shared between pieces.",
      definition:
        "- **Shared corners and edges:** count corners on every piece, then divide by how many pieces meet at each corner.\n" +
        "- **Cutting sheets:** try both orientations of the piece across the width; leftover strips may fit the other way.\n" +
        "- **Painted cubes:** in an n by n by n cube, 8 corner cubes show 3 faces, 12(n minus 2) edge cubes show 2, 6(n minus 2)² face cubes show 1, and (n minus 2)³ show none.\n" +
        "- **Regular polygons:** a diagonal of a regular pentagon is about 1.618 times its side.\n" +
        "- **Interlocking pieces:** each joint uses up some length; add the parts, then subtract the overlaps.",
      table: {
        columns: ["n by n by n cube", "Count"],
        rows: [
          { cells: ["3 faces painted", "8"] },
          { cells: ["2 faces painted", "12(n minus 2)"] },
          { cells: ["1 face painted", "6(n minus 2)²"] },
          { cells: ["No face painted", "(n minus 2)³"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cube is made of 6 square faces. Each square has 4 corners and 3 faces meet at every corner of the cube. How many corners does the cube have?",
        steps: ["Square corners in total: 6 times 4 = 24.", "Each cube corner is shared by 3 squares: 24 / 3."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "In a 4 by 4 by 4 painted cube, how many small cubes have no paint?", answer: "8" },
        { prompt: "How many 2 by 2 cm squares can be cut from a 10 by 7 cm sheet?", answer: "15" },
        { prompt: "In a 3 by 3 by 3 painted cube, how many small cubes show exactly two faces?", answer: "12" },
      ],
      pyqExampleId: "5a6ef238-46b7-4c31-b308-168947005c30",
      traps: [
        {
          title: "Double counting",
          body: "A corner or edge shared by several pieces is one corner or edge of the whole. Divide by how many share it.",
        },
        {
          title: "Try both ways",
          body: "Pieces cut from a roll or sheet may fit more if turned. Check both orientations before answering.",
        },
        {
          title: "Overlaps at joints",
          body: "When pieces lock into each other, part of each length disappears inside the joint. Subtract it.",
        },
      ],
    },
  ],
};
