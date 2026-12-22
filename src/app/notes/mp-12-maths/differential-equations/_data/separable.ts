import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_DE_SEPARABLE_NOTE: SubtopicNote = {
  subtopicName: "Variables Separable",
  title: "Variables Separable",
  oneLineDefinition:
    "When dy/dx can be written as a function of x times a function of y, put every y with dy on one side and every x with dx on the other, then integrate both sides.",
  whyItMatters:
    "4 questions, all written answers, one every year. dy/dx = (1 + y²)/(1 + x²), NCERT's Example 5, was set twice, as a 3-mark OR in 2023 and a 2-mark question in 2026. 2025 asked dy/dx = −4xy² for 2 marks, and 2024 asked for 3 marks the curve through (1, 1) whose equation is x dy = (2x² + 1) dx, NCERT's Example 7.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmde-split",
      name: "Separating and integrating",
      intuition:
        "Treat dy and dx like two ends of a fraction you may move. Once every y is with dy and every x is with dx, each side is an ordinary integral, and one constant on the right covers both.",
      definition:
        "- The equation \\(\\dfrac{dy}{dx} = g(x)\\,h(y)\\) is of **variable separable** type.\n" +
        "- If \\(h(y) \\ne 0\\), separate: \\(\\dfrac{dy}{h(y)} = g(x)\\,dx\\).\n" +
        "- Integrate both sides: \\(H(y) = G(x) + C\\), where H and G are antiderivatives of \\(\\dfrac{1}{h(y)}\\) and \\(g(x)\\).\n" +
        "- Write one arbitrary constant only, and keep it in the answer: it is the general solution.\n" +
        "- Integrals met here: \\(\\int \\dfrac{dy}{y^2} = -\\dfrac{1}{y}\\), \\(\\int \\dfrac{dy}{1 + y^2} = \\tan^{-1}y\\), \\(\\int \\dfrac{dy}{y} = \\log|y|\\), \\(\\int e^{y}\\,dy = e^{y}\\).",
      formula: {
        label: "Variables separable",
        latex: "\\frac{dy}{dx} = g(x)\\,h(y) \\;\\Rightarrow\\; \\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C",
      },
      authoredExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = 3x^2e^{-y}\\).",
        steps: [
          "Here \\(g(x) = 3x^2\\) and \\(h(y) = e^{-y}\\).",
          "Separating the variables: \\(e^{y}\\,dy = 3x^2\\,dx\\).",
          "Integrating both sides: \\(\\int e^{y}\\,dy = \\int 3x^2\\,dx\\).",
          "\\(e^{y} = x^3 + C\\), which is the general solution.",
        ],
        answer: "\\(e^{y} = x^3 + C\\), that is \\(y = \\log(x^3 + C)\\)",
      },
      selfCheckExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = \\dfrac{\\cos x}{y}\\).",
        steps: [
          "\\(y\\,dy = \\cos x\\,dx\\).",
          "\\(\\dfrac{y^2}{2} = \\sin x + C\\).",
        ],
        answer: "\\(y^2 = 2\\sin x + K\\)",
      },
      practiceSet: [
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = 6xy^2\\).", answer: "\\(y = -\\dfrac{1}{3x^2 + C}\\)" },
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = \\dfrac{2x + 3}{2y}\\).", answer: "\\(y^2 = x^2 + 3x + C\\)" },
      ],
      pyqExampleId: "83e062eb-b9ae-4514-81fc-bf5e3c867716",
      traps: [
        {
          title: "The minus sign from the integral of 1/y²",
          body: "\\(\\int \\dfrac{dy}{y^2} = -\\dfrac{1}{y}\\), not \\(\\dfrac{1}{y}\\) and not \\(\\log y^2\\). So \\(\\dfrac{dy}{y^2} = 8x\\,dx\\) gives \\(-\\dfrac{1}{y} = 4x^2 + C\\).",
        },
        {
          title: "A constant on each side",
          body: "Writing \\(+C_1\\) on the left and \\(+C_2\\) on the right is not wrong, but join them into one C at once. A general solution of a first order equation has one constant.",
        },
        {
          title: "Dropping the 1/a in an inverse tangent",
          body: "\\(\\int \\dfrac{dy}{4 + y^2} = \\dfrac{1}{2}\\tan^{-1}\\dfrac{y}{2}\\). The factor \\(\\dfrac{1}{2}\\) in front and the \\(\\dfrac{y}{2}\\) inside are both needed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmde-curve",
      name: "The curve through a given point",
      intuition:
        "Solving the equation gives a whole family of curves, one for each C. The given point picks one member: put its x and y in after integrating, find C, and write the curve with that C.",
      definition:
        "- Solve the equation completely first, with its constant C.\n" +
        "- Then put the given point \\((x_0, y_0)\\) into the general solution and find C.\n" +
        "- Put that value of C back. The result is a **particular solution**: the equation of the required curve.\n" +
        "- A fraction such as \\(\\dfrac{ax^2 + b}{x}\\) splits as \\(ax + \\dfrac{b}{x}\\) before integrating.",
      formula: {
        label: "Particular solution through a point",
        latex: "H(y) = G(x) + C, \\quad C = H(y_0) - G(x_0)",
      },
      authoredExample: {
        prompt: "Find the equation of the curve through \\((0, 3)\\) whose differential equation is \\(\\dfrac{dy}{dx} = 2xy\\).",
        steps: [
          "Separating the variables: \\(\\dfrac{dy}{y} = 2x\\,dx\\).",
          "Integrating: \\(\\log|y| = x^2 + C_1\\), so \\(y = Ce^{x^2}\\).",
          "At \\((0, 3)\\): \\(3 = Ce^{0} = C\\), so \\(C = 3\\).",
          "The curve is \\(y = 3e^{x^2}\\).",
        ],
        answer: "\\(y = 3e^{x^2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} = 3x^2\\), given that \\(y = 5\\) when \\(x = 1\\).",
        steps: ["\\(y = x^3 + C\\), and \\(5 = 1 + C\\)."],
        answer: "\\(y = x^3 + 4\\)",
      },
      practiceSet: [
        { prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} = e^{x}\\), given that \\(y = 4\\) when \\(x = 0\\).", answer: "\\(y = e^{x} + 3\\)" },
        { prompt: "Find the curve through \\((0, 2)\\) whose differential equation is \\(\\dfrac{dy}{dx} = y\\).", answer: "\\(y = 2e^{x}\\)" },
      ],
      pyqExampleId: "04090d16-aee2-4f05-9f91-84064e19772b",
      traps: [
        {
          title: "Putting the point in too early",
          body: "Substitute the point only after integrating. Putting \\(x = 2\\) into \\(\\dfrac{dy}{dx}\\) gives a slope at one point, not the curve.",
        },
        {
          title: "Splitting the fraction wrongly",
          body: "\\(\\dfrac{3x^2 + 5}{x} = 3x + \\dfrac{5}{x}\\), not \\(3x + 5\\). Each term on top is divided by x.",
        },
        {
          title: "Stopping at C = a number",
          body: "Finding \\(C = 4\\) is not the answer. The question asks for the curve: write the equation with 4 in place of C.",
        },
      ],
    },
  ],
};
