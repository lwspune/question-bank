import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_PI_POLYGENES_NOTE: SubtopicNote = {
  subtopicName: "Polygenic Inheritance and Pleiotropy",
  title: "Many Genes for One Trait, One Gene for Many Traits",
  oneLineDefinition:
    "Polygenic traits such as human skin colour and height, where three or more genes add their effects, and pleiotropy, where one gene such as the phenylketonuria gene has several effects.",
  whyItMatters:
    "1 question, a 2025 MCQ asking how human skin colour is decided: by multiple genes. The same idea suits a 2-mark answer on polygenic inheritance with skin colour as the example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbpi-additive",
      name: "Polygenic inheritance and pleiotropy",
      intuition:
        "Think of each dominant allele for dark skin as one spoon of pigment. Three genes give six places for a spoon, so people range from no spoons to six, with every step in between. That is why skin colour comes in a smooth range rather than two kinds.",
      definition:
        "- Mendel's traits had two clear forms. Many traits instead spread across a **gradient**: **human height** and **human skin colour** come in a whole range.\n" +
        "- Such traits are usually controlled by **three or more genes**: they are **polygenic traits**. Polygenic inheritance also takes the **effect of the environment** into account.\n" +
        "- Each allele adds its own share: the effect of the alleles is **additive**.\n" +
        "- Model from NCERT: genes A, B and C control skin colour, with A, B and C (dominant) for dark skin and a, b and c for light. **AABBCC** is the **darkest**, **aabbcc** the **lightest**, and a genotype with **three dominant and three recessive** alleles is **intermediate**. The number of dominant alleles decides the shade.\n" +
        "- Because the variation is a matter of degree and can be measured, such traits are also called **quantitative traits**; the cause of that variation is the **multiple genes**.\n" +
        "- **Pleiotropy** is the reverse: **one gene** with **several phenotypic effects**, usually because it acts on a metabolic pathway. **Phenylketonuria** comes from a mutation in the gene for the enzyme **phenylalanine hydroxylase**; it shows as mental retardation and less pigment in the hair and skin.",
      table: {
        columns: ["Point", "Polygenic inheritance", "Pleiotropy"],
        rows: [
          { cells: ["Genes", "Three or more genes", "A single gene"] },
          { cells: ["Traits affected", "One trait", "Several traits"] },
          { cells: ["Kind of variation", "A continuous range (gradient)", "Separate effects from one change"] },
          { cells: ["Example", "Human skin colour, human height", "Phenylketonuria"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the three-gene skin colour model, arrange AABbCC, aaBbcc and AaBbCc from darkest to lightest.",
        steps: [
          "Count dominant alleles: AABbCC has \\(2 + 1 + 2 = 5\\).",
          "AaBbCc has \\(1 + 1 + 1 = 3\\); aaBbcc has \\(0 + 1 + 0 = 1\\).",
          "More dominant alleles means darker skin.",
        ],
        answer: "AABbCC (darkest), then AaBbCc, then aaBbcc (lightest)",
      },
      practiceSet: [
        { prompt: "How many dominant alleles does the darkest genotype carry in the three-gene model?", answer: "Six (AABBCC)" },
        { prompt: "Which enzyme's gene is mutated in phenylketonuria?", answer: "Phenylalanine hydroxylase" },
        { prompt: "Name two polygenic traits in humans.", answer: "Skin colour and height" },
      ],
      pyqExampleId: "ed4bb6ed-c5f5-49b4-8b67-6c8c1392be0c",
      traps: [
        {
          title: "Pick the cause, not the description",
          body: "Skin colour is a quantitative trait, but what decides it is multiple genes. When an MCQ asks by which means the trait is decided, choose multiple genes.",
        },
        {
          title: "Count alleles, not genes",
          body: "Shade depends on the number of dominant alleles. Two different genotypes with the same count have the same shade.",
        },
        {
          title: "Polygenic is the opposite of pleiotropy",
          body: "Many genes on one trait is polygenic; one gene on many traits is pleiotropy. Swapping them is a common one-mark slip.",
        },
      ],
    },
  ],
};
