import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_PI_MUTATIONS_NOTE: SubtopicNote = {
  subtopicName: "Mutation",
  title: "Mutation, Chromosome Sets and Aneuploidy",
  oneLineDefinition:
    "What a mutation is, point and frame-shift mutations and mutagens, the chromosome set n and its multiples, and the names for one chromosome gained or lost.",
  whyItMatters:
    "2 questions, both 2025 MCQs: which symbol stands for the basic number of chromosomes, and which condition has an extra pair of one chromosome (tetrasomic). The terms beyond trisomy and monosomy are not in the present NCERT book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbpi-chromoset",
      name: "Mutation and the chromosome set",
      intuition:
        "A mutation can be as small as one wrong letter in the DNA or as large as a whole extra set of chromosomes. Either way the change is copied into the cells that come after it, which is why it shows up as variation.",
      definition:
        "- A **mutation** is a change in the DNA sequence that changes the **genotype and phenotype** of an organism. Along with **recombination**, it is a source of **variation**.\n" +
        "- Loss (**deletion**) or gain (**insertion or duplication**) of a segment of DNA alters a chromosome. Such **chromosomal aberrations** are common in **cancer cells**.\n" +
        "- A change in a **single base pair** of DNA is a **point mutation**; the classic example is **sickle-cell anaemia**.\n" +
        "- Deletion or insertion of base pairs causes **frame-shift mutations**.\n" +
        "- Chemical and physical agents that cause mutations are **mutagens**; **UV radiation** is one.\n" +
        "- One set of chromosomes, the set in a gamete, is the **haploid number, n**. Body cells of a diploid have **2n**. When cytokinesis fails after telophase, a whole set is added: **polyploidy** (3n, 4n), often seen in **plants**.",
      table: {
        columns: ["Symbol", "Meaning", "Where it is found"],
        rows: [
          { cells: ["\\(n\\)", "One set of chromosomes (haploid)", "Gametes"] },
          { cells: ["\\(2n\\)", "Two sets (diploid)", "Body cells of a diploid organism"] },
          { cells: ["\\(3n\\), \\(4n\\)", "Three or four sets (polyploid)", "Polyploid organisms, often plants"] },
        ],
      },
      selfCheckExample: {
        prompt: "A plant species has 2n = 20. How many chromosomes are in its gametes, and in a tetraploid plant of the same species?",
        steps: [
          "One set: \\(n = 20 \\div 2 = 10\\); gametes carry one set.",
          "Tetraploid: \\(4n = 4 \\times 10 = 40\\).",
        ],
        answer: "10 in the gametes; 40 in the tetraploid",
      },
      practiceSet: [
        { prompt: "What is a point mutation? Give the classic example.", answer: "A change in a single base pair of DNA; sickle-cell anaemia" },
        { prompt: "Name one physical mutagen.", answer: "UV radiation" },
        { prompt: "What does failure of cytokinesis after telophase lead to?", answer: "Polyploidy: a whole extra set of chromosomes" },
      ],
      pyqExampleId: "feee162a-552a-405e-9400-a478f0070692",
      traps: [
        {
          title: "n is one set, 2n is two",
          body: "The single set in a gamete is n. Body cells of a diploid are 2n. Do not call the body-cell number the basic number.",
        },
        {
          title: "Point mutation is one base pair",
          body: "Sickle-cell anaemia is a point mutation, not a chromosomal aberration. Aberrations involve whole segments of a chromosome.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-aneuploid",
      name: "Aneuploidy: one chromosome too many or too few",
      intuition:
        "Polyploidy adds a whole set. Aneuploidy is smaller: a single chromosome goes missing or turns up extra because chromatids failed to separate properly. The names simply count how many copies of that one chromosome are left.",
      definition:
        "- **Aneuploidy** is the gain or loss of one or more chromosomes, caused by **failure of segregation of chromatids** during cell division.\n" +
        "- NCERT names two kinds: **trisomy** (one extra copy, \\(2n + 1\\), as chromosome 21 in Down's syndrome) and **monosomy** (one copy missing, \\(2n - 1\\), as the lost X in Turner's syndrome).\n" +
        "- Bihar Board also asks the other names (2025): **tetrasomic** \\(2n + 2\\) (one chromosome present four times, an extra pair of it), **double trisomic** \\(2n + 1 + 1\\) (two different chromosomes three times each) and **nullisomic** \\(2n - 2\\) (both members of one pair lost). These are not in the present NCERT book: learn the formulas only.",
      table: {
        columns: ["Name", "Formula", "What has changed"],
        rows: [
          { cells: ["Monosomic", "\\(2n - 1\\)", "One chromosome of a pair missing"] },
          { cells: ["Nullisomic", "\\(2n - 2\\)", "Both members of one pair missing"] },
          { cells: ["Trisomic", "\\(2n + 1\\)", "One chromosome present three times"] },
          { cells: ["Double trisomic", "\\(2n + 1 + 1\\)", "Two different chromosomes present three times each"] },
          { cells: ["Tetrasomic", "\\(2n + 2\\)", "One chromosome present four times"] },
        ],
      },
      selfCheckExample: {
        prompt: "A plant has 2n = 16. How many chromosomes do its monosomic and trisomic forms have?",
        steps: [
          "Monosomic is \\(2n - 1 = 16 - 1 = 15\\).",
          "Trisomic is \\(2n + 1 = 16 + 1 = 17\\).",
        ],
        answer: "15 (monosomic) and 17 (trisomic)",
      },
      practiceSet: [
        { prompt: "Write the chromosome formula of a nullisomic.", answer: "\\(2n - 2\\)" },
        { prompt: "How many chromosomes does a human with monosomy have?", answer: "45" },
        { prompt: "What causes aneuploidy?", answer: "Failure of segregation of chromatids during cell division" },
      ],
      pyqExampleId: "57b598a8-6ea6-4a17-b91f-9a1907a498e1",
      traps: [
        {
          title: "Tetrasomic is not double trisomic",
          body: "Both add two chromosomes. Tetrasomic adds two copies of the SAME chromosome; double trisomic adds one copy each of two DIFFERENT chromosomes.",
        },
        {
          title: "Aneuploidy is not polyploidy",
          body: "Aneuploidy changes one or a few chromosomes (\\(2n + 1\\)); polyploidy adds whole sets (\\(3n\\), \\(4n\\)).",
        },
      ],
    },
  ],
};
