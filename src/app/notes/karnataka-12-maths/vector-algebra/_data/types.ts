import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_VA_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Vectors",
  title: "Types of Vectors",
  oneLineDefinition:
    "A vector has a size and a direction; its size is the magnitude, and dividing a vector by its magnitude gives the unit vector pointing the same way.",
  whyItMatters:
    "2 questions, both one-mark MCQs. The 2024 paper asked for the unit vector in the direction of i + j + 2k, and 2026 Exam 1 asked when λ times a vector of magnitude a is a unit vector. Both are a line of working once you know that magnitudes multiply.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamva-unitvec",
      name: "Magnitude and the unit vector along a vector",
      intuition:
        "Think of an arrow 9 cm long. Shrink it to 1 cm without turning it and you have its unit vector: same direction, length exactly 1. To shrink it you divide by its own length.",
      definition:
        "- A **vector** is a quantity with magnitude and direction, drawn as a directed line segment from an initial point to a terminal point. A **scalar** (mass, time, speed) has magnitude only.\n" +
        "- The **magnitude** of \\(\\vec{a} = a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}\\) is \\(|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}\\). It is never negative.\n" +
        "- **Zero vector**: initial and terminal points coincide, magnitude 0. **Unit vector**: magnitude 1. **Coinitial**: same initial point. **Collinear**: parallel to one line, whatever their lengths. **Equal**: same magnitude and same direction. **Negative** of \\(\\vec{a}\\): same magnitude, opposite direction.\n" +
        "- The unit vector in the direction of a non-zero \\(\\vec{a}\\) is \\(\\hat{a} = \\dfrac{\\vec{a}}{|\\vec{a}|}\\). Every component is divided by the same number, so every sign stays as it was.",
      formula: {
        label: "Unit vector",
        latex: "\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}, \\quad |\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}",
      },
      authoredExample: {
        prompt: "Find the unit vector in the direction of \\(\\vec{p} = 8\\hat{i} + \\hat{j} - 4\\hat{k}\\).",
        steps: [
          "Magnitude: \\(|\\vec{p}| = \\sqrt{64 + 1 + 16} = \\sqrt{81} = 9\\).",
          "Divide each component by 9: \\(\\hat{p} = \\dfrac{8}{9}\\hat{i} + \\dfrac{1}{9}\\hat{j} - \\dfrac{4}{9}\\hat{k}\\).",
          "Check: \\(\\dfrac{64 + 1 + 16}{81} = 1\\).",
        ],
        answer: "\\(\\dfrac{1}{9}(8\\hat{i} + \\hat{j} - 4\\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Find the unit vector in the direction of \\(12\\hat{i} - 5\\hat{k}\\).",
        steps: ["The magnitude is \\(\\sqrt{144 + 25} = 13\\); divide both components by 13."],
        answer: "\\(\\dfrac{12}{13}\\hat{i} - \\dfrac{5}{13}\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the unit vector in the direction of \\(2\\hat{i} - 10\\hat{j} + 11\\hat{k}\\).", answer: "\\(\\dfrac{2}{15}\\hat{i} - \\dfrac{2}{3}\\hat{j} + \\dfrac{11}{15}\\hat{k}\\), since the magnitude is \\(\\sqrt{225} = 15\\)" },
        { prompt: "Is \\(\\hat{j} + \\hat{k}\\) a unit vector?", answer: "No. Its magnitude is \\(\\sqrt{2}\\), not 1" },
        { prompt: "True or false: two collinear vectors always have the same magnitude.", answer: "False. Collinear vectors only lie along parallel lines; one can be any multiple of the other" },
      ],
      pyqExampleId: "587cc122-b002-4cfe-a43e-6bad32b399af",
      traps: [
        {
          title: "Changing a sign while dividing",
          body: "Dividing by the magnitude never changes a sign. If the vector has \\(-4\\hat{k}\\), its unit vector has \\(-\\dfrac{4}{9}\\hat{k}\\). An option with a sign flipped points another way and is a different vector.",
        },
        {
          title: "Dividing by the square of the magnitude",
          body: "The divisor is \\(|\\vec{a}|\\), the square root. For \\(8\\hat{i} + \\hat{j} - 4\\hat{k}\\) divide by 9, not by 81. An option with the sum of squares underneath is a trap.",
        },
        {
          title: "A unit vector of the zero vector",
          body: "\\(\\vec{0}\\) has magnitude 0, so \\(\\dfrac{\\vec{0}}{0}\\) means nothing. Only a non-zero vector has a unit vector.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamva-scale",
      name: "Multiplying a vector by a scalar",
      intuition:
        "Multiplying an arrow by 3 makes it three times as long. Multiplying by minus 3 does the same and then turns it round. The length always grows by the size of the number, ignoring its sign.",
      definition:
        "- For a scalar \\(\\lambda\\), \\(\\lambda\\vec{a}\\) has magnitude \\(|\\lambda\\vec{a}| = |\\lambda|\\,|\\vec{a}|\\).\n" +
        "- \\(\\lambda > 0\\): same direction as \\(\\vec{a}\\). \\(\\lambda < 0\\): opposite direction. \\(\\lambda = 0\\): the zero vector.\n" +
        "- In components, \\(\\lambda\\vec{a} = \\lambda a_1\\hat{i} + \\lambda a_2\\hat{j} + \\lambda a_3\\hat{k}\\).\n" +
        "- \\(\\lambda\\vec{a}\\) is a unit vector exactly when \\(|\\lambda|\\,|\\vec{a}| = 1\\), that is \\(|\\vec{a}| = \\dfrac{1}{|\\lambda|}\\), or \\(\\lambda = \\pm\\dfrac{1}{|\\vec{a}|}\\).\n" +
        "- Two vectors are collinear exactly when one is a scalar multiple of the other, \\(\\vec{b} = \\lambda\\vec{a}\\).",
      formula: {
        label: "Magnitude of a scalar multiple",
        latex: "|\\lambda\\vec{a}| = |\\lambda|\\,|\\vec{a}|",
        symbols: [
          { symbol: "\\(\\lambda\\)", meaning: "any real number (a scalar)" },
          { symbol: "\\(|\\lambda|\\)", meaning: "the size of that number, without its sign" },
        ],
      },
      authoredExample: {
        prompt: "A vector \\(\\vec{a}\\) has magnitude 5. Find every value of \\(\\lambda\\) for which \\(\\lambda\\vec{a}\\) is a unit vector.",
        steps: [
          "\\(|\\lambda\\vec{a}| = |\\lambda| \\times 5\\).",
          "For a unit vector, \\(5|\\lambda| = 1\\), so \\(|\\lambda| = \\dfrac{1}{5}\\).",
          "Both signs work: one points along \\(\\vec{a}\\), the other against it.",
        ],
        answer: "\\(\\lambda = \\dfrac{1}{5}\\) or \\(\\lambda = -\\dfrac{1}{5}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(|\\vec{a}| = 6\\), find the magnitude of \\(-\\dfrac{1}{3}\\vec{a}\\) and say which way it points.",
        steps: ["\\(\\left|-\\dfrac{1}{3}\\right| \\times 6 = 2\\); the negative scalar turns it round."],
        answer: "Magnitude 2, opposite to \\(\\vec{a}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(x\\) if \\(x(2\\hat{i} - \\hat{j} + 2\\hat{k})\\) is a unit vector.", answer: "\\(x = \\pm\\dfrac{1}{3}\\), since \\(|2\\hat{i} - \\hat{j} + 2\\hat{k}| = 3\\)" },
        { prompt: "If \\(4\\vec{a}\\) is a unit vector, find \\(|\\vec{a}|\\).", answer: "\\(\\dfrac{1}{4}\\)" },
      ],
      pyqExampleId: "129d8832-3129-4cc4-bbe5-b8d1c2cae154",
      traps: [
        {
          title: "A negative magnitude",
          body: "\\(|-4\\vec{a}| = 4|\\vec{a}|\\), never \\(-4|\\vec{a}|\\). The scalar's size \\(|\\lambda|\\) multiplies the length; its sign only sets the direction.",
        },
        {
          title: "Picking λ = 1",
          body: "\\(\\lambda = 1\\) makes \\(\\lambda\\vec{a}\\) a unit vector only when \\(\\vec{a}\\) was already a unit vector. The general condition ties \\(\\lambda\\) to the magnitude: \\(|\\lambda|\\,|\\vec{a}| = 1\\).",
        },
      ],
    },
  ],
};
