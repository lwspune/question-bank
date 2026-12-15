import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PA_SOLIDS_NOTE: SubtopicNote = {
  subtopicName: "Assembling Solids",
  title: "Assembling Solids",
  oneLineDefinition:
    "Which solid pieces make a cube or a block, how two solids join along matching faces, and puzzles with rods, spheres and tubes of marbles.",
  whyItMatters:
    "This page has 10 questions, from 2016 to 2023, 5 of them HARD. Volume and matching faces rule out most options before you picture the whole solid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpa-solid-blocks",
      name: "Building blocks and cubes from pieces",
      intuition:
        "Solid pieces make a cube only if their volumes add up to the cube's and their faces fit together with no gaps. Count small cubes, or estimate volumes, first.",
      definition:
        "- **Count unit cubes:** a 3 by 3 by 3 cube has 27; pieces must add up to exactly that.\n" +
        "- **Estimate volumes:** for slanted pieces, compare each to a fraction of the cube (a half, a third, a sixth) and check they add to one.\n" +
        "- **Find the missing piece:** subtract the known pieces from the whole; the shape left over is the answer.\n" +
        "- **Colours as labels:** in coloured block puzzles, count how many cubes of each colour exist; an option needing more of one colour is impossible.\n" +
        "- **Holes and fillers:** a form that fills holes must follow each hole's depth and turns exactly.\n" +
        "- **Interlocking blocks:** work out each block's length and step, then place copies round a square and draw the top view.",
      table: {
        columns: ["Cube", "Unit cubes"],
        rows: [
          { cells: ["2 by 2 by 2", "8"] },
          { cells: ["3 by 3 by 3", "27"] },
          { cells: ["4 by 4 by 4", "64"] },
          { cells: ["5 by 5 by 5", "125"] },
        ],
      },
      selfCheckExample: {
        prompt: "A 3 by 3 by 3 cube is built from four pieces. Three of them have 7, 5 and 6 unit cubes. How many cubes does the fourth have?",
        steps: ["27 − (7 + 5 + 6) = 27 − 18."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Two pieces make a 2 by 2 by 2 cube. One has 5 cubes. How many has the other?", answer: "3" },
        { prompt: "A slanted cut through a cube's diagonal gives two pieces. What fraction is each?", answer: "A half" },
        { prompt: "The pieces hold only one blue cube. An option shows two different blue cubes. Possible?", answer: "No" },
      ],
      pyqExampleId: "fbe68a35-2e4f-4a29-86eb-daf63b2311b3",
      traps: [
        {
          title: "Volume alone",
          body: "Pieces can add up to the right volume and still not fit. After the count, check that the faces meet.",
        },
        {
          title: "Hidden cubes",
          body: "A drawing hides cubes at the back and in the middle. Count layer by layer.",
        },
        {
          title: "Colour counts",
          body: "Count each colour's cubes in the pieces. An option needing a colour more times than exists is out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpa-joining",
      name: "Joining parts: faces, threads, spheres and tubes",
      intuition:
        "Parts join only where they match: a triangle face to a triangle face of the same size, a male thread to a female one, a marble to a free slot. Find the matches first, then the rest follows.",
      definition:
        "- **Gluing solids:** two solids join along faces of the same shape, with edges of equal length meeting; label which corner goes to which.\n" +
        "- **Threaded rods:** a male (external) thread screws only into a female (internal) one, so a rod with female threads at both ends needs male ends on both sides.\n" +
        "- **Spheres round a sphere:** at most 12 equal spheres can touch one sphere of the same size at once.\n" +
        "- **Tubes of marbles:** count free slots before each move; a marble can only go where there is room, so plan where the others will wait.\n" +
        "- **Minimum moves:** work backwards from the goal and count the marbles that must leave the target tube first.",
      table: {
        columns: ["Part", "Joins with"],
        rows: [
          { cells: ["Male thread", "Female thread"] },
          { cells: ["Triangular face", "Triangular face with equal edges"] },
          { cells: ["Marble", "A free slot in a tube"] },
        ],
      },
      selfCheckExample: {
        prompt: "Rod X has male threads at both ends; rod Y has female threads at both ends. Can two Y rods screw directly together?",
        steps: ["Female needs male.", "Two female ends cannot join."],
        answer: "No, an X rod must sit between them",
      },
      practiceSet: [
        { prompt: "How many equal spheres can touch one central sphere at once?", answer: "12" },
        { prompt: "Two faces to be glued are triangles with sides 3, 4, 5 and 3, 4, 6. Do they match?", answer: "No" },
        { prompt: "A tube holding 5 is full. What must happen before a marble enters it?", answer: "One must leave first" },
      ],
      pyqExampleId: "f475a108-71c2-499a-8216-91e156bd7d76",
      traps: [
        {
          title: "Matching shape but not size",
          body: "Two triangular faces join only if their edges are equal in length, not just both triangles.",
        },
        {
          title: "Corner labels",
          body: "When joining by labelled corners, check that each pair lies on the faces being glued.",
        },
        {
          title: "Greedy moves",
          body: "In marble puzzles, moving the target marble first can block every other marble. Plan where the others wait.",
        },
      ],
    },
  ],
};
