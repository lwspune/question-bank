import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_WR_OPPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Opposition to Multi-purpose Projects",
  title: "Why Big Dams Face Opposition, and the Narmada Project",
  oneLineDefinition:
    "Big dams bring water and power, but they also block rivers, trap silt, flood forests and farmland, displace people and can even cause floods, which is why many projects such as those on the Narmada have faced protest.",
  whyItMatters:
    "1 question so far: a 2024 MCQ on the states the Narmada Valley Project is linked with. A written question here would ask for the harms of big dams, so learn four of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxwr-dam-harms",
      name: "The harms of big dams",
      intuition:
        "A river is a moving road for water, silt and fish. Build a wall across it and the road is cut: silt piles up behind the wall, fish cannot swim up to breed, and the valley behind it, with its forests, fields and villages, goes under water.",
      definition:
        "- **River flow:** damming changes the natural flow, so silt does not travel downstream and settles at the bottom of the reservoir; stream beds become rockier and poorer homes for river life.\n" +
        "- **Fish:** dams **break the river into pieces**, so fish cannot move up the river to **spawn** (breed).\n" +
        "- **Land:** the reservoir **drowns vegetation and soil** on the floodplain, which rot over time.\n" +
        "- **People:** big projects lead to **large-scale displacement** of local people and loss of their **livelihood**.\n" +
        "- **Farming:** irrigation drew farmers to water-hungry commercial crops, leading to **salinisation** of the soil.\n" +
        "- **Floods:** dams built to control floods have **caused floods** because of silt in the reservoir, and floodplains lose the **silt** that is their natural fertiliser.\n" +
        "- Dams have also been linked to **earthquakes, water-borne diseases, pests and pollution**.\n" +
        "- **Disputes:** sharing water causes quarrels between states, such as the **Krishna-Godavari dispute** over Maharashtra's plan to divert more water at **Koyna**.",
      authoredExample: {
        prompt: "Give two ways in which a big dam harms the river and its fish.",
        steps: [
          "Harm 1: the dam traps silt in the reservoir, so the river downstream gets a rockier bed and poorer habitat for aquatic life.",
          "Harm 2: the dam cuts the river into parts, so fish cannot swim upstream to spawn.",
        ],
        answer: "It traps silt and spoils the river bed, and it blocks fish from moving upstream to breed",
      },
      selfCheckExample: {
        prompt: "How can a dam built to control floods end up causing a flood?",
        steps: [
          "Silt settles at the bottom of the reservoir and reduces the space for water.",
          "During very heavy rain the reservoir cannot hold the extra water, so it floods the area.",
        ],
        answer: "Silt fills the reservoir, so in heavy rain it cannot hold the water",
      },
      practiceSet: [
        { prompt: "What happens to the soil of a floodplain drowned by a reservoir?", answer: "It is submerged with its vegetation and decomposes over time" },
        { prompt: "Which soil problem comes from heavy irrigation of water-hungry crops?", answer: "Salinisation of the soil" },
        { prompt: "Which interstate dispute arose over diverting water at Koyna?", answer: "The Krishna-Godavari dispute" },
      ],
      traps: [
        {
          title: "Only the people's side of the answer",
          body: "Displacement is one harm. Add a harm to the river or the land, such as trapped silt or drowned forests, for a full answer.",
        },
        {
          title: "Dams always stop floods",
          body: "The book says big dams have often failed to control floods in very heavy rain, and silt in the reservoir has even caused floods.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxwr-sardar-sarovar",
      name: "The Narmada Valley Project and Sardar Sarovar",
      intuition:
        "The Narmada rises in Madhya Pradesh, crosses a corner of Maharashtra and reaches the sea in Gujarat. A project on such a river touches every state it flows through, and Rajasthan gets a share of the water too.",
      definition:
        "- The **Sardar Sarovar Dam** is built over the **Narmada River in Gujarat**.\n" +
        "- It is one of the largest water projects of India and covers **four states: Gujarat, Madhya Pradesh, Maharashtra and Rajasthan**.\n" +
        "- The river itself flows through **Madhya Pradesh, Maharashtra and Gujarat**; Rajasthan gets canal water for its desert districts **Barmer and Jalore**.\n" +
        "- It is meant to bring water to **drought-prone and desert areas**.\n" +
        "- Like other big dams, it faced protests over the people it displaced and the land it submerged.",
      table: {
        columns: ["State", "How it is linked"],
        rows: [
          { cells: ["Gujarat", "The Sardar Sarovar dam stands here and most of the irrigation is here"], noteAmber: "Board 2024 asked which states the Narmada Valley Project is linked with: Gujarat, Maharashtra, Madhya Pradesh.", pyqExampleId: "d31a2430-6cfc-480f-b82a-c2d7cece1844" },
          { cells: ["Madhya Pradesh", "The Narmada flows through it"] },
          { cells: ["Maharashtra", "The river touches it; its tribal hill tract gets water by lift"] },
          { cells: ["Rajasthan", "Gets water for the desert districts of Barmer and Jalore"] },
        ],
        caption: "If an option lists the three river states, pick it; Rajasthan is the fourth state that only receives water.",
      },
      selfCheckExample: {
        prompt: "In which state is the Sardar Sarovar dam built, and on which river?",
        steps: [
          "The dam is on the Narmada.",
          "It stands in Gujarat.",
        ],
        answer: "Gujarat, on the Narmada",
      },
      practiceSet: [
        { prompt: "Name the two desert districts of Rajasthan that get Sardar Sarovar water.", answer: "Barmer and Jalore" },
        { prompt: "How many states does the Sardar Sarovar project cover?", answer: "Four" },
        { prompt: "What kind of areas is the Sardar Sarovar project meant to serve?", answer: "Drought-prone and desert areas" },
      ],
      pyqExampleId: "d31a2430-6cfc-480f-b82a-c2d7cece1844",
      traps: [
        {
          title: "Uttar Pradesh or Chhattisgarh on the Narmada",
          body: "The Narmada does not flow through Uttar Pradesh or Chhattisgarh. Its states are Madhya Pradesh, Maharashtra and Gujarat.",
        },
        {
          title: "Dam placed in Madhya Pradesh",
          body: "Madhya Pradesh is where the river rises, but the Sardar Sarovar dam stands in Gujarat.",
        },
      ],
    },
  ],
};
