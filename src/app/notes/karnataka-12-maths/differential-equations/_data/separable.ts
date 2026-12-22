import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_DE_SEPARABLE_NOTE: SubtopicNote = {
  subtopicName: "Variables Separable",
  title: "Variables Separable",
  oneLineDefinition:
    "When dy/dx is a function of x times a function of y, move every y term to the side of dy and every x term to the side of dx, then integrate both sides.",
  whyItMatters:
    "3 questions, all short written answers. 2024 asked for 3 marks the curve through (0, 1) whose equation is dy/dx = y tan x (NCERT Exercise 9.3). Both 2026 papers set a 2-mark general solution at Q26, each one an NCERT example: dy/dx = (1 + y²)/(1 + x²) in March (Example 5) and dy/dx = (x + 1)/(2 − y) in April (Example 4).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamde-separate",
      name: "Separating the variables for a general solution",
      intuition:
        "Think of dy and dx as two ends that can be moved across the equals sign. Once the y's are all with dy and the x's are all with dx, each side is an ordinary integral, and a single constant on one side covers both.",
      definition:
        "- An equation \\(\\dfrac{dy}{dx} = g(x)\\,h(y)\\) is said to be of **variable separable** type.\n" +
        "- If \\(h(y) \\ne 0\\), separate it as \\(\\dfrac{dy}{h(y)} = g(x)\\,dx\\).\n" +
        "- Integrate both sides: \\(\\int \\dfrac{dy}{h(y)} = \\int g(x)\\,dx + C\\).\n" +
        "- Write one arbitrary constant and keep it: that is the general solution.\n" +
        "- Integrals met often here: \\(\\int \\dfrac{dy}{1 + y^2} = \\tan^{-1}y\\), \\(\\int \\dfrac{dy}{y} = \\log|y|\\), \\(\\int \\sec^2 y\\,dy = \\tan y\\), \\(\\int e^{-y}\\,dy = -e^{-y}\\).",
      formula: {
        label: "Variables separable",
        latex: "\\frac{dy}{dx} = g(x)\\,h(y) \\;\\Rightarrow\\; \\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C",
      },
      authoredExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = \\dfrac{3x^2 + 2}{4y}\\) \\((y \\ne 0)\\).",
        steps: [
          "Separating the variables: \\(4y\\,dy = (3x^2 + 2)\\,dx\\).",
          "Integrating both sides: \\(\\int 4y\\,dy = \\int (3x^2 + 2)\\,dx\\).",
          "\\(2y^2 = x^3 + 2x + C\\).",
          "This is the general solution.",
        ],
        answer: "\\(2y^2 = x^3 + 2x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = e^{2x + y}\\).",
        steps: [
          "\\(e^{2x + y} = e^{2x}e^{y}\\), so \\(e^{-y}\\,dy = e^{2x}\\,dx\\).",
          "Integrating: \\(-e^{-y} = \\dfrac{e^{2x}}{2} + C\\).",
        ],
        answer: "\\(-e^{-y} = \\dfrac{e^{2x}}{2} + C\\), or \\(e^{2x} + 2e^{-y} = K\\)",
      },
      practiceSet: [
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = \\dfrac{\\sec^2 x}{\\sec^2 y}\\).", answer: "\\(\\tan y = \\tan x + C\\)" },
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = 2x(1 + y^2)\\).", answer: "\\(\\tan^{-1}y = x^2 + C\\)" },
      ],
      pyqExampleId: "9e9e0b7e-81d0-4b1c-ad98-bfd751124c97",
      traps: [
        {
          title: "Trying to separate a sum",
          body: "\\(\\dfrac{dy}{dx} = x + y\\) cannot be split into a function of x times a function of y. Separation works only for a product or a quotient; a sum like this is a linear equation.",
        },
        {
          title: "Leaving out the constant",
          body: "An answer such as \\(\\tan y = \\tan x\\) is one curve, not the general solution. Without C the answer mark is lost.",
        },
        {
          title: "Integrating a bracket in y wrongly",
          body: "\\(\\int (5 - y)\\,dy = 5y - \\dfrac{y^2}{2}\\). The 5 integrates to 5y, not to 5, and the sign on \\(\\dfrac{y^2}{2}\\) stays minus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamde-curve",
      name: "The curve through a given point",
      intuition:
        "The general solution is a whole family of curves, one for each value of C. A given point picks out just one of them: put the point in, find C, and write that one curve.",
      definition:
        "- **Steps for a 3 mark answer:**\n" +
        "- Separate the variables and integrate to get the general solution with C.\n" +
        "- When both integrals give logs, write the constant as \\(\\log|C|\\), so the logs combine into one equation such as \\(y = C\\,f(x)\\).\n" +
        "- Put the given point (or the given value of y at a value of x) into the general solution and find C.\n" +
        "- Put that C back and write the equation of the curve, with no constant left.",
      formula: {
        label: "Particular solution through a point",
        latex: "H(y) = G(x) + C,\\quad (x_0, y_0) \\text{ on the curve} \\;\\Rightarrow\\; C = H(y_0) - G(x_0)",
      },
      authoredExample: {
        prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} = 2x\\,e^{-y}\\), given that \\(y = \\log 5\\) when \\(x = 2\\).",
        steps: [
          "Separating the variables: \\(e^{y}\\,dy = 2x\\,dx\\).",
          "Integrating: \\(e^{y} = x^2 + C\\).",
          "Put \\(x = 2\\), \\(y = \\log 5\\): \\(e^{\\log 5} = 4 + C\\), so \\(5 = 4 + C\\) and \\(C = 1\\).",
          "The particular solution is \\(e^{y} = x^2 + 1\\), that is \\(y = \\log(x^2 + 1)\\).",
        ],
        answer: "\\(e^{y} = x^2 + 1\\)",
      },
      selfCheckExample: {
        prompt: "Find the equation of the curve through \\((1, 3)\\) whose slope at any point \\((x, y)\\) is \\(\\dfrac{4x}{y}\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = \\dfrac{4x}{y}\\), so \\(y\\,dy = 4x\\,dx\\) and \\(\\dfrac{y^2}{2} = 2x^2 + C\\).",
          "So \\(y^2 = 4x^2 + K\\). At \\((1, 3)\\): \\(9 = 4 + K\\), so \\(K = 5\\).",
        ],
        answer: "\\(y^2 = 4x^2 + 5\\)",
      },
      practiceSet: [
        { prompt: "Find the curve through \\((1, 4)\\) whose differential equation is \\(\\dfrac{dy}{dx} = 3x^2\\).", answer: "\\(y = x^3 + 3\\)" },
        {
          prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} = \\dfrac{y}{x}\\) \\((x, y > 0)\\), given \\(y = 6\\) when \\(x = 2\\).",
          answer: "\\(y = 3x\\)",
          method: "\\(\\log y = \\log x + \\log C\\) gives \\(y = Cx\\), and \\(6 = 2C\\).",
        },
      ],
      pyqExampleId: "a0c1042e-e201-41d5-acdc-e539792531f9",
      traps: [
        {
          title: "Stopping at the general solution",
          body: "A question that names a point wants one curve. An answer that still has C in it misses the last marks, however neat the integration was.",
        },
        {
          title: "Putting the point in too early",
          body: "Substitute the point only after integrating. Putting numbers into the equation before integrating gives a slope at one point, not the curve.",
        },
      ],
    },
  ],
};
