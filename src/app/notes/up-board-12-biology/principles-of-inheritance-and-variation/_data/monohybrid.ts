import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_PI_MONOHYBRID_NOTE: SubtopicNote = {
  subtopicName: "Inheritance of One Gene",
  title: "Inheritance of One Gene: Monohybrid Cross, Dominance and Its Deviations",
  oneLineDefinition:
    "The monohybrid cross with its 3:1 and 1:2:1 ratios, the laws of dominance and segregation, the test cross, incomplete dominance in snapdragon, and co-dominance and multiple alleles in the ABO blood groups.",
  whyItMatters:
    "28 UP Board questions, in every year from 2023 to 2026. The board asks the laws of dominance and segregation, alleles and the differences between homozygous and heterozygous or genotype and phenotype, the test cross and back cross, incomplete dominance and co-dominance, and multiple alleles with the ABO blood groups.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbpi-monohybrid",
      name: "The monohybrid cross and the law of segregation",
      intuition:
        "Each plant carries two copies (alleles) of a gene but puts only one into each gamete. When a tall and a dwarf plant are crossed, the hybrids all look tall because tall dominates. When the hybrids are selfed, the hidden dwarf allele can pair with another dwarf allele, so a quarter of the next generation is dwarf again.",
      definition:
        "- Mendel crossed **tall (TT)** and **dwarf (tt)** pea plants. All the \\(\\text{F}_1\\) were **tall (Tt)**. On self-pollination, the \\(\\text{F}_2\\) had **3/4 tall and 1/4 dwarf**, with no blending.\n" +
        "- **Genes** (Mendel's factors) are the units of inheritance. Genes coding for a pair of contrasting traits are **alleles**.\n" +
        "- TT and tt are **homozygous**; Tt is **heterozygous**. TT, Tt and tt are **genotypes**; tall and dwarf are **phenotypes**.\n" +
        "- \\(\\text{F}_2\\) **phenotypic ratio 3 : 1**; **genotypic ratio 1 TT : 2 Tt : 1 tt**.\n" +
        "- **Law of Segregation**: the alleles of a pair **segregate** during gamete formation, so a gamete receives only one of the two. A homozygote makes one kind of gamete; a heterozygote makes two kinds in equal proportion.\n" +
        "- The **Punnett square**, developed by **Reginald C. Punnett**, is a graphical way to calculate the probability of all possible genotypes in a cross.",
      table: {
        columns: ["Generation", "Genotypes", "Phenotypes"],
        rows: [
          { cells: ["Parents", "TT \\(\\times\\) tt", "Tall \\(\\times\\) dwarf"] },
          { cells: ["\\(\\text{F}_1\\)", "All Tt", "All tall"] },
          {
            cells: ["\\(\\text{F}_2\\)", "1 TT : 2 Tt : 1 tt", "3 tall : 1 dwarf"],
          },
          {
            cells: ["A hidden allele", "Tt carries t", "Looks tall; t is inherited but not expressed"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A pure tall pea plant (TT) is crossed with a dwarf plant (tt). What kinds of gametes does each parent make, and what are the genotype and phenotype of the first generation?",
        steps: [
          "A homozygote makes one kind of gamete: TT gives only T, and tt gives only t.",
          "Every plant of the first generation gets T and t, so it is Tt and looks tall.",
        ],
        answer: "TT makes only T and tt only t; every first-generation plant is Tt and tall",
      },
      practiceSet: [
        { prompt: "Define alleles.", answer: "Genes that code for a pair of contrasting traits; slightly different forms of the same gene" },
        { prompt: "What is the genotypic ratio of a monohybrid \\(\\text{F}_2\\)?", answer: "1 : 2 : 1" },
        { prompt: "Who developed the Punnett square?", answer: "Reginald C. Punnett, a British geneticist" },
      ],
      pyqExampleId: "a385f110-5c04-4f4b-a832-45981d170c52",
      traps: [
        {
          title: "Phenotypic 3 : 1, genotypic 1 : 2 : 1",
          body: "Keep the two ratios apart. Three-quarters of the \\(\\text{F}_2\\) look tall, but only a quarter are TT; half are Tt.",
        },
        {
          title: "Use one letter for both alleles",
          body: "Write T and t, not T and d. NCERT warns that different letters hide the fact that the two are alleles of one gene.",
        },
        {
          title: "Segregation happens at gamete formation",
          body: "The two alleles separate when gametes form, so each gamete carries only one. They do not blend in the hybrid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbpi-testcross",
      name: "The test cross",
      intuition:
        "A tall pea plant could be TT or Tt; you cannot tell by looking. Cross it with a dwarf plant, which can only give t. If any dwarf offspring appear, the tall plant must have carried a hidden t.",
      definition:
        "- In a **test cross**, an organism showing the **dominant phenotype** (whose genotype is to be found) is crossed with the **recessive parent**, instead of being selfed.\n" +
        "- If **all offspring show the dominant trait**, the test organism is **homozygous** (TT \\(\\times\\) tt gives all Tt).\n" +
        "- If the offspring show the dominant and recessive traits in a **1 : 1** ratio, it is **heterozygous** (Tt \\(\\times\\) tt gives 1 Tt : 1 tt).\n" +
        "- Mendel used it to find the genotype of tall \\(\\text{F}_2\\) plants.\n" +
        "- A **back cross** is a cross of an \\(\\text{F}_1\\) hybrid with **either of its parents**. A test cross is the back cross made with the **recessive** parent; the dihybrid test cross (TtYy \\(\\times\\) ttyy) gives **1 : 1 : 1 : 1**.",
      table: {
        columns: ["Test organism", "Cross", "Offspring"],
        rows: [
          {
            cells: ["Homozygous dominant", "VV \\(\\times\\) vv", "All violet (Vv)"],
          },
          {
            cells: ["Heterozygous", "Vv \\(\\times\\) vv", "1 violet : 1 white"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A plant with inflated pods is crossed with a plant with constricted pods, and every offspring has inflated pods. What was the genotype of the inflated-pod parent?",
        steps: [
          "Inflated is dominant; the constricted parent can give only the recessive allele.",
          "No constricted offspring appeared, so the inflated parent gave no recessive allele: it is homozygous.",
        ],
        answer: "Homozygous dominant",
      },
      practiceSet: [
        { prompt: "With which parent is the test organism crossed in a test cross?", answer: "The recessive parent" },
        { prompt: "What is the purpose of a test cross?", answer: "To find out the genotype of an organism that shows the dominant phenotype" },
      ],
      pyqExampleId: "1e9ccadd-d3ef-401a-b0b9-efd721f52c3e",
      traps: [
        {
          title: "Cross with the recessive, not with itself",
          body: "A test cross uses the recessive parent. Selfing also reveals the genotype, but it is not a test cross.",
        },
        {
          title: "All dominant means homozygous",
          body: "In a test cross, all-dominant offspring point to a homozygous parent; a 1 : 1 split points to a heterozygous one. Do not swap them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbpi-incomplete",
      name: "Incomplete dominance",
      intuition:
        "Sometimes neither allele fully wins. In snapdragon the red allele makes red flowers only when there are two copies; one copy gives pink. So the hybrid looks in between, and in the next generation each genotype has its own colour.",
      definition:
        "- In **incomplete dominance**, the \\(\\text{F}_1\\) has a phenotype that does **not resemble either parent** and is **in between** the two.\n" +
        "- Example: flower colour in the **dog flower (snapdragon, Antirrhinum sp.)**. True-breeding red (RR) \\(\\times\\) true-breeding white (rr) gives an \\(\\text{F}_1\\) that is **pink (Rr)**.\n" +
        "- Selfing the \\(\\text{F}_1\\) gives **1 red (RR) : 2 pink (Rr) : 1 white (rr)**: the genotypic ratio is the usual 1 : 2 : 1, and the **phenotypic ratio equals it**.\n" +
        "- **Dominance is not autonomous**: in pea starch synthesis, BB seeds are round and bb wrinkled, so B looks dominant for seed shape; but Bb seeds have **starch grains of intermediate size**, so for grain size the alleles show incomplete dominance.\n" +
        "- A recessive trait is usually seen because the modified allele makes a **non-functional enzyme or no enzyme**.",
      table: {
        columns: ["Point", "Garden pea (flower colour)", "Snapdragon (flower colour)"],
        rows: [
          { cells: ["Parents", "Violet \\(\\times\\) white", "Red \\(\\times\\) white"] },
          {
            cells: ["\\(\\text{F}_1\\)", "All violet", "All pink"],
          },
          {
            cells: ["\\(\\text{F}_2\\) phenotypes", "3 violet : 1 white", "1 red : 2 pink : 1 white"],
          },
          { cells: ["Kind of dominance", "Complete dominance", "Incomplete dominance"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pink snapdragon is crossed with a red snapdragon. What colours appear in the offspring, and in what proportion?",
        steps: [
          "Pink is Rr and red is RR; the gametes are R and r from pink, R only from red.",
          "The offspring are RR and Rr in equal numbers: red and pink.",
        ],
        answer: "1 red : 1 pink",
      },
      practiceSet: [
        { prompt: "Give the scientific name of snapdragon.", answer: "Antirrhinum sp." },
        { prompt: "Why are the phenotypic and genotypic ratios the same in the snapdragon \\(\\text{F}_2\\)?", answer: "The heterozygote has its own phenotype (pink), so each genotype shows a different colour" },
        { prompt: "For which phenotype do the starch-synthesis alleles of pea show incomplete dominance?", answer: "Starch grain size" },
      ],
      pyqExampleId: "4bde0a92-87c0-4ff6-9bae-928a4b56bd00",
      traps: [
        {
          title: "Pink is not blending",
          body: "The \\(\\text{F}_1\\) is pink, but red and white come back unchanged in the \\(\\text{F}_2\\). The alleles stay separate; only their expression is intermediate.",
        },
        {
          title: "Intermediate is incomplete, both is co-dominance",
          body: "An in-between phenotype is incomplete dominance. When the hybrid shows both parental traits side by side, it is co-dominance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbpi-codominance",
      name: "Co-dominance and multiple alleles: ABO blood groups",
      intuition:
        "The ABO gene decides which sugar sits on the red blood cells. The A allele makes one sugar, the B allele another, and the i allele makes none. A person with A and B makes both sugars, so both show: that is co-dominance. And because the gene has three alleles in the population, it is also an example of multiple alleles.",
      definition:
        "- In **co-dominance**, the \\(\\text{F}_1\\) **resembles both parents**: both alleles express fully.\n" +
        "- ABO blood groups are controlled by the gene **I**, which has **three alleles**: \\(\\text{I}^{\\text{A}}\\), \\(\\text{I}^{\\text{B}}\\) and **i**. The alleles decide the kind of **sugar polymer** on the RBC plasma membrane; i makes **no sugar**.\n" +
        "- \\(\\text{I}^{\\text{A}}\\) and \\(\\text{I}^{\\text{B}}\\) are **completely dominant over i**. When \\(\\text{I}^{\\text{A}}\\) and \\(\\text{I}^{\\text{B}}\\) are together, **both express** (co-dominance): blood group **AB**.\n" +
        "- Three alleles give **six genotypes** and **four phenotypes** (A, B, AB, O).\n" +
        "- **Multiple alleles**: more than two alleles govern the same character. Since a person carries only two, multiple alleles are found only in **population studies**.",
      table: {
        columns: ["Genotype", "Blood group"],
        rows: [
          { cells: ["\\(\\text{I}^{\\text{A}}\\text{I}^{\\text{A}}\\), \\(\\text{I}^{\\text{A}}\\text{i}\\)", "A"] },
          { cells: ["\\(\\text{I}^{\\text{B}}\\text{I}^{\\text{B}}\\), \\(\\text{I}^{\\text{B}}\\text{i}\\)", "B"] },
          {
            cells: ["\\(\\text{I}^{\\text{A}}\\text{I}^{\\text{B}}\\)", "AB (co-dominance)"],
          },
          {
            cells: ["ii", "O"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Both parents have blood group AB. Which blood groups can their children have, and in what proportion?",
        steps: [
          "Each AB parent passes on either the A allele or the B allele, half the time each.",
          "So one quarter of the children get two A alleles (group A), half get one A and one B (group AB), and one quarter get two B alleles (group B).",
        ],
        answer: "A, AB and B in the ratio 1 : 2 : 1",
      },
      practiceSet: [
        { prompt: "How many genotypes and phenotypes does the ABO system have?", answer: "Six genotypes, four phenotypes" },
        { prompt: "What does allele i produce on the RBC surface?", answer: "No sugar" },
        { prompt: "Why can multiple alleles be found only in population studies?", answer: "An individual carries only two alleles of a gene" },
      ],
      pyqExampleId: "5b4bba54-5bbf-46bf-a477-7cd34c3e1a9d",
      traps: [
        {
          title: "One gene, three alleles",
          body: "ABO is controlled by ONE gene, I, with three alleles. \"More than two genes govern the character\" is false; that would be polygenic inheritance.",
        },
        {
          title: "Co-dominance is only the AB part",
          body: "\\(\\text{I}^{\\text{A}}\\) and \\(\\text{I}^{\\text{B}}\\) are co-dominant with each other, but each is completely dominant over i. Groups A and B with i show plain dominance.",
        },
        {
          title: "Both expressed, not in between",
          body: "Blood group AB shows both sugars, A and B: co-dominance. A single in-between colour, as in pink snapdragon, is incomplete dominance.",
        },
      ],
    },
  ],
};
