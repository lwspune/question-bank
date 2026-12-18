import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_PI_POLYGENIC_NOTE: SubtopicNote = {
  subtopicName: "Polygenic Inheritance and Pleiotropy",
  title: "Polygenic Inheritance and Pleiotropy",
  oneLineDefinition:
    "Traits controlled by three or more genes with additive effects, as in human skin colour, and single genes with several effects, as in phenylketonuria.",
  whyItMatters:
    "1 UP Board question, in 2023: what polygenic inheritance is, with an example. Human skin colour is the example to give.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbpi-polygenic",
      name: "Polygenic inheritance",
      intuition:
        "Height and skin colour do not come in two neat forms; they vary smoothly. That happens when several genes each add a little to the trait. The more dominant alleles a person carries, the more of the trait they show, and the environment adds its share too.",
      definition:
        "- Many traits are spread across a **gradient** rather than in two distinct forms, for example **human height** and **human skin colour**.\n" +
        "- Such traits are generally controlled by **three or more genes**: they are **polygenic traits**. Polygenic inheritance also takes into account the **influence of environment**.\n" +
        "- The phenotype reflects the **contribution of each allele**: the effect of each allele is **additive**.\n" +
        "- Assume genes **A, B, C** control skin colour, with dominant alleles for dark skin. **AABBCC** has the **darkest** skin, **aabbcc** the **lightest**, and a genotype with **three dominant and three recessive** alleles has an **intermediate** colour.\n" +
        "- Contrast **pleiotropy**: a **single gene** with **multiple phenotypic expressions**, usually through its effect on a metabolic pathway. **Phenylketonuria**, from a mutation in the gene for **phenylalanine hydroxylase**, shows as mental retardation and reduced hair and skin pigmentation.",
      table: {
        columns: ["Genotype (skin colour model)", "Dominant alleles", "Skin colour"],
        rows: [
          {
            cells: ["AABBCC", "6", "Darkest"],
          },
          { cells: ["AaBbCc", "3", "Intermediate"] },
          { cells: ["aabbcc", "0", "Lightest"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the skin colour model, which is darker: AABbcc or AaBbCc? Explain.",
        steps: [
          "Each dominant allele adds to the darkness, so count them.",
          "AABbcc has three dominant alleles; AaBbCc also has three.",
        ],
        answer: "Neither: both carry three dominant alleles, so both have the same intermediate colour",
      },
      practiceSet: [
        { prompt: "Name two polygenic traits in humans.", answer: "Height and skin colour" },
        { prompt: "What besides genes does polygenic inheritance take into account?", answer: "The influence of environment" },
      ],
      pyqExampleId: "e08827ec-99f3-40f7-8ce0-a81e00f6799b",
      traps: [
        {
          title: "Count alleles, not genes",
          body: "In a polygenic trait the number of dominant ALLELES decides the phenotype. Two genotypes with the same count look the same.",
        },
        {
          title: "Polygenic is not multiple alleles",
          body: "Polygenic means several genes for one trait. Multiple alleles means one gene with more than two alleles, as in ABO.",
        },
      ],
    },
  ],
};
