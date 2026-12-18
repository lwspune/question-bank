import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CC_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Carbon Compounds",
  title: "Chemical Properties of Carbon Compounds",
  oneLineDefinition:
    "Carbon compounds burn to carbon dioxide and water, are oxidised by oxidising agents, add hydrogen across double bonds when unsaturated, and swap hydrogen for chlorine when saturated.",
  whyItMatters:
    "10 questions. Hydrogenation is the favourite, with six of them: a note with its use (2025, twice), two MCQs and two equations (2026). Combustion came three times (methane's equation in 2025, a note in 2026, twice), and 2025 asked oxidation and substitution with examples.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utscc-combustion",
      name: "Combustion",
      intuition:
        "Every fuel in your kitchen, from LPG to kerosene, is a carbon compound. Burning breaks it down with oxygen into carbon dioxide and water and lets out the energy stored in its bonds as heat and light.",
      definition:
        "- **Combustion:** carbon and its compounds burn in oxygen to give carbon dioxide and water, with heat and light. This is why most fuels are carbon compounds.\n" +
        "- \\(\\text{C} + \\text{O}_2 \\rightarrow \\text{CO}_2\\) + heat and light; \\(\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}\\) + heat and light.\n" +
        "- Saturated hydrocarbons usually burn with a clean blue flame; unsaturated ones give a yellow flame with black smoke (soot). With too little air even a saturated fuel burns sooty, because combustion is incomplete.",
      formula: {
        label: "Combustion of a hydrocarbon",
        latex: "\\text{hydrocarbon} + \\text{O}_2 \\rightarrow \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{heat and light}",
      },
      authoredExample: {
        prompt: "Write the balanced equation for the combustion of propane, C₃H₈.",
        steps: [
          "Each carbon gives one CO₂: 3CO₂. The eight hydrogens give 4H₂O.",
          "Oxygen atoms needed on the right: 3 × 2 + 4 × 1 = 10, so 5O₂ on the left.",
          "\\(\\text{C}_3\\text{H}_8 + 5\\text{O}_2 \\rightarrow 3\\text{CO}_2 + 4\\text{H}_2\\text{O}\\) + heat and light.",
        ],
        answer: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O + heat and light",
      },
      practiceSet: [
        { prompt: "What are the products of complete combustion of ethanol?", answer: "Carbon dioxide and water (C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O)" },
        { prompt: "Why does a gas stove's flame turn yellow and sooty when the air holes are blocked?", answer: "Too little air: the fuel burns incompletely" },
        { prompt: "Balance: CH₄ + O₂ → CO₂ + H₂O.", answer: "CH₄ + 2O₂ → CO₂ + 2H₂O" },
      ],
      pyqExampleId: "ade86da5-9d41-4976-a67d-0728c7987043",
      traps: [
        {
          title: "Unbalanced oxygen",
          body: "CH₄ + O₂ → CO₂ + 2H₂O leaves 2 oxygen atoms on the left and 4 on the right. It needs 2O₂.",
        },
        {
          title: "Leaving out heat and light",
          body: "In a note on combustion, write \"+ heat and light\": the release of energy is the point of the reaction.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utscc-oxidation",
      name: "Oxidation and substitution",
      intuition:
        "Oxidation adds oxygen to a carbon compound, gently with a chemical instead of fire. Substitution is a swap: in sunlight, a chlorine atom takes the place of a hydrogen in a saturated hydrocarbon.",
      definition:
        "- **Oxidation:** oxidising agents such as **alkaline potassium permanganate** or **acidified potassium dichromate** supply oxygen. On heating, they change ethanol to ethanoic acid.\n" +
        "- **Substitution:** saturated hydrocarbons are unreactive, but in sunlight chlorine replaces their hydrogen atoms one by one: \\(\\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{\\text{sunlight}} \\text{CH}_3\\text{Cl} + \\text{HCl}\\).",
      formula: {
        label: "Oxidation of ethanol",
        latex: "\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{alkaline KMnO}_4 \\text{ or acidified K}_2\\text{Cr}_2\\text{O}_7,\\ \\text{heat}} \\text{CH}_3\\text{COOH}",
      },
      authoredExample: {
        prompt: "Chloromethane, CH₃Cl, reacts again with chlorine in sunlight. Write the next step.",
        steps: [
          "One more hydrogen is replaced by chlorine, and the hydrogen leaves as HCl.",
          "\\(\\text{CH}_3\\text{Cl} + \\text{Cl}_2 \\xrightarrow{\\text{sunlight}} \\text{CH}_2\\text{Cl}_2 + \\text{HCl}\\).",
          "Check: C 1 = 1; H 3 = 2 + 1; Cl 3 = 2 + 1.",
        ],
        answer: "CH₃Cl + Cl₂ → CH₂Cl₂ + HCl (in sunlight)",
      },
      practiceSet: [
        { prompt: "Name two oxidising agents that change ethanol to ethanoic acid.", answer: "Alkaline potassium permanganate and acidified potassium dichromate" },
        { prompt: "What is needed for methane to react with chlorine?", answer: "Sunlight" },
        { prompt: "Which type of hydrocarbon gives substitution reactions?", answer: "Saturated (alkanes)" },
      ],
      pyqExampleId: "85634122-d433-487d-a32b-0ab3a344a8df",
      traps: [
        {
          title: "Substitution called addition",
          body: "In substitution one atom REPLACES another and two products form (CH₃Cl and HCl). In addition nothing leaves and one product forms.",
        },
        {
          title: "Purple colour that stays",
          body: "Alkaline KMnO₄ is purple. While it oxidises ethanol its colour disappears; once all the ethanol is used up, the colour stays.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utscc-addition",
      name: "Addition reaction and hydrogenation",
      intuition:
        "A double bond is a bond with a spare arm. Hydrogen can grab it: the double bond opens to a single bond and one hydrogen lands on each carbon, turning an unsaturated compound into a saturated one.",
      definition:
        "- **Addition reactions** are the characteristic reactions of unsaturated hydrocarbons (alkenes and alkynes).\n" +
        "- **Hydrogenation:** adding hydrogen to an unsaturated hydrocarbon in the presence of a **nickel or palladium catalyst**, which makes it saturated.\n" +
        "- **Use:** vegetable oils have unsaturated chains. Heated with hydrogen over nickel, they become solid **vanaspati ghee**.\n" +
        "- Saturated fats such as vanaspati ghee and animal fats are less healthy than oils with unsaturated chains.",
      formula: {
        label: "Hydrogenation of ethene",
        latex: "\\text{CH}_2=\\text{CH}_2 + \\text{H}_2 \\xrightarrow{\\text{Ni}} \\text{CH}_3-\\text{CH}_3",
      },
      authoredExample: {
        prompt: "Write the hydrogenation of propene, CH₃CH=CH₂, and name the product.",
        steps: [
          "The double bond opens and one H adds to each of its two carbons.",
          "\\(\\text{CH}_3\\text{CH}=\\text{CH}_2 + \\text{H}_2 \\xrightarrow{\\text{Ni}} \\text{CH}_3\\text{CH}_2\\text{CH}_3\\).",
          "The product has single bonds only: propane, C₃H₈, an alkane.",
        ],
        answer: "CH₃CH=CH₂ + H₂ → CH₃CH₂CH₃ (propane), with a nickel catalyst",
      },
      practiceSet: [
        { prompt: "Name the catalyst used in hydrogenation.", answer: "Nickel (or palladium)" },
        { prompt: "What is made by hydrogenating vegetable oils?", answer: "Vanaspati ghee" },
        { prompt: "How many molecules of H₂ does ethyne, C₂H₂, need to become ethane?", answer: "Two" },
      ],
      pyqExampleId: "c07f272a-8fd0-4708-922b-08acbdfc5cf7",
      traps: [
        {
          title: "No catalyst on the arrow",
          body: "Hydrogenation needs a nickel or palladium catalyst. Write Ni over the arrow, or the equation loses a mark.",
        },
        {
          title: "Alkane in, alkane out",
          body: "Only an UNSATURATED compound can add hydrogen. Ethane cannot be hydrogenated; it already has single bonds only.",
        },
      ],
    },
  ],
};
