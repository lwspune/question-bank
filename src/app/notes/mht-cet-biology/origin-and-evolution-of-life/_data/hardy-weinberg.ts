import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_HARDY_WEINBERG_NOTE: SubtopicNote = {
  subtopicName: "Hardy-Weinberg Principle",
  title: "Hardy-Weinberg Principle",
  oneLineDefinition:
    "The rule that allele and genotype frequencies stay fixed in a large, randomly mating population with nothing acting on it, and the p and q sums the papers set on it.",
  whyItMatters:
    "3 questions: one from 2025 and two from 2026. One asks for the statement of the principle. Two are sums from the allele frequencies 0.6 and 0.4: the share of recessives and heterozygotes, and the number of heterozygotes in a sample. Both sums are MODERATE but take under a minute once you know which term to use.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboehw-law",
      name: "The principle and its conditions",
      intuition:
        "Shuffle a pack of cards as often as you like: you still have four aces. A large population that mates at random is like that pack. Its genes are shuffled every generation, but unless something adds, removes or favours a card, the proportions never change.",
      definition:
        "The **Hardy-Weinberg principle** (equilibrium law): at equilibrium **both the allele frequency and the genotype frequency stay constant from generation to generation**.\n\n" +
        "It holds only in a population that is **diploid, sexually reproducing, large and freely interbreeding**, with **random mating** and **no selection** or other force changing the allele frequencies.\n\n" +
        "Factors that **upset** the equilibrium: **gene flow (migration), genetic drift, mutation, genetic recombination, natural selection and non-random mating**. A population free of all of them is genetically stable, a **non-evolving** population. So a change in these frequencies is the measure of evolution.",
      table: {
        columns: ["Condition for equilibrium", "Force that breaks it"],
        rows: [
          { cells: ["No new alleles appear", "Mutation"] },
          { cells: ["No genes enter or leave", "Gene flow (migration)"] },
          { cells: ["Population is large", "Genetic drift"] },
          { cells: ["Mating is random", "Non-random mating"] },
          { cells: ["No allele is favoured", "Natural selection"] },
        ],
      },
      pyqExampleId: "ee62cf4b-edaf-48cf-91b9-f380763c08c7",
      selfCheckExample: {
        prompt: "Peahens choose only the males with the longest tails. Can this peafowl population stay in Hardy-Weinberg equilibrium for the tail genes?",
        steps: [
          "The principle needs random mating.",
          "Here the females pick their mates by one trait, so mating is not random.",
          "Non-random mating changes genotype frequencies, so the equilibrium is upset.",
        ],
        answer: "No. Mate choice makes mating non-random, which breaks the equilibrium.",
      },
      practiceSet: [
        { prompt: "What stays constant from generation to generation under the Hardy-Weinberg principle?", answer: "Both the allele frequencies and the genotype frequencies" },
        { prompt: "Must the population be large or small for the principle to hold?", answer: "Large" },
        { prompt: "What is a population in which none of the disturbing factors act called?", answer: "A genetically stable, non-evolving population" },
        { prompt: "Name the chance factor that upsets the equilibrium in small populations.", answer: "Genetic drift" },
      ],
      traps: [
        {
          title: "Constant, not changing",
          body: "The principle describes a population that is **not** evolving. Options about carrying capacity, species richness or key species come from ecology chapters and do not state it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetboehw-calculation",
      name: "Sums with p and q",
      intuition:
        "Every sum here starts from the same two facts: the two allele shares add to one, and the three genotype shares come from squaring that. Find p and q first, then pick the term the question asks for.",
      definition:
        "For one gene with two alleles, **A** with frequency **p** and **a** with frequency **q**:\n" +
        "- **Allele frequencies:** \\(p + q = 1\\).\n" +
        "- **Genotype frequencies:** \\((p + q)^2 = p^2 + 2pq + q^2 = 1\\), where \\(p^2\\) is **AA** (homozygous dominant), \\(2pq\\) is **Aa** (heterozygous) and \\(q^2\\) is **aa** (homozygous recessive).\n" +
        "- To turn a frequency into a number of individuals, **multiply by the size of the sample**. To turn it into a percentage, multiply by 100.\n" +
        "- If the question gives the share of recessives, take the square root of it to get q.",
      formula: {
        label: "Hardy-Weinberg equation",
        latex: "p^2 + 2pq + q^2 = 1",
        symbols: [
          { symbol: "p", meaning: "frequency of the dominant allele A" },
          { symbol: "q", meaning: "frequency of the recessive allele a, with p + q = 1" },
          { symbol: "2pq", meaning: "frequency of heterozygotes Aa" },
        ],
      },
      authoredExample: {
        prompt: "In a population in Hardy-Weinberg equilibrium, 9% of individuals show a recessive trait (aa). Find p and q, the percentage of heterozygotes, and the number of heterozygotes expected among 500 individuals.",
        steps: [
          "The recessive share is \\(q^2 = 0.09\\), so \\(q = \\sqrt{0.09} = 0.3\\).",
          "Then \\(p = 1 - q = 1 - 0.3 = 0.7\\).",
          "Heterozygotes: \\(2pq = 2 \\times 0.7 \\times 0.3 = 0.42\\), that is 42%.",
          "Among 500 individuals: \\(0.42 \\times 500 = 210\\) heterozygotes.",
          "Check: AA is \\(0.49 \\times 500 = 245\\) and aa is \\(0.09 \\times 500 = 45\\); \\(245 + 210 + 45 = 500\\).",
        ],
        answer: "p = 0.7, q = 0.3, heterozygotes 42%, that is 210 of the 500.",
      },
      pyqExampleId: "856029a5-65fa-4926-a12b-28fe2793c0a7",
      selfCheckExample: {
        prompt: "The frequency of allele T in a population in equilibrium is 0.8. Give the percentages of TT, Tt and tt.",
        steps: [
          "\\(q = 1 - 0.8 = 0.2\\).",
          "TT: \\(p^2 = 0.64\\), that is 64%.",
          "Tt: \\(2pq = 2 \\times 0.8 \\times 0.2 = 0.32\\), that is 32%.",
          "tt: \\(q^2 = 0.04\\), that is 4%. The three add to 100%.",
        ],
        answer: "TT 64%, Tt 32%, tt 4%.",
      },
      practiceSet: [
        { prompt: "If q = 0.5, what fraction of the population is heterozygous?", answer: "2 × 0.5 × 0.5 = 0.5, that is 50%", method: "2pq" },
        { prompt: "In a population in equilibrium, 25% of individuals are recessive. Find p.", answer: "q = √0.25 = 0.5, so p = 0.5", method: "q is the square root of the recessive share" },
        { prompt: "If q = 0.1, give the percentages of recessive homozygotes and heterozygotes.", answer: "aa = 0.01, that is 1%; Aa = 2 × 0.9 × 0.1 = 0.18, that is 18%", method: "q² and 2pq" },
        { prompt: "If p = 0.9, how many homozygous dominant individuals are expected in a sample of 1000?", answer: "0.81 × 1000 = 810", method: "p² times the sample size" },
      ],
      traps: [
        {
          title: "Read the order the answer is asked in",
          body: "A question may ask for recessives first and heterozygotes second. With q = 0.3 the right pair would be 9% and 42%; the option giving **42% and 9%** is the trap for a student who did the sum right and read the order wrong.",
        },
        {
          title: "Heterozygotes are 2pq, not pq",
          body: "Forgetting the 2 halves the answer. With p = 0.7 and q = 0.3, **pq = 0.21** but the heterozygotes are **2pq = 0.42**. The halved value is often among the options.",
        },
      ],
    },
  ],
};
