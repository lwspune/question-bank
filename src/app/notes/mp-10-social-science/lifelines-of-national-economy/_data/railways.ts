import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_LL_RAILWAYS_NOTE: SubtopicNote = {
  subtopicName: "Railways and Pipelines",
  title: "Railways and Pipelines",
  oneLineDefinition:
    "Railways are India's principal mode for freight and passengers, laid out by land, people and economy; pipelines carry oil, gas and slurry with high laying cost but very low running cost.",
  whyItMatters:
    "2 questions. A 2024 question asked for four reasons that shape where railway lines run in India. A 2023 MCQ asked which state the HVJ gas pipeline does not touch.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxll-rail-factors",
      name: "Indian Railways and what shapes the rail map",
      intuition:
        "Lay a railway where the land is flat, many people live and there is plenty to carry, and it pays. Try it across a mountain, a desert or a swamp, and it costs a fortune. That is why the rail map is thick in the plains and thin elsewhere.",
      definition:
        "**Indian Railways:**\n" +
        "- The principal mode of transport for freight and passengers, and the **largest public sector undertaking** in the country.\n" +
        "- The first train ran from **Mumbai to Thane in 1853**, covering **34 km**. The network is now reorganised into **17 zones**.\n" +
        "- Gauges: **broad gauge 1.676 m**, **metre gauge 1.000 m**, **narrow gauge 0.762 m and 0.610 m**.\n" +
        "**What shapes the network:** physiographic, economic and administrative factors.\n" +
        "- The **northern plains** help most: vast level land, high population density, rich agriculture.\n" +
        "- **Rivers** are an obstacle: their wide beds need long bridges.\n" +
        "- In the **peninsula's hills**, lines go through low hills, gaps or tunnels.\n" +
        "- The **Himalayas** are unfavourable: high relief, sparse population, few economic opportunities.\n" +
        "- Lines were hard to lay on the **sandy plain of western Rajasthan**, the **swamps of Gujarat** and the **forests of Madhya Pradesh, Chhattisgarh, Odisha and Jharkhand**. The **Sahyadri** could be crossed only through gaps or passes (ghats).\n" +
        "- The **Konkan railway** along the west coast moves goods and people, but has faced sinking track and landslides.",
      formula: {
        label: "Three groups of factors",
        latex: "\\text{Physiographic} + \\text{Economic} + \\text{Administrative}",
      },
      authoredExample: {
        prompt: "Write three problems that Indian Railways faces, as the book gives them.",
        steps: [
          "Many passengers travel without tickets.",
          "Theft of railway property and damage to it have not stopped completely.",
          "People stop trains and pull the chain without need, which causes heavy damage.",
        ],
        answer: "Ticketless travel, theft and damage of property, and needless chain pulling.",
      },
      selfCheckExample: {
        prompt: "When and between which two places did India's first train run, and how long was the trip?",
        steps: ["The first train steamed off from Mumbai to Thane.", "It ran in 1853 and covered 34 km."],
        answer: "In 1853, from Mumbai to Thane, a distance of 34 km.",
      },
      practiceSet: [
        { prompt: "Which rail gauge is 1.000 m wide?", answer: "Metre gauge" },
        { prompt: "Into how many zones is Indian Railways now reorganised?", answer: "17" },
        {
          prompt: "Which railway along the west coast has faced sinking track and landslides?",
          answer: "The Konkan railway",
        },
      ],
      pyqExampleId: "6f713262-121b-4501-8c0d-ac11fb683062",
      traps: [
        {
          title: "Rivers as a help",
          body: "Rivers are an obstacle to railways: their wide beds need bridges. The help comes from the level land, dense population and rich farming of the northern plains.",
        },
        {
          title: "Only the land",
          body: "The book names three groups: physiographic, economic and administrative. Include a point on population and economic opportunity, not only mountains and rivers.",
        },
        {
          title: "The broad gauge width",
          body: "Broad gauge is 1.676 m. Metre gauge is 1.000 m. Narrow gauge is 0.762 m or 0.610 m.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxll-pipelines",
      name: "The three pipeline networks",
      intuition:
        "Once a pipe is laid, oil or gas flows through it day and night with no truck, no driver and no reloading. That is why a refinery can stand far from the oil field.",
      definition:
        "- Pipelines once carried water to cities and industries. Now they carry **crude oil, petroleum products and natural gas** from the fields to refineries, fertilizer factories and big thermal power plants.\n" +
        "- **Solids** can also be sent once they are made into a **slurry**.\n" +
        "- The **initial cost** of laying is high, but the **running cost** is minimal, and they **rule out trans-shipment losses and delays**.\n" +
        "- Inland refineries like **Barauni, Mathura and Panipat** were possible only because of pipelines.\n" +
        "- India's cross-country gas pipelines have grown from 1,700 km to **18,500 km**.",
      table: {
        columns: ["Network", "Starts at", "Runs to, and via"],
        rows: [
          {
            cells: [
              "Assam oil pipeline",
              "The oil field in upper Assam",
              "Kanpur (Uttar Pradesh) via Guwahati, Barauni and Allahabad; branches Barauni to Haldia via Rajbandh, Rajbandh to Maurigram, Guwahati to Siliguri",
            ],
          },
          {
            cells: [
              "Salaya pipeline",
              "Salaya (Gujarat)",
              "Jalandhar (Punjab) via Viramgam, Mathura, Delhi and Sonipat; branches to Koyali (near Vadodara) and Chakshu",
            ],
          },
          {
            cells: [
              "HVJ gas pipeline",
              "Hazira (Gujarat)",
              "Vijaipur (Madhya Pradesh) and Jagdishpur (Uttar Pradesh); the first 1,700 km cross-country gas pipeline, linking the Mumbai High and Bassein gas fields to fertilizer, power and industrial complexes",
            ],
            noteAmber: "Board 2023 asked which state this pipeline does not touch.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which mode of transport rules out trans-shipment losses and delays?", answer: "Pipelines" },
        { prompt: "How can a solid be sent through a pipeline?", answer: "By turning it into a slurry" },
        { prompt: "Name the two gas fields that the HVJ pipeline linked.", answer: "Mumbai High and Bassein" },
      ],
      pyqExampleId: "44731209-846b-451b-a28b-0cd8bdb2c736",
      traps: [
        {
          title: "Pipelines are cheap to lay",
          body: "Laying a pipeline costs a lot. What is low is the running cost after it is laid.",
        },
        {
          title: "Following the gas field, not the pipe",
          body: "Mumbai High is a gas field off the coast near Mumbai, but the HVJ pipe starts at Hazira in Gujarat and runs through Madhya Pradesh into Uttar Pradesh. Trace the three names H, V and J.",
        },
      ],
    },
  ],
};
