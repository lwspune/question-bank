import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_CF_COMBUSTION_NOTE: SubtopicNote = {
  subtopicName: "Combustion and Fuels",
  title: "Combustion and Fuels",
  oneLineDefinition:
    "Combustion is a substance reacting with oxygen to give heat and light; it needs a fuel, a supporter of combustion (air) and the ignition temperature, and a good fuel gives a lot of heat for each kilogram burnt.",
  whyItMatters:
    "All seven questions of the chapter are on this page: five on combustion itself (ignition temperature, inflammable substances, spontaneous combustion, the safety match, what combustion needs), and two on fuels (the highest calorific value, and burning with too little oxygen).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9cfco-conditions",
      name: "What combustion needs",
      intuition:
        "A fire needs three things at once, like the three sides of a triangle: something to burn, oxygen to burn it with, and enough heat to start it. Take away any one side and the fire goes out; that is how every fire extinguisher works.",
      definition:
        "- Combustion needs a **combustible substance (fuel)**, a **supporter of combustion (oxygen in air)**, and the **ignition temperature**.\n" +
        "- **Ignition temperature**: the **lowest** temperature at which a substance catches fire.\n" +
        "- **Inflammable** substances have a very low ignition temperature and catch fire easily (petrol, LPG, alcohol).\n" +
        "- **Spontaneous combustion**: bursts into flame **by itself** (white phosphorus in air). **Rapid**: burns quickly with heat and light (gas on a stove). **Explosion**: sudden, with sound (crackers).\n" +
        "- A **safety match** has potassium chlorate and antimony trisulphide on its head; the rubbing surface has **powdered glass and red phosphorus**.",
      table: {
        columns: ["Kind of combustion", "Example"],
        rows: [
          { cells: ["Rapid", "LPG on a stove"] },
          { cells: ["Spontaneous", "White phosphorus in air"] },
          { cells: ["Explosion", "Firecrackers"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does a paper cup of water not burn on a flame?",
        steps: ["The water takes the heat away from the paper."],
        answer: "The paper does not reach its ignition temperature",
      },
      practiceSet: [
        { prompt: "Name a supporter of combustion.", answer: "Oxygen (air)" },
        { prompt: "Why is petrol called inflammable?", answer: "Its ignition temperature is very low" },
        { prompt: "Which kind of combustion is the burning of crackers?", answer: "Explosion" },
        { prompt: "Why is water not used on an electrical fire?", answer: "Water conducts electricity" },
      ],
      pyqExampleId: "811136dc-3c56-4468-a9ab-27568cc2f4c5",
      traps: [
        {
          title: "Leaving out the heat",
          body: "A heap of dry paper in open air does not burn until something heats it to its ignition temperature. All the conditions must hold together.",
        },
        {
          title: "Match head against matchbox",
          body: "The chemicals on the match head are not the ones on the rubbing strip. Learn which chemical sits where.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9cfco-fuels",
      name: "Calorific value and burning well",
      intuition:
        "Fuels are judged by how much heat a kilogram of them gives. Hydrogen beats every other fuel, but it is hard to store safely. A fuel also needs plenty of air: starved of oxygen it burns incompletely, gives soot and a poisonous gas, and wastes heat.",
      definition:
        "- **Calorific value**: the heat energy given by burning **1 kg** of a fuel, in **kilojoules per kilogram (kJ/kg)**.\n" +
        "- Order (highest first): **hydrogen** (about 150,000 kJ/kg) > LPG > CNG > petrol > biogas > wood.\n" +
        "- **Complete combustion** (enough oxygen) gives **carbon dioxide** and water. **Incomplete combustion** (too little oxygen) gives poisonous **carbon monoxide** and soot.\n" +
        "- A candle flame has three zones: the **outer (blue, hottest, complete burning)**, the middle (yellow, partial burning) and the inner (dark, unburnt wax vapour).",
      formula: {
        label: "Calorific value",
        latex: "\\text{calorific value} = \\frac{\\text{heat released (kJ)}}{\\text{mass of fuel burnt (kg)}}",
        symbols: [],
      },
      authoredExample: {
        prompt: "Burning 3 kg of a fuel gives 165,000 kJ of heat. Find its calorific value.",
        steps: [
          "Calorific value \\(= \\frac{165000}{3}\\).",
          "\\(= 55000\\) kJ/kg.",
        ],
        answer: "55,000 kJ/kg",
      },
      selfCheckExample: {
        prompt: "Which zone of a candle flame is the hottest?",
        steps: ["The zone where burning is complete."],
        answer: "The outer (blue) zone",
      },
      practiceSet: [
        { prompt: "A fuel has calorific value 40,000 kJ/kg. How much heat do 2.5 kg give?", answer: "100,000 kJ" },
        { prompt: "What gas does wood give when burnt in a closed room with little air?", answer: "Carbon monoxide" },
        { prompt: "Which is the cleaner fuel for vehicles: CNG or diesel?", answer: "CNG" },
        { prompt: "Why is hydrogen not used as a household fuel, despite its high calorific value?", answer: "It is hard to store and transport safely" },
      ],
      pyqExampleId: "893b2215-e49d-4a82-a415-f6bec2ad79ca",
      traps: [
        {
          title: "A stove in a shut room",
          body: "A coal or wood stove in a closed room is dangerous: the gas it gives then stops the blood carrying oxygen. Always read how much air the fuel has.",
        },
        {
          title: "Calorific value per litre",
          body: "Calorific value is heat for each KILOGRAM burnt, measured in kJ/kg.",
        },
      ],
    },
  ],
};
