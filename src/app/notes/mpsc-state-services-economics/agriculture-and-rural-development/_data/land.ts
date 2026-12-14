import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AR_LAND_NOTE: SubtopicNote = {
  subtopicName: "Land Reforms, Food Security and Farm Schemes",
  title: "Land Reforms, Food Security and Farm Schemes",
  oneLineDefinition:
    "What land reform (भूसुधारणा) covers and why the ceiling law mattered most, the harm of fragmented holdings, and the food security and farm schemes MPSC asks about.",
  whyItMatters:
    "Fifteen questions in the bank: eight on land reforms and land holdings, seven on food security, farm schemes and crop yields.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsarla-reforms",
      name: "Land reforms and holdings",
      intuition: "Land reform took land from those who did not till it and gave security, or ownership, to those who did.",
      definition:
        "- The four planks of land reform: **abolition of intermediaries** (zamindars), **tenancy reforms** (कुळकायदा), **ceiling on holdings** (कमाल जमीन धारणा) with the surplus given away, and **consolidation of holdings** with **co-operative farming**.\n" +
        "- Tenancy reform means **regulating rent**, **security of tenure** and **ownership rights for tenants**.\n" +
        "- MPSC's key calls the **Agricultural Land Ceiling Act** the most effective tool of rural distributive justice, and says land reform promotes a triple revolution: **cultural, political and technological**.\n" +
        "- **Agricultural finance** is not an objective of land reform; credit is a separate policy.\n" +
        "- Small, scattered plots cause **wasted land** on boundaries, **disguised unemployment** and **low productivity**. They make management harder, not easier.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not an objective of land reform policy", "Agricultural finance"], pyqExampleId: "6b752495-79b5-4ce7-93e1-72ac00a4f2fb" },
          { cells: ["Most effective instrument of rural distributive justice", "Agricultural Land Ceiling Act"], pyqExampleId: "83dc1cf1-cc5e-4ce6-b867-c9a8782bcd3c" },
          { cells: ["The triple revolution land reform promotes", "Cultural, political, technological"], pyqExampleId: "ad6d405d-9653-4a91-ad80-0a28e87ef6dd" },
          { cells: ["Scope of land reform: intermediaries, tenancy, ceiling, co-operative farming", "All four"], pyqExampleId: "5dc2f6f0-a592-4fcf-9b9f-da17290ea385" },
          { cells: ["Interventions: intermediaries, tenancy, ceilings, consolidation", "All four"], pyqExampleId: "d176ebc6-6d96-479a-80f3-c14e5c49a1f1" },
          { cells: ["Disadvantages of fragmented holdings", "Wasted land, disguised unemployment, low productivity"], pyqExampleId: "6bb78f55-775d-41be-8a36-3f8d8b3b8b2f" },
        ],
      },
      pyqExampleId: "6b752495-79b5-4ce7-93e1-72ac00a4f2fb",
      selfCheckExample: {
        prompt: "Is 'easier land management' a disadvantage of fragmented holdings?",
        steps: ["A farmer with scattered plots walks between them and fences each.", "That makes management harder."],
        answer: "No. It is the opposite of what fragmentation does.",
      },
      practiceSet: [{ prompt: "Name the four main measures of land reform in India.", answer: "Abolition of intermediaries, tenancy reform, ceiling on holdings, consolidation of holdings (with co-operative farming)" }],
      traps: [
        {
          title: "Finance is not land reform",
          body: "Options mix in **agricultural finance** or credit. Land reform is about **who owns and tills** the land, not loans.",
        },
        {
          title: "All of the above, twice",
          body: "Both lists of four measures were **all correct**. Consolidation of holdings is part of land reform, not a separate policy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsarla-food",
      name: "Food security and farm schemes",
      intuition: "Food security widens step by step, from enough grain to a full plate; the schemes push production up.",
      definition:
        "- **Food security** (अन्न सुरक्षा) grows in stages: first food grains for all, then grains and pulses, then milk and vegetables, then fruit, meat, fish and milk products. All the stages count.\n" +
        "- **National Food Security Mission**: launched **2007-08** to raise production of **rice, wheat and pulses**.\n" +
        "- **Rashtriya Krishi Vikas Yojana** (2007, Eleventh Plan): **incentivises the states to raise public investment** in agriculture and allied sectors.\n" +
        "- **Fisheries** development works through the **Fishery Survey of India**, the **National Fisheries Development Board** and **fishing harbours**; meat marketing is not part of it.\n" +
        "- Yields in **2023-24**: rice **2,882 kg** and wheat **3,559 kg** per hectare.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Stages included in food security", "All four"], pyqExampleId: "fd714cab-81c4-42b5-ba00-f7a5af1a2d51" },
          { cells: ["NFSM launched in 2007-08; aims at rice, wheat, pulses", "Both correct"], pyqExampleId: "91928d18-d0ba-40f4-89e0-95c776bf3a59" },
          { cells: ["Main objective of RKVY in the 11th Plan", "Incentivise states to raise public investment in agriculture"], pyqExampleId: "be343573-ab73-44fb-a9d7-15dcaf5fc109" },
          { cells: ["Factors that make fisheries development work", "FSI, NFDB, fishing harbours"], pyqExampleId: "ed0262a0-c161-49b8-97ce-256a08f9bb06" },
          { cells: ["Rice and wheat yield per hectare, 2023-24", "2,882 and 3,559 kg"], pyqExampleId: "ad5f5df3-707c-4472-9710-b90050fce9fd" },
        ],
      },
      pyqExampleId: "91928d18-d0ba-40f4-89e0-95c776bf3a59",
      selfCheckExample: {
        prompt: "What does Rashtriya Krishi Vikas Yojana ask the states to do?",
        steps: ["It was launched in 2007, in the Eleventh Plan.", "It rewards states for spending more of their own money on farming."],
        answer: "Raise public investment in agriculture and allied sectors.",
      },
      practiceSet: [{ prompt: "Which three crops did the National Food Security Mission first target?", answer: "Rice, wheat and pulses" }],
      traps: [
        {
          title: "Not exports or revenue",
          body: "RKVY is about **state investment in farming**, not export incentives or government revenue.",
        },
        {
          title: "Wheat yields more than rice",
          body: "Per hectare, **wheat (3,559 kg) is higher than rice (2,882 kg)**. The wrong options keep the order but shift both numbers.",
        },
      ],
    },
  ],
};
