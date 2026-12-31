import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_DT_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Area of a Triangle and Linear Equations",
  title: "Area of a Triangle and Linear Equations",
  oneLineDefinition:
    "Using the coefficient determinant to decide how many solutions a system has.",
  whyItMatters:
    "6 questions. The coefficient determinant is the first thing to write.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmdt-unique",
      name: "One solution or none",
      intuition:
        "A non-zero determinant fixes exactly one solution. A zero one means the equations depend on each other or clash.",
      definition:
        "- **Unique**: \\(\\Delta\\ne0\\).\n" +
        "- **\\(\\Delta=0\\)**: either no solution or infinitely many.\n" +
        "- To decide, combine two equations and compare with the third.\n" +
        "- Same left side with different right sides means **no solution**.\n" +
        "- Same left and right sides means **infinitely many**.",
      visualizationSlug: "jee-three-planes",
      formula: {
        label: "Test for a unique solution",
        latex: "\\Delta=\\det(\\text{coefficients})\\ne0",
      },
      authoredExample: {
        prompt: "For which \\(\\lambda\\) has \\(x+y+z=1\\), \\(x+2y+4z=2\\), \\(x+3y+\\lambda z=5\\) no solution?",
        steps: [
          "\\(\\Delta=\\lambda-7\\).",
          "At \\(\\lambda=7\\), twice the second minus the first gives \\(x+3y+7z=3\\).",
          "This clashes with \\(5\\).",
        ],
        answer: "\\(\\lambda=7\\)",
      },
      selfCheckExample: {
        prompt: "For which \\(k\\) do \\(2x+y=3\\) and \\(4x+ky=5\\) have one solution?",
        steps: [
          "\\(\\Delta=2k-4\\ne0\\).",
        ],
        answer: "\\(k\\ne2\\)",
      },
      practiceSet: [
        { prompt: "Solutions of \\(x+y=1\\), \\(2x+2y=2\\)?", answer: "Infinitely many" },
        { prompt: "Solutions of \\(x+y=1\\), \\(x+y=2\\)?", answer: "None" },
        { prompt: "\\(\\Delta\\) for \\(x+2y=0\\), \\(3x+4y=1\\)?", answer: "\\(-2\\)" },
        { prompt: "If \\(\\Delta\\ne0\\), how many solutions?", answer: "One" },
      ],
      pyqExampleId: "6d9e68df-e6b5-47b3-8a62-bae04ea8e597",
      traps: [
        {
          title: "Stopping at zero",
          body: "A zero determinant alone does not mean no solution. Check the right hand sides.",
        },
        {
          title: "Sign in the middle term",
          body: "In a first row expansion the middle cofactor carries a minus sign.",
        },
        {
          title: "Which value is excluded",
          body: "A unique solution excludes one value of the constant. Solve \\(\\Delta=0\\) to find it, with its sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmdt-nontrivial",
      name: "Non-trivial solutions",
      intuition:
        "A system with all right sides zero always has \\(x=y=z=0\\). Any other solution needs a zero determinant.",
      definition:
        "- **Non-trivial**: \\(\\Delta=0\\).\n" +
        "- When each equation has the same combination inside, call it \\(S\\) and solve each variable in terms of \\(S\\).\n" +
        "- Substitute back into \\(S\\) and cancel it.\n" +
        "- Otherwise expand \\(\\Delta\\) and simplify.",
      formula: {
        label: "Condition for a non-zero solution",
        latex: "\\Delta=0",
      },
      authoredExample: {
        prompt: "Find \\(k\\) if \\(x+y+z=0\\), \\(x+2y+3z=0\\), \\(x+3y+kz=0\\) have a non-trivial solution.",
        steps: [
          "\\(\\Delta=k-5\\).",
        ],
        answer: "\\(k=5\\)",
      },
      selfCheckExample: {
        prompt: "For which \\(k\\) do \\(kx+y=0\\) and \\(4x+ky=0\\) have a non-zero solution?",
        steps: [
          "\\(k^2-4=0\\).",
        ],
        answer: "\\(k=\\pm2\\)",
      },
      practiceSet: [
        { prompt: "How many solutions has \\(x+y=0\\), \\(2x+2y=0\\)?", answer: "Infinitely many" },
        { prompt: "A homogeneous system with \\(\\Delta\\ne0\\) has which solution?", answer: "Only zero" },
        { prompt: "Determinant of a diagonal matrix \\((a,b,c)\\)?", answer: "\\(abc\\)" },
        { prompt: "Can a homogeneous system have no solution?", answer: "No" },
      ],
      pyqExampleId: "2b651878-76b9-4d2b-86e6-da3dccd17c48",
      traps: [
        {
          title: "Trivial and non-trivial",
          body: "Do not require \\(\\Delta\\ne0\\) for a non-zero solution. That gives only the zero one.",
        },
        {
          title: "Cancelling S",
          body: "Before you divide by \\(S\\), note that \\(S=0\\) would force every variable to be zero.",
        },
        {
          title: "One added",
          body: "A requested fraction may differ from the one in your equation by exactly one in each term.",
        },
      ],
    },
  ],
};
