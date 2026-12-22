import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CK_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of a Chemical Reaction",
  title: "How Fast a Reaction Goes: Rate and Its Units",
  oneLineDefinition:
    "The rate of a reaction is how much the concentration of a reactant or product changes in unit time: mol L⁻¹ s⁻¹ in solution, and atm s⁻¹ when a gas is followed by its partial pressure.",
  whyItMatters:
    "2 questions: a 2026 Exam 2 MCQ on the unit of rate for a gaseous reaction (atm s⁻¹), and a 2024 two-mark answer asking two differences between order and molecularity, which is taught on the next page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacck-rate-expression",
      name: "Writing the rate and choosing its unit",
      intuition:
        "Think of a bucket of water with a hole in it. The water level drops, and how many centimetres it drops each minute tells you how fast it is leaking. A reaction is the same: the reactant's concentration drops and the product's rises, and the change per second is the rate. For a gas, the pressure it exerts goes up or down in step with its concentration, so pressure per second works just as well.",
      definition:
        "- **Rate of reaction:** the change in concentration of a reactant or a product in unit time.\n" +
        "- For \\(\\text{R} \\rightarrow \\text{P}\\): rate \\(= -\\dfrac{\\Delta[\\text{R}]}{\\Delta t} = +\\dfrac{\\Delta[\\text{P}]}{\\Delta t}\\). The reactant term carries a minus sign because [R] falls, and a rate is never negative.\n" +
        "- With coefficients, divide each term by its coefficient so every species gives the same rate: for \\(\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3\\), rate \\(= -\\dfrac{\\Delta[\\text{N}_2]}{\\Delta t} = -\\dfrac{1}{3}\\dfrac{\\Delta[\\text{H}_2]}{\\Delta t} = \\dfrac{1}{2}\\dfrac{\\Delta[\\text{NH}_3]}{\\Delta t}\\).\n" +
        "- **Average rate** is taken over an interval of time. **Instantaneous rate** is the rate at one moment: the slope of the tangent to the concentration against time curve at that moment.\n" +
        "- **Units:** concentration per unit time, so mol L⁻¹ s⁻¹ (or mol L⁻¹ min⁻¹ if time is in minutes).\n" +
        "- **Gaseous reactions:** at constant temperature the concentration of a gas is proportional to its partial pressure, so the rate can be written as change in partial pressure per unit time. The unit is then **atm s⁻¹**.",
      formula: {
        label: "Rate for R → P, by concentration or by partial pressure",
        latex: "\\text{rate} = -\\frac{\\Delta[\\text{R}]}{\\Delta t} = \\frac{\\Delta[\\text{P}]}{\\Delta t}, \\qquad \\text{rate}_{\\text{gas}} = -\\frac{\\Delta p_{\\text{R}}}{\\Delta t}",
        symbols: [
          { symbol: "\\([\\text{R}]\\)", meaning: "concentration of the reactant, mol L⁻¹" },
          { symbol: "\\(p_{\\text{R}}\\)", meaning: "partial pressure of a gaseous reactant, atm" },
          { symbol: "\\(\\Delta t\\)", meaning: "time interval, s" },
        ],
      },
      authoredExample: {
        prompt:
          "For the gas reaction \\(2\\text{NOCl}(g) \\rightarrow 2\\text{NO}(g) + \\text{Cl}_2(g)\\), the partial pressure of NOCl falls from 0.90 atm to 0.62 atm in 70 s. Find the rate of disappearance of NOCl, the rate of the reaction and the rate of formation of Cl₂.",
        steps: [
          "Given: \\(\\Delta p_{\\text{NOCl}} = 0.62 - 0.90 = -0.28\\) atm, \\(\\Delta t = 70\\) s.",
          "Rate of disappearance of NOCl \\(= -\\dfrac{\\Delta p_{\\text{NOCl}}}{\\Delta t} = \\dfrac{0.28}{70} = 4.0 \\times 10^{-3}\\) atm s⁻¹.",
          "Rate of reaction \\(= -\\dfrac{1}{2}\\dfrac{\\Delta p_{\\text{NOCl}}}{\\Delta t} = \\dfrac{4.0 \\times 10^{-3}}{2} = 2.0 \\times 10^{-3}\\) atm s⁻¹.",
          "Cl₂ has coefficient 1, so its rate of formation equals the rate of reaction: \\(2.0 \\times 10^{-3}\\) atm s⁻¹.",
        ],
        answer: "NOCl disappears at 4.0 × 10⁻³ atm s⁻¹; the rate of reaction and the rate of formation of Cl₂ are both 2.0 × 10⁻³ atm s⁻¹",
      },
      selfCheckExample: {
        prompt: "Write the rate of the reaction \\(\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3\\) in terms of H₂ and of NH₃.",
        steps: ["Reactant with a minus sign, each term divided by its coefficient."],
        answer: "Rate = −(1/3) d[H₂]/dt = +(1/2) d[NH₃]/dt",
      },
      practiceSet: [
        { prompt: "Concentration is measured in mol L⁻¹ and time in minutes. What is the unit of rate?", answer: "mol L⁻¹ min⁻¹" },
        { prompt: "In \\(3\\text{O}_2 \\rightarrow 2\\text{O}_3\\), ozone forms at \\(6.0 \\times 10^{-4}\\) mol L⁻¹ s⁻¹. How fast does O₂ disappear?", answer: "Rate \\(= \\tfrac{1}{2}(6.0 \\times 10^{-4}) = 3.0 \\times 10^{-4}\\); O₂ disappears at \\(3 \\times 3.0 \\times 10^{-4} = 9.0 \\times 10^{-4}\\) mol L⁻¹ s⁻¹" },
        { prompt: "How is the instantaneous rate read from a graph of concentration against time?", answer: "As the slope of the tangent drawn to the curve at that moment" },
      ],
      pyqExampleId: "b6179a2d-0354-4fd7-846a-8dab910dd94f",
      traps: [
        {
          title: "A volume or a mole in the gas unit",
          body: "For a gas followed by its partial pressure, rate is pressure per time: atm s⁻¹. Options such as L atm s⁻¹, atm mol⁻¹ s⁻¹ or mol s⁻¹ look scientific but are not a pressure divided by a time.",
        },
        {
          title: "Forgetting the coefficient",
          body: "The rate of disappearance of one species is not the rate of the reaction when its coefficient is more than 1. Divide by the coefficient, or two students will get two different 'rates' for one reaction.",
        },
        {
          title: "A negative rate",
          body: "\\(\\Delta[\\text{R}]\\) is negative, so put a minus sign in front of it. Writing the rate as a negative number loses the mark.",
        },
      ],
    },
  ],
};
