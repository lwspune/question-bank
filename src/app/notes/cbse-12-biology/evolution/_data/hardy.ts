import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EV_HARDY_NOTE: SubtopicNote = {
  subtopicName: "Hardy-Weinberg Principle",
  title: "Hardy-Weinberg Principle",
  oneLineDefinition:
    "In a population at genetic equilibrium allele frequencies stay constant, with p² + 2pq + q² = 1; gene flow, genetic drift, mutation, recombination and natural selection disturb it.",
  whyItMatters:
    "16 questions, all from board papers: one in 2023, three in 2024, six in 2025 and six in 2026. The board asks you to calculate a genotype or allele frequency, to derive the Hardy-Weinberg expression, to list the five factors that disturb equilibrium, and to draw and name stabilising, directional and disruptive selection.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbev-hw",
      name: "Genetic equilibrium and p² + 2pq + q² = 1",
      intuition:
        "If nothing disturbs a population, the shares of its alleles never change. Pairing alleles at random then fixes the shares of the genotypes too: AA is p times p, aa is q times q, and Aa can arise two ways.",
      definition:
        "- The **Hardy-Weinberg principle** says allele frequencies in a population are **stable** and **constant from generation to generation**. The **gene pool** (total genes and their alleles in a population) remains constant: **genetic equilibrium**.\n" +
        "- The sum of all allelic frequencies is **1**. For alleles A and a with frequencies p and q: \\(p + q = 1\\).\n" +
        "- Frequency of AA is \\(p^{2}\\) (the probability of A on both chromosomes); of aa is \\(q^{2}\\); of Aa is \\(2pq\\).\n" +
        "- So \\(p^{2} + 2pq + q^{2} = 1\\), the binomial expansion of \\((p + q)^{2}\\).\n" +
        "- When the measured frequency differs from the expected value, the difference shows the **extent of evolutionary change**. A change in allele frequency is interpreted as **evolution**.\n" +
        "- From genotype counts, an allele's frequency is the share of all alleles it makes up: each homozygote carries two copies, each heterozygote one.",
      table: {
        columns: ["Quantity", "Formula"],
        rows: [
          { cells: ["Frequency of A, of a", "\\(p\\), \\(q\\), with \\(p + q = 1\\)"] },
          { cells: ["Frequency of AA", "\\(p^{2}\\)"] },
          { cells: ["Frequency of Aa", "\\(2pq\\)"] },
          { cells: ["Frequency of aa", "\\(q^{2}\\)"] },
          {
            cells: ["Allele frequency from genotype frequencies", "\\(p = f(AA) + \\tfrac{1}{2} f(Aa)\\)"],
            pyqExampleId: "1b90ebb8-52f0-4249-b873-15309d9119b1",
            noteAmber: "Board 2025: allele frequencies from PP 22%, Pp 62%, pp 16%.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a population at Hardy-Weinberg equilibrium the frequency of allele A is 0.9. Find the frequencies of AA, Aa and aa.",
        steps: [
          "q = 1 minus 0.9 = 0.1.",
          "AA = \\(0.9^{2}\\) = 0.81; Aa = \\(2 \\times 0.9 \\times 0.1\\) = 0.18; aa = \\(0.1^{2}\\) = 0.01.",
          "Check: 0.81 + 0.18 + 0.01 = 1.",
        ],
        answer: "AA 0.81, Aa 0.18, aa 0.01",
      },
      practiceSet: [
        { prompt: "If 25% of a population shows the recessive phenotype, what is q?", answer: "q = 0.5" },
        { prompt: "What is the sum of all allele frequencies at a locus?", answer: "1" },
        { prompt: "What does a change in allele frequency indicate?", answer: "Evolution" },
      ],
      pyqExampleId: "e6888236-8df6-4e98-930c-f517153e9fc3",
      traps: [
        {
          title: "Heterozygote is 2pq",
          body: "Aa can arise as A from one parent and a from the other, or the other way round: 2pq, not pq.",
        },
        {
          title: "Recessive phenotype gives q squared",
          body: "The share of individuals showing the recessive trait is \\(q^{2}\\). Take its square root to get q before anything else.",
        },
        {
          title: "Population size does not matter",
          body: "Genotype frequencies come from p and q alone. A question that also gives the number of individuals is asking for a frequency, not a count, unless it says so.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbev-factors",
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
      pyqExampleId: "1db96ef9-0c54-43c4-9fa5-95c1e25e73d9",
      traps: [
        {
          title: "Drift is chance",
          body: "Gene flow comes from migration; genetic drift is the same kind of change happening by chance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbev-selection",
      name: "Stabilising, directional and disruptive selection",
      intuition:
        "Picture a bell curve of a trait. Selection can squeeze it towards the middle, push it to one side, or pull it apart towards both ends.",
      definition:
        "- **Natural selection** is a process in which heritable variations enabling better survival are enabled to reproduce and leave a greater number of progeny.\n" +
        "- Microbial experiments show that pre-existing advantageous mutations, when selected, give new phenotypes; over a few generations this results in speciation.\n" +
        "- **Stabilisation**: more individuals acquire the **mean character value**.\n" +
        "- **Directional change**: more individuals acquire a value **other than the mean**.\n" +
        "- **Disruption**: more individuals acquire **peripheral character values at both ends** of the distribution curve.",
      table: {
        columns: ["Type", "Who is favoured", "Shape of the curve after selection"],
        rows: [
          { cells: ["Stabilising", "Individuals near the mean", "Narrower peak at the same mean"] },
          {
            cells: ["Directional", "One extreme", "Peak shifts to one side"],
            pyqExampleId: "680eac34-2b29-4bb9-a443-7d4ee844d2fa",
            noteAmber: "Board 2026: the selection that promotes evolutionary change, with an example.",
          },
          { cells: ["Disruptive", "Both extremes", "Two peaks at the ends"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a bird population, both very small and very large beaks find food, but medium beaks do not. Which type of selection acts, and how will the graph change?",
        steps: [
          "Both ends of the distribution are favoured; the middle is not.",
          "That is disruptive selection.",
        ],
        answer: "Disruptive selection: the curve splits into two peaks at the two ends",
      },
      practiceSet: [
        { prompt: "Which selection keeps more individuals at the mean value?", answer: "Stabilising selection" },
        { prompt: "Which selection gives two peaks?", answer: "Disruptive selection" },
      ],
      pyqExampleId: "3697bc66-f64f-46d4-bc2b-844345c2844b",
      traps: [
        {
          title: "Directional shifts the mean",
          body: "Only directional selection moves the peak to a new value. Stabilising keeps the mean; disruptive splits it.",
        },
        {
          title: "Draw three graphs",
          body: "Board answers on the three modes expect a curve for each, showing the population before and after selection.",
        },
      ],
    },
  ],
};
