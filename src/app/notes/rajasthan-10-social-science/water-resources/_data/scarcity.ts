import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_WR_SCARCITY_NOTE: SubtopicNote = {
  subtopicName: "Water Scarcity and its Causes",
  title: "Water Scarcity and its Causes",
  oneLineDefinition:
    "Water scarcity means too little usable water for people's needs, and in India it comes more from over-use, unequal access and pollution than from low rain alone.",
  whyItMatters:
    "2 questions. The 2023 paper asked, for 2 marks, to explain why the need of the hour is to conserve and manage water. The 2026 paper asked, for 2 marks, the problems that come from more and more irrigated land.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxwr-scarcity-causes",
      name: "What makes water scarce",
      intuition:
        "A city can sit beside a big river and still run dry, the way a family with a full tank still runs short if every tap is left open and the tank water is dirty. Scarcity is about how much people take and how clean the water stays, not only about rain.",
      definition:
        "- Three-fourths of the world is covered with water, and water is renewable, yet many regions suffer scarcity. By 2025, nearly two billion people were predicted to live in absolute water scarcity.\n" +
        "- Scarcity can come from **quantity** (too many people taking too much) or from **quality** (water polluted until it is unsafe).\n" +
        "- **Irrigated agriculture is the largest user of water.** To grow more food, water is over-used to irrigate dry-season crops.\n" +
        "- Many farmers have their own wells and tube-wells. This can make **groundwater levels fall**, hurting water supply and food security.\n" +
        "- The book suggests drought resistant crops and dry farming techniques to change this.",
      table: {
        columns: ["Cause", "How it leads to scarcity"],
        rows: [
          {
            cells: ["More irrigated land", "Groundwater is pumped faster than it refills, so the water table falls"],
            noteAmber: "Board 2026 asked the problems of growing irrigated area: falling groundwater, waterlogged and salty soil, thirsty crops.",
          },
          { cells: ["Large and growing population", "More water is needed for homes and to grow more food"] },
          { cells: ["Industries", "Heavy users of water, and their power often comes from hydroelectricity"] },
          { cells: ["Growing cities", "Dense populations and city lifestyles; housing societies pump their own groundwater"] },
          { cells: ["Unequal access", "Some people get plenty while others get too little"] },
          { cells: ["Pollution", "Domestic and industrial wastes, chemicals, pesticides and fertilisers make water unsafe"] },
        ],
      },
      selfCheckExample: {
        prompt: "How can a region with enough water still face water scarcity?",
        steps: [
          "The water may be polluted by wastes, chemicals, pesticides and fertilisers.",
          "Polluted water is unsafe for people, so usable water is scarce even though water is present.",
        ],
        answer: "When its water is too polluted to use safely.",
      },
      practiceSet: [
        { prompt: "Which activity is the largest consumer of water in India?", answer: "Irrigated agriculture" },
        { prompt: "What does the Jal Jeevan Mission aim to give every rural household?", answer: "Assured piped drinking water, at 55 litres per person per day" },
        { prompt: "Name two farming changes the book suggests to save water.", answer: "Drought resistant crops and dry farming techniques" },
      ],
      pyqExampleId: "2a40b047-4f2b-4e6e-be08-316583b93163",
      traps: [
        {
          title: "Scarcity only in deserts",
          body: "Many Indian cities with ample water still face scarcity, from over-use, unequal access and pollution. Do not write that low rainfall is the only cause.",
        },
        {
          title: "Irrigation always good",
          body: "Too much irrigation lowers the water table and, with canal over-use, makes soil waterlogged and salty.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxwr-why-conserve",
      name: "Why water must be conserved and managed",
      intuition:
        "Water is like the money in a family's bank account: if more is spent than comes in, and some of it is wasted, the account runs dry for the children. Conserving water keeps the account healthy for later.",
      definition:
        "- Fresh water is limited, but the demand grows with population, irrigation, industry and cities.\n" +
        "- Over-use and mismanagement will run the resource down and cause an ecological crisis.\n" +
        "**Conserving and managing water is needed to:**\n" +
        "- keep people safe from **health hazards**;\n" +
        "- make sure of **food security**;\n" +
        "- keep **livelihoods and productive activities** going;\n" +
        "- stop the **degradation of natural ecosystems**.\n" +
        "- In seven water-stressed states, including **Rajasthan**, the Atal Bhujal Yojana (Atal Jal) tries to change people's habit from using up groundwater to saving it.",
      formula: {
        label: "Four reasons to conserve water",
        latex: "\\text{health} + \\text{food security} + \\text{livelihoods} + \\text{ecosystems}",
      },
      authoredExample: {
        prompt: "Give two ways in which a town can manage its water better.",
        steps: [
          "Harvest rainwater from rooftops so less groundwater is pumped.",
          "Stop sewage and industrial waste from reaching rivers, so the water stays usable.",
        ],
        answer: "Rooftop rainwater harvesting, and keeping sewage and factory waste out of rivers.",
      },
      selfCheckExample: {
        prompt: "What may happen if water resources are over-used and mismanaged?",
        steps: ["The resource will be impoverished.", "This will lead to an ecological crisis."],
        answer: "The water will run down and an ecological crisis will follow.",
      },
      practiceSet: [
        { prompt: "Name the scheme that aims to change people's attitude from using groundwater to saving it.", answer: "The Atal Bhujal Yojana (Atal Jal)" },
        { prompt: "Give one reason linked to food for conserving water.", answer: "To ensure food security, since irrigation needs water." },
        { prompt: "Give one reason linked to nature for conserving water.", answer: "To stop the degradation of natural ecosystems." },
      ],
      pyqExampleId: "677d814d-b9e1-402d-81e9-b377f492a254",
      traps: [
        {
          title: "Only the problem, no reasons",
          body: "\"Explain the need of the hour\" wants both halves: why water is short, and the reasons to save it (health, food, livelihoods, ecosystems).",
        },
        {
          title: "Water as unlimited because it is renewable",
          body: "Water is renewable, but usable fresh water is limited and is being used faster than it is replaced in many places.",
        },
      ],
    },
  ],
};
