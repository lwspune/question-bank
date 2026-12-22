import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_SR_FERTILISATION_NOTE: SubtopicNote = {
  subtopicName: "Double Fertilisation",
  title: "Double Fertilisation: Syngamy and Triple Fusion",
  oneLineDefinition:
    "How the two male gametes from one pollen tube make a diploid zygote and a triploid primary endosperm nucleus, and how to work out the chromosome number of each part.",
  whyItMatters:
    "2 questions: what triple fusion is (2023), and an MCQ on the ploidy of the endosperm in angiosperms (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpbsr-triple-fusion",
      name: "Syngamy, triple fusion and the ploidy of each product",
      intuition:
        "One pollen tube delivers two male gametes, and each has its own partner. One joins the egg, two haploid sets making a diploid zygote. The other joins the two polar nuclei, three haploid sets making a triploid nucleus. Count the haploid sets that fuse and you have the ploidy.",
      definition:
        "- The pollen tube enters one **synergid** and releases **two male gametes** into it.\n" +
        "- **Syngamy:** one male gamete fuses with the **egg cell** nucleus, giving a **diploid zygote**, which grows into the **embryo**.\n" +
        "- **Triple fusion:** the other male gamete fuses with the **two polar nuclei** of the central cell, giving a **triploid primary endosperm nucleus (PEN)**. Three haploid nuclei fuse, hence the name.\n" +
        "- The central cell then becomes the **primary endosperm cell (PEC)**, which develops into the **endosperm**.\n" +
        "- Two fusions happen in one embryo sac, so the event is **double fertilisation**, which is **unique to flowering plants**.",
      formula: {
        label: "Ploidy from the number of haploid nuclei that fuse",
        latex: "\\text{zygote} = n + n = 2n, \\qquad \\text{PEN} = n + n + n = 3n",
        symbols: [
          { symbol: "\\(n\\)", meaning: "one haploid set, the number in a gamete, egg or polar nucleus" },
          { symbol: "\\(2n\\)", meaning: "the diploid number of the plant's body cells" },
        ],
      },
      authoredExample: {
        prompt: "A plant has 18 chromosomes in its leaf cells. How many chromosomes are there in its male gamete, its zygote and its endosperm?",
        steps: [
          "Leaf cells are diploid: \\(2n = 18\\), so \\(n = 9\\).",
          "Male gamete: \\(n = 9\\).",
          "Zygote: \\(2n = 18\\).",
          "Endosperm: \\(3n = 3 \\times 9 = 27\\).",
        ],
        answer: "Male gamete 9, zygote 18, endosperm 27",
      },
      selfCheckExample: {
        prompt: "The endosperm cells of a cereal have 21 chromosomes. How many chromosomes does each of its synergids have?",
        steps: [
          "Endosperm is triploid: \\(3n = 21\\), so \\(n = 7\\).",
          "Synergids are cells of the embryo sac, which is haploid: 7.",
        ],
        answer: "7 chromosomes",
      },
      practiceSet: [
        { prompt: "Which cell of the embryo sac does the pollen tube enter?", answer: "One of the synergids" },
        { prompt: "What does the primary endosperm cell develop into?", answer: "The endosperm" },
        { prompt: "If the egg of a plant has 12 chromosomes, how many does its zygote have?", answer: "24" },
      ],
      pyqExampleId: "f41c7cdd-0f7d-49be-b27a-d222a9502b23",
      traps: [
        {
          title: "Calling the endosperm diploid",
          body: "Endosperm comes from three fused haploid nuclei, so it is triploid (3n). Only the zygote and the embryo are diploid.",
        },
        {
          title: "Triple fusion as three gametes",
          body: "Triple fusion joins ONE male gamete with TWO polar nuclei. There is no third gamete.",
        },
        {
          title: "Double fertilisation in other plant groups",
          body: "Double fertilisation is an event unique to flowering plants. Do not give it as a feature of any other plant group.",
        },
      ],
    },
  ],
};
