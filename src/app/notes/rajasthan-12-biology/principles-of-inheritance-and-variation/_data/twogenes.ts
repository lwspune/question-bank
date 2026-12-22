import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_PI_TWOGENES_NOTE: SubtopicNote = {
  subtopicName: "Inheritance of Two Genes",
  title: "Inheritance of Two Genes: Dihybrid Cross and Independent Assortment",
  oneLineDefinition:
    "Reading a two-gene genotype as a phenotype, homozygous and heterozygous forms, the dihybrid cross of round yellow and wrinkled green peas, its 9 : 3 : 3 : 1 ratio and the law of independent assortment.",
  whyItMatters:
    "This page has 2 questions, both one-liners: the 2023 Rajasthan Board paper asked the seed phenotype of a given genotype, and the 2025 paper asked, as an MCQ, which genotype is homozygous dominant for both genes. Both are won by reading capital and small letters gene by gene.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbpi-zygosity",
      name: "Reading a two-gene genotype",
      intuition:
        "Treat a two-gene genotype as two separate one-gene genotypes written side by side. Read the shape letters, decide round or wrinkled; read the colour letters, decide yellow or green. Homozygous means the two letters of a gene match; it is judged for each gene on its own.",
      definition:
        "- In pea seeds, **R (round) is dominant over r (wrinkled)** and **Y (yellow) is dominant over y (green)**.\n" +
        "- A recessive trait shows only when its allele is present **in double dose** (rr wrinkled, yy green).\n" +
        "- **Homozygous dominant** for both genes: both alleles of each gene are dominant, **RRYY**. **Homozygous recessive** for both: **rryy**.\n" +
        "- **RrYy** is heterozygous for both genes: the \\(\\text{F}_1\\) dihybrid.\n" +
        "- A genotype like RRYy is homozygous for one gene and heterozygous for the other, so it is not homozygous dominant.\n" +
        "- Each heterozygous gene doubles the number of gamete kinds. RRYY makes one kind (RY); RrYy makes four (RY, Ry, rY, ry).",
      table: {
        columns: ["Genotype", "Seed shape", "Seed colour", "Kind"],
        rows: [
          { cells: ["RRYY", "Round", "Yellow", "Homozygous dominant for both genes"] },
          { cells: ["RrYy", "Round", "Yellow", "Heterozygous for both genes"] },
          { cells: ["RRYy", "Round", "Yellow", "Homozygous for shape, heterozygous for colour"] },
          { cells: ["rrYy", "Wrinkled", "Yellow", "Homozygous recessive for shape, heterozygous for colour"] },
          { cells: ["rryy", "Wrinkled", "Green", "Homozygous recessive for both genes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the seed phenotype of a pea plant with genotype RrYY, and the kinds of gametes it forms.",
        steps: [
          "Rr carries one dominant R, so the seeds are round. YY is two dominant alleles, so they are yellow.",
          "R and r separate, but both colour alleles are Y, so the gametes are RY and rY.",
        ],
        answer: "Round, yellow seeds; two kinds of gametes, RY and rY",
      },
      practiceSet: [
        { prompt: "Write the genotype of a pea plant homozygous recessive for seed shape and seed colour.", answer: "rryy" },
        { prompt: "How many kinds of gametes does an RRYY plant form?", answer: "One kind, RY" },
        { prompt: "What is the seed phenotype of an rrYy plant?", answer: "Wrinkled and yellow" },
      ],
      pyqExampleId: "b5052241-d43d-46ba-9973-c03da550c924",
      traps: [
        {
          title: "Homozygous dominant needs all four letters capital",
          body: "RRYy has a small y, so it is heterozygous for colour. Only RRYY is homozygous dominant for both genes.",
        },
        {
          title: "Phenotype is a description, not letters",
          body: "When asked for a phenotype, write the traits (round and yellow), not the genotype again.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjbpi-dihybrid",
      name: "The dihybrid cross and the law of independent assortment",
      intuition:
        "The shape gene and the colour gene sit on different chromosome pairs, so they sort into gametes without looking at each other. Each gene alone still gives 3 : 1. Multiply the two 3 : 1 ratios and you get the four classes of the dihybrid cross.",
      definition:
        "- Mendel crossed **round yellow (RRYY)** with **wrinkled green (rryy)** peas. The gametes RY and ry gave an \\(\\text{F}_1\\) of **RrYy**, all round and yellow.\n" +
        "- In the \\(\\text{F}_2\\), yellow : green was 3 : 1 and round : wrinkled was 3 : 1, as in two monohybrid crosses.\n" +
        "- The four phenotypes came in the ratio **9 round yellow : 3 wrinkled yellow : 3 round green : 1 wrinkled green**.\n" +
        "- **Law of Independent Assortment:** when two pairs of traits are combined in a hybrid, the segregation of one pair is independent of the other pair.\n" +
        "- RrYy forms four kinds of gametes, **RY, Ry, rY and ry, each 1/4**. A 4 \\(\\times\\) 4 Punnett square gives 16 boxes, **9 genotypes and 4 phenotypes**.\n" +
        "- A plant homozygous dominant for one gene and homozygous recessive for the other (for example rrYY, wrinkled and yellow) shows one dominant and one recessive trait, so it falls in one of the two classes of 3.",
      formula: {
        label: "Dihybrid F₂ phenotypic ratio",
        latex: "\\((3 : 1) \\times (3 : 1) = 9 : 3 : 3 : 1\\)",
        symbols: [
          { symbol: "\\(9\\)", meaning: "both dominant traits shown" },
          { symbol: "\\(3,\\ 3\\)", meaning: "one dominant and one recessive trait shown" },
          { symbol: "\\(1\\)", meaning: "both recessive traits shown" },
        ],
      },
      authoredExample: {
        prompt: "A tall, violet-flowered pea (TTVV) is crossed with a dwarf, white-flowered pea (ttvv). The F₁ is selfed and 320 F₂ plants are raised. How many of each phenotype are expected?",
        steps: [
          "F₁: TtVv, tall with violet flowers.",
          "Expected F₂ ratio: 9 tall violet : 3 tall white : 3 dwarf violet : 1 dwarf white, 16 parts in all.",
          "One part = 320 ÷ 16 = 20 plants.",
          "Tall violet = 9 × 20 = 180; tall white = 3 × 20 = 60; dwarf violet = 3 × 20 = 60; dwarf white = 1 × 20 = 20.",
        ],
        answer: "180 tall violet, 60 tall white, 60 dwarf violet and 20 dwarf white",
      },
      selfCheckExample: {
        prompt: "In the F₂ of a cross RrYy × RrYy, what fraction of the plants is homozygous for both genes?",
        steps: [
          "Homozygous for both genes: RRYY, RRyy, rrYY and rryy.",
          "Each of these fills 1 box out of 16.",
          "Total = 4/16 = 1/4.",
        ],
        answer: "1/4 (four boxes out of 16)",
      },
      practiceSet: [
        { prompt: "State Mendel's Law of Independent Assortment.", answer: "When two pairs of traits are combined in a hybrid, the segregation of one pair of characters is independent of the other pair" },
        { prompt: "Write the four kinds of gametes of an RrYy plant.", answer: "RY, Ry, rY and ry, each 1/4" },
        { prompt: "What ratio does the dihybrid test cross RrYy × rryy give?", answer: "1 : 1 : 1 : 1" },
      ],
      pyqExampleId: "566301b5-8ad2-4939-a9d4-96cadc1e019f",
      traps: [
        {
          title: "9 : 3 : 3 : 1 is the phenotypic ratio only",
          body: "The F₂ genotypic ratio has nine classes: 1 : 2 : 1 : 2 : 4 : 2 : 1 : 2 : 1. Do not give 9 : 3 : 3 : 1 when genotypes are asked.",
        },
        {
          title: "Yellow is dominant in the seed",
          body: "In seed colour, yellow (Y) beats green (y). A seed is green only when y is present twice.",
        },
      ],
    },
  ],
};
