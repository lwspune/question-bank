import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_DE_SOLUTIONS_NOTE: SubtopicNote = {
  subtopicName: "General and Particular Solutions",
  title: "General and Particular Solutions",
  oneLineDefinition:
    "A solution is a function that makes both sides of the equation equal when it and its derivatives are put in; the general solution keeps arbitrary constants and a particular solution has none.",
  whyItMatters:
    "1 question: the 2025 paper's Q26, for 2 marks, asked to verify that y = a sin x + b cos x is a solution of y″ + y = 0. It is NCERT's Example 3 with a and b swapped, so learn the book's examples on this page well.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamde-general",
      name: "General and particular solutions",
      intuition:
        "Solving a differential equation means finding a function, not a number. Integration brings in a constant each time, so the full answer carries arbitrary constants. Fix them with given values and you get one particular curve.",
      definition:
        "- A **solution** of a differential equation is a function that, with its derivatives, makes the left side equal to the right side.\n" +
        "- The **general solution** (primitive) contains arbitrary constants. For an equation of order n it has n arbitrary constants.\n" +
        "- A **particular solution** is free from arbitrary constants: they have been given particular values.\n" +
        "- The graph of a solution \\(y = \\phi(x)\\) is called a solution curve or integral curve.",
      formula: {
        label: "Arbitrary constants",
        latex: "\\text{order } n \\;\\Rightarrow\\; n \\text{ arbitrary constants in the general solution, none in a particular solution}",
      },
      authoredExample: {
        prompt: "The general solution of \\(\\dfrac{dy}{dx} = 6x\\) is \\(y = 3x^2 + C\\). Find the particular solution with \\(y = 5\\) when \\(x = 1\\).",
        steps: [
          "Put \\(x = 1\\), \\(y = 5\\) in \\(y = 3x^2 + C\\): \\(5 = 3 + C\\).",
          "So \\(C = 2\\).",
          "The particular solution is \\(y = 3x^2 + 2\\).",
        ],
        answer: "\\(y = 3x^2 + 2\\)",
      },
      selfCheckExample: {
        prompt: "How many arbitrary constants are there in the general solution of a third order differential equation, and how many in a particular solution of it?",
        steps: ["The general solution of an order n equation has n constants; a particular solution has none."],
        answer: "3 in the general solution, 0 in a particular solution",
      },
      practiceSet: [
        { prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} = 4x^3\\) with \\(y = 2\\) when \\(x = 0\\).", answer: "\\(y = x^4 + 2\\)" },
        {
          prompt: "Is \\(y = e^{x} + 7\\) a general or a particular solution of \\(\\dfrac{dy}{dx} = e^{x}\\)?",
          answer: "A particular solution",
          method: "It has no arbitrary constant: 7 is a fixed value of C.",
        },
      ],
      traps: [
        {
          title: "Calling a solution with fixed numbers general",
          body: "\\(y = 4\\sin 2x\\) has no arbitrary constant, so it is a particular solution. The general solution keeps letters such as C, or a and b.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamde-verify",
      name: "Verifying that a function is a solution",
      intuition:
        "To check a key in a lock you turn it. To check a solution you differentiate it as many times as the equation needs, put everything into the left side, and watch it become the right side.",
      definition:
        "- **Steps for a 2 mark answer:**\n" +
        "- Differentiate the given function as many times as the order of the equation.\n" +
        "- Put y and its derivatives into the left side of the equation.\n" +
        "- Simplify until it equals the right side, and end with a line such as \"so the function is a solution\".\n" +
        "- Often the second derivative works out to a multiple of y itself; spot that and substitute, as it shortens the work.",
      formula: {
        label: "Checking a solution",
        latex: "y = \\phi(x) \\text{ is a solution when the LHS, with } \\phi, \\phi', \\phi'' \\text{ put in, equals the RHS}",
      },
      authoredExample: {
        prompt: "Verify that \\(y = 3e^{2x} - e^{-x}\\) is a solution of \\(\\dfrac{d^2y}{dx^2} - \\dfrac{dy}{dx} - 2y = 0\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = 6e^{2x} + e^{-x}\\).",
          "\\(\\dfrac{d^2y}{dx^2} = 12e^{2x} - e^{-x}\\).",
          "LHS \\(= (12e^{2x} - e^{-x}) - (6e^{2x} + e^{-x}) - 2(3e^{2x} - e^{-x})\\).",
          "\\(= (12 - 6 - 6)e^{2x} + (-1 - 1 + 2)e^{-x} = 0\\) = RHS.",
          "So the function is a solution.",
        ],
        answer: "LHS = 0 = RHS, so it is a solution",
      },
      selfCheckExample: {
        prompt: "Verify that \\(y = x^3 + 4\\) is a solution of \\(x\\dfrac{dy}{dx} - 3y + 12 = 0\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = 3x^2\\).",
          "LHS \\(= x(3x^2) - 3(x^3 + 4) + 12 = 3x^3 - 3x^3 - 12 + 12 = 0\\).",
        ],
        answer: "LHS = 0 = RHS, so it is a solution",
      },
      practiceSet: [
        { prompt: "Is \\(y = e^{5x}\\) a solution of \\(\\dfrac{dy}{dx} - 5y = 0\\)?", answer: "Yes: \\(5e^{5x} - 5e^{5x} = 0\\)" },
        {
          prompt: "Is \\(y = x^2\\) a solution of \\(x\\dfrac{dy}{dx} - y = 0\\)?",
          answer: "No: \\(x(2x) - x^2 = x^2\\), which is not 0",
        },
      ],
      pyqExampleId: "c0f35139-1631-432d-80fc-9baa590acd92",
      traps: [
        {
          title: "Differentiating too few times",
          body: "A second order equation needs \\(\\dfrac{d^2y}{dx^2}\\). Stopping at \\(\\dfrac{dy}{dx}\\) leaves nothing to put in the main term.",
        },
        {
          title: "Losing the minus sign of the cosine's derivative",
          body: "\\(\\dfrac{d}{dx}\\cos 2x = -2\\sin 2x\\). Dropping the minus makes the two sides fail to match, and a student then wrongly decides the function is not a solution.",
        },
        {
          title: "Not writing the conclusion",
          body: "The derivatives alone are half the answer. Put them into the left side, show it equals the right side, and say in words that the function is a solution.",
        },
      ],
    },
  ],
};
