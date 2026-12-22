import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LR_REFRACTIVE_INDEX_NOTE: SubtopicNote = {
  subtopicName: "Refractive Index",
  title: "Refractive Index: What the Number Means",
  oneLineDefinition:
    "Refractive index tells how many times slower light moves in a medium than in air or vacuum: the speed in air divided by the speed in the medium. A larger value means an optically denser medium.",
  whyItMatters:
    "1 question, a 2-mark Q15 in 2024: the refractive index of diamond is given, and you must say what that statement means. The answer is the speed ratio in words, so learn the definition well enough to say it in a sentence.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtslr-index-meaning",
      name: "Refractive index as a ratio of speeds",
      intuition:
        "Think of the refractive index as a slowness number. Air scores about 1. A medium that scores 2 makes light travel at half its speed in air. The bigger the number, the slower the light and the more it bends.",
      definition:
        "- **Absolute refractive index (n):** the speed of light in vacuum (c) divided by the speed of light in the medium (v). It is simply called the refractive index.\n" +
        "- Light travels fastest in vacuum, at \\(3 \\times 10^8\\) m/s. In air it is only a little slower, so air is used in place of vacuum.\n" +
        "- \"The refractive index of a medium is 1.6\" means: **light travels 1.6 times faster in air than in that medium**, or the speed in air divided by the speed in the medium is 1.6.\n" +
        "- **Relative refractive index** of medium 2 with respect to medium 1: the speed of light in medium 1 divided by the speed of light in medium 2.\n" +
        "- Refractive index is a ratio of two speeds, so it has **no unit**.\n" +
        "- Compare two media: the one with the **higher** refractive index counts as **optically denser**, and light moves **more slowly** through it. Optical density is not mass density: kerosene has a lower mass density than water, yet it is optically denser than water.",
      formula: {
        label: "Refractive index",
        latex: "n_m = \\frac{c}{v} \\qquad n_{21} = \\frac{v_1}{v_2}",
        symbols: [
          { symbol: "\\(c\\)", meaning: "speed of light in vacuum (or air)" },
          { symbol: "\\(v\\)", meaning: "speed of light in the medium" },
          { symbol: "\\(n_{21}\\)", meaning: "refractive index of medium 2 with respect to medium 1" },
        ],
      },
      authoredExample: {
        prompt: "The refractive index of turpentine oil is 1.47. Find the speed of light in it. (Speed of light in air = \\(3 \\times 10^8\\) m/s.)",
        steps: [
          "Given: \\(n = 1.47\\), \\(c = 3 \\times 10^8\\) m/s.",
          "Formula: \\(n = \\frac{c}{v}\\), so \\(v = \\frac{c}{n}\\).",
          "Substitution: \\(v = \\frac{3 \\times 10^8}{1.47}\\).",
          "\\(v \\approx 2.04 \\times 10^8\\) m/s.",
        ],
        answer: "About \\(2.04 \\times 10^8\\) m/s",
      },
      selfCheckExample: {
        prompt: "Light travels at \\(2.25 \\times 10^8\\) m/s in a liquid. Find the refractive index of the liquid. (Speed of light in air = \\(3 \\times 10^8\\) m/s.)",
        steps: [
          "\\(n = \\frac{c}{v} = \\frac{3 \\times 10^8}{2.25 \\times 10^8}\\).",
          "\\(n = \\frac{3}{2.25} \\approx 1.33\\).",
        ],
        answer: "About 1.33",
      },
      practiceSet: [
        { prompt: "What is the unit of refractive index?", answer: "It has no unit" },
        { prompt: "Crown glass has refractive index 1.52 and kerosene 1.44. In which is light slower?", answer: "Crown glass, because its refractive index is larger" },
        { prompt: "Ice has refractive index 1.31 and water 1.33. Which is optically denser?", answer: "Water" },
      ],
      pyqExampleId: "cb1f98ab-bcd4-462d-b0f4-3f2cc69c7bf3",
      traps: [
        {
          title: "Saying light is faster in the medium",
          body: "A refractive index above 1 means light is slower in the medium. \"Light is 1.6 times faster in the medium\" turns the meaning upside down.",
        },
        {
          title: "Giving it a unit",
          body: "Refractive index is one speed divided by another, so the units cancel. Writing m/s after it is wrong.",
        },
        {
          title: "Optically denser means heavier",
          body: "A medium in which light goes slowly need not be heavy. Kerosene has less mass density than water, yet light is slower in it.",
        },
      ],
    },
  ],
};
