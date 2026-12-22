import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_PI_MUTATION_NOTE: SubtopicNote = {
  subtopicName: "Mutation",
  title: "Mutation: Point, Frame-shift and Chromosomal Changes",
  oneLineDefinition:
    "What a mutation is, the difference between a point mutation and a frame-shift mutation, chromosomal aberrations from lost or gained DNA segments, and mutagens such as UV radiation.",
  whyItMatters:
    "This page has one question, a 2026 Rajasthan Board fill in the blank on the kind of mutation that the deletion and insertion of base pairs cause. The blanks reward the exact term: point, frame-shift, aberration, mutagen.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbpi-mutationkinds",
      name: "Kinds of mutation",
      intuition:
        "The genetic message is read in words of three letters, with no spaces. Swap one letter and one word changes. Drop or add one letter and every word after it is read wrongly, because the reading frame has slipped.",
      definition:
        "- **Mutation** is a change in the DNA sequence that changes the genotype and the phenotype of an organism. With recombination, it is a source of variation.\n" +
        "- **Chromosomal aberrations:** the loss (**deletion**) or gain (**insertion or duplication**) of a segment of DNA alters a chromosome. Aberrations are common in **cancer cells**.\n" +
        "- **Point mutation:** a change in a **single base pair**. Classic example: **sickle-cell anaemia**.\n" +
        "- **Frame-shift mutation:** the **deletion or insertion of base pairs** shifts the reading frame, so every codon after the change is read wrongly.\n" +
        "- Inserting or deleting **three bases** (or a multiple of three) adds or removes whole codons; the reading frame after that point stays the same.\n" +
        "- **Mutagens** are chemical and physical factors that cause mutations. **UV radiation** is a mutagen.",
      table: {
        columns: ["Kind", "What changes", "Example or result"],
        rows: [
          { cells: ["Point mutation", "One base pair", "Sickle-cell anaemia"] },
          {
            cells: ["Frame-shift mutation", "Base pairs deleted or inserted", "Every codon after the change is misread"],
            noteAmber: "The 2026 paper asked this term as a fill in the blank.",
          },
          { cells: ["Chromosomal aberration", "A DNA segment lost, gained or duplicated", "Abnormal chromosomes, common in cancer cells"] },
          { cells: ["Mutagen", "The cause, not the change", "UV radiation"] },
        ],
      },
      selfCheckExample: {
        prompt: "Read the message THE CAT ATE HIS JAM in three-letter words. Delete the A of CAT and read it again in threes. What kind of mutation does this model?",
        steps: [
          "After the deletion the letters run THECTATEHISJAM.",
          "Read in threes: THE CTA TEH ISJ AM.",
          "Every word after the deleted letter is now nonsense: the frame has shifted.",
        ],
        answer: "A frame-shift mutation (a deletion that shifts the reading frame)",
      },
      practiceSet: [
        { prompt: "Define mutation.", answer: "A change in the DNA sequence that results in a change in the genotype and phenotype of an organism" },
        { prompt: "Give an example of a point mutation.", answer: "Sickle-cell anaemia" },
        { prompt: "Name a physical mutagen.", answer: "UV radiation" },
      ],
      pyqExampleId: "079ee90c-8dba-4d11-9acb-33688a3235a2",
      traps: [
        {
          title: "Substitution is a point mutation, not a frame-shift",
          body: "Changing one base for another leaves the frame in place: only one codon changes. A frame-shift needs bases to be added or lost.",
        },
        {
          title: "Three bases keep the frame",
          body: "Adding or removing three bases adds or removes one codon, and the reading after it is normal. Only numbers of bases that are not multiples of three shift the frame.",
        },
      ],
    },
  ],
};
