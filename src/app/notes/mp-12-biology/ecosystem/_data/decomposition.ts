import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EC_DECOMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Decomposition",
  title: "Decomposition",
  oneLineDefinition:
    "Decomposition is the breaking down of dead organic matter (detritus) by decomposers into carbon dioxide, water and nutrients, in the steps fragmentation, leaching, catabolism, humification and mineralisation.",
  whyItMatters:
    "1 question, a 2023 written answer (the OR of the abiotic factors question): what is decomposition? Write the definition with the raw material and the products, then the five steps in order with what happens in each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbec-decay",
      name: "Detritus, the steps of decomposition and what controls its rate",
      intuition:
        "Leave a heap of neem leaves in a corner of the garden for a monsoon. Termites and earthworms chew it, rain soaks through it, moulds and bacteria digest it, and at the end you find crumbly dark soil. That whole change is decomposition.",
      definition:
        "- **Decomposers break down complex organic matter into inorganic substances** like **carbon dioxide, water and nutrients**; this process is **decomposition**.\n" +
        "- The raw material is **detritus**: dead plant remains such as leaves, bark and flowers, and dead remains of animals, including **faecal matter**.\n" +
        "- **Fragmentation**: **detritivores** (for example the **earthworm**) break detritus into smaller particles.\n" +
        "- **Leaching**: water-soluble inorganic nutrients go down into the soil horizon and get **precipitated as unavailable salts**.\n" +
        "- **Catabolism**: **bacterial and fungal enzymes** degrade detritus into simpler inorganic substances.\n" +
        "- Fragmentation, leaching and catabolism go on **simultaneously** on the detritus.\n" +
        "- **Humification**: a **dark coloured, amorphous** substance called **humus** builds up. It is highly **resistant to microbial action**, decomposes extremely slowly, and being **colloidal** it is a **reservoir of nutrients**.\n" +
        "- **Mineralisation**: some microbes degrade the humus further and **release inorganic nutrients**.\n" +
        "- **Rate**: decomposition is largely an **oxygen-requiring** process. It is **slower** when detritus is rich in **lignin and chitin**, and **quicker** when it is rich in **nitrogen and water-soluble substances like sugars**. **Temperature and soil moisture** are the most important climatic factors: warm and moist conditions favour it, while low temperature and **anaerobiosis** inhibit it, so organic matter builds up.",
      table: {
        columns: ["Step", "What happens", "Agent"],
        rows: [
          { cells: ["Fragmentation", "Detritus broken into small particles", "Detritivores, e.g. earthworm"] },
          { cells: ["Leaching", "Soluble nutrients sink and form unavailable salts", "Percolating water"] },
          { cells: ["Catabolism", "Detritus degraded to simple inorganic substances", "Enzymes of bacteria and fungi"] },
          { cells: ["Humification", "Humus, a dark colloidal nutrient store, builds up", "Slow change in the soil"] },
          { cells: ["Mineralisation", "Humus degraded, inorganic nutrients released", "Some soil microbes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Prawn shells, which are rich in chitin, and cut sugarcane tops, rich in sugars, are buried in the same warm, damp compost pit. Which breaks down first, and why?",
        steps: [
          "Both lie in the same warm, moist pit, so climate does not decide the difference.",
          "Chitin slows decomposition, while water-soluble sugars speed it up.",
        ],
        answer: "The sugarcane tops, because detritus rich in sugars decomposes faster than detritus rich in chitin",
      },
      practiceSet: [
        { prompt: "Name the step in which humus is degraded and inorganic nutrients are released.", answer: "Mineralisation" },
        { prompt: "Which three steps of decomposition go on at the same time?", answer: "Fragmentation, leaching and catabolism" },
        { prompt: "Why does organic matter pile up in a waterlogged marsh?", answer: "Lack of oxygen (anaerobiosis) inhibits decomposition" },
      ],
      pyqExampleId: "bc339980-782d-4053-a68b-bf2ce8da20bf",
      traps: [
        {
          title: "Earthworms do not catabolise",
          body: "Detritivores only fragment detritus. Breaking it into inorganic substances is catabolism, done by the enzymes of bacteria and fungi.",
        },
        {
          title: "Keep the order of the five steps",
          body: "Humification comes before mineralisation: humus must form before microbes can degrade it and release nutrients. Writing them the other way round loses the step marks.",
        },
        {
          title: "Name the products",
          body: "A definition of decomposition is incomplete without its end products: carbon dioxide, water and inorganic nutrients.",
        },
      ],
    },
  ],
};
