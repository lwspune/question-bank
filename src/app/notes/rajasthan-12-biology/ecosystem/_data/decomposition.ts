import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EC_DECOMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Decomposition",
  title: "Decomposition",
  oneLineDefinition:
    "Decomposition is the breakdown of detritus by decomposers into carbon dioxide, water and nutrients, through fragmentation, leaching, catabolism, humification and mineralisation.",
  whyItMatters:
    "1 question, a 2026 long answer given as the OR of the pyramid question: draw the pyramid of biomass, then describe the process and products of decomposition. Learn the five steps in order, what forms in each, and the factors that speed it up or slow it down.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbec-detritus",
      name: "The five steps of decomposition, its products and its rate",
      intuition:
        "A fallen leaf does not vanish in a day. Earthworms tear it into bits, rain washes out what dissolves, microbes digest the rest, and what is left becomes dark humus that slowly gives up its nutrients to the soil.",
      definition:
        "- **Detritus** is the raw material: dead leaves, bark and flowers, dead animals and faecal matter. **Decomposers** turn this complex organic matter into **inorganic substances**: carbon dioxide, water and nutrients. This is **decomposition**.\n" +
        "- **Fragmentation**: **detritivores** such as the earthworm break detritus into small pieces. The earthworm is called the farmer's friend because it does this and also loosens the soil.\n" +
        "- **Leaching**: nutrients that dissolve in water seep down into the soil and are **precipitated as salts the plants cannot use**.\n" +
        "- **Catabolism**: **enzymes of bacteria and fungi** break detritus into simpler inorganic substances.\n" +
        "- These three steps go on **at the same time** on the same detritus.\n" +
        "- **Humification**: a **dark, amorphous** substance, **humus**, builds up in the soil. It resists microbes, breaks down very slowly and, being **colloidal**, holds nutrients like a store.\n" +
        "- **Mineralisation**: some microbes break humus down further and **release inorganic nutrients**.\n" +
        "- **Rate.** Decomposition mostly **needs oxygen**. It is **slow** when detritus is rich in **lignin and chitin**, and **fast** when it is rich in **nitrogen and water-soluble substances such as sugars**. **Temperature and soil moisture** matter most: warm, moist soil speeds it up; cold soil and lack of oxygen slow it, so organic matter piles up.",
      table: {
        columns: ["Step", "Done by", "Result"],
        rows: [
          { cells: ["Fragmentation", "Detritivores such as earthworms", "Detritus in small particles"] },
          { cells: ["Leaching", "Water moving down the soil", "Soluble nutrients deposited as unavailable salts"] },
          { cells: ["Catabolism", "Bacterial and fungal enzymes", "Simpler inorganic substances"] },
          { cells: ["Humification", "Slow change in the soil", "Humus, a dark colloidal store of nutrients"] },
          { cells: ["Mineralisation", "Some soil microbes acting on humus", "Inorganic nutrients set free"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sawdust rich in lignin and fresh pea leaves rich in nitrogen lie on the same warm, moist soil. Which decomposes faster, and why?",
        steps: [
          "The climate is the same for both, so the chemical make-up of the detritus decides the rate.",
          "Lignin slows decomposition; nitrogen and soluble sugars speed it up.",
        ],
        answer: "The pea leaves, because detritus rich in nitrogen breaks down faster than detritus rich in lignin",
      },
      practiceSet: [
        { prompt: "Name the dark, colloidal substance formed by humification.", answer: "Humus" },
        { prompt: "Which two climatic factors most control the rate of decomposition?", answer: "Temperature and soil moisture" },
        { prompt: "Why does dead matter build up in cold, waterlogged soil?", answer: "Low temperature and lack of oxygen slow decomposition" },
      ],
      pyqExampleId: "c673185e-6f46-4bae-997c-096421c47586",
      traps: [
        {
          title: "Detritivores fragment, enzymes catabolise",
          body: "Earthworms only break detritus into pieces. The chemical breakdown into inorganic substances is catabolism, by enzymes of bacteria and fungi.",
        },
        {
          title: "Leached nutrients are lost to plants",
          body: "Leaching does not feed the roots: the dissolved nutrients go down and settle as salts the plants cannot use.",
        },
        {
          title: "Humus is not quickly used up",
          body: "Humus resists microbes and breaks down very slowly. Its nutrients come out only later, in mineralisation.",
        },
        {
          title: "Write the products as well as the steps",
          body: "A question on the process and products wants both: the five steps, and the end products carbon dioxide, water, inorganic nutrients and humus.",
        },
      ],
    },
  ],
};
