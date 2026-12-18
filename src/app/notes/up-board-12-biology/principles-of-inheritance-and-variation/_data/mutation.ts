import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_PI_MUTATION_NOTE: SubtopicNote = {
  subtopicName: "Mutation",
  title: "Mutation",
  oneLineDefinition:
    "Mutation as a change in the DNA sequence: chromosomal aberrations from deletions and insertions, point mutations with sickle-cell anaemia as the classic case, frame-shift mutations, and mutagens such as UV.",
  whyItMatters:
    "7 UP Board questions, in 2024 and 2026. Sickle-cell anaemia as a point mutation is an MCQ three times, and chromosomal aberrations are a long answer three times, so learn deletion, duplication, inversion and translocation with an example of each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbpi-mutation",
      name: "Mutation and point mutation",
      intuition:
        "Mutation is a change in the DNA. It can be large, a piece of a chromosome lost or gained, or tiny, a single base pair changed. Either way it can change the genotype and the phenotype, and it is a source of variation alongside recombination.",
      definition:
        "- **Mutation** is a phenomenon that results in **alteration of DNA sequences**, and so in changes in the **genotype and phenotype**. Besides recombination, it is another source of **variation**.\n" +
        "- Loss (**deletion**) or gain (**insertion/duplication**) of a segment of DNA alters chromosomes: **chromosomal aberrations**, commonly seen in **cancer cells**.\n" +
        "- A change in a **single base pair** of DNA is a **point mutation**. A classical example is **sickle-cell anaemia**.\n" +
        "- **Deletions and insertions of base pairs** cause **frame-shift mutations**.\n" +
        "- Chemical and physical factors that induce mutations are **mutagens**; **UV radiation** is one.",
      table: {
        columns: ["Kind of change", "Result"],
        rows: [
          { cells: ["Deletion or insertion of a DNA segment", "Chromosomal aberration"] },
          {
            cells: ["Change of a single base pair", "Point mutation (e.g. sickle-cell anaemia: GAG to GUG)"],
          },
          { cells: ["Deletion or insertion of base pairs", "Frame-shift mutation"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name a physical mutagen, and say what a mutagen does.",
        steps: [
          "Mutagens are chemical or physical factors that induce mutations.",
          "UV radiation is a physical mutagen.",
        ],
        answer: "UV radiation; a mutagen induces mutations",
      },
      practiceSet: [
        { prompt: "Besides mutation, which phenomenon leads to variation in DNA?", answer: "Recombination" },
        { prompt: "In which cells are chromosomal aberrations commonly observed?", answer: "Cancer cells" },
      ],
      pyqExampleId: "56c71c56-fc7a-4117-aaa6-d08702d66e00",
      traps: [
        {
          title: "Point mutation is one base pair",
          body: "A point mutation changes a single base pair. A change in a whole chromosome segment is a chromosomal aberration.",
        },
        {
          title: "Frame-shift needs insertion or deletion",
          body: "Substituting one base for another, as in sickle-cell anaemia, does not shift the frame. Frame-shift mutations come from deletions and insertions of base pairs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbpi-aberrations",
      name: "Chromosomal aberrations: deletion, duplication, inversion and translocation",
      intuition:
        "A chromosome can break, and the broken piece can be lost, copied, turned round or stuck onto another chromosome. Each of these changes the order or the number of genes the cell carries, and the change shows up as a disorder. Whole chromosomes can also be gained or lost.",
      definition:
        "- A **chromosomal aberration** is a change in the **structure** or **number** of chromosomes. Such aberrations are commonly seen in **cancer cells**.\n" +
        "- **Deletion**: a segment of a chromosome is **lost**. Loss of part of the short arm of chromosome 5 causes **cri-du-chat syndrome**.\n" +
        "- **Duplication**: a segment is **present twice**, so its genes are repeated.\n" +
        "- **Inversion**: a segment breaks off, **turns through 180 degrees** and joins back, so the **order of its genes is reversed**.\n" +
        "- **Translocation**: a segment moves to a **non-homologous chromosome**; when two chromosomes exchange segments it is a **reciprocal translocation**. A translocation between chromosomes 9 and 22 (the Philadelphia chromosome) is found in **chronic myeloid leukaemia**.\n" +
        "- **Numerical** aberrations: **aneuploidy** (one or more chromosomes gained or lost, from failure of segregation of chromatids) as in Down, Turner and Klinefelter syndromes, and **polyploidy** (a whole extra set, from failure of cytokinesis), common in plants.",
      table: {
        columns: ["Aberration", "What happens", "Example"],
        rows: [
          { cells: ["Deletion", "A segment is lost", "Cri-du-chat syndrome"] },
          { cells: ["Duplication", "A segment is repeated", "Extra copies of the same genes"] },
          { cells: ["Inversion", "A segment is turned round; gene order reversed", "ABCDEF becomes ABEDCF"] },
          { cells: ["Translocation", "A segment moves to a non-homologous chromosome", "Philadelphia chromosome in chronic myeloid leukaemia"] },
          { cells: ["Aneuploidy", "One or more chromosomes gained or lost", "Down, Turner, Klinefelter syndromes"] },
          { cells: ["Polyploidy", "A whole extra set of chromosomes", "Common in plants"] },
        ],
      },
      selfCheckExample: {
        prompt: "The genes on a chromosome lie in the order P Q R S T U. After an aberration they read P Q T S R U. Name the aberration.",
        steps: [
          "No gene is lost or repeated, and all stay on the same chromosome.",
          "The segment R S T now reads T S R: it has turned round and joined back.",
        ],
        answer: "Inversion",
      },
      practiceSet: [
        { prompt: "What is a translocation?", answer: "The movement of a chromosome segment to a non-homologous chromosome" },
        { prompt: "Which aberration repeats a segment of a chromosome?", answer: "Duplication" },
        { prompt: "What is the difference between aneuploidy and polyploidy?", answer: "Aneuploidy is the gain or loss of one or more chromosomes; polyploidy is the gain of a whole set" },
      ],
      pyqExampleId: "a9b02a1f-c35e-4951-9652-ceb248dc8948",
      traps: [
        {
          title: "Translocation goes to a non-homologous chromosome",
          body: "Exchange of segments between homologous chromosomes is crossing over, a normal event of meiosis. A translocation joins a segment to a non-homologous chromosome.",
        },
        {
          title: "Inversion changes the order, not the number",
          body: "In an inversion every gene is still there, once. Only the order of the genes in the inverted segment is reversed.",
        },
      ],
    },
  ],
};
