import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_PI_MUTATION_NOTE: SubtopicNote = {
  subtopicName: "Mutation",
  title: "Mutation",
  oneLineDefinition:
    "A mutation is a change in the DNA sequence that changes the genotype and the phenotype; it may alter a whole chromosome segment, or a single base pair as in a point mutation, and it is a source of variation along with recombination.",
  whyItMatters:
    "2 questions, both from MP Board papers: what a point mutation is, with an example (2024), and sickle cell anaemia as the classic example of a point mutation, as a fill in the blank (2026). The board pairs the two every time, so learn the definition and the example as one answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbpi-point",
      name: "Point mutation, frame-shift mutation and mutagens",
      intuition:
        "DNA is a long sentence written in bases. Change one letter and one word goes wrong (a point mutation); drop or add a letter and every word after it is misread (a frame-shift); break or copy a whole stretch and the chromosome itself changes.",
      definition:
        "- **Mutation** is a change in the **DNA sequence** that changes the **genotype and phenotype**. With **recombination**, it is a source of **variation**.\n" +
        "- Loss (**deletion**) or gain (**insertion or duplication**) of a segment of DNA alters a chromosome: a **chromosomal aberration**, commonly seen in **cancer cells**.\n" +
        "- A change in a **single base pair** of DNA is a **point mutation**. Its classic example is **sickle-cell anaemia**: at the sixth codon of the beta-globin gene **GAG changes to GUG**, so **valine replaces glutamic acid** at the sixth position of the beta-globin chain.\n" +
        "- **Deletion or insertion of base pairs** causes **frame-shift mutations**.\n" +
        "- Chemical and physical factors that cause mutations are **mutagens**; **UV radiation** is one.",
      table: {
        columns: ["Kind of change", "What happens", "Example or result"],
        rows: [
          {
            cells: ["Point mutation", "One base pair changes", "Sickle-cell anaemia (GAG to GUG)"],
            pyqExampleId: "8e8054d7-9d55-44e7-87ee-7f1acaaef9ef",
            noteAmber: "Board 2026 asked sickle cell anaemia as an example of point mutation (fill in the blank).",
          },
          { cells: ["Frame-shift mutation", "Base pairs deleted or inserted", "The reading of every later codon shifts"] },
          { cells: ["Chromosomal aberration", "A segment of DNA lost or gained", "Seen commonly in cancer cells"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In one gene, a single base is deleted near the start; in a second gene, one base is replaced by another. Name each kind of mutation and say which is likely to change more of the protein.",
        steps: [
          "Replacing one base by another changes a single base pair: a point mutation, which changes at most one codon.",
          "Deleting a base shifts the reading of every codon after it: a frame-shift mutation.",
          "So the deletion is likely to change much more of the protein.",
        ],
        answer: "Deletion: frame-shift mutation; replacement: point mutation. The frame-shift changes more of the protein",
      },
      practiceSet: [
        { prompt: "Name one physical mutagen.", answer: "UV radiation" },
        { prompt: "Besides mutation, which process produces variation in DNA?", answer: "Recombination" },
        { prompt: "What do deletions and insertions of base pairs cause?", answer: "Frame-shift mutations" },
        { prompt: "In which cells are chromosomal aberrations commonly observed?", answer: "Cancer cells" },
      ],
      pyqExampleId: "754cec40-b835-472f-8e35-e115689ed20f",
      traps: [
        {
          title: "One base is a point mutation",
          body: "A change in a single base pair is a point mutation. Adding or removing a base is a frame-shift, and a lost chromosome piece is a chromosomal aberration.",
        },
        {
          title: "Glutamic acid out, valine in",
          body: "In sickle-cell anaemia valine takes the place of glutamic acid, not the other way round. Get the direction of the swap right.",
        },
      ],
    },
  ],
};
