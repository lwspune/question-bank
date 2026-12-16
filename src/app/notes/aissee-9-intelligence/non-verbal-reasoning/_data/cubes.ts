import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_NO_CUBES_NOTE: SubtopicNote = {
  subtopicName: "Cubes, Dice and Counting",
  title: "Cubes, Dice and Counting",
  oneLineDefinition:
    "A painted cube cut into small cubes is counted by where each small cube sits (corner, edge, face or inside), a cube net shows which faces are opposite, and figures are counted part by part so nothing is missed or counted twice.",
  whyItMatters:
    "Eight of the fifteen questions, three EASY, four MODERATE and one HARD. Three count the small cubes of a painted cube, two read a cube net (which face is opposite, which cube cannot be made), and three count triangles, line segments or paths.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9nocu-painted",
      name: "Painted cubes",
      intuition:
        "Picture the big cube cut into layers of small cubes. A small cube at a corner shows three painted faces, one along an edge shows two, one in the middle of a face shows one, and one buried inside shows none. Find how many small cubes lie along each edge, and every count follows.",
      definition:
        "- Small cubes along each edge: \\(n = \\) big edge ÷ small edge.\n" +
        "- **Total** small cubes: \\(n^3\\).\n" +
        "- **Three** faces painted: the **8 corners**, always.\n" +
        "- **Two** faces painted: \\(12(n - 2)\\), along the 12 edges.\n" +
        "- **One** face painted: \\(6(n - 2)^2\\), in the middle of the 6 faces.\n" +
        "- **No** face painted: \\((n - 2)^3\\), inside.",
      formula: {
        label: "Painted cube cut n by n by n",
        latex: "\\text{total} = n^3, \\quad 3\\text{ faces} = 8, \\quad 2\\text{ faces} = 12(n-2), \\quad 1\\text{ face} = 6(n-2)^2, \\quad 0\\text{ faces} = (n-2)^3",
        symbols: [{ symbol: "n", meaning: "small cubes along one edge of the big cube" }],
      },
      authoredExample: {
        prompt: "A cube of side 6 cm is painted on all its faces and cut into cubes of side 2 cm. How many small cubes have exactly one face painted, and how many have none?",
        steps: [
          "\\(n = 6 \\div 2 = 3\\), so there are \\(3^3 = 27\\) small cubes.",
          "One face painted: \\(6(3 - 2)^2 = 6\\), the middle cube of each face.",
          "No face painted: \\((3 - 2)^3 = 1\\), the cube at the very centre.",
        ],
        answer: "6 with one face painted, 1 with none",
      },
      selfCheckExample: {
        prompt: "A painted cube of side 8 cm is cut into cubes of side 2 cm. How many small cubes are there?",
        steps: ["\\(n = 8 \\div 2 = 4\\), and \\(4^3 = 64\\)."],
        answer: "64",
      },
      practiceSet: [
        { prompt: "A painted cube is cut into 4 × 4 × 4 small cubes. How many have three faces painted?", answer: "8", method: "The corners." },
        { prompt: "A painted cube is cut into 4 × 4 × 4 small cubes. How many have no face painted?", answer: "8", method: "\\((4 - 2)^3\\)." },
        { prompt: "A painted cube is cut into 3 × 3 × 3 small cubes. How many have exactly two faces painted?", answer: "12", method: "\\(12(3 - 2)\\)." },
        { prompt: "A painted cube of side 10 cm is cut into cubes of side 2 cm. How many have exactly one face painted?", answer: "54", method: "\\(n = 5\\), and \\(6 \\times 3^2\\)." },
      ],
      pyqExampleId: "f29fd4f0-bd59-4863-94e2-2227b2bfe9cf",
      traps: [
        {
          title: "Dividing the big edge but forgetting to cube",
          body: "An edge of 6 cm cut into 2 cm pieces gives 3 along each edge, but the cube holds \\(3^3 = 27\\) small cubes, not 3 or 9.",
        },
        {
          title: "Expecting inside cubes when n is 2",
          body: "With only 2 small cubes along each edge, every small cube is a corner with three painted faces. None has one face painted and none is unpainted.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9nocu-dice",
      name: "Dice and cube nets",
      intuition:
        "A net is a cube opened out flat. Faces that touch along an edge in the net become neighbours on the cube. In a straight line of faces, the faces with exactly one face between them fold round to be opposite each other, and two opposite faces can never be seen at the same time.",
      definition:
        "- In a **straight line** of faces, faces with **one face between them** are **opposite** (1st and 3rd, 2nd and 4th).\n" +
        "- Faces that **touch along an edge** in the net are **neighbours**, never opposite.\n" +
        "- A cube can show **three faces** at once, and those three are all neighbours. If a drawn cube shows two opposite faces together, it **cannot** be made.\n" +
        "- On a **standard die** opposite faces add to 7 (1 and 6, 2 and 5, 3 and 4), but a die in a question is not always standard: read its net.",
      table: {
        columns: ["In the net", "On the cube"],
        rows: [
          { cells: ["One face between them in a straight line", "Opposite"] },
          { cells: ["Touching along an edge", "Neighbours"] },
          { cells: ["Shown together on a drawn cube", "Neighbours"] },
          { cells: ["Standard die", "1 opposite 6, 2 opposite 5, 3 opposite 4"] },
        ],
        caption: "Find all three opposite pairs first; then any drawn cube that shows an opposite pair is the one that cannot be made.",
      },
      selfCheckExample: {
        prompt: "A cube net has a column of four faces, A, B, C and D from top to bottom. Which face is opposite B?",
        steps: ["B and D have one face (C) between them in a straight line."],
        answer: "D",
      },
      practiceSet: [
        { prompt: "A cube net has a column of four faces marked 1, 2, 3 and 4 from top to bottom. Which face is opposite 1?", answer: "3" },
        { prompt: "In a cube net, faces P and Q touch along an edge. Can P and Q be opposite on the cube?", answer: "No, they are neighbours" },
        { prompt: "A drawn cube shows the faces 2, 3 and 5 together. Can 2 be opposite 5 on that cube?", answer: "No, faces seen together are neighbours" },
        { prompt: "On a standard die, which face is opposite 4?", answer: "3" },
      ],
      pyqExampleId: "dceb7321-7026-4282-851f-c76c3561561d",
      traps: [
        {
          title: "Taking neighbours in a line as opposite",
          body: "Two faces side by side in a column share an edge, so they are neighbours. Only faces with one face between them are opposite.",
        },
        {
          title: "Assuming a standard die",
          body: "A die drawn as a net in the question may not have opposite faces adding to 7. Work from the net, not from the rule of a standard die.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9nocu-count",
      name: "Counting triangles, lines and paths",
      intuition:
        "Count in a fixed order so nothing is missed: first the smallest pieces, then shapes made of two pieces, then three, and so on. For lines, count each straight line once from end to end. For routes, count the choices at each stage and multiply.",
      definition:
        "- **Triangles:** count the smallest first, then those made of 2, then bigger ones, pointing up and pointing down.\n" +
        "- A triangle with lines from its top corner to its base: if the base is cut into \\(m\\) parts, there are \\(\\frac{m(m + 1)}{2}\\) triangles.\n" +
        "- **Line segments:** a straight line drawn right across the figure counts **once**, even where other lines cross it.\n" +
        "- **Paths:** ways = choices at stage 1 \\(\\times\\) choices at stage 2.",
      formula: {
        label: "Triangles on one base, and routes",
        latex: "\\text{triangles} = \\frac{m(m + 1)}{2}, \\qquad \\text{ways} = a \\times b",
        symbols: [
          { symbol: "m", meaning: "parts the base is cut into by lines from the top corner" },
          { symbol: "a, b", meaning: "choices at the first and second stage" },
        ],
      },
      authoredExample: {
        prompt: "A square is drawn with both its diagonals. How many triangles are there?",
        steps: [
          "The diagonals cut the square into 4 small triangles.",
          "Each diagonal also splits the square into 2 triangles made of two small ones: \\(2 \\times 2 = 4\\).",
          "Total: \\(4 + 4 = 8\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "A triangle has one line from its top corner to the middle of its base. How many triangles are there?",
        steps: ["The base is cut into 2 parts: \\(\\frac{2 \\times 3}{2} = 3\\) (two small and the whole one)."],
        answer: "3",
      },
      practiceSet: [
        { prompt: "A rectangle has one diagonal drawn. How many triangles are there?", answer: "2" },
        { prompt: "There are 2 roads from a village to a market and 4 roads from the market to a town. In how many ways can you go from the village to the town through the market?", answer: "8", method: "\\(2 \\times 4\\)." },
        { prompt: "A triangle has two lines from its top corner to its base, cutting the base into 3 parts. How many triangles are there?", answer: "6", method: "\\(\\frac{3 \\times 4}{2}\\)." },
        { prompt: "A square is drawn with both its diagonals. How many straight line segments are used, counting each full line once?", answer: "6", method: "4 sides and 2 diagonals." },
      ],
      pyqExampleId: "4d9b3223-a7f0-4f48-b409-a61c82719f54",
      traps: [
        {
          title: "Missing the bigger triangles",
          body: "After the small triangles, look for triangles made of two or more pieces, including the white spaces between shaded ones.",
        },
        {
          title: "Counting a crossed line as two",
          body: "A straight line from one side of a figure to the other is one segment, even if three other lines cross it.",
        },
        {
          title: "Adding the choices instead of multiplying",
          body: "3 ways to the bridge and 3 ways on from it make \\(3 \\times 3 = 9\\) routes, not \\(3 + 3 = 6\\).",
        },
      ],
    },
  ],
};
