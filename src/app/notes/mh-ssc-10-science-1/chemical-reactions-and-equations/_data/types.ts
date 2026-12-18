import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_CR_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Chemical Reactions",
  title: "Combination, Decomposition, Displacement and Heat Changes",
  oneLineDefinition:
    "Reactions are sorted by the number of reactants and products: many to one is combination, one to many is decomposition, a more reactive element taking another's place is displacement, and an exchange of ions forming a precipitate is double displacement; each may give out or absorb heat.",
  whyItMatters:
    "35 questions, 24 of them from board papers in every year from 2016 to 2026 except 2017 and 2021. Naming the type of a given reaction is the most common board item: iron or zinc with copper sulphate, silver nitrate with sodium chloride, the decomposition of sugar or limestone, and whether a reaction is endothermic or exothermic. The textbook items define each type, ask for electrolysis and a match-the-column table.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1cr-combination",
      name: "Combination reaction",
      intuition:
        "Two or more things come together and end up as one. Count the products: if there is only one, it is a combination.",
      definition:
        "- When **two or more reactants combine** in a reaction to form a **single product**, it is a **combination reaction**.\n" +
        "- Ammonia gas and hydrogen chloride gas form white smoke of solid ammonium chloride: \\(\\text{NH}_3(g) + \\text{HCl}(g) \\rightarrow \\text{NH}_4\\text{Cl}(s)\\).\n" +
        "- A magnesium strip burns in air to give a white powder, magnesium oxide, as the single product.\n" +
        "- Calcium oxide and water combine to form calcium hydroxide with a large amount of heat: \\(\\text{CaO} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2 + \\text{Heat}\\).",
      table: {
        columns: ["Reactants", "Single product", "Observation"],
        rows: [
          { cells: ["NH₃(g) + HCl(g)", "NH₄Cl(s)", "White smoke at the tip of the glass rod"] },
          { cells: ["CaO + H₂O", "Ca(OH)₂", "Large amount of heat"] },
          { cells: ["C + O₂", "CO₂", "Carbon dioxide from burning coal"] },
        ],
      },
      selfCheckExample: {
        prompt: "A glass rod dipped in ammonia solution is held over a test tube of heated hydrochloric acid. White smoke forms. Name the type of reaction and the product.",
        steps: [
          "Reactants: ammonia gas and hydrogen chloride gas, two substances.",
          "Product: ammonium chloride, a single substance.",
          "Two reactants giving one product is a combination.",
        ],
        answer: "Combination reaction; the product is ammonium chloride, \\(\\text{NH}_4\\text{Cl}\\)",
      },
      practiceSet: [
        { prompt: "What type of reaction is \\(\\text{C} + \\text{O}_2 \\rightarrow \\text{CO}_2\\)?", answer: "Combination: two reactants, one product" },
        { prompt: "How many products does a combination reaction give?", answer: "One" },
        { prompt: "What forms when calcium oxide is added to water?", answer: "Calcium hydroxide, with a large amount of heat" },
      ],
      pyqExampleId: "043e4cf0-d8ff-4d13-aece-92a87a4f5ff8",
      traps: [
        {
          title: "Counting molecules instead of substances",
          body: "In \\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\) the 2 in front of MgO does not make two products. There is one product, magnesium oxide, so it is a combination.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1cr-decomposition",
      name: "Decomposition reaction and electrolysis",
      intuition:
        "One substance breaks apart into two or more simpler ones. Heat, electricity or simply time can do the breaking.",
      definition:
        "- The chemical reaction in which **two or more products** are formed from a **single reactant** is a **decomposition reaction**.\n" +
        "- Heating sugar leaves a black, burnt substance: sugar breaks into carbon and water.\n" +
        "- Strongly heated calcium carbonate gives calcium oxide, which stays behind, and **carbon dioxide**, which turns freshly prepared **lime water milky**.\n" +
        "- Hydrogen peroxide decomposes slowly by itself into water and oxygen.\n" +
        "- Passing **electric current** through acidulated water decomposes it into hydrogen and oxygen. A decomposition by electrical energy is called **electrolysis**.\n" +
        "- In nature, microorganisms decompose organic waste into manure and biogas.",
      table: {
        columns: ["Reactant", "Products", "What causes it"],
        rows: [
          {
            cells: ["CaCO₃(s)", "CaO(s) + CO₂", "Heat (Δ)"],
            pyqExampleId: "eaf2ea17-936a-41ce-a17b-53f1614bc499",
            noteAmber: "Board 2024 asked what information this equation gives.",
          },
          {
            cells: ["2H₂O(l)", "2H₂ + O₂", "Electric current (electrolysis)"],
            pyqExampleId: "ecd44909-8db8-4d64-805d-37ece9a20c58",
            noteAmber: "Board 2026: current through acidulated water causes electrolysis of water.",
          },
          {
            cells: ["2KClO₃(s)", "2KCl(s) + 3O₂", "Heat (Δ)"],
            pyqExampleId: "d0a7f29f-08fd-49a7-ba36-6ce87aff3b73",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Hydrogen peroxide slowly changes into water and oxygen. Write the balanced equation and name the type of reaction.",
        steps: [
          "One reactant, \\(\\text{H}_2\\text{O}_2\\), gives two products, water and oxygen.",
          "Balanced: \\(2\\text{H}_2\\text{O}_2(l) \\rightarrow 2\\text{H}_2\\text{O}(l) + \\text{O}_2\\uparrow\\).",
        ],
        answer: "Decomposition reaction: \\(2\\text{H}_2\\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O} + \\text{O}_2\\)",
      },
      practiceSet: [
        { prompt: "What remains in the test tube after calcium carbonate is strongly heated?", answer: "Calcium oxide powder" },
        { prompt: "Which gas turns freshly prepared lime water milky?", answer: "Carbon dioxide" },
        { prompt: "What do microorganisms produce when they decompose organic waste?", answer: "Manure and biogas" },
      ],
      pyqExampleId: "f0002f75-477f-4ae7-9d9f-d5f67b906b4d",
      traps: [
        {
          title: "Writing decomposition when electrolysis is asked",
          body: "Breaking water with electric current is a decomposition, but its own name is electrolysis. When the blank mentions electric current, the answer is electrolysis.",
        },
        {
          title: "Thinking the solid left behind is the gas",
          body: "When calcium carbonate is heated, carbon dioxide goes to the lime water and calcium oxide stays in the test tube.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1cr-displacement",
      name: "Displacement and double displacement",
      intuition:
        "In displacement a stronger element pushes a weaker one out of its compound. In double displacement two compounds swap partners, and one new pair falls out as a solid.",
      definition:
        "- **Displacement**: the place of the ion of a **less reactive** element in a compound is taken by a **more reactive** element, which forms its own ions.\n" +
        "- Zinc dust in blue copper sulphate solution gives colourless zinc sulphate and copper: \\(\\text{Zn}^{2+}\\) ions take the place of \\(\\text{Cu}^{2+}\\) ions, and copper atoms come out.\n" +
        "- **Iron and lead**, like zinc, displace copper from its compound.\n" +
        "- **Double displacement**: the **ions in the reactants are exchanged** to form a **precipitate**.\n" +
        "- Silver nitrate and sodium chloride exchange silver and sodium ions, giving a **white precipitate of silver chloride**: \\(\\text{AgNO}_3(aq) + \\text{NaCl}(aq) \\rightarrow \\text{AgCl}\\downarrow + \\text{NaNO}_3(aq)\\).",
      table: {
        columns: ["Reaction", "Type", "Sign to look for"],
        rows: [
          {
            cells: ["CuSO₄(aq) + Zn(s) → ZnSO₄(aq) + Cu(s)", "Displacement", "One element takes another's place"],
            pyqExampleId: "c0aee328-c6ab-4cff-98b8-8542bda48757",
            noteAmber: "Board 2024 gave this equation as a multiple-choice question on its type.",
          },
          { cells: ["CuSO₄ + Pb → PbSO₄ + Cu", "Displacement", "Lead takes copper's place"] },
          {
            cells: ["AgNO₃(aq) + NaCl(aq) → AgCl↓ + NaNO₃(aq)", "Double displacement", "Ions exchanged, white precipitate"],
            pyqExampleId: "22c02a8f-9ec5-4e89-be7f-2bd8c0939cfa",
            noteAmber: "Board 2019 asked the type of this reaction, its definition, and the names of the reactants and products.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Complete and name the type: \\(\\text{CuSO}_4(aq) + \\text{Pb}(s) \\rightarrow\\) ____ + ____",
        steps: [
          "Lead, like zinc and iron, displaces copper from its compound.",
          "Lead takes the place of copper: lead sulphate and copper form.",
        ],
        answer: "\\(\\text{CuSO}_4 + \\text{Pb} \\rightarrow \\text{PbSO}_4 + \\text{Cu}\\); a displacement reaction",
      },
      practiceSet: [
        { prompt: "Why can zinc take the place of copper in copper sulphate?", answer: "Zinc is more reactive than copper" },
        { prompt: "What is exchanged in a double displacement reaction?", answer: "The ions of the reactants" },
        { prompt: "What colour is the silver chloride precipitate?", answer: "White" },
      ],
      pyqExampleId: "3e0ed0ee-4d8a-4ebb-b300-6412bb83190b",
      traps: [
        {
          title: "Calling iron with copper sulphate double displacement",
          body: "Only one element, iron, takes the place of copper. Nothing is exchanged between two compounds, so it is a displacement.",
        },
        {
          title: "Calling silver nitrate with sodium chloride displacement",
          body: "Here two compounds swap ions and a precipitate forms. That is double displacement.",
        },
        {
          title: "Expecting copper to displace zinc",
          body: "Only a more reactive element displaces a less reactive one. Copper is less reactive than zinc, so it cannot take zinc's place.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1cr-heat",
      name: "Endothermic and exothermic reactions",
      intuition:
        "Look at where the heat is written. Heat among the products means it came out; Delta over the arrow, or heat among the reactants, means it had to be put in.",
      definition:
        "- In an **exothermic reaction** heat is **given out** when reactants change into products.\n" +
        "- In an **endothermic reaction** heat is **absorbed** from the surroundings or has to be **supplied continuously** from outside.\n" +
        "- Endothermic: \\(\\text{CaCO}_3(s) + \\text{Heat} \\rightarrow \\text{CaO}(s) + \\text{CO}_2(g)\\).\n" +
        "- Exothermic: zinc dust with copper sulphate solution, written with + Heat among the products.\n" +
        "- A strong acid and a strong base react instantaneously; the neutralisation of HCl by NaOH gives out heat.",
      table: {
        columns: ["Reaction", "Where the heat is", "Type"],
        rows: [
          { cells: ["CaCO₃ + Heat → CaO + CO₂", "Supplied (reactant side)", "Endothermic"] },
          {
            cells: ["HCl + NaOH → NaCl + H₂O + Heat", "Given out (product side)", "Exothermic"],
            pyqExampleId: "4512333b-16c9-4df1-be19-d4fe337fc3bd",
            noteAmber: "Board 2025 asked whether three reactions were endothermic or exothermic.",
          },
          { cells: ["2KClO₃ with Δ over the arrow", "Supplied from outside", "Endothermic"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sugar turns into carbon and water only while it is heated over a Bunsen burner. Is the reaction endothermic or exothermic?",
        steps: [
          "The reaction needs heat supplied continuously from outside.",
          "A reaction that takes in heat from outside is endothermic.",
        ],
        answer: "Endothermic",
      },
      practiceSet: [
        { prompt: "Zinc dust is added to copper sulphate solution and the mixture warms up. Endothermic or exothermic?", answer: "Exothermic" },
        { prompt: "What does Δ above the arrow tell you about the type of reaction?", answer: "Heat is supplied from outside, so the reaction is endothermic" },
        { prompt: "On which side of the equation is heat written for an exothermic reaction?", answer: "The product side" },
      ],
      pyqExampleId: "854200b8-9c48-4302-88ac-91b646e21586",
      traps: [
        {
          title: "Reading Delta as heat given out",
          body: "\\(\\Delta\\) over the arrow means heat is supplied. A reaction written that way is endothermic, not exothermic.",
        },
        {
          title: "Calling an exothermic reaction a decomposition",
          body: "Endothermic and exothermic describe heat, not the number of products. \\(\\text{CaO} + \\text{H}_2\\text{O}\\) is a combination and also exothermic.",
        },
      ],
    },
  ],
};
