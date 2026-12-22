import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MW_SEWAGE_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Sewage Treatment",
  title: "Microbes in Sewage Treatment",
  oneLineDefinition:
    "Sewage plants clean waste water in two stages: filtration and sedimentation take out the solids, then aerobic microbes in aerated tanks eat the organic matter until the BOD falls, and the sludge goes to anaerobic digesters that give biogas.",
  whyItMatters:
    "1 question on this page, but a big one: the 2026 paper set Describe sewage treatment as a 5-mark long answer. Write it as two named stages with every tank in its order, then add BOD and the sludge digester to reach full marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmw-stp",
      name: "Primary and secondary treatment of sewage",
      intuition:
        "Think of cleaning a bucket of muddy kitchen water. First pour it through a sieve and let the sand settle. What is left is cloudy with dissolved food, so let air-loving microbes eat it. Last, send the well-fed microbes to a closed tank where other bacteria digest them and give off gas.",
      definition:
        "- **Sewage** is the waste water of cities and towns, with **human excreta** as a major part. It carries much **organic matter** and many **pathogenic microbes**, so it cannot go into rivers untreated. It is cleaned in **sewage treatment plants (STPs)** by the **heterotrophic microbes** already present in it.\n" +
        "- **Primary treatment (physical):** floating debris is taken out by **sequential filtration**, then **grit** (soil and small pebbles) by **sedimentation**. The settled solids are the **primary sludge**; the liquid above them, the supernatant, is the **primary effluent**.\n" +
        "- **Secondary treatment (biological):** the primary effluent enters large **aeration tanks**, where it is **agitated mechanically** while **air is pumped in**. Useful **aerobic microbes** grow into **flocs**, masses of bacteria joined with **fungal filaments** in a mesh.\n" +
        "- The flocs **consume most of the organic matter**, which brings the **BOD** down sharply. **BOD (biochemical oxygen demand)** is the oxygen that would be used if bacteria oxidised all the organic matter in **one litre** of water. The higher the BOD, the more polluting the water.\n" +
        "- When the BOD is low enough, the effluent passes to a **settling tank**, where the flocs settle as **activated sludge**. A **small part** goes back to the aeration tank as **inoculum**; the **major part** is pumped into **anaerobic sludge digesters**.\n" +
        "- In the digesters, **anaerobic bacteria** digest the bacteria and fungi of the sludge and give off **methane, hydrogen sulphide and CO₂**, which together form **biogas**.\n" +
        "- The treated effluent is let out into **rivers and streams**. The **Ministry of Environment and Forests** began the **Ganga Action Plan** and the **Yamuna Action Plan**, which set up STPs so that only treated sewage reaches these rivers.",
      table: {
        columns: ["Stage or tank", "What happens", "What comes out"],
        rows: [
          { cells: ["Filtration", "Floating debris is sieved off in stages", "Water free of large debris"] },
          {
            cells: ["Primary settling tank", "Grit settles by sedimentation", "Primary sludge and primary effluent"],
          },
          {
            cells: ["Aeration tank", "Air pumped in and effluent stirred; aerobic flocs eat organic matter", "Effluent with a much lower BOD"],
          },
          { cells: ["Settling tank", "Flocs settle", "Activated sludge; a small part returns as inoculum"] },
          {
            cells: ["Anaerobic sludge digester", "Anaerobic bacteria digest the sludge", "Biogas: methane, H₂S and CO₂"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two water samples are tested: one from the inlet of a sewage plant and one leaving its settling tank. Which has the higher BOD, and why?",
        steps: [
          "The inlet water is untreated and still holds all its organic matter.",
          "In the aeration tank the flocs consumed most of that organic matter, so less oxygen is needed to oxidise what remains.",
        ],
        answer: "The inlet sample, because the flocs have not yet eaten its organic matter",
      },
      practiceSet: [
        {
          prompt: "What are flocs made of?",
          answer: "Masses of bacteria associated with fungal filaments, forming mesh-like structures",
        },
        {
          prompt: "Name the gases given off in an anaerobic sludge digester.",
          answer: "Methane, hydrogen sulphide and carbon dioxide",
        },
        { prompt: "Which stage of sewage treatment uses only filtration and sedimentation?", answer: "Primary treatment" },
        {
          prompt: "What does a high BOD tell you about a sample of water?",
          answer: "It holds much organic matter, so its polluting potential is high",
        },
      ],
      pyqExampleId: "e682dc95-d0d1-4e7a-87c1-b8fcebe4103a",
      traps: [
        {
          title: "The diagram carries marks",
          body: "A 5-mark describe answer earns more with a labelled flow diagram: inlet, filtration, primary settling tank, aeration tank with air pumped in, settling tank, sludge digester and outlet, with an arrow for the inoculum going back.",
        },
        {
          title: "Primary treatment is physical",
          body: "No microbes are used on purpose in primary treatment; it is filtration and sedimentation. The biological stage is secondary treatment.",
        },
        {
          title: "Aerobic first, anaerobic later",
          body: "Flocs in the aeration tank are aerobic. Anaerobic bacteria work only later, in the sludge digesters.",
        },
        {
          title: "Two different sludges",
          body: "Primary sludge is the grit and solids from primary treatment. Activated sludge is the settled flocs after aeration, and its major part goes to the digesters.",
        },
        {
          title: "BOD falls during treatment",
          body: "Because air is pumped in, some answers say the BOD rises. BOD measures organic matter waiting to be oxidised, so it falls as the flocs eat.",
        },
      ],
    },
  ],
};
