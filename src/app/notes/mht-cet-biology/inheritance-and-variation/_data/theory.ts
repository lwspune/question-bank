import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_THEORY_NOTE: SubtopicNote = {
  subtopicName: "Chromosomal Theory of Inheritance",
  title: "The chromosomal theory of inheritance and who found what",
  oneLineDefinition:
    "Sutton and Boveri's chromosomal theory, the parallel it draws between genes and chromosomes, and the names behind each discovery of the chapter, from Mendel to Morgan.",
  whyItMatters:
    "1 question, from 26 April 2026 Shift I: match linkage, chromosomes, the chromosomal theory and the principles of heredity to Morgan, Waldeyer, Sutton and Boveri, and Mendel. Scientist questions also turn up on the linkage page, so one table of names and discoveries covers both.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbiv-scientists",
      name: "The theory, and the scientist behind each idea",
      intuition:
        "Mendel's factors behaved exactly like the chromosomes seen in dividing cells: in pairs, separating into gametes, pairs sorting on their own. Sutton and Boveri put the two side by side and said the factors must sit on the chromosomes. Morgan then proved it with fruit flies and found the exceptions: linkage and crossing over. A CET match question is these names in a shuffled order.",
      definition:
        "- **Chromosomal theory of inheritance** (Sutton and Boveri, 1903): genes are carried on chromosomes, and the behaviour of chromosomes in meiosis explains Mendel's laws.\n" +
        "- Its points: chromosomes, like Mendel's factors, occur in **pairs** in body cells; homologues **separate** in meiosis so each gamete gets one of each pair; different pairs **assort independently**; fertilization restores the pairs.\n" +
        "- Mendel's work was published in **1866** and rediscovered in **1900** by de Vries, Correns and von Tschermak.\n" +
        "- The word **chromosome** was coined by **W. Waldeyer** (1888).\n" +
        "- **T. H. Morgan** worked on *Drosophila*, discovered linkage, sex linkage and crossing over, and won the Nobel Prize in 1933.",
      table: {
        columns: ["Idea or discovery", "Scientist", "Year"],
        rows: [
          { cells: ["Principles (laws) of heredity", "Gregor Johann Mendel", "1866"] },
          { cells: ["Rediscovery of Mendel's work", "de Vries, Correns, von Tschermak", "1900"] },
          { cells: ["The term chromosome", "W. Waldeyer", "1888"] },
          { cells: ["Chromosomal theory of inheritance", "Sutton and Boveri", "1903"] },
          { cells: ["Linkage and crossing over in Drosophila", "T. H. Morgan", "Nobel Prize 1933"] },
        ],
      },
      pyqExampleId: "9a462671-8cdf-4cca-852b-862d0560100c",
      selfCheckExample: {
        prompt: "Which feature of chromosomes in meiosis matches Mendel's law of segregation?",
        steps: [
          "The law says the two alleles of a pair separate, one into each gamete.",
          "In meiosis the two homologous chromosomes of a pair separate, one into each gamete.",
        ],
        answer: "The separation of homologous chromosomes in meiosis.",
      },
      practiceSet: [
        { prompt: "Which three scientists rediscovered Mendel's work in 1900?", answer: "Hugo de Vries, Correns and von Tschermak" },
        { prompt: "In which year was Mendel's work published?", answer: "1866" },
        { prompt: "In which year did T. H. Morgan receive the Nobel Prize?", answer: "1933" },
        { prompt: "On which organism did T. H. Morgan work?", answer: "The fruit fly, Drosophila melanogaster" },
      ],
      traps: [
        {
          title: "Waldeyer named them, Sutton and Boveri gave the theory",
          body: "The **term** chromosome is Waldeyer's. The **theory** that genes lie on chromosomes is Sutton and Boveri's. Morgan's experiments later confirmed the theory, but in a match he goes with **linkage**, and the theory goes with Sutton and Boveri.",
        },
      ],
    },
  ],
};
