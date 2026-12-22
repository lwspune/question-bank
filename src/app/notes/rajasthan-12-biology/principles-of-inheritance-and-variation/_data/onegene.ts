import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_PI_ONEGENE_NOTE: SubtopicNote = {
  subtopicName: "Inheritance of One Gene",
  title: "Inheritance of One Gene: Ratios, Dominance, Incomplete Dominance and Co-dominance",
  oneLineDefinition:
    "Crossing plants that differ in one character, the 3 : 1 look and 1 : 2 : 1 make-up of the second generation, Mendel's first two laws, what makes an allele recessive, incomplete dominance in snapdragon, and co-dominance in the ABO blood groups.",
  whyItMatters:
    "This page has 4 questions, one in each Rajasthan Board paper of 2020, 2023, 2025 and 2026. The 2020 paper asked co-dominance with an example and 2023 asked incomplete dominance with an example; 2025 asked the ratio of pure tall, hybrid tall and dwarf plants in the second generation, and 2026 asked which colours a colour-blind person cannot tell apart.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjbpi-monohybrid",
      name: "The monohybrid cross and the laws of dominance and segregation",
      intuition:
        "A pea plant holds two copies of each gene but packs only one into each pollen grain or egg. Cross a pure tall with a dwarf and every hybrid looks tall, because one tall copy is enough. Self the hybrids and the gametes meet at random, so a dwarf copy meets another dwarf copy in one case out of four.",
      definition:
        "- **Law of Dominance:** characters are controlled by discrete units called factors; factors occur in pairs; in a dissimilar pair, one factor (dominant) masks the other (recessive).\n" +
        "- **Law of Segregation:** the two alleles of a pair do not blend; they separate when gametes form, so each gamete carries only one. A homozygote (TT or tt) forms one kind of gamete; a heterozygote (Tt) forms two kinds in equal numbers.\n" +
        "- Tall (TT) \\(\\times\\) dwarf (tt) gives an \\(\\text{F}_1\\) that is all Tt and tall. Selfing the \\(\\text{F}_1\\) gives an \\(\\text{F}_2\\) of 1 TT : 2 Tt : 1 tt.\n" +
        "- TT is **pure (homozygous) tall**, Tt is **hybrid (heterozygous) tall**, tt is **dwarf**. The first two look alike, so the phenotypic ratio is 3 tall : 1 dwarf.\n" +
        "- **Test cross:** a dominant-looking plant is crossed with the recessive parent. All dominant offspring means it was homozygous; a 1 : 1 split means it was heterozygous.",
      formula: {
        label: "Monohybrid F₂ ratios",
        latex: "\\(1\\ \\text{TT} : 2\\ \\text{Tt} : 1\\ \\text{tt} \\;\\Rightarrow\\; 3\\ \\text{tall} : 1\\ \\text{dwarf}\\)",
        symbols: [
          { symbol: "\\(\\text{T}\\)", meaning: "the dominant allele for tall stem" },
          { symbol: "\\(\\text{t}\\)", meaning: "the recessive allele for dwarf stem" },
        ],
      },
      authoredExample: {
        prompt: "A pea plant heterozygous for flower position (Aa, axial dominant over terminal) is selfed and 480 seeds are grown. How many plants are expected to have axial flowers, and how many of those will breed true?",
        steps: [
          "Gametes of Aa: A and a, in equal numbers.",
          "Offspring: 1 AA : 2 Aa : 1 aa, so each share is 480 ÷ 4 = 120.",
          "Axial plants = AA + Aa = 120 + 240 = 360; terminal plants = aa = 120.",
          "Only AA breeds true, so 120 of the 360 axial plants are true-breeding.",
        ],
        answer: "360 axial plants, of which 120 (the AA plants) breed true; 120 are terminal",
      },
      selfCheckExample: {
        prompt: "A tall pea plant of unknown genotype is crossed with a dwarf plant and gives 52 tall and 49 dwarf offspring. What was the genotype of the tall parent?",
        steps: [
          "This is a test cross: the dwarf parent can give only t.",
          "52 : 49 is close to 1 : 1, so half the gametes of the tall parent carried t.",
          "A plant giving T and t in equal numbers is heterozygous.",
        ],
        answer: "Tt (heterozygous tall)",
      },
      practiceSet: [
        { prompt: "State the Law of Segregation.", answer: "The two alleles of a pair separate during gamete formation, so each gamete receives only one of them; they do not blend" },
        { prompt: "What are alleles?", answer: "Different forms of the same gene that code for a pair of contrasting traits" },
        { prompt: "In a test cross, with which plant is the test plant crossed?", answer: "With the homozygous recessive parent" },
      ],
      pyqExampleId: "d18b9bb9-4c4b-4d66-ad41-5c2c63184f5e",
      traps: [
        {
          title: "Pure tall and hybrid tall look the same",
          body: "Both TT and Tt are tall. The genotypic ratio keeps them apart (1 : 2 : 1); the phenotypic ratio joins them (3 : 1). Write the one the question asks for.",
        },
        {
          title: "One letter for both alleles",
          body: "Write T for tall and t for dwarf, never T and D. Two different letters hide the fact that they are forms of one gene.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbpi-dominance",
      name: "Why an allele is dominant or recessive, with colour blindness",
      intuition:
        "Think of a gene as a recipe for one enzyme. If one copy of the recipe is spoiled, the good copy can still make enough enzyme, so the plant or person looks normal. The working copy is the dominant one, and the spoiled copy shows only when both copies are spoiled.",
      definition:
        "- Each gene carries the information for one trait, often by making an enzyme. A diploid has two copies, which may differ.\n" +
        "- A changed (modified) allele may make: (i) a normal or less efficient enzyme, (ii) a non-functional enzyme, or (iii) no enzyme at all.\n" +
        "- In case (i) the two alleles are equivalent and give the same trait. In cases (ii) and (iii) the trait depends on the unmodified allele alone: the **unmodified, working allele is dominant** and the **modified allele is generally recessive**.\n" +
        "- **Colour blindness** is a sex-linked recessive disorder. A mutation in certain genes on the **X chromosome** spoils the red or the green cone of the eye, so the person **cannot tell red from green**.\n" +
        "- It affects about **8 per cent of males but only about 0.4 per cent of females**: a male has one X, so one faulty allele shows; a female needs faulty alleles on both X chromosomes.\n" +
        "- A carrier mother sees colours normally, because her normal allele masks the recessive one; each of her sons has a 50 per cent chance of being colour blind.",
      table: {
        columns: ["What the modified allele makes", "Effect on the trait"],
        rows: [
          { cells: ["A normal or less efficient enzyme", "Same trait as the unmodified allele (equivalent alleles)"] },
          { cells: ["A non-functional enzyme", "Trait set by the working allele; the modified allele is recessive"] },
          { cells: ["No enzyme at all", "Trait set by the working allele; the modified allele is recessive"] },
          {
            cells: ["Faulty red or green cone genes on the X chromosome", "Colour blindness: red and green cannot be told apart"],
            noteAmber: "The 2026 paper asked which colours a colour-blind person cannot discriminate.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A woman has one colour-blindness allele on one X chromosome and a normal allele on the other. Why does she see colours normally, and what chance does her son have of being colour blind?",
        steps: [
          "The normal allele works and makes the cone pigment, so it masks the faulty recessive allele.",
          "A son gets his only X from his mother: either the normal X or the faulty X, with equal chance.",
        ],
        answer: "Her normal allele is dominant and masks the faulty one; each son has a 50 per cent chance of being colour blind",
      },
      practiceSet: [
        { prompt: "On which chromosome are the genes for red-green colour blindness found?", answer: "The X chromosome" },
        { prompt: "Why is colour blindness far more common in males than in females?", answer: "A male has only one X, so a single recessive allele shows; a female needs it on both X chromosomes" },
        { prompt: "Is the modified allele that makes no enzyme usually dominant or recessive?", answer: "Recessive" },
      ],
      pyqExampleId: "065e8899-dbc8-4e2f-bb25-a7331e0f2a5b",
      traps: [
        {
          title: "Dominance depends on the trait you look at",
          body: "In pea, one gene controls starch making. BB and Bb seeds are round and bb seeds wrinkled, so B looks dominant; but Bb starch grains are of in-between size. Dominance is not a fixed property of the gene.",
        },
        {
          title: "Colour blindness is a gene disorder, not a chromosomal one",
          body: "It comes from a mutation in genes on the X chromosome, like haemophilia. No chromosome is missing or extra, so never list it with Down's or Turner's syndrome.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbpi-incomplete",
      name: "Incomplete dominance",
      intuition:
        "In the dog flower, one red allele is not enough to give the full red colour that two red alleles give. So a plant with one red and one white allele shows a shade in between: pink. Because each genotype has its own colour, you can read the genotype straight off the flower.",
      definition:
        "- In **incomplete dominance** the \\(\\text{F}_1\\) looks like neither parent; its phenotype is **in between** the two.\n" +
        "- Example: flower colour in the **dog flower (snapdragon, Antirrhinum sp.)**. True-breeding red (RR) \\(\\times\\) true-breeding white (rr) gives a pink \\(\\text{F}_1\\) (Rr).\n" +
        "- Selfing the \\(\\text{F}_1\\) gives 1 red (RR) : 2 pink (Rr) : 1 white (rr). The **genotypic and phenotypic ratios are the same**.\n" +
        "- The genotypic ratio is the usual Mendelian one; only the phenotypic ratio changes from 3 : 1, because R is not completely dominant over r.\n" +
        "- Red and white come back unchanged in the \\(\\text{F}_2\\), so the alleles did not blend.",
      table: {
        columns: ["Point", "Complete dominance (pea height)", "Incomplete dominance (snapdragon colour)"],
        rows: [
          { cells: ["Look of the F₁", "Like one parent (tall)", "In between the parents (pink)"] },
          { cells: ["F₂ phenotypic ratio", "3 tall : 1 dwarf", "1 red : 2 pink : 1 white"] },
          { cells: ["F₂ genotypic ratio", "1 TT : 2 Tt : 1 tt", "1 RR : 2 Rr : 1 rr"] },
          { cells: ["Does the look give the genotype?", "No, TT and Tt both look tall", "Yes, each genotype has its own colour"] },
        ],
      },
      selfCheckExample: {
        prompt: "In snapdragon, a pink-flowered plant is crossed with a white-flowered plant and 120 seedlings are raised. How many of each colour are expected?",
        steps: [
          "Pink is Rr and white is rr.",
          "Rr gives R and r; rr gives only r. Offspring: 1 Rr : 1 rr.",
          "Each half is 120 ÷ 2 = 60.",
        ],
        answer: "60 pink and 60 white",
      },
      practiceSet: [
        { prompt: "What is the scientific name of the dog flower?", answer: "Antirrhinum sp. (snapdragon)" },
        { prompt: "A red snapdragon (RR) is crossed with a pink one (Rr). What colours appear in the offspring?", answer: "Red and pink in a 1 : 1 ratio" },
        { prompt: "In which kind of inheritance are the F₂ phenotypic and genotypic ratios the same?", answer: "Incomplete dominance" },
      ],
      pyqExampleId: "64fb1490-4502-4126-821e-1d8fc1d8a296",
      traps: [
        {
          title: "Pink is not blending",
          body: "If the alleles had blended, red and white could never return. They reappear in the F₂, so segregation still holds; only dominance is incomplete.",
        },
        {
          title: "Name the example and give the cross",
          body: "An answer that only defines the term loses marks. Write the snapdragon cross: red RR \\(\\times\\) white rr, pink Rr in the F₁, then 1 : 2 : 1 in the F₂.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbpi-codominance",
      name: "Co-dominance and multiple alleles: the ABO blood groups",
      intuition:
        "Here neither allele hides and neither is diluted. A person with the A allele and the B allele puts both kinds of sugar on the red blood cells, side by side. The hybrid shows both parents at once, not a blend.",
      definition:
        "- In **co-dominance** the \\(\\text{F}_1\\) **resembles both parents**: both alleles are fully expressed together.\n" +
        "- Example: the **ABO blood groups**, controlled by the gene **I**, which has three alleles: \\(I^A\\), \\(I^B\\) and \\(i\\).\n" +
        "- \\(I^A\\) and \\(I^B\\) make slightly different forms of a sugar polymer on the surface of red blood cells; \\(i\\) makes no sugar.\n" +
        "- \\(I^A\\) and \\(I^B\\) are each **completely dominant over \\(i\\)**, but together (\\(I^AI^B\\)) both express: blood group **AB**. This is co-dominance.\n" +
        "- Three alleles give **six genotypes and four phenotypes** (A, B, AB, O).\n" +
        "- ABO is also an example of **multiple alleles**: more than two alleles for one character. A person carries only two, so multiple alleles are seen only in population studies.",
      table: {
        columns: ["Genotype", "Sugar on the red blood cells", "Blood group"],
        rows: [
          { cells: ["\\(I^AI^A\\) or \\(I^Ai\\)", "A sugar", "A"] },
          { cells: ["\\(I^BI^B\\) or \\(I^Bi\\)", "B sugar", "B"] },
          {
            cells: ["\\(I^AI^B\\)", "Both A and B sugars", "AB"],
            noteAmber: "The 2020 paper asked co-dominance with an example: this row is the example.",
          },
          { cells: ["\\(ii\\)", "No sugar", "O"] },
        ],
      },
      selfCheckExample: {
        prompt: "A father has genotype \\(I^Ai\\) and a mother has genotype \\(I^Bi\\). Which blood groups can their children have?",
        steps: [
          "Father's gametes: \\(I^A\\) or \\(i\\). Mother's gametes: \\(I^B\\) or \\(i\\).",
          "Children: \\(I^AI^B\\) (AB), \\(I^Ai\\) (A), \\(I^Bi\\) (B) and \\(ii\\) (O).",
        ],
        answer: "All four: A, B, AB and O",
      },
      practiceSet: [
        { prompt: "How many alleles does the gene I have?", answer: "Three: \\(I^A\\), \\(I^B\\) and \\(i\\)" },
        { prompt: "How many genotypes and how many phenotypes do the ABO alleles give?", answer: "Six genotypes and four phenotypes" },
        { prompt: "Why are multiple alleles seen only when a population is studied?", answer: "One individual carries only two alleles of a gene" },
      ],
      pyqExampleId: "0ad1b85c-d9b1-4dbd-9628-28db298e67ab",
      traps: [
        {
          title: "Co-dominance shows both, incomplete dominance shows neither",
          body: "AB blood has both A and B sugars in full. Pink snapdragon is in between red and white. Do not use one example for the other term.",
        },
        {
          title: "The A allele over the O allele is ordinary dominance",
          body: "Only the pair \\(I^A\\) and \\(I^B\\) is co-dominant. Each of them is completely dominant over \\(i\\), which is why \\(I^Ai\\) is group A.",
        },
      ],
    },
  ],
};
