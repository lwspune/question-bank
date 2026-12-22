import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EV_HARDY_NOTE: SubtopicNote = {
  subtopicName: "Hardy-Weinberg Principle",
  title: "Hardy-Weinberg Principle",
  oneLineDefinition:
    "Genetic balance (genetic equilibrium) is the state in which the allele frequencies of a population do not change from one generation to the next, so p + q = 1 and p² + 2pq + q² = 1.",
  whyItMatters:
    "1 question, a very short answer in the 2025 paper: define genetic balance. One sentence with the word constant, plus the equation, earns the mark.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjbev-equilibrium",
      name: "Genetic balance and p² + 2pq + q² = 1",
      intuition:
        "Think of all the copies of one gene in a population as a bag of beads of two colours. If nothing adds, removes or picks beads, the share of each colour stays the same in every generation, and random pairing fixes how often each pair of colours turns up.",
      definition:
        "- The **Hardy-Weinberg principle** states that the frequency of each allele in a population stays **stable**, the same in **every generation**.\n" +
        "- Hence the **gene pool**, meaning every gene and allele the population holds, does not change. This steady state is **genetic equilibrium**, also called genetic balance.\n" +
        "- The allele frequencies add up to 1. For alleles A and a with frequencies \\(p\\) and \\(q\\): \\(p + q = 1\\).\n" +
        "- Frequency of AA is \\(p^2\\), of aa is \\(q^2\\), and of Aa is \\(2pq\\), so \\(p^2 + 2pq + q^2 = 1\\), the expansion of \\((p + q)^2\\).\n" +
        "- When the frequencies actually measured do not match the expected ones, the gap tells **how much evolutionary change** has taken place; any shift in allele frequency counts as **evolution**.\n" +
        "- **Five factors** upset the equilibrium: **natural selection**, **mutation**, **genetic recombination**, **genetic drift** and **gene migration (gene flow)**.",
      formula: {
        label: "Hardy-Weinberg equation",
        latex: "p^2 + 2pq + q^2 = 1, \\quad p + q = 1",
        symbols: [
          { symbol: "\\(p\\)", meaning: "frequency of the dominant allele A" },
          { symbol: "\\(q\\)", meaning: "frequency of the recessive allele a" },
          { symbol: "\\(p^2\\)", meaning: "frequency of AA individuals" },
          { symbol: "\\(2pq\\)", meaning: "frequency of Aa individuals" },
          { symbol: "\\(q^2\\)", meaning: "frequency of aa individuals" },
        ],
      },
      authoredExample: {
        prompt:
          "In a population at genetic equilibrium the recessive allele a has a frequency of 0.3. Find the frequencies of AA, Aa and aa individuals.",
        steps: [
          "Given: \\(q = 0.3\\). Since \\(p + q = 1\\), \\(p = 1 - 0.3 = 0.7\\).",
          "AA: \\(p^2 = 0.7 \\times 0.7 = 0.49\\).",
          "Aa: \\(2pq = 2 \\times 0.7 \\times 0.3 = 0.42\\).",
          "aa: \\(q^2 = 0.3 \\times 0.3 = 0.09\\).",
          "Check: \\(0.49 + 0.42 + 0.09 = 1\\).",
        ],
        answer: "AA = 0.49, Aa = 0.42, aa = 0.09",
      },
      selfCheckExample: {
        prompt:
          "In a population at genetic equilibrium, 1 person in 16 shows a recessive trait. What fraction of the population carries the recessive allele without showing it?",
        steps: [
          "The recessive phenotype is aa, so \\(q^2 = \\frac{1}{16} = 0.0625\\) and \\(q = 0.25\\).",
          "Then \\(p = 1 - 0.25 = 0.75\\).",
          "Carriers are Aa: \\(2pq = 2 \\times 0.75 \\times 0.25 = 0.375\\).",
        ],
        answer: "0.375, that is, 3 in 8",
      },
      practiceSet: [
        { prompt: "If the frequency of allele A is 0.6, what is the frequency of allele a?", answer: "0.4" },
        { prompt: "What is the gene pool?", answer: "All the genes and their alleles in a population" },
        { prompt: "Name any three factors that disturb Hardy-Weinberg equilibrium.", answer: "Any three of gene flow, genetic drift, mutation, genetic recombination, natural selection" },
      ],
      pyqExampleId: "1591a8a4-fc41-49ac-824a-4af2633a41e3",
      traps: [
        {
          title: "The heterozygote is 2pq",
          body: "Aa can form two ways (A from either parent), so its frequency is 2pq, not pq.",
        },
        {
          title: "Take the square root first",
          body: "The fraction of people with a recessive trait equals \\(q^2\\), not \\(q\\). Get \\(q\\) by taking the square root, and only then go on to \\(p\\) and \\(2pq\\).",
        },
        {
          title: "Say constant across generations",
          body: "A definition of genetic balance that only says \"frequencies are equal\" is wrong. The point is that they stay the same from one generation to the next.",
        },
      ],
    },
  ],
};
