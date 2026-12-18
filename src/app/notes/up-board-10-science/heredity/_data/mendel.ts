import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_HE_MENDEL_NOTE: SubtopicNote = {
  subtopicName: "Inherited Traits and Mendel's Experiments",
  title: "Mendel and the Inheritance of Traits",
  oneLineDefinition:
    "Mendel crossed pea plants with contrasting traits and found that each trait is set by a pair of factors, one from each parent; the dominant factor shows in the first generation and the recessive one reappears in a 3 : 1 ratio in the second.",
  whyItMatters:
    "10 questions, eight of them MCQs, nearly all from 2025. Three are about Mendel himself (where he studied, his plant), four about his crosses (the F1 of tall × dwarf twice, the genotype of a pure dwarf and of pure round seeds) and one about which traits are dominant. The written ones are a note on Mendel (2025) and the difference between dominant and recessive traits (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utshe-mendel-life",
      name: "Mendel and his experiments",
      intuition:
        "Mendel chose the garden pea for good reasons: it grows fast, makes many seeds, normally pollinates itself, and comes in clear either-or forms like tall or dwarf, so results are easy to count.",
      definition:
        "- **Gregor Johann Mendel** (1822 to 1884), an Austrian monk, is the **father of genetics**. He studied science and mathematics at the **University of Vienna**.\n" +
        "- He worked on the **garden pea** (Pisum sativum), with seven pairs of contrasting traits such as tall or dwarf plant, round or wrinkled seed, yellow or green seed, violet or white flower.\n" +
        "- **Monohybrid cross** (one trait): tall × dwarf gave all tall plants in F1, and tall and dwarf in the ratio 3 : 1 in F2.\n" +
        "- **Dihybrid cross** (two traits): round yellow × wrinkled green gave all round yellow in F1, and four kinds in the ratio 9 : 3 : 3 : 1 in F2. So the two traits are inherited independently.",
      table: {
        columns: ["Trait", "Dominant", "Recessive"],
        rows: [
          { cells: ["Stem height", "Tall (long)", "Dwarf"] },
          { cells: ["Seed shape", "Round", "Wrinkled"] },
          { cells: ["Seed (cotyledon) colour", "Yellow", "Green"] },
          { cells: ["Flower colour", "Violet", "White"] },
        ],
      },
      practiceSet: [
        { prompt: "On which plant did Mendel do his experiments?", answer: "The garden pea (Pisum sativum)" },
        { prompt: "What is the F2 ratio of a dihybrid cross?", answer: "9 : 3 : 3 : 1" },
        { prompt: "Who is called the father of genetics?", answer: "Gregor Johann Mendel" },
      ],
      pyqExampleId: "758decd5-efe1-4ec9-89b2-6cd5bcf70891",
      traps: [
        {
          title: "Green seeds as dominant",
          body: "In peas YELLOW seed colour and ROUND shape are dominant; green and wrinkled are recessive.",
        },
        {
          title: "Ratios swapped",
          body: "3 : 1 is the monohybrid F2 ratio; 9 : 3 : 3 : 1 is the dihybrid. A note on Mendel should give both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utshe-monohybrid",
      name: "Monohybrid cross and genotypes",
      intuition:
        "Each plant carries two copies of the height factor and passes on one of them. Write the two copies as letters, a capital for the dominant form, and the outcome of any cross is just the ways the letters can pair up.",
      definition:
        "- Each trait is controlled by a **pair of factors (genes)**, one from each parent. A capital letter is the dominant form (T, tall); a small letter the recessive (t, dwarf).\n" +
        "- **Pure (true-breeding)** plants have two same copies: TT (pure tall), tt (pure dwarf). A **hybrid** has Tt and looks tall.\n" +
        "- The same letters apply to other traits: RR is pure round seeds, rr pure wrinkled.\n" +
        "- **Genotype** is the pair of factors (TT, Tt, tt); **phenotype** is what is seen (tall or dwarf).",
      formula: {
        label: "Self-crossing the hybrid",
        latex: "\\text{Tt} \\times \\text{Tt} \\rightarrow 1\\,\\text{TT} : 2\\,\\text{Tt} : 1\\,\\text{tt} \\;=\\; 3 \\text{ tall} : 1 \\text{ dwarf}",
      },
      authoredExample: {
        prompt: "A hybrid tall pea plant (Tt) is self-pollinated and gives 400 seeds. About how many plants will be dwarf, and how many of the tall ones will be pure?",
        steps: [
          "Each parent gives T or t with equal chance: TT, Tt, tT, tt.",
          "Only tt is dwarf: one quarter, so about 400 ÷ 4 = 100 dwarf plants.",
          "The other 300 are tall; of these one in three (TT) is pure, so about 100 pure tall and 200 hybrid tall.",
        ],
        answer: "About 100 dwarf; of the 300 tall, about 100 are pure (TT)",
      },
      practiceSet: [
        { prompt: "Write the genotype of a pure tall pea plant.", answer: "TT" },
        { prompt: "What will the F1 plants of TT × tt look like?", answer: "All tall (Tt)" },
        { prompt: "What is the genotype ratio in F2 of a monohybrid cross?", answer: "1 TT : 2 Tt : 1 tt" },
      ],
      pyqExampleId: "c94f156c-bcba-4fb6-b555-5453cc7754a2",
      traps: [
        {
          title: "Medium-height F1",
          body: "Tall is fully dominant, so TT × tt gives 100% TALL plants, not medium ones. Mendel's peas show no blending.",
        },
        {
          title: "Letters from the wrong trait",
          body: "T and t stand for height. A question about seed shape uses R and r: pure round is RR.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utshe-dominant",
      name: "Dominant and recessive traits",
      intuition:
        "When two different factors meet in one plant, one of them speaks and the other stays silent. The one that speaks is dominant; the silent one is still there, and shows up again in the next generation when two silent copies meet.",
      definition:
        "- **Dominant trait:** shows even when only one copy of its factor is present (Tt is tall).\n" +
        "- **Recessive trait:** shows only when both copies are recessive (tt is dwarf); it is hidden in the hybrid.",
      table: {
        columns: ["Dominant trait", "Recessive trait"],
        rows: [
          { cells: ["Shows with one copy of the factor", "Shows only with two copies"] },
          { cells: ["Appears in all F1 plants", "Hidden in F1, reappears in F2"] },
          { cells: ["Capital letter: T", "Small letter: t"] },
          { cells: ["Seen in TT and Tt", "Seen only in tt"] },
          { cells: ["Example: tall stem, round seed", "Example: dwarf stem, wrinkled seed"] },
        ],
      },
      practiceSet: [
        { prompt: "In which generation does a recessive trait reappear?", answer: "In F2" },
        { prompt: "Which genotypes show the dominant trait?", answer: "TT and Tt" },
        { prompt: "Is a wrinkled seed a dominant or recessive trait?", answer: "Recessive" },
      ],
      pyqExampleId: "9ed908b1-b25d-4121-bdae-d937e7ff192e",
      traps: [
        {
          title: "Recessive means lost",
          body: "A recessive factor is hidden in the hybrid, not lost. It shows again when two recessive copies come together.",
        },
        {
          title: "Differences without an example",
          body: "\"Differentiate with example\" wants a trait pair, such as tall (dominant) and dwarf (recessive).",
        },
      ],
    },
  ],
};
