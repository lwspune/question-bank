import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_PI_MUTATION_NOTE: SubtopicNote = {
  subtopicName: "Mutation",
  title: "Mutation",
  oneLineDefinition:
    "Mutation as a change in the DNA sequence: chromosomal aberrations from deletions and insertions, point mutations with sickle-cell anaemia as the classic case, frame-shift mutations, and mutagens such as UV.",
  whyItMatters:
    "2 questions: one from the 2026 board paper and one NCERT exercise. The board asked the smallest part of DNA a point mutation can change, and the exercise asks what a point mutation is with an example. Sickle-cell anaemia is the example to give, with the base change GAG to GUG.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbpi-mutation",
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
            pyqExampleId: "43b32669-0769-477b-bea6-4b6697ca16b9",
            noteAmber: "An NCERT exercise asks what a point mutation is, with one example.",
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
      pyqExampleId: "d02af32f-6a58-487d-ad27-46de34ade5cb",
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
  ],
};
