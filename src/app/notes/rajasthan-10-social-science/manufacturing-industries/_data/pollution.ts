import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_MI_POLLUTION_NOTE: SubtopicNote = {
  subtopicName: "Industrial Pollution and its Control",
  title: "Industrial Pollution and its Control",
  oneLineDefinition:
    "Industries pollute air, water, land and noise; water is polluted mainly by industrial wastes and effluents let into rivers and by hot water drained before cooling, and treatment and recycling reduce it.",
  whyItMatters:
    "1 question, a one-line answer in 2024 asking for two main causes of water pollution. Give two different causes from the book, such as industrial effluents and hot water from thermal plants.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxmi-water-pollution",
      name: "Water pollution: its causes and its control",
      intuition:
        "A factory takes in clean water and gives back water full of dyes, acids or heat. When that water reaches a river, fish die and people downstream drink the poison. Stopping it means cleaning the water before it leaves the factory.",
      definition:
        "- Industry pollutes in **four ways**, the air, the water, the land, and through noise, and the book counts thermal power plants among the polluting units.\n" +
        "- **Water pollution** is caused by **organic and inorganic industrial wastes and effluents** discharged into rivers. The main culprits are **paper, pulp, chemical, textile and dyeing industries, petroleum refineries, tanneries and electroplating** units.\n" +
        "- They let out **dyes, detergents, acids, salts and heavy metals like lead and mercury**, pesticides, fertilisers, synthetic chemicals, plastics and rubber into the water.\n" +
        "- **Thermal pollution** of water: factories and thermal plants let their **hot water** flow into ponds and rivers while it is still hot, **without cooling it first**.\n" +
        "- **Soil and water pollution are linked:** rain water seeps through dumped wastes and carries pollutants into the ground water.\n" +
        "- **Control:** reuse and recycle water in two or more stages; harvest rain water; **treat hot water and effluents** before releasing them. Effluents are treated in three phases: **primary** (mechanical: screening, grinding, flocculation, sedimentation), **secondary** (biological) and **tertiary** (biological, chemical and physical, including recycling of waste water).",
      table: {
        columns: ["Cause of water pollution", "Where it comes from"],
        rows: [
          {
            cells: ["Industrial wastes and effluents", "Paper, pulp, chemical, textile, dyeing, refinery, tannery and electroplating units"],
            noteAmber: "Board 2024 asked for two main causes of water pollution.",
            pyqExampleId: "2ac1c5a5-7309-4d57-bdc5-fd634e98f716",
          },
          { cells: ["Heavy metals", "Lead and mercury let out by industries"] },
          { cells: ["Hot water (thermal pollution)", "Factories and thermal plants draining water before cooling"] },
          { cells: ["Pollutants from dumped waste", "Rain water carrying them down to the ground water"] },
        ],
        caption: "Every litre of waste water discharged by industry pollutes about eight times as much fresh water.",
      },
      selfCheckExample: {
        prompt: "Suggest two ways in which a factory can reduce the water pollution it causes.",
        steps: [
          "Reuse and recycle its water in two or more successive stages.",
          "Treat its hot water and effluents before releasing them into rivers and ponds.",
        ],
        answer: "Recycle its water, and treat hot water and effluents before release",
      },
      practiceSet: [
        { prompt: "Name the four types of pollution caused by industries.", answer: "Air, water, land and noise pollution" },
        { prompt: "What is thermal pollution of water?", answer: "Water let out hot, without cooling, by factories and thermal plants into ponds and rivers" },
        { prompt: "Name two heavy metals that industries let into water.", answer: "Lead and mercury" },
        { prompt: "Which phase of effluent treatment uses screening, grinding and sedimentation?", answer: "Primary treatment, by mechanical means" },
      ],
      pyqExampleId: "2ac1c5a5-7309-4d57-bdc5-fd634e98f716",
      traps: [
        {
          title: "Giving an air pollutant",
          body: "Smoke, sulphur dioxide and carbon monoxide pollute the air. A water pollution answer names effluents, heavy metals or hot water.",
        },
        {
          title: "Calling primary treatment biological",
          body: "Primary treatment is mechanical: screening, grinding, flocculation and sedimentation. The biological process is the secondary phase.",
        },
        {
          title: "Two causes that are really one",
          body: "\"Dyes\" and \"chemicals from factories\" are both industrial effluents. For two causes, pair effluents with a second kind, such as hot water from thermal plants.",
        },
      ],
    },
  ],
};
