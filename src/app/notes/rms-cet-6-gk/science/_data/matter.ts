import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_SN_MATTER_NOTE: SubtopicNote = {
  subtopicName: "Materials, Water and Forces",
  title: "Materials, Water and Forces",
  oneLineDefinition:
    "Many chemicals have everyday names, fuels come from old buried life or from atoms, water changes state with heat, and forces such as gravity push or pull things.",
  whyItMatters:
    "Seven questions are here: three EASY, three MODERATE and one HARD. Four are about materials (two common names, a fossil fuel and the HARD one on nuclear reactors) and three about water and forces (hail, boiling water and the pull of the Earth).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6snma-materials",
      name: "Common chemicals and fuels",
      intuition:
        "Many chemicals are better known by everyday names. Learn each pair, chemical name and common name, with one use.",
      definition:
        "- **Fossil fuels** (coal, petroleum, natural gas) formed over millions of years from buried plants and animals. They cannot be made again quickly.\n" +
        "- A **nuclear reactor** uses uranium as fuel. A **moderator** (graphite, heavy water or ordinary water) slows its neutrons down.",
      table: {
        columns: ["Chemical", "Common name or use"],
        rows: [
          { cells: ["Methane", "marsh gas"] },
          { cells: ["Sodium chloride", "common salt"] },
          { cells: ["Sodium bicarbonate", "baking soda"] },
          { cells: ["Sodium carbonate", "washing soda (soda ash)"] },
          { cells: ["Calcium oxide", "quicklime"] },
          { cells: ["Sodium thiosulphate", "hypo, used in photography"] },
          { cells: ["Nitrous oxide", "laughing gas"] },
          { cells: ["Silver nitrate", "the ink marked on a voter's finger"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the chemical name of common salt?",
        steps: ["Read the table."],
        answer: "Sodium chloride",
      },
      practiceSet: [
        { prompt: "What is laughing gas?", answer: "Nitrous oxide" },
        { prompt: "What is the chemical name of baking soda?", answer: "Sodium bicarbonate" },
        { prompt: "Which fossil fuel is a gas?", answer: "Natural gas" },
        { prompt: "What is the chemical name of washing soda?", answer: "Sodium carbonate" },
      ],
      pyqExampleId: "ec9f866a-e552-4728-9962-732e41eec417",
      traps: [
        {
          title: "Baking soda and washing soda",
          body: "Baking soda is sodium bicarbonate, used in cooking. Washing soda is sodium carbonate, used for cleaning.",
        },
        {
          title: "Quicklime and slaked lime",
          body: "Quicklime is calcium oxide. Add water and it becomes slaked lime, calcium hydroxide.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6snma-change",
      name: "Water's changes and forces",
      intuition:
        "Heat turns ice into water and water into vapour; cooling turns them back. A force is a push or a pull, and the Earth's pull, gravity, acts on everything.",
      definition:
        "- From the sky: **rain** is water, **snow** is soft ice crystals, **hail** is hard balls of ice from storm clouds.\n" +
        "- Water **boils at 100 degrees Celsius** at sea level and **freezes at 0 degrees Celsius**.\n" +
        "- **Gravity** pulls things towards the centre of the Earth. **Friction** slows a moving thing. A **magnet** pulls iron. **Muscular force** is a push or pull by our body.",
      table: {
        columns: ["Change", "From and to", "Heat"],
        rows: [
          { cells: ["Melting", "ice to water", "added"] },
          { cells: ["Evaporation (boiling when fast)", "water to vapour", "added"] },
          { cells: ["Condensation", "vapour to water", "removed"] },
          { cells: ["Freezing", "water to ice", "removed"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is ice turning into water called?",
        steps: ["Read the table."],
        answer: "Melting",
      },
      practiceSet: [
        { prompt: "What is water vapour turning into water drops called?", answer: "Condensation" },
        { prompt: "At what temperature does water boil at sea level?", answer: "100 degrees Celsius" },
        { prompt: "Which force slows down a ball rolling on the ground?", answer: "Friction" },
        { prompt: "Which force does a magnet put on an iron nail?", answer: "Magnetic force" },
      ],
      pyqExampleId: "80111696-9118-4f14-97b1-f19f478a9450",
      traps: [
        {
          title: "Evaporation does not need boiling",
          body: "Wet clothes dry in the sun at much less than 100 degrees: water evaporates at any temperature. Boiling is evaporation happening fast, all through the water.",
        },
        {
          title: "Weight and mass",
          body: "Weight is gravity's pull on you, so you weigh less on the Moon. Your mass, the amount of matter in you, stays the same.",
        },
      ],
    },
  ],
};
