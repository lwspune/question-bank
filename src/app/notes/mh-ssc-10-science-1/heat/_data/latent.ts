import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_HT_LATENT_NOTE: SubtopicNote = {
  subtopicName: "Heat, Change of State and Latent Heat",
  title: "Change of State, Latent Heat, Regelation and the Unit of Heat",
  oneLineDefinition:
    "While a substance changes its state it absorbs or gives off heat at constant temperature; this hidden heat is latent heat, and pressure lowers the melting point of ice, which explains regelation.",
  whyItMatters:
    "12 questions, six of them from board papers. The board asked to explain the temperature versus time graph of heating ice (2019, 2024), what regelation is and the effect of pressure on the melting point of ice (2024, 2026), the SI unit of heat (2024) and a match on the thermometer (2026). The textbook adds what latent heat is, its role in a change of state, the temperature interval chosen for the calorie, and the ammonia needed to make ice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ht-graph",
      name: "Heating ice: the temperature versus time graph",
      intuition:
        "Heat a beaker of ice and watch the thermometer. It sits at 0 °C for a long time even though the burner is on, then climbs, then sits again at 100 °C. The flat parts are where the heat is busy changing the state.",
      definition:
        "- Heat ice in a beaker and record the temperature every minute. The temperature of the mixture stays at **0 °C** till all the ice melts, then rises to **100 °C**, then stays at 100 °C till all the water turns into steam.\n" +
        "- **Line AB:** ice turns into water at a **constant temperature** (0 °C, the **melting point** of ice). The ice keeps absorbing heat.\n" +
        "- **Line BC:** the temperature of water rises from **0 °C to 100 °C**.\n" +
        "- **Line CD:** water turns into steam at a constant temperature (100 °C, the **boiling point**). Heat is absorbed but the temperature does not change.\n" +
        "- On a flat line the heat is used to weaken (melting) or break (boiling) the bonds between the molecules, not to raise the temperature.",
      table: {
        columns: ["Part of the graph", "What happens", "State"],
        rows: [
          {
            cells: ["AB (flat at 0 °C)", "Ice melts; heat absorbed at constant temperature", "Ice and water (solid and liquid)"],
            pyqExampleId: "a2f3fab2-2fe4-405a-a10c-1e1b65f5d028",
            noteAmber: "Board 2024 asked what the graph, line AB and line BC represent.",
          },
          { cells: ["BC (rising)", "Temperature of water rises from 0 °C to 100 °C", "Water (liquid)"] },
          {
            cells: ["CD (flat at 100 °C)", "Water boils; heat absorbed at constant temperature", "Boiling water and vapour"],
            pyqExampleId: "8e93eb04-fa47-4b04-b3e1-59fa46d5cbbf",
            noteAmber: "Board 2019 asked to explain the whole graph.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "During the boiling of water the burner keeps supplying heat, yet the thermometer does not rise. Where does the heat go?",
        steps: [
          "At the boiling point the heat is absorbed by the water.",
          "It is used to break the bonds between the molecules of the liquid and turn it into gas.",
        ],
        answer: "It breaks the bonds between molecules and turns the water into steam, so the temperature stays constant",
      },
      practiceSet: [
        { prompt: "What is the boiling point of a liquid?", answer: "The constant temperature at which the liquid turns into gas" },
        { prompt: "Do the melting point and boiling point of a substance depend on atmospheric pressure?", answer: "Yes, and so does its latent heat" },
      ],
      pyqExampleId: "a2f3fab2-2fe4-405a-a10c-1e1b65f5d028",
      traps: [
        {
          title: "Saying the temperature rises during melting",
          body: "On AB and CD heat is absorbed but the temperature stays constant. Only BC shows a rise.",
        },
        {
          title: "Explaining the graph line by line without the states",
          body: "For each line write what happens, the temperature and the state (ice + water, water, water + vapour).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-ht-latentheat",
      name: "Latent heat of fusion and of vapourization",
      intuition:
        "Latent means hidden. The heat goes in, but the thermometer cannot see it, because it is spent on pulling the molecules apart instead of making them move faster.",
      definition:
        "- **Latent heat of fusion:** the heat absorbed at constant temperature while a **solid turns into a liquid**.\n" +
        "- **Specific latent heat of fusion:** the heat absorbed at constant temperature by **unit mass** of a solid to turn into liquid. For ice: **80 cal/g** (333 kJ/kg).\n" +
        "- **Latent heat of vapourization:** the heat absorbed at constant temperature while a **liquid turns into a gas**. For water: **540 cal/g** (2256 kJ/kg).\n" +
        "- In the reverse changes (gas to liquid, liquid to solid) the **same latent heat is given off**.\n" +
        "- Melting point, boiling point and latent heat **depend on atmospheric pressure**; different substances have different values.\n" +
        "- Heat for a change of state: \\(Q = m \\times L\\).",
      formula: {
        label: "Heat for a change of state",
        latex: "Q = m \\times L",
        symbols: [
          { symbol: "\\(m\\)", meaning: "mass that changes its state" },
          { symbol: "\\(L\\)", meaning: "specific latent heat (80 cal/g for ice, 540 cal/g for water)" },
        ],
      },
      authoredExample: {
        prompt: "How much heat is needed to melt 40 g of ice at 0 °C into water at 0 °C?",
        steps: [
          "Given: \\(m = 40\\ \\text{g}\\), \\(L_{melt} = 80\\ \\text{cal/g}\\).",
          "Formula: \\(Q = m \\times L_{melt}\\).",
          "\\(Q = 40 \\times 80 = 3200\\ \\text{cal}\\).",
        ],
        answer: "3200 cal",
      },
      selfCheckExample: {
        prompt: "How much heat is given off when 10 g of steam at 100 °C turns into water at 100 °C?",
        steps: [
          "Condensation gives off the latent heat of vapourization.",
          "\\(Q = m \\times L_{vap} = 10 \\times 540 = 5400\\ \\text{cal}\\).",
        ],
        answer: "5400 cal given off",
      },
      practiceSet: [
        { prompt: "How much ice at 0 °C can be melted by 1600 cal?", answer: "\\(m = \\dfrac{1600}{80} = 20\\ \\text{g}\\)" },
        { prompt: "Define specific latent heat of vapourization.", answer: "The heat absorbed at constant temperature by unit mass of a liquid to turn into gas" },
        { prompt: "Where does the heat absorbed by ice while melting go?", answer: "Into weakening the bonds between its molecules, so the temperature does not rise" },
      ],
      pyqExampleId: "525b9769-4551-4cc0-8d25-8232c344049c",
      traps: [
        {
          title: "Latent heat absorbed in every change",
          body: "Melting and boiling absorb latent heat; condensing and freezing give the same heat off.",
        },
        {
          title: "Using the wrong latent heat",
          body: "Melting ice uses 80 cal/g; turning water into steam uses 540 cal/g. Check which change the question is about.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ht-regelation",
      name: "Regelation",
      intuition:
        "Press hard on ice and it melts a little even at 0 °C; let go and it freezes again. That is why a wire can cut through a block of ice and leave it whole.",
      definition:
        "- **Activity:** hang two equal weights on the ends of a metal wire placed on a slab of ice. The wire gradually goes through the slab and comes out below, but the **slab does not break**.\n" +
        "- **Regelation:** the phenomenon in which ice turns into liquid because of applied pressure and turns back into ice once the pressure is removed.\n" +
        "- **Effect of pressure:** pressure **lowers the melting point of ice below 0 °C**, so the ice under the wire melts at 0 °C. When the pressure is removed, the melting point returns to 0 °C and the water freezes again above the wire.\n" +
        "- **Examples:** an ice-ball made by pressing shredded ice round the tip of a stick; two pieces of ice pressed together stick to each other.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Regelation", "Ice melts under pressure and refreezes when the pressure is removed"],
            pyqExampleId: "593ff3b3-84d3-42d0-ad19-4e8071311c26",
            noteAmber: "Board 2026 asked its meaning, the effect of pressure and an example; 2024 showed the wire-and-ice figure.",
          },
          { cells: ["Effect of pressure on melting point of ice", "Lowered below 0 °C"] },
          {
            cells: ["Wire through ice slab", "Wire passes through, the slab does not break"],
            pyqExampleId: "c78e9491-8b17-4c78-b689-cf725e08960f",
          },
          { cells: ["Examples", "Ice-ball from shredded ice; two ice pieces stick when pressed"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does the ice slab not break when the loaded wire passes through it?", answer: "The ice below the wire melts under pressure and the water refreezes above the wire once the pressure is removed" },
        { prompt: "Why do two pieces of ice pressed together stick to each other?", answer: "The ice melts at the pressed surface and refreezes when the pressure is released (regelation)" },
      ],
      pyqExampleId: "593ff3b3-84d3-42d0-ad19-4e8071311c26",
      traps: [
        {
          title: "Pressure raises the melting point",
          body: "Pressure lowers the melting point of ice below 0 °C. That is why ice under the wire melts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ht-heatunit",
      name: "Units of heat: joule and calorie",
      intuition:
        "Heat is energy, so its SI unit is the joule. The older calorie is tied to warming water, and the book even says exactly which degree of warming it means.",
      definition:
        "- SI unit of heat: **joule (J)**, named after **James Prescott Joule**. CGS unit: **calorie (cal)**.\n" +
        "- **1 cal:** the heat needed to raise the temperature of **1 g of water by 1 °C, from 14.5 °C to 15.5 °C**.\n" +
        "- **1 kcal:** the heat needed to raise **1 kg of water by 1 °C**, from 14.5 °C to 15.5 °C. **1 kcal = 1000 cal**.\n" +
        "- A fixed interval is named because heating 1 kg of water by 1 °C in another range needs a slightly different amount of heat.\n" +
        "- **1 cal = 4.18 J**.\n" +
        "- Temperature is measured with a **thermometer**.",
      table: {
        columns: ["Quantity", "Unit or value"],
        rows: [
          {
            cells: ["SI unit of heat", "Joule (J)"],
            pyqExampleId: "fbcd801a-2ae8-4a1a-9d7b-e64620a08500",
            noteAmber: "Board 2024 MCQ: joule, not calorie (CGS unit) or cal/g °C (unit of specific heat).",
          },
          { cells: ["CGS unit of heat", "Calorie (cal)"] },
          { cells: ["Interval used to define 1 cal", "14.5 °C to 15.5 °C"] },
          { cells: ["1 kcal", "1000 cal"] },
          { cells: ["1 cal", "4.18 J"] },
          {
            cells: ["Thermometer", "Measures temperature"],
            pyqExampleId: "e899b228-3345-4f11-b490-3472d5865ee1",
          },
        ],
      },
      practiceSet: [
        { prompt: "Define 1 kcal of heat.", answer: "The heat needed to raise the temperature of 1 kg of water by 1 °C, from 14.5 °C to 15.5 °C" },
        { prompt: "After whom is the SI unit of heat named?", answer: "James Prescott Joule" },
        { prompt: "Express 2 kcal in calorie.", answer: "2000 cal" },
      ],
      pyqExampleId: "fbcd801a-2ae8-4a1a-9d7b-e64620a08500",
      traps: [
        {
          title: "Calorie defined without the temperature interval",
          body: "The definition must say from 14.5 °C to 15.5 °C, because the heat needed is slightly different in other ranges.",
        },
      ],
    },
  ],
};
