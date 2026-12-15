import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BC_THREATS_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity and Its Threats",
  title: "Biodiversity and Its Threats",
  oneLineDefinition:
    "Where biodiversity is richest, India's hotspots, how biodiversity is measured, and the threats biologists sum up as HIPPO.",
  whyItMatters:
    "Nine questions in the bank. Five are on the threats and on why each species matters: learn the HIPPO list.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbcth-patterns",
      name: "Where biodiversity is richest",
      intuition:
        "Life is richest in warm, wet, low places: the tropics rather than the poles, and the foot of a mountain rather than its top.",
      definition:
        "- Biodiversity is greater at **low latitudes** than at high ones, and at **lower altitudes** than at higher ones on a mountain slope.\n" +
        "- A **biodiversity hotspot** (जैवविविधतेचे संवेदनशील क्षेत्र) is a region rich in species found nowhere else, and under threat.\n" +
        "- India's hotspots: the **Western Ghats**, the **Himalaya**, the **Indo-Burma** region (the northeast) and **Sundaland** (the Nicobar Islands).\n" +
        "- Diversity is measured at three scales: **alpha** (within one habitat), **beta** (between habitats) and **gamma** (over a whole region).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Latitude and altitude statements on biodiversity", "Only the altitude statement"], pyqExampleId: "0006a5ae-cb79-4dbc-acb3-9ee6dad3353b" },
          { cells: ["Mountains counted among the top biodiversity hotspots", "Western Ghats"], pyqExampleId: "6be1e426-6d1e-4857-a87b-ffb789ba6d83" },
          { cells: ["Region of India that is a hotspot of threats to biodiversity", "Northeastern India"], pyqExampleId: "f2ca02e2-f501-4f7d-824b-ecafd3f002ed" },
        ],
      },
      pyqExampleId: "0006a5ae-cb79-4dbc-acb3-9ee6dad3353b",
      selfCheckExample: {
        prompt: "Which holds more species: a hectare of Amazon rainforest or a hectare of Siberian forest?",
        steps: [
          "The Amazon lies at a low latitude, warm and wet all year.",
          "Siberia lies at a high latitude, with a long, frozen winter.",
        ],
        answer: "The Amazon rainforest.",
      },
      practiceSet: [{ prompt: "Which diversity compares species between two habitats: alpha, beta or gamma?", answer: "Beta" }],
      traps: [
        {
          title: "The tropics win, not the poles",
          body: "A statement that **high** latitudes have more biodiversity is false: it falls from the equator towards the poles.",
        },
        {
          title: "Western, not Eastern, Ghats",
          body: "The **Western Ghats** (with Sri Lanka) is the hotspot. The Eastern Ghats and the Aravallis are not.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbcth-threats",
      name: "Threats and the value of species",
      intuition:
        "Most species are lost because their habitat (वसतीस्थान) is destroyed, and every lost animal had a job on the farm or in the forest.",
      definition:
        "- **HIPPO**: Habitat destruction, Invasive species, Pollution, Population growth, Overharvesting.\n" +
        "- Habitats are destroyed by **deforestation**, **reclaiming marshes** and **changes in land use**.\n" +
        "- In water, the main causes of loss are **pollution** and **over-exploitation** of species.\n" +
        "- Toxic waste dumped in soil reduces biodiversity, and deforestation makes rivers flood more often.\n" +
        "- **Chico Mendes** of Brazil is known for defending the Amazon forest, not for work in energy.\n" +
        "- Animals earn their keep: **insects** pollinate crops, **snakes** keep rodents down, **frogs** eat insects and **earthworms** keep soil fertile.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Acronym for the factors that threaten biodiversity", "HIPPO"], pyqExampleId: "59c9454b-d524-4780-b92c-f4d3e7810204" },
          { cells: ["Major causes of biodiversity loss in aquatic habitats", "Pollution and over-exploitation"], pyqExampleId: "998036e3-724c-45fc-8669-6026e42983f3" },
          { cells: ["Activities that destroy habitat", "Deforestation, marsh reclamation, land-use change"], pyqExampleId: "b73e1099-dd7c-44d7-b8a7-8b3ca79c9a84" },
          { cells: ["Toxic waste, floods and the 'Amazon Gandhi' statements", "Only A and B"], pyqExampleId: "0252baf6-f31b-4f5b-a652-0ed92a29fb50" },
          { cells: ["Match insects, snakes, frogs, earthworms", "Pollination, rodent control, eating insects, soil fertility"], pyqExampleId: "8b35d9cb-558c-47fb-8a75-87de6d539b38" },
        ],
      },
      pyqExampleId: "59c9454b-d524-4780-b92c-f4d3e7810204",
      selfCheckExample: {
        prompt: "Water hyacinth, a South American plant, now chokes Indian lakes. Which letter of HIPPO is that?",
        steps: [
          "Water hyacinth is not native to India.",
          "A species that spreads unchecked in a new land is an invasive species.",
        ],
        answer: "I, invasive species.",
      },
      practiceSet: [{ prompt: "What does the H in HIPPO stand for?", answer: "Habitat destruction" }],
      traps: [
        {
          title: "Subsistence farming is the odd one out",
          body: "The habitat question lists deforestation, marsh reclamation and land-use change. Small **subsistence farming** is the one MPSC's key leaves out.",
        },
        {
          title: "Snakes protect crops",
          body: "On a farm snakes eat **rodents**, and frogs eat **insects**. Do not swap them in a match.",
        },
      ],
    },
  ],
};
