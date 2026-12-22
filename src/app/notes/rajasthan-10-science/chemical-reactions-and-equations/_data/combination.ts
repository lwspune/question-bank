import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CR_COMBINATION_NOTE: SubtopicNote = {
  subtopicName: "Combination and Decomposition Reactions",
  title: "Combination and Decomposition Reactions",
  oneLineDefinition:
    "In a combination reaction two or more substances join to give a single product; in a decomposition reaction one substance breaks into simpler substances using heat, light or electricity.",
  whyItMatters:
    "7 questions, the most of any page in this chapter. The 2023 paper asked to explain both types with an example each. The one-mark items asked the gas from heating lead nitrate (2024), the product of burning magnesium and the name of the product of quick lime with water (2025), the formula of quick lime and the product of lime water with carbon dioxide (2026). The 2025 paper also asked for the set-up for heating lead nitrate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtscr-combine",
      name: "Combination reaction",
      intuition:
        "Several things go in and only one thing comes out. When a substance burns in air and leaves only one product, or two compounds join to give one new compound, the reaction is a combination. Look at the product side: a single product is the sign.",
      definition:
        "- **Combination reaction:** two or more substances (elements or compounds) combine to form a single new substance.\n" +
        "- Two elements: magnesium burns in air with a dazzling white flame and leaves a white powder, magnesium oxide: \\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\).\n" +
        "- Coal (carbon) burning in air: \\(\\text{C}(s) + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)\\).\n" +
        "- Two compounds: calcium oxide and water give calcium hydroxide.\n" +
        "- A full 'explain with an example' answer has the definition, one balanced equation and the names of the substances.",
      formula: {
        label: "General form of a combination reaction",
        latex: "\\text{X} + \\text{Y} \\rightarrow \\text{XY}",
      },
      authoredExample: {
        prompt: "Iron filings are heated with sulphur powder and give iron sulphide, FeS. Write the equation and name the type of reaction with a reason.",
        steps: [
          "Skeletal: \\(\\text{Fe} + \\text{S} \\rightarrow \\text{FeS}\\).",
          "Count: Fe 1 = 1; S 1 = 1. It is already balanced.",
          "Heat goes over the arrow: \\(\\text{Fe}(s) + \\text{S}(s) \\xrightarrow{\\text{Heat}} \\text{FeS}(s)\\).",
          "Two elements form one product, so it is a combination reaction.",
        ],
        answer: "Fe + S → FeS on heating; a combination reaction, because two reactants give a single product",
      },
      selfCheckExample: {
        prompt: "Ammonia gas and hydrogen chloride gas meet and form white fumes of ammonium chloride. Write the equation and the type of reaction.",
        steps: [
          "\\(\\text{NH}_3(g) + \\text{HCl}(g) \\rightarrow \\text{NH}_4\\text{Cl}(s)\\).",
          "Count: N 1 = 1; H 4 = 4; Cl 1 = 1. Balanced as written.",
          "Two compounds give one product.",
        ],
        answer: "NH₃ + HCl → NH₄Cl; a combination reaction",
      },
      practiceSet: [
        { prompt: "Sulphur burns in oxygen to give sulphur dioxide. Write the equation and name the type.", answer: "S + O₂ → SO₂; a combination reaction" },
        { prompt: "Name the gas formed when coal burns in plenty of air.", answer: "Carbon dioxide, CO₂" },
        { prompt: "Is 2CO + O₂ → 2CO₂ a combination reaction? Give a reason.", answer: "Yes. Two reactants give one product, CO₂" },
      ],
      pyqExampleId: "5fed5cfa-030b-4ffe-834b-d71c944e6562",
      traps: [
        {
          title: "Writing MgO₂ for magnesium oxide",
          body: "Magnesium and oxygen both have valency 2, so the formula is MgO. Balance with 2Mg and 2MgO, never by writing MgO₂.",
        },
        {
          title: "Calling any burning a combination",
          body: "Candle wax or LPG burning gives two products, carbon dioxide and water. A combination has only one product.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtscr-decompose",
      name: "Decomposition reaction",
      intuition:
        "One thing goes in and several come out. Breaking a compound apart needs energy, so the equation always tells you what supplied it: heat, sunlight or an electric current, written over the arrow. That is why decomposition is called the opposite of combination.",
      definition:
        "- **Decomposition reaction:** a single substance breaks down to give two or more simpler substances.\n" +
        "- **Thermal decomposition (by heat):** limestone gives quick lime and carbon dioxide; green ferrous sulphate crystals give ferric oxide, SO₂ and SO₃, with the smell of burning sulphur; lead nitrate gives lead oxide, brown fumes of nitrogen dioxide and oxygen.\n" +
        "- **Set-up for lead nitrate:** about 2 g of lead nitrate powder in a boiling tube, held with a pair of tongs over the flame of a burner. Label the boiling tube, the tongs, the lead nitrate, the flame and the brown fumes.\n" +
        "- **By light:** white silver chloride turns grey in sunlight as silver forms; used in black and white photography.\n" +
        "- **By electricity:** water splits into hydrogen and oxygen, with twice as much hydrogen as oxygen by volume.",
      formula: {
        label: "Heating ferrous sulphate",
        latex: "2\\text{FeSO}_4(s) \\xrightarrow{\\text{Heat}} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)",
      },
      authoredExample: {
        prompt: "Green ferrous sulphate crystals are heated in a dry boiling tube. Write the balanced equation and name the solid and the gases formed.",
        steps: [
          "The crystals first lose water and change colour, then break down.",
          "Skeletal: \\(\\text{FeSO}_4 \\rightarrow \\text{Fe}_2\\text{O}_3 + \\text{SO}_2 + \\text{SO}_3\\).",
          "Fe₂O₃ needs 2 Fe, so take 2 FeSO₄: \\(2\\text{FeSO}_4 \\xrightarrow{\\text{Heat}} \\text{Fe}_2\\text{O}_3 + \\text{SO}_2 + \\text{SO}_3\\).",
          "Check: Fe 2 = 2; S 2 = 1 + 1; O 8 = 3 + 2 + 3.",
        ],
        answer: "2FeSO₄ → Fe₂O₃ + SO₂ + SO₃ on heating; the solid is ferric oxide, the gases are sulphur dioxide and sulphur trioxide",
      },
      selfCheckExample: {
        prompt: "Silver chloride is kept in sunlight and turns grey. Write the balanced equation and name the type of reaction.",
        steps: [
          "Light breaks silver chloride into silver and chlorine.",
          "Cl₂ needs 2 Cl, so take 2 AgCl and 2 Ag: \\(2\\text{AgCl}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Cl}_2(g)\\).",
        ],
        answer: "2AgCl → 2Ag + Cl₂ in sunlight; a decomposition reaction caused by light",
      },
      practiceSet: [
        { prompt: "Write the balanced equation for heating zinc carbonate to give zinc oxide and carbon dioxide.", answer: "ZnCO₃ → ZnO + CO₂ (on heating); already balanced" },
        { prompt: "What smell is noticed when ferrous sulphate crystals are heated?", answer: "The smell of burning sulphur" },
        { prompt: "Which form of energy breaks water into hydrogen and oxygen?", answer: "Electrical energy (an electric current)" },
      ],
      pyqExampleId: "af67be15-4bf7-4bfb-9493-39c6b15b9c86",
      traps: [
        {
          title: "Naming nitrogen as the gas from lead nitrate",
          body: "The brown fumes are nitrogen dioxide, NO₂. Nitrogen gas is colourless and is not formed here.",
        },
        {
          title: "A drawing with no labels",
          body: "A 'draw the set-up' question gives marks for labels. Name the boiling tube, the tongs, the burner and the brown fumes on the sketch.",
        },
        {
          title: "No energy over the arrow",
          body: "Write Heat, Sunlight or Electricity over the arrow of a decomposition. It shows the examiner which kind of decomposition you mean.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtscr-lime",
      name: "Quick lime, slaked lime and limestone",
      intuition:
        "Three calcium compounds keep turning into one another: limestone heated gives quick lime, quick lime with water gives slaked lime, and slaked lime takes carbon dioxide from the air and becomes limestone again on a whitewashed wall. Learn the three names and formulas together and the one-mark items become easy.",
      definition:
        "- **Quick lime** (lime) is calcium oxide, CaO. It is used to make cement.\n" +
        "- Quick lime reacts with water vigorously and gives **slaked lime**, calcium hydroxide, Ca(OH)₂, with a lot of heat. This is a combination reaction and an **exothermic** reaction: heat is given out with the product.\n" +
        "- A solution of slaked lime is used for whitewashing. In two to three days it takes up carbon dioxide from the air and forms a thin shiny layer of calcium carbonate, CaCO₃. Marble has the same formula.\n" +
        "- An **endothermic** reaction takes in energy, as when limestone is heated to give quick lime.",
      table: {
        columns: ["Common name", "Chemical name and formula", "How it forms"],
        rows: [
          { cells: ["Quick lime", "Calcium oxide, CaO", "Limestone is heated: CaCO₃ → CaO + CO₂"] },
          {
            cells: ["Slaked lime", "Calcium hydroxide, Ca(OH)₂", "Quick lime with water: CaO + H₂O → Ca(OH)₂ + heat"],
            pyqExampleId: "31f27802-7f99-46c2-91cf-f7119bfd34f8",
            noteAmber: "Board 2025 asked the chemical name of the product of this reaction.",
          },
          {
            cells: ["Limestone, marble", "Calcium carbonate, CaCO₃", "Slaked lime with carbon dioxide: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O"],
            pyqExampleId: "f0f6986b-52c8-4469-bcf5-946840a3bd6e",
            noteAmber: "Board 2026 asked the formula of the product of this reaction.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Is the reaction of quick lime with water exothermic or endothermic?", answer: "Exothermic. A lot of heat is given out" },
        { prompt: "Why do whitewashed walls get a shiny finish after two or three days?", answer: "Calcium hydroxide slowly takes carbon dioxide from the air and forms a thin layer of calcium carbonate" },
        { prompt: "Name one use of calcium oxide.", answer: "Making cement" },
      ],
      pyqExampleId: "17e59858-0f25-4191-abd7-bd758c9bc739",
      traps: [
        {
          title: "Mixing up quick lime and slaked lime",
          body: "Quick lime has no water in it: CaO. Slaked lime has been slaked with water: Ca(OH)₂. Limestone is CaCO₃.",
        },
        {
          title: "Calling the shine on walls paint",
          body: "The shine is a layer of calcium carbonate formed from slaked lime and carbon dioxide of the air, not anything added later.",
        },
      ],
    },
  ],
};
