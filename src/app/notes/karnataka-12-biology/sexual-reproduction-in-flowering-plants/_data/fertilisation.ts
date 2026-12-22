import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_SR_FERTILISATION_NOTE: SubtopicNote = {
  subtopicName: "Double Fertilisation",
  title: "Double Fertilisation: Syngamy and Triple Fusion",
  oneLineDefinition:
    "What happens after the pollen tube bursts into a synergid: one male gamete fuses with the egg, the other with the two polar nuclei, and the ploidy and fate of each product.",
  whyItMatters:
    "1 question, from the 2026 Karnataka II PUC paper (Exam 2): a 2-mark answer naming the two fusions of double fertilisation. For both marks, give each fusion with the nuclei that fuse and the product, with its ploidy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabsr-double",
      name: "Syngamy and triple fusion in one embryo sac",
      intuition:
        "A pollen tube is a delivery van carrying two male gametes, and neither is wasted. One goes to the egg and starts the new plant. The other goes to the central cell and starts the food store that will feed it. Two deliveries, two fusions, in one embryo sac.",
      definition:
        "- The pollen tube enters **one of the synergids** and releases **two male gametes** into its cytoplasm.\n" +
        "- **Syngamy**: one male gamete moves to the **egg cell** and fuses with its nucleus. The product is a **diploid zygote (2n)**.\n" +
        "- **Triple fusion**: the other male gamete moves to the **two polar nuclei** in the central cell and fuses with them. The product is the **triploid primary endosperm nucleus, PEN (3n)**. It is called triple fusion because **three haploid nuclei** fuse.\n" +
        "- Because **two kinds of fusion** take place in one embryo sac, the event is called **double fertilisation**. It is **unique to flowering plants**.\n" +
        "- After triple fusion the central cell becomes the **primary endosperm cell (PEC)** and develops into the **endosperm**. The zygote develops into the **embryo**.",
      table: {
        columns: ["Fusion", "Nuclei taking part", "Product and ploidy", "Develops into"],
        rows: [
          { cells: ["Syngamy", "One male gamete and the egg nucleus (2 haploid nuclei)", "Zygote, 2n", "Embryo"] },
          {
            cells: ["Triple fusion", "The other male gamete and the two polar nuclei (3 haploid nuclei)", "Primary endosperm nucleus, 3n", "Endosperm"],
            noteAmber: "Board 2026 (Exam 2) asked the names of the two fusions in double fertilisation.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In one embryo sac, how many haploid nuclei in total take part in fertilisation, and what is the ploidy of each product?",
        steps: [
          "Syngamy joins 2 haploid nuclei (a male gamete and the egg), giving a 2n zygote.",
          "Triple fusion joins 3 haploid nuclei (a male gamete and two polar nuclei), giving a 3n primary endosperm nucleus.",
          "2 + 3 = 5 haploid nuclei take part in all.",
        ],
        answer: "5 haploid nuclei; the zygote is 2n and the primary endosperm nucleus is 3n",
      },
      practiceSet: [
        { prompt: "Into which cell of the embryo sac does the pollen tube release its two male gametes?", answer: "One of the synergids" },
        { prompt: "What does the central cell become after triple fusion, and what does it develop into?", answer: "The primary endosperm cell (PEC); it develops into the endosperm" },
        { prompt: "If the leaf cells of a plant have 24 chromosomes, how many does its primary endosperm nucleus have?", answer: "36, since the leaf is 2n (n = 12) and the PEN is 3n" },
        { prompt: "Is double fertilisation seen in gymnosperms?", answer: "No; it is unique to flowering plants" },
      ],
      pyqExampleId: "9eceab61-13bb-46c1-8915-3770d6fa2162",
      traps: [
        {
          title: "Two eggs, two zygotes",
          body: "Only one egg is fertilised. The second fusion is of a male gamete with the two polar nuclei, which gives the endosperm.",
        },
        {
          title: "Calling the zygote triploid",
          body: "The zygote comes from two haploid nuclei and is 2n. The triploid product is the primary endosperm nucleus.",
        },
        {
          title: "Triple fusion with three male gametes",
          body: "A pollen tube carries only two male gametes. Triple fusion is one male gamete with two polar nuclei.",
        },
      ],
    },
  ],
};
