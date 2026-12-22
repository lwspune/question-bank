import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_PI_LAWS_NOTE: SubtopicNote = {
  subtopicName: "Mendel's Laws of Inheritance",
  title: "Mendel's Factors and His Three Laws",
  oneLineDefinition:
    "How Mendel worked with pure-breeding pea lines, what he meant by a factor, why factors never blend, and which of his crosses gave each of his three laws.",
  whyItMatters:
    "2 questions, both MCQs, one in 2024 and one in 2026. Bihar Board asked which statement about Mendel's factors is wrong (the one saying alleles blend) and which laws came out of the monohybrid cross.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbpi-factors",
      name: "Mendel's method and his idea of factors",
      intuition:
        "Before Mendel, people thought a child's traits were a mix of the parents' traits, like paint. Mendel showed that a trait is carried by separate units that stay whole. A trait can hide for one generation and come back, exactly as it was, in the next.",
      definition:
        "- Mendel ran **hybridisation experiments on the garden pea for seven years (1856 to 1863)**.\n" +
        "- He was the first to bring **statistics and mathematical logic** into a biology problem. He counted **large numbers** of plants and checked his results over **successive generations**.\n" +
        "- He chose **14 true-breeding varieties**. A true-breeding line keeps showing the same trait, generation after generation, after continuous self-pollination.\n" +
        "- Each character he studied had **two contrasting forms**, one dominant and one recessive (table below).\n" +
        "- He called the units of inheritance **factors** (now **genes**). Factors are **discrete**, they occur in **pairs**, and they pass to the next generation **unchanged**.\n" +
        "- **Factors do not blend.** The recessive trait disappears in the \\(\\text{F}_1\\) and reappears, unchanged, in the \\(\\text{F}_2\\).\n" +
        "- His work was published in **1865** but went unrecognised till **1900**: news spread slowly, stable non-blending factors did not fit the smooth variation people saw in nature, maths in biology was unwelcome, and he could not show what a factor physically was.\n" +
        "- In **1900**, **de Vries, Correns and von Tschermak** rediscovered his results, each on his own.",
      table: {
        columns: ["Character in pea", "Dominant form", "Recessive form"],
        rows: [
          { cells: ["Seed shape", "Round", "Wrinkled"] },
          { cells: ["Seed colour", "Yellow", "Green"] },
          { cells: ["Flower colour", "Violet", "White"] },
          { cells: ["Pod shape", "Inflated (full)", "Constricted"] },
          { cells: ["Pod colour", "Green", "Yellow"] },
          { cells: ["Flower position", "Axial", "Terminal"] },
          { cells: ["Stem height", "Tall", "Dwarf"] },
        ],
      },
      selfCheckExample: {
        prompt: "A true-breeding round-seeded pea is crossed with a true-breeding wrinkled-seeded pea. Every hybrid has round seeds. Which result in the next generation shows that the wrinkled factor was never mixed away?",
        steps: [
          "If the factors had blended, every later plant would carry a mixed, in-between factor.",
          "On selfing the hybrids, about one seed in four is wrinkled again, just as wrinkled as the grandparent.",
        ],
        answer: "Wrinkled seeds reappear unchanged in about a quarter of the second generation, so the factor stayed whole",
      },
      practiceSet: [
        { prompt: "In which year did Mendel publish his work on inheritance?", answer: "1865" },
        { prompt: "What is a true-breeding line?", answer: "A line that keeps showing the same trait for several generations after continuous self-pollination" },
        { prompt: "Give two reasons why Mendel's work stayed unrecognised till 1900.", answer: "Communication was slow; his non-blending factors did not fit the continuous variation seen in nature (also: maths in biology was unwelcome; he had no physical proof of factors)" },
      ],
      pyqExampleId: "5761a700-b4df-469d-96b3-9e0518dacfe4",
      traps: [
        {
          title: "No law says alleles blend",
          body: "In an \"incorrect statement\" MCQ, any option saying alleles or factors blend is the wrong statement. Mendel's whole point was that they stay separate.",
        },
        {
          title: "Two years to keep apart",
          body: "Mendel published in 1865; three scientists rediscovered the work in 1900. An answer that says he died unknown in 1900 or published in 1900 loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-lawsource",
      name: "Which cross gave which law",
      intuition:
        "Crossing plants that differ in one character gave Mendel two ideas: one form wins in the hybrid, and the two forms part company when gametes form. Only when he followed two characters at once could he see that the two pairs part company without dragging each other along.",
      definition:
        "- **Law of Dominance** (from the **monohybrid cross**): characters are controlled by discrete factors; factors occur in pairs; in a dissimilar pair one factor (the dominant) shows and the other (the recessive) is hidden. It explains why the \\(\\text{F}_1\\) looks like one parent and why the \\(\\text{F}_2\\) gives 3 : 1.\n" +
        "- **Law of Segregation** (also from the **monohybrid cross**): the two alleles of a pair do not blend; they separate when gametes form, so each gamete gets only one of them. A homozygote makes one kind of gamete; a heterozygote makes two kinds in equal numbers.\n" +
        "- **Law of Independent Assortment** (from the **dihybrid cross**): when two pairs of traits are combined in a hybrid, the segregation of one pair is independent of the other pair.\n" +
        "- Dominance does not hold for every character: some show **incomplete dominance** or **co-dominance** (next page). Segregation still holds there.",
      table: {
        columns: ["Law", "Cross it came from", "What shows it"],
        rows: [
          { cells: ["Dominance", "Monohybrid", "\\(\\text{F}_1\\) shows only one parental form"] },
          { cells: ["Segregation", "Monohybrid", "Recessive form returns in a quarter of the \\(\\text{F}_2\\); genotypes 1 : 2 : 1"] },
          { cells: ["Independent assortment", "Dihybrid", "\\(\\text{F}_2\\) phenotypes 9 : 3 : 3 : 1"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pea plant is heterozygous for seed colour (Yy, where Y gives yellow seeds). What share of its gametes carries the allele for green seeds, and which law tells you?",
        steps: [
          "The two alleles Y and y separate when gametes form, so each gamete gets one.",
          "A heterozygote makes the two kinds of gamete in equal numbers.",
        ],
        answer: "Half of the gametes carry y; this is the law of segregation",
      },
      practiceSet: [
        { prompt: "Which of Mendel's laws needs a cross with two characters?", answer: "The law of independent assortment" },
        { prompt: "Name a case in which the law of dominance does not hold.", answer: "Incomplete dominance (or co-dominance)" },
        { prompt: "State the law of segregation.", answer: "The two alleles of a pair separate during gamete formation, so each gamete receives only one of them" },
      ],
      pyqExampleId: "23612e8f-b4e8-4e4b-ab91-4c2a563db058",
      traps: [
        {
          title: "One cross, two laws",
          body: "The monohybrid cross gives BOTH dominance and segregation. When an option says \"both\" of these, it is the one to pick.",
        },
        {
          title: "Segregation is at gamete formation",
          body: "Alleles separate when gametes are made, not when they fuse at fertilisation. Write \"during gamete formation\" in the definition.",
        },
        {
          title: "Independent assortment needs two genes",
          body: "A cross following one character can never show independent assortment. That law comes only from the dihybrid cross.",
        },
      ],
    },
  ],
};
