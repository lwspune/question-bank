import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CR_COMBINATION_NOTE: SubtopicNote = {
  subtopicName: "Combination and Decomposition Reactions",
  title: "Combination and Decomposition: Two Opposite Reactions",
  oneLineDefinition:
    "Combination reactions, decomposition reactions brought about by heat, light or electricity, the electrolysis of water, and exothermic and endothermic reactions.",
  whyItMatters:
    "71 questions, the biggest page of this chapter. Sixty-one were set in board papers from 2023 to 2026. Every year the board asks about heating lead nitrate or ferrous sulphate, silver chloride or silver bromide in sunlight, the electrolysis of water with its 2 : 1 volume ratio and 1 : 8 mass ratio, and which reactions are exothermic or endothermic. Quick lime with water came in 2023, 2024 and 2026, and burning magnesium ribbon in 2023, 2024 and 2025. The textbook adds the NCERT questions on whitewashing, respiration and the opposite of a combination reaction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctscr-combination",
      name: "Combination reaction",
      intuition:
        "In a combination reaction, things come together and only one thing is left at the end. Two elements, an element and a compound, or two compounds join into a single product. Most such reactions give out heat.",
      definition:
        "- A **combination reaction** is one in which two or more substances (elements or compounds) combine to form a single product.\n" +
        "- Quick lime and water: \\(\\text{CaO}(s) + \\text{H}_2\\text{O}(l) \\rightarrow \\text{Ca(OH)}_2(aq) + \\text{Heat}\\). Calcium oxide reacts vigorously and the product is slaked lime.\n" +
        "- Slaked lime solution is used for whitewashing. It reacts slowly with carbon dioxide in the air and forms a thin layer of calcium carbonate, which gives a shiny finish after two to three days: \\(\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\rightarrow \\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l)\\).\n" +
        "- Burning of coal: \\(\\text{C}(s) + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)\\). Formation of water: \\(2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O}(l)\\).\n" +
        "- Burning of magnesium: \\(2\\text{Mg}(s) + \\text{O}_2(g) \\rightarrow 2\\text{MgO}(s)\\), with a dazzling white flame and a white ash.",
      formula: {
        label: "Combination",
        latex: "\\text{A} + \\text{B} \\rightarrow \\text{AB}",
      },
      authoredExample: {
        prompt: "A cleaned magnesium ribbon is burnt in air. State two observations, write the balanced equation and name the type of reaction.",
        steps: [
          "Observations: the ribbon burns with a dazzling white flame; it changes into a white powder.",
          "Equation: \\(2\\text{Mg}(s) + \\text{O}_2(g) \\rightarrow 2\\text{MgO}(s)\\). The white powder is magnesium oxide.",
          "Two substances form a single product, so it is a combination reaction. Heat and light are given out, so it is also exothermic.",
          "Safety: hold the ribbon with tongs and keep it away from the eyes.",
        ],
        answer: "2Mg + O₂ → 2MgO; a combination reaction",
      },
      selfCheckExample: {
        prompt: "A wall is whitewashed with slaked lime. Write the reaction that gives the wall its shiny finish after two to three days.",
        steps: [
          "Calcium hydroxide reacts with carbon dioxide in the air.",
          "\\(\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\rightarrow \\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l)\\); the thin layer of calcium carbonate shines.",
        ],
        answer: "Ca(OH)₂ + CO₂ → CaCO₃ + H₂O",
      },
      practiceSet: [
        { prompt: "Why is the burning of coal a combination reaction?", answer: "Carbon and oxygen combine to form a single product, carbon dioxide: C + O₂ → CO₂" },
        { prompt: "Is the burning of methane a combination reaction?", answer: "No. It gives two products, carbon dioxide and water: CH₄ + 2O₂ → CO₂ + 2H₂O" },
        { prompt: "Name the substance used for whitewashing and give its formula.", answer: "Slaked lime, calcium hydroxide, Ca(OH)₂ (made from quick lime, CaO)" },
      ],
      pyqExampleId: "6cc9ad6f-1571-4d0a-bf70-c48d7a37221b",
      traps: [
        {
          title: "Adding a gas to the quick lime equation",
          body: "Quick lime and water give only calcium hydroxide and heat: CaO + H₂O → Ca(OH)₂. No hydrogen or oxygen is formed; an option that shows one is wrong.",
        },
        {
          title: "Counting a burning as combination because oxygen is used",
          body: "A reaction is a combination only if there is a single product. Burning carbon is one; burning methane, with two products, is not.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscr-decomposition",
      name: "Decomposition reaction and thermal decomposition",
      intuition:
        "Decomposition is combination run backwards: one substance breaks into two or more simpler ones. Breaking bonds needs energy, so you have to supply it, as heat, light or electricity. When heat does the job, it is called thermal decomposition.",
      definition:
        "- A **decomposition reaction** is one in which a single reactant breaks down to give simpler products. It is the opposite of a combination reaction.\n" +
        "- The energy may be supplied as **heat** (thermal decomposition), **light** or **electricity**.\n" +
        "- **Ferrous sulphate:** the green crystals (FeSO₄·7H₂O) lose water on heating and their colour changes; then the salt decomposes, with the smell of burning sulphur: \\(2\\text{FeSO}_4(s) \\xrightarrow{\\text{Heat}} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)\\). Ferric oxide is a solid; SO₂ and SO₃ are gases.\n" +
        "- **Limestone:** \\(\\text{CaCO}_3(s) \\xrightarrow{\\text{Heat}} \\text{CaO}(s) + \\text{CO}_2(g)\\). Calcium oxide (lime, quick lime) is used in the manufacture of cement.\n" +
        "- **Lead nitrate:** \\(2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\text{Heat}} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)\\). The brown fumes are nitrogen dioxide; lead oxide is left as a solid.",
      formula: {
        label: "Thermal decomposition of ferrous sulphate",
        latex: "2\\text{FeSO}_4(s) \\xrightarrow{\\text{Heat}} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)",
      },
      authoredExample: {
        prompt: "Green crystals of ferrous sulphate are heated in a dry boiling tube. State two observations, write the balanced equation and name the type of reaction.",
        steps: [
          "Observations: the green colour of the crystals changes as they lose their water of crystallisation; a smell of burning sulphur is noticed.",
          "Equation: \\(2\\text{FeSO}_4(s) \\xrightarrow{\\text{Heat}} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)\\).",
          "Check: Fe 2 = 2; S 2 = 1 + 1; O 8 = 3 + 2 + 3.",
          "A single reactant breaks down on heating: a thermal decomposition reaction.",
        ],
        answer: "2FeSO₄ → Fe₂O₃ + SO₂ + SO₃; thermal decomposition",
      },
      selfCheckExample: {
        prompt: "Limestone is heated strongly. Write the equation and name the solid product.",
        steps: ["\\(\\text{CaCO}_3(s) \\xrightarrow{\\text{Heat}} \\text{CaO}(s) + \\text{CO}_2(g)\\).", "The solid is calcium oxide, called lime or quick lime."],
        answer: "CaCO₃ → CaO + CO₂; quick lime",
      },
      practiceSet: [
        { prompt: "Name the brown gas given off when lead nitrate is heated.", answer: "Nitrogen dioxide, NO₂" },
        { prompt: "Why is heating zinc carbonate a decomposition reaction?", answer: "One reactant gives two simpler products: ZnCO₃ → ZnO + CO₂" },
        { prompt: "Why are decomposition reactions called the opposite of combination reactions?", answer: "In combination two or more substances form one product; in decomposition one substance breaks into two or more products" },
      ],
      pyqExampleId: "56f005d5-dfa3-4640-8d5f-dc45cde52142",
      traps: [
        {
          title: "Calling lead oxide the brown fumes",
          body: "The brown fumes are nitrogen dioxide gas. Lead oxide is a solid left in the tube, and oxygen is colourless.",
        },
        {
          title: "Dropping the 2 in front of lead nitrate",
          body: "Pb(NO₃)₂ → PbO + 2NO₂ + O₂ does not balance oxygen. The balanced equation is 2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂, with 12 oxygen atoms on each side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscr-light-electricity",
      name: "Decomposition by light and by electricity",
      intuition:
        "Not all decompositions need a flame. Sunlight is enough to split silver chloride, which is why a photographic film darkens in light. An electric current splits water into hydrogen and oxygen; since every two water molecules give two hydrogen molecules and one oxygen molecule, you collect twice as much hydrogen.",
      definition:
        "- **By light:** white silver chloride turns grey in sunlight as silver forms: \\(2\\text{AgCl}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Cl}_2(g)\\). Silver bromide behaves the same way: \\(2\\text{AgBr}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Br}_2(g)\\).\n" +
        "- These reactions are used in black and white photography. Silver chloride is kept in dark coloured bottles to keep light out.\n" +
        "- **By electricity (NCERT Activity 1.7):** carbon electrodes in water joined to a 6 V battery, a few drops of dilute sulphuric acid added (pure water conducts poorly), a test tube of water inverted over each electrode. Bubbles form at both electrodes and push the water out of the tubes.\n" +
        "- \\(2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g) + \\text{O}_2(g)\\). Hydrogen collects at the cathode (negative electrode), oxygen at the anode (positive electrode).\n" +
        "- **Volume** of hydrogen : oxygen = 2 : 1. **Mass** of hydrogen : oxygen = (2 × 2) : 32 = 1 : 8.",
      formula: {
        label: "Electrolysis of water",
        latex: "2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g) + \\text{O}_2(g)",
      },
      authoredExample: {
        prompt: "In the electrolysis of acidulated water, 24 mL of gas collects in the tube over the cathode. Name this gas and find the volume of gas in the tube over the anode.",
        steps: [
          "At the cathode hydrogen is set free; at the anode, oxygen.",
          "From \\(2\\text{H}_2\\text{O} \\rightarrow 2\\text{H}_2 + \\text{O}_2\\), the volume of hydrogen is twice the volume of oxygen.",
          "Volume of oxygen = 24 mL ÷ 2 = 12 mL.",
        ],
        answer: "Hydrogen; 12 mL of oxygen over the anode",
      },
      selfCheckExample: {
        prompt: "Why is silver chloride kept in dark coloured bottles?",
        steps: ["In light, silver chloride decomposes: \\(2\\text{AgCl} \\xrightarrow{\\text{Sunlight}} 2\\text{Ag} + \\text{Cl}_2\\).", "A dark bottle keeps out the light, so it does not decompose."],
        answer: "To keep out light, which would decompose it into silver and chlorine",
      },
      practiceSet: [
        { prompt: "What colour does silver chloride turn in sunlight, and why?", answer: "Grey, because it decomposes and silver is formed" },
        { prompt: "Why are a few drops of dilute sulphuric acid added to water before it is electrolysed?", answer: "Pure water conducts electricity very poorly; the acid makes it conduct" },
        { prompt: "At which electrode is oxygen collected in the electrolysis of water?", answer: "At the anode, the positive electrode" },
      ],
      pyqExampleId: "9bcdcd38-7d8e-48aa-9ef5-29ca43ee5577",
      traps: [
        {
          title: "Giving the volume ratio when the mass ratio is asked",
          body: "2 : 1 is the ratio of VOLUMES of hydrogen to oxygen. By mass it is 4 g of hydrogen to 32 g of oxygen, that is 1 : 8. Read which ratio, and in which order, the question asks.",
        },
        {
          title: "Calling silver chloride's decomposition thermal",
          body: "Silver chloride and silver bromide decompose in sunlight; water decomposes by electricity. Only reactions brought about by heating are thermal decompositions, so an MCQ that lists AgCl with CaCO₃ as thermal decompositions is wrong.",
        },
        {
          title: "Swapping the electrodes",
          body: "Hydrogen, the larger volume, collects over the cathode (negative); oxygen over the anode (positive). In a figure, the tube with more gas is hydrogen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctscr-exo-endo",
      name: "Exothermic and endothermic reactions",
      intuition:
        "Touch the container. If it gets hot, the reaction is giving heat out: exothermic. If you have to keep heating, shining light or passing a current for it to go on, it is taking energy in: endothermic. That is why most decompositions are endothermic.",
      definition:
        "- **Exothermic reactions:** heat is released along with the formation of the products. Most combination reactions are exothermic.\n" +
        "- **Endothermic reactions:** energy is absorbed. Decomposition reactions need energy as heat, light or electricity, so they are generally endothermic.\n" +
        "- **Respiration** is exothermic: glucose combines with oxygen in our cells and releases energy: \\(\\text{C}_6\\text{H}_{12}\\text{O}_6(aq) + 6\\text{O}_2(aq) \\rightarrow 6\\text{CO}_2(aq) + 6\\text{H}_2\\text{O}(l) + \\text{energy}\\).\n" +
        "- The decomposition of vegetable matter into compost is an exception: it is exothermic.\n" +
        "- Exothermic needs only heat to be given out; light need not be.",
      table: {
        columns: ["Reaction", "Type", "How you can tell"],
        rows: [
          {
            cells: ["Quick lime + water", "Exothermic", "The beaker becomes hot"],
            pyqExampleId: "9b70506c-99c1-43e2-8c69-951cbd5c9b30",
            noteAmber: "Board 2023 and 2026 set this as an assertion-reason item: both true, and the heat released explains why it is exothermic.",
          },
          { cells: ["Burning of natural gas", "Exothermic", "Heat and light are given out"] },
          {
            cells: ["Respiration", "Exothermic", "Energy is released in our cells"],
            pyqExampleId: "365487a1-46d4-4167-a14f-bbff653eb881",
            noteAmber: "Board 2025 asked why respiration is exothermic, with its equation; 2026 asked it as an MCQ.",
          },
          { cells: ["Decomposition of vegetable matter into compost", "Exothermic", "Heat is released as it rots"] },
          {
            cells: ["Heating limestone to quick lime", "Endothermic", "It goes on only while heat is supplied"],
            pyqExampleId: "eec92c3f-79f5-44f1-bf4b-64f5c401cd2c",
            noteAmber: "Board 2023 and 2024 asked for the endothermic reaction in a list; compost, respiration and burning were the decoys.",
          },
          { cells: ["Silver chloride or silver bromide in sunlight", "Endothermic", "Light energy is absorbed"] },
          { cells: ["Electrolysis of water", "Endothermic", "Electrical energy must be supplied"] },
          { cells: ["Barium hydroxide mixed with ammonium chloride", "Endothermic", "The test tube feels cold"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is respiration called an exothermic reaction?", answer: "Glucose combines with oxygen in the cells and energy is released along with the products" },
        { prompt: "Barium hydroxide is mixed with ammonium chloride and the test tube feels cold. Is the reaction exothermic or endothermic?", answer: "Endothermic: it takes heat from the surroundings" },
        { prompt: "Name a decomposition reaction that is exothermic.", answer: "The decomposition of vegetable matter into compost" },
      ],
      pyqExampleId: "460617bc-a601-4ade-b6e2-235ed8eb89ab",
      traps: [
        {
          title: "Thinking exothermic means heat AND light",
          body: "An exothermic reaction releases heat; light is not needed. Respiration and quick lime with water give no light. An assertion that every exothermic reaction gives heat and light is false.",
        },
        {
          title: "Saying all decompositions are endothermic",
          body: "Decompositions are GENERALLY endothermic. Compost formation is an exothermic decomposition; it does not explain the general rule, it is the exception to it.",
        },
      ],
    },
  ],
};
