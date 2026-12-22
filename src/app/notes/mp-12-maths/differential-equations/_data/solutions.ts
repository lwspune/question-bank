import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_DE_SOLUTIONS_NOTE: SubtopicNote = {
  subtopicName: "General and Particular Solutions",
  title: "General and Particular Solutions",
  oneLineDefinition:
    "A solution is a function that makes both sides of the equation equal; the general solution keeps its arbitrary constants, and a particular solution gives them fixed values.",
  whyItMatters:
    "5 questions. Three are one-mark parts on counting constants: a 2023 blank and a 2024 one-word answer asked how many arbitrary constants a particular solution of a third order equation has (zero), and a 2026 MCQ asked how many the general solution of a fourth order equation has (4). The other two are 2-mark answers: verify that y = e^(−3x) solves y″ + y′ − 6y = 0 (2025, NCERT's Example 2) and that y = eˣ + 1 solves y″ − y′ = 0 (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmde-check",
      name: "Verifying that a function is a solution",
      intuition:
        "You are not solving anything here. You are given the answer and asked to test it: find the derivatives the equation uses, put them in, and show that the left side simplifies to the right side.",
      definition:
        "- A **solution** of a differential equation is a function which, put in place of y with its derivatives, makes L.H.S. = R.H.S. Its graph is called a **solution curve** (integral curve).\n" +
        "- **Steps for a 2-mark answer:**\n" +
        "- Write the given function.\n" +
        "- Differentiate it as many times as the order of the equation needs, each derivative on its own line.\n" +
        "- Substitute the function and its derivatives into the L.H.S.\n" +
        "- Simplify to the R.H.S. and write the conclusion: the function is a solution.",
      formula: {
        label: "The test",
        latex: "\\text{put } y,\\ \\frac{dy}{dx},\\ \\frac{d^2y}{dx^2} \\text{ into the equation} \\;\\Rightarrow\\; \\text{L.H.S.} = \\text{R.H.S.}",
      },
      authoredExample: {
        prompt: "Verify that \\(y = 4\\cos 3x\\) is a solution of the differential equation \\(\\dfrac{d^2y}{dx^2} + 9y = 0\\).",
        steps: [
          "Given \\(y = 4\\cos 3x\\).",
          "Differentiating, \\(\\dfrac{dy}{dx} = -12\\sin 3x\\).",
          "Differentiating again, \\(\\dfrac{d^2y}{dx^2} = -36\\cos 3x\\).",
          "L.H.S. \\(= -36\\cos 3x + 9(4\\cos 3x) = -36\\cos 3x + 36\\cos 3x = 0 =\\) R.H.S.",
          "So \\(y = 4\\cos 3x\\) is a solution of the given equation.",
        ],
        answer: "L.H.S. = 0 = R.H.S., so the function is a solution",
      },
      selfCheckExample: {
        prompt: "Verify that \\(y = x^2 + 5x\\) is a solution of \\(x\\dfrac{dy}{dx} - y = x^2\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = 2x + 5\\).",
          "L.H.S. \\(= x(2x + 5) - (x^2 + 5x) = 2x^2 + 5x - x^2 - 5x\\).",
        ],
        answer: "L.H.S. \\(= x^2 =\\) R.H.S., so it is a solution",
      },
      practiceSet: [
        {
          prompt: "Verify that \\(y = x^3\\) is a solution of \\(x\\dfrac{dy}{dx} = 3y\\).",
          answer: "\\(\\dfrac{dy}{dx} = 3x^2\\), so \\(x\\dfrac{dy}{dx} = 3x^3 = 3y\\)",
        },
        {
          prompt: "Verify that \\(y = e^{2x}\\) is a solution of \\(\\dfrac{d^2y}{dx^2} - 3\\dfrac{dy}{dx} + 2y = 0\\).",
          answer: "\\(4e^{2x} - 6e^{2x} + 2e^{2x} = 0\\)",
        },
      ],
      pyqExampleId: "f87c8c30-fee3-4793-bf11-e30748931e6a",
      traps: [
        {
          title: "No conclusion line",
          body: "Showing that the L.H.S. becomes 0 is not the end. Write \"L.H.S. = R.H.S., so the function is a solution\": the last mark is for saying it.",
        },
        {
          title: "Stopping at the first derivative",
          body: "A second order equation needs \\(\\dfrac{d^2y}{dx^2}\\) too. For \\(y = 4\\sin 2x\\) in \\(y'' + 4y = 0\\), differentiate twice before substituting.",
        },
        {
          title: "A sign lost in the chain rule",
          body: "\\(\\dfrac{d}{dx}e^{-5x} = -5e^{-5x}\\) and \\(\\dfrac{d^2}{dx^2}e^{-5x} = 25e^{-5x}\\). Dropping the minus in the first derivative makes the check fail.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmde-count",
      name: "Counting arbitrary constants",
      intuition:
        "Each time you integrate you pick up one constant, so an equation of order n has n of them in its general solution. A particular solution is one member of that family: its constants have been given fixed values, so none is left.",
      definition:
        "- **General solution** (primitive): the solution which contains arbitrary constants.\n" +
        "- **Particular solution**: the solution free from arbitrary constants, got from the general solution by giving particular values to the constants.\n" +
        "- The general solution of an equation of order n has **n** arbitrary constants.\n" +
        "- A particular solution has **0** arbitrary constants, whatever the order.",
      formula: {
        label: "Arbitrary constants",
        latex: "\\text{order } n: \\quad \\text{general solution} \\to n \\text{ constants}, \\quad \\text{particular solution} \\to 0",
      },
      authoredExample: {
        prompt:
          "\\(y = a\\sin(x + b)\\) is the general solution of \\(\\dfrac{d^2y}{dx^2} + y = 0\\). How many arbitrary constants does it have, and how many does the solution \\(y = 2\\sin\\left(x + \\dfrac{\\pi}{4}\\right)\\) have?",
        steps: [
          "The equation is of order 2, and the general solution has the two constants a and b.",
          "Putting \\(a = 2\\) and \\(b = \\dfrac{\\pi}{4}\\) gives one particular member of the family.",
          "That particular solution contains no arbitrary constant.",
        ],
        answer: "General solution: 2; particular solution: 0",
      },
      selfCheckExample: {
        prompt:
          "\\(y = C_1x^2 + C_2x + C_3\\) is the general solution of \\(\\dfrac{d^3y}{dx^3} = 0\\). How many arbitrary constants does it have, and does that match the order?",
        steps: ["Count the constants \\(C_1, C_2, C_3\\). The equation is of third order."],
        answer: "3 constants, matching order 3",
      },
      practiceSet: [
        { prompt: "How many arbitrary constants are there in a particular solution of a second order differential equation?", answer: "0" },
        { prompt: "\\(y = 2\\sin x + 3\\cos x\\) is a solution of \\(\\dfrac{d^2y}{dx^2} + y = 0\\). Is it general or particular, and how many arbitrary constants does it have?", answer: "Particular, with 0 arbitrary constants" },
        { prompt: "The general solution of \\(\\dfrac{dy}{dx} = 2x\\) is \\(y = x^2 + C\\). Find the particular solution with \\(y = 7\\) when \\(x = 2\\).", answer: "\\(y = x^2 + 3\\)" },
      ],
      pyqExampleId: "e4119453-f7ee-432e-97ed-8982df41d812",
      traps: [
        {
          title: "Giving the order for a particular solution",
          body: "\"Third order\" tempts the answer 3. That is the count for the GENERAL solution. A particular solution of any order has 0 arbitrary constants.",
        },
        {
          title: "Mixing up general and particular",
          body: "An MCQ on a general solution printing 0 among its options is pulling you towards the particular solution's count. Read which solution the question names.",
        },
      ],
    },
  ],
};
