import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SN_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Materials, Instruments and Forces",
  title: "Materials, Instruments and Forces",
  oneLineDefinition:
    "Common substances have short chemical names and everyday uses, fuels like coal and petroleum come from things that lived long ago, and each instrument measures one thing.",
  whyItMatters:
    "Nine questions are here: six EASY and three MODERATE. Five ask about gases, fuels and chemicals (the gas in soft drinks, the gas in weather balloons, fossil fuels, what petroleum gives us, and H₂O) and four about instruments and gravity (the thermometer twice, the speedometer, and a statement on gravity).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6snma-chemicals",
      name: "Gases, fuels and chemicals",
      intuition:
        "Chemists write short names for substances, like H₂O for water. Fuels such as coal and petroleum are the remains of plants and animals that lived millions of years ago, and once burnt they are gone.",
      definition:
        "- **H₂O** is water (two hydrogen and one oxygen). **CO₂** is carbon dioxide, **O₂** is oxygen and **NaCl** is common salt.\n" +
        "- **Carbon dioxide** is pressed into soft drinks under pressure. When the bottle is opened it comes out as bubbles.\n" +
        "- **Helium** is much lighter than air and does not catch fire, so weather balloons are filled with it.\n" +
        "- **Fossil fuels** (coal, petroleum, natural gas) are the remains of plants and animals buried for millions of years. They cannot be made again quickly, so they are **not renewable**.\n" +
        "- From **petroleum** we get petrol, diesel, kerosene, grease, wax and LPG. **Solar energy** comes from the Sun and **hydel energy** from flowing water, so they do not come from petroleum.",
      table: {
        columns: ["Formula or name", "What it is or where it is used"],
        rows: [
          { cells: ["H₂O", "water"] },
          { cells: ["CO₂", "carbon dioxide; the bubbles in soft drinks"] },
          { cells: ["NaCl", "common salt"] },
          { cells: ["Helium", "a light gas that does not burn; fills weather balloons"] },
          { cells: ["Coal, petroleum, natural gas", "fossil fuels, not renewable"] },
          { cells: ["Petroleum", "gives petrol, diesel, kerosene, grease, wax and LPG"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the chemical formula of common salt?",
        steps: ["Common salt is sodium chloride."],
        answer: "NaCl",
      },
      practiceSet: [
        { prompt: "Which gas makes the bubbles in a soft drink?", answer: "Carbon dioxide" },
        { prompt: "Which light gas that does not catch fire is filled in weather balloons?", answer: "Helium" },
        { prompt: "Why are coal and petroleum called not renewable?", answer: "They take millions of years to form and cannot be made again quickly" },
        { prompt: "What does the formula CO₂ stand for?", answer: "Carbon dioxide" },
      ],
      pyqExampleId: "47a78064-269a-4080-ae35-adc16c0d1f11",
      traps: [
        {
          title: "Solar and hydel energy are not from petroleum",
          body: "Kerosene and grease come from petroleum. Solar energy comes from the Sun and hydel energy from flowing water.",
        },
        {
          title: "Helium, not hydrogen, in safe balloons",
          body: "Hydrogen is also light but catches fire easily. Helium is light and does not burn.",
        },
        {
          title: "Fossil fuels take millions of years",
          body: "Coal and petroleum formed over millions of years, not tens of years, which is why they are not renewable.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6snma-instruments",
      name: "Instruments and gravity",
      intuition:
        "Each instrument is named after what it measures: thermo means heat, baro means weight or pressure, and speedo shows speed. Gravity is the pull of the Earth, and it works on everything, everywhere on Earth.",
      definition:
        "- A **thermometer** measures temperature, including body temperature.\n" +
        "- A **speedometer** shows how fast a vehicle is going; an **odometer** shows how far it has travelled.\n" +
        "- **Gravity** pulls every object everywhere on the Earth towards the ground. It makes things fall and keeps us on the ground.\n" +
        "- Aeroplanes fly **inside** the Earth's gravity: their engines and wings hold them up.",
      table: {
        columns: ["Instrument", "What it measures or does"],
        rows: [
          { cells: ["Thermometer", "temperature"] },
          { cells: ["Barometer", "air pressure"] },
          { cells: ["Speedometer", "speed of a vehicle"] },
          { cells: ["Odometer", "distance a vehicle has travelled"] },
          { cells: ["Lactometer", "purity of milk"] },
          { cells: ["Microscope", "makes tiny things look big"] },
          { cells: ["Telescope", "makes faraway things look near"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which instrument measures air pressure?",
        steps: ["Baro is about pressure: the barometer."],
        answer: "A barometer",
      },
      practiceSet: [
        { prompt: "Which instrument shows how far a car has travelled?", answer: "An odometer" },
        { prompt: "Which instrument tests the purity of milk?", answer: "A lactometer" },
        { prompt: "Which instrument makes tiny things look big?", answer: "A microscope" },
        { prompt: "Which force makes a ball fall back to the ground?", answer: "Gravity" },
      ],
      pyqExampleId: "db73440a-f5cf-40b4-8653-46120f7dfbfe",
      traps: [
        {
          title: "Speedometer and odometer",
          body: "A speedometer shows speed. An odometer shows the distance travelled.",
        },
        {
          title: "Barometer and thermometer",
          body: "A barometer measures air pressure. Temperature is measured with a thermometer.",
        },
        {
          title: "Gravity works everywhere",
          body: "Gravity pulls on every object on every part of the Earth, not only on some places or some materials.",
        },
      ],
    },
  ],
};
