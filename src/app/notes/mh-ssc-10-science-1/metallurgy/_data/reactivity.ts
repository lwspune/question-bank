import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_MT_REACTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Reactivity Series and Ionic Compounds",
  title: "The Reactivity Series, Displacement and Ionic Compounds",
  oneLineDefinition:
    "Arranging metals by how readily they displace one another from salt solutions gives the reactivity series, from potassium at the top to gold at the bottom; a metal and a nonmetal that exchange electrons form an ionic compound, which is hard, high-melting, water-soluble and conducts when molten or dissolved.",
  whyItMatters:
    "10 questions, four of them from board papers. The board asked metals from the reactivity series figure (2020), why NaCl is ionic with two properties of ionic compounds (2023) and three general properties of ionic compounds (2024). The textbook adds displacement by copper and iron, the more reactive of two metals from their electronic configuration, sorting metals into three groups, and why ionic compounds melt high.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-mt-series",
      name: "The reactivity series of metals",
      intuition:
        "Oxygen, water and acids cannot rank every metal, because many metals do not react with them at all. A displacement contest can: whichever metal pushes another out of its salt solution is the more reactive.",
      definition:
        "- **Reactivity series:** the arrangement of metals in increasing or decreasing order of reactivity, built from many displacement experiments.\n" +
        "- Order from the top: **potassium, sodium, lithium, calcium, magnesium, aluminium, zinc, iron, tin, lead, copper, mercury, silver, gold**.\n" +
        "- The top metals react with water, oxygen and acids; reactivity falls down the series.\n" +
        "- Metals are grouped as **highly reactive**, **moderately reactive** and **less reactive**.\n" +
        "- A metal with fewer electrons in its outermost shell loses them more readily. With configuration 2, 8, 1 sodium is more reactive than magnesium, 2, 8, 2.\n" +
        "- The book lists copper among the moderately reactive metals (iron, zinc, lead, copper) but extracts it as a less reactive metal, so either placing is defended by the book.",
      table: {
        columns: ["Group", "Metals the book names", "What marks them"],
        rows: [
          { cells: ["Highly reactive", "Potassium, sodium, calcium, magnesium, aluminium", "React vigorously; extracted by electrolytic reduction"] },
          { cells: ["Moderately reactive", "Iron, zinc, lead, copper", "Occur as sulphides or carbonates; extracted by reduction of the oxide"] },
          { cells: ["Less reactive", "Gold, silver, platinum (copper is extracted this way)", "Found free in nature, or freed just by heating in air"] },
          { cells: ["Most and least reactive", "Potassium at the top, gold at the bottom", "Ends of the series"] },
        ],
      },
      selfCheckExample: {
        prompt: "Of aluminium and iron, which is higher in the reactivity series, and which of the two is extracted by electrolysis?",
        steps: [
          "The series runs magnesium, aluminium, zinc, iron, so aluminium is higher.",
          "Highly reactive metals like aluminium are extracted by electrolytic reduction; iron's oxide is reduced instead.",
        ],
        answer: "Aluminium is higher, and aluminium is the one extracted by electrolysis",
      },
      practiceSet: [
        { prompt: "Which metal is at the top of the reactivity series?", answer: "Potassium" },
        { prompt: "Name two moderately reactive metals.", answer: "Zinc and iron (also lead)" },
        { prompt: "Metal A has configuration 2, 8, 1 and metal B 2, 8, 2. Which is more reactive?", answer: "A (sodium), as it has to lose only one electron" },
      ],
      pyqExampleId: "a73a99a0-9b03-4c1e-8a53-e29b8747a279",
      traps: [
        {
          title: "Putting aluminium among the moderately reactive",
          body: "The book names aluminium with potassium and sodium as reactive metals, extracted by electrolysis. Its moderately reactive metals are iron, zinc, lead and copper.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-mt-displacement",
      name: "Displacement of one metal by another",
      intuition:
        "Put a more reactive metal into the salt solution of a less reactive one and it takes the other's place, leaving the weaker metal coated out as a solid.",
      definition:
        "- **Rule:** if metal A displaces metal B from the solution of its salt, metal A is **more reactive** than metal B.\n" +
        "- **Book activity:** a clean iron nail in copper sulphate solution gets a copper coating; a copper wire in ferrous sulphate solution shows no change. So iron is more reactive than copper.\n" +
        "- A metal never displaces a metal above it in the series.\n" +
        "- Write the observation too: the displaced metal appears as a coating on the metal dipped in.",
      formula: {
        label: "Displacement reaction",
        latex: "\\text{Metal A} + \\text{salt solution of metal B} \\rightarrow \\text{salt solution of metal A} + \\text{Metal B}",
      },
      authoredExample: {
        prompt: "Zinc granules are dropped into copper sulphate solution. Does a reaction take place? Write the equation.",
        steps: [
          "Zinc is above copper in the reactivity series, so zinc is more reactive.",
          "Zinc displaces copper from its salt: \\(\\text{Zn} + \\text{CuSO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{Cu}\\).",
          "Copper is set free and coats the zinc.",
        ],
        answer: "Yes: \\(\\text{Zn}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{ZnSO}_4(aq) + \\text{Cu}(s)\\)",
      },
      selfCheckExample: {
        prompt: "A copper wire is dipped in ferrous sulphate solution. Will iron be displaced? Why?",
        steps: [
          "Copper is below iron in the reactivity series.",
          "A less reactive metal cannot displace a more reactive one.",
        ],
        answer: "No; copper is less reactive than iron",
      },
      practiceSet: [
        { prompt: "Magnesium ribbon is put in zinc sulphate solution. Write the equation.", answer: "\\(\\text{Mg} + \\text{ZnSO}_4 \\rightarrow \\text{MgSO}_4 + \\text{Zn}\\)" },
        { prompt: "Will silver displace copper from copper sulphate solution?", answer: "No, silver is below copper in the series" },
        { prompt: "What does it mean if metal A displaces metal B from its salt solution?", answer: "Metal A is more reactive than metal B" },
      ],
      pyqExampleId: "272b0613-696f-42e0-9b82-167dd5c39080",
      traps: [
        {
          title: "Displacement the wrong way round",
          body: "Only the higher metal displaces the lower. Copper in ferrous sulphate gives no reaction at all.",
        },
        {
          title: "An equation without the observation",
          body: "When a question asks why a coating or glitter appears, name the metal that is set free and say where it settles, then write the balanced equation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-mt-ionic",
      name: "Ionic compounds and their properties",
      intuition:
        "Sodium hands its single outer electron to chlorine; both now have a complete octet, and the two oppositely charged ions cling to each other so strongly that the solid is hard to melt.",
      definition:
        "- **Ionic compounds** are formed from two units, a **cation** and an **anion**. The electrostatic force of attraction between them is the **ionic bond**. Charges balance, so the compound is electrically neutral.\n" +
        "- The driving force is to attain the electronic configuration of the nearest **noble gas**: metals lose electrons, nonmetals gain them. Sodium gives one electron and chlorine takes it to form sodium chloride, \\(2\\text{Na} + \\text{Cl}_2 \\rightarrow 2\\text{NaCl}\\).\n" +
        "- Ionic compounds are **crystalline**: the regular arrangement of ions gives each a definite crystal shape.\n" +
        "- Because they conduct when fused or dissolved, ionic compounds are called **electrolytes**.",
      table: {
        columns: ["Property", "Reason"],
        rows: [
          { cells: ["Solid and hard", "Strong attraction between oppositely charged ions"] },
          { cells: ["Brittle", "Break into pieces under pressure"] },
          {
            cells: ["High melting and boiling points (NaCl 801 °C, MgO 2852 °C)", "Large energy is needed to overcome the strong attraction"],
            pyqExampleId: "954054dd-897c-459e-b2d2-7af235b78d37",
          },
          { cells: ["Soluble in water, insoluble in kerosene and petrol", "Water molecules orient around the separated ions; kerosene and petrol cannot form such an attraction"] },
          {
            cells: ["Do not conduct as solids; conduct when molten or in water", "Ions cannot leave their places in the solid; they are mobile when molten or dissolved"],
            noteAmber: "Board 2023 asked two properties and board 2024 asked three.",
            pyqExampleId: "fb3bea9d-8f67-4d2f-83e1-7617ac338397",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Solid potassium chloride does not conduct electricity, but its solution in water does. Why?",
        steps: [
          "In the solid the ions are held in fixed places.",
          "In water the compound dissociates and the ions become free to move to the electrodes.",
        ],
        answer: "Its ions are fixed in the solid but mobile in solution",
      },
      practiceSet: [
        { prompt: "Why is an ionic compound electrically neutral?", answer: "The positive and negative charges on its ions balance each other" },
        { prompt: "Why are ionic compounds called electrolytes?", answer: "They conduct electricity in the fused and the dissolved state" },
        { prompt: "Why is sodium chloride insoluble in kerosene?", answer: "Kerosene cannot set up a new attraction with the ions as water does" },
      ],
      pyqExampleId: "fb3bea9d-8f67-4d2f-83e1-7617ac338397",
      traps: [
        {
          title: "Ionic compounds conduct as solids",
          body: "They do not: the ions cannot move in the solid. They conduct only when molten or dissolved in water.",
        },
        {
          title: "A property without its reason",
          body: "In a 3-mark answer, follow each property with its cause, for example high melting point because of the strong attraction between ions.",
        },
      ],
    },
  ],
};
