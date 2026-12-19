import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CK_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of a Chemical Reaction",
  title: "Rate of a Reaction and How to Write It",
  oneLineDefinition:
    "The rate of a reaction is the change in concentration of a reactant or product per unit time, divided by its coefficient in the balanced equation, so every reactant and product gives the same rate.",
  whyItMatters:
    "3 questions, all MCQs: one from 2023 and two from 2026. They ask the rate expressions for 2A + B → C (2023), how −d[A]/dt relates to −d[B]/dt for aA + bB (2026), and which of four reactions is not first order (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcck-expression",
      name: "Writing the rate of a reaction",
      intuition:
        "In N₂ + 3H₂ → 2NH₃, hydrogen is used three times as fast as nitrogen and ammonia forms twice as fast. Dividing each rate of change by its coefficient gives one number that describes the whole reaction.",
      definition:
        "- **Rate of reaction:** the change in concentration of a reactant or product in unit time. Unit mol L⁻¹ s⁻¹.\n" +
        "- Reactants carry a minus sign (their concentration falls); products a plus sign.\n" +
        "- For \\(aA + bB \\rightarrow cC + dD\\): rate \\(= -\\dfrac{1}{a}\\dfrac{d[A]}{dt} = -\\dfrac{1}{b}\\dfrac{d[B]}{dt} = +\\dfrac{1}{c}\\dfrac{d[C]}{dt} = +\\dfrac{1}{d}\\dfrac{d[D]}{dt}\\).\n" +
        "- **Average rate** = Δ[R] ÷ Δt over an interval; **instantaneous rate** = the slope of the concentration-time curve at one moment.",
      formula: {
        label: "Rate for aA + bB → cC",
        latex: "\\text{Rate} = -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt}",
      },
      authoredExample: {
        prompt: "For \\(\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3\\), ammonia forms at 0.04 mol L⁻¹ s⁻¹. Find the rate of reaction and the rate at which H₂ is used up.",
        steps: [
          "Rate \\(= \\dfrac{1}{2}\\dfrac{d[\\text{NH}_3]}{dt} = \\dfrac{0.04}{2} = 0.02\\) mol L⁻¹ s⁻¹.",
          "\\(-\\dfrac{1}{3}\\dfrac{d[\\text{H}_2]}{dt} = 0.02\\), so \\(-\\dfrac{d[\\text{H}_2]}{dt} = 0.06\\) mol L⁻¹ s⁻¹.",
        ],
        answer: "Rate 0.02 mol L⁻¹ s⁻¹; H₂ used at 0.06 mol L⁻¹ s⁻¹",
      },
      selfCheckExample: {
        prompt: "For \\(2\\text{N}_2\\text{O}_5 \\rightarrow 4\\text{NO}_2 + \\text{O}_2\\), write the rate in terms of O₂ and of NO₂.",
        steps: ["Divide by each coefficient, plus sign for products."],
        answer: "Rate = +d[O₂]/dt = +(1/4) d[NO₂]/dt",
      },
      practiceSet: [
        { prompt: "What is the unit of the rate of a reaction?", answer: "mol L⁻¹ s⁻¹" },
        { prompt: "Why does a reactant's rate of change carry a minus sign?", answer: "Its concentration falls with time, and the rate must be positive" },
      ],
      pyqExampleId: "15b54ff3-144a-4402-af56-ed05a24ea5c0",
      traps: [
        {
          title: "Multiplying by the coefficient",
          body: "DIVIDE each rate of change by its coefficient. For 2A, the rate is −½ d[A]/dt, not −2 d[A]/dt.",
        },
        {
          title: "Only one expression is right",
          body: "Once divided by their coefficients, ALL the expressions give the same rate. 'All of these' is often the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcck-familiar-orders",
      name: "Orders of reactions the board repeats",
      intuition:
        "A handful of reactions appear again and again in MCQs. Knowing their orders by heart saves a minute each time.",
      definition:
        "- **Order** = the sum of the powers of the concentrations in the experimental rate law.\n" +
        "- **Alkaline hydrolysis (saponification) of an ester** depends on both the ester and OH⁻: second order.\n" +
        "- **Acid hydrolysis of an ester** has water in large excess: pseudo first order.",
      table: {
        columns: ["Reaction", "Order"],
        rows: [
          { cells: ["Ethyl acetate + NaOH (saponification)", "Second"] },
          { cells: ["Ethyl acetate + water with H⁺", "Pseudo first"] },
          { cells: ["Decomposition of N₂O₅", "First"] },
          { cells: ["Decomposition of H₂O₂", "First"] },
          { cells: ["Radioactive decay", "First"] },
          { cells: ["Inversion of cane sugar", "Pseudo first"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the order of the decomposition of N₂O₅?", answer: "First order" },
        { prompt: "Why is the acid hydrolysis of an ester only pseudo first order?", answer: "Water is in such excess that its concentration stays almost constant" },
      ],
      pyqExampleId: "dc219419-40fe-490f-81b9-6a7672bfa469",
      traps: [
        {
          title: "Every ester hydrolysis is first order",
          body: "With DILUTE ACID it is pseudo first order; with NaOH it is SECOND order, as both reactants are used up at comparable rates.",
        },
      ],
    },
  ],
};
