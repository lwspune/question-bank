import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CR_COMBINATION_NOTE: SubtopicNote = {
  subtopicName: "Combination and Decomposition Reactions",
  title: "Combination and Decomposition Reactions",
  oneLineDefinition:
    "Combination makes one product from two or more substances, decomposition breaks one substance into simpler ones using heat, light or electricity, and every reaction either gives out heat or takes it in.",
  whyItMatters:
    "5 questions. The one-mark MCQs asked whether quick lime with water is exothermic (2023) and which type heating calcium carbonate is (2026). The 2024 paper asked a true or false on heat in an exothermic reaction and, in Question 21, the types of four given reactions. The 2026 paper asked for the meaning of a combination reaction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtscr-combination",
      name: "Combination reaction",
      intuition:
        "Many go in, one comes out. When hydrogen burns in oxygen the only product is water; when quick lime meets water the only product is slaked lime. If the right side of an equation has a single product, think combination.",
      definition:
        "- **Combination reaction:** two or more substances (elements or compounds) combine to form a single product.\n" +
        "- Two elements: \\(\\text{C}(s) + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)\\) and \\(2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O}(l)\\).\n" +
        "- Two compounds: calcium oxide (quick lime) reacts vigorously with water to give calcium hydroxide (slaked lime) and much heat.\n" +
        "- A solution of slaked lime is used for whitewashing. It slowly takes up carbon dioxide from the air and forms a thin layer of calcium carbonate, which gives the walls a shiny finish two to three days after whitewashing.",
      formula: {
        label: "General form of a combination reaction",
        latex: "\\text{A} + \\text{B} \\rightarrow \\text{AB}",
      },
      authoredExample: {
        prompt: "Hydrogen gas burns in oxygen to form water. Write the balanced equation and name the type of reaction with a reason.",
        steps: [
          "Skeletal: \\(\\text{H}_2 + \\text{O}_2 \\rightarrow \\text{H}_2\\text{O}\\).",
          "O is 2 on the left, so take 2 H₂O; then H is 4 on the right, so take 2 H₂.",
          "\\(2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O}(l)\\). Check: H 4 = 4; O 2 = 2.",
          "Two reactants form one product, so it is a combination reaction.",
        ],
        answer: "2H₂ + O₂ → 2H₂O; a combination reaction, because a single product forms",
      },
      selfCheckExample: {
        prompt: "Sodium metal burns in chlorine gas to give sodium chloride. Write the balanced equation and say which type of reaction it is.",
        steps: [
          "Skeletal: \\(\\text{Na} + \\text{Cl}_2 \\rightarrow \\text{NaCl}\\).",
          "Take 2 NaCl for the 2 Cl, then 2 Na: \\(2\\text{Na} + \\text{Cl}_2 \\rightarrow 2\\text{NaCl}\\).",
          "Two elements give one product: combination.",
        ],
        answer: "2Na + Cl₂ → 2NaCl; a combination reaction",
      },
      practiceSet: [
        { prompt: "Is carbon burning in oxygen to give carbon dioxide a combination reaction? Give a reason.", answer: "Yes. Two reactants, carbon and oxygen, form one product, CO₂" },
        { prompt: "Why do whitewashed walls shine a few days after the lime is applied?", answer: "Calcium hydroxide reacts with carbon dioxide of the air and forms a thin shiny layer of calcium carbonate" },
        { prompt: "Name the product, with its common name, when water is poured on calcium oxide.", answer: "Calcium hydroxide, Ca(OH)₂, called slaked lime" },
      ],
      pyqExampleId: "b48a5698-5b8a-4302-aabb-24c3c3f9ced4",
      traps: [
        {
          title: "Calling every burning a combination",
          body: "Methane burning in oxygen gives two products, CO₂ and water, so it is not a combination reaction. Look at the right side: a combination has one product only.",
        },
        {
          title: "A definition with no example",
          body: "\"Two substances join\" is half an answer. Say \"two or more substances combine to form a single product\" and add one balanced equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtscr-decomposition",
      name: "Decomposition reaction",
      intuition:
        "One goes in, many come out. A single compound is broken into simpler substances, and breaking needs energy. That energy can be heat, light or electricity, and the equation shows which one over the arrow.",
      definition:
        "- **Decomposition reaction:** one substance splits up to give two or more simpler substances. It works in the reverse direction to combination.\n" +
        "- **By heat (thermal decomposition):** lead nitrate gives lead oxide, brown fumes of nitrogen dioxide, and oxygen. Green ferrous sulphate crystals lose water, change colour and break down into solid ferric oxide and the gases SO₂ and SO₃, which smell of burning sulphur.\n" +
        "- **By light:** white silver chloride turns grey in sunlight as silver forms; silver bromide behaves the same way. These reactions are used in black and white photography.\n" +
        "- **By electricity:** an electric current splits water into hydrogen and oxygen; the volume of hydrogen is double that of oxygen.\n" +
        "- Quick lime made by heating limestone is used to make cement.",
      formula: {
        label: "Heating lead nitrate",
        latex: "2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\text{Heat}} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)",
      },
      authoredExample: {
        prompt: "Lead nitrate powder is heated in a boiling tube. Name the brown gas seen and write the balanced equation.",
        steps: [
          "The brown fumes are nitrogen dioxide, NO₂. Lead oxide is left and oxygen is also given off.",
          "Skeletal: \\(\\text{Pb(NO}_3)_2 \\rightarrow \\text{PbO} + \\text{NO}_2 + \\text{O}_2\\).",
          "Take 2 Pb(NO₃)₂, 2 PbO and 4 NO₂: \\(2\\text{Pb(NO}_3)_2 \\xrightarrow{\\text{Heat}} 2\\text{PbO} + 4\\text{NO}_2 + \\text{O}_2\\).",
          "Check: Pb 2 = 2; N 4 = 4; O 12 on the left and 2 + 8 + 2 = 12 on the right.",
        ],
        answer: "2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂ on heating; the brown gas is nitrogen dioxide",
      },
      selfCheckExample: {
        prompt: "Silver bromide is kept in sunlight. Write the balanced equation and name the type of reaction.",
        steps: [
          "Light breaks silver bromide into silver and bromine: \\(\\text{AgBr} \\rightarrow \\text{Ag} + \\text{Br}_2\\).",
          "Br₂ needs 2 Br, so take 2 AgBr and 2 Ag: \\(2\\text{AgBr}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Br}_2(g)\\).",
          "One reactant gives two products: decomposition by light.",
        ],
        answer: "2AgBr → 2Ag + Br₂ in sunlight; a decomposition reaction",
      },
      practiceSet: [
        { prompt: "Name the solid left behind when ferrous sulphate crystals are heated strongly.", answer: "Ferric oxide, Fe₂O₃ (the gases SO₂ and SO₃ escape)" },
        { prompt: "Name the form of energy that breaks down water into hydrogen and oxygen.", answer: "Electrical energy (an electric current)" },
        { prompt: "Why is decomposition called the opposite of combination?", answer: "Combination makes one product from several reactants; decomposition makes several products from one reactant" },
      ],
      pyqExampleId: "a4754f24-5e3d-44c3-90dd-d5364738d53f",
      traps: [
        {
          title: "Leaving out the oxygen from lead nitrate",
          body: "Heated lead nitrate gives three products: lead oxide, nitrogen dioxide and oxygen. Without O₂ the equation cannot be balanced.",
        },
        {
          title: "No condition over the arrow",
          body: "A decomposition equation should name its energy over the arrow: Heat, Sunlight or Electricity. A blank over the arrow in an MP item is part of the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtscr-heat-change",
      name: "Exothermic and endothermic reactions",
      intuition:
        "Touch the test tube. If it feels warm, the reaction is giving heat out; if it feels cold, the reaction is taking heat in from your hand. That one feeling is the whole difference between exothermic and endothermic.",
      definition:
        "- **Exothermic reaction:** heat is released along with the formation of products. Examples: burning of natural gas, respiration, quick lime with water.\n" +
        "- **Endothermic reaction:** energy is absorbed. Decomposition reactions take in heat, light or electricity, so most of them are endothermic.\n" +
        "- Respiration is exothermic: glucose combines with oxygen in our cells and gives energy.\n" +
        "- The decomposition of vegetable matter into compost is exothermic, even though it is a decomposition.",
      table: {
        columns: ["Reaction", "Exothermic or endothermic", "What shows it"],
        rows: [
          { cells: ["Natural gas burning: CH₄ + 2O₂ → CO₂ + 2H₂O", "Exothermic", "Heat and light are given out"] },
          { cells: ["Respiration in our cells", "Exothermic", "Energy is released for the body"] },
          {
            cells: ["Quick lime with water", "Exothermic", "The beaker becomes very hot"],
            pyqExampleId: "8e51718c-3db1-401d-bd48-38bf9039a0c5",
            noteAmber: "Board 2023 asked the type of this reaction as an MCQ: exothermic.",
          },
          { cells: ["Vegetable matter turning into compost", "Exothermic", "The compost pit becomes warm"] },
          { cells: ["Barium hydroxide mixed with ammonium chloride", "Endothermic", "The bottom of the test tube feels cold"] },
          { cells: ["Silver chloride in sunlight", "Endothermic", "Light energy is absorbed"] },
        ],
      },
      practiceSet: [
        { prompt: "Barium hydroxide and ammonium chloride are mixed in a test tube, and the tube feels cold. Is the reaction exothermic or endothermic?", answer: "Endothermic. It takes heat from the surroundings" },
        { prompt: "Is the decomposition of vegetable matter into compost exothermic or endothermic?", answer: "Exothermic" },
        { prompt: "Why is respiration called an exothermic reaction?", answer: "Glucose combines with oxygen in the cells and energy is released" },
      ],
      pyqExampleId: "b3d92c37-50dd-4324-bd76-78d64ef3d911",
      traps: [
        {
          title: "Mixing up the two prefixes",
          body: "Exo means out: heat goes out. Endo means in: energy is taken in. A true or false item often swaps them, so read each word before you answer.",
        },
        {
          title: "Saying every decomposition is endothermic",
          body: "Most are, but the decomposition of vegetable matter into compost gives out heat. Say \"most decomposition reactions are endothermic\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtscr-name-the-type",
      name: "Naming the type of a reaction",
      intuition:
        "Question 1(i) of every MP paper from 2023 to 2026 asked the type of a reaction, and three of those four MCQs printed the equation. You do not need to remember each reaction. Look at what stands on each side of the arrow, and the pattern names the type.",
      definition:
        "- **One product** from two or more reactants: combination.\n" +
        "- **One reactant** giving two or more products: decomposition.\n" +
        "- **An element and a compound** giving a new element and a new compound: displacement.\n" +
        "- **Two compounds** swapping their ions to give two new compounds: double displacement.\n" +
        "- A reaction can carry two names at once, such as combination and exothermic for quick lime with water.",
      table: {
        columns: ["Type", "Pattern", "Example"],
        rows: [
          { cells: ["Combination", "A + B → AB", "2H₂ + O₂ → 2H₂O"] },
          { cells: ["Decomposition", "AB → A + B", "2H₂O → 2H₂ + O₂ (electricity)"] },
          { cells: ["Displacement", "A + BC → AC + B", "Zn + CuSO₄ → ZnSO₄ + Cu"] },
          { cells: ["Double displacement", "AB + CD → AD + CB", "Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the type: Zn + 2HCl → ZnCl₂ + H₂.", answer: "Displacement (zinc displaces hydrogen from the acid)" },
        { prompt: "Name the type: NaOH + HCl → NaCl + H₂O.", answer: "Double displacement (a neutralisation)" },
        { prompt: "Name the type: 2KClO₃ → 2KCl + 3O₂ on heating.", answer: "Decomposition (thermal decomposition)" },
      ],
      pyqExampleId: "04021489-9dad-4f42-b555-1a7dd1f7ba5b",
      traps: [
        {
          title: "Displacement or double displacement",
          body: "Check the left side. One free element and one compound means displacement. Two compounds and no free element means double displacement.",
        },
        {
          title: "Giving only one name when two are asked",
          body: "If a question asks the type and also whether heat is given out, write both, for example \"combination, and exothermic\".",
        },
      ],
    },
  ],
};
