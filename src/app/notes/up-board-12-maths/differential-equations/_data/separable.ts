import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_DE_SEPARABLE_NOTE: SubtopicNote = {
  subtopicName: "Variables Separable",
  title: "Variables Separable",
  oneLineDefinition:
    "If dy/dx = f(x)·g(y), move every y to one side and every x to the other, then integrate both sides.",
  whyItMatters:
    "25 questions, the biggest page of the chapter: 5 in 2023, 9 in 2024, 5 in 2025 and 6 in 2026. dy/dx = (1 + y²)/(1 + x²) came three times (2024 and twice in 2026), its reverse (1 + x²)/(1 + y²) in 2024, and log(dy/dx) = 3x + 4y in 2023 and 2026. Three ask for the curve through a given point, and two in 2025 need a substitution first: (x + y + 1)/(2x + 2y + 3), and (x − y)(dx + dy) = dx − dy with a starting value. In 2026 a proof asked to show that (y² + y + 1)/(x² + x + 1) leads to x + y + 1 = A(1 − x − y − 2xy).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmde-separate",
      name: "Separating the variables",
      intuition:
        "When the right side is a function of x times a function of y, the two variables can be pulled apart. Each side is then an ordinary integral.",
      definition:
        "- Write \\(\\dfrac{dy}{dx} = f(x)\\,g(y)\\) as \\(\\dfrac{dy}{g(y)} = f(x)\\,dx\\).\n" +
        "- Integrate both sides and add one constant.\n" +
        "- Exponentials split: \\(e^{x + y} = e^x e^y\\). A log on the left, \\(\\log\\dfrac{dy}{dx} = h\\), means \\(\\dfrac{dy}{dx} = e^h\\).\n" +
        "- If dy/dx depends on x alone, integrate directly: \\(y = \\int f(x)\\,dx\\).\n" +
        "- Tidy the answer: \\(\\tan^{-1}y - \\tan^{-1}x = C\\) can be rewritten with the tan subtraction formula, and logs can be combined.",
      formula: {
        label: "Separation",
        latex: "\\frac{dy}{dx} = f(x)\\,g(y) \\Rightarrow \\int \\frac{dy}{g(y)} = \\int f(x)\\,dx + C",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} = e^{2x - y}\\).",
        steps: [
          "\\(e^{2x - y} = e^{2x}e^{-y}\\), so \\(e^{y}\\,dy = e^{2x}\\,dx\\).",
          "Integrate: \\(e^{y} = \\tfrac{1}{2}e^{2x} + C\\).",
        ],
        answer: "eʸ = ½e^(2x) + C",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} = \\dfrac{x}{y}\\).",
        steps: ["\\(y\\,dy = x\\,dx\\), so \\(\\tfrac{y^2}{2} = \\tfrac{x^2}{2} + C\\)."],
        answer: "y² − x² = C",
      },
      practiceSet: [
        { prompt: "Solve dy/dx = x(1 + y²).", answer: "tan⁻¹y = x²/2 + C" },
        { prompt: "Solve dy/dx = y tan x.", answer: "y = C sec x" },
      ],
      pyqExampleId: "f4160e96-34d0-40c9-b1d2-2a394403ca07",
      traps: [
        {
          title: "A constant on each side",
          body: "One constant is enough. Two constants on opposite sides combine into one.",
        },
        {
          title: "Splitting e^(x + y) wrongly",
          body: "e^(x + y) = eˣ·eʸ, a product, not eˣ + eʸ.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmde-curve",
      name: "Particular solutions and curves through a point",
      intuition:
        "The general solution is a family of curves. A given point picks out one member: put its coordinates in and find the constant.",
      definition:
        "- Solve the equation in general, with a constant C.\n" +
        "- Substitute the given point \\((x_0, y_0)\\) to find C.\n" +
        "- Write the final curve without C.\n" +
        "- \"The gradient of the tangent at (x, y) is …\" means dy/dx = …: turn the sentence into an equation first.",
      formula: {
        label: "Fixing the constant",
        latex: "y(x_0) = y_0 \\Rightarrow C \\text{ is fixed}",
      },
      authoredExample: {
        prompt: "Find the curve through (0, 1) whose gradient at any point (x, y) is 2xy.",
        steps: [
          "\\(\\dfrac{dy}{y} = 2x\\,dx\\), so \\(\\log y = x^2 + C\\).",
          "At (0, 1): \\(\\log 1 = 0 + C\\), so \\(C = 0\\).",
        ],
        answer: "y = e^(x²)",
      },
      selfCheckExample: {
        prompt: "The general solution \\(y^2 = x^2 + C\\) passes through (1, 2). Find C.",
        steps: ["\\(4 = 1 + C\\)."],
        answer: "C = 3",
      },
      practiceSet: [
        { prompt: "Solve dy/dx = 3x² with y = 2 when x = 0.", answer: "y = x³ + 2" },
        { prompt: "Find the curve through (1, 0) with dy/dx = 1/x (x > 0).", answer: "y = log x" },
      ],
      pyqExampleId: "ea4a2822-7cc2-4168-b5bd-fa64add7b782",
      traps: [
        {
          title: "Using the point too early",
          body: "Put the point in only after integrating. It fixes C; it does not replace x in dy/dx.",
        },
        {
          title: "C left in the answer",
          body: "A particular solution has no arbitrary constant. Substitute the value of C you found.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmde-reduce",
      name: "Reducing to separable form",
      intuition:
        "When x and y appear only as x + y (or x − y), that combination is the natural variable. Putting v = x + y turns the equation into one in v and x, which separates.",
      definition:
        "- If \\(\\dfrac{dy}{dx} = f(ax + by + c)\\), put \\(v = ax + by\\); then \\(\\dfrac{dv}{dx} = a + b\\dfrac{dy}{dx}\\).\n" +
        "- Separate v and x, integrate, and put v back.\n" +
        "- With both \\(dx + dy\\) and \\(dx - dy\\) present, use \\(u = x + y\\) and \\(w = x - y\\): then \\(du = dx + dy\\) and \\(dw = dx - dy\\).",
      formula: {
        label: "The new variable",
        latex: "v = x + y \\Rightarrow \\frac{dv}{dx} = 1 + \\frac{dy}{dx}",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} = (x + y)^2\\).",
        steps: [
          "\\(v = x + y\\): \\(\\dfrac{dv}{dx} = 1 + v^2\\).",
          "\\(\\dfrac{dv}{1 + v^2} = dx\\), so \\(\\tan^{-1}v = x + C\\).",
        ],
        answer: "tan⁻¹(x + y) = x + C",
      },
      selfCheckExample: {
        prompt: "With \\(v = x - y\\), write \\(\\dfrac{dv}{dx}\\) in terms of \\(\\dfrac{dy}{dx}\\).",
        steps: ["Differentiate \\(v = x - y\\)."],
        answer: "dv/dx = 1 − dy/dx",
      },
      practiceSet: [
        { prompt: "Solve dy/dx = cos(x + y).", answer: "tan((x + y)/2) = x + C" },
        { prompt: "Solve dx + dy = (x + y) dx.", answer: "log|x + y| = x + C" },
      ],
      pyqExampleId: "a8c5ea19-7c64-4971-b729-1f638caf4ca9",
      traps: [
        {
          title: "Forgetting the 1",
          body: "With v = x + y, dv/dx = 1 + dy/dx. Writing dv/dx = dy/dx loses a term.",
        },
        {
          title: "Answer left in v",
          body: "Put v = x + y back before writing the final answer.",
        },
      ],
    },
  ],
};
