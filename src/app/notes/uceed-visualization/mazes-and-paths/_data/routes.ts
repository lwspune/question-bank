import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_MZ_ROUTES_NOTE: SubtopicNote = {
  subtopicName: "One-Stroke Figures and Route Counting",
  title: "One-Stroke Figures and Route Counting",
  oneLineDefinition:
    "Deciding whether a figure can be drawn without lifting the pen, and counting the routes between two points on a grid, a network or a chessboard.",
  whyItMatters:
    "This page has 11 questions, from 2015 to 2024, 9 of them MODERATE. The one-stroke rule takes seconds once known, and route counts fall to multiplying choices stage by stage.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvmz-one-stroke",
      name: "One-stroke figures and round trips",
      intuition:
        "At every point you pass through, the pen comes in on one line and leaves on another, using lines in pairs. Only the start and the end can have a line left over. So count the lines meeting at each point.",
      definition:
        "- **Degree of a point:** the number of lines meeting there. A line that loops back to the same point counts twice.\n" +
        "- **Open path (start and end differ):** possible if the figure is connected and exactly 0 or 2 points have an odd degree. With 2, start at one odd point and finish at the other.\n" +
        "- **Closed trip (back to the start):** possible only if every point has an even degree.\n" +
        "- **More than 2 odd points:** impossible without lifting the pen or redrawing a line.\n" +
        "- **Crossings:** where two lines merely cross, count four line ends at that point.",
      table: {
        columns: ["Odd points", "One stroke?"],
        rows: [
          { cells: ["0", "Yes, and it can end where it started"] },
          { cells: ["2", "Yes, from one odd point to the other"] },
          { cells: ["4 or more", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "Can an envelope shape (a rectangle with both diagonals) be drawn in one stroke?",
        steps: ["Each corner has 3 lines: four odd points.", "The centre has 4: even.", "Four odd points is too many."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Can a plain square be drawn in one stroke, ending where you began?", answer: "Yes, every corner has degree 2" },
        { prompt: "A figure has exactly 2 odd points. Where must you start?", answer: "At one of the odd points" },
        { prompt: "How many line ends meet where two straight lines cross?", answer: "4" },
      ],
      pyqExampleId: "3785e56f-ed92-43f3-9581-52a226349520",
      traps: [
        {
          title: "Crossing is not a junction",
          body: "Where two lines simply cross, four line ends meet, which is even. A crossing never makes a point odd on its own.",
        },
        {
          title: "Round trip is stricter",
          body: "Two odd points allow a path but not a return to the start. A round trip needs every point even.",
        },
        {
          title: "Connected first",
          body: "A figure in two separate pieces can never be drawn in one stroke, whatever the degrees.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvmz-route-counting",
      name: "Counting routes",
      intuition:
        "Count routes stage by stage. If every route passes through a column of choices, multiply the choices. On a grid, write at each point the number of ways to reach it: the sum of the ways into it.",
      definition:
        "- **Stages:** when every route passes through stage 1, then stage 2, multiply the number of choices at each stage.\n" +
        "- **Grid counting:** the ways to reach a point equal the sum of the ways to reach the points that lead into it. Moving only right or up on an m by n grid gives (m + n)! / (m! n!) shortest routes.\n" +
        "- **Shortest routes:** count steps needed in each direction; every shortest route uses exactly those.\n" +
        "- **Knight moves:** an L of two squares one way and one the other; a knight changes square colour every move.\n" +
        "- **No revisits:** list routes systematically and use symmetry to halve the work.\n" +
        "- **Path lengths with arcs:** add straight pieces and arc pieces separately; a quarter circle of radius r is πr/2.",
      table: {
        columns: ["Situation", "Count"],
        rows: [
          { cells: ["Stages in sequence", "Multiply choices"] },
          { cells: ["Separate alternatives", "Add them"] },
          { cells: ["Right and up on a grid", "Sum of ways into each point"] },
          { cells: ["Quarter arc of radius r", "Length πr/2"] },
        ],
      },
      selfCheckExample: {
        prompt: "On a grid you may only move right or up. How many shortest routes go from one corner of a 2 by 2 block of squares to the opposite corner?",
        steps: ["You need 2 rights and 2 ups: 4 moves.", "Choose which 2 of the 4 are rights: 6 ways."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "3 roads from A to B and 2 from B to C. Routes from A to C through B?", answer: "6" },
        { prompt: "A knight stands on a white square. What colour does it land on?", answer: "Black" },
        { prompt: "Length of a quarter circle of radius 7 (π = 22/7)?", answer: "11" },
      ],
      pyqExampleId: "56878a8f-46ad-40a5-a9b7-c34556d7a20d",
      traps: [
        {
          title: "Add or multiply",
          body: "Choices made one after another multiply; separate alternatives add. Mixing them up is the usual error.",
        },
        {
          title: "Revisits",
          body: "If a route may not revisit a point, some multiplied paths are not allowed. Check the rule before multiplying.",
        },
        {
          title: "Blocked squares",
          body: "Pawns or walls remove squares. Mark them before counting knight moves or grid routes.",
        },
      ],
    },
  ],
};
