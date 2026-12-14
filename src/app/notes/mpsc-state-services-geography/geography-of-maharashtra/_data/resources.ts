import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GM_RESOURCES_NOTE: SubtopicNote = {
  subtopicName: "Soils, Farming and Resources",
  title: "Soils, Farming and Resources",
  oneLineDefinition:
    "Soil problems and the effects of small farms in Maharashtra, its forest circles, the Chandrapur coalfield, an irrigation scheme and a big tool maker.",
  whyItMatters:
    "Nine questions in the bank, five of them on forests, coal, minerals, irrigation and industry. Each asks for one place or one share.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgmrs-soils",
      name: "Soil problems and small farms",
      intuition:
        "Soil is lost to water and grazing and spoiled by too much irrigation; small, split farms make every improvement costly.",
      definition:
        "- Soil erosion **is** a serious problem in Maharashtra, caused by **floods, forest cutting and uncontrolled grazing**.\n" +
        "- **Over-irrigation** makes soil **saline** (क्षारयुक्त).\n" +
        "- **Fragmentation** of land means a farmer cannot grow enough grain, water is hard to bring, modern tools do not pay, and individual care does not pay. All four follow.",
      table: {
        columns: ["Statement", "True?"],
        rows: [
          { cells: ["Erosion is not a serious problem", "False"], pyqExampleId: "33c92093-9e00-456e-8bb2-ab5053332fdb" },
          { cells: ["Floods, felling, grazing cause erosion", "True"], pyqExampleId: "33c92093-9e00-456e-8bb2-ab5053332fdb" },
          { cells: ["Over-irrigation makes soil saline", "True"], pyqExampleId: "33c92093-9e00-456e-8bb2-ab5053332fdb" },
          { cells: ["Effects of fragmentation", "All four listed"], pyqExampleId: "181ffe8f-f303-4bbb-bc67-1c5703acf7f5" },
        ],
      },
      pyqExampleId: "33c92093-9e00-456e-8bb2-ab5053332fdb",
      selfCheckExample: {
        prompt: "Why does over-irrigation spoil soil?",
        steps: ["Water rises and evaporates at the surface.", "It leaves its salts behind in the topsoil."],
        answer: "It makes the soil saline.",
      },
      practiceSet: [{ prompt: "Name a cause of soil erosion in Maharashtra.", answer: "Floods, forest cutting or uncontrolled grazing" }],
      traps: [
        {
          title: "Erosion is serious",
          body: "The statement that erosion is **not** a serious problem is the false one.",
        },
        {
          title: "All four effects",
          body: "Every listed effect of fragmentation is true; the answer is **(a), (b), (c) and (d)**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgmrs-resources",
      name: "Forests, coal, irrigation and industry",
      intuition:
        "Most of Maharashtra's forest and coal lie in the east, in Gadchiroli and Chandrapur.",
      definition:
        "- Forest circles by share of forest area (2024): **Gadchiroli 20.8%**, **Nagpur 12.5%**, **Dhule 10.4%**, **Thane 9.5%**.\n" +
        "- Coal in **Chandrapur** district: **Bander, Ghugus, Telwasa**. **Wani** is in Yavatmal.\n" +
        "- The **Hetawane** major irrigation scheme is in **Raigad**.\n" +
        "- **Kirloskar** makes farm tools and pumps on a large scale.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Gadchiroli; Nagpur circle", "20.8%; 12.5%"], pyqExampleId: "59964fd9-2960-4320-840d-840cb5c13e9f" },
          { cells: ["Dhule; Thane circle", "10.4%; 9.5%"], pyqExampleId: "59964fd9-2960-4320-840d-840cb5c13e9f" },
          { cells: ["Coal places in Chandrapur", "Bander, Ghugus, Telwasa"], pyqExampleId: "6367858c-c26e-4861-979f-0f4cb2311a1b" },
          { cells: ["Hetawane scheme", "Raigad"], pyqExampleId: "ab7c8823-1a35-4083-b0a9-480c26a64362" },
          { cells: ["Farm tools on a large scale", "Kirloskar"], pyqExampleId: "4b4c8a9b-6f55-473b-845a-f516b6567521" },
        ],
      },
      pyqExampleId: "59964fd9-2960-4320-840d-840cb5c13e9f",
      selfCheckExample: {
        prompt: "Which forest circle has the largest share of Maharashtra's forest?",
        steps: ["The thickest forests are in the far east of Vidarbha.", "That is the Gadchiroli circle."],
        answer: "Gadchiroli, about 20.8%.",
      },
      practiceSet: [
        { prompt: "In which district is the Hetawane scheme?", answer: "Raigad" },
        { prompt: "Is Wani in Chandrapur district?", answer: "No, in Yavatmal" },
      ],
      traps: [
        {
          title: "Wani is Yavatmal",
          body: "Wani is a coal town, but in **Yavatmal**; the Chandrapur list is Bander, Ghugus and Telwasa.",
        },
        {
          title: "Ranbaxy, Bajaj and Pioneer are decoys",
          body: "Medicines, two-wheelers and seeds. The farm-tool maker is **Kirloskar**.",
        },
      ],
    },
  ],
};
