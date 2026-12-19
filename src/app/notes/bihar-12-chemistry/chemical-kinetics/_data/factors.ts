import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CK_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors Influencing Rate of a Reaction",
  title: "Rate Law, Order and the Factors that Change the Rate",
  oneLineDefinition:
    "The rate depends on concentration, temperature, catalyst, the nature of reactants and surface area; the rate law Rate = k[A]^x[B]^y gives the order x + y and the unit of k.",
  whyItMatters:
    "7 questions, the biggest page of the chapter: one from 2023, four from 2024 and two from 2025. A 2024 long answer asks what the rate of a reaction is and what factors affect it. The MCQs ask the effect of trebling [B] when rate = k[A][B]² (2023), the order from a rate law (2024 and 2025), the unit of k for a second order reaction (2024), what the rate depends on (active mass, 2024) and the order of the hydrolysis of ethyl acetate by NaOH (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcck-factors",
      name: "Factors that affect the rate",
      intuition:
        "Molecules react only when they collide hard enough. Anything that makes collisions more frequent or more energetic, or lowers the energy needed, speeds a reaction up.",
      definition:
        "- **Law of mass action:** the rate is proportional to the product of the **active masses** (molar concentrations) of the reactants.\n" +
        "- **Concentration:** more molecules, more collisions, a faster rate.\n" +
        "- **Temperature:** a 10 K rise roughly doubles the rate (more molecules above the activation energy).\n" +
        "- **Catalyst:** gives a path of lower activation energy; it is not used up.\n" +
        "- **Nature of reactants:** ionic reactions are very fast; reactions that break strong covalent bonds are slower.\n" +
        "- **Surface area:** a powder reacts faster than a lump. **Light:** speeds up photochemical reactions.",
      table: {
        columns: ["Factor", "Change", "Effect on rate"],
        rows: [
          { cells: ["Concentration", "Increase", "Increases"] },
          { cells: ["Temperature", "Rise by 10 K", "About doubles"] },
          { cells: ["Catalyst", "Add", "Increases (lower activation energy)"] },
          { cells: ["Surface area", "Powder the solid", "Increases"] },
          { cells: ["Light", "Shine on a photochemical reaction", "Increases"], noteAmber: "Board 2024 asked the factors with the rate, 5 marks." },
        ],
      },
      practiceSet: [
        { prompt: "What does 'active mass' mean in the law of mass action?", answer: "The molar concentration of a reactant" },
        { prompt: "Why does powdered marble react faster with acid than a lump?", answer: "It has a larger surface area, so more collisions take place" },
        { prompt: "How does a catalyst speed up a reaction?", answer: "It provides an alternative path with a lower activation energy" },
      ],
      pyqExampleId: "34e470d6-5bb5-49a6-aa9d-ea9d8a042ba0",
      traps: [
        {
          title: "Rate depends on molecular mass",
          body: "The rate depends on ACTIVE MASS, the molar concentration. Atomic, equivalent and molecular masses are decoys.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcck-rate-law",
      name: "Rate law and order of reaction",
      intuition:
        "The rate law says how strongly the rate responds to each concentration. A reactant raised to the power 2 doubles the rate four times over when you double it. The order is just the total of those powers.",
      definition:
        "- **Rate law:** Rate \\(= k[A]^x[B]^y\\), found by experiment (not from the balanced equation).\n" +
        "- **Order** = \\(x + y\\). It can be 0, a whole number or a fraction.\n" +
        "- **k** is the rate constant: the rate when every concentration is 1 mol L⁻¹.\n" +
        "- If [B] is multiplied by n and the power on B is y, the rate is multiplied by \\(n^y\\).\n" +
        "- **Molecularity** is the number of species colliding in one elementary step; it is always a whole number (1, 2 or 3).",
      formula: {
        label: "Rate law",
        latex: "\\text{Rate} = k[A]^x[B]^y, \\qquad \\text{order} = x + y",
      },
      authoredExample: {
        prompt: "For Rate = \\(k[A]^2[B]\\), what happens to the rate when [A] is doubled and [B] is halved?",
        steps: [
          "New rate \\(= k(2[A])^2\\left(\\dfrac{[B]}{2}\\right) = k \\times 4[A]^2 \\times \\dfrac{[B]}{2}\\).",
          "\\(= 2k[A]^2[B]\\).",
        ],
        answer: "The rate doubles",
      },
      selfCheckExample: {
        prompt: "Find the order of a reaction with Rate = \\(k[\\text{X}]^{3/2}[\\text{Y}]^{1/2}\\).",
        steps: ["Order \\(= \\dfrac{3}{2} + \\dfrac{1}{2}\\)."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "For Rate = \\(k[A]^2\\), by what factor does the rate change if [A] is quadrupled?", answer: "\\(4^2 = 16\\) times" },
        { prompt: "What is the order of Rate = \\(k[A]^0\\)?", answer: "Zero order: the rate does not depend on [A]" },
        { prompt: "What is the order of the alkaline hydrolysis of ethyl acetate?", answer: "Second order" },
      ],
      pyqExampleId: "cef49148-9cac-4c0d-9da3-9adba8a5d151",
      traps: [
        {
          title: "Order from the balanced equation",
          body: "Order comes from the EXPERIMENTAL rate law, not from the coefficients of the equation.",
        },
        {
          title: "Trebling gives three times",
          body: "Raise the factor to the power: trebling a concentration that is squared multiplies the rate by 9.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcck-units",
      name: "Unit of the rate constant",
      intuition:
        "The rate always has the unit mol L⁻¹ s⁻¹. The rate constant must carry whatever unit is left over once the concentration terms are divided out, so its unit changes with the order.",
      definition:
        "- For order n: unit of k = \\((\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}\\).\n" +
        "- Zero order: mol L⁻¹ s⁻¹. First order: s⁻¹. Second order: mol⁻¹ L s⁻¹. Third order: mol⁻² L² s⁻¹.",
      formula: {
        label: "Unit of k for order n",
        latex: "(\\text{mol L}^{-1})^{1-n}\\ \\text{s}^{-1}",
      },
      authoredExample: {
        prompt: "Find the unit of the rate constant of a third order reaction.",
        steps: [
          "\\(n = 3\\): \\((\\text{mol L}^{-1})^{1-3}\\,\\text{s}^{-1} = (\\text{mol L}^{-1})^{-2}\\,\\text{s}^{-1}\\).",
          "\\(= \\text{mol}^{-2}\\,\\text{L}^{2}\\,\\text{s}^{-1}\\).",
        ],
        answer: "mol⁻² L² s⁻¹",
      },
      selfCheckExample: {
        prompt: "A rate constant has the unit s⁻¹. What is the order of the reaction?",
        steps: ["\\(1 - n = 0\\), so \\(n = 1\\)."],
        answer: "First order",
      },
      practiceSet: [
        { prompt: "What is the unit of k for a zero order reaction?", answer: "mol L⁻¹ s⁻¹, the same as the rate" },
        { prompt: "A rate constant is 2.5 × 10⁻³ mol⁻¹ L s⁻¹. What is the order?", answer: "Second order" },
      ],
      pyqExampleId: "1fe26468-2a73-42ec-b6d5-e6e40c6bee57",
      traps: [
        {
          title: "mol⁻¹ L⁻¹ s⁻¹ for second order",
          body: "Second order is mol⁻¹ L s⁻¹: the litre is in the numerator. Check by putting n = 2 into (mol L⁻¹)¹⁻ⁿ s⁻¹.",
        },
      ],
    },
  ],
};
