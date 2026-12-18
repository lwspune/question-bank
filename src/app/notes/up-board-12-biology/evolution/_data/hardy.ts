import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_EV_HARDY_NOTE: SubtopicNote = {
  subtopicName: "Hardy-Weinberg Principle",
  title: "Hardy-Weinberg Principle",
  oneLineDefinition:
    "In a population at genetic equilibrium allele frequencies stay constant, with p² + 2pq + q² = 1; gene flow, genetic drift, mutation, recombination and natural selection disturb it.",
  whyItMatters:
    "3 UP Board questions, in 2024 and 2026, all the same task: describe the Hardy-Weinberg principle. Write the equation, say what it means, and list the five factors that disturb it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbev-hw",
      name: "Genetic equilibrium and p² + 2pq + q² = 1",
      intuition:
        "If nothing disturbs a population, the shares of its alleles never change. Pairing alleles at random then fixes the shares of the genotypes too: AA is p times p, aa is q times q, and Aa can arise two ways.",
      definition:
        "- The **Hardy-Weinberg principle** says allele frequencies in a population are **stable** and **constant from generation to generation**. The **gene pool** (total genes and their alleles in a population) remains constant: **genetic equilibrium**.\n" +
        "- The sum of all allelic frequencies is **1**. For alleles A and a with frequencies p and q: p + q = 1.\n" +
        "- Frequency of AA is p² (the probability of A on both chromosomes); of aa is q²; of Aa is 2pq.\n" +
        "- So p² + 2pq + q² = 1, the binomial expansion of (p + q)².\n" +
        "- When the measured frequency differs from the expected value, the difference shows the **extent of evolutionary change**. A change in allele frequency is interpreted as **evolution**.\n" +
        "- From genotype counts, an allele's frequency is the share of all alleles it makes up: each homozygote carries two copies, each heterozygote one.",
      table: {
        columns: ["Quantity", "Formula"],
        rows: [
          { cells: ["Frequency of A, of a", "p, q, with p + q = 1"] },
          { cells: ["Frequency of AA", "p²"] },
          { cells: ["Frequency of Aa", "2pq"] },
          { cells: ["Frequency of aa", "q²"] },
          {
            cells: ["Allele frequency from genotype frequencies", "p = f(AA) + ½ f(Aa)"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a population at Hardy-Weinberg equilibrium, 4% of individuals show a recessive trait. What fraction are heterozygous carriers?",
        steps: [
          "q squared = 0.04, so q = 0.2 and p = 0.8.",
          "Carriers = 2pq = 2 × 0.8 × 0.2 = 0.32.",
        ],
        answer: "0.32",
      },
      practiceSet: [
        { prompt: "If 25% of a population shows the recessive phenotype, what is q?", answer: "q = 0.5" },
        { prompt: "What is the sum of all allele frequencies at a locus?", answer: "1" },
        { prompt: "What does a change in allele frequency indicate?", answer: "Evolution" },
      ],
      pyqExampleId: "f4b75afe-727f-4397-8c30-9cb12e59ee39",
      traps: [
        {
          title: "Heterozygote is 2pq",
          body: "Aa can arise as A from one parent and a from the other, or the other way round: 2pq, not pq.",
        },
        {
          title: "Recessive phenotype gives q squared",
          body: "The share of individuals showing the recessive trait is q². Take its square root to get q before anything else.",
        },
        {
          title: "Population size does not matter",
          body: "Genotype frequencies come from p and q alone. A question that also gives the number of individuals is asking for a frequency, not a count, unless it says so.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbev-factors",
      name: "Factors that disturb equilibrium",
      intuition:
        "Equilibrium breaks whenever alleles arrive, leave, change or get chosen. Each of the five factors does one of those things.",
      definition:
        "- **Five factors** affect Hardy-Weinberg equilibrium: **gene migration or gene flow**, **genetic drift**, **mutation**, **genetic recombination** and **natural selection**.\n" +
        "- When a section of a population **migrates** to another place and population, gene frequencies change in **both** the original and the new population: new alleles are added to the new population and lost from the old. If this migration happens **multiple times**, there is **gene flow**.\n" +
        "- If the same change occurs **by chance**, it is **genetic drift**.\n" +
        "- Sometimes the change in allele frequency in the new sample is so great that it becomes a different species. The original drifted population becomes the **founders**, and the effect is the **founder effect**.\n" +
        "- Variation due to mutation, recombination during gametogenesis, gene flow or genetic drift changes the frequency of genes and alleles in future generations.",
      table: {
        columns: ["Factor", "How it changes allele frequency"],
        rows: [
          { cells: ["Gene flow", "Repeated migration adds alleles to one population and removes them from another"] },
          { cells: ["Genetic drift", "Change by chance"] },
          { cells: ["Mutation", "Creates new alleles"] },
          { cells: ["Genetic recombination", "New combinations during gametogenesis"] },
          { cells: ["Natural selection", "Better-surviving variants leave more progeny"] },
        ],
      },
      selfCheckExample: {
        prompt: "A few birds are blown to a remote island and found a new population whose allele frequencies differ greatly from the mainland. What is this called?",
        steps: [
          "The change in allele frequency happened by chance in a small group.",
          "The small group that starts the new population are the founders.",
        ],
        answer: "The founder effect, a result of genetic drift",
      },
      practiceSet: [
        { prompt: "List the five factors that affect Hardy-Weinberg equilibrium.", answer: "Gene flow, genetic drift, mutation, genetic recombination and natural selection" },
        { prompt: "What is gene migration called when it happens many times?", answer: "Gene flow" },
      ],
      pyqExampleId: "f8a60c8d-1b54-46f0-b47c-4cc1d8e1ca58",
      traps: [
        {
          title: "Drift is chance",
          body: "Gene flow comes from migration; genetic drift is the same kind of change happening by chance.",
        },
      ],
    },
  ],
};
