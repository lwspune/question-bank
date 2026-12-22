import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MI_POLLUTION_NOTE: SubtopicNote = {
  subtopicName: "Industrial Pollution and its Control",
  title: "Industrial Pollution and How to Control It",
  oneLineDefinition:
    "Industries pollute air, water, land and cause noise; the damage is cut by reusing water, treating effluents, filtering smoke and fitting silencers, as NTPC shows.",
  whyItMatters:
    "3 questions. The 2023 paper asked for two ill-effects of air pollution. The 2025 paper asked for two types of industrial pollution, and two ways in which NTPC protects the environment.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxmi-pollution-types",
      name: "Four types of industrial pollution",
      intuition:
        "Stand near a busy factory and you can smell the smoke, see the dirty stream behind it, find the waste dumped in the field and hear the machines. Each of your senses picks out one of the four kinds of pollution.",
      definition:
        "Industries cause **four types of pollution**: **air, water, land and noise**. Thermal power plants are also polluting industries.\n" +
        "- **Air:** a high share of harmful gases such as **sulphur dioxide and carbon monoxide**, and particles of dust, mist and smoke from chemical and paper factories, brick kilns, refineries and smelting plants. It harms **human health, animals, plants, buildings and the atmosphere**. Toxic gas leaks (the **Bhopal gas tragedy**) can do lasting harm.\n" +
        "- **Water:** organic and inorganic wastes let into rivers by paper, pulp, chemical, textile and dyeing industries, refineries, tanneries and electroplating units: dyes, detergents, acids, salts and heavy metals like **lead and mercury**. **Thermal pollution** happens when hot water from factories and thermal plants is drained into rivers and ponds before cooling.\n" +
        "- **Land:** dumping of glass, harmful chemicals, industrial effluents, packaging, salts and garbage makes the soil useless; rain carries the pollutants down and the **ground water** gets contaminated.\n" +
        "- **Noise:** causes irritation and anger, and can cause **hearing impairment, a faster heart rate and higher blood pressure**.",
      table: {
        columns: ["Type", "Main cause", "Harm it does"],
        rows: [
          { cells: ["Air", "Sulphur dioxide, carbon monoxide, smoke and dust from factories", "Harms the health of people, animals and plants, and damages buildings"] },
          { cells: ["Water", "Effluents with dyes, acids, salts, lead and mercury; hot water", "Pollutes rivers and harms aquatic life"] },
          { cells: ["Land", "Dumped glass, chemicals, packaging and garbage", "Makes soil useless and contaminates ground water"] },
          { cells: ["Noise", "Machines, generators, saws, drills, construction", "Irritation, stress, hearing loss, higher blood pressure"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two gases that cause air pollution.", answer: "Sulphur dioxide and carbon monoxide" },
        { prompt: "What is thermal pollution of water?", answer: "Hot water from factories and thermal plants drained into rivers and ponds before it cools" },
        { prompt: "Give two effects of noise pollution on people.", answer: "Hearing impairment and a higher heart rate or blood pressure (also irritation and stress)" },
      ],
      pyqExampleId: "3e55bd26-e8a9-46e9-869c-ed3f71a7d8a6",
      traps: [
        {
          title: "Only three types",
          body: "There are four: air, water, land and noise. Noise is the one students most often forget.",
        },
        {
          title: "Heavy metals left out",
          body: "Water pollution answers score better when they name what reaches the river: dyes, acids, salts and heavy metals like lead and mercury.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxmi-control",
      name: "Controlling pollution, and the NTPC example",
      intuition:
        "A factory cannot simply stop working, but it can clean what leaves it. Water can be reused and treated, smoke can be filtered, and machines can be made quieter. NTPC is the book's example of a company that does this on purpose.",
      definition:
        "- **Water:** reuse and recycle water in two or more stages, **harvest rainwater**, and **treat hot water and effluents** before releasing them into rivers and ponds. Over-drawing of ground water should be regulated by law.\n" +
        "- **Treatment of effluents in three phases:** **primary** by mechanical means (screening, grinding, flocculation, sedimentation), **secondary** by a biological process, **tertiary** by biological, chemical and physical processes (recycling of waste water).\n" +
        "- **Air:** fit smoke stacks with **electrostatic precipitators, fabric filters, scrubbers and inertial separators**; use **oil or gas instead of coal**.\n" +
        "- **Noise:** fit generators with **silencers**, redesign machines, use noise absorbing material and earplugs.\n" +
        "- **NTPC shows the way:** it has **ISO 14001** certification for its Environment Management System and protects the environment by (a) **optimum use of equipment** with the latest techniques, (b) **minimising waste** by making the most use of ash, (c) **green belts** and afforestation, (d) **ash pond management**, ash water recycling and liquid waste management, (e) **ecological monitoring** and online data for all its power stations.",
      formula: {
        label: "Three phases of effluent treatment",
        latex: "\\text{Primary (mechanical)} \\rightarrow \\text{Secondary (biological)} \\rightarrow \\text{Tertiary (recycling)}",
      },
      authoredExample: {
        prompt: "Suggest three ways to reduce the pollution of fresh water by industry.",
        steps: [
          "Reuse and recycle the water used for processing in two or more stages.",
          "Harvest rainwater to meet part of the water needs.",
          "Treat hot water and effluents before releasing them into rivers and ponds.",
        ],
        answer: "Recycle process water, harvest rainwater, and treat effluents before release",
      },
      practiceSet: [
        { prompt: "Name two devices fitted to smoke stacks to reduce particles in the air.", answer: "Electrostatic precipitators and scrubbers (also fabric filters, inertial separators)" },
        { prompt: "Which fuels can replace coal in factories to reduce smoke?", answer: "Oil or gas" },
        { prompt: "What is done in the primary treatment of industrial effluents?", answer: "Mechanical treatment: screening, grinding, flocculation and sedimentation" },
      ],
      pyqExampleId: "1c92712e-b34d-45bd-b847-44479b6cde50",
      traps: [
        {
          title: "Silencers for smoke",
          body: "Silencers cut noise. Smoke and particles are cut by electrostatic precipitators, filters and scrubbers, and by using oil or gas instead of coal.",
        },
        {
          title: "The phases out of order",
          body: "Primary treatment is mechanical, secondary is biological, and tertiary combines biological, chemical and physical processes to recycle the water.",
        },
      ],
    },
  ],
};
