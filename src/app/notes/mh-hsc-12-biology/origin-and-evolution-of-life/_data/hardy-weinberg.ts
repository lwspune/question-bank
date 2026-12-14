import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_HARDY_WEINBERG_NOTE: SubtopicNote = {
  subtopicName: "Hardy-Weinberg Principle",
  title: "Hardy-Weinberg Principle: Allele and Genotype Frequencies",
  oneLineDefinition:
    "The law that allele and genotype frequencies stay constant in a large, randomly mating population with no disturbing forces, written p² + 2pq + q² = 1.",
  whyItMatters:
    "Three exercise questions: state the law, which term stands for homozygous recessives, and why gene frequency stays constant (random mating).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "hscboe-hardy-weinberg",
      name: "Hardy-Weinberg equilibrium",
      intuition:
        "If nothing pushes a population (no selection, no migration, no mutation, no chance effects) and mating is random, the genes just reshuffle each generation and their shares never change.",
      definition:
        "The **Hardy-Weinberg equilibrium law**: at equilibrium, both the **gene (allele) frequency** and the **genotypic frequency** remain **constant from generation to generation**.\n\n" +
        "It holds only in a **diploid, sexually reproducing, large, freely interbreeding** population with **random mating** and no selection or other forces.\n\n" +
        "For a locus with alleles A and a of frequencies **p** and **q**: p + q = 1. The genotype frequencies are AA = p², Aa = 2pq, aa = q², and p² + 2pq + q² = 1, the expansion of (p + q)².\n\n" +
        "**Factors that disturb it:** gene flow, genetic drift, mutation, recombination, natural selection and **non-random mating**. Without them, the population is genetically stable (non-evolving).",
      formula: {
        label: "Hardy-Weinberg genotype frequencies",
        latex: "p^2 + 2pq + q^2 = 1",
        symbols: [
          { symbol: "\\(p\\)", meaning: "frequency of the dominant allele A" },
          { symbol: "\\(q\\)", meaning: "frequency of the recessive allele a (p + q = 1)" },
          { symbol: "\\(p^2\\)", meaning: "frequency of homozygous dominant AA" },
          { symbol: "\\(2pq\\)", meaning: "frequency of heterozygous Aa" },
          { symbol: "\\(q^2\\)", meaning: "frequency of homozygous recessive aa" },
        ],
      },
      authoredExample: {
        prompt: "In a population in equilibrium, 16% of individuals show a recessive trait (aa). Find q, p and the share of heterozygotes.",
        steps: [
          "\\(q^2 = 0.16\\), so \\(q = 0.4\\).",
          "\\(p = 1 - q = 0.6\\).",
          "Heterozygotes \\(= 2pq = 2 \\times 0.6 \\times 0.4 = 0.48\\).",
        ],
        answer: "q = 0.4, p = 0.6, and 48% are heterozygous.",
      },
      pyqExampleId: "07a1a1e8-2a49-4520-95c0-a4c267163e93",
      selfCheckExample: {
        prompt: "If p = 0.7, what fraction of the population is homozygous recessive?",
        steps: ["\\(q = 1 - 0.7 = 0.3\\).", "\\(q^2 = 0.09\\)."],
        answer: "0.09, that is 9%.",
      },
      practiceSet: [
        { prompt: "Which term gives the frequency of homozygous recessive individuals?", answer: "\\(q^2\\)" },
        { prompt: "Gene frequency stays constant due to random or non-random mating?", answer: "Random mating" },
        { prompt: "Name two factors that disturb Hardy-Weinberg equilibrium.", answer: "Any two: mutation, gene flow, genetic drift, natural selection, non-random mating, recombination" },
      ],
      traps: [
        {
          title: "2pq, not pq",
          body: "Heterozygotes are **2pq**: Aa can arise from an A egg with an a sperm or an a egg with an A sperm. Writing pq halves the answer.",
        },
      ],
    },
  ],
};
