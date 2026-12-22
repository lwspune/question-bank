import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_VA_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Vectors",
  title: "Types of Vectors",
  oneLineDefinition:
    "A vector is a quantity with both a size and a direction; its size is the magnitude, and a vector of magnitude 1 is a unit vector.",
  whyItMatters:
    "5 questions, four of them one-mark parts and one a 2-mark answer. The 2026 paper asked for the word vector in a blank and whether two collinear vectors are always equal in magnitude (false). The value of x that makes x(i + j + k) a unit vector was set in 2023 for 2 marks and again in 2024 for 1 mark, and 2023 also asked the length of i + j + k.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpmva-kinds",
      name: "What a vector is and its kinds",
      intuition:
        "A number like 5 kg says only how much. A push of 5 newtons towards the north says how much and which way. Anything that needs both answers is a vector, and the kinds of vectors are just names for how two arrows compare.",
      definition:
        "- **Vector**: a quantity that has magnitude as well as direction. A directed line segment AB is a vector; A is its initial point and B its terminal point.\n" +
        "- **Scalar**: a quantity with magnitude only, such as mass, time, distance or speed.\n" +
        "- The **magnitude** of \\(\\overrightarrow{AB}\\) is the distance from A to B, written \\(|\\overrightarrow{AB}|\\). It is never negative.\n" +
        "- The kinds below compare arrows by length and by line. Collinear asks only about the line, never about the length.",
      table: {
        columns: ["Kind", "What it means", "Example"],
        rows: [
          {
            cells: ["Zero vector", "Initial and terminal points are the same; magnitude 0, no fixed direction", "\\(\\overrightarrow{AA}\\), written \\(\\vec{0}\\)"],
          },
          {
            cells: ["Unit vector", "Magnitude exactly 1", "\\(\\hat{i}\\), \\(\\hat{j}\\), \\(\\hat{k}\\)"],
          },
          {
            cells: ["Coinitial vectors", "Two or more vectors with the same initial point", "\\(\\overrightarrow{OP}\\) and \\(\\overrightarrow{OQ}\\)"],
          },
          {
            cells: ["Collinear vectors", "Parallel to the same line, whatever their magnitudes and directions", "\\(\\vec{p}\\), \\(3\\vec{p}\\) and \\(-\\vec{p}\\)"],
            pyqExampleId: "c4d88523-3718-4602-9384-e5f5bd24bbb3",
            noteAmber: "Board 2026 asked whether two collinear vectors are always equal in magnitude. False: one can be any multiple of the other.",
          },
          {
            cells: ["Equal vectors", "Same magnitude and same direction, wherever they start", "\\(\\overrightarrow{AB} = \\overrightarrow{DC}\\) in parallelogram ABCD"],
          },
          {
            cells: ["Negative of a vector", "Same magnitude, opposite direction", "\\(\\overrightarrow{BA} = -\\overrightarrow{AB}\\)"],
          },
        ],
        caption: "Collinear needs only the same line. Equal needs the same length and the same direction as well.",
      },
      pyqExampleId: "c4d88523-3718-4602-9384-e5f5bd24bbb3",
      practiceSet: [
        { prompt: "Is temperature a scalar or a vector?", answer: "A scalar: it has a size but no direction" },
        { prompt: "True or false: two equal vectors must start at the same point.", answer: "False. Equal vectors need the same magnitude and direction only; their initial points can differ" },
        { prompt: "True or false: two collinear vectors of the same magnitude are always equal.", answer: "False. They may point in opposite directions, like \\(\\vec{p}\\) and \\(-\\vec{p}\\)" },
      ],
      traps: [
        {
          title: "Collinear is not equal",
          body: "Collinear vectors lie along one line, but one may be 5 times as long as the other or point the other way. Only equal vectors must match in length and direction.",
        },
        {
          title: "The blank wants the exact word",
          body: "A quantity with magnitude and direction is a **vector**. Writing \"scalar\" or \"directed quantity\" loses the mark; a scalar has magnitude only.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmva-length",
      name: "Magnitude, and making a vector unit",
      intuition:
        "The length of an arrow in space is Pythagoras used in three directions at once: square each component, add them, take the square root. A unit vector is any arrow whose length works out to exactly 1.",
      definition:
        "- For \\(\\vec{a} = a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}\\), \\(|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}\\).\n" +
        "- A minus sign disappears when squared: \\(|-2\\hat{i}| = 2\\).\n" +
        "- Multiplying by a scalar multiplies the length by its size: \\(|\\lambda\\vec{a}| = |\\lambda|\\,|\\vec{a}|\\).\n" +
        "- So \\(\\lambda\\vec{a}\\) is a unit vector when \\(|\\lambda|\\,|\\vec{a}| = 1\\), which gives two values, \\(\\lambda = \\pm\\dfrac{1}{|\\vec{a}|}\\).",
      formula: {
        label: "Magnitude",
        latex: "|a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}, \\quad |\\lambda\\vec{a}| = |\\lambda|\\,|\\vec{a}|",
      },
      authoredExample: {
        prompt: "Find the magnitude of \\(\\vec{a} = 4\\hat{i} - 4\\hat{j} + 7\\hat{k}\\).",
        steps: [
          "Square each component: \\(16\\), \\(16\\), \\(49\\).",
          "Add: \\(16 + 16 + 49 = 81\\).",
          "Take the square root: \\(|\\vec{a}| = \\sqrt{81} = 9\\).",
        ],
        answer: "9",
      },
      selfCheckExample: {
        prompt: "Show that \\(\\dfrac{1}{2}\\hat{i} + \\dfrac{1}{2}\\hat{j} + \\dfrac{1}{\\sqrt{2}}\\hat{k}\\) is a unit vector.",
        steps: ["Squares: \\(\\dfrac{1}{4} + \\dfrac{1}{4} + \\dfrac{1}{2} = 1\\), and the square root of 1 is 1."],
        answer: "Its magnitude is 1, so it is a unit vector",
      },
      practiceSet: [
        { prompt: "Find \\(|-2\\hat{i} + \\hat{j} - 2\\hat{k}|\\).", answer: "3" },
        { prompt: "Find \\(|5\\hat{j} - 12\\hat{k}|\\).", answer: "13" },
        { prompt: "If \\(|\\vec{a}| = 4\\), find \\(|-3\\vec{a}|\\).", answer: "12" },
      ],
      pyqExampleId: "7aa0cc7a-737d-4d8d-908c-cf0abb9cdc83",
      traps: [
        {
          title: "Only one value of the scalar",
          body: "\\(|\\lambda|\\,|\\vec{a}| = 1\\) has a plus and a minus solution. Both make a unit vector, one pointing each way along the line. Give both.",
        },
        {
          title: "Adding the components",
          body: "\\(|4\\hat{i} - 4\\hat{j} + 7\\hat{k}|\\) is \\(\\sqrt{16 + 16 + 49}\\), not \\(4 - 4 + 7\\). Square first, then add, then take the root.",
        },
      ],
    },
  ],
};
