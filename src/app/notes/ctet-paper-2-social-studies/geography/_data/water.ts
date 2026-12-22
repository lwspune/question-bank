import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_GE_WATER_NOTE: SubtopicNote = {
  subtopicName: "Water",
  title: "Water",
  oneLineDefinition:
    "Water moves endlessly through the water cycle, yet very little of it is fresh and usable, and the ocean's water is always moving as waves, tides and currents.",
  whyItMatters:
    "4 questions, all from Paper II: one from August 2023 and three from the 2026 sittings (two on 8 February, one on 1 March). The papers ask why rainfall matters, what causes water scarcity, what ocean currents are, and why the Gulf Stream is a warm current.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xgewa-scarcity",
      name: "Fresh water, its scarcity and conservation",
      intuition:
        "The Earth is a 'water planet', but almost all of it is salty or frozen. The little that is left must be shared and saved.",
      definition:
        "- About three-fourths of the Earth's surface is water, but ocean water is **saline**. **Fresh water is only about 2.7%** of the total, and most of that is ice. Only about **1% of fresh water** is available and fit for human use.\n" +
        "- Water keeps moving through the **water cycle**: evaporation, condensation, precipitation and run-off. Its total amount on the Earth stays the same.\n" +
        "- **Rainfall** keeps plants and animals alive, brings fresh water to the land and **recharges ground water**, most of which comes from rain.\n" +
        "- **Water scarcity** is caused by **variation in rainfall** (seasonal or yearly), **over-exploitation** of water and **contamination** (pollution) of water sources.\n" +
        "- Water is conserved by **rainwater harvesting**, by forests that slow run-off and refill ground water, by lining canals, by **sprinklers** and **drip irrigation**, and by treating waste water before it reaches rivers.",
      table: {
        columns: ["Factor", "Causes scarcity or saves water"],
        rows: [
          { cells: ["Variation in rainfall", "Causes scarcity"] },
          { cells: ["Over-exploitation of ground and surface water", "Causes scarcity"] },
          { cells: ["Contamination of water", "Causes scarcity"] },
          { cells: ["Water harvesting, drip irrigation, sprinklers", "Saves water"] },
          {
            cells: ["Sufficient rainfall", "Supports life, brings fresh water, recharges ground water; droughts come from too little rain"],
            pyqExampleId: "059bb3fa-7646-4f88-aaa2-f96a58610452",
            noteAmber: "Paper II, 8 February 2026: 'it brings droughts' is the wrong statement.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A village in a dry district has wells that are drying up. Its farmers flood their fields with ground water, and a factory pours waste into the village pond. Name two causes of the village's water scarcity and one remedy.",
        steps: [
          "Flooding fields with ground water is over-exploitation.",
          "Waste in the pond is contamination of a water source.",
          "Drip irrigation (or rainwater harvesting) would save water.",
        ],
        answer: "Over-exploitation and contamination; drip irrigation or rainwater harvesting helps",
      },
      practiceSet: [
        { prompt: "About what share of the Earth's water is fresh?", answer: "About 2.7%" },
        { prompt: "Name the four main steps of the water cycle.", answer: "Evaporation, condensation, precipitation and run-off." },
        { prompt: "Which irrigation method suits dry regions with high evaporation?", answer: "Drip (trickle) irrigation" },
        { prompt: "Where does most ground water come from?", answer: "Rainfall" },
      ],
      pyqExampleId: "8c4694ce-147e-42ae-acf8-5f45c2ef6617",
      traps: [
        {
          title: "Harvesting is a remedy, not a cause",
          body: "Water harvesting collects and stores rain, so it reduces scarcity. In a list of causes, it is the one to leave out.",
        },
        {
          title: "Rain does not bring droughts",
          body: "A drought is a lack of rain. 'Sufficient rainfall brings droughts' is the false statement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgewa-ocean",
      name: "Waves, tides and ocean currents",
      intuition:
        "The sea moves in three ways: up and down (waves), in and out twice a day (tides), and along steady paths across the ocean (currents).",
      definition:
        "- **Waves** are the rise and fall of the water surface, made mostly by **wind**. A **tsunami** is a huge wave set off by an earthquake or volcanic eruption under the sea.\n" +
        "- **Tides** are the regular **rise and fall of the sea twice a day**, caused by the pull of the **Moon** and the Sun. Tides are highest (spring tides) at full moon and new moon.\n" +
        "- **Ocean currents** are **streams of water flowing constantly on the ocean surface in definite directions**.\n" +
        "- **Warm currents** **start near the Equator** and move towards the poles, for example the **Gulf Stream**. **Cold currents** carry water from the polar regions towards the Equator, for example the **Labrador Current**.\n" +
        "- Where warm and cold currents meet, the waters make **some of the best fishing grounds**, and fog often forms.",
      table: {
        columns: ["Movement", "What makes it", "Example"],
        rows: [
          { cells: ["Waves", "Wind", "Breakers on a beach"] },
          { cells: ["Tides", "Pull of the Moon and the Sun", "High tide and low tide twice a day"] },
          {
            cells: ["Warm current", "Water that starts near the Equator and moves poleward", "Gulf Stream"],
            pyqExampleId: "ee0e110c-bc86-4635-8a4f-5b8e2e024221",
            noteAmber: "Paper II, August 2023: warm because it starts near the Equator.",
          },
          { cells: ["Cold current", "Water moving from polar regions towards the Equator", "Labrador Current"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A fishing boat finds very rich catches where a stream of warm water from the south meets a stream of cold water from the north. What are the two streams, and why is the catch rich there?",
        steps: [
          "Steady streams of water moving across the ocean in a fixed direction are ocean currents: one warm, one cold.",
          "Where warm and cold currents meet, the waters make some of the best fishing grounds in the world.",
        ],
        answer: "A warm and a cold ocean current; their meeting place is a rich fishing ground",
      },
      practiceSet: [
        { prompt: "What causes tides?", answer: "The pull of the Moon (and the Sun) on the Earth's water." },
        { prompt: "Is the Labrador Current warm or cold?", answer: "Cold" },
        { prompt: "What sets off a tsunami?", answer: "An earthquake or a volcanic eruption under the sea." },
        { prompt: "On which nights are tides the highest?", answer: "Full moon and new moon nights" },
      ],
      pyqExampleId: "b2191ff7-4d17-43fa-9c7c-b837cf543109",
      traps: [
        {
          title: "Currents are steady, tides are daily",
          body: "Steady streams in definite directions are currents. Tides are the twice-daily rise and fall; waves are the up-and-down movement made by wind.",
        },
        {
          title: "Warm currents are not heated from below",
          body: "A current is warm because it starts in the warm waters near the Equator, not because of hot springs or heat from under the sea floor.",
        },
      ],
    },
  ],
};
