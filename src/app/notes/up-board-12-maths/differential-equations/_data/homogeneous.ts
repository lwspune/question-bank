import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_DE_HOMOGENEOUS_NOTE: SubtopicNote = {
  subtopicName: "Homogeneous Differential Equations",
  title: "Homogeneous Differential Equations",
  oneLineDefinition:
    "dy/dx = F(x, y) is homogeneous when F(λx, λy) = F(x, y); the substitution y = vx then separates the variables.",
  whyItMatters:
    "11 questions: 2 in 2023, 3 in 2024, 2 in 2025 and 4 in 2026. (x − y) dy/dx = x + 2y came three times: as a 2023 MCQ on its type, then to solve in 2024 and 2026. The others: (x − y)dy − (x + y)dx = 0 (2023); (x² + y²)/(2xy) and a particular solution of (x + y)dy + (x − y)dx = 0 (2024); y − x dy/dx = x + y dy/dx (2025); a particular solution of x²dy + ½(xy + y²)dx = 0 and two with cos(y/x) and sin(y/x) (2026). One 2025 question, (x + 2y − 3)/(2x + y − 3), needs a shift of origin first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmde-hom",
      name: "Solving with y = vx",
      intuition:
        "In a homogeneous equation, dy/dx depends only on the ratio y/x. Calling that ratio v, so that y = vx, leaves an equation in v and x alone, which separates.",
      definition:
        "- **Test:** replace x by λx and y by λy in F(x, y). If λ cancels completely, the equation is homogeneous (of degree zero).\n" +
        "- Put \\(y = vx\\), so \\(\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}\\).\n" +
        "- Separate: \\(\\dfrac{dv}{F(1, v) - v} = \\dfrac{dx}{x}\\), integrate, then put \\(v = \\dfrac{y}{x}\\) back.\n" +
        "- If dx/dy is the easier form, put \\(x = vy\\) instead.",
      formula: {
        label: "The substitution",
        latex: "y = vx \\Rightarrow \\frac{dy}{dx} = v + x\\frac{dv}{dx}",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} = \\dfrac{x + y}{x}\\).",
        steps: [
          "\\(y = vx\\): \\(v + x\\dfrac{dv}{dx} = 1 + v\\), so \\(x\\dfrac{dv}{dx} = 1\\).",
          "\\(v = \\log|x| + C\\), and \\(y = vx\\).",
        ],
        answer: "y = x log|x| + Cx",
      },
      selfCheckExample: {
        prompt: "Is \\(\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2}{x + y}\\) homogeneous?",
        steps: ["\\(F(\\lambda x, \\lambda y) = \\lambda F(x, y)\\): one λ is left over."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Solve dy/dx = y/x + tan(y/x).", answer: "sin(y/x) = Cx" },
        { prompt: "Solve dy/dx = y/x + y²/x².", answer: "−x/y = log|x| + C" },
      ],
      pyqExampleId: "4442d925-054a-4d5b-912c-5e983ea28274",
      traps: [
        {
          title: "Forgetting the product rule",
          body: "dy/dx = v + x dv/dx, not dv/dx. The extra v is the term that cancels.",
        },
        {
          title: "v left in the answer",
          body: "The answer must be in x and y. Replace v by y/x at the end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmde-shift",
      name: "Shifting the origin",
      intuition:
        "(a₁x + b₁y + c₁)/(a₂x + b₂y + c₂) is not homogeneous because of the constants. The two lines in it meet at a point; moving the origin there removes the constants.",
      definition:
        "- For \\(\\dfrac{dy}{dx} = \\dfrac{a_1x + b_1y + c_1}{a_2x + b_2y + c_2}\\) with \\(\\dfrac{a_1}{a_2} \\ne \\dfrac{b_1}{b_2}\\), solve \\(a_1h + b_1k + c_1 = 0\\) and \\(a_2h + b_2k + c_2 = 0\\).\n" +
        "- Put \\(x = X + h\\), \\(y = Y + k\\). Then \\(\\dfrac{dY}{dX} = \\dfrac{a_1X + b_1Y}{a_2X + b_2Y}\\), which is homogeneous.\n" +
        "- Solve with \\(Y = vX\\), then put \\(X = x - h\\), \\(Y = y - k\\).\n" +
        "- If \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}\\), the lines are parallel: use \\(v = a_1x + b_1y\\) instead, as on the Variables Separable page.",
      formula: {
        label: "The shift",
        latex: "x = X + h,\\ y = Y + k \\Rightarrow \\frac{dY}{dX} = \\frac{a_1X + b_1Y}{a_2X + b_2Y}",
      },
      authoredExample: {
        prompt: "Find h and k that make \\(\\dfrac{dy}{dx} = \\dfrac{x - y + 1}{x + y - 3}\\) homogeneous.",
        steps: [
          "\\(h - k + 1 = 0\\) and \\(h + k - 3 = 0\\) give \\(h = 1\\), \\(k = 2\\).",
          "With \\(x = X + 1\\), \\(y = Y + 2\\): \\(\\dfrac{dY}{dX} = \\dfrac{X - Y}{X + Y}\\).",
        ],
        answer: "h = 1, k = 2; dY/dX = (X − Y)/(X + Y)",
      },
      selfCheckExample: {
        prompt: "Where do \\(x + 2y - 4 = 0\\) and \\(2x + y - 5 = 0\\) meet?",
        steps: ["Solve the two equations together."],
        answer: "(2, 1)",
      },
      practiceSet: [
        { prompt: "For dy/dx = (x + y + 2)/(x − y), find the shift (h, k).", answer: "(−1, −1)" },
        { prompt: "Which substitution suits dy/dx = (x + y)/(x + y + 1)?", answer: "v = x + y, since the lines are parallel" },
      ],
      pyqExampleId: "fc861f62-9275-4fb2-990b-634984f61879",
      traps: [
        {
          title: "Shifting when the lines are parallel",
          body: "If a₁/a₂ = b₁/b₂ the lines never meet, so there is no h and k. Use v = a₁x + b₁y.",
        },
        {
          title: "Not shifting back",
          body: "The answer is in x and y: replace X by x − h and Y by y − k.",
        },
      ],
    },
  ],
};
