import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_PI_POLYGENIC_NOTE: SubtopicNote = {
  subtopicName: "Polygenic Inheritance and Pleiotropy",
  title: "Polygenic Inheritance and Pleiotropy",
  oneLineDefinition:
    "Traits controlled by three or more genes with additive effects, as in human skin colour, and single genes with several effects, as in phenylketonuria.",
  whyItMatters:
    "3 questions, all from board papers in 2023, 2024 and 2026. The board asks you to explain polygenic inheritance with skin colour, to judge an assertion about the darkest genotype, and to name the term for one gene with many effects. These two ideas are also paired against dominance and co-dominance in match-the-column items.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbpi-polygenic",
      name: "Polygenic inheritance",
      intuition:
        "Height and skin colour do not come in two neat forms; they vary smoothly. That happens when several genes each add a little to the trait. The more dominant alleles a person carries, the more of the trait they show, and the environment adds its share too.",
      definition:
        "- Many traits are spread across a **gradient** rather than in two distinct forms, for example **human height** and **human skin colour**.\n" +
        "- Such traits are generally controlled by **three or more genes**: they are **polygenic traits**. Polygenic inheritance also takes into account the **influence of environment**.\n" +
        "- The phenotype reflects the **contribution of each allele**: the effect of each allele is **additive**.\n" +
        "- Assume genes **A, B, C** control skin colour, with dominant alleles for dark skin. **AABBCC** has the **darkest** skin, **aabbcc** the **lightest**, and a genotype with **three dominant and three recessive** alleles has an **intermediate** colour.",
      table: {
        columns: ["Genotype (skin colour model)", "Dominant alleles", "Skin colour"],
        rows: [
          {
            cells: ["AABBCC", "6", "Darkest"],
            pyqExampleId: "2595a497-7e54-4fd0-96d1-44bad8f356ce",
            noteAmber: "Board 2023 assertion-reason on polygenic inheritance of skin colour.",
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
      pyqExampleId: "1e896ecd-0d91-43cb-9ec0-6bbdf45ccb82",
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
    {
      kind: "reference" as const,
      slug: "cbbpi-pleiotropy",
      name: "Pleiotropy",
      intuition:
        "Sometimes one gene has several visible effects. Usually the gene makes an enzyme in a metabolic pathway, and breaking that one step disturbs several things that depend on it.",
      definition:
        "- A single gene that exhibits **multiple phenotypic expressions** is a **pleiotropic gene**.\n" +
        "- The mechanism in most cases is the **effect of a gene on metabolic pathways** that contribute to different phenotypes.\n" +
        "- Example: **phenylketonuria**, caused by mutation in the gene for the enzyme **phenylalanine hydroxylase** (a single gene mutation). It shows as **mental retardation** and a **reduction in hair and skin pigmentation**.",
      table: {
        columns: ["Feature", "Polygenic inheritance", "Pleiotropy"],
        rows: [
          { cells: ["Genes involved", "Three or more", "One"] },
          { cells: ["Traits affected", "One trait", "More than one trait"] },
          { cells: ["Example", "Human skin colour", "Phenylketonuria"] },
        ],
      },
      selfCheckExample: {
        prompt: "Phenylketonuria comes from a mutation in one gene, yet it has several effects. Through what does such a gene usually produce many effects?",
        steps: [
          "The mutated gene codes for an enzyme that works in a metabolic pathway.",
          "That pathway contributes to several phenotypes, so the one defect shows up in all of them.",
        ],
        answer: "Through its effect on metabolic pathways that contribute to different phenotypes",
      },
      practiceSet: [
        { prompt: "Which enzyme is affected in phenylketonuria?", answer: "Phenylalanine hydroxylase" },
        { prompt: "Give the two effects of phenylketonuria named by NCERT.", answer: "Mental retardation, and reduced hair and skin pigmentation" },
      ],
      pyqExampleId: "186ec80b-7a72-4336-8dea-4657ae0e555c",
      traps: [
        {
          title: "One gene, many effects",
          body: "Pleiotropy is one gene affecting many traits; polygenic inheritance is many genes affecting one trait. Match questions swap these.",
        },
      ],
    },
  ],
};
