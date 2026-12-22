import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_DE_SEPARABLE_NOTE: SubtopicNote = {
  subtopicName: "Variables Separable",
  title: "Variables Separable",
  oneLineDefinition:
    "If dy/dx is a function of x multiplied by a function of y, gather every y term with dy and every x term with dx, then integrate each side once.",
  whyItMatters:
    "2 questions. The 2026 paper's fill in the blank asked the general solution of dy/dx = (1 + y²)/(1 + x²), NCERT's Example 5. The 2023 paper took an exercise from NCERT's Exercise 9.3 word for word as a long answer: Rs 1,000 in a bank where the principal grows continuously at 5% a year, and its worth after 10 years.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmde-separate",
      name: "Separate, then integrate both sides",
      intuition:
        "Think of dy and dx as pieces you are allowed to move across the equals sign. When each side holds only one letter, each side is an integral you already know, and a single constant C covers both.",
      definition:
        "- \\(\\dfrac{dy}{dx} = g(x)\\,h(y)\\) is said to be in **variable separable** form.\n" +
        "- If \\(h(y) \\ne 0\\), write \\(\\dfrac{dy}{h(y)} = g(x)\\,dx\\).\n" +
        "- Integrate: \\(\\int \\dfrac{dy}{h(y)} = \\int g(x)\\,dx + C\\). Keep C: it makes the answer the general solution.\n" +
        "- Standard results used here: \\(\\int \\dfrac{dy}{a^2 + y^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{y}{a}\\), \\(\\int \\dfrac{dy}{\\sqrt{a^2 - y^2}} = \\sin^{-1}\\dfrac{y}{a}\\), \\(\\int \\dfrac{dy}{y} = \\log|y|\\).",
      formula: {
        label: "Variables separable",
        latex: "\\frac{dy}{dx} = g(x)\\,h(y) \\;\\Rightarrow\\; \\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C",
      },
      authoredExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = e^{2x}\\sec y\\).",
        steps: [
          "Here \\(g(x) = e^{2x}\\) and \\(h(y) = \\sec y\\), so \\(\\dfrac{1}{h(y)} = \\cos y\\).",
          "Separating: \\(\\cos y\\,dy = e^{2x}\\,dx\\).",
          "Integrating both sides: \\(\\sin y = \\dfrac{e^{2x}}{2} + C\\).",
          "This is the general solution.",
        ],
        answer: "\\(\\sin y = \\dfrac{1}{2}e^{2x} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = \\dfrac{1 + y}{x}\\) \\((x > 0,\\ y > -1)\\).",
        steps: [
          "\\(\\dfrac{dy}{1 + y} = \\dfrac{dx}{x}\\).",
          "\\(\\log(1 + y) = \\log x + \\log C\\).",
        ],
        answer: "\\(1 + y = Cx\\)",
      },
      practiceSet: [
        {
          prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = \\sqrt{4 - y^2}\\) \\((-2 < y < 2)\\).",
          answer: "\\(\\sin^{-1}\\dfrac{y}{2} = x + C\\)",
        },
        {
          prompt: "Fill in the blank: the general solution of \\(\\dfrac{dy}{dx} = \\dfrac{x^2}{y^3}\\) is ________.",
          answer: "\\(\\dfrac{y^4}{4} = \\dfrac{x^3}{3} + C\\), that is \\(3y^4 = 4x^3 + K\\)",
        },
      ],
      pyqExampleId: "8b8edba3-5f10-4a8c-8dbd-405bb454456d",
      traps: [
        {
          title: "No C in a fill in the blank",
          body: "A blank that asks for the general solution needs the constant. \\(\\sin y = \\dfrac{1}{2}e^{2x}\\) without C is one curve, not the general solution.",
        },
        {
          title: "A y left on the x side",
          body: "Before integrating, check each side: only y and dy on one, only x and dx on the other. A stray y beside dx cannot be integrated with respect to x.",
        },
        {
          title: "Losing the 1/a with an inverse tangent",
          body: "\\(\\int \\dfrac{dy}{9 + y^2} = \\dfrac{1}{3}\\tan^{-1}\\dfrac{y}{3}\\). Both the \\(\\dfrac{1}{3}\\) outside and the \\(\\dfrac{y}{3}\\) inside are needed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmde-growth",
      name: "Continuous growth: dP/dt = kP",
      intuition:
        "When money grows continuously at r% a year, at every instant it is growing at r hundredths of whatever is there at that instant. More money means faster growth, and that is what dP/dt = kP says. Separating gives an exponential.",
      definition:
        "- Let P be the principal at time t (in years). Growing continuously at r% a year means \\(\\dfrac{dP}{dt} = \\dfrac{r}{100}P\\).\n" +
        "- Separate: \\(\\dfrac{dP}{P} = \\dfrac{r}{100}\\,dt\\), so \\(\\log P = \\dfrac{rt}{100} + C\\).\n" +
        "- At \\(t = 0\\), \\(P = P_0\\), the amount deposited, so \\(P = P_0e^{rt/100}\\).\n" +
        "- The same equation describes any quantity growing at a rate proportional to itself, such as a bacteria count.\n" +
        "- The paper prints the value of e to the power needed, so the last step is one multiplication.",
      formula: {
        label: "Continuous growth",
        latex: "\\frac{dP}{dt} = \\frac{r}{100}P \\;\\Rightarrow\\; P = P_0\\,e^{rt/100}",
        symbols: [
          { symbol: "\\(P_0\\)", meaning: "amount at the start, t = 0" },
          { symbol: "\\(r\\)", meaning: "rate per cent per year" },
          { symbol: "\\(t\\)", meaning: "time in years" },
        ],
      },
      authoredExample: {
        prompt:
          "In a bank, principal increases continuously at 8% per year. Rs 2,500 is deposited. Find its worth after 5 years \\((e^{0.4} = 1.492)\\).",
        steps: [
          "Let P be the principal at time t. Then \\(\\dfrac{dP}{dt} = \\dfrac{8}{100}P = 0.08P\\).",
          "Separating: \\(\\dfrac{dP}{P} = 0.08\\,dt\\), so \\(\\log P = 0.08t + C\\).",
          "At \\(t = 0\\), \\(P = 2500\\), so \\(P = 2500e^{0.08t}\\).",
          "At \\(t = 5\\): \\(P = 2500e^{0.4} = 2500 \\times 1.492 = 3730\\).",
        ],
        answer: "Rs 3,730",
      },
      selfCheckExample: {
        prompt: "Write the amount after t years when Rs 800 is deposited and grows continuously at 6% a year.",
        steps: ["\\(\\dfrac{dP}{dt} = 0.06P\\) and \\(P_0 = 800\\)."],
        answer: "\\(P = 800e^{0.06t}\\)",
      },
      practiceSet: [
        {
          prompt: "Rs 4,000 grows continuously at 6% a year. Find its worth after 5 years \\((e^{0.3} = 1.350)\\).",
          answer: "\\(4000e^{0.3} = 4000 \\times 1.350 =\\) Rs 5,400",
        },
        {
          prompt: "A bacteria count N grows so that \\(\\dfrac{dN}{dt} = 0.2N\\), with N = 600 at t = 0. Write N after t hours.",
          answer: "\\(N = 600e^{0.2t}\\)",
        },
      ],
      pyqExampleId: "d2dd3f34-bb17-4a45-970f-bc4f475c6227",
      traps: [
        {
          title: "Using the percent as it stands",
          body: "At 8% a year the constant is \\(\\dfrac{8}{100} = 0.08\\), not 8. Writing \\(e^{8t}\\) makes the answer absurdly large.",
        },
        {
          title: "Reaching for simple interest",
          body: "Continuous growth is not \\(P_0\\left(1 + \\dfrac{rt}{100}\\right)\\). The question is a differential equation: set up \\(\\dfrac{dP}{dt}\\), separate and integrate.",
        },
        {
          title: "Skipping the set-up lines",
          body: "Writing only the final multiplication loses the working the long answer is for. Show the equation, the separation, the integration and how C was found from the deposit.",
        },
      ],
    },
  ],
};
