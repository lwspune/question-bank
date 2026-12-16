import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_SR_FERTILISATION_NOTE: SubtopicNote = {
  subtopicName: "Double Fertilisation",
  title: "Double Fertilisation: Syngamy and Triple Fusion",
  oneLineDefinition:
    "How the pollen tube delivers two male gametes into a synergid, how one fuses with the egg (syngamy) and the other with the two polar nuclei (triple fusion), and the ploidy of every cell that results.",
  whyItMatters:
    "10 questions, and nine of them come from board papers, in every year from 2023 to 2026. Three of the long answers ask you to explain double fertilisation from the pollen tube's entry to the products and their fate (2023, 2024, 2025), and the board also asks how the pollen tube enters the embryo sac, to identify the cells of a fertilised embryo sac, and to work out the chromosome numbers of the endosperm, zygote or gametes from one given number.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbsr-double",
      name: "Syngamy and triple fusion: the two fusions in one embryo sac",
      intuition:
        "One pollen tube brings two male gametes, and both are used. The first fuses with the egg and makes the zygote, the future plant. The second fuses with the two polar nuclei in the central cell and makes a triploid nucleus that will build the endosperm, the food store. Two fusions in one embryo sac: that is double fertilisation, found only in flowering plants.",
      definition:
        "- The pollen tube enters the ovule through the **micropyle**, then enters **one of the synergids** through the **filiform apparatus**.\n" +
        "- It releases the **two male gametes** into the cytoplasm of the synergid.\n" +
        "- **Syngamy**: one male gamete moves towards the **egg cell** and fuses with its nucleus. This forms a **diploid zygote**.\n" +
        "- **Triple fusion**: the other male gamete moves towards the **two polar nuclei** in the central cell and fuses with them, producing a **triploid primary endosperm nucleus (PEN)**. Three haploid nuclei fuse, hence the name.\n" +
        "- Since **two types of fusion**, syngamy and triple fusion, take place in one embryo sac, the phenomenon is called **double fertilisation**, an event **unique to flowering plants**.\n" +
        "- **Fates**: the central cell becomes the **primary endosperm cell (PEC)** and develops into the **endosperm**; the zygote develops into the **embryo**.",
      table: {
        columns: ["Fusion", "Nuclei that fuse", "Product", "Develops into"],
        rows: [
          {
            cells: ["Syngamy", "One male gamete and the egg nucleus", "Zygote (2n)", "Embryo"],
            pyqExampleId: "77cfc19b-be3d-4ae4-8024-0bcb82f251d0",
            noteAmber: "Board 2023 asked you to explain double fertilisation as an event unique to flowering plants.",
          },
          {
            cells: ["Triple fusion", "The other male gamete and the two polar nuclei", "Primary endosperm nucleus (3n)", "Endosperm"],
            pyqExampleId: "c4c14dc8-e1e5-462f-8c2e-faffcd5b4038",
            noteAmber: "The NCERT exercise asks what triple fusion is, where it happens and which nuclei take part.",
          },
          {
            cells: ["Entry of the pollen tube", "Not a fusion: the tube enters a synergid", "Two male gametes released", "The male gametes move on to the egg and the polar nuclei"],
            pyqExampleId: "cc2b4c66-8376-494c-8bb2-3a9ec2cab263",
            noteAmber: "Board 2023 asked from which end the pollen tube enters the ovule of Hibiscus and the fate of its two male nuclei.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is fertilisation in flowering plants called double fertilisation, when only one egg is fertilised?",
        steps: [
          "Two fusions happen in one embryo sac: syngamy (a male gamete with the egg) and triple fusion (the other male gamete with the two polar nuclei).",
          "Both male gametes are used, and the second fusion produces the endosperm nucleus, so the event is called double fertilisation.",
        ],
        answer: "Because two fusions, syngamy and triple fusion, occur in one embryo sac, using both male gametes",
      },
      practiceSet: [
        { prompt: "Name the cell of the embryo sac that the pollen tube enters.", answer: "One of the synergids" },
        { prompt: "What is the product of syngamy, and what does it develop into?", answer: "The diploid zygote; it develops into the embryo" },
        { prompt: "Which cell of the embryo sac becomes the primary endosperm cell after fertilisation?", answer: "The central cell" },
      ],
      pyqExampleId: "3f9def08-af2c-4480-a291-36a70176a08c",
      traps: [
        {
          title: "\"Double fertilisation means two eggs are fertilised\"",
          body: "Only one egg is fertilised. The second fusion is with the two polar nuclei, which form the endosperm.",
        },
        {
          title: "Triple fusion is not three male gametes",
          body: "Triple fusion joins one male gamete with two polar nuclei: three haploid nuclei in all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cbbsr-ploidy",
      name: "Ploidy after fertilisation: n, 2n and 3n",
      intuition:
        "Every gametophyte cell is haploid, n. The zygote gets one n from the egg and one from the male gamete, so it is 2n, like the parent's leaf. The endosperm nucleus gets three n, so it is 3n. Given any one number, find n first and the rest follows.",
      definition:
        "- **Haploid (n)**: the male gametes, the egg, the synergids, the antipodals and each polar nucleus.\n" +
        "- **Diploid (2n)**: the zygote, the embryo, and the plant body (leaf, root), as well as the nucellus and integuments of the ovule.\n" +
        "- **Triploid (3n)**: the primary endosperm nucleus and the endosperm.\n" +
        "- Method: from the number given, find \\(n\\); then the zygote has \\(2n\\) and the endosperm \\(3n\\).",
      formula: {
        label: "Chromosome numbers after double fertilisation",
        latex: "\\(\\text{gamete} = n, \\quad \\text{zygote} = 2n, \\quad \\text{endosperm} = 3n\\)",
        symbols: [
          { symbol: "\\(n\\)", meaning: "chromosome number of a gamete (haploid)" },
          { symbol: "\\(2n\\)", meaning: "chromosome number of the zygote and of the plant's body cells" },
          { symbol: "\\(3n\\)", meaning: "chromosome number of the endosperm" },
        ],
      },
      authoredExample: {
        prompt: "The leaf cells of a plant have 14 chromosomes. Write the chromosome number of its egg cell, zygote and endosperm.",
        steps: [
          "Leaf cells are diploid: \\(2n = 14\\), so \\(n = 7\\).",
          "Egg cell is haploid: \\(n = 7\\).",
          "Zygote is diploid: \\(2n = 14\\).",
          "Endosperm is triploid: \\(3n = 3 \\times 7 = 21\\).",
        ],
        answer: "Egg 7, zygote 14, endosperm 21",
      },
      selfCheckExample: {
        prompt: "The zygote of a plant has 22 chromosomes. How many are there in its endosperm cells and in a synergid?",
        steps: [
          "The zygote is diploid: \\(2n = 22\\), so \\(n = 11\\).",
          "Endosperm \\(= 3n = 33\\); synergid \\(= n = 11\\).",
        ],
        answer: "Endosperm 33, synergid 11",
      },
      practiceSet: [
        { prompt: "The root cells of a plant have 20 chromosomes. How many chromosomes does its endosperm have?", answer: "\\(n = 10\\), so the endosperm has \\(3n = 30\\)" },
        { prompt: "A male gamete of a plant carries 9 chromosomes. Give the chromosome number of its endosperm.", answer: "\\(3n = 27\\)" },
        { prompt: "Write the ploidy of the zygote, the primary endosperm nucleus and an antipodal cell.", answer: "Zygote 2n, primary endosperm nucleus 3n, antipodal n" },
      ],
      pyqExampleId: "fd613fa0-b54c-4657-a1c7-a4feebf6171a",
      traps: [
        {
          title: "Dividing by 2 when the endosperm number is given",
          body: "The endosperm is 3n, so divide by 3 to find n, not by 2.",
        },
        {
          title: "Calling the nucellus haploid",
          body: "The nucellus and integuments are tissues of the parent plant, so they are 2n. Only the cells of the embryo sac are n.",
        },
      ],
    },
  ],
};
