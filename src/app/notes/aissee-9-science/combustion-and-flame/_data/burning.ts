import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CF_BURNING_NOTE: SubtopicNote = {
  subtopicName: "Burning, Flames and Fuels",
  title: "Burning, Flames and Fuels",
  oneLineDefinition:
    "Combustion is a substance reacting with oxygen to give heat, and it starts only at the ignition temperature; a flame has three zones, the outer blue one hottest; and a fuel's calorific value is the heat from burning 1 kg of it.",
  whyItMatters:
    "All seven questions of the chapter are on this page: 4 EASY and 3 MODERATE. Four are on combustion (what it is, rapid combustion, ignition temperature, and which fuel has the highest), and three on flames and fuels (the zones of a flame, and calorific value with its unit).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9cfbu-combustion",
      name: "Combustion and ignition temperature",
      intuition:
        "Hold a burning match to a piece of paper and it catches at once. Hold the same match to a lump of coal and nothing happens. Paper catches fire at a much lower temperature than coal does. A fire needs three things together: something that burns, air, and enough heat.",
      definition:
        "- **Combustion** is a chemical process in which a substance **reacts with oxygen** and gives off **heat** (and often light).\n" +
        "- Substances that burn are **combustible** (wood, paper, kerosene, LPG). Stone, glass and iron nails are **non-combustible**.\n" +
        "- A fire needs **fuel**, **air (oxygen)** and **heat** to reach the ignition temperature.\n" +
        "- **Ignition temperature:** the **lowest** temperature at which a substance catches fire. It keeps burning only while its temperature is **equal to or higher than** the ignition temperature.\n" +
        "- Substances with a **very low ignition temperature**, such as **petrol, alcohol and LPG**, are **inflammable**. **Coal** has a **high** ignition temperature.\n" +
        "- **Rapid combustion:** a gas such as LPG burns quickly, giving heat and light. **Spontaneous combustion:** a material **suddenly bursts into flames** on its own, as phosphorus does in air. **Explosion:** a sudden burning with heat, light and sound, as in crackers.",
      table: {
        columns: ["Kind of combustion", "What happens", "Example"],
        rows: [
          { cells: ["Rapid", "burns quickly, giving heat and light", "LPG on a gas stove"] },
          { cells: ["Spontaneous", "bursts into flames on its own", "white phosphorus in air"] },
          { cells: ["Explosion", "sudden burning with heat, light and sound", "a cracker"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the lowest temperature at which a substance catches fire called?",
        steps: ["That temperature is the substance's ignition temperature."],
        answer: "Its ignition temperature",
      },
      practiceSet: [
        { prompt: "Which has a higher ignition temperature: kerosene or coal?", answer: "Coal" },
        { prompt: "Name three things a fire needs.", answer: "Fuel, air (oxygen) and heat" },
        { prompt: "What kind of combustion is it when a material suddenly bursts into flames on its own?", answer: "Spontaneous combustion" },
        { prompt: "Are petrol and alcohol inflammable or non-combustible?", answer: "Inflammable" },
      ],
      pyqExampleId: "72c6b90c-7d6f-4848-8fb9-6686561da820",
      traps: [
        {
          title: "Equal to counts",
          body: "A substance burns while its temperature is equal to or higher than its ignition temperature. Being exactly at the ignition temperature is enough.",
        },
        {
          title: "Coal is hard to light",
          body: "Petrol, alcohol and kerosene catch fire easily. Coal needs strong heating first, so it has the highest ignition temperature of these.",
        },
        {
          title: "Rapid and spontaneous",
          body: "Rapid combustion is a gas burning quickly with heat and light. Bursting into flames on its own is spontaneous combustion.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9cfbu-flame",
      name: "The flame and fuels",
      intuition:
        "Look closely at a candle flame: a dark centre round the wick, a bright yellow middle, and a faint blue edge. Hold a glass plate in the yellow part and it turns black with soot, because carbon there has not burnt fully. The faint blue outer edge is where burning is complete, and it is the hottest part.",
      definition:
        "- Substances that **vaporise** while burning (wax, kerosene) give **flames**. Charcoal glows but gives no flame.\n" +
        "- **Innermost zone:** dark, unburnt wax vapour, the **least hot**.\n" +
        "- **Middle zone:** yellow and **luminous**, partial burning, with **unburnt carbon particles** (soot).\n" +
        "- **Outer zone:** blue and **non-luminous**, complete burning, the **hottest**. Goldsmiths use it to melt gold.\n" +
        "- A **blue** flame is used for **heating**; a yellow flame is sooty and less hot.\n" +
        "- **Calorific value:** the heat produced by the **complete combustion of 1 kg** of a fuel. Its unit is **kilojoule per kg (kJ/kg)**.\n" +
        "- A good fuel is cheap, easily available, burns at a steady rate, has a **high calorific value** and leaves no harmful products.",
      table: {
        columns: ["Fuel", "Calorific value (kJ/kg)"],
        rows: [
          { cells: ["Cow dung cake", "6,000 to 8,000"] },
          { cells: ["Wood", "17,000 to 22,000"] },
          { cells: ["Coal", "25,000 to 33,000"] },
          { cells: ["Petrol, kerosene, diesel", "about 45,000"] },
          { cells: ["LPG", "about 55,000"] },
          { cells: ["Hydrogen", "about 150,000 (the highest)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which zone of a candle flame is the hottest?",
        steps: ["The outer blue zone burns completely, so it is the hottest."],
        answer: "The outer, non-luminous (blue) zone",
      },
      practiceSet: [
        { prompt: "In what unit is the calorific value of a fuel measured?", answer: "Kilojoule per kg (kJ/kg)" },
        { prompt: "Which zone of a flame has unburnt carbon particles?", answer: "The middle, luminous (yellow) zone" },
        { prompt: "Which fuel in the common list has the highest calorific value?", answer: "Hydrogen" },
        { prompt: "Which flame is better for heating: yellow or blue?", answer: "Blue" },
      ],
      pyqExampleId: "5d0768e3-185f-4f7c-8874-a8fb9a8c209a",
      traps: [
        {
          title: "Yellow flames are not for heating",
          body: "A yellow flame has unburnt carbon, so it is sooty and less hot. Heating is done with the blue, completely burning flame.",
        },
        {
          title: "The bright zone is not the hottest",
          body: "The yellow zone gives the most light, but the faint blue outer zone has the highest temperature.",
        },
        {
          title: "Calorific value is per kilogram",
          body: "Calorific value is heat for each kilogram burnt, so its unit is kJ/kg, not plain joules or kilojoules.",
        },
      ],
    },
  ],
};
