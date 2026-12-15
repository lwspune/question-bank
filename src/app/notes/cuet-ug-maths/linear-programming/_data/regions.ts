import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_LP_REGIONS_NOTE: SubtopicNote = {
  subtopicName: "Feasible Regions and Corner Points",
  title: "Feasible Regions and Corner Points",
  oneLineDefinition:
    "Which half-plane an inequality keeps, how the constraints cut out the feasible region, the corner point method, and what it means when the best value comes at two corners.",
  whyItMatters:
    "This page has 15 questions, three or four every year, 10 of them EASY. Six are about the feasible region and which side of a line an inequality keeps, four of them read from a graph. Three ask for corner points or the best value at them. Six have the best value at two corners at once.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmlp-half-planes",
      name: "Half-planes and the feasible region",
      intuition:
        "A linear inequality in x and y keeps one side of a straight line. To find which side, try one point not on the line, usually the origin: if it satisfies the inequality, its side is the one kept. The feasible region is the part of the plane every constraint keeps at once. In a linear programming problem both the constraints and the objective function are linear.",
      definition:
        "- Draw the line ax + by = c through its intercepts on the axes.\n" +
        "- **Origin test:** put (0, 0) in. True means the origin's side is kept; false means the other side. If the line passes through the origin, test another point such as (1, 0).\n" +
        "- ≤ and ≥ include the points on the line; < and > leave them out.\n" +
        "- For ax + by ≥ c with c > 0, the kept side is away from the origin; with ≤, towards it.\n" +
        "- x ≥ 0 and y ≥ 0 keep the first quadrant. x ≤ y keeps the side of y = x nearer the y-axis.\n" +
        "- Two constraints on the same expression, such as x + y ≥ p and x + y ≤ q, keep the strip between two parallel lines.",
      formula: {
        label: "Origin test",
        latex: "a(0) + b(0) \\le c \\text{ true} \\ \\Rightarrow \\ ax + by \\le c \\text{ keeps the origin's side}",
      },
      authoredExample: {
        prompt: "Which side of the line x + 2y = 8 does x + 2y ≤ 8 keep?",
        steps: [
          "Origin: 0 ≤ 8 is true.",
          "≤ includes the line itself.",
        ],
        answer: "The side containing the origin, together with the line",
      },
      selfCheckExample: {
        prompt: "Does the region 3x − y > 6 contain the origin, and does it contain the line 3x − y = 6?",
        steps: [
          "Origin: 0 > 6 is false. The sign is strict.",
        ],
        answer: "Neither",
      },
      practiceSet: [
        { prompt: "Corners of the region x + y ≤ 4, x ≥ 0, y ≥ 0.", answer: "(0, 0), (4, 0), (0, 4)" },
        { prompt: "Is (2, 3) in the region 2x + y ≤ 6?", answer: "No: 7 > 6" },
        { prompt: "What region do x + y ≥ 2, x + y ≤ 5, x, y ≥ 0 make?", answer: "A strip between two parallel lines, in the first quadrant" },
      ],
      pyqExampleId: "9acebe15-1a87-4b12-a945-2f2e08e4e65e",
      traps: [
        {
          title: "Strict signs leave out the line",
          body: "< and > keep a half-plane without its boundary. Only ≤ and ≥ include the points on the line.",
        },
        {
          title: "A line through the origin",
          body: "When the line passes through (0, 0), the origin test tells you nothing. Test a point clearly on one side, such as (1, 0) or (0, 1).",
        },
        {
          title: "Simplify before drawing",
          body: "2x + 2y ≤ 25 is x + y ≤ 12.5, parallel to x + y = 10. Spotting that two constraints share a direction shows the region is a strip.",
        },
        {
          title: "Every constraint at once",
          body: "The feasible region satisfies all the constraints together, x ≥ 0 and y ≥ 0 included. A region that breaks even one of them is wrong, however close it looks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmlp-corners",
      name: "The corner point method",
      intuition:
        "On a feasible region bounded by straight lines, a linear objective function takes its largest and smallest values at corners. So list the corners, put each into the objective, and compare. Corners are where two boundary lines meet, including where a line meets an axis, provided that point satisfies every other constraint.",
      definition:
        "- Find each corner by solving two boundary equations together. Keep it only if it satisfies all the constraints.\n" +
        "- On an axis, a constraint gives an intercept: put x = 0 or y = 0.\n" +
        "- Evaluate Z = ax + by at every corner. On a **bounded** region the largest is the maximum and the smallest the minimum.\n" +
        "- On an **unbounded** region, a best value from the corners is the answer only if no point of the region does better: test with the half-plane ax + by > M (or < m).",
      formula: {
        label: "Corner point method",
        latex: "Z_{\\max}, \\ Z_{\\min} \\ \\text{ are among } \\ Z(\\text{corner}_1), \\ Z(\\text{corner}_2), \\ \\ldots",
      },
      authoredExample: {
        prompt: "The corners of a feasible region are (0, 0), (4, 0), (3, 2) and (0, 4). Find the maximum of Z = 3x + 2y.",
        steps: [
          "Z at the corners: 0, 12, 13, 8.",
        ],
        answer: "13, at (3, 2)",
      },
      selfCheckExample: {
        prompt: "Find the corners of the region x + y ≤ 6, x ≤ 4, x ≥ 0, y ≥ 0.",
        steps: [
          "Axes: (0, 0), (4, 0), (0, 6). The lines x = 4 and x + y = 6 meet at (4, 2).",
        ],
        answer: "(0, 0), (4, 0), (4, 2), (0, 6)",
      },
      practiceSet: [
        { prompt: "Corners (1, 4), (3, 1), (5, 2). Minimum of Z = 2x + y.", answer: "6, at (1, 4)" },
        { prompt: "Where does 2x + 3y ≤ 12 meet the axes?", answer: "(6, 0) and (0, 4)" },
        { prompt: "Corners (0, 2), (2, 0), (4, 4). Maximum of Z = x − y.", answer: "2, at (2, 0)" },
      ],
      pyqExampleId: "8f11de61-13b7-4305-a60a-b3d0c8496598",
      traps: [
        {
          title: "Keep only feasible corners",
          body: "Two boundary lines can meet at a point that breaks a third constraint. Such a point is not a corner of the region; test it before using it.",
        },
        {
          title: "Every corner, every time",
          body: "The best corner is not always the one furthest from the origin. Work out Z at each corner and compare.",
        },
        {
          title: "Unbounded regions can have no maximum",
          body: "If the region runs off to infinity in a direction that increases Z, there is no maximum at all, whatever the corners give.",
        },
        {
          title: "Read the sign of each constraint",
          body: "A ≥ constraint with a negative constant, such as 2x − y ≥ −5, keeps the origin's side. Getting the side wrong swaps in the wrong intercept.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmlp-two-optima",
      name: "The best value at two corners",
      intuition:
        "If the objective function takes the same best value at two corners, it takes that value at every point of the edge joining them: the objective's lines run parallel to that edge. So an optimum at two corners gives one equation, Z at the first corner equals Z at the second, and that equation links the coefficients.",
      definition:
        "- Z = ax + by optimal at both P and Q means Z(P) = Z(Q): one equation in a and b.\n" +
        "- Then every point of the segment PQ is optimal: infinitely many optimal solutions.\n" +
        "- If the objective is a multiple of a constraint's left side, its best value is reached along that whole constraint edge.\n" +
        "- With one more fact about a and b, such as their sum or product, solve for both and work out the optimal value.",
      formula: {
        label: "Optimum at two corners",
        latex: "Z(x_1, y_1) = Z(x_2, y_2) \\ \\Rightarrow \\ a x_1 + b y_1 = a x_2 + b y_2",
      },
      authoredExample: {
        prompt: "Z = ax + by is maximum at both (2, 5) and (6, 3). Find the relation between a and b.",
        steps: [
          "2a + 5b = 6a + 3b.",
          "2b = 4a.",
        ],
        answer: "b = 2a",
      },
      selfCheckExample: {
        prompt: "Minimise Z = 2x + 4y over a region whose boundary includes the edge x + 2y = 8, with x + 2y ≥ 8 a constraint. What is the minimum?",
        steps: [
          "Z = 2(x + 2y), and x + 2y is at least 8.",
        ],
        answer: "16, at every point of that edge in the region",
      },
      practiceSet: [
        { prompt: "Z = ax + by is optimal at (0, 6) and (4, 0). Relation between a and b?", answer: "3b = 2a" },
        { prompt: "How many optimal solutions are there when two corners give the same best value?", answer: "Infinitely many: every point between them" },
        { prompt: "Z = ax + by is maximum at (1, 3) and (3, 2), and a + b = 3. Find a and b.", answer: "a = 1, b = 2" },
      ],
      pyqExampleId: "b8515e1a-1ddd-4bd2-b46c-9ee361b3dedc",
      traps: [
        {
          title: "Minimum works the same way",
          body: "A minimum at two corners gives the same equation as a maximum: Z equal at both. The word minimum does not reverse the relation.",
        },
        {
          title: "Not just the two corners",
          body: "When two corners tie, every point on the edge between them is optimal too. An option saying only the two corners are optimal is incomplete.",
        },
        {
          title: "Check the side of the relation",
          body: "From 20a = 10b the relation is 2a = b, not a = 2b. Rewrite it in the options' form before choosing.",
        },
        {
          title: "Both corners must still be feasible",
          body: "Before using an edge, check both its ends satisfy every constraint. An end that breaks one is not a corner of the region.",
        },
      ],
    },
  ],
};
