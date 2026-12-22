import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LR_REFRACTIVE_INDEX_NOTE: SubtopicNote = {
  subtopicName: "Refractive Index",
  title: "Refractive Index, Speed of Light and Optical Density",
  oneLineDefinition:
    "The absolute refractive index of a medium is the speed of light in vacuum divided by its speed in that medium; the medium with the larger refractive index is optically denser and slows light more.",
  whyItMatters:
    "5 questions, four of them MCQs. In 2024 the paper asked whether the absolute refractive index of air is more or less than 1. In 2025 it asked for the meaning of absolute refractive index (a written answer) and how the speed of light in air compares with vacuum. In 2026 it asked where light is fastest and which liquid is the optically denser medium.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btslr-n-from-speed",
      name: "Absolute refractive index from the speed of light",
      intuition:
        "Light runs fastest in empty space. Every material slows it down, some a little, some a lot. The refractive index is simply the answer to: how many times slower is light in this material than in vacuum?",
      definition:
        "- Light travels **fastest in vacuum**, at \\(3 \\times 10^8\\) m/s. In **air** it is only **slightly slower**; in water and glass it is much slower.\n" +
        "- The **refractive index of medium 2 with respect to medium 1** is the speed of light in medium 1 divided by its speed in medium 2.\n" +
        "- The **absolute refractive index** of a medium is its refractive index with respect to **vacuum**: \\(n = \\dfrac{c}{v}\\). It is usually just called the refractive index.\n" +
        "- Because air slows light a little, the absolute refractive index of **air is slightly more than 1** (about 1.0003). For most work air is taken as 1.\n" +
        "- A refractive index is a ratio of two speeds, so it has **no unit**. It is never less than 1, since nothing is faster than light in vacuum.",
      formula: {
        label: "Absolute refractive index",
        latex: "n_m = \\frac{c}{v}",
        symbols: [
          { symbol: "\\(c\\)", meaning: "speed of light in vacuum" },
          { symbol: "\\(v\\)", meaning: "speed of light in the medium" },
        ],
      },
      authoredExample: {
        prompt: "The speed of light in diamond is \\(1.24 \\times 10^8\\) m/s. Find the refractive index of diamond. (Speed of light in vacuum \\(= 3 \\times 10^8\\) m/s.)",
        steps: [
          "Given: \\(c = 3 \\times 10^8\\) m/s, \\(v = 1.24 \\times 10^8\\) m/s.",
          "Formula: \\(n = \\dfrac{c}{v}\\).",
          "Substitution: \\(n = \\dfrac{3 \\times 10^8}{1.24 \\times 10^8} = 2.42\\) (to two decimal places).",
          "A refractive index has no unit.",
        ],
        answer: "2.42 (no unit)",
      },
      selfCheckExample: {
        prompt: "The refractive index of a glass is 1.5. Find the speed of light in this glass. (Speed of light in vacuum \\(= 3 \\times 10^8\\) m/s.)",
        steps: [
          "\\(v = \\dfrac{c}{n} = \\dfrac{3 \\times 10^8}{1.5}\\).",
          "\\(v = 2 \\times 10^8\\) m/s.",
        ],
        answer: "\\(2 \\times 10^8\\) m/s",
      },
      practiceSet: [
        { prompt: "The refractive index of a medium is 1.6. Find the speed of light in it.", answer: "\\(\\frac{3 \\times 10^8}{1.6} = 1.875 \\times 10^8\\) m/s" },
        { prompt: "What is the unit of refractive index?", answer: "It has no unit; it is a ratio of two speeds" },
        { prompt: "Can the absolute refractive index of a material be less than 1? Why?", answer: "No: light is fastest in vacuum, so c/v is never less than 1" },
      ],
      pyqExampleId: "5fbdf2ec-8e23-4e7e-96bc-bda3a95f2733",
      traps: [
        {
          title: "Air's refractive index is exactly 1",
          body: "Light is a little slower in air than in vacuum, so air's absolute refractive index is slightly more than 1, about 1.0003. We take it as 1 only to make sums easy.",
        },
        {
          title: "Turning the ratio upside down",
          body: "n is the speed in vacuum divided by the speed in the medium, c/v. Writing v/c gives a number below 1, which no material has.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslr-denser-rarer",
      name: "Optically denser and rarer media",
      intuition:
        "Kerosene floats on water, so by weight it is the lighter liquid. Yet light slows down more in kerosene. For light, what counts is not how heavy a material is but how much it slows light, and that is its optical density.",
      definition:
        "- Of two media, the one with the **larger refractive index** is **optically denser**; the other is **optically rarer**.\n" +
        "- Light is **slower** in the optically denser medium. Going from rarer to denser it bends **towards** the normal; from denser to rarer, **away** from it.\n" +
        "- **Optical density is not mass density.** Kerosene has a larger refractive index than water, so it is optically denser, though its mass density is less than water's.\n" +
        "- The values below are from NCERT's table. You need not learn them by heart; learn how to compare two of them.",
      table: {
        columns: ["Medium", "Absolute refractive index", "Speed of light compared with water"],
        rows: [
          { cells: ["Air", "1.0003", "Faster"] },
          { cells: ["Ice", "1.31", "Faster"] },
          { cells: ["Water", "1.33", "Same"] },
          { cells: ["Alcohol", "1.36", "Slower"] },
          {
            cells: ["Kerosene", "1.44", "Slower"],
            noteAmber: "Board 2026 asked which is optically denser: kerosene, not water.",
          },
          { cells: ["Crown glass", "1.52", "Slower"] },
          { cells: ["Diamond", "2.42", "Slowest of these"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is optically denser: alcohol (n = 1.36) or crown glass (n = 1.52)?", answer: "Crown glass, because its refractive index is larger" },
        { prompt: "In which of these does light travel fastest: ice, water or diamond?", answer: "Ice, because it has the smallest refractive index of the three" },
        { prompt: "A ray passes from crown glass into water. Does it bend towards or away from the normal?", answer: "Away from the normal: it goes from optically denser to rarer" },
      ],
      pyqExampleId: "9de8c08f-f998-4fd2-932d-1b5bb3594682",
      traps: [
        {
          title: "Heavier means optically denser",
          body: "Mass density and optical density are different. Kerosene is lighter than water but optically denser, because its refractive index is larger.",
        },
        {
          title: "Denser medium, faster light",
          body: "It is the other way round: light is slowest in the medium with the largest refractive index.",
        },
      ],
    },
  ],
};
