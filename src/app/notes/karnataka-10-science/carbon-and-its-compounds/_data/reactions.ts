import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CC_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Carbon Compounds",
  title: "Combustion, Oxidation, Addition and Substitution",
  oneLineDefinition:
    "Carbon compounds burn in oxygen to give carbon dioxide, water, heat and light; alcohols are oxidised to acids; unsaturated compounds add hydrogen over a nickel catalyst; and saturated ones swap hydrogen for chlorine in sunlight.",
  whyItMatters:
    "4 questions. Hydrogenation was asked in 2023 as a definition and in 2024 as an equation to complete, with the catalyst to name and chlorination in sunlight to follow. The oxidation of ethanol to ethanoic acid came in 2025 and again in the 2026 OR question, beside the electron dot structures of nitrogen and ethene.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktscc-addition",
      name: "Addition (hydrogenation) and substitution",
      intuition:
        "An unsaturated compound has a double bond that can open like a hinge and take in two hydrogen atoms. A saturated compound has no such hinge, so the only way in is to push a hydrogen out and put a chlorine in its place.",
      definition:
        "- **Addition reaction:** unsaturated hydrocarbons add hydrogen in the presence of a **catalyst** such as **nickel** or **palladium**, giving saturated hydrocarbons.\n" +
        "- **Hydrogenation** of vegetable oils uses a nickel catalyst. Vegetable oils have long unsaturated chains; animal fats have saturated chains.\n" +
        "- A **catalyst** makes a reaction go, or go at a different rate, without itself being used up. It is written over the arrow.\n" +
        "- **Substitution reaction:** saturated hydrocarbons are fairly unreactive, but in **sunlight** chlorine replaces their hydrogen atoms one by one. One atom takes the place of another, hence the name.",
      formula: {
        label: "Hydrogenation, then chlorination",
        latex: "\\text{CH}_2{=}\\text{CH}{-}\\text{CH}_3 + \\text{H}_2 \\xrightarrow{\\text{Ni}} \\text{CH}_3{-}\\text{CH}_2{-}\\text{CH}_3 \\qquad \\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{\\text{sunlight}} \\text{CH}_3\\text{Cl} + \\text{HCl}",
      },
      authoredExample: {
        prompt: "Propene is passed with hydrogen over heated nickel. Write the equation, name the type of reaction, and write what the product gives with chlorine in sunlight (one hydrogen replaced).",
        steps: [
          "Propene has a double bond, so it is unsaturated and can add hydrogen.",
          "\\(\\text{CH}_3{-}\\text{CH}{=}\\text{CH}_2 + \\text{H}_2 \\xrightarrow{\\text{Ni}} \\text{CH}_3{-}\\text{CH}_2{-}\\text{CH}_3\\). This is an addition reaction (hydrogenation); nickel is the catalyst.",
          "The product, propane, is saturated, so with chlorine it can only undergo substitution.",
          "\\(\\text{C}_3\\text{H}_8 + \\text{Cl}_2 \\xrightarrow{\\text{sunlight}} \\text{C}_3\\text{H}_7\\text{Cl} + \\text{HCl}\\)",
        ],
        answer: "Propene adds hydrogen to give propane (addition); propane then gives C₃H₇Cl and HCl (substitution)",
      },
      practiceSet: [
        { prompt: "Name two metals used as catalysts for adding hydrogen to unsaturated hydrocarbons.", answer: "Nickel and palladium" },
        { prompt: "Which have saturated carbon chains: vegetable oils or animal fats?", answer: "Animal fats" },
        { prompt: "What is needed for chlorine to react quickly with methane?", answer: "Sunlight" },
      ],
      pyqExampleId: "b8068e9f-fa6f-4153-9809-8579e79927a8",
      traps: [
        {
          title: "The catalyst written as a reactant",
          body: "Nickel is not used up. Write it over the arrow, not on the left with hydrogen.",
        },
        {
          title: "Addition and substitution swapped",
          body: "Addition is for unsaturated compounds: atoms are added at the double bond. Substitution is for saturated compounds: one atom replaces another, and HCl is the second product.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktscc-oxidation",
      name: "Combustion and oxidation of ethanol",
      intuition:
        "Burning is oxidation taken all the way: the compound breaks down to carbon dioxide and water. With a gentler oxidising agent, ethanol stops halfway and becomes ethanoic acid.",
      definition:
        "- **Combustion:** carbon and most carbon compounds burn in oxygen to give **carbon dioxide**, heat and light (and **water** when hydrogen is present). This is complete oxidation.\n" +
        "- With too little air, even a saturated hydrocarbon burns incompletely with a sooty flame. A flame forms only when gases burn.\n" +
        "- **Oxidising agents** are substances that add oxygen to others: **alkaline potassium permanganate** and **acidified potassium dichromate**.\n" +
        "- Heated with either one, **ethanol is oxidised to ethanoic acid**; the product has the carboxylic acid group, -COOH.\n" +
        "- When alkaline KMnO₄ is added drop by drop to warm ethanol, its purple colour disappears at first, because it is used up. Once all the ethanol is oxidised, extra KMnO₄ stays purple.",
      formula: {
        label: "Ethanol to ethanoic acid",
        latex: "\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{alkaline KMnO}_4 + \\text{heat}} \\text{CH}_3\\text{COOH}",
      },
      authoredExample: {
        prompt: "Write and balance the equation for the complete combustion of ethanol.",
        steps: [
          "Unbalanced: \\(\\text{C}_2\\text{H}_5\\text{OH} + \\text{O}_2 \\rightarrow \\text{CO}_2 + \\text{H}_2\\text{O}\\).",
          "Carbon: 2 on the left, so write \\(2\\text{CO}_2\\).",
          "Hydrogen: 6 on the left, so write \\(3\\text{H}_2\\text{O}\\).",
          "Oxygen on the right: \\(2 \\times 2 + 3 = 7\\). The left has 1 in ethanol, so 6 more are needed: \\(3\\text{O}_2\\).",
          "\\(\\text{C}_2\\text{H}_5\\text{OH} + 3\\text{O}_2 \\rightarrow 2\\text{CO}_2 + 3\\text{H}_2\\text{O}\\) + heat and light",
        ],
        answer: "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O + heat and light",
      },
      practiceSet: [
        { prompt: "What is an oxidising agent?", answer: "A substance that adds oxygen to another substance" },
        { prompt: "Balance the equation: CH₄ + O₂ → CO₂ + H₂O", answer: "CH₄ + 2O₂ → CO₂ + 2H₂O" },
        { prompt: "Why does charcoal in a stove glow without a flame?", answer: "A flame forms only when gases burn, and charcoal has no volatile substances left to vapourise" },
      ],
      pyqExampleId: "baa9d787-2950-411a-b206-134aeefa1438",
      traps: [
        {
          title: "The oxidising agent left off the arrow",
          body: "Marks go to the condition. Write alkaline KMnO₄ (or acidified K₂Cr₂O₇) and heat over the arrow, not a bare arrow.",
        },
        {
          title: "Burning given as the answer",
          body: "If the question asks to convert ethanol into ethanoic acid, burning is wrong: it gives carbon dioxide and water. Name the oxidising agent instead.",
        },
        {
          title: "Nitrogen drawn without its lone pairs",
          body: "In the N₂ dot structure the two atoms share three pairs (a triple bond), and each nitrogen also keeps one lone pair. Count: 3 shared pairs + 1 lone pair = 8 electrons on each atom.",
        },
      ],
    },
  ],
};
