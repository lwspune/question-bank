import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_HE_MENDEL_NOTE: SubtopicNote = {
  subtopicName: "Inherited Traits and Mendel's Experiments",
  title: "Mendel, Pea Crosses and the F2 Ratios",
  oneLineDefinition:
    "Mendel crossed pea plants with clear opposite traits and counted the young: the dominant form shows in F1, the recessive form returns in one quarter of F2, and two traits are passed on independently, giving 9 : 3 : 3 : 1.",
  whyItMatters:
    "8 questions, at least one in every paper from 2023 to 2026, most of them one mark. The board asked who gave the laws (2026), the partner of white flower colour (2025), the F1 of tall × short (2026), the share of dwarf plants in F2 (2024), the F2 genotype ratio (2025), the line diagram from TT × tt to F2 (2024), the look of an RrYy seed (2023) and the two-trait F2 ratio (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtshe-pairs",
      name: "Mendel and his contrasting characters",
      intuition:
        "Mendel picked traits that come in only two clear forms, like a light switch that is either on or off. A plant was tall or short, never in between, so every young plant could be put in one of two piles and counted.",
      definition:
        "- **Gregor Johann Mendel** (1822 to 1884) studied science and mathematics at the **University of Vienna**, then grew garden peas in his monastery. He gave the **laws of inheritance of traits**.\n" +
        "- He chose **contrasting characters**: two clear, opposite forms of one feature, such as round or wrinkled seeds, tall or short plants, violet or white flowers.\n" +
        "- He crossed plants, then let the young self-pollinate, and **counted** how many showed each form in every generation. Counting is what let him find the rules.\n" +
        "- The form that shows in F1 is **dominant**; the form that stays hidden in F1 is **recessive**.",
      table: {
        columns: ["Feature", "Dominant form", "Recessive form"],
        rows: [
          { cells: ["Height of plant", "Tall", "Short (dwarf)"] },
          { cells: ["Shape of seed", "Round", "Wrinkled"] },
          { cells: ["Colour of seed", "Yellow", "Green"] },
          { cells: ["Colour of flower", "Violet", "White"], pyqExampleId: "30888b66-5b35-417c-bbdc-ac8f76aeb9c5", noteAmber: "Board 2025 asked: the contrasting character for the white flower" },
        ],
      },
      practiceSet: [
        { prompt: "Which seed shape is recessive in the garden pea?", answer: "Wrinkled" },
        { prompt: "What did Mendel do with his crosses that earlier breeders had not done?", answer: "He counted the plants showing each form of a trait in every generation" },
        { prompt: "Name the contrasting character of green seed colour in Mendel's peas.", answer: "Yellow seed colour" },
      ],
      pyqExampleId: "cf7126c5-1db9-47c1-ad8d-e79f1cae764c",
      traps: [
        {
          title: "Darwin for Mendel",
          body: "The laws of inheritance of traits were given by Gregor Johann Mendel. Darwin is linked with evolution, not with these laws.",
        },
        {
          title: "White as the dominant colour",
          body: "In the pea, violet flower colour is dominant and white is recessive. The partner of white is violet (purple).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtshe-single",
      name: "One-trait cross: tall and dwarf",
      intuition:
        "Each plant holds two letters for height and puts only one into each pollen grain or egg. In F1 every plant gets one T and one t, and the T is the one that shows. When two such plants breed, the two small t letters can meet again, so dwarf plants come back.",
      definition:
        "- Each trait is set by **two copies of a factor**, now called **genes**, one copy from each parent. A capital letter is the dominant form (T for tall), a small letter the recessive form (t for dwarf).\n" +
        "- **TT** is pure tall, **tt** is pure dwarf, **Tt** is a hybrid that looks tall. One T is enough for tallness; a plant is dwarf only when both copies are t.\n" +
        "- **Parents:** TT × tt. **Gametes:** T from one, t from the other. **F1:** all Tt, all tall. No plant of medium height appears.\n" +
        "- **F1 selfed:** Tt × Tt. Each parent gives T or t. **F2:** TT, Tt, Tt, tt.\n" +
        "- **Phenotype ratio** (what you see) 3 tall : 1 dwarf, so one quarter (25%) are dwarf. **Genotype ratio** (the letters) 1 TT : 2 Tt : 1 tt.",
      formula: {
        label: "F2 of a one-trait cross",
        latex: "\\text{Tt} \\times \\text{Tt} \\rightarrow 1\\,\\text{TT} : 2\\,\\text{Tt} : 1\\,\\text{tt}",
      },
      authoredExample: {
        prompt: "A hybrid yellow-seeded pea plant (Yy) is self-pollinated and gives 520 seeds. About how many seeds are green, and how many of the yellow seeds are hybrid?",
        steps: [
          "Each parent gives Y or y. The pairs are YY, Yy, Yy, yy in equal shares.",
          "Green seeds are yy, one share in four: 520 ÷ 4 = 130 green.",
          "Yellow seeds: 520 − 130 = 390. Two of the three yellow shares are Yy: 390 × 2 ÷ 3 = 260 hybrid.",
        ],
        answer: "About 130 green seeds; about 260 of the 390 yellow seeds are hybrid (Yy)",
      },
      selfCheckExample: {
        prompt: "Violet flowers (V) are dominant over white (v). A violet-flowered pea crossed with a white-flowered pea gives some white-flowered young. What is the genotype of the violet parent?",
        steps: [
          "A white-flowered plant is vv, so each white young got one v from each parent.",
          "The violet parent therefore carries one v, along with the V that makes it violet.",
        ],
        answer: "Vv, a hybrid",
      },
      practiceSet: [
        { prompt: "Write the genotype of a pure dwarf pea plant.", answer: "tt" },
        { prompt: "In which generation does the recessive trait first come back in Mendel's cross?", answer: "F2" },
        { prompt: "What is the phenotype ratio in F2 of a one-trait cross?", answer: "3 : 1 (three dominant to one recessive)" },
      ],
      pyqExampleId: "8ba9666c-d8de-42e4-854d-0ffd5a2d1f60",
      traps: [
        {
          title: "Phenotype ratio for genotype ratio",
          body: "3 : 1 counts what the plants look like. 1 : 2 : 1 counts the letters TT, Tt and tt. Read whether the question says phenotype or genotype.",
        },
        {
          title: "Dwarf plants as one third",
          body: "Dwarf plants are one in four of F2, that is 25%, not one in three. One third is the share of pure TT among the tall plants only.",
        },
        {
          title: "Tt written for a gamete",
          body: "A gamete carries only one copy, T or t. Writing Tt as a gamete in the line diagram loses marks.",
        },
        {
          title: "The diagram stopped at F1",
          body: "A question that says up to F2 wants every step: parents, their gametes, F1, the F1 cross with its gametes, the four F2 offspring and both ratios.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtshe-double",
      name: "Two-trait cross and the 9 : 3 : 3 : 1 ratio",
      intuition:
        "If seed shape and seed colour were tied together, F2 could only repeat the two parent types. Mendel also got plants that mixed one parent's shape with the other parent's colour, so the two traits must travel separately.",
      definition:
        "- A **two-trait (dihybrid) cross** follows two features at once, for example seed shape (R round, r wrinkled) and seed colour (Y yellow, y green).\n" +
        "- **Reading a genotype:** one capital letter in a pair is enough for the dominant form. RrYy has R and Y, so its seed is **round and yellow**.\n" +
        "- **F1** of round green × wrinkled yellow is all RrYy, round and yellow.\n" +
        "- **F2** (F1 selfed) has four kinds: round yellow, round green, wrinkled yellow, wrinkled green, about **9 : 3 : 3 : 1**. The two middle kinds are **new combinations**.\n" +
        "- The new combinations show that the two traits are **inherited independently**.",
      formula: {
        label: "F2 of a two-trait cross",
        latex: "\\text{RrYy} \\times \\text{RrYy} \\rightarrow 9 : 3 : 3 : 1",
      },
      authoredExample: {
        prompt: "Pure tall plants with round seeds (TTRR) are crossed with pure dwarf plants with wrinkled seeds (ttrr). F1 is selfed and gives 1440 plants. About how many of each kind are expected?",
        steps: [
          "The four kinds come in 16 equal shares: 1440 ÷ 16 = 90 plants a share.",
          "Tall round: 9 × 90 = 810. Tall wrinkled: 3 × 90 = 270.",
          "Dwarf round: 3 × 90 = 270. Dwarf wrinkled: 1 × 90 = 90.",
        ],
        answer: "About 810 tall round, 270 tall wrinkled, 270 dwarf round and 90 dwarf wrinkled",
      },
      selfCheckExample: {
        prompt: "What do the seeds of a pea plant with genotype Rryy look like?",
        steps: [
          "Rr has one R, so the seed is round.",
          "yy has no Y, so the seed is green.",
        ],
        answer: "Round and green",
      },
      practiceSet: [
        { prompt: "Which kind of plant is the rarest in the F2 of a two-trait cross?", answer: "The one with both recessive forms (1 in 16)" },
        { prompt: "Name the two new combinations in F2 of tall round × dwarf wrinkled.", answer: "Tall wrinkled and dwarf round" },
        { prompt: "What does the appearance of new combinations in F2 prove?", answer: "That the two traits are inherited independently" },
      ],
      pyqExampleId: "607a714a-79ca-4252-88f9-8cc3663ceeb0",
      traps: [
        {
          title: "The wrong ratio for two traits",
          body: "One trait gives 3 : 1 in F2; two traits give 9 : 3 : 3 : 1. The board's 2025 MCQ put 9 : 3 : 3 : 1 among the options for a one-trait question.",
        },
        {
          title: "A small letter read as the trait",
          body: "Rr is round, not wrinkled: one capital letter wins. A seed is wrinkled only when it is rr, and green only when it is yy.",
        },
        {
          title: "New combinations left out",
          body: "Independent inheritance is shown by the NEW kinds in F2. Naming only the two parent types misses the point of the cross.",
        },
      ],
    },
  ],
};
