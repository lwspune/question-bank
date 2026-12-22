import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_SR_FERTILISATION_NOTE: SubtopicNote = {
  subtopicName: "Double Fertilisation",
  title: "Double Fertilisation: Syngamy, Triple Fusion and Ploidy",
  oneLineDefinition:
    "How the two male gametes released in a synergid make two fusions, syngamy with the egg and triple fusion with the two polar nuclei, and the ploidy of the zygote, the primary endosperm nucleus and the tissues they form.",
  whyItMatters:
    "2 questions: a 2-mark answer in 2024 asking to explain double fertilisation, and a 2026 Section A MCQ asking which cell of the embryo sac becomes the primary endosperm cell. A full answer names both fusions, both products and what each becomes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbsr-twofusions",
      name: "Syngamy and triple fusion in one embryo sac",
      intuition:
        "One pollen tube, two male gametes, two jobs. The first gamete joins the egg and starts the next plant. The second joins the two polar nuclei and starts the food store that will feed that plant. Because both fusions happen in the same embryo sac at the same visit, the whole event is called double fertilisation, and only flowering plants do it.",
      definition:
        "- The pollen tube enters **one synergid** and releases the **two male gametes** into its cytoplasm.\n" +
        "- **Syngamy**: one male gamete moves to the **egg cell** and fuses with its nucleus, forming the **diploid zygote**.\n" +
        "- **Triple fusion**: the other male gamete moves to the **two polar nuclei** in the **central cell** and fuses with them, forming the **triploid primary endosperm nucleus (PEN)**. Three haploid nuclei fuse, hence the name.\n" +
        "- Since **two kinds of fusion** take place in one embryo sac, the event is called **double fertilisation**. It is **unique to flowering plants**.\n" +
        "- The **zygote** develops into the **embryo**; the **central cell** becomes the **primary endosperm cell (PEC)** and develops into the **endosperm**.",
      table: {
        columns: ["Fusion", "What fuses", "Product", "Develops into"],
        rows: [
          { cells: ["Syngamy", "Male gamete 1 and the egg nucleus", "Zygote (2n)", "Embryo"] },
          { cells: ["Triple fusion", "Male gamete 2 and the two polar nuclei", "Primary endosperm nucleus (3n)", "Endosperm"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many haploid nuclei in all take part in the two fusions of double fertilisation? Show the count.",
        steps: [
          "Syngamy: one male gamete and the egg nucleus, 2 nuclei.",
          "Triple fusion: the other male gamete and the two polar nuclei, 3 nuclei.",
          "Total: \\(2 + 3 = 5\\) haploid nuclei.",
        ],
        answer: "5 haploid nuclei (2 in syngamy and 3 in triple fusion)",
      },
      practiceSet: [
        { prompt: "Which fusion forms the zygote?", answer: "Syngamy" },
        { prompt: "Why is the second fusion called triple fusion?", answer: "Because three haploid nuclei fuse: one male gamete and the two polar nuclei" },
        { prompt: "In which group of plants does double fertilisation occur?", answer: "Only in flowering plants (angiosperms)" },
      ],
      pyqExampleId: "e68fea54-e4aa-4cc4-8434-9caad1e594f5",
      traps: [
        {
          title: "\"Two eggs are fertilised\"",
          body: "An embryo sac has one egg. The second male gamete fuses with the polar nuclei, not with a second egg.",
        },
        {
          title: "\"Triple fusion joins three male gametes\"",
          body: "A pollen tube carries only two male gametes. Triple fusion is one male gamete plus two polar nuclei.",
        },
        {
          title: "Half an answer for 2 marks",
          body: "\"Explain double fertilisation\" needs both fusions, each product with its ploidy, and what each becomes. A labelled figure of the fertilised embryo sac (zygote at the micropylar end, PEN in the centre) adds marks in a longer answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbsr-triploid",
      name: "Ploidy after fertilisation: why the endosperm is 3n",
      intuition:
        "Add the sets of chromosomes that fuse. Egg (n) plus male gamete (n) gives 2n, the zygote. Two polar nuclei (n each) plus a male gamete (n) gives 3n. Once you know the chromosome number of one cell, you can work out every other cell in the ovule by this simple addition.",
      definition:
        "- Gametophyte cells are **haploid (n)**: the egg, synergids, antipodals, polar nuclei and male gametes.\n" +
        "- Sporophyte tissues are **diploid (2n)**: the nucellus, the integuments, the megaspore mother cell and the zygote.\n" +
        "- The **central cell** with its two polar nuclei becomes, after triple fusion, the **primary endosperm cell (PEC)**, which is **triploid (3n)**, and so is the endosperm.",
      formula: {
        label: "Ploidy of the primary endosperm nucleus",
        latex: "\\text{PEN} = n_{\\text{polar}} + n_{\\text{polar}} + n_{\\text{male}} = 3n, \\qquad \\text{zygote} = n_{\\text{egg}} + n_{\\text{male}} = 2n",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the haploid number of chromosomes of the species" },
          { symbol: "\\(\\text{PEN}\\)", meaning: "primary endosperm nucleus" },
        ],
      },
      authoredExample: {
        prompt: "The leaf cells of a plant have 16 chromosomes. How many chromosomes are in its egg, zygote, nucellus cell and endosperm cell?",
        steps: [
          "Given: \\(2n = 16\\), so \\(n = 8\\).",
          "Egg (haploid): \\(n = 8\\).",
          "Zygote: \\(n + n = 2n = 16\\).",
          "Nucellus (diploid tissue of the ovule): \\(2n = 16\\).",
          "Endosperm: \\(n + n + n = 3n = 24\\).",
        ],
        answer: "Egg 8, zygote 16, nucellus 16, endosperm 24",
      },
      selfCheckExample: {
        prompt: "An endosperm cell has 36 chromosomes. How many chromosomes does a synergid of the same plant have, and how many does its megaspore mother cell have?",
        steps: [
          "Endosperm is \\(3n = 36\\), so \\(n = 12\\).",
          "A synergid is haploid: 12.",
          "The megaspore mother cell is diploid: \\(2n = 24\\).",
        ],
        answer: "Synergid 12, megaspore mother cell 24",
      },
      practiceSet: [
        { prompt: "A plant has \\(2n = 20\\). How many chromosomes are in its primary endosperm nucleus?", answer: "\\(3n = 30\\)" },
        { prompt: "A plant has \\(2n = 20\\). How many chromosomes are in one antipodal cell?", answer: "\\(n = 10\\)" },
        { prompt: "What is the ploidy of the zygote?", answer: "Diploid (2n)" },
      ],
      pyqExampleId: "79316160-12f6-4e3c-8460-23e5cc1ed821",
      traps: [
        {
          title: "The egg cell becomes the endosperm",
          body: "The egg becomes the zygote and then the embryo. It is the central cell, after triple fusion, that becomes the primary endosperm cell.",
        },
        {
          title: "Dividing an endosperm count by 2",
          body: "Endosperm is 3n. To get n from an endosperm count, divide by 3, not by 2.",
        },
      ],
    },
  ],
};
