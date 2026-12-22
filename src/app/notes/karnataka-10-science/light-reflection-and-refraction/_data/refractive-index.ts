import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LR_REFRACTIVE_INDEX_NOTE: SubtopicNote = {
  subtopicName: "Refractive Index",
  title: "Refractive Index and the Speed of Light",
  oneLineDefinition:
    "The refractive index of a medium is the speed of light in air (or vacuum) divided by the speed of light in the medium; the higher it is, the slower light travels in that medium.",
  whyItMatters:
    "1 question: in 2023 the paper gave the refractive index of benzene and the speed of light in air and asked the speed of light in benzene.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktslr-index",
      name: "Absolute and relative refractive index",
      intuition:
        "The refractive index is a slowness number. A value of 1 means light goes at full speed; a value of 2 would mean it goes at half speed. Divide the speed in air by the index to get the speed in the medium.",
      definition:
        "- **Absolute refractive index** of a medium m: \\(n_m = \\dfrac{c}{v}\\), where c is the speed of light in vacuum (\\(3 \\times 10^8\\) m/s, almost the same in air) and v is its speed in the medium.\n" +
        "- **Relative refractive index** of medium 2 with respect to medium 1: \\(n_{21} = \\dfrac{v_1}{v_2}\\).\n" +
        "- It is a ratio of two speeds, so it has **no unit**.\n" +
        "- Some values: water 1.33, kerosene 1.44, crown glass 1.52, diamond 2.42 (the highest in the NCERT table).\n" +
        "- The medium with the higher refractive index is **optically denser**.",
      formula: {
        label: "Refractive index",
        latex: "n_m = \\frac{c}{v}, \\qquad n_{21} = \\frac{v_1}{v_2}",
        symbols: [
          { symbol: "\\(c\\)", meaning: "speed of light in vacuum or air" },
          { symbol: "\\(v\\)", meaning: "speed of light in the medium" },
        ],
      },
      authoredExample: {
        prompt: "The refractive index of diamond is 2.42. Find the speed of light in diamond. (Speed of light in air = \\(3 \\times 10^8\\) m/s.)",
        steps: [
          "Given: \\(n = 2.42\\), \\(c = 3 \\times 10^8\\) m/s.",
          "Formula: \\(n = \\dfrac{c}{v}\\), so \\(v = \\dfrac{c}{n}\\).",
          "Substitution: \\(v = \\dfrac{3 \\times 10^8}{2.42} = 1.24 \\times 10^8\\) m/s.",
        ],
        answer: "About 1.24 × 10⁸ m/s",
      },
      selfCheckExample: {
        prompt: "Light travels at \\(2.25 \\times 10^8\\) m/s in water. Find the refractive index of water.",
        steps: [
          "\\(n = \\dfrac{c}{v} = \\dfrac{3 \\times 10^8}{2.25 \\times 10^8}\\).",
          "\\(n = 1.33\\), with no unit.",
        ],
        answer: "1.33",
      },
      practiceSet: [
        { prompt: "What is the unit of refractive index?", answer: "It has no unit; it is a ratio of two speeds" },
        { prompt: "Which is optically denser: kerosene (1.44) or crown glass (1.52)?", answer: "Crown glass" },
        { prompt: "The refractive index of glass with respect to air is 1.6. What is the speed of light in the glass?", answer: "1.875 × 10⁸ m/s" },
      ],
      pyqExampleId: "cdddbc4b-05db-4615-8f12-9e967d348d46",
      traps: [
        {
          title: "Multiplying instead of dividing",
          body: "Light is slower in a medium than in air, so the speed in the medium must come out smaller than \\(3 \\times 10^8\\) m/s. If your answer is bigger, you multiplied by n instead of dividing.",
        },
        {
          title: "A unit given to refractive index",
          body: "Refractive index is a pure number. Writing m/s after it loses the mark.",
        },
      ],
    },
  ],
};
