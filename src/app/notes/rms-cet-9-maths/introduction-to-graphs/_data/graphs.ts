import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_IG_GRAPHS_NOTE: SubtopicNote = {
  subtopicName: "Graphs and Linear Equations",
  title: "Graphs and Linear Equations",
  oneLineDefinition:
    "Two number lines at right angles, the x-axis and the y-axis, fix every point by a pair (x, y); an equation like ax + by + c = 0 draws a straight line, and two points are enough to draw it.",
  whyItMatters:
    "All five questions of the chapter are on this page: three are about the axes (the origin, the four quadrants, how many points draw a line), and two write a linear equation in two variables.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9iggr-coordinates",
      name: "Axes, quadrants and points",
      intuition:
        "Think of a city grid: go x steps along the main road (the x-axis), then y steps up a side street (the y-axis). The pair (x, y) is the address. Where the two roads cross, both steps are 0: that is the origin.",
      definition:
        "- A point is written **(x, y)**: x is the **abscissa** (along), y the **ordinate** (up).\n" +
        "- On the **x-axis**, y = 0; on the **y-axis**, x = 0. The **origin (0, 0)** is on both.\n" +
        "- The two axes divide the plane into **four quadrants**, numbered anticlockwise from the top right.\n" +
        "- **Two points** are enough to draw a straight line; a third point only checks it.",
      table: {
        columns: ["Quadrant", "Sign of x", "Sign of y", "Example"],
        rows: [
          { cells: ["I", "+", "+", "(3, 2)"] },
          { cells: ["II", "−", "+", "(−3, 2)"] },
          { cells: ["III", "−", "−", "(−3, −2)"] },
          { cells: ["IV", "+", "−", "(3, −2)"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which quadrant is the point (−4, 7)?",
        steps: ["x negative, y positive."],
        answer: "Quadrant II",
      },
      practiceSet: [
        { prompt: "Where does the point (0, −5) lie?", answer: "On the y-axis" },
        { prompt: "In which quadrant is (5, −1)?", answer: "Quadrant IV" },
        { prompt: "What is the ordinate of the point (6, −2)?", answer: "−2" },
        { prompt: "Which point lies on the x-axis: (0, 3), (3, 0) or (3, 3)?", answer: "(3, 0)" },
      ],
      pyqExampleId: "44629af4-fc4d-46c4-8b13-2debf0330850",
      traps: [
        {
          title: "Putting (0, 4) on the x-axis",
          body: "A point is on the x-axis when its y is 0, like (4, 0). (0, 4) has x = 0, so it is on the y-axis.",
        },
        {
          title: "Numbering quadrants clockwise",
          body: "Quadrants go anticlockwise: I top right, II top left, III bottom left, IV bottom right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9iggr-equations",
      name: "Linear equations in two variables",
      intuition:
        "\"A bag costs Rs 50 more than three times a pen\" becomes bag = 3 × pen + 50. Name the bag x and the pen y and you have x = 3y + 50, an equation in two variables. Moving every term to one side writes it in the standard form ax + by + c = 0.",
      definition:
        "- **Standard form**: **ax + by + c = 0**, with a and b not both zero.\n" +
        "- \"x exceeds 2y by 10\" means **x − 2y = 10**, so x − 2y − 10 = 0.\n" +
        "- An equation with one letter can still be written in two variables: **y = 3** is **0·x + 1·y = 3**, and **x = −2** is **1·x + 0·y = −2**.\n" +
        "- Its graph is a **straight line**; y = 3 is a line parallel to the x-axis.",
      formula: {
        label: "Standard form",
        latex: "ax + by + c = 0",
        symbols: [
          { symbol: "a, b, c", meaning: "real numbers, a and b not both 0" },
        ],
      },
      authoredExample: {
        prompt: "The cost of a bat (x) is Rs 40 less than five times the cost of a ball (y). Write this as a linear equation.",
        steps: [
          "Bat = five times the ball minus 40: \\(x = 5y - 40\\).",
          "Move every term to one side: \\(x - 5y + 40 = 0\\).",
        ],
        answer: "x − 5y + 40 = 0",
      },
      selfCheckExample: {
        prompt: "Write x = 7 as an equation in two variables.",
        steps: ["The coefficient of y is 0."],
        answer: "1·x + 0·y = 7",
      },
      practiceSet: [
        { prompt: "Write 'the sum of two numbers x and y is 25' as a linear equation.", answer: "x + y − 25 = 0" },
        { prompt: "Write 'x is 3 more than twice y' in standard form.", answer: "x − 2y − 3 = 0" },
        { prompt: "Write y = −4 as an equation in two variables.", answer: "0·x + 1·y = −4" },
        { prompt: "Is the graph of y = 6 parallel to the x-axis or the y-axis?", answer: "The x-axis" },
      ],
      pyqExampleId: "d9805c9e-1b3c-41e5-81d1-33de53a13b84",
      traps: [
        {
          title: "Getting the sign of 'exceeds' backwards",
          body: "\"x exceeds y by 4\" means x is the bigger one: x = y + 4, so x − y − 4 = 0, not y − x − 4 = 0.",
        },
        {
          title: "Dropping a letter to zero coefficient wrongly",
          body: "In y = 5 it is x that is missing, so x gets the coefficient 0 and y gets 1.",
        },
      ],
    },
  ],
};
