import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CK_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of a Chemical Reaction",
  title: "Rate of a Chemical Reaction and Its Unit",
  oneLineDefinition:
    "The rate of a reaction is the change in concentration of a reactant or product per unit time, in mol L⁻¹ s⁻¹.",
  whyItMatters:
    "2 questions, both from 2024: the definition of the rate of a chemical reaction (a written answer) and a true or false on its unit, mol L⁻¹ s⁻¹.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcck-definition",
      name: "What the rate of a reaction means",
      intuition:
        "Watch a reaction in a flask: the reactant is used up and the product builds up. How quickly the concentration changes each second is the rate. Fast reactions like ionic ones finish in a blink; rusting takes months.",
      definition:
        "- **Rate of reaction:** the change in concentration of a reactant or product in unit time.\n" +
        "- For \\(\\text{R} \\rightarrow \\text{P}\\): rate \\(= -\\dfrac{\\Delta[\\text{R}]}{\\Delta t} = +\\dfrac{\\Delta[\\text{P}]}{\\Delta t}\\). The minus sign makes the rate positive, because [R] falls.\n" +
        "- When the equation has coefficients, divide by them: for \\(2\\text{A} \\rightarrow \\text{B}\\), rate \\(= -\\dfrac{1}{2}\\dfrac{\\Delta[\\text{A}]}{\\Delta t} = \\dfrac{\\Delta[\\text{B}]}{\\Delta t}\\).\n" +
        "- **Average rate** is over a time interval; **instantaneous rate** is at one moment, the slope of the tangent to the concentration-time curve.\n" +
        "- **Unit:** mol L⁻¹ s⁻¹. For gases, with pressure in atm, atm s⁻¹.",
      formula: {
        label: "Average rate for R → P",
        latex: "r_{av} = -\\frac{\\Delta[\\text{R}]}{\\Delta t} = \\frac{\\Delta[\\text{P}]}{\\Delta t}",
      },
      authoredExample: {
        prompt:
          "In the reaction \\(2\\text{A} \\rightarrow \\text{B}\\), the concentration of A falls from 0.50 mol L⁻¹ to 0.38 mol L⁻¹ in 40 s. Find the rate of disappearance of A and the average rate of the reaction.",
        steps: [
          "Given: \\(\\Delta[\\text{A}] = 0.38 - 0.50 = -0.12\\) mol L⁻¹, \\(\\Delta t = 40\\) s.",
          "Rate of disappearance of A \\(= -\\dfrac{\\Delta[\\text{A}]}{\\Delta t} = \\dfrac{0.12}{40} = 3.0 \\times 10^{-3}\\) mol L⁻¹ s⁻¹.",
          "Rate of reaction \\(= -\\dfrac{1}{2}\\dfrac{\\Delta[\\text{A}]}{\\Delta t} = \\dfrac{3.0 \\times 10^{-3}}{2} = 1.5 \\times 10^{-3}\\) mol L⁻¹ s⁻¹.",
        ],
        answer: "A disappears at 3.0 × 10⁻³ mol L⁻¹ s⁻¹; the rate of reaction is 1.5 × 10⁻³ mol L⁻¹ s⁻¹",
      },
      selfCheckExample: {
        prompt: "Write the rate of the reaction \\(2\\text{HI} \\rightarrow \\text{H}_2 + \\text{I}_2\\) in terms of HI and of I₂.",
        steps: ["Reactant with a minus sign, each term divided by its coefficient."],
        answer: "Rate = −½ d[HI]/dt = +d[I₂]/dt",
      },
      practiceSet: [
        { prompt: "What is the difference between average rate and instantaneous rate?", answer: "Average rate is taken over a time interval; instantaneous rate is at one moment, the slope of the tangent to the curve" },
        { prompt: "What is the unit of rate for a gas reaction followed by its pressure in atm?", answer: "atm s⁻¹" },
      ],
      pyqExampleId: "052e8f87-9e14-476d-b850-d32fc89f51d6",
      traps: [
        {
          title: "Rate written with a negative value",
          body: "Rate is always positive. Put a minus sign before \\(\\Delta[\\text{R}]\\) for a reactant, because its concentration falls.",
        },
        {
          title: "A definition with no unit",
          body: "A 2-mark definition of rate wants the unit too: mol L⁻¹ s⁻¹. Writing the words alone loses the second mark.",
        },
      ],
    },
  ],
};
