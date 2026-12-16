import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L1_TRANSPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Transpiration and Water Transport in Plants",
  title: "Transpiration in Plants",
  oneLineDefinition:
    "Transpiration is the loss of water as water vapour from the aerial parts of a plant, mainly through the stomata of the leaves; it pulls water up the plant.",
  whyItMatters:
    "One question, from the 2018 board paper, set on the older syllabus: the name of the loss of water vapour through stomata. The present book does not teach it in this chapter, so learn the term and move on.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l1-transpiration",
      name: "Transpiration and the stomata",
      intuition:
        "A leaf is full of tiny pores. Water evaporates out of them all day, and as it leaves the top of the plant, more water is drawn up from the roots to take its place.",
      definition:
        "- **Stomata** are tiny pores on the surface of leaves.\n" +
        "- **Transpiration** is the loss of water in the form of **water vapour**, mainly through the stomata.\n" +
        "- It creates a **pull** that helps water rise from the roots to the leaves, and it **cools** the plant.\n" +
        "- Asked in 2018 on the older syllabus; the present book does not cover it.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Stomata", "Tiny pores on leaves"] },
          { cells: ["Transpiration", "Loss of water vapour from leaves, mainly through stomata"] },
          { cells: ["Transpiration pull", "The pull that helps water move up the plant"] },
        ],
      },
      practiceSet: [
        { prompt: "Through which pores do leaves lose most of their water vapour?", answer: "The stomata" },
        { prompt: "Give one use of transpiration to the plant.", answer: "It helps water rise from the roots (it also cools the plant)" },
      ],
      pyqExampleId: "758d866a-45ee-49c9-8f32-be873acf7a8f",
      traps: [
        {
          title: "Choosing diffusion or osmosis",
          body: "The loss of water VAPOUR from leaves has its own name: transpiration.",
        },
      ],
    },
  ],
};
