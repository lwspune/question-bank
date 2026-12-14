import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_THEORY_NOTE: SubtopicNote = {
  subtopicName: "Chromosomal Theory of Inheritance",
  title: "The Chromosomal Theory of Inheritance",
  oneLineDefinition:
    "Why Mendel's work lay unnoticed until 1900, its rediscovery, and the Sutton and Boveri theory that chromosomes carry the genes because the two behave alike in meiosis.",
  whyItMatters:
    "Two questions, both from the textbook exercises: who proposed the chromosomal theory of inheritance, and an explanation of the theory itself. The explanation earns its marks from the parallel between genes and chromosomes, point by point.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbiv-rediscovery",
      name: "From Mendel to Sutton and Boveri",
      intuition:
        "Mendel's laws sat unread for 34 years. Once three scientists rediscovered them in 1900 and better microscopes showed chromosomes during cell division, Sutton and Boveri noticed that chromosomes move in meiosis exactly as Mendel's factors should. Learn the names with their years.",
      definition:
        "Why Mendel's work (1866) went unrecognized until 1900:\n" +
        "- Communication was not easy in those days.\n" +
        "- His use of mathematics and statistics to explain a biological phenomenon was new and not accepted by the biologists of the time.\n" +
        "- Continuous variations were seen in nature, so his idea of stable, discrete factors that do not blend was not accepted.\n" +
        "- He did not know where the factors were located in the cell.",
      table: {
        columns: ["Year", "Scientists", "Contribution"],
        rows: [
          { cells: ["1866", "Gregor Johann Mendel", "Published his work on the inheritance of traits"] },
          { cells: ["1900", "Hugo de Vries, Correns and von Tschermak", "Independently rediscovered Mendel's work"] },
          { cells: ["1903", "Walter Sutton and Theodor Boveri", "Put forth the chromosomal theory of inheritance"] },
          { cells: ["1933", "T. H. Morgan", "Nobel Prize for his work on Drosophila: linkage, sex linkage and crossing over"] },
        ],
      },
      pyqExampleId: "850ed69e-ba54-4b2b-8d61-0488acf13a2c",
      selfCheckExample: {
        prompt: "Give two reasons why Mendel's work remained unrecognized until 1900.",
        steps: [
          "Communication was difficult in his time.",
          "His mathematical and statistical approach to biology was new and not accepted.",
        ],
        answer: "Poor communication, and an approach (mathematics and statistics) that biologists of the time did not accept. Other valid reasons: continuous variation in nature, and the location of factors was unknown.",
      },
      practiceSet: [
        { prompt: "Name the three scientists who rediscovered Mendel's work in 1900.", answer: "Hugo de Vries, Correns and von Tschermak" },
        { prompt: "Which advance allowed scientists to observe chromosomes during cell division?", answer: "Advances in microscopy" },
        { prompt: "In which year did Mendel publish his work on inheritance?", answer: "1866" },
      ],
      traps: [
        {
          title: "Rediscovered, not discovered, in 1900",
          body: "De Vries, Correns and von Tschermak **rediscovered** Mendel's work in 1900. Mendel published it in 1866. Sutton and Boveri's theory came in 1903.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-parallel-behaviour",
      name: "The parallel between genes and chromosomes",
      intuition:
        "Put Mendel's factors beside chromosomes in meiosis and they match move for move: both come in pairs, both separate when gametes form, both pairs sort independently, and fertilization brings both back to pairs. That match is the whole theory: genes ride on chromosomes.",
      definition:
        "- Sutton and Boveri (1903) studied the parallel behaviour of Mendel's factors (genes) and chromosomes during meiosis, and put forth the **chromosomal theory of inheritance**, which identifies **chromosomes as the carriers of genetic material**.\n" +
        "- Chromosomes are present in **pairs** in somatic cells.\n" +
        "- During gamete formation, homologous chromosomes **pair, segregate and assort independently** in meiosis, so each gamete has only **one chromosome of each pair**.\n" +
        "- The nuclei of gametes carry chromosomes bearing all hereditary traits; sperms and eggs are the **link between parents and offspring**.\n" +
        "- Fusion of the haploid male and female gametes **restores the diploid number** of the species.\n" +
        "- Alleles on a chromosome segregate along with that chromosome during gamete formation.",
      table: {
        columns: ["Point", "Genes (Mendel's factors)", "Chromosomes"],
        rows: [
          { cells: ["In body cells", "Occur in pairs", "Occur in homologous pairs"] },
          { cells: ["In gamete formation", "The two alleles segregate; a gamete gets one", "Homologues separate in meiosis; a gamete gets one of each pair"] },
          { cells: ["Two or more pairs", "Assort independently", "Pairs assort independently in meiosis"] },
          { cells: ["At fertilization", "Pairs restored in the zygote", "Diploid number restored by fusion of haploid gametes"] },
        ],
      },
      pyqExampleId: "5766c1f8-442e-4aa7-80fd-c9096956e55b",
      selfCheckExample: {
        prompt: "A plant has the alleles A and a on a pair of homologous chromosomes. What fraction of its gametes carries A, and why, according to the chromosomal theory?",
        steps: [
          "A lies on one homologue and a on the other.",
          "The homologues separate in meiosis, so each gamete gets one of them.",
        ],
        answer: "Half the gametes carry A (and half carry a), because the allele segregates with its chromosome.",
      },
      practiceSet: [
        { prompt: "According to the chromosomal theory of inheritance, what are the carriers of genetic material?", answer: "Chromosomes" },
        { prompt: "How is the diploid chromosome number of a species restored in each generation?", answer: "By the fusion of a haploid male gamete with a haploid female gamete" },
      ],
      traps: [
        {
          title: "Explain the parallel, not just the names",
          body: "'Sutton and Boveri said chromosomes carry genes' is one mark. The explanation needs the points: pairs in somatic cells, segregation and independent assortment in meiosis, one of each pair per gamete, and the diploid number restored at fertilization.",
        },
      ],
    },
  ],
};
