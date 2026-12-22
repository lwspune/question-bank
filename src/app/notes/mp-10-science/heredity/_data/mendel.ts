import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_HE_MENDEL_NOTE: SubtopicNote = {
  subtopicName: "Inherited Traits and Mendel's Experiments",
  title: "Mendel's Pea Experiments and His Laws",
  oneLineDefinition:
    "Mendel crossed garden peas that differed in clear traits and counted the offspring: one form of a trait hides in the first generation and comes back in the second, each gamete carries one factor of a pair, and two traits are passed on independently.",
  whyItMatters:
    "7 questions, one from each written question and its OR in every paper from 2023 to 2026, plus a one-word part in 2024 (who worked out the rules). The board asked why Mendel chose peas (2025), the law of dominance (2025) and the law of segregation (2026) with the cross drawn, the F1 of tall × short as a diagram (2024), how traits are inherited independently (2023) and how both parents give equal genetic material (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtshe-pea",
      name: "Mendel and the garden pea",
      intuition:
        "Mendel's real trick was counting. Others had bred peas before him, but he kept a tally of how many plants showed each form of a trait in every generation, and the numbers showed him the rules.",
      definition:
        "- **Gregor Johann Mendel** (1822 to 1884) was educated in a monastery and studied science and mathematics at the **University of Vienna**. He **worked out the main rules of inheritance**.\n" +
        "- He grew **garden peas** and used **contrasting visible characters**: round or wrinkled seeds, tall or short plants, violet or white flowers.\n" +
        "- He was the **first to keep count** of the individuals showing a trait in each generation. This is how he arrived at the laws of inheritance.\n" +
        "- **Why peas suited him** (asked in 2025; the NCERT book names the characters but does not list the reasons): many clear either-or traits; flowers that normally pollinate themselves, so pure lines are easy to keep, and that can be crossed by hand; a short life and many seeds from each plant, so there are plenty of offspring to count.",
      table: {
        columns: ["Character", "Dominant form", "Recessive form"],
        rows: [
          { cells: ["Plant height", "Tall", "Short (dwarf)"] },
          { cells: ["Seed shape", "Round", "Wrinkled"] },
          { cells: ["Seed colour", "Yellow", "Green"] },
          { cells: ["Flower colour", "Violet", "White"] },
        ],
      },
      practiceSet: [
        { prompt: "At which university did Mendel study science and mathematics?", answer: "The University of Vienna" },
        { prompt: "What did Mendel do that earlier pea breeders had not done?", answer: "He counted the plants showing each trait in every generation" },
        { prompt: "Name the dominant form of seed shape in the garden pea.", answer: "Round" },
      ],
      pyqExampleId: "77bf9ef7-2e7b-4d6e-8d23-a056f63f23c7",
      traps: [
        {
          title: "Two reasons for three marks",
          body: "When the paper asks for three reasons for choosing the pea, write three separate points: clear contrasting traits, self-pollination with easy hand crossing, and a short life with many seeds.",
        },
        {
          title: "White flowers as dominant",
          body: "In peas the violet flower colour is dominant and white is recessive, just as yellow seeds beat green ones.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtshe-monohybrid",
      name: "Laws of dominance and segregation",
      intuition:
        "Think of each plant holding two cards for one trait and handing one card to each gamete. In the first cross every child gets one tall card and one short card, and the tall card is the one that shows. Mix those children with each other and two short cards can meet again.",
      definition:
        "- Each trait is set by **two copies of a factor** (now called **genes**), one from each parent. A capital letter is the dominant form (T), a small letter the recessive (t).\n" +
        "- **Pure** plants carry two same copies: TT is pure tall, tt is pure short. Tt is a **hybrid** and looks tall.\n" +
        "- **Law of dominance:** when pure parents with contrasting forms are crossed, only one form (the **dominant** trait) shows in F1; the other (the **recessive** trait) stays hidden. TT × tt gives all Tt, all tall, with no medium-height plants.\n" +
        "- **Law of segregation** (the MP English print calls it the law of separation): the two copies separate when gametes form, so **each gamete carries only one** of them. Selfing Tt gives TT, Tt and tt, so the short plant comes back in F2.\n" +
        "- The NCERT book shows both rules through the tall × short cross without naming them; the MP paper asked them by name in 2025 and 2026, each with the cross drawn.",
      formula: {
        label: "Selfing the F1 hybrid",
        latex: "\\text{Tt} \\times \\text{Tt} \\rightarrow 1\\,\\text{TT} : 2\\,\\text{Tt} : 1\\,\\text{tt} \\;\\Rightarrow\\; 3 \\text{ tall} : 1 \\text{ short}",
      },
      authoredExample: {
        prompt: "A pea plant from round seed, Rr, is self-pollinated and gives 800 seeds. About how many seeds will be wrinkled, and how many round seeds will be pure?",
        steps: [
          "Gametes of each parent: R or r, half of each.",
          "Pairs formed: RR, Rr, rR, rr. Only rr is wrinkled, one in four: 800 ÷ 4 = 200 wrinkled.",
          "The other 600 are round. One in three of them is RR: 600 ÷ 3 = 200 pure round.",
        ],
        answer: "About 200 wrinkled seeds; of the 600 round seeds, about 200 are pure (RR)",
      },
      selfCheckExample: {
        prompt: "A hybrid tall plant (Tt) is crossed with a short plant (tt). What fraction of the offspring will be short?",
        steps: [
          "Tt gives T or t; tt gives only t.",
          "Offspring: Tt and tt, in equal numbers.",
        ],
        answer: "One half (Tt tall and tt short in equal numbers)",
      },
      practiceSet: [
        { prompt: "Write the genotype of a pure wrinkled-seed pea plant.", answer: "rr" },
        { prompt: "How many copies of the height factor does one pollen grain of a Tt plant carry?", answer: "One, either T or t" },
        { prompt: "In which generation does the short trait reappear in Mendel's tall × short cross?", answer: "In F2" },
      ],
      pyqExampleId: "671b15de-518c-4f1d-986f-25720ffa5030",
      traps: [
        {
          title: "A law without its cross",
          body: "\"Write the law with its diagram\" carries marks for the cross too: parents, gametes, the box of offspring and the ratio. A law in words alone loses them.",
        },
        {
          title: "Medium plants in F1",
          body: "TT × tt gives only tall plants. Mendel saw no halfway forms: the traits do not blend.",
        },
        {
          title: "Two copies in one gamete",
          body: "A gamete carries ONE copy of each factor (T or t), never both. Writing Tt for a gamete breaks the law of segregation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtshe-dihybrid",
      name: "Independent inheritance of two traits",
      intuition:
        "If seed shape and seed colour travelled as one package, F2 could only show the two parent types. Mendel found plants with the shape of one parent and the colour of the other, so the two traits must be handed on separately.",
      definition:
        "- A cross with **two traits** at once: NCERT's figure crosses round green seeds (RRyy) with wrinkled yellow seeds (rrYY).\n" +
        "- **F1:** all RrYy, round and yellow, so round and yellow are dominant.\n" +
        "- **F2** (F1 selfed): four kinds of seed. Two are like the parents and two are **new combinations**. NCERT's counts are 315 round yellow, 108 round green, 101 wrinkled yellow and 32 wrinkled green, close to 9 : 3 : 3 : 1.\n" +
        "- The new combinations show that **the factors for the two traits are inherited independently** of each other.",
      formula: {
        label: "Dihybrid F2",
        latex: "\\text{RrYy} \\times \\text{RrYy} \\rightarrow 9 \\text{ round yellow} : 3 \\text{ round green} : 3 \\text{ wrinkled yellow} : 1 \\text{ wrinkled green}",
      },
      authoredExample: {
        prompt: "A dihybrid cross of peas gives 1600 seeds in F2. About how many seeds are of each kind?",
        steps: [
          "The four kinds come in 16 equal shares: 1600 ÷ 16 = 100 seeds a share.",
          "Round yellow: 9 shares = 900 seeds. Round green: 3 shares = 300.",
          "Wrinkled yellow: 3 shares = 300. Wrinkled green: 1 share = 100.",
        ],
        answer: "About 900 round yellow, 300 round green, 300 wrinkled yellow, 100 wrinkled green",
      },
      selfCheckExample: {
        prompt: "A tall pea plant with round seeds is crossed with a short plant with wrinkled seeds. Which two new combinations appear in F2?",
        steps: [
          "The parents were tall round and short wrinkled.",
          "New combinations mix one trait from each parent.",
        ],
        answer: "Tall with wrinkled seeds, and short with round seeds",
      },
      practiceSet: [
        { prompt: "What do all F1 plants of a round green × wrinkled yellow cross look like?", answer: "Round and yellow" },
        { prompt: "How many kinds of seed appear in the F2 of a dihybrid cross?", answer: "Four" },
        { prompt: "In a dihybrid F2, which kind of seed is the rarest?", answer: "Wrinkled green, both recessive (1 in 16)" },
      ],
      pyqExampleId: "b031f28b-16a3-434b-a320-984de5f28aa2",
      traps: [
        {
          title: "Only the parent types in F2",
          body: "The proof of independent inheritance is the NEW combinations in F2. An answer that lists only the two parent types misses the point.",
        },
        {
          title: "Ratios swapped",
          body: "A one-trait cross gives 3 : 1 in F2; a two-trait cross gives 9 : 3 : 3 : 1. Do not write one for the other.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtshe-equal",
      name: "Equal genetic contribution of both parents",
      intuition:
        "A body cell keeps two copies of every chromosome. If gametes kept both, each generation would double the number. So each gamete keeps only one of each pair, and fusion brings the pairs back, half from each parent.",
      definition:
        "- The genes sit on **chromosomes**, separate pieces of DNA. A body cell has **two copies of each chromosome**, one from the father and one from the mother.\n" +
        "- Each **germ cell** (sperm or egg) takes **one chromosome from each pair**, so it has half the number.\n" +
        "- At fertilisation the two germ cells fuse and the zygote gets back the **full number**: one set from each parent.\n" +
        "- This keeps the chromosome number, and so the DNA of the species, **stable** from one generation to the next.",
      formula: {
        label: "Chromosome number",
        latex: "\\text{zygote} = \\text{sperm (one set)} + \\text{egg (one set)} = \\text{two sets}",
      },
      authoredExample: {
        prompt: "A human zygote has 46 chromosomes. How many came from the father, and how many from the mother?",
        steps: [
          "The sperm and the egg each carry one chromosome of every pair.",
          "Humans have 23 pairs, so each gamete brings 23 chromosomes.",
          "From the father 23, from the mother 23: 23 + 23 = 46.",
        ],
        answer: "23 from the father and 23 from the mother",
      },
      selfCheckExample: {
        prompt: "A plant has 20 chromosomes in each body cell. How many chromosomes does each of its pollen grains carry?",
        steps: [
          "A gamete takes one chromosome of each pair.",
          "20 chromosomes make 10 pairs.",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "What would happen to the chromosome number if gametes kept both copies of every chromosome?", answer: "It would double in every generation" },
        { prompt: "How many copies of each chromosome does a body cell have?", answer: "Two, one from each parent" },
      ],
      pyqExampleId: "a61bac9e-27cf-4a8c-a4f1-338771480cb1",
      traps: [
        {
          title: "Half the genes from the mother only",
          body: "The zygote gets ONE set from each parent. Neither parent gives more; both give half.",
        },
      ],
    },
  ],
};
