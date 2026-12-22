import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_CHROMOSOMES_NOTE: SubtopicNote = {
  subtopicName: "Chromosomes",
  title: "Chromosome shapes, numbers, ploidy and structural changes",
  oneLineDefinition:
    "The parts of a chromosome and its four shapes by centromere position, the chromosome numbers of common organisms, euploidy and aneuploidy, and the four structural changes: deletion, duplication, inversion and translocation.",
  whyItMatters:
    "3 questions, all from April 2026 (22 April Shift II, 23 April Shift I, 24 April Shift I). Two are matches: chromosome type to its letter shape, and organism to its chromosome number. The third shows a diagram of a chromosome whose end segment has been swapped with a segment of another chromosome and asks you to name the change.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbiv-chromosome-types",
      name: "Chromosome structure, the four shapes and chromosome numbers",
      intuition:
        "Picture a chromosome bent at its centromere when spindle fibres pull it. A centromere in the middle gives two equal arms and a V. Slightly off centre gives an L. Near one end gives a J, and right at the end gives a straight rod, an i. The letters follow the centromere moving from the middle to the tip.",
      definition:
        "- A chromosome has two **chromatids** joined at the **centromere** (primary constriction), which carries the **kinetochore**, the disc where spindle fibres attach. The ends are **telomeres**.\n" +
        "- Some chromosomes have **secondary constrictions**: the nucleolus forms at secondary constriction I, and a **satellite (SAT body)** sits at secondary constriction II.\n" +
        "- Chromosomes are made of DNA with histone and non-histone proteins, and are best seen at **metaphase**, when most condensed.\n" +
        "- The chromosome number is fixed for a species, which makes it useful in taxonomy. Diploid numbers worth knowing: fruit fly **8**, roundworm (*C. elegans*) **12**, yeast **32**, mouse **40**, human **46**.\n" +
        "- In humans the X chromosome is **metacentric** and the Y chromosome **acrocentric**.",
      table: {
        columns: ["Type", "Position of centromere", "Shape"],
        rows: [
          { cells: ["Metacentric", "In the middle; two equal arms", "V"] },
          { cells: ["Submetacentric", "A little away from the middle; unequal arms", "L"] },
          { cells: ["Acrocentric", "Near one end; one very short arm", "J"] },
          { cells: ["Telocentric", "At the very end; one arm only", "i (rod)"] },
        ],
      },
      pyqExampleId: "15ccbc24-d278-4477-9048-1b341331f946",
      selfCheckExample: {
        prompt: "A chromosome has its centromere so close to one end that one arm is barely visible. Name its type and its shape, and say which human sex chromosome is of this type.",
        steps: [
          "A centromere near one end, with one very short arm, is acrocentric.",
          "An acrocentric chromosome is J shaped.",
          "The human Y chromosome is acrocentric.",
        ],
        answer: "Acrocentric, J shaped; the Y chromosome.",
      },
      practiceSet: [
        { prompt: "To which part of a chromosome do the spindle fibres attach?", answer: "The kinetochore, at the centromere" },
        { prompt: "What are the ends of a chromosome called?", answer: "Telomeres" },
        { prompt: "At which stage of cell division are chromosomes best studied?", answer: "Metaphase" },
        { prompt: "How many chromosomes are there in a diploid cell of the fruit fly?", answer: "8" },
      ],
      traps: [
        {
          title: "J is acrocentric, L is submetacentric",
          body: "The two off-centre shapes are the ones swapped in matches. **Submetacentric** (a little off centre) is **L**; **acrocentric** (almost at the end) is **J**. Telocentric, at the very end, is the straight **i**.",
        },
        {
          title: "Yeast has more chromosomes than the fruit fly",
          body: "Do not rank chromosome number by body size. Yeast, a single cell, has 32; the fruit fly has 8. A mouse has 40, and a human 46.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbiv-aberrations",
      name: "Ploidy and the four structural changes",
      intuition:
        "A chromosome change is either in the number of chromosomes or in the order of genes along one. For number, ask whether whole sets were added (euploidy) or single chromosomes (aneuploidy). For structure, ask what happened to the segment: lost, repeated, turned around, or moved to a different chromosome.",
      definition:
        "- **Euploidy:** the number is an exact multiple of the basic set: monoploid (n), diploid (2n), triploid (3n), tetraploid (4n) and so on.\n" +
        "- **Aneuploidy:** one or more chromosomes added or lost, so the number is not an exact multiple. Monosomy is 2n minus 1 (Turner's syndrome, 45); trisomy is 2n plus 1 (Down's syndrome, 47).\n" +
        "- **Deletion:** a segment is lost. **Duplication:** a segment is present twice.\n" +
        "- **Inversion:** a segment breaks off and rejoins the same chromosome the other way round, so its gene order is reversed.\n" +
        "- **Translocation:** a segment moves to, or is exchanged with, a **non-homologous** chromosome.",
      table: {
        columns: ["Change", "What happens to the segment", "Gene order ABCDEF becomes"],
        rows: [
          { cells: ["Deletion", "Lost", "ABDEF (C lost)"] },
          { cells: ["Duplication", "Repeated", "ABCCDEF"] },
          { cells: ["Inversion", "Turned round on the same chromosome", "ADCBEF"] },
          { cells: ["Translocation", "Moved to or swapped with a non-homologous chromosome", "ABCDXY (EF exchanged for XY of another chromosome)"] },
        ],
      },
      pyqExampleId: "bd8d8117-c717-4810-b547-4d23fbe45a9e",
      selfCheckExample: {
        prompt: "A chromosome with the gene order KLMNOP is found as KLONMP after a mutation, with no gene lost or gained. Name the change.",
        steps: [
          "The same genes are present, so it is not a deletion or a duplication.",
          "The segment MNO now reads ONM on the same chromosome: it has been reversed.",
        ],
        answer: "Inversion.",
      },
      practiceSet: [
        { prompt: "What is a cell with three complete sets of chromosomes called?", answer: "Triploid (3n)" },
        { prompt: "Is a person with 47 chromosomes euploid or aneuploid?", answer: "Aneuploid (trisomy)" },
        { prompt: "Which structural change places a segment on a non-homologous chromosome?", answer: "Translocation" },
        { prompt: "A gene order ABCDEF becomes ABCDEDEF. Name the change.", answer: "Duplication (DE is repeated)" },
      ],
      traps: [
        {
          title: "Translocation needs a different chromosome",
          body: "If the new segment comes from a **non-homologous** chromosome, it is **translocation**. If the segment only turns round in place, it is **inversion**. Look at whether the letters in the diagram are new letters or the old ones reversed.",
        },
      ],
    },
  ],
};
