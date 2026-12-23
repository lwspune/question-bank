import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_ABSORPTION_NOTE: SubtopicNote = {
  subtopicName: "Absorption of Water by Roots from Soil",
  title: "Absorption of Water by Roots: Imbibition, Diffusion, Osmosis and the Factors",
  oneLineDefinition:
    "The three physical steps by which a root hair takes in soil water, in their order, and the soil conditions that speed up or slow down absorption.",
  whyItMatters:
    "5 questions: three from 2026 and two from 2025, two of them MODERATE. The shifts ask the order of the three steps (imbibition, diffusion, osmosis), which step brings water into the cytoplasm (osmosis), the soil temperature for the fastest uptake, and the condition that does NOT favour absorption (poorly aerated soil).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-three-steps",
      name: "Imbibition, then diffusion, then osmosis",
      intuition:
        "Think of water getting into a house: first the doormat soaks it up (imbibition by the wall), then it spreads across the floor to the inner door (diffusion to the membrane), then it is let in through a door that checks who enters (osmosis across the membrane).",
      definition:
        "A root hair takes in water by **three physical processes in a fixed order**: **imbibition → diffusion → osmosis**.\n\n" +
        "- **Imbibition:** the **pectin and cellulose** of the cell wall are hydrophilic colloids; they adsorb water and swell, with no solution formed. The adsorbing substance is the **imbibant**, the water taken up is the **imbibate**.\n" +
        "- **Diffusion:** water spreads through the **freely permeable cell wall**, from higher to lower concentration, and reaches the **interface of the cell wall and the plasma membrane**.\n" +
        "- **Osmosis:** the cell sap is stronger than soil water, so water crosses the **selectively permeable plasma membrane** into the **cytoplasm**.\n" +
        "- Once water enters, the root hair cell gains **turgor pressure** and its **DPD falls**. The next cortical cell now has the higher DPD and draws water on, so a **gradient of suction pressure (DPD)** builds inward from the epiblema.",
      table: {
        columns: ["Step", "Where the water goes", "Process"],
        rows: [
          { cells: ["1", "Soil into the cell wall", "Imbibition"] },
          {
            cells: ["2", "Through the wall to the wall and membrane interface", "Diffusion"],
            noteAmber: "9 April 2025 Shift II paired this step with step 3 as two statements, both correct.",
            pyqExampleId: "0834a9aa-c6b8-448d-81a2-a20b4ea75b3b",
          },
          { cells: ["3", "From the interface into the cytoplasm", "Osmosis"], pyqExampleId: "c4479508-64e9-40bc-8f2a-a5e1f79754be" },
          { cells: ["After entry", "On to the next cortical cell", "Turgor rises, DPD falls, gradient forms"], pyqExampleId: "c4845575-88cd-4a3b-b56f-37163dc90f36" },
        ],
      },
      pyqExampleId: "4e9ea40c-681f-459a-ab53-87c90af65142",
      selfCheckExample: {
        prompt: "Dry raisins dropped in pure water swell. Which of the three steps is the first to start in a raisin skin, and what substances in a root hair do the same job?",
        steps: [
          "Dry hydrophilic material adsorbs water and swells: that is imbibition.",
          "In a root hair the wall's pectin and cellulose are the hydrophilic colloids that imbibe.",
        ],
        answer: "Imbibition, done in the root hair by the pectin and cellulose of its wall.",
      },
      practiceSet: [
        { prompt: "What is the substance that adsorbs water during imbibition called?", answer: "The imbibant" },
        { prompt: "Through which structure does osmosis carry water into the root hair cytoplasm?", answer: "The selectively permeable plasma membrane" },
        { prompt: "When a root hair cell takes in water, what happens to its turgor pressure and its DPD?", answer: "Turgor pressure rises; DPD falls" },
        { prompt: "Is the root hair cell wall freely permeable or selectively permeable?", answer: "Freely permeable" },
      ],
      traps: [
        {
          title: "Diffusion comes before osmosis",
          body: "The option 'Diffusion → Osmosis → Imbibition' catches a student who knows the words but not the order. The wall imbibes **first**, diffusion carries water to the membrane, and **osmosis is last**.",
        },
        {
          title: "Protoxylem, not metaxylem, touches the pericycle",
          body: "A statement list may say metaxylem lies next to the pericycle. In a root the **protoxylem** is close to the pericycle.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-absorb-factors",
      name: "What speeds up or slows down water absorption",
      intuition:
        "A root drinks best when the soil is moist but airy, mild in temperature and low in salt, and when the leaves above are losing water fast and pulling for more.",
      definition:
        "- **Capillary water** must be present.\n" +
        "- Absorption is **fastest at a soil temperature of about 20 to 30 °C**.\n" +
        "- A **high solute concentration** in soil water **lowers** absorption; a low one favours it.\n" +
        "- **Poorly aerated** soil gives a **poor** rate (roots get too little oxygen).\n" +
        "- **Faster transpiration** speeds up absorption in irrigated soil.",
      table: {
        columns: ["Condition", "Effect on absorption"],
        rows: [
          { cells: ["Capillary water present", "Essential, favours it"] },
          {
            cells: ["Soil at 20 to 30 °C", "Maximum rate"],
            noteAmber: "9 April 2025 Shift I gave 40 to 60 °C as the false range.",
            pyqExampleId: "4fe306e9-7b75-434a-a2aa-dd4ec29e2626",
          },
          { cells: ["Low solute concentration in soil water", "Favours it"] },
          { cells: ["High solute concentration in soil water", "Lowers it"] },
          { cells: ["Poorly aerated soil", "Lowers it"] },
          { cells: ["High transpiration rate", "Speeds it up"] },
        ],
      },
      pyqExampleId: "e6aa88a1-2150-4536-aab2-717d4c0798dc",
      selfCheckExample: {
        prompt: "A field is over-fertilised and the soil water becomes very salty. Why do the crop plants wilt even though the soil is wet?",
        steps: [
          "A high solute concentration in soil water lowers the water absorption by roots.",
          "Less water enters than the leaves lose, so the plants wilt.",
        ],
        answer: "Salty soil water cuts the rate of water absorption.",
      },
      practiceSet: [
        { prompt: "Which kind of soil water must be present for absorption?", answer: "Capillary water" },
        { prompt: "How does a rise in the transpiration rate affect water absorption?", answer: "It increases absorption" },
        { prompt: "Between what soil temperatures is water absorption at its maximum?", answer: "About 20 to 30 °C" },
        { prompt: "Does a high concentration of solutes in soil water raise or lower absorption?", answer: "Lowers it" },
      ],
      traps: [
        {
          title: "Higher temperature is not always faster",
          body: "A statement of 40 to 60 °C sounds like 'more heat, more uptake'. The best range is **20 to 30 °C**.",
        },
        {
          title: "Wet but airless soil",
          body: "Waterlogged or **poorly aerated** soil looks full of water, yet it **does not favour** absorption, because the roots are short of oxygen.",
        },
      ],
    },
  ],
};
