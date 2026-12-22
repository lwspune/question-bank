import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_ORIGIN_NOTE: SubtopicNote = {
  subtopicName: "Origin of Life",
  title: "Origin of Life",
  oneLineDefinition:
    "The five old answers to how life began: special creation, panspermia, spontaneous generation, biogenesis and chemical evolution, with the scientist tied to each.",
  whyItMatters:
    "3 questions: one from 2025 and two from 2026. Two ask for the right or wrong pairing, of a theory with its claim or of a scientist with his model of the first cell, and one asks which theory is the oldest.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboeor-theories",
      name: "Theories of the origin of life",
      intuition:
        "Every theory here answers one question: where did the very first living thing come from? Some say a higher power, some say another planet, some say non-living matter. Only one, biogenesis, says life always comes from life, and that is exactly why it cannot explain the first life.",
      definition:
        "- **Special creation:** the **oldest** theory. All living things were made by a **supernatural power**. It rests on religious belief and offers no scientific proof.\n" +
        "- **Cosmozoic theory (panspermia):** life did not begin on Earth. It came down from **other planets** as spores or microbes called cosmozoa. It is not accepted, because it cannot say how life began on those planets.\n" +
        "- **Spontaneous generation (abiogenesis):** life arose **from non-living matter, all by itself**. **Louis Pasteur** disproved it with his curved neck flask.\n" +
        "- **Biogenesis:** every living thing comes **from a living parent** by reproduction. It explains how life continues, not how the first life arose.\n" +
        "- **Chemical evolution:** life arose from chemicals reacting over a very long time. **Oparin** (1924) and **Haldane** (1929) built it up; the next page follows its steps.",
      table: {
        columns: ["Theory", "Its claim", "Name to remember"],
        rows: [
          { cells: ["Special creation", "A supernatural power made all life", "The oldest theory"], pyqExampleId: "1f6443c3-1d24-4447-b728-e920dc911483" },
          { cells: ["Cosmozoic (panspermia)", "Life came from another planet as spores", "Cosmozoa"] },
          { cells: ["Abiogenesis", "Life arises from non-living matter", "Disproved by Louis Pasteur"] },
          { cells: ["Biogenesis", "Life comes only from pre-existing life", "Explains continuity, not the first life"] },
          { cells: ["Chemical evolution", "Life built up from simple chemicals", "Oparin and Haldane"] },
        ],
      },
      pyqExampleId: "b03c7c97-38ef-4d46-b111-ce8ba84a8b4d",
      selfCheckExample: {
        prompt: "A statement reads: biogenesis explains how the first living cell appeared on Earth. Is it right?",
        steps: [
          "Biogenesis says a living thing is always produced by an earlier living thing.",
          "The first cell had no living parent, so this theory has nothing to say about it.",
          "Biogenesis explains only how life carries on from one generation to the next.",
        ],
        answer: "No. Biogenesis explains the continuity of life, not the origin of the first life.",
      },
      practiceSet: [
        { prompt: "Which theory says life reached Earth from other planets in the form of spores?", answer: "The cosmozoic theory, also called panspermia" },
        { prompt: "Who disproved the theory of spontaneous generation?", answer: "Louis Pasteur" },
        { prompt: "Which theory of the origin of life rests on a supernatural power and has no scientific proof?", answer: "The theory of special creation" },
        { prompt: "Which two scientists developed the theory of chemical evolution in 1924 and 1929?", answer: "Oparin (1924) and Haldane (1929)" },
      ],
      traps: [
        {
          title: "Abiogenesis is life from the NON-living",
          body: "The prefix **a-** means not. **Abiogenesis** is life from **non-living** matter; **biogenesis** is life from living matter. An option that says abiogenesis means life from living material is the wrong match.",
        },
        {
          title: "Oldest is not the same as accepted",
          body: "The **oldest** theory is **special creation**. Panspermia and the theory of the origin of species came much later, so do not pick them just because they sound ancient.",
        },
        {
          title: "Each model of the first cell has one owner",
          body: "**Oparin** named the **coacervates**, **Sidney Fox** made the **microspheres** and **Haldane** gave the **hot dilute soup**. A pair that gives coacervates to Weismann, or the soup to Oparin, is the swap a hurried student misses.",
        },
      ],
    },
  ],
};
