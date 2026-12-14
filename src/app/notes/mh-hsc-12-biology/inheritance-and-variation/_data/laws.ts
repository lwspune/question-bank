import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_LAWS_NOTE: SubtopicNote = {
  subtopicName: "Mendel's Laws of Inheritance",
  title: "Mendel's Laws: Monohybrid and Dihybrid Crosses",
  oneLineDefinition:
    "The monohybrid cross and its 3 : 1 ratio, Mendel's three laws of dominance, segregation and independent assortment in the textbook's words, and the dihybrid cross worked on a checker board to 9 : 3 : 3 : 1.",
  whyItMatters:
    "Four questions, all from the textbook exercises: why the law of segregation is called the law of purity of gametes, the law of independent assortment with an example, the dihybrid cross on a checker board, and the number of genotypes in a dihybrid F2. Two of them are long answers, so a full cross laid out step by step is worth practising.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "hscbiv-monohybrid",
      name: "The monohybrid cross",
      intuition:
        "Each parent carries two alleles of a gene but puts only one into each gamete. A Tt plant makes T and t gametes in equal numbers. When two Tt plants are crossed, the meetings TT, Tt, tT and tt are equally likely. Three of the four carry T and look tall, so the F2 is 3 tall to 1 dwarf by appearance and 1 to 2 to 1 by genotype.",
      definition:
        "- **Monohybrid cross:** a cross between parents differing in one heritable trait, for example pure tall (TT) × pure dwarf (tt).\n" +
        "- The F1 is all tall (Tt). Selfing the F1 gives an F2 of tall and dwarf plants.\n" +
        "- F2 **phenotypic ratio:** 3 tall : 1 dwarf. F2 **genotypic ratio:** 1 TT : 2 Tt : 1 tt.\n" +
        "- A homozygous parent makes one kind of gamete; a heterozygous parent makes two kinds in equal numbers.\n" +
        "- A board answer shows, in order: parents (phenotype and genotype), gametes, F1, selfing of F1, gametes of F1, the checker board, and the result with both ratios.",
      formula: {
        label: "Monohybrid F2 ratios",
        latex: "\\text{Tt} \\times \\text{Tt} \\rightarrow 1\\,\\text{TT} : 2\\,\\text{Tt} : 1\\,\\text{tt} \\quad (3 \\text{ tall} : 1 \\text{ dwarf})",
        symbols: [
          { symbol: "\\(\\text{T}\\)", meaning: "dominant allele for tall" },
          { symbol: "\\(\\text{t}\\)", meaning: "recessive allele for dwarf" },
        ],
      },
      authoredExample: {
        prompt: "A pure tall pea plant is crossed with a pure dwarf pea plant. Show the F1 and F2 generations and give the F2 phenotypic and genotypic ratios.",
        steps: [
          "Parents: pure tall (TT) × pure dwarf (tt).",
          "Gametes: T from the tall parent, t from the dwarf parent.",
          "F1: all Tt, tall (hybrid tall).",
          "Selfing of F1: Tt × Tt. Gametes of each F1 plant: T and t.",
          "Checker board: T with T gives TT; T with t gives Tt; t with T gives Tt; t with t gives tt.",
          "Result: TT and Tt are tall, tt is dwarf.",
        ],
        answer: "F1 all tall (Tt). F2 phenotypic ratio 3 tall : 1 dwarf; genotypic ratio 1 TT : 2 Tt : 1 tt.",
      },
      selfCheckExample: {
        prompt: "A monohybrid cross between pure tall and pure dwarf peas gives 800 F2 plants. About how many are dwarf, and about how many are tall but heterozygous?",
        steps: [
          "Dwarf (tt) is one quarter: \\(\\tfrac{1}{4} \\times 800 = 200\\).",
          "Heterozygous tall (Tt) is two quarters: \\(\\tfrac{2}{4} \\times 800 = 400\\).",
        ],
        answer: "About 200 dwarf and about 400 heterozygous tall.",
      },
      practiceSet: [
        { prompt: "Of the tall plants in a monohybrid F2, what fraction are homozygous (TT)?", answer: "One third", method: "1 TT out of 3 tall (1 TT and 2 Tt)" },
        { prompt: "How many kinds of gamete does a Tt pea plant make, and in what proportion?", answer: "Two kinds, T and t, in equal numbers" },
        { prompt: "A tall pea plant crossed with a dwarf plant gives only tall offspring. What is the genotype of the tall plant?", answer: "TT" },
      ],
      traps: [
        {
          title: "3 : 1 is the phenotype, 1 : 2 : 1 the genotype",
          body: "The monohybrid F2 is **3 : 1** by appearance (tall to dwarf) and **1 : 2 : 1** by genetic make-up (TT to Tt to tt). Asked for both, give both.",
        },
        {
          title: "Skipping the gametes",
          body: "A cross shown as 'TT × tt gives Tt' without the gametes loses marks. Write the gametes of each parent before the F1, and again before the checker board.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-three-laws",
      name: "Mendel's three laws",
      intuition:
        "Mendel's three laws answer three questions. Why does only one form show in the F1? Dominance. Why does the hidden form come back unchanged in the F2? Segregation. Why do two characters reshuffle into new combinations? Independent assortment. The board expects the statement in quotation marks, in the textbook's words.",
      definition:
        "- **Law of Dominance:** \"When two homozygous individuals with one or more sets of contrasting characters are crossed, the alleles (characters) that appear in F1 are dominant and those which do not appear in F1 are recessive.\"\n" +
        "- **Law of Segregation (law of purity of gametes):** \"When hybrid (F1) forms gametes, the alleles segregate from each other and enter in different gametes.\" The alleles do not blend; a gamete carries either the dominant or the recessive allele but not both, so every gamete is **pure**.\n" +
        "- **Law of Independent Assortment:** \"When hybrid possessing two (or more) pairs of contrasting factors (alleles) forms gametes, the factors in each pair segregate independently of the other pair.\" It is based on the **dihybrid cross**; genes on separate chromosomes separate independently and then unite at random at fertilization.\n" +
        "- The law of dominance is not universal: incomplete dominance and co-dominance are exceptions (see Deviations from Mendel's Findings).",
      table: {
        columns: ["Law", "Based on", "What it explains"],
        rows: [
          { cells: ["Law of Dominance", "Monohybrid and dihybrid crosses", "Only one parental character in F1; both reappear in F2"] },
          { cells: ["Law of Segregation (purity of gametes)", "Monohybrid cross", "The recessive trait reappears unchanged in F2 because alleles separate into different gametes"] },
          {
            cells: ["Law of Independent Assortment", "Dihybrid cross", "New combinations in F2 and the 9 : 3 : 3 : 1 ratio"],
            pyqExampleId: "bdf943fb-840d-4534-a086-632428c0d4dc",
          },
        ],
      },
      pyqExampleId: "905264f8-7c9a-40d3-806f-5bdad53bac49",
      selfCheckExample: {
        prompt: "Which of Mendel's laws explains why only one of the two parental characters appears in the F1, and why the other reappears in the F2?",
        steps: [
          "In a dissimilar pair of factors, one member dominates the other.",
          "So only the dominant character shows in F1, and both show in F2.",
        ],
        answer: "The Law of Dominance.",
      },
      practiceSet: [
        { prompt: "On which cross is the law of independent assortment based?", answer: "The dihybrid cross" },
        { prompt: "Give one reason why the law of dominance is not universal.", answer: "In incomplete dominance (and in co-dominance) neither allele fully dominates, so the F1 is not like either parent" },
        { prompt: "Why are farmers advised to buy fresh F1 hybrid seed every year?", answer: "Seed saved from F1 hybrids grows into an F2, in which the characters segregate, so the crop is no longer uniform" },
      ],
      traps: [
        {
          title: "Purity means one allele, not a pure plant",
          body: "'Pure' in the law of purity of gametes means each **gamete** carries only one allele of a pair. It does not mean the parent is homozygous.",
        },
        {
          title: "Statement without the example",
          body: "For 'explain with a suitable example', the statement alone gets one mark. Add the cross (round yellow × wrinkled green), the four kinds of F1 gametes and the 9 : 3 : 3 : 1 result.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbiv-dihybrid",
      name: "The dihybrid cross on a checker board",
      intuition:
        "With two genes on different chromosomes, each pair of alleles separates on its own. So a hybrid heterozygous for both makes four kinds of gamete in equal numbers, and the checker board has 4 × 4 = 16 boxes. Counted one character at a time the F2 is still 3 : 1, and two 3 : 1 ratios multiplied give 9 : 3 : 3 : 1.",
      definition:
        "- **Dihybrid cross:** a cross between parents differing in two heritable traits.\n" +
        "- The F1 is heterozygous for both genes and shows both dominant traits.\n" +
        "- The F1 makes **four** kinds of gamete in equal numbers (for RrYy: RY, Ry, rY, ry).\n" +
        "- The F2 checker board has **16** combinations: **4 phenotypes** in **9 : 3 : 3 : 1** and **9 genotypes** in 1 : 2 : 1 : 2 : 4 : 2 : 1 : 2 : 1.\n" +
        "- Two of the four phenotypes are **new combinations**, seen in neither parent.\n" +
        "- A **dihybrid test cross** (RrYy × rryy) gives four phenotypes in **1 : 1 : 1 : 1**.",
      formula: {
        label: "Dihybrid F2 phenotypic ratio",
        latex: "(3 : 1) \\times (3 : 1) = 9 : 3 : 3 : 1",
        symbols: [
          { symbol: "\\(9\\)", meaning: "both dominant traits" },
          { symbol: "\\(3,\\ 3\\)", meaning: "one dominant and one recessive trait (the two new combinations)" },
          { symbol: "\\(1\\)", meaning: "both recessive traits" },
        ],
      },
      authoredExample: {
        prompt: "A pure tall, round seeded pea plant (TTRR) is crossed with a dwarf, wrinkled seeded plant (ttrr). Work out the F1 and the F2 phenotypes with their ratio.",
        steps: [
          "Parents: tall, round (TTRR) × dwarf, wrinkled (ttrr). Gametes: TR and tr.",
          "F1: all TtRr, tall and round.",
          "Selfing of F1: TtRr × TtRr. Each F1 plant makes four gametes in equal numbers: TR, Tr, tR, tr.",
          "The 4 × 4 checker board gives 16 combinations.",
          "Tall, round (at least one T and one R): 9. Tall, wrinkled (T with rr): 3. Dwarf, round (tt with R): 3. Dwarf, wrinkled (ttrr): 1.",
          "Tall, wrinkled and dwarf, round are new combinations.",
        ],
        answer: "F1 all tall, round (TtRr). F2: 9 tall round : 3 tall wrinkled : 3 dwarf round : 1 dwarf wrinkled.",
      },
      selfCheckExample: {
        prompt: "A pea plant heterozygous for seed shape and seed colour (RrYy) is crossed with a wrinkled, green plant (rryy). Give the phenotypes of the offspring and their ratio.",
        steps: [
          "RrYy makes four gametes in equal numbers: RY, Ry, rY, ry. The rryy plant makes only ry.",
          "Offspring: RrYy round yellow, Rryy round green, rrYy wrinkled yellow, rryy wrinkled green.",
        ],
        answer: "Round yellow, round green, wrinkled yellow and wrinkled green in 1 : 1 : 1 : 1.",
      },
      practiceSet: [
        { prompt: "In the F2 of a cross between pure tall, round seeded and dwarf, wrinkled seeded peas, what fraction of plants is tall and wrinkled?", answer: "3/16" },
        { prompt: "Out of 1600 F2 plants of the tall, round × dwarf, wrinkled pea cross, about how many are tall and round?", answer: "900", method: "\\(\\tfrac{9}{16} \\times 1600 = 900\\)" },
        { prompt: "In the F2 of the tall, round × dwarf, wrinkled cross, what is the ratio of tall to dwarf plants when height alone is counted?", answer: "3 : 1", method: "(9 + 3) : (3 + 1) = 12 : 4" },
      ],
      pyqExampleId: "dc56769b-8d1d-4d54-8e5a-1032372eff9a",
      traps: [
        {
          title: "16 boxes, 9 genotypes, 4 phenotypes",
          body: "The checker board has **16** boxes, but they hold only **9** different genotypes and **4** phenotypes. Mixing these up is the commonest MCQ slip.",
        },
        {
          title: "Four kinds of gamete, not two",
          body: "A dihybrid F1 makes **four** kinds of gamete. Writing only the two parental kinds (RY and ry) leaves out the new combinations and the 9 : 3 : 3 : 1.",
        },
        {
          title: "9 : 3 : 3 : 1 is the F2, not the F1",
          body: "The F1 of a dihybrid cross is uniform, showing both dominant traits. The 9 : 3 : 3 : 1 ratio appears only after the F1 is selfed.",
        },
      ],
    },
  ],
};
