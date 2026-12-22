import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_HE_MENDEL_NOTE: SubtopicNote = {
  subtopicName: "Inherited Traits and Mendel's Experiments",
  title: "Mendel's Crosses: One Trait and Two Traits",
  oneLineDefinition:
    "Mendel crossed pure pea plants that differed in clear traits: the first generation showed only the dominant form, the hidden recessive form returned in about one plant in four in the second, and two traits were handed on separately.",
  whyItMatters:
    "4 questions, one in every paper from 2023 to 2026. Three are written answers with the cross worked out: a two-trait cross of tall red × short white (2023), round green × wrinkled yellow on a checker board (2025), and red × white flowers with both ratios (2026). The fourth is a 2024 MCQ on the share of RR plants in F2.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktshe-terms",
      name: "Genotype, phenotype and the 1 : 2 : 1 split",
      intuition:
        "The phenotype is what you can see, like a round seed. The genotype is the pair of letters inside that you cannot see. Two round seeds can look the same and still carry different letters.",
      definition:
        "- Each trait is decided by **two copies of a factor** (a gene), one from each parent.\n" +
        "- **Dominant** form: shows even when only one copy is present (capital letter, R). **Recessive** form: shows only when both copies are recessive (small letter, r).\n" +
        "- **Genotype:** the letters, such as RR, Rr or rr. **Phenotype:** the look, such as round or wrinkled.\n" +
        "- **Pure (homozygous):** two same copies, RR or rr. **Hybrid (heterozygous):** two different copies, Rr.\n" +
        "- Selfing a hybrid gives three genotypes in the ratio **1 : 2 : 1** but only two phenotypes in the ratio **3 : 1**.",
      table: {
        columns: ["Genotype", "Share in F2 of Rr × Rr", "Phenotype"],
        rows: [
          { cells: ["RR (pure dominant)", "1 in 4", "Round"], pyqExampleId: "d05a00a5-7764-4cda-80ba-18403ea857a7", noteAmber: "Board 2024 asked: the percentage of RR plants in F2" },
          { cells: ["Rr (hybrid)", "2 in 4", "Round"] },
          { cells: ["rr (pure recessive)", "1 in 4", "Wrinkled"] },
        ],
      },
      practiceSet: [
        { prompt: "What fraction of the F2 plants from a Tt × Tt cross are hybrid?", answer: "One half (Tt)" },
        { prompt: "Write the genotype of a pure tall pea plant.", answer: "TT" },
        { prompt: "Which form of a trait shows only when both copies are the same small letter?", answer: "The recessive form" },
      ],
      pyqExampleId: "d05a00a5-7764-4cda-80ba-18403ea857a7",
      traps: [
        {
          title: "The dominant look counted as pure",
          body: "Three in every four F2 plants LOOK dominant, but that share includes the hybrids. Pure RR is only one in four. Read whether the question asks for a genotype or a phenotype.",
        },
        {
          title: "Genotype and phenotype ratios swapped",
          body: "Genotype ratio for one trait is 1 : 2 : 1; phenotype ratio is 3 : 1. When both are asked, write both and name each one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktshe-onetrait",
      name: "One-trait cross on a checker board",
      intuition:
        "A checker board is a simple grid. Write one parent's gametes along the top and the other parent's down the side, then fill each box with the two letters that meet there.",
      definition:
        "- **Step 1:** write the parents' genotypes (a pure dominant and a pure recessive).\n" +
        "- **Step 2:** write their gametes. A gamete carries **one** copy only.\n" +
        "- **Step 3:** F1 is all hybrid and shows the dominant form. This is the **law of dominance**.\n" +
        "- **Step 4:** cross F1 with F1. Each F1 plant gives two kinds of gamete in equal numbers, because the two copies **separate** when gametes form (the **law of segregation**).\n" +
        "- **Step 5:** draw the 2 × 2 checker board, fill the four boxes, and write the phenotype and genotype ratios.",
      formula: {
        label: "F1 selfed",
        latex: "\\text{Yy} \\times \\text{Yy} \\rightarrow 1\\,\\text{YY} : 2\\,\\text{Yy} : 1\\,\\text{yy}",
      },
      authoredExample: {
        prompt: "A pure yellow-seeded pea (YY) is crossed with a pure green-seeded pea (yy). The F1 plants are selfed and give 640 seeds. About how many seeds are green, and how many of the yellow seeds are pure?",
        steps: [
          "Parents YY × yy give gametes Y and y, so F1 is all Yy: yellow.",
          "Yy × Yy gives YY, Yy, Yy and yy in the four boxes.",
          "Green (yy) is 1 box in 4: 640 ÷ 4 = 160 green seeds.",
          "Yellow is the other 480. Pure YY is 1 of the 3 yellow boxes: 480 ÷ 3 = 160.",
        ],
        answer: "About 160 green seeds; about 160 of the 480 yellow seeds are pure (YY)",
      },
      selfCheckExample: {
        prompt: "A hybrid tall plant (Tt) is crossed with a pure tall plant (TT). Will any short plants appear?",
        steps: [
          "TT gives only T gametes.",
          "Every offspring gets at least one T: the offspring are TT and Tt.",
        ],
        answer: "No. All the plants are tall, half TT and half Tt.",
      },
      practiceSet: [
        { prompt: "How many boxes does the checker board of a one-trait F1 × F1 cross have?", answer: "Four" },
        { prompt: "Which law says that the two copies of a factor go into separate gametes?", answer: "The law of segregation" },
        { prompt: "In a cross of pure violet-flowered and pure white-flowered peas, what colour are all the F1 flowers?", answer: "Violet, the dominant colour" },
      ],
      pyqExampleId: "58bcd5e5-9739-4b12-8bc7-9dc4c80de5cf",
      traps: [
        {
          title: "Boxes with no gametes written",
          body: "The checker board carries marks only when the gametes are written along the top and the side. Boxes filled straight from the parents' letters lose the step marks.",
        },
        {
          title: "Gamete written as Rr",
          body: "A gamete has one copy of each factor, R or r. Writing Rr for a gamete breaks the law of segregation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktshe-twotrait",
      name: "Two-trait cross and independent inheritance",
      intuition:
        "Two traits behave like two separate coins tossed at once. How one coin lands does not change the other, so every mix of the two faces turns up.",
      definition:
        "- Cross two pure plants that differ in **two traits**. F1 shows both dominant forms.\n" +
        "- Each F1 plant makes **four kinds of gamete** in equal numbers (for TtRr: TR, Tr, tR, tr).\n" +
        "- A **4 × 4 checker board** (16 boxes) gives four kinds of plant in F2 in the ratio **9 : 3 : 3 : 1**.\n" +
        "- Two of the kinds are like the parents and two are **new combinations**. The new combinations prove that the two traits are **inherited independently** of each other.",
      formula: {
        label: "Two-trait F2",
        latex: "\\text{both dominant} : \\text{first dominant only} : \\text{second dominant only} : \\text{both recessive} = 9 : 3 : 3 : 1",
      },
      authoredExample: {
        prompt: "Pure tall plants with violet flowers (TTVV) are crossed with pure short plants with white flowers (ttvv). F1 is selfed and gives 3200 plants. About how many of each kind appear?",
        steps: [
          "F1 is TtVv: all tall with violet flowers.",
          "The 16 boxes share 3200 plants: 3200 ÷ 16 = 200 plants a box.",
          "Tall violet: 9 × 200 = 1800. Tall white: 3 × 200 = 600.",
          "Short violet: 3 × 200 = 600. Short white: 1 × 200 = 200.",
        ],
        answer: "About 1800 tall violet, 600 tall white, 600 short violet and 200 short white",
      },
      selfCheckExample: {
        prompt: "Write the four kinds of gamete made by a pea plant with genotype YyRr.",
        steps: [
          "Each gamete takes one copy of the colour factor (Y or y).",
          "It also takes one copy of the shape factor (R or r), in any mix.",
        ],
        answer: "YR, Yr, yR and yr",
      },
      practiceSet: [
        { prompt: "Which kind of F2 plant is the rarest in a two-trait cross?", answer: "The one with both recessive forms (1 in 16)" },
        { prompt: "How many boxes does the checker board of a two-trait F1 × F1 cross have?", answer: "Sixteen" },
        { prompt: "What do the new combinations in a two-trait F2 show?", answer: "That the two traits are inherited independently" },
      ],
      pyqExampleId: "36ecf0d0-d72f-462f-bb99-52b9d1ca0596",
      traps: [
        {
          title: "F1 written as the parents",
          body: "F1 of a two-trait cross is a double hybrid showing both dominant forms. It is never like the recessive parent.",
        },
        {
          title: "Names left out of the ratio",
          body: "\"Name the varieties\" wants each number with its kind: so many tall red, so many tall white, and so on. A bare 9 : 3 : 3 : 1 gets only part of the marks.",
        },
      ],
    },
  ],
};
