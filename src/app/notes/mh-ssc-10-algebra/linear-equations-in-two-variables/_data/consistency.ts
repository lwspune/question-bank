import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_LE_CONSISTENCY_NOTE: SubtopicNote = {
  subtopicName: "Consistency of Simultaneous Equations",
  title: "One Solution, Many Solutions or None",
  oneLineDefinition:
    "Two linear equations have only one common solution when D is not zero, because their lines intersect at one point; when one equation is a multiple of the other, both give the same line and there are infinitely many solutions.",
  whyItMatters:
    "2 questions, one of them from a board paper: the 2017 paper asked for k that gives infinitely many solutions, and the textbook asks what the condition an ≠ bm tells you. The present book raises these cases only in its discussion boxes and that one problem-set MCQ, so give this page less time than the others.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssale-one-solution",
      name: "Only one common solution when D is not zero",
      intuition:
        "Two straight lines that are not parallel and not the same line cross at exactly one point, so the equations share exactly one solution.",
      definition:
        "- For \\(a_1x + b_1y = c_1\\) and \\(a_2x + b_2y = c_2\\), \\(D = a_1b_2 - a_2b_1\\).\n" +
        "- \\(D \\neq 0\\): the lines intersect at one point, so there is **only one common solution**, and Cramer's rule gives it.\n" +
        "- \\(D = 0\\): Cramer's rule cannot be used. The two lines are then either the **same line** or **parallel**.\n" +
        "- The book's example \\(x - 2y = 4\\) and \\(2x - 4y = 12\\) has \\(D = -4 - (-4) = 0\\): the graphs are parallel lines, so no common solution is possible.",
      formula: {
        label: "One common solution",
        latex: "D = a_1b_2 - a_2b_1 \\neq 0",
      },
      authoredExample: {
        prompt: "How many common solutions do \\(3x + 2y = 7\\) and \\(6x - y = 4\\) have? Find them.",
        steps: [
          "\\(D = (3)(-1) - (6)(2) = -3 - 12 = -15 \\neq 0\\): only one common solution.",
          "\\(D_x = (7)(-1) - (4)(2) = -15\\), \\(D_y = (3)(4) - (6)(7) = -30\\).",
          "\\(x = 1\\), \\(y = 2\\).",
        ],
        answer: "Only one: \\((1, 2)\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(D\\) for \\(2x + 3y = 5\\) and \\(4x + 6y = 9\\). Can Cramer's rule be used?",
        steps: [
          "\\(D = (2)(6) - (4)(3) = 12 - 12 = 0\\).",
        ],
        answer: "\\(D = 0\\), so no: the equations do not have one unique solution",
      },
      practiceSet: [
        { prompt: "Do \\(5x - y = 3\\) and \\(x + 2y = 5\\) have only one common solution?", answer: "Yes: \\(D = 10 - (-1) = 11 \\neq 0\\); the solution is \\((1, 2)\\)" },
        { prompt: "If \\(px + qy = r\\) and \\(sx + ty = u\\) with \\(pt \\neq qs\\), how many common solutions are there?", answer: "Only one, because \\(D = pt - qs \\neq 0\\)" },
      ],
      pyqExampleId: "8aeb08eb-ffd6-45af-a66d-47183b72eef7",
      traps: [
        {
          title: "Reading D = 0 as no solution every time",
          body: "\\(D = 0\\) only says there is not exactly one solution. The lines may be the same line (infinitely many solutions) or parallel (none).",
        },
        {
          title: "Multiplying the wrong pairs for D",
          body: "\\(D = a_1b_2 - a_2b_1\\): the \\(x\\)-coefficient of the first equation times the \\(y\\)-coefficient of the second, minus the other cross product.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-same-line",
      name: "Infinitely many solutions: the same line",
      intuition:
        "If one equation is just the other multiplied by a number, both draw the same line, and every point on that line is a solution.",
      definition:
        "- In the book's example \\(x + 2y = 4\\) and \\(3x + 6y = 12\\), every term of the second equation is 3 times the matching term of the first. Their graphs are **one line**.\n" +
        "- Every point on that line satisfies both equations, so there are **infinitely many solutions**.\n" +
        "- To find an unknown coefficient for infinitely many solutions, divide one equation by the number that makes it match the other, then compare the remaining coefficients.\n" +
        "- If the \\(x\\) and \\(y\\) terms match but the constants do not, the lines are parallel and there is no solution.\n" +
        "- The 2017 board paper asked this; the present book only discusses it in its 'Let's discuss' box, so it is a low-priority item.",
      formula: {
        label: "Same line",
        latex: "a_2 = ka_1, \\quad b_2 = kb_1, \\quad c_2 = kc_1",
      },
      authoredExample: {
        prompt: "Find \\(p\\) so that \\(4x + py = 10\\) and \\(2x + 3y = 5\\) have infinitely many solutions.",
        steps: [
          "\\(4x\\) is 2 times \\(2x\\) and \\(10\\) is 2 times \\(5\\), so the first equation must be 2 times the second.",
          "Then \\(py = 2 \\times 3y\\), so \\(p = 6\\).",
        ],
        answer: "\\(p = 6\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(k\\) so that \\(x + 4y = 3\\) and \\(2x + ky = 6\\) have infinitely many solutions.",
        steps: [
          "\\(2x\\) is 2 times \\(x\\) and \\(6\\) is 2 times \\(3\\), so \\(ky = 2 \\times 4y\\).",
        ],
        answer: "\\(k = 8\\)",
      },
      practiceSet: [
        { prompt: "Do \\(2x - y = 3\\) and \\(6x - 3y = 9\\) have infinitely many solutions?", answer: "Yes: the second is 3 times the first, so both give one line" },
        { prompt: "Do \\(x + y = 5\\) and \\(2x + 2y = 7\\) have a common solution?", answer: "No: the second says \\(x + y = 3.5\\), so the lines are parallel" },
      ],
      pyqExampleId: "ef2aa39a-35d5-453e-a092-8553524d65c4",
      traps: [
        {
          title: "Matching the coefficients but not the constants",
          body: "For one line, the constants must follow the same multiple as the coefficients. \\(x + y = 5\\) and \\(2x + 2y = 7\\) have matching coefficients but not constants: they are parallel lines.",
        },
      ],
    },
  ],
};
