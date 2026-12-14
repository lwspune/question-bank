import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_GENETICS_NOTE: SubtopicNote = {
  subtopicName: "Cells, Genes and Biotechnology",
  title: "Cells, Genes and Biotechnology",
  oneLineDefinition:
    "DNA and RNA, stop codons, the stages of meiosis, jumping genes, sulphur amino acids, the enzyme of fermentation, Haeckel's law and two products of biotechnology.",
  whyItMatters:
    "Nine questions in the bank, each a single named fact or order. The meiosis order and the three stop codons are the two to learn by heart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbige-genes",
      name: "DNA, codons and cell division",
      intuition:
        "DNA and RNA differ in three ways, three codons tell the ribosome to stop, and meiosis pairs and swaps chromosomes in five steps.",
      definition:
        "- **DNA and RNA** differ in the **sugar**, a **base** (thymine in DNA, uracil in RNA) and the **number of strands**.\n" +
        "- **Stop codons**: **UAA, UAG, UGA**.\n" +
        "- Prophase I of **meiosis**: **leptotene, zygotene, pachytene, diplotene, diakinesis**.\n" +
        "- **Barbara McClintock** found **transposons** (jumping genes) in maize in 1948.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Basic difference between DNA and RNA", "Sugar, base and number of strands"], pyqExampleId: "d41bdf78-1f5b-44f5-919f-abb782f1ac92" },
          { cells: ["Codons that end a peptide chain", "UGA, UAA, UAG"], pyqExampleId: "55e490e3-b8b2-434a-ace4-43efcc7e6031" },
          { cells: ["Order of the phases of meiosis", "Leptotene, zygotene, pachytene, diplotene, diakinesis"], pyqExampleId: "3238e7d0-5898-4957-bd55-4e7a0a059c5c" },
          { cells: ["Discovered transposons in Zea mays", "Barbara McClintock"], pyqExampleId: "a03254e7-e305-4657-ab80-b0a61497d482" },
        ],
      },
      pyqExampleId: "3238e7d0-5898-4957-bd55-4e7a0a059c5c",
      selfCheckExample: {
        prompt: "In which stage of meiosis does crossing over happen?",
        steps: ["Homologous chromosomes pair in zygotene.", "They exchange parts in the next stage, pachytene."],
        answer: "Pachytene.",
      },
      practiceSet: [
        { prompt: "Which base does RNA have in place of thymine?", answer: "Uracil" },
        { prompt: "Name the three stop codons.", answer: "UAA, UAG, UGA" },
      ],
      traps: [
        {
          title: "Zygotene before pachytene",
          body: "The pairs must form (**zygotene**) before they can swap parts (**pachytene**). The option with pachytene second has them backwards.",
        },
        {
          title: "Three differences, not two",
          body: "Sugar and base are both right, but the full answer adds the **number of strands**. Phosphate is the same in both.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbige-biochem",
      name: "Biochemistry, evolution and biotechnology",
      intuition:
        "Each of these is one name tied to one fact: an amino acid, an enzyme, a law, a vaccine.",
      definition:
        "- The **sulphur** amino acids are **methionine and cysteine**.\n" +
        "- **Zymase** turns glucose into ethanol.\n" +
        "- **\"Ontogeny recapitulates phylogeny\"** is **Haeckel's biogenetic law**.\n" +
        "- The Serum Institute of India makes a **recombinant hepatitis B vaccine**.\n" +
        "- **Golden Rice** is rich in **β-carotene**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Amino acids containing sulphur", "Methionine and cysteine"], pyqExampleId: "090ad7e3-07aa-41e0-a6c6-d35a71cdfdc8" },
          { cells: ["Enzyme for glucose to ethanol", "Zymase"], pyqExampleId: "dd14f3ed-d9c3-4d71-ba24-692601b91b35" },
          { cells: ["\"Ontogeny recapitulates phylogeny\"", "Haeckel's biogenetic law"], pyqExampleId: "d5c4bea2-b359-4d95-a8e7-61e9683513ea" },
          { cells: ["Recombinant vaccine of the Serum Institute", "Hepatitis B vaccine"], pyqExampleId: "7bfdb1b1-30de-4aa8-85d4-3a69f8f347f4" },
        ],
      },
      pyqExampleId: "dd14f3ed-d9c3-4d71-ba24-692601b91b35",
      selfCheckExample: {
        prompt: "Which organism supplies zymase for making alcohol?",
        steps: ["Fermentation of sugar to ethanol is done by yeast.", "Zymase is yeast's enzyme for it."],
        answer: "Yeast.",
      },
      practiceSet: [{ prompt: "Which pigment makes Golden Rice golden?", answer: "β-carotene" }],
      traps: [
        {
          title: "Zymase, not maltase",
          body: "Maltase and invertase split sugars into smaller sugars. Turning **glucose into ethanol** is **zymase**.",
        },
        {
          title: "Haeckel, not Darwin",
          body: "Natural selection is Darwin's theory. The line about development repeating evolution is **Haeckel's**.",
        },
      ],
    },
  ],
};
