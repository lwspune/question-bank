import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_PL_GRAPHICAL_NOTE: SubtopicNote = {
  subtopicName: "Graphical Method and Nature of Solutions",
  title: "Solving a Pair by Drawing Two Lines",
  oneLineDefinition:
    "A point is a solution of an equation when its x and y make the equation true; the point where the two lines of a pair cross is the solution of the pair.",
  whyItMatters:
    "3 questions, all from the 2023 paper. A one-mark MCQ asked which point satisfies a given equation. The 4-mark Q21 asked for a pair to be solved graphically, and its OR asked for a quiz situation (girls and boys) to be written as equations and then drawn.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmpl-point-test",
      name: "Testing whether a point satisfies an equation",
      intuition:
        "An equation in x and y is a rule. A point obeys the rule only if putting its x and its y into the left side gives exactly the right side. Every point that obeys the rule lies on the line of that equation.",
      definition:
        "- A point \\((p, q)\\) means \\(x = p\\) and \\(y = q\\). The first number is always \\(x\\).\n" +
        "- Put both values into the left side and work it out.\n" +
        "- If the result **equals** the right side, the point is a solution and lies on the line. If not, it is not a solution.\n" +
        "- In an MCQ, test each option in turn. Only one option fits.\n" +
        "- To find a missing value such as \\(k\\) in \\((2, k)\\), put the known value in and solve for \\(k\\).",
      formula: {
        label: "Point on the line ax + by = c",
        latex: "a p + b q = c \\;\\Rightarrow\\; (p, q) \\text{ lies on the line}",
      },
      authoredExample: {
        prompt: "Which of \\((2, 1)\\), \\((1, 2)\\), \\((0, 4)\\) and \\((4, 2)\\) satisfies \\(5x - 2y = 8\\)?",
        steps: [
          "\\((2, 1)\\): \\(10 - 2 = 8\\). This fits.",
          "\\((1, 2)\\): \\(5 - 4 = 1\\). \\((0, 4)\\): \\(0 - 8 = -8\\). \\((4, 2)\\): \\(20 - 4 = 16\\). None of these is 8.",
        ],
        answer: "\\((2, 1)\\)",
      },
      selfCheckExample: {
        prompt: "Is \\((3, -2)\\) a solution of \\(2x + 5y = -4\\)?",
        steps: [
          "Put \\(x = 3\\) and \\(y = -2\\): \\(2(3) + 5(-2) = 6 - 10 = -4\\).",
          "The left side equals the right side.",
        ],
        answer: "Yes, \\((3, -2)\\) is a solution",
      },
      practiceSet: [
        { prompt: "Find \\(k\\) if the point \\((2, k)\\) lies on the line \\(x + 3y = 11\\).", answer: "\\(2 + 3k = 11\\), so \\(k = 3\\)" },
        { prompt: "Is \\((-1, 4)\\) a solution of \\(3x + y = 2\\)?", answer: "No: \\(-3 + 4 = 1\\), not 2" },
      ],
      pyqExampleId: "e0d51e91-d047-40d3-addf-74fdd0785599",
      traps: [
        {
          title: "The two values swapped",
          body: "In \\((2, 1)\\) the 2 is \\(x\\) and the 1 is \\(y\\). Putting \\(x = 1\\) and \\(y = 2\\) tests a different point.",
        },
        {
          title: "Stopping at the first option that looks close",
          body: "Work out every option fully. A slip in one sum can make a wrong point look right, and only one option gives exactly the right side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpl-graph-solve",
      name: "Solving a pair graphically",
      intuition:
        "Each equation is a straight line made of all the points that obey it. Only the crossing point lies on both lines, so only that point obeys both equations. Reading it off the graph gives the solution.",
      definition:
        "- For each equation make a **table of three points**. Putting \\(x = 0\\), then \\(y = 0\\), gives two easy ones; the third is a check.\n" +
        "- Choose one scale for both axes, plot each table and join its points into a line. Extend the lines until they meet.\n" +
        "- Read the **crossing point** \\((x, y)\\). That is the solution.\n" +
        "- Put the point into **both** equations to check it, and write the answer as \\(x = \\ldots\\), \\(y = \\ldots\\).",
      formula: {
        label: "Solution of the pair",
        latex: "\\text{solution} = \\text{point common to both lines}",
      },
      authoredExample: {
        prompt: "Solve graphically: \\(2x + y = 6\\) and \\(x - y = 3\\).",
        steps: [
          "For \\(2x + y = 6\\): the points \\((0, 6)\\), \\((3, 0)\\) and \\((1, 4)\\).",
          "For \\(x - y = 3\\): the points \\((0, -3)\\), \\((3, 0)\\) and \\((5, 2)\\).",
          "Plot both tables and join them. Both lines pass through \\((3, 0)\\), so they cross on the x-axis.",
          "Check: \\(6 + 0 = 6\\) and \\(3 - 0 = 3\\).",
        ],
        answer: "\\(x = 3, y = 0\\)",
      },
      selfCheckExample: {
        prompt: "Solve graphically: \\(y = x + 1\\) and \\(x + 2y = 8\\).",
        steps: [
          "For \\(y = x + 1\\): the points \\((0, 1)\\), \\((-1, 0)\\) and \\((2, 3)\\).",
          "For \\(x + 2y = 8\\): the points \\((0, 4)\\), \\((8, 0)\\) and \\((2, 3)\\).",
          "The lines cross at \\((2, 3)\\). Check: \\(3 = 2 + 1\\) and \\(2 + 6 = 8\\).",
        ],
        answer: "\\(x = 2, y = 3\\)",
      },
      practiceSet: [
        { prompt: "Where does the line \\(2x - 5y = 10\\) cut the x-axis and the y-axis?", answer: "At \\((5, 0)\\) and \\((0, -2)\\)" },
        { prompt: "Solve graphically: \\(y = 3\\) and \\(2x + y = 9\\).", answer: "The lines cross at \\((3, 3)\\)" },
      ],
      pyqExampleId: "56f0bc5a-8573-4bde-9e9d-f8e5b88fb478",
      traps: [
        {
          title: "Only two points in the table",
          body: "Any two points make a line, even two wrongly worked points. A third point that falls on the same line shows the table has no slip.",
        },
        {
          title: "Lines stopped before they meet",
          body: "If the plotted points of the two lines sit apart, extend both lines until they cross. The answer is the crossing point, not one of the plotted points.",
        },
        {
          title: "No check written",
          body: "A crossing point read from the graph can be a little off. Putting it into both equations shows it is exact and earns the final mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpl-graph-words",
      name: "Writing a situation as a pair, then drawing it",
      intuition:
        "A word problem hides two facts. Each fact becomes one equation, so the situation turns into a pair. \"Algebraically\" asks for the two equations; \"graphically\" asks for their two lines on one graph.",
      definition:
        "- **Let** the two unknowns be \\(x\\) and \\(y\\), and say in words what each one stands for.\n" +
        "- Turn each fact of the question into an equation.\n" +
        "- Make a table of three points for each equation and draw both lines on the same axes.\n" +
        "- The crossing point answers the question. End with a sentence in words, such as \"there are 6 girls and 4 boys\".",
      formula: {
        label: "Two facts, two equations",
        latex: "\\begin{aligned} a_1x + b_1y &= c_1 \\\\ a_2x + b_2y &= c_2 \\end{aligned}",
      },
      authoredExample: {
        prompt: "One pen and two notebooks cost ₹50, and three pens and one notebook also cost ₹50. Represent this algebraically and graphically, and find each price.",
        steps: [
          "Let a pen cost ₹\\(x\\) and a notebook ₹\\(y\\). Then \\(x + 2y = 50\\) and \\(3x + y = 50\\).",
          "For \\(x + 2y = 50\\): the points \\((0, 25)\\), \\((50, 0)\\) and \\((10, 20)\\).",
          "For \\(3x + y = 50\\): the points \\((0, 50)\\), \\((15, 5)\\) and \\((10, 20)\\).",
          "The lines cross at \\((10, 20)\\). Check: \\(10 + 40 = 50\\) and \\(30 + 20 = 50\\).",
        ],
        answer: "A pen costs ₹10 and a notebook ₹20",
      },
      selfCheckExample: {
        prompt: "A father is three times as old as his son, and their ages add up to 40 years. Write the pair and solve it graphically.",
        steps: [
          "Let the father be \\(x\\) years old and the son \\(y\\). Then \\(x = 3y\\) and \\(x + y = 40\\).",
          "For \\(x = 3y\\): the points \\((0, 0)\\), \\((15, 5)\\) and \\((30, 10)\\).",
          "For \\(x + y = 40\\): the points \\((40, 0)\\), \\((0, 40)\\) and \\((30, 10)\\).",
          "The lines cross at \\((30, 10)\\).",
        ],
        answer: "The father is 30 and the son is 10",
      },
      practiceSet: [
        { prompt: "Write as an equation: a number \\(x\\) is 5 more than twice a number \\(y\\).", answer: "\\(x = 2y + 5\\)" },
        { prompt: "Write as an equation: 4 chairs and 3 tables cost ₹2100, a chair costing ₹\\(x\\) and a table ₹\\(y\\).", answer: "\\(4x + 3y = 2100\\)" },
      ],
      pyqExampleId: "d879a510-aef7-4fbd-9640-d0e73332715f",
      traps: [
        {
          title: "Only half the question answered",
          body: "\"Represent algebraically and graphically\" asks for both: the two equations and the graph of both lines. Each part carries marks.",
        },
        {
          title: "x and y never named",
          body: "Start with a let statement such as \"let a pen cost ₹\\(x\\)\". Without it the equations mean nothing to the examiner.",
        },
        {
          title: "The answer left as a point",
          body: "\\((10, 20)\\) is not the final answer to a word problem. Say it in words: a pen costs ₹10 and a notebook ₹20.",
        },
      ],
    },
  ],
};
