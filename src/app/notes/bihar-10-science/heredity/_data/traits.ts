import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_HE_TRAITS_NOTE: SubtopicNote = {
  subtopicName: "Inherited Traits and Mendel's Experiments",
  title: "Inherited Traits, Mendel's Factors, Genotype and Phenotype",
  oneLineDefinition:
    "Heredity is the passing of traits from parents to offspring: Mendel showed with garden peas that each trait is set by a pair of factors, now called genes, and the genes an organism carries are its genotype while the traits that show are its phenotype.",
  whyItMatters:
    "4 questions. Two are Section A MCQs: who coined the word gene (2024) and the name for the genetic make-up of an organism (2025). Two are written answers: how DNA is the basis of heredity (2025) and the definitions of genotype and phenotype (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btshe-factors",
      name: "Mendel's factors and the one-trait cross",
      intuition:
        "Each pea plant holds two small instruction cards for flower colour, one from each parent, and puts one card into every pollen grain or egg. When a violet card and a white card meet in a child, the violet one is the one that shows.",
      definition:
        "- **Heredity** is the passing of traits from parents to their offspring. **DNA** in the chromosomes carries this information, in sections called genes.\n" +
        "- **Gregor Johann Mendel** crossed garden peas with clear contrasting traits, such as violet or white flowers and tall or short plants, and **counted** the offspring of each kind.\n" +
        "- He said each trait is controlled by **two copies of a factor**, one from each parent. He called them **factors**. The word **gene** was coined later, in **1909**, by the Danish scientist **Wilhelm Johannsen**.\n" +
        "- When a pure violet plant (VV) is crossed with a pure white one (vv), all F1 plants are **violet** (Vv). Violet is the **dominant** trait; white is the **recessive** trait and stays hidden.\n" +
        "- When the F1 plants are self-pollinated, white flowers come back in **F2**, in about one plant out of four. Each gamete carries **only one** copy of the factor.\n" +
        "- So the two copies separate when gametes form and join again at fertilisation, and the traits do not blend.",
      formula: {
        label: "One-trait cross for flower colour",
        latex: "\\text{Vv} \\times \\text{Vv} \\rightarrow 1\\,\\text{VV} : 2\\,\\text{Vv} : 1\\,\\text{vv} \\;\\Rightarrow\\; 3 \\text{ violet} : 1 \\text{ white}",
        symbols: [
          { symbol: "\\(\\text{V}\\)", meaning: "the dominant factor for violet flowers" },
          { symbol: "\\(\\text{v}\\)", meaning: "the recessive factor for white flowers" },
        ],
      },
      authoredExample: {
        prompt: "A pure violet-flowered pea plant is crossed with a white-flowered one. The F1 plants are self-pollinated and give 640 F2 plants. About how many F2 plants have violet flowers and how many have white flowers?",
        steps: [
          "Parents: VV × vv. Gametes: V and v. F1: all Vv, violet.",
          "F1 selfed: Vv × Vv gives VV, Vv, vV and vv, so 3 violet : 1 white.",
          "White: one share in four, 640 ÷ 4 = 160 plants.",
          "Violet: three shares in four, 3 × 160 = 480 plants.",
        ],
        answer: "About 480 violet-flowered and 160 white-flowered plants",
      },
      selfCheckExample: {
        prompt: "A hybrid violet pea plant (Vv) is crossed with a white-flowered plant (vv), and 300 seeds grow into plants. About how many of them have white flowers?",
        steps: [
          "Vv gives gametes V and v; vv gives only v.",
          "Offspring: Vv (violet) and vv (white) in equal numbers.",
          "White: 300 ÷ 2 = 150.",
        ],
        answer: "About 150 plants have white flowers",
      },
      practiceSet: [
        { prompt: "What name did Mendel give to the units that control traits?", answer: "Factors" },
        { prompt: "Write the genotype of a pure white-flowered pea plant.", answer: "vv" },
        { prompt: "In which generation does the recessive trait show again in a one-trait cross?", answer: "In the F2 generation" },
      ],
      pyqExampleId: "1fda0711-0a7f-43ad-9507-5189d3b1832e",
      traps: [
        {
          title: "Mendel named as the one who coined gene",
          body: "Mendel called the units factors. The word gene came later, from Wilhelm Johannsen in 1909.",
        },
        {
          title: "Blended F1 plants",
          body: "A pure violet × pure white cross gives only violet flowers in F1, not pale or pink ones. One trait shows and the other hides.",
        },
        {
          title: "A gamete written with two letters",
          body: "A gamete carries one copy of each factor, V or v. Writing Vv for a gamete is a mistake.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btshe-genotype",
      name: "Genotype and phenotype",
      intuition:
        "Genotype is the recipe written in the cell; phenotype is the dish you can see and taste. Two different recipes, VV and Vv, can give the same violet flower.",
      definition:
        "- **Genotype:** the **genetic make-up** of an organism, the pair of genes it carries for a trait, written in letters such as **VV, Vv or vv**.\n" +
        "- **Phenotype:** the **visible or observable trait** that the genotype produces, such as **violet or white** flowers.\n" +
        "- **Dominant trait:** the one that shows even when only one copy of its gene is present (capital letter). **Recessive trait:** shows only when both copies are recessive (small letter).\n" +
        "- **Pure (homozygous):** both copies the same, VV or vv. **Hybrid (heterozygous):** two different copies, Vv.\n" +
        "- So **VV and Vv have the same phenotype** (violet) but different genotypes. Only **vv** shows the recessive phenotype.\n" +
        "- **A written definition** scores best with each term, its meaning and one example.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          { cells: ["Genotype", "Genetic make-up for a trait", "VV, Vv or vv"], pyqExampleId: "34f3c248-04d9-45f6-90d5-690327d2a4ff", noteAmber: "Board 2025 asked: MCQ, the name for the genetic structure of an organism" },
          { cells: ["Phenotype", "The trait that can be seen", "Violet or white flowers"] },
          { cells: ["Homozygous (pure)", "Both copies of the gene the same", "VV or vv"] },
          { cells: ["Heterozygous (hybrid)", "Two different copies of the gene", "Vv"] },
        ],
      },
      practiceSet: [
        { prompt: "A pea plant has white flowers. What is its genotype for flower colour?", answer: "vv" },
        { prompt: "Two pea plants have genotypes RR and Rr for seed shape. Do they look the same?", answer: "Yes, both have round seeds, because round is dominant" },
        { prompt: "What is a heterozygous plant also called?", answer: "A hybrid" },
      ],
      pyqExampleId: "00b396de-9e95-45a6-b215-d2461afcb882",
      traps: [
        {
          title: "Genotype and phenotype swapped",
          body: "Genotype is the genes (the letters). Phenotype is what you see (violet, round, tall). Keep \"geno\" with genes.",
        },
        {
          title: "Heredity picked for genetic make-up",
          body: "Heredity is the passing of traits from parents to offspring. The genetic make-up of one organism is its genotype.",
        },
      ],
    },
  ],
};
