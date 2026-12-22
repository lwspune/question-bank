import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_PI_ONEGENE_NOTE: SubtopicNote = {
  subtopicName: "Inheritance of One Gene",
  title: "One Gene: Monohybrid Ratios, Incomplete Dominance, Co-dominance and ABO",
  oneLineDefinition:
    "The 3 : 1 and 1 : 2 : 1 ratios of a monohybrid cross, the test cross, the pink snapdragon of incomplete dominance, co-dominance, and the three alleles behind the ABO blood groups.",
  whyItMatters:
    "5 questions from 2024 to 2026, three of them MCQs. In 2024 Bihar Board asked for a definition of incomplete dominance, the pink snapdragon MCQ and the blood groups of children of an AB mother and an O father; 2025 asked the F₂ ratio under co-dominance, and 2026 the genotype of an AB person.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhbpi-monocross",
      name: "The monohybrid cross and the test cross",
      intuition:
        "Each parent hands one of its two alleles to a child, chosen at random. Selfing a hybrid is like two people each tossing a coin: both tails (two recessive alleles) comes up about one time in four. That is where the quarter of recessive plants comes from.",
      definition:
        "- A **monohybrid cross** follows one character. True-breeding yellow-seeded (YY) \\(\\times\\) green-seeded (yy) gives an \\(\\text{F}_1\\) that is all **Yy, yellow**.\n" +
        "- Selfing the \\(\\text{F}_1\\) gives the \\(\\text{F}_2\\): **phenotypes 3 yellow : 1 green**, **genotypes 1 YY : 2 Yy : 1 yy**.\n" +
        "- The two alleles of a gene are written with one letter: capital for the dominant, small for the recessive. YY and yy are **homozygous**; Yy is **heterozygous**.\n" +
        "- The **Punnett square**, drawn up by Reginald C. Punnett, lists the gametes of each parent on two sides and fills in every possible zygote.\n" +
        "- A **test cross** crosses a plant showing the dominant form with the **recessive homozygote**. All dominant offspring means the plant was **homozygous**; a **1 : 1** split means it was **heterozygous**.\n" +
        "- A **back cross** is a cross of the \\(\\text{F}_1\\) with either parent; the test cross is the back cross with the recessive parent.",
      formula: {
        label: "Selfing a monohybrid",
        latex: "\\text{Yy} \\times \\text{Yy} \\rightarrow 1\\ \\text{YY} : 2\\ \\text{Yy} : 1\\ \\text{yy}",
        symbols: [
          { symbol: "\\(\\text{Y}\\)", meaning: "dominant allele (yellow seed)" },
          { symbol: "\\(\\text{y}\\)", meaning: "recessive allele (green seed)" },
        ],
      },
      authoredExample: {
        prompt: "The hybrid from a true-breeding yellow-seeded and green-seeded cross is selfed and gives 640 seeds. How many seeds are expected to be green, and how many of the yellow seeds are true-breeding?",
        steps: [
          "The hybrid is Yy, so the cross is Yy \\(\\times\\) Yy.",
          "Expected genotypes: \\(\\frac{1}{4}\\) YY, \\(\\frac{1}{2}\\) Yy, \\(\\frac{1}{4}\\) yy.",
          "Green seeds (yy): \\(\\frac{1}{4} \\times 640 = 160\\).",
          "Yellow seeds: \\(640 - 160 = 480\\); of these the true-breeding YY are \\(\\frac{1}{4} \\times 640 = 160\\).",
        ],
        answer: "160 green seeds; 160 of the 480 yellow seeds are true-breeding (YY)",
      },
      selfCheckExample: {
        prompt: "A round-seeded pea plant is crossed with a wrinkled-seeded plant. The offspring are 52 round and 49 wrinkled. What was the genotype of the round parent?",
        steps: [
          "The wrinkled parent is rr and gives only r.",
          "Wrinkled offspring (rr) appeared, so the round parent also gave r: it carried both R and r.",
          "52 : 49 is close to 1 : 1, the ratio of a heterozygote in a test cross.",
        ],
        answer: "Rr (heterozygous)",
      },
      practiceSet: [
        { prompt: "Give the phenotypic and genotypic ratios of a monohybrid F₂ with complete dominance.", answer: "Phenotypic 3 : 1; genotypic 1 : 2 : 1" },
        { prompt: "With which plant is a dominant-looking plant crossed in a test cross?", answer: "The homozygous recessive plant" },
        { prompt: "What is a back cross?", answer: "A cross of the F₁ hybrid with either of its parents" },
      ],
      traps: [
        {
          title: "3 : 1 is the look, 1 : 2 : 1 the genes",
          body: "Three-quarters of the \\(\\text{F}_2\\) look dominant, but only a quarter are homozygous dominant. Name which ratio you are writing.",
        },
        {
          title: "Test cross uses the recessive parent",
          body: "Selfing also reveals a genotype, but it is not a test cross. A test cross always uses the homozygous recessive.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-intermediate",
      name: "Incomplete dominance",
      intuition:
        "In snapdragon a single red allele is not enough to make a fully red flower. So a plant with one red and one white allele is pink. The colours are not mixed for good: two pink plants can still give pure red and pure white children.",
      definition:
        "- In **incomplete dominance** the heterozygote looks like **neither parent**; its phenotype lies **in between** the two.\n" +
        "- Example from NCERT: flower colour of the **dog flower (snapdragon, Antirrhinum)**. True-breeding red (RR) \\(\\times\\) true-breeding white (rr) gives an \\(\\text{F}_1\\) of **pink (Rr)**.\n" +
        "- Selfing the pink \\(\\text{F}_1\\) gives **1 red : 2 pink : 1 white**. The genotypic ratio (1 RR : 2 Rr : 1 rr) is the same, because every genotype has its own colour.\n" +
        "- This is **not blending**: pure red and pure white come back in the \\(\\text{F}_2\\).\n" +
        "- Dominance depends on the phenotype looked at. In pea, gene B controls starch synthesis: BB seeds have large starch grains and bb small ones. Bb seeds are round like BB, so B looks dominant for seed shape, but their starch grains are of **intermediate size**: for grain size the alleles show incomplete dominance.",
      table: {
        columns: ["Point", "Complete dominance (pea seed colour)", "Incomplete dominance (snapdragon flower)"],
        rows: [
          { cells: ["Heterozygote looks", "Like the dominant parent (yellow)", "In between the parents (pink)"] },
          { cells: ["\\(\\text{F}_2\\) phenotypes", "3 yellow : 1 green", "1 red : 2 pink : 1 white"] },
          { cells: ["\\(\\text{F}_2\\) genotypes", "1 : 2 : 1", "1 : 2 : 1"] },
          { cells: ["Genotype read from colour", "Only for the recessive form", "For all three forms"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pink snapdragon is crossed with a white snapdragon. Which flower colours appear among the offspring, and in what ratio?",
        steps: [
          "Pink is Rr and white is rr.",
          "Rr gives R or r; rr gives only r. Offspring: Rr and rr in equal numbers.",
        ],
        answer: "1 pink : 1 white (no red)",
      },
      practiceSet: [
        { prompt: "Two pink snapdragons give 120 seedlings. How many are expected to have red flowers?", answer: "\\(\\frac{1}{4} \\times 120 = 30\\)" },
        { prompt: "Why is incomplete dominance not a case of blending?", answer: "The parental red and white forms reappear unchanged in the F₂" },
        { prompt: "In pea, which phenotype of gene B shows incomplete dominance?", answer: "The size of the starch grains (intermediate in Bb seeds)" },
      ],
      pyqExampleId: "d72e498f-7021-464a-8547-6a6959c7b226",
      traps: [
        {
          title: "The F₂ ratio is 1 : 2 : 1, not 3 : 1",
          body: "With incomplete dominance the heterozygote has its own colour, so there are three phenotypes. Writing 3 : 1 here loses the mark.",
        },
        {
          title: "Define, then show the cross",
          body: "A 2-mark answer needs the definition AND the snapdragon cross with genotypes (RR \\(\\times\\) rr gives Rr, pink). A definition alone earns half.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-bothshow",
      name: "Co-dominance",
      intuition:
        "In incomplete dominance the two alleles meet halfway. In co-dominance neither gives way: both make their product in full, side by side. A person with one A allele and one B allele carries both A and B sugars on every red blood cell.",
      definition:
        "- In **co-dominance** the \\(\\text{F}_1\\) **resembles both parents**: both alleles are expressed fully in the heterozygote.\n" +
        "- NCERT's example is the **ABO blood groups**. Alleles \\(I^A\\) and \\(I^B\\) each make a slightly different sugar on the red blood cell surface; in \\(I^AI^B\\) both sugars are present, giving **blood group AB**.\n" +
        "- Cross \\(I^AI^A\\) (group A) \\(\\times\\) \\(I^BI^B\\) (group B): the \\(\\text{F}_1\\) is all \\(I^AI^B\\) (AB). Inter-crossing the \\(\\text{F}_1\\) gives **1 A : 2 AB : 1 B**, a phenotypic ratio equal to the genotypic one.\n" +
        "- Incomplete dominance and co-dominance both give 1 : 2 : 1 in the \\(\\text{F}_2\\); they differ in what the heterozygote looks like.",
      table: {
        columns: ["Point", "Incomplete dominance", "Co-dominance"],
        rows: [
          { cells: ["Heterozygote", "In between the parents", "Shows both parental traits"] },
          { cells: ["Example", "Pink snapdragon (Rr)", "Blood group AB (\\(I^AI^B\\))"] },
          { cells: ["\\(\\text{F}_2\\) phenotypic ratio", "1 : 2 : 1", "1 : 2 : 1"] },
          { cells: ["Parental forms in the \\(\\text{F}_2\\)", "Red and white return unchanged", "Groups A and B return unchanged"] },
        ],
      },
      selfCheckExample: {
        prompt: "A man of genotype \\(I^AI^A\\) and a woman of genotype \\(I^BI^B\\) have children. What blood group will every child have, and why is this co-dominance?",
        steps: [
          "The man gives only \\(I^A\\); the woman gives only \\(I^B\\).",
          "Every child is \\(I^AI^B\\); both alleles make their own sugar.",
        ],
        answer: "All children are group AB, because both A and B sugars are expressed together",
      },
      practiceSet: [
        { prompt: "In co-dominance, does the heterozygote look like one parent, neither parent, or both parents?", answer: "Both parents" },
        { prompt: "Name one example of co-dominance in humans.", answer: "Blood group AB (alleles \\(I^A\\) and \\(I^B\\))" },
      ],
      pyqExampleId: "2c23df3b-5a95-4f1e-b724-c26706f319b9",
      traps: [
        {
          title: "Same ratio, different reason",
          body: "Co-dominance and incomplete dominance both give three phenotypes in the \\(\\text{F}_2\\). Tell them apart by the heterozygote: in between, or both traits at once.",
        },
        {
          title: "Pink is not co-dominance",
          body: "A pink snapdragon shows neither red nor white in full, so it is incomplete dominance. Co-dominance would need red and white both visible.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-bloodgroups",
      name: "Multiple alleles and the ABO blood groups",
      intuition:
        "The blood group gene comes in three versions, but each person has room for only two. Which two you carry decides which sugars sit on your red cells. Because the i allele makes no sugar, it stays hidden next to either of the others.",
      definition:
        "- ABO blood groups are controlled by the gene **I**, which has **three alleles**: \\(I^A\\), \\(I^B\\) and \\(i\\).\n" +
        "- \\(I^A\\) and \\(I^B\\) each make a sugar; \\(i\\) makes **no sugar**. So \\(I^A\\) and \\(I^B\\) are **completely dominant over \\(i\\)**, and **co-dominant** with each other.\n" +
        "- Three alleles give **six genotypes** and **four phenotypes** (A, B, AB, O).\n" +
        "- A gene with more than two alleles shows **multiple alleles**. Since one person carries only two alleles, multiple alleles are found only by **studying a population**.",
      table: {
        columns: ["Blood group", "Genotypes", "Sugar on the red blood cell"],
        rows: [
          { cells: ["A", "\\(I^AI^A\\) or \\(I^Ai\\)", "A sugar"] },
          { cells: ["B", "\\(I^BI^B\\) or \\(I^Bi\\)", "B sugar"] },
          { cells: ["AB", "\\(I^AI^B\\)", "Both A and B sugars"] },
          { cells: ["O", "\\(ii\\)", "No sugar"] },
        ],
      },
      selfCheckExample: {
        prompt: "A father of genotype \\(I^Ai\\) and a mother of genotype \\(I^Bi\\) have children. Which blood groups can the children have, and with what chance each?",
        steps: [
          "Father gives \\(I^A\\) or \\(i\\); mother gives \\(I^B\\) or \\(i\\).",
          "Four equally likely children: \\(I^AI^B\\) (AB), \\(I^Ai\\) (A), \\(I^Bi\\) (B), \\(ii\\) (O).",
        ],
        answer: "All four groups, A, B, AB and O, each with a chance of one in four",
      },
      practiceSet: [
        { prompt: "How many genotypes and how many phenotypes does the ABO system have?", answer: "Six genotypes and four phenotypes" },
        { prompt: "Why are multiple alleles seen only in population studies?", answer: "Each individual carries only two alleles of a gene" },
        { prompt: "A child has blood group O. Can one of the parents be group AB?", answer: "No. An AB parent passes on \\(I^A\\) or \\(I^B\\), never \\(i\\), and a group O child is \\(ii\\)" },
      ],
      pyqExampleId: "99e538c5-9847-4166-819c-863897a3c42e",
      traps: [
        {
          title: "An O parent always gives i",
          body: "A group O parent is \\(ii\\), so every child gets \\(i\\) from that side. With an AB partner, the children are A (\\(I^Ai\\)) or B (\\(I^Bi\\)), never AB or O.",
        },
        {
          title: "Multiple alleles is not polygenic",
          body: "Multiple alleles means one gene with three or more forms (ABO). Polygenic means several genes acting on one trait (skin colour).",
        },
        {
          title: "Group A is two genotypes",
          body: "A person of group A may be \\(I^AI^A\\) or \\(I^Ai\\). Write both when asked for the possible genotypes.",
        },
      ],
    },
  ],
};
