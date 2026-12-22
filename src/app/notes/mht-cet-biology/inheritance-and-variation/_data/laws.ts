import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_LAWS_NOTE: SubtopicNote = {
  subtopicName: "Mendel's Laws of Inheritance",
  title: "Mendel's laws, the monohybrid cross and the dihybrid cross",
  oneLineDefinition:
    "Mendel's pea characters and his three laws, the monohybrid cross with its 3 : 1 and 1 : 2 : 1 ratios, and the dihybrid cross with its four kinds of gamete and the 9 : 3 : 3 : 1 ratio.",
  whyItMatters:
    "12 questions, two from 9 April 2025 Shift I and ten from the 2026 shifts, and this is the page where you count rather than recall. Eight make you work a cross: how many F2 genotypes, what share is heterozygous, how many of 120 plants are homozygous, which parents give 3 : 1, which genotypes are tall and round, which plant gives four kinds of gamete, which cross gives only recessives, and how many double recessives. The other four ask what a monohybrid cross is, what a gamete carries, what 9 : 3 : 3 : 1 proves, and how many pod characters Mendel used.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbiv-mendel-laws",
      name: "Mendel's characters and his three laws",
      intuition:
        "Mendel picked pea plants that bred true and differed in clear pairs of traits, then counted thousands of offspring. From the counts came three rules: one allele of a pair hides the other, the two alleles part company in the gametes, and different pairs part company on their own. Learn each law with the cross that shows it.",
      definition:
        "- Mendel studied **seven pairs** of contrasting characters in the garden pea. Two of them belong to the **pod**: pod shape (inflated or constricted) and pod colour (green or yellow).\n" +
        "- **Law of Dominance:** factors come in pairs, and in a dissimilar pair one (dominant) hides the other (recessive). Seen in the F1 of a monohybrid cross.\n" +
        "- **Law of Segregation** (purity of gametes): the two alleles of a pair separate when gametes form, so a gamete carries **only one allele** of each gene. The recessive trait comes back unchanged in the F2.\n" +
        "- **Law of Independent Assortment:** in a dihybrid, the alleles of one gene separate independently of the alleles of the other. Its proof is the **9 : 3 : 3 : 1** F2 ratio.",
      table: {
        columns: ["Character", "Dominant", "Recessive"],
        rows: [
          { cells: ["Stem height", "Tall", "Dwarf"] },
          { cells: ["Flower colour", "Violet", "White"] },
          { cells: ["Flower position", "Axial", "Terminal"] },
          { cells: ["Pod shape", "Inflated", "Constricted"] },
          { cells: ["Pod colour", "Green", "Yellow"] },
          { cells: ["Seed shape", "Round", "Wrinkled"] },
          { cells: ["Seed colour", "Yellow", "Green"] },
        ],
      },
      pyqExampleId: "3efed44b-2d79-4984-be2b-cd5eadc91d26",
      selfCheckExample: {
        prompt: "Which two of Mendel's seven pea characters belong to the seed, and what is the dominant form of each?",
        steps: [
          "The seed characters are seed shape and seed colour.",
          "For seed shape, round is dominant over wrinkled.",
          "For seed colour, yellow is dominant over green.",
        ],
        answer: "Seed shape (round dominant) and seed colour (yellow dominant).",
      },
      practiceSet: [
        { prompt: "Which of Mendel's laws says a gamete carries only one allele of each gene?", answer: "The Law of Segregation (purity of gametes)" },
        { prompt: "Which F2 ratio is the evidence for the Law of Independent Assortment?", answer: "9 : 3 : 3 : 1 in a dihybrid cross" },
        { prompt: "In pea, is axial or terminal flower position dominant?", answer: "Axial" },
        { prompt: "How many pairs of contrasting characters did Mendel study in pea?", answer: "Seven" },
      ],
      traps: [
        {
          title: "Pod colour flips the seed colour rule",
          body: "Green is dominant for **pod** colour, yellow for **seed** colour. A student who carries 'yellow is dominant' over to pods gets every pod question wrong.",
        },
        {
          title: "9 : 3 : 3 : 1 means unlinked, not linked",
          body: "A clean 9 : 3 : 3 : 1 shows the two genes assort **independently**. Linked genes break this ratio. The options 'polygenic', 'linked' and 'multiple alleles' are all wrong for it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbiv-monohybrid",
      name: "The monohybrid cross and its ratios",
      intuition:
        "A monohybrid cross starts with two pure parents that differ in one pair of contrasting traits. The F1 is all hybrid. Selfing the hybrid shuffles T and t into four equally likely pairings: TT, Tt, tT and tt. Every monohybrid MCQ is a fraction of those four boxes.",
      definition:
        "- **Monohybrid cross:** a cross between two **pure** parents differing in **one** pair of contrasting characters (pure tall TT × pure dwarf tt).\n" +
        "- F1: all Tt (tall). F2 by selfing: genotypes **1 TT : 2 Tt : 1 tt** (three kinds of genotype), phenotypes **3 tall : 1 dwarf** (two kinds).\n" +
        "- Half the F2 is homozygous (TT and tt) and half heterozygous (Tt).\n" +
        "- Working backwards: progeny 3 : 1 means both parents were heterozygous (Tt × Tt); progeny 1 : 1 means Tt × tt; all dominant means at least one parent was TT.",
      formula: {
        label: "Monohybrid F2",
        latex: "\\text{Tt} \\times \\text{Tt} \\rightarrow 1\\,\\text{TT} : 2\\,\\text{Tt} : 1\\,\\text{tt}",
        symbols: [
          { symbol: "TT and tt", meaning: "the homozygous half of the F2" },
          { symbol: "Tt", meaning: "the heterozygous half, tall because T is dominant" },
          { symbol: "3 : 1", meaning: "the phenotype ratio, (TT + Tt) tall to tt dwarf" },
        ],
      },
      authoredExample: {
        prompt: "A monohybrid cross for seed shape gives 200 F2 plants. How many would you expect to be wrinkled, and how many round plants are pure breeding?",
        steps: [
          "The F2 genotypes are 1 RR : 2 Rr : 1 rr, so each quarter is 200 ÷ 4 = 50 plants.",
          "Wrinkled plants are rr, one quarter: 50.",
          "Round plants are RR and Rr, 150 in all; only RR breeds true, one quarter of the total: 50.",
        ],
        answer: "50 wrinkled; 50 of the 150 round plants (the RR ones) breed true.",
      },
      pyqExampleId: "d2e785e0-81af-4378-a2fa-4040da92fa8b",
      selfCheckExample: {
        prompt: "Two pea plants are crossed and the offspring are 44 violet-flowered and 41 white-flowered. Give the genotypes of the parents.",
        steps: [
          "Violet and white appear in about 1 : 1.",
          "White plants are vv, so both parents gave a v; the violet parent must be Vv.",
          "The white parent is vv.",
        ],
        answer: "Vv × vv.",
      },
      practiceSet: [
        { prompt: "How many kinds of phenotype appear in the F2 of Mendel's monohybrid cross?", answer: "Two (dominant and recessive, 3 : 1)" },
        { prompt: "Out of 80 F2 plants of a monohybrid cross, about how many are dwarf?", answer: "20", method: "\\(\\tfrac{1}{4} \\times 80\\)" },
        { prompt: "Of the tall plants in a monohybrid F2, what fraction are heterozygous?", answer: "Two thirds", method: "2 Tt out of 3 tall (1 TT and 2 Tt)" },
        { prompt: "A cross gives only tall offspring. Can both parents have been Tt?", answer: "No: Tt × Tt gives one dwarf in four, so at least one parent was TT" },
      ],
      traps: [
        {
          title: "Three genotypes, two phenotypes",
          body: "The monohybrid F2 has **three** genotypes (TT, Tt, tt) but only **two** phenotypes. Options of 4 or 9 come from the dihybrid cross; do not mix the two.",
        },
        {
          title: "'Pure' parents and 'contrasting' characters",
          body: "A monohybrid cross needs **two pure parents** that differ in **one pair of contrasting** characters. 'Any two parents' or 'similar characters' are the wrong options set beside it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbiv-dihybrid",
      name: "The dihybrid cross: gametes, genotypes and 9 : 3 : 3 : 1",
      intuition:
        "With two unlinked genes, each gamete takes one allele of each gene, chosen independently. An RrYy plant therefore makes four kinds of gamete, a quarter each. Crossing two such plants fills a 4 × 4 checker board of 16 boxes, and every dihybrid question is a count of boxes.",
      definition:
        "- **Dihybrid cross:** pure parents differing in **two** pairs of characters, such as round yellow (RRYY) × wrinkled green (rryy). F1 all RrYy (round yellow).\n" +
        "- A plant that makes the four gametes **RY, Ry, rY and ry** must be the double heterozygote **RrYy**.\n" +
        "- F2: **16** combinations, **9** genotypes and **4** phenotypes in **9 : 3 : 3 : 1**. Only **1 in 16** is the double recessive.\n" +
        "- A phenotype with both dominant traits needs at least one dominant allele of **each** gene (R_ Y_).\n" +
        "- Two double recessives crossed (rryy × rryy) can only give rryy: every offspring shows both recessive traits.",
      formula: {
        label: "Dihybrid F2 phenotypes",
        latex: "(3 : 1) \\times (3 : 1) = 9 : 3 : 3 : 1",
        symbols: [
          { symbol: "9", meaning: "both dominant traits" },
          { symbol: "3 and 3", meaning: "one dominant and one recessive trait" },
          { symbol: "1", meaning: "both recessive traits, the double recessive" },
        ],
      },
      authoredExample: {
        prompt: "In a dihybrid cross between pure axial violet-flowered peas (AAVV) and pure terminal white-flowered peas (aavv), the F2 has 480 plants. How many would you expect to be terminal and violet?",
        steps: [
          "The F1 is AaVv, and the F2 splits 9 : 3 : 3 : 1 out of 16.",
          "Terminal violet is one recessive trait (aa) with one dominant trait (V_), a '3' class.",
          "So 3/16 of 480 = 90.",
        ],
        answer: "About 90 plants are terminal and violet.",
      },
      pyqExampleId: "4c2bb63f-0d2d-4c2e-a6b3-ca267bc049c7",
      selfCheckExample: {
        prompt: "A plant of genotype AaBB is selfed. How many kinds of gamete does it make, and how many kinds of genotype appear among its offspring?",
        steps: [
          "B is homozygous, so every gamete carries B; A and a still separate.",
          "Gametes: AB and aB, two kinds.",
          "Offspring: AABB, AaBB and aaBB, three kinds of genotype.",
        ],
        answer: "Two kinds of gamete; three kinds of genotype.",
      },
      practiceSet: [
        { prompt: "How many kinds of gamete does a plant of genotype TtRr make?", answer: "Four (TR, Tr, tR, tr)" },
        { prompt: "How many kinds of genotype appear in the F2 of a dihybrid cross?", answer: "Nine" },
        { prompt: "How many of the 16 boxes of a dihybrid F2 checker board show both dominant traits?", answer: "Nine" },
        { prompt: "What fraction of a dihybrid F2 shows both recessive traits?", answer: "One sixteenth (1/16)" },
      ],
      traps: [
        {
          title: "Count the dominant allele of each gene",
          body: "A tall, round plant needs a **T** and an **R**. TTrr looks tall but has wrinkled seeds; a student who checks only the first letter counts it wrongly.",
        },
        {
          title: "Gametes and phenotype are not the same answer",
          body: "A plant giving four kinds of gamete is the **double heterozygote** (TtRr). TTRr gives only two kinds (TR and Tr). Check how many different gametes each option can make before choosing.",
        },
        {
          title: "Green pod is the dominant one",
          body: "In a cross of tall yellow-podded with short green-podded peas, the double recessive is **short with yellow pods**, not short with green pods, because green is dominant for pod colour.",
        },
      ],
    },
  ],
};
