import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_HT_HUMIDITY_NOTE: SubtopicNote = {
  subtopicName: "Dew Point and Humidity",
  title: "Humidity, Saturated Air and Dew Point",
  oneLineDefinition:
    "Air can hold only a limited amount of water vapour at a given temperature; absolute humidity measures the vapour present, relative humidity compares it with the amount that would saturate the air, and the dew point is the temperature at which the air becomes saturated.",
  whyItMatters:
    "5 questions, two of them from board papers: the quantity that measures the vapour content of air (2020) and how air feels when the relative humidity is above or below 60% (2023). The textbook adds how to tell whether air is saturated, the word for the amount of vapour in air, and droplets on a cold bottle compared with dew.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ss1-ht-relhumidity",
      name: "Absolute humidity, saturation and relative humidity",
      intuition:
        "Air is like a sponge that can soak up only so much water vapour, and a cold sponge holds less than a warm one. How full the sponge is decides whether the day feels sticky or dry.",
      definition:
        "- The moisture in the atmosphere is called **humidity**.\n" +
        "- At a given temperature, a given volume of air can hold only a **limited** amount of vapour. Air holding the **maximum** is **saturated**; holding less, it is **unsaturated**. The excess vapour turns into water droplets.\n" +
        "- Warm air can hold more: 1 kg of dry air holds up to **49 g** of vapour at **40 °C** but only **14.7 g** at **20 °C**.\n" +
        "- **Absolute humidity:** the mass of vapour in a unit volume of air, generally in **kg/m³**. It measures the vapour content of the air.\n" +
        "- **Relative humidity:** the ratio of the actual mass of vapour in the air to the mass needed to saturate it, at that temperature.\n" +
        "- **Dew point:** cool unsaturated air and it becomes saturated at a certain temperature, the **dew point temperature**. The relative humidity at the dew point is **100%**.\n" +
        "- Relative humidity **more than 60%**: the air feels **humid**. **Less than 60%**: the air feels **dry**.",
      formula: {
        label: "Relative humidity",
        latex: "\\%\\ \\text{RH} = \\dfrac{\\text{actual mass of vapour in a given volume}}{\\text{mass of vapour needed to saturate that volume}} \\times 100",
      },
      authoredExample: {
        prompt: "At 20 °C, 1 kg of dry air can hold 14.7 g of water vapour. If the air holds 7.35 g per kg, find its relative humidity.",
        steps: [
          "Given: actual vapour = 7.35 g, vapour needed to saturate = 14.7 g.",
          "Formula: \\(\\%\\ \\text{RH} = \\dfrac{\\text{actual}}{\\text{saturating}} \\times 100\\).",
          "\\(\\%\\ \\text{RH} = \\dfrac{7.35}{14.7} \\times 100 = 50\\%\\).",
        ],
        answer: "50%",
      },
      selfCheckExample: {
        prompt: "At 40 °C, 1 kg of dry air can hold 49 g of vapour. Air at 40 °C holds 34.3 g per kg. Find its relative humidity.",
        steps: [
          "\\(\\%\\ \\text{RH} = \\dfrac{34.3}{49} \\times 100\\).",
          "\\(= 0.7 \\times 100 = 70\\%\\).",
        ],
        answer: "70%",
      },
      practiceSet: [
        { prompt: "What is the relative humidity of air at its dew point?", answer: "100%" },
        { prompt: "In what unit is absolute humidity generally measured?", answer: "kg/m³" },
        { prompt: "Does air at a low temperature need more or less vapour to become saturated?", answer: "Less" },
      ],
      pyqExampleId: "8b281872-762f-48dd-933e-da6de3ddb032",
      traps: [
        {
          title: "Absolute and relative humidity mixed up",
          body: "Absolute humidity is the mass of vapour per unit volume. Relative humidity is a ratio (a percentage) that also depends on the temperature of the air.",
        },
        {
          title: "Humid air means more vapour, always",
          body: "How humid air feels depends on how close the vapour is to saturation, so it depends on temperature as well as the amount of vapour.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ht-dew",
      name: "Dew, droplets on a cold bottle and the white trail of a plane",
      intuition:
        "The water on the outside of a cold bottle does not leak out of the bottle. It comes out of the air, which is cooled until it cannot hold all its vapour.",
      definition:
        "- Take a bottle of cold water out of a refrigerator: **drops of water** form on its outer surface. In the early morning, droplets collect on **leaves, grass and vehicle window glass**.\n" +
        "- Both show that **water vapour is present in the air**.\n" +
        "- **Reason:** when air cools, it becomes **saturated** with vapour, and the **excess vapour turns into tiny droplets**. The dew point is decided by the amount of vapour in the air.\n" +
        "- **White trail behind a plane** (winter, clear sky): vapour from the engine condenses and forms clouds. If the air has more relative humidity, the trail takes a long time to disappear; with less, the trail is small or does not form.",
      table: {
        columns: ["Observation", "Explanation"],
        rows: [
          {
            cells: ["Drops on a cold bottle from the refrigerator", "Air near the bottle cools, becomes saturated, excess vapour condenses"],
            pyqExampleId: "fba5bfe4-6e93-47ae-958e-cdfa0a4e3ee3",
          },
          { cells: ["Dew on leaves, grass, window glass in the morning", "The same: cooled air becomes saturated and vapour condenses"] },
          { cells: ["White trail behind a plane lasts long", "Surrounding air has high relative humidity"] },
        ],
      },
      practiceSet: [
        { prompt: "What decides the dew-point temperature of air?", answer: "The amount of vapour in the air" },
        { prompt: "When is the white trail behind a plane small or absent?", answer: "When the relative humidity of the surrounding air is low" },
      ],
      pyqExampleId: "fba5bfe4-6e93-47ae-958e-cdfa0a4e3ee3",
      traps: [
        {
          title: "Water seeping out of the bottle",
          body: "The drops come from the vapour in the air, which condenses on the cold surface. Nothing passes through the glass.",
        },
      ],
    },
  ],
};
