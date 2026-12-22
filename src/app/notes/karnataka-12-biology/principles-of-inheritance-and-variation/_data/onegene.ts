import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_PI_ONEGENE_NOTE: SubtopicNote = {
  subtopicName: "Inheritance of One Gene",
  title: "Inheritance of One Gene: Monohybrid Cross, Incomplete Dominance and Co-dominance",
  oneLineDefinition:
    "How one gene passes from parents to the F₁ and F₂: the pea monohybrid cross with its 3 : 1 and 1 : 2 : 1 ratios, the pink snapdragon of incomplete dominance, and the AB blood group of co-dominance.",
  whyItMatters:
    "5 questions, all from Karnataka II PUC board papers, and four of them are 5-mark long answers. Incomplete dominance in snapdragon was asked as a schematic cross in 2024, 2025 and the 2026 Exam 1; the tall and dwarf pea cross came in the 2026 Exam 2, with a 2-mark difference between incomplete dominance and co-dominance in the same paper.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kabpi-tall-dwarf",
      name: "The monohybrid cross and its schematic answer",
      intuition:
        "A pea plant holds two copies of the gene for a trait, but each pollen grain or egg carries only one. Cross two pure plants and every hybrid gets one copy from each side, so only the dominant form shows. Let the hybrids self, and the hidden recessive copy can meet another one: a quarter of the next generation shows it again.",
      definition:
        "- A **monohybrid cross** follows **one pair of contrasting traits**, for example tall and dwarf stem.\n" +
        "- Mendel's **factors** are now called **genes**; the two forms of one gene are **alleles**. Write them with one letter: capital for dominant (T), small for recessive (t).\n" +
        "- TT and tt are **homozygous** (true-breeding); Tt is **heterozygous**. The letters are the **genotype**; what the plant looks like is the **phenotype**.\n" +
        "- **Law of Dominance**: factors occur in pairs, and in a dissimilar pair one member (dominant) masks the other (recessive). It explains why the \\(\\text{F}_1\\) shows one parent's trait and the \\(\\text{F}_2\\) shows both.\n" +
        "- **Law of Segregation**: the alleles do not blend; they separate at gamete formation, so each gamete gets only one of the two. A homozygote makes one kind of gamete, a heterozygote two kinds in equal numbers.\n" +
        "- The schematic answer the board wants, one line each: **Parents**, **Gametes**, **\\(\\text{F}_1\\)**, **\\(\\text{F}_1\\) selfed**, the **Punnett square** for \\(\\text{F}_2\\), then the **phenotypic** and **genotypic ratios**.",
      formula: {
        label: "Monohybrid F₂ ratios (complete dominance)",
        latex: "\\text{Phenotype } 3 : 1, \\qquad \\text{Genotype } 1 : 2 : 1",
        symbols: [
          { symbol: "\\(3 : 1\\)", meaning: "dominant-looking plants to recessive-looking plants" },
          { symbol: "\\(1 : 2 : 1\\)", meaning: "homozygous dominant : heterozygous : homozygous recessive" },
        ],
      },
      authoredExample: {
        prompt: "In pea, green pod colour (G) is dominant over yellow pod colour (g). Show schematically the cross between a pure green-podded plant and a pure yellow-podded plant up to the F₂, with both ratios.",
        steps: [
          "Parents: green GG \\(\\times\\) yellow gg.",
          "Gametes: GG gives only G; gg gives only g.",
          "\\(\\text{F}_1\\): all Gg, every plant with green pods.",
          "\\(\\text{F}_1\\) selfed: Gg \\(\\times\\) Gg, each parent giving G and g in equal numbers.",
          "Punnett square: G with G gives GG (green); G with g gives Gg (green), twice; g with g gives gg (yellow).",
          "Phenotypic ratio: 3 green : 1 yellow. Genotypic ratio: 1 GG : 2 Gg : 1 gg.",
        ],
        answer: "\\(\\text{F}_1\\) all Gg green; \\(\\text{F}_2\\) 3 green : 1 yellow, genotypes 1 GG : 2 Gg : 1 gg",
      },
      selfCheckExample: {
        prompt: "A Gg pea plant with green pods is selfed and gives 800 seedlings. How many are expected to have yellow pods, and how many are expected to be pure-breeding green (GG)?",
        steps: [
          "Gg \\(\\times\\) Gg gives 1 GG : 2 Gg : 1 gg.",
          "Yellow pods need gg, one quarter: \\(800 \\div 4 = 200\\).",
          "GG is also one quarter: 200.",
        ],
        answer: "200 yellow-podded and 200 pure green (GG) plants",
      },
      practiceSet: [
        { prompt: "State the law of segregation in one line.", answer: "The two alleles of a pair separate at gamete formation, so each gamete receives only one of them" },
        { prompt: "Which of TT, Tt and tt is heterozygous?", answer: "Tt" },
        { prompt: "How many kinds of gametes does a homozygous plant make?", answer: "One kind" },
      ],
      pyqExampleId: "2d7b34ac-9f5f-4a90-a428-5ff8cb9652f3",
      traps: [
        {
          title: "Two ratios, both asked",
          body: "A schematic answer that ends with only 3 : 1 loses a mark. Write the phenotypic ratio 3 : 1 and the genotypic ratio 1 : 2 : 1 on separate lines.",
        },
        {
          title: "Gametes carry one letter",
          body: "Writing the gametes of a Tt plant as Tt is wrong. A gamete has one allele: write T and t.",
        },
        {
          title: "Looking tall is not being TT",
          body: "Three quarters of the \\(\\text{F}_2\\) look like the dominant parent, but only one quarter is homozygous dominant. Half are heterozygous.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kabpi-snapdragon",
      name: "Incomplete dominance in the dog flower",
      intuition:
        "In snapdragon one copy of the red allele is not enough to make a fully red flower; it makes a lighter, pink one. So the hybrid looks like neither parent. Because each genotype now has its own colour, you can read the genotype straight off the flower.",
      definition:
        "- **Incomplete dominance**: neither allele is completely dominant, so the \\(\\text{F}_1\\) has a phenotype **in between** the two parents and resembles neither.\n" +
        "- NCERT's example is flower colour in the **dog flower (snapdragon, Antirrhinum sp.)**: true-breeding red (RR) \\(\\times\\) true-breeding white (rr) gives a **pink** \\(\\text{F}_1\\) (Rr).\n" +
        "- Selfing the pink \\(\\text{F}_1\\) gives **1 red (RR) : 2 pink (Rr) : 1 white (rr)**. The genotypic ratio is the usual 1 : 2 : 1, and the **phenotypic ratio is the same**, no longer 3 : 1.\n" +
        "- **Why it happens**: an allele that makes a less efficient, non-functional or no enzyme changes the trait. A recessive trait is usually seen because the modified allele makes a non-functional enzyme or none at all.\n" +
        "- **Dominance depends on the trait you look at**: one gene (B, b) controls starch synthesis in pea. BB seeds are round, bb wrinkled and Bb round, so B looks dominant for seed shape. But Bb seeds have starch grains of **intermediate size**, so for grain size the same alleles show incomplete dominance.",
      formula: {
        label: "Incomplete dominance F₂",
        latex: "\\text{Phenotype} = \\text{Genotype} = 1 : 2 : 1",
        symbols: [
          { symbol: "\\(1 : 2 : 1\\)", meaning: "red RR : pink Rr : white rr in snapdragon" },
        ],
      },
      authoredExample: {
        prompt: "In pea, the starch gene B gives large starch grains in BB, small grains in bb and intermediate grains in Bb. A Bb plant is selfed. Give the ratio of seed shape and the ratio of starch grain size in the offspring.",
        steps: [
          "Bb \\(\\times\\) Bb gives 1 BB : 2 Bb : 1 bb.",
          "Seed shape: BB and Bb are round, bb is wrinkled, so 3 round : 1 wrinkled (B behaves as dominant).",
          "Grain size: BB large, Bb intermediate, bb small, so 1 large : 2 intermediate : 1 small (incomplete dominance).",
        ],
        answer: "Seed shape 3 round : 1 wrinkled; grain size 1 large : 2 intermediate : 1 small",
      },
      selfCheckExample: {
        prompt: "A pink snapdragon is crossed with a white snapdragon and gives 240 seedlings. How many are expected to have pink flowers, and how many white?",
        steps: [
          "Pink is Rr and white is rr.",
          "Rr gives R and r; rr gives only r. The offspring are 1 Rr : 1 rr.",
          "Half pink: \\(240 \\div 2 = 120\\); half white: 120.",
        ],
        answer: "120 pink and 120 white; no red flowers",
      },
      practiceSet: [
        { prompt: "What colour is an Rr snapdragon flower?", answer: "Pink" },
        { prompt: "Give the scientific name of the dog flower.", answer: "Antirrhinum sp. (snapdragon)" },
        { prompt: "Is dominance a fixed property of a gene?", answer: "No. It depends on the gene product and on which phenotype is examined" },
      ],
      pyqExampleId: "8224a697-0bad-4f19-88ea-a6c4ddcf5ccc",
      traps: [
        {
          title: "Pink is not a blend that stays mixed",
          body: "The red and white alleles do not blend in the pink hybrid. Selfing it brings back pure red and pure white flowers, so the alleles stayed separate.",
        },
        {
          title: "The genotypic ratio does not change",
          body: "Only the phenotypic ratio moves from 3 : 1 to 1 : 2 : 1. The genotypic ratio is 1 : 2 : 1 in both complete and incomplete dominance.",
        },
        {
          title: "A 5-mark cross needs the whole scheme",
          body: "Name the plant, define the term, then write parents, gametes, \\(\\text{F}_1\\), \\(\\text{F}_1\\) selfed, the checkerboard and both ratios. A bare ratio earns little of the 5 marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabpi-codominant",
      name: "Co-dominance and multiple alleles in ABO blood groups",
      intuition:
        "In co-dominance both alleles show up side by side instead of mixing. A person with the alleles for A sugar and for B sugar puts both sugars on the red blood cells, so the blood group is AB, a trait of both parents at once.",
      definition:
        "- **Co-dominance**: the \\(\\text{F}_1\\) **resembles both parents**; both alleles express together.\n" +
        "- ABO blood groups are controlled by the **gene I**, which decides the sugar polymer on the red blood cell membrane. It has **three alleles**: \\(\\text{I}^{\\text{A}}\\), \\(\\text{I}^{\\text{B}}\\) and i.\n" +
        "- \\(\\text{I}^{\\text{A}}\\) and \\(\\text{I}^{\\text{B}}\\) make slightly different sugars; **i makes no sugar**. Both \\(\\text{I}^{\\text{A}}\\) and \\(\\text{I}^{\\text{B}}\\) are **completely dominant over i**.\n" +
        "- \\(\\text{I}^{\\text{A}}\\text{I}^{\\text{B}}\\) cells carry **both A and B sugars**: that is co-dominance, giving blood group **AB**.\n" +
        "- Three alleles give **six genotypes** and **four blood groups** (A, B, AB, O).\n" +
        "- ABO is also an example of **multiple alleles**: more than two alleles for one character. One person carries only two, so multiple alleles are found only in **population studies**.",
      table: {
        columns: ["Point", "Incomplete dominance", "Co-dominance"],
        rows: [
          { cells: ["What the hybrid shows", "A trait in between the two parents", "The traits of both parents together"] },
          { cells: ["Does the hybrid resemble a parent?", "Neither parent", "Both parents"] },
          { cells: ["NCERT example", "Snapdragon flower colour", "ABO blood groups"] },
          { cells: ["The hybrid", "Rr, pink", "\\(\\text{I}^{\\text{A}}\\text{I}^{\\text{B}}\\), blood group AB"] },
          { cells: ["F₂ phenotypic ratio", "1 : 2 : 1", "1 : 2 : 1 (A : AB : B from two AB parents)"] },
        ],
      },
      selfCheckExample: {
        prompt: "A man of blood group A with genotype \\(\\text{I}^{\\text{A}}\\)i marries a woman of blood group B with genotype \\(\\text{I}^{\\text{B}}\\)i. Which blood groups can their children have, and in what ratio?",
        steps: [
          "The man's gametes: \\(\\text{I}^{\\text{A}}\\) and i. The woman's gametes: \\(\\text{I}^{\\text{B}}\\) and i.",
          "The four combinations: \\(\\text{I}^{\\text{A}}\\text{I}^{\\text{B}}\\) (AB), \\(\\text{I}^{\\text{A}}\\)i (A), \\(\\text{I}^{\\text{B}}\\)i (B), ii (O).",
        ],
        answer: "AB, A, B and O, each with a chance of one in four",
      },
      practiceSet: [
        { prompt: "Which allele of gene I makes no sugar?", answer: "i" },
        { prompt: "How many genotypes are possible for the ABO blood groups?", answer: "Six" },
        { prompt: "What is the genotype of a person with blood group O?", answer: "ii" },
      ],
      pyqExampleId: "9f463927-8c2a-4714-b07e-08cb356b7a4b",
      traps: [
        {
          title: "Co-dominance is not incomplete dominance",
          body: "Blood group AB is not a group halfway between A and B. Both sugars are present in full, so it is co-dominance.",
        },
        {
          title: "A 2-mark difference needs both sides",
          body: "Write each point for incomplete dominance and for co-dominance, with an example of each. One side alone, or one example alone, earns one mark.",
        },
        {
          title: "Multiple alleles need a population",
          body: "One person has only two of the three ABO alleles. Three alleles of one gene are seen only when a population is studied.",
        },
      ],
    },
  ],
};
