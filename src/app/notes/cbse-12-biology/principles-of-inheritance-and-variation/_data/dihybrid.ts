import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_PI_DIHYBRID_NOTE: SubtopicNote = {
  subtopicName: "Inheritance of Two Genes",
  title: "Inheritance of Two Genes: Dihybrid Cross and Independent Assortment",
  oneLineDefinition:
    "Mendel's dihybrid cross with its 9:3:3:1 ratio, the law of independent assortment, the four kinds of gametes of a dihybrid, and finding an unknown genotype by selfing or by a cross with the double recessive.",
  whyItMatters:
    "18 questions, and fourteen of them come from board papers in 2023, 2024, 2025 and 2026. Most are long answers that ask you to work a dihybrid cross up to the F2 with a Punnett square, state the law of independent assortment, or find the genotype of a plant showing two dominant traits. The MCQs ask how many F2 plants of a given kind to expect, and how many kinds of gametes a heterozygote makes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbpi-dihybrid",
      name: "The dihybrid cross and the law of independent assortment",
      intuition:
        "Follow two characters at once, seed colour and seed shape. Each behaves exactly as in a monohybrid cross, 3 to 1, and neither cares what the other does. Multiply the two 3 : 1 ratios and you get 9 : 3 : 3 : 1.",
      definition:
        "- Mendel crossed pea plants with **round, yellow** seeds (**RRYY**) and **wrinkled, green** seeds (**rryy**). The \\(\\text{F}_1\\) was **RrYy**, round and yellow: round is dominant over wrinkled and yellow over green.\n" +
        "- In the \\(\\text{F}_2\\), each character still segregated **3 : 1**, as in a monohybrid cross.\n" +
        "- Together the phenotypes were **9 round yellow : 3 wrinkled yellow : 3 round green : 1 wrinkled green**: (3 round : 1 wrinkled) \\(\\times\\) (3 yellow : 1 green).\n" +
        "- The F₂ has **4 phenotypes** and **9 genotypes** (3 × 3).\n" +
        "- **Law of Independent Assortment**: when two pairs of traits are combined in a hybrid, **segregation of one pair of characters is independent of the other pair**.\n" +
        "- So the \\(\\text{F}_1\\) RrYy makes **four kinds of gametes, RY, Ry, rY and ry, each 1/4**, and the Punnett square has 16 boxes.",
      table: {
        columns: ["Phenotype in the F₂", "Share of 16"],
        rows: [
          {
            cells: ["Round, yellow", "9"],
            pyqExampleId: "ac06924b-1a08-43ba-9faa-2e6fb93cefdd",
            noteAmber: "Board 2023 asked you to describe Mendel's dihybrid cross for seed shape and colour up to the F2.",
          },
          { cells: ["Wrinkled, yellow", "3"] },
          { cells: ["Round, green", "3"] },
          {
            cells: ["Wrinkled, green", "1"],
            pyqExampleId: "4f32ea2b-9f6d-43a6-bb99-ae93f0e9ce5b",
            noteAmber: "Board 2024 asked you to state the law of independent assortment and explain it with a cross.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A tall plant with violet flowers (TTVV) is crossed with a dwarf plant with white flowers (ttvv), and the F1 is selfed. What fraction of the F2 is tall with white flowers?",
        steps: [
          "Each character segregates independently: tall 3/4, white 1/4.",
          "Multiply: 3/4 \\(\\times\\) 1/4 = 3/16.",
        ],
        answer: "3/16",
      },
      practiceSet: [
        { prompt: "State the law of independent assortment.", answer: "When two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair" },
        { prompt: "What are the four kinds of gametes of an RrYy plant?", answer: "RY, Ry, rY and ry, each one-quarter" },
        { prompt: "Differentiate a monohybrid from a dihybrid cross.", answer: "A monohybrid cross follows one character (one gene); a dihybrid cross follows two characters at once" },
      ],
      pyqExampleId: "32db4bd7-a487-4d60-87fc-44fd1429832f",
      traps: [
        {
          title: "Parental and recombinant types",
          body: "In the RRYY \\(\\times\\) rryy cross, round yellow (9) and wrinkled green (1) are the parental types; wrinkled yellow and round green (3 each) are the new combinations.",
        },
        {
          title: "Check the parents before writing 9 : 3 : 3 : 1",
          body: "The 9 : 3 : 3 : 1 ratio comes only from selfing a double heterozygote. Read the parents' genotypes in the question first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbpi-gametes",
      name: "Gamete types and finding an unknown genotype",
      intuition:
        "Every heterozygous gene pair doubles the kinds of gametes, because each gamete gets one of two alleles and the pairs assort independently. To find what a plant with two dominant traits carries, look at the offspring: a recessive form appearing for a character means that pair was heterozygous.",
      definition:
        "- Each **heterozygous** gene pair, assorting independently, doubles the kinds of gametes: a plant heterozygous for **n** loci makes \\(2^n\\) kinds of gametes. A homozygous pair adds nothing.\n" +
        "- To find the genotype of a plant showing two dominant traits, cross it with the **double recessive** (a dihybrid test cross), or **self** it, and read the offspring:\n" +
        "- All offspring dominant for a character: the plant is **homozygous** for that pair.\n" +
        "- The recessive form appearing for a character: the plant is **heterozygous** for that pair.\n" +
        "- A double heterozygote (RrYy) crossed with the double recessive (rryy) gives four genotypes and four phenotypes, each in a **1 : 1 : 1 : 1** ratio.",
      table: {
        columns: ["Genotype", "Kinds of gametes"],
        rows: [
          { cells: ["RRYY", "1 (RY)"] },
          { cells: ["RrYY", "2 (RY, rY)"] },
          {
            cells: ["RrYy", "4 (RY, Ry, rY, ry)"],
            pyqExampleId: "7baede7c-3341-4f06-bf88-937a5fc8ab7b",
            noteAmber: "Board 2025 MCQ: what happens when YyRr is back crossed with the double recessive parent.",
          },
          {
            cells: ["Heterozygous for 4 loci", "\\(2^4\\) = 16"],
            pyqExampleId: "36f5c347-6136-4a3e-9cf0-8476a4fc4bdd",
            noteAmber: "An NCERT exercise asks how many kinds of gametes this organism makes.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A pea plant with violet axial flowers is selfed. Its offspring include white flowers but no terminal flowers. What is its genotype for the two characters?",
        steps: [
          "White offspring appeared, so the plant carried the recessive colour allele: Vv.",
          "No terminal flowers appeared, so it carried no recessive position allele: AA.",
        ],
        answer: "VvAA",
      },
      practiceSet: [
        { prompt: "A round, green-seeded pea plant of genotype Rryy is crossed with a wrinkled, green-seeded plant (rryy). Which phenotypes appear, and in what ratio?", answer: "Round green and wrinkled green, 1 : 1" },
        { prompt: "What ratio does a dihybrid test cross give when the plant is heterozygous for both genes?", answer: "1 : 1 : 1 : 1" },
      ],
      pyqExampleId: "448abde1-404d-4ece-8645-2b7d7b7d3f3f",
      traps: [
        {
          title: "Count only the heterozygous pairs",
          body: "Kinds of gametes = \\(2^n\\), where n is the number of HETEROZYGOUS pairs. A homozygous pair does not add any kind.",
        },
        {
          title: "Read each character separately",
          body: "When finding a genotype from offspring, decide each gene pair on its own: one pair can be homozygous while the other is heterozygous.",
        },
      ],
    },
  ],
};
