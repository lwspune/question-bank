import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EV_HARDY_NOTE: SubtopicNote = {
  subtopicName: "Hardy-Weinberg Principle",
  title: "Hardy-Weinberg Principle",
  oneLineDefinition:
    "Allele frequencies in a population stay constant from generation to generation (genetic equilibrium, p² + 2pq + q² = 1) unless gene flow, genetic drift, mutation, genetic recombination or natural selection disturbs them.",
  whyItMatters:
    "2 questions: an MCQ naming genetic drift as change by chance (2025) and a 3-mark answer stating the principle with four factors that affect the equilibrium (2026). The statement of the principle was also part (b) of a 2025 short answer on the evidences page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kabev-equilibrium",
      name: "Genetic equilibrium and the Hardy-Weinberg equation",
      intuition:
        "Think of the gene pool as a bag of allele tokens. If nothing adds, removes, changes or favours tokens, every generation draws from the same bag in the same shares, so nothing evolves.",
      definition:
        "- **Hardy-Weinberg principle:** in a given population, the frequency of occurrence of alleles of a gene (a locus) is **stable** and **remains constant from generation to generation**.\n" +
        "- The **gene pool** (the total genes and their alleles in a population) stays constant. This is **genetic equilibrium**.\n" +
        "- The sum of all allele frequencies is **1**. With two alleles of frequencies \\(p\\) and \\(q\\), \\(p + q = 1\\).\n" +
        "- In a diploid, \\(p^2\\) is the frequency of the homozygous dominant type, \\(q^2\\) of the homozygous recessive type and \\(2pq\\) of the heterozygote, so \\(p^2 + 2pq + q^2 = 1\\), the expansion of \\((p+q)^2\\).\n" +
        "- When measured frequencies differ from the expected values, the difference shows the **extent of evolutionary change**. A change in allele frequency in a population is read as **evolution**.\n" +
        "- To state the principle for full marks: say that allele frequencies stay constant, name the condition (no disturbing factor acting) and write the equation.",
      formula: {
        label: "Hardy-Weinberg equation",
        latex: "p^2 + 2pq + q^2 = 1",
        symbols: [
          { symbol: "\\(p\\)", meaning: "Frequency of the dominant allele" },
          { symbol: "\\(q\\)", meaning: "Frequency of the recessive allele, with p + q = 1" },
          { symbol: "\\(p^2\\)", meaning: "Frequency of the homozygous dominant genotype" },
          { symbol: "\\(2pq\\)", meaning: "Frequency of the heterozygous genotype" },
          { symbol: "\\(q^2\\)", meaning: "Frequency of the homozygous recessive genotype" },
        ],
      },
      authoredExample: {
        prompt: "A field of 1000 plants is at Hardy-Weinberg equilibrium for flower colour. 90 plants have white flowers, the recessive trait. How many plants are expected to be homozygous red and how many heterozygous?",
        steps: [
          "Given: white plants are \\(q^2\\), so \\(q^2 = 90/1000 = 0.09\\).",
          "So \\(q = 0.3\\) and \\(p = 1 - 0.3 = 0.7\\).",
          "Homozygous red: \\(p^2 = 0.7^2 = 0.49\\), and \\(0.49 \\times 1000 = 490\\) plants.",
          "Heterozygous: \\(2pq = 2 \\times 0.7 \\times 0.3 = 0.42\\), and \\(0.42 \\times 1000 = 420\\) plants.",
          "Check: \\(490 + 420 + 90 = 1000\\).",
        ],
        answer: "490 homozygous red and 420 heterozygous plants",
      },
      selfCheckExample: {
        prompt: "In a sample of 100 beetles, 50 are AA, 30 are Aa and 20 are aa. Find the frequencies of A and a.",
        steps: [
          "Total alleles: \\(100 \\times 2 = 200\\).",
          "Copies of A: \\(50 \\times 2 + 30 = 130\\), so \\(p = 130/200 = 0.65\\).",
          "Copies of a: \\(20 \\times 2 + 30 = 70\\), so \\(q = 70/200 = 0.35\\).",
          "Check: \\(0.65 + 0.35 = 1\\).",
        ],
        answer: "p = 0.65 and q = 0.35",
      },
      practiceSet: [
        { prompt: "If the frequency of allele A is 0.6, what fraction of an equilibrium population is expected to be heterozygous?", answer: "\\(2pq = 2 \\times 0.6 \\times 0.4 = 0.48\\)" },
        { prompt: "1% of a population at equilibrium shows a recessive disorder. Find the frequency of the recessive allele.", answer: "\\(q^2 = 0.01\\), so \\(q = 0.1\\)" },
        { prompt: "What is the gene pool of a population?", answer: "The total genes and their alleles in the population" },
      ],
      pyqExampleId: "0814c482-9f79-4f7b-81f5-af212f9ce147",
      traps: [
        {
          title: "The heterozygote is 2pq",
          body: "Aa forms in two ways (A from the mother and a from the father, or the reverse), so its frequency is \\(2pq\\), not \\(pq\\).",
        },
        {
          title: "Take the square root first",
          body: "The share of individuals showing a recessive trait is \\(q^2\\), not \\(q\\). Find \\(q\\) by its square root before working out \\(p\\).",
        },
        {
          title: "State the condition",
          body: "\"Allele frequencies stay constant\" is only true when no disturbing factor acts. A statement of the principle without that condition is incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabev-disturb",
      name: "Five factors that disturb the equilibrium",
      intuition:
        "Equilibrium breaks whenever alleles move in or out, change, get reshuffled, get chosen, or are shifted by luck. Each of the five factors is one of those.",
      definition:
        "- **Five factors** affect Hardy-Weinberg equilibrium: **gene migration or gene flow, genetic drift, mutation, genetic recombination and natural selection**.\n" +
        "- **Gene migration:** when a section of a population moves to another place and population, gene frequencies change in **both**: new alleles are added to the new population and lost from the old. If this migration happens **multiple times**, it is **gene flow**.\n" +
        "- **Genetic drift:** the same kind of change, but happening **by chance**.\n" +
        "- **Mutation** and **genetic recombination** during gametogenesis create new variation, which changes gene and allele frequencies in later generations.\n" +
        "- **Natural selection** acts on this variation: the better adapted leave more progeny, so their alleles rise.",
      table: {
        columns: ["Factor", "How it changes allele frequency"],
        rows: [
          { cells: ["Gene migration and gene flow", "Alleles move between populations; called gene flow when migration repeats"] },
          { cells: ["Genetic drift", "Frequencies change by chance alone"] },
          { cells: ["Mutation", "New alleles appear"] },
          { cells: ["Genetic recombination", "New combinations of alleles form during gametogenesis"] },
          { cells: ["Natural selection", "Variants that leave more progeny increase"] },
        ],
      },
      selfCheckExample: {
        prompt: "Every few years, some deer from one herd cross a river and join a second herd. Which factor is changing allele frequencies, and in which herds?",
        steps: [
          "Individuals, and their alleles, are moving from one population to another.",
          "Movement that repeats many times is gene flow.",
          "The new herd gains alleles and the old herd loses them, so both change.",
        ],
        answer: "Gene flow, changing allele frequencies in both herds",
      },
      practiceSet: [
        { prompt: "Which two of the five factors create new variation rather than move or sort it?", answer: "Mutation and genetic recombination" },
        { prompt: "When is gene migration called gene flow?", answer: "When the migration happens multiple times" },
      ],
      pyqExampleId: "c8eaf81a-8183-4546-8469-58fc0da77e55",
      traps: [
        {
          title: "Chance means drift",
          body: "A change in allele frequency by chance is genetic drift. Gene flow is change by migration; mutation and recombination make new variation.",
        },
        {
          title: "Four is asked, five exist",
          body: "The 2026 paper asked for four factors. Know all five so that any four you write are right, and write them as named factors, not as a vague \"changes in the environment\".",
        },
      ],
    },
  ],
};
