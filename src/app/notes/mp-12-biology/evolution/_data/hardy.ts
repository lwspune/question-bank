import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EV_HARDY_NOTE: SubtopicNote = {
  subtopicName: "Hardy-Weinberg Principle",
  title: "Hardy-Weinberg Principle",
  oneLineDefinition:
    "The Hardy-Weinberg principle says that allele frequencies in a population stay constant from generation to generation (genetic equilibrium), written as p + q = 1 and p² + 2pq + q² = 1, until one of five factors disturbs it.",
  whyItMatters:
    "1 question here, the 2024 MP Board OR question asking you to write the principle. The 2026 paper also asked for its equation inside a short-notes question on the Origin of Life page, so know the statement, the equation and the five factors.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpbev-genepool",
      name: "Genetic equilibrium and its equation",
      intuition:
        "Picture a jar holding every copy of one gene in a town, some marked A and some marked a. If nobody adds or removes copies and pairing is left to chance, the share of A in the jar is the same in every generation, and so is how often each pair turns up.",
      definition:
        "- **Statement**: the frequency of each allele of a gene in a population is **stable** and stays **constant from generation to generation**.\n" +
        "- So the **gene pool** (all the genes and their alleles in a population) stays constant. This is **genetic equilibrium**, also called Hardy-Weinberg equilibrium.\n" +
        "- The allele frequencies add up to 1. For alleles A and a with frequencies \\(p\\) and \\(q\\): \\(p + q = 1\\).\n" +
        "- The chance that A sits on both chromosomes of a diploid is \\(p \\times p = p^2\\). Likewise aa is \\(q^2\\) and Aa is \\(2pq\\). Together \\(p^2 + 2pq + q^2 = 1\\), the binomial expansion of \\((p + q)^2\\).\n" +
        "- If measured frequencies **differ** from the expected ones, the difference shows the **extent of evolutionary change**. A change in allele frequency is read as **evolution**.\n" +
        "- **Five factors** disturb the equilibrium: **gene migration (gene flow)**, **genetic drift**, **mutation**, **genetic recombination** and **natural selection**.\n" +
        "- **Gene flow**: a group moves to a new population, so alleles are added there and lost from the old one; repeated migration is gene flow. A change by **chance** is **genetic drift**. When a drifted group becomes so different that it forms a new species, its members are **founders**: the **founder effect**.",
      formula: {
        label: "Hardy-Weinberg equation",
        latex: "p + q = 1, \\qquad p^2 + 2pq + q^2 = 1",
        symbols: [
          { symbol: "\\(p\\)", meaning: "frequency of allele A" },
          { symbol: "\\(q\\)", meaning: "frequency of allele a" },
          { symbol: "\\(p^2\\)", meaning: "frequency of AA individuals" },
          { symbol: "\\(2pq\\)", meaning: "frequency of Aa individuals" },
          { symbol: "\\(q^2\\)", meaning: "frequency of aa individuals" },
        ],
      },
      authoredExample: {
        prompt:
          "In a population at Hardy-Weinberg equilibrium the frequency of allele A is 0.9. Find the frequencies of AA, Aa and aa individuals.",
        steps: [
          "Given: \\(p = 0.9\\). Since \\(p + q = 1\\), \\(q = 1 - 0.9 = 0.1\\).",
          "AA: \\(p^2 = 0.9 \\times 0.9 = 0.81\\).",
          "Aa: \\(2pq = 2 \\times 0.9 \\times 0.1 = 0.18\\).",
          "aa: \\(q^2 = 0.1 \\times 0.1 = 0.01\\).",
          "Check: \\(0.81 + 0.18 + 0.01 = 1\\).",
        ],
        answer: "AA = 0.81, Aa = 0.18, aa = 0.01",
      },
      selfCheckExample: {
        prompt:
          "In a population at equilibrium, 36 of every 100 individuals show a recessive trait. Find the frequency of the dominant allele and the share of carriers (Aa).",
        steps: [
          "The recessive trait shows only in aa, so \\(q^2 = \\frac{36}{100} = 0.36\\) and \\(q = 0.6\\).",
          "Then \\(p = 1 - 0.6 = 0.4\\).",
          "Carriers: \\(2pq = 2 \\times 0.4 \\times 0.6 = 0.48\\).",
        ],
        answer: "p = 0.4; carriers = 0.48, that is, 48 in 100",
      },
      practiceSet: [
        { prompt: "If the frequency of allele a is 0.45, what is the frequency of allele A?", answer: "0.55" },
        { prompt: "If p = 0.5 in a population at equilibrium, what fraction is heterozygous (Aa)?", answer: "\\(2 \\times 0.5 \\times 0.5 = 0.5\\)" },
        { prompt: "What is the founder effect?", answer: "A drifted group becomes so different that it forms a new species; its original members are the founders" },
        { prompt: "Which factor changes allele frequency purely by chance?", answer: "Genetic drift" },
      ],
      pyqExampleId: "965055f5-c62b-42c6-af9f-c6ab23b820cf",
      traps: [
        {
          title: "Carriers are 2pq, not pq",
          body: "The heterozygote Aa can get A from either parent, so its frequency is 2pq. Writing pq halves the answer.",
        },
        {
          title: "The recessive share is q squared",
          body: "The fraction showing a recessive trait equals \\(q^2\\). Take the square root to get \\(q\\) before working out \\(p\\) or \\(2pq\\).",
        },
        {
          title: "All five factors, by their names",
          body: "A full answer to \"write the principle\" gives the statement, the equation and the five factors. Gene flow and genetic drift are separate factors; do not merge them.",
        },
      ],
    },
  ],
};
