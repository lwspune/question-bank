import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_DE_SOLUTIONS_NOTE: SubtopicNote = {
  subtopicName: "General and Particular Solutions",
  title: "General and Particular Solutions",
  oneLineDefinition:
    "A solution is a function that satisfies the equation; the general solution carries as many arbitrary constants as the order, and a particular solution has those constants fixed by a given condition.",
  whyItMatters:
    "5 questions. Two ask you to check a given solution: y = e^(−2x) for y″ + 4y′ + 4y = 0 as the 2025 OR, and y = a cos x + b sin x for y″ + y = 0 (NCERT's Example 3) as a 2026 very short answer. A 2025 MCQ wanted the particular solution of dy/dx + x = 0 with y = 1 at x = 0, and the 2025 written question asked the general solution of y dx − x dy − 2y² dy = 0. The 2023 paper asked for the differential equation of the circles touching the y-axis at the origin, a topic the present NCERT book has dropped.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmde-verify",
      name: "Showing that a function is a solution",
      intuition:
        "Nothing is solved here. The answer is handed to you and you test it: work out the derivatives the equation needs, put them in, and simplify the left side until it equals the right side.",
      definition:
        "- A **solution** of a differential equation is a function that, put in place of y with its derivatives, makes L.H.S. = R.H.S.\n" +
        "- **A full answer, one step a line:**\n" +
        "- Write the given function.\n" +
        "- Differentiate it once for a first order equation, twice for a second order one, each result on its own line.\n" +
        "- Substitute everything into the L.H.S. and collect like terms.\n" +
        "- End with the sentence: L.H.S. = R.H.S., so the given function is a solution.\n" +
        "- Constants such as a and b in the given function stay as letters: the check must work for every value of them.",
      formula: {
        label: "The check",
        latex: "y,\\ y',\\ y'' \\text{ substituted} \\;\\Rightarrow\\; \\text{L.H.S.} = \\text{R.H.S.}",
      },
      authoredExample: {
        prompt: "Verify that \\(y = \\sqrt{1 + x^2}\\) is a solution of \\(\\dfrac{dy}{dx} = \\dfrac{xy}{1 + x^2}\\).",
        steps: [
          "Given \\(y = \\sqrt{1 + x^2}\\).",
          "Differentiating, \\(\\dfrac{dy}{dx} = \\dfrac{2x}{2\\sqrt{1 + x^2}} = \\dfrac{x}{\\sqrt{1 + x^2}}\\). This is the L.H.S.",
          "R.H.S. \\(= \\dfrac{x\\sqrt{1 + x^2}}{1 + x^2} = \\dfrac{x}{\\sqrt{1 + x^2}}\\).",
          "L.H.S. = R.H.S., so \\(y = \\sqrt{1 + x^2}\\) is a solution of the equation.",
        ],
        answer: "Both sides equal \\(\\dfrac{x}{\\sqrt{1 + x^2}}\\), so the function is a solution",
      },
      selfCheckExample: {
        prompt: "Verify that \\(y = 2 + e^{-x}\\) is a solution of \\(\\dfrac{d^2y}{dx^2} + \\dfrac{dy}{dx} = 0\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = -e^{-x}\\) and \\(\\dfrac{d^2y}{dx^2} = e^{-x}\\).",
          "L.H.S. \\(= e^{-x} - e^{-x}\\).",
        ],
        answer: "L.H.S. \\(= 0 =\\) R.H.S., so it is a solution",
      },
      practiceSet: [
        {
          prompt: "Verify that \\(y = x^4\\) is a solution of \\(x\\dfrac{dy}{dx} - 4y = 0\\).",
          answer: "\\(\\dfrac{dy}{dx} = 4x^3\\), so \\(x \\cdot 4x^3 - 4x^4 = 0\\)",
        },
        {
          prompt: "Verify that \\(y = x^3 + 7x\\) is a solution of \\(\\dfrac{d^2y}{dx^2} = 6x\\).",
          answer: "\\(\\dfrac{dy}{dx} = 3x^2 + 7\\) and \\(\\dfrac{d^2y}{dx^2} = 6x\\)",
        },
      ],
      pyqExampleId: "105b6992-cea5-402f-be91-6a51f25d9048",
      traps: [
        {
          title: "Leaving out the last sentence",
          body: "Reaching 0 on the left is not the end. Write \"L.H.S. = R.H.S., hence the function is a solution\": that line is what the question asks you to prove.",
        },
        {
          title: "A dropped minus from the chain rule",
          body: "\\(\\dfrac{d}{dx}e^{-3x} = -3e^{-3x}\\), and differentiating again gives \\(+9e^{-3x}\\). Losing either sign makes a true solution look false.",
        },
        {
          title: "Putting numbers in for a and b",
          body: "For \\(y = a\\cos 2x + b\\sin 2x\\), do not set a = 1 and b = 0 to save work. Keep the letters; the check must hold for all of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmde-fix",
      name: "The general solution, then a particular one",
      intuition:
        "Integrating once brings in one constant, so the general solution is a whole family of answers. A condition such as y = 3 when x = 2 picks one member of that family by fixing the constant.",
      definition:
        "- **General solution**: the solution containing arbitrary constants; an equation of order n has n of them.\n" +
        "- **Particular solution**: the solution free from arbitrary constants, got by giving the constants fixed values.\n" +
        "- To get a particular solution: solve completely with C, put in the given values of x and y, find C, and write the solution again with that number.\n" +
        "- A useful exact form: \\(\\dfrac{y\\,dx - x\\,dy}{y^2} = d\\left(\\dfrac{x}{y}\\right)\\) and \\(\\dfrac{x\\,dy - y\\,dx}{x^2} = d\\left(\\dfrac{y}{x}\\right)\\). Spotting one turns the equation into a single integration.",
      formula: {
        label: "Fixing the constant",
        latex: "y = F(x) + C,\\quad y(x_0) = y_0 \\;\\Rightarrow\\; C = y_0 - F(x_0)",
      },
      authoredExample: {
        prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} = 4x^3 - 2\\), given that \\(y = 5\\) when \\(x = 1\\).",
        steps: [
          "Integrating, \\(y = x^4 - 2x + C\\). This is the general solution.",
          "Putting \\(x = 1\\), \\(y = 5\\): \\(5 = 1 - 2 + C\\), so \\(C = 6\\).",
          "The particular solution is \\(y = x^4 - 2x + 6\\).",
        ],
        answer: "\\(y = x^4 - 2x + 6\\)",
      },
      selfCheckExample: {
        prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} = \\cos x\\), given that \\(y = 3\\) when \\(x = \\dfrac{\\pi}{2}\\).",
        steps: ["\\(y = \\sin x + C\\), and \\(3 = \\sin\\dfrac{\\pi}{2} + C\\) gives \\(C = 2\\)."],
        answer: "\\(y = \\sin x + 2\\)",
      },
      practiceSet: [
        { prompt: "How many arbitrary constants does the general solution of a third order differential equation have?", answer: "3" },
        {
          prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} = 6x^2 + 2x\\), given that \\(y = 10\\) when \\(x = 2\\).",
          answer: "\\(y = 2x^3 + x^2 - 10\\)",
        },
        {
          prompt: "Find the general solution of \\(x\\,dy - y\\,dx = 3x^2\\,dx\\).",
          answer: "Dividing by \\(x^2\\), \\(d\\left(\\dfrac{y}{x}\\right) = 3\\,dx\\), so \\(\\dfrac{y}{x} = 3x + C\\), that is \\(y = 3x^2 + Cx\\)",
        },
      ],
      pyqExampleId: "0e0808c4-60b9-4e46-b072-ac96f036e83e",
      traps: [
        {
          title: "Putting the condition into dy/dx",
          body: "The given values of x and y go into the general solution, after integrating. Put into \\(\\dfrac{dy}{dx}\\), they only give a slope.",
        },
        {
          title: "An MCQ option with the wrong constant",
          body: "Options for a particular solution often differ only in the constant. Find C from the condition yourself, then match: an option that has the right x terms but the wrong number is the trap.",
        },
        {
          title: "Stopping at C equals a number",
          body: "\"C = 6\" is not the answer. Write the full solution with 6 in place of C.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmde-family",
      name: "The equation of a family of curves (2023, old syllabus)",
      intuition:
        "A family such as all parabolas with one shape but any width has one free constant. Differentiate to get a second equation, then use the two to throw the constant out. What is left links x, y and the derivative only: the differential equation of the family.",
      definition:
        "- The 2023 paper asked this, but the present NCERT book has dropped the section on forming differential equations. Learn the method; give it less time than the solving methods.\n" +
        "- **Steps:** write the family with its arbitrary constants; differentiate as many times as there are constants; eliminate the constants.\n" +
        "- A family with one arbitrary constant gives a first order equation, with two constants a second order one.\n" +
        "- The final equation must contain no arbitrary constant.",
      formula: {
        label: "Forming the equation",
        latex: "f(x, y, a) = 0 \\text{ and } \\frac{d}{dx}f = 0 \\;\\xrightarrow{\\text{eliminate } a}\\; F\\!\\left(x, y, \\frac{dy}{dx}\\right) = 0",
      },
      authoredExample: {
        prompt: "Form the differential equation of the family of parabolas \\(y^2 = 4ax\\), with vertex at the origin and axis along the x-axis.",
        steps: [
          "Given \\(y^2 = 4ax\\), with one arbitrary constant a.",
          "Differentiating, \\(2y\\dfrac{dy}{dx} = 4a\\), so \\(4a = 2y\\dfrac{dy}{dx}\\).",
          "Substituting in the family: \\(y^2 = 2xy\\dfrac{dy}{dx}\\).",
          "Dividing by y \\((y \\ne 0)\\): \\(2x\\dfrac{dy}{dx} - y = 0\\).",
        ],
        answer: "\\(2x\\dfrac{dy}{dx} - y = 0\\)",
      },
      selfCheckExample: {
        prompt: "Form the differential equation of all straight lines \\(y = mx\\) through the origin.",
        steps: ["\\(\\dfrac{dy}{dx} = m\\), so put \\(m = \\dfrac{dy}{dx}\\) back in \\(y = mx\\)."],
        answer: "\\(x\\dfrac{dy}{dx} - y = 0\\)",
      },
      practiceSet: [
        { prompt: "Form the differential equation of the family \\(y = ae^{-2x}\\).", answer: "\\(\\dfrac{dy}{dx} + 2y = 0\\)" },
        { prompt: "Form the differential equation of the family \\(y = ax^2\\).", answer: "\\(x\\dfrac{dy}{dx} - 2y = 0\\)" },
      ],
      pyqExampleId: "9e33d664-e9b0-4253-8dea-f5765907c971",
      traps: [
        {
          title: "Leaving the constant in the answer",
          body: "An answer such as \\(\\dfrac{dy}{dx} = 3a\\) is not the differential equation of the family. Remove a completely.",
        },
        {
          title: "Differentiating too many times",
          body: "One arbitrary constant needs one differentiation, so the result is first order. A second derivative in the answer for a one-constant family means an extra, needless step.",
        },
      ],
    },
  ],
};
