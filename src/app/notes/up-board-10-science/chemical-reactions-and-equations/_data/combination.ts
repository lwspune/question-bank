import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CR_COMBINATION_NOTE: SubtopicNote = {
  subtopicName: "Combination and Decomposition Reactions",
  title: "Combination and Decomposition Reactions",
  oneLineDefinition:
    "Combination joins two or more substances into one product; decomposition breaks one substance into simpler ones, by heat, light or electricity; and each reaction either gives out heat or takes it in.",
  whyItMatters:
    "17 questions, the most of any page in this chapter. Lead nitrate on heating comes up every year: its products in an MCQ (2025 and 2026), its balanced equation and the names of its products (2026). The papers also ask for heated ferrous sulphate, silver chloride and silver bromide in sunlight, quick lime with water, nitrogen with hydrogen, and short notes on exothermic and endothermic reactions (2025 and 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utscr-combination",
      name: "Combination reaction",
      intuition:
        "Two or more reactants come together and leave as a single product. Burning carbon makes only carbon dioxide; quick lime and water make only slaked lime. One product on the right is the sign of a combination reaction.",
      definition:
        "- **Combination reaction:** a reaction in which two or more substances combine to form a single product.\n" +
        "- Element + element: \\(\\text{C}(s) + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)\\); \\(\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3\\).\n" +
        "- Compound + compound: quick lime (calcium oxide) reacts vigorously with water to give slaked lime (calcium hydroxide) and a lot of heat.\n" +
        "- A solution of slaked lime is used for whitewashing. It reacts slowly with the carbon dioxide of air and forms a thin, shiny layer of calcium carbonate on the walls.\n" +
        "- Most combination reactions give out heat.",
      formula: {
        label: "Quick lime with water",
        latex: "\\text{CaO}(s) + \\text{H}_2\\text{O}(l) \\rightarrow \\text{Ca(OH)}_2(aq) + \\text{Heat}",
      },
      authoredExample: {
        prompt: "Magnesium ribbon burns in air with a dazzling white flame and leaves a white powder. Write the balanced equation and name the type of reaction.",
        steps: [
          "Magnesium combines with the oxygen of air to form magnesium oxide: \\(\\text{Mg} + \\text{O}_2 \\rightarrow \\text{MgO}\\).",
          "Balance O with 2 MgO, then Mg with 2 Mg: \\(2\\text{Mg}(s) + \\text{O}_2(g) \\rightarrow 2\\text{MgO}(s)\\).",
          "Two reactants give one product, so it is a combination reaction. Heat and light are given out, so it is also exothermic.",
        ],
        answer: "2Mg + O₂ → 2MgO; a combination reaction (and exothermic)",
      },
      practiceSet: [
        { prompt: "Write the balanced equation for hydrogen burning in oxygen to form water. Which type of reaction is it?", answer: "2H₂ + O₂ → 2H₂O; a combination reaction" },
        { prompt: "What is formed on the walls a few days after whitewashing, and why do the walls shine?", answer: "Calcium carbonate, formed when calcium hydroxide reacts with carbon dioxide of the air; its thin layer gives the shine" },
        { prompt: "Is the reaction of sulphur burning in oxygen to give sulphur dioxide a combination reaction? Why?", answer: "Yes. Two reactants, sulphur and oxygen, form a single product, SO₂" },
      ],
      pyqExampleId: "99736930-5144-4e89-ae93-18d8b1daa9e4",
      traps: [
        {
          title: "Calling any reaction with oxygen a combination",
          body: "Glucose with oxygen gives two products, CO₂ and water, so it is not a combination reaction. Count the products: only one product means combination.",
        },
        {
          title: "Forgetting the heat in quick lime and water",
          body: "When a question asks the type of the CaO and water reaction, the full answer is \"combination, and exothermic\". Leaving out the heat loses the second half.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utscr-thermal-decomposition",
      name: "Thermal decomposition",
      intuition:
        "Heat a single solid and it can split into simpler substances. Limestone gives lime and carbon dioxide; green ferrous sulphate crystals give a brown solid and a gas that smells of burning sulphur; lead nitrate gives off brown fumes. One reactant on the left, two or more products on the right.",
      definition:
        "- **Decomposition reaction:** a single reactant breaks down into two or more simpler products. It is the opposite of combination.\n" +
        "- **Thermal decomposition:** the decomposition is caused by heating.\n" +
        "- **Limestone:** \\(\\text{CaCO}_3(s) \\xrightarrow{\\text{Heat}} \\text{CaO}(s) + \\text{CO}_2(g)\\). Quick lime made this way is used to make cement.\n" +
        "- **Ferrous sulphate:** \\(2\\text{FeSO}_4(s) \\xrightarrow{\\text{Heat}} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)\\). The green crystals first lose water and then form brown ferric oxide; the gases smell of burning sulphur.\n" +
        "- **Lead nitrate:** \\(2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\text{Heat}} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)\\). The brown fumes are nitrogen dioxide.\n" +
        "- Decomposition needs energy, so most decomposition reactions are endothermic.",
      formula: {
        label: "Heating lead nitrate",
        latex: "2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\text{Heat}} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)",
      },
      authoredExample: {
        prompt: "Green crystals of ferrous sulphate are heated in a dry boiling tube. State what you see and write the balanced equation.",
        steps: [
          "The green colour goes: the crystals first lose their water of crystallisation.",
          "On stronger heating a brown solid, ferric oxide, is left and gases with the smell of burning sulphur are given off.",
          "Skeletal: \\(\\text{FeSO}_4 \\rightarrow \\text{Fe}_2\\text{O}_3 + \\text{SO}_2 + \\text{SO}_3\\). Fe₂O₃ needs 2 Fe, so take 2 FeSO₄.",
          "Check: Fe 2 = 2; S 2 = 1 + 1; O 8 = 3 + 2 + 3.",
        ],
        answer: "2FeSO₄ → Fe₂O₃ + SO₂ + SO₃ on heating; green to brown, with a smell of burning sulphur",
      },
      selfCheckExample: {
        prompt: "Write the balanced equation for heating limestone and give one use of the solid product.",
        steps: [
          "\\(\\text{CaCO}_3(s) \\xrightarrow{\\text{Heat}} \\text{CaO}(s) + \\text{CO}_2(g)\\), already balanced (Ca 1, C 1, O 3 on each side).",
          "Calcium oxide (quick lime) is used to make cement.",
        ],
        answer: "CaCO₃ → CaO + CO₂; quick lime is used in making cement",
      },
      practiceSet: [
        { prompt: "Name the brown gas given off when lead nitrate is heated.", answer: "Nitrogen dioxide, NO₂" },
        { prompt: "Name the three products formed when ferrous sulphate crystals are heated strongly.", answer: "Ferric oxide, sulphur dioxide and sulphur trioxide" },
        { prompt: "Why is decomposition called the opposite of combination?", answer: "Combination joins several reactants into one product; decomposition splits one reactant into several products" },
      ],
      pyqExampleId: "e3707042-1f78-4493-9067-281b0dd93ed8",
      traps: [
        {
          title: "Getting the lead nitrate products half right",
          body: "Lead nitrate gives THREE products: lead oxide, nitrogen dioxide and oxygen. Leaving out oxygen leaves the equation unbalanced, and an MCQ may ask for oxygen rather than NO₂.",
        },
        {
          title: "Saying calcium carbonate gives oxygen",
          body: "Limestone gives calcium oxide and carbon dioxide. Among common solids, it is lead nitrate that gives oxygen on heating.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utscr-light-decomposition",
      name: "Decomposition by light and by electricity",
      intuition:
        "Heat is not the only way to break a compound. Sunlight turns white silver chloride grey as silver is set free, and an electric current splits water into hydrogen and oxygen.",
      definition:
        "- **By light:** white silver chloride turns grey in sunlight: \\(2\\text{AgCl}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Cl}_2(g)\\). Silver bromide does the same: \\(2\\text{AgBr}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Br}_2(g)\\).\n" +
        "- These reactions are used in black and white photography.\n" +
        "- **By electricity (electrolysis):** \\(2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g) + \\text{O}_2(g)\\). The volume of hydrogen collected is double the volume of oxygen.",
      formula: {
        label: "Silver chloride in sunlight",
        latex: "2\\text{AgCl}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Cl}_2(g)",
      },
      authoredExample: {
        prompt: "Water is electrolysed. Write the balanced equation and say which gas collects in double the volume.",
        steps: [
          "Water splits into hydrogen and oxygen: \\(\\text{H}_2\\text{O} \\rightarrow \\text{H}_2 + \\text{O}_2\\).",
          "O is 2 on the right, so take 2 H₂O; then H is 4 on the left, so take 2 H₂.",
          "\\(2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g) + \\text{O}_2(g)\\). Two molecules of hydrogen form for each molecule of oxygen.",
        ],
        answer: "2H₂O → 2H₂ + O₂; hydrogen collects in double the volume of oxygen",
      },
      practiceSet: [
        { prompt: "Why does white silver chloride turn grey in sunlight?", answer: "Light decomposes it into silver, which is grey, and chlorine gas" },
        { prompt: "Name one use of the decomposition of silver salts by light.", answer: "Black and white photography" },
        { prompt: "What is the energy that breaks down water in electrolysis?", answer: "Electrical energy (an electric current)" },
      ],
      pyqExampleId: "958920cf-3c87-4da9-90be-c6a242609b4e",
      traps: [
        {
          title: "Writing Cl for chlorine gas",
          body: "Chlorine and bromine are given off as molecules, Cl₂ and Br₂. Writing 2AgCl → 2Ag + 2Cl is wrong.",
        },
        {
          title: "No condition over the arrow",
          body: "In \"complete the equation\" items the blank over the arrow is part of the answer: write Sunlight for AgCl and AgBr, Heat for lead nitrate and ferrous sulphate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utscr-exo-endo",
      name: "Exothermic and endothermic reactions",
      intuition:
        "Some reactions warm up their surroundings; others need energy fed in all the time. Burning fuel and respiration give heat out. Breaking limestone with heat takes heat in.",
      definition:
        "- **Exothermic reaction:** heat is released along with the products.\n" +
        "- **Endothermic reaction:** energy (heat, light or electricity) is absorbed.\n" +
        "- Respiration is exothermic: \\(\\text{C}_6\\text{H}_{12}\\text{O}_6(aq) + 6\\text{O}_2(aq) \\rightarrow 6\\text{CO}_2(aq) + 6\\text{H}_2\\text{O}(l) + \\text{energy}\\).\n" +
        "- The decomposition of vegetable matter into compost is also exothermic.",
      table: {
        columns: ["Reaction", "Exothermic or endothermic", "Why"],
        rows: [
          { cells: ["Burning of natural gas: CH₄ + 2O₂ → CO₂ + 2H₂O", "Exothermic", "Heat and light are given out"] },
          { cells: ["Quick lime with water", "Exothermic", "The beaker becomes very hot"] },
          { cells: ["Respiration (glucose with oxygen in the cells)", "Exothermic", "Energy is released for the body"] },
          { cells: ["Heating limestone: CaCO₃ → CaO + CO₂", "Endothermic", "Heat must be supplied to break the compound"] },
          { cells: ["Silver chloride in sunlight", "Endothermic", "Light energy is absorbed"] },
          { cells: ["Electrolysis of water", "Endothermic", "Electrical energy is absorbed"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is respiration called an exothermic reaction?", answer: "Glucose is oxidised in the cells and energy is released" },
        { prompt: "Give one example of an endothermic reaction with its equation.", answer: "Heating limestone: CaCO₃ → CaO + CO₂ (heat is absorbed)" },
        { prompt: "Are most decomposition reactions exothermic or endothermic?", answer: "Endothermic, because energy is needed to break the reactant" },
      ],
      pyqExampleId: "398b1f3a-d5cb-4934-8813-c3f23cd4cabb",
      traps: [
        {
          title: "Defining them without the energy",
          body: "\"Exothermic means fast\" earns nothing. The definition is about energy: released for exothermic, absorbed for endothermic. Each needs one example with its equation.",
        },
        {
          title: "Thinking only heat counts",
          body: "An endothermic reaction can take in light or electricity too, as silver chloride in sunlight and the electrolysis of water do.",
        },
      ],
    },
  ],
};
