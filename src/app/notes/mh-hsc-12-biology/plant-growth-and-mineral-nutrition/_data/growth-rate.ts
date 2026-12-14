import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_GROWTH_RATE_NOTE: SubtopicNote = {
  subtopicName: "Growth Rate and Types of Growth",
  title: "Growth Rate: AGR, RGR, Arithmetic and Geometric Growth",
  oneLineDefinition:
    "Absolute and relative growth rate, how growth is measured, and arithmetic growth (linear) versus geometric growth (exponential).",
  whyItMatters:
    "Three questions, two from the board: define AGR and RGR (2025), and name the growth in which both daughter cells keep dividing (geometric, 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpg-agr-rgr",
      name: "Absolute and relative growth rate",
      intuition:
        "Two leaves each grow 5 cm² in a day. For the 5 cm² leaf that doubles its size; for the 50 cm² leaf it is a small step. Same absolute growth, very different relative growth.",
      definition:
        "**Growth rate** is the increase in growth per unit time (the **efficiency index**).\n\n" +
        "- **Absolute growth rate (AGR):** total growth per unit time, \\(\\text{AGR} = \\frac{dn}{dt}\\).\n" +
        "- **Relative growth rate (RGR):** growth per unit time expressed on a common basis, per unit initial size: \\(\\text{RGR} = \\frac{\\text{AGR}}{n}\\).\n" +
        "- Example: leaves A (5 cm²) and B (50 cm²) each gain 5 cm² a day. AGR is equal; RGR of A is 100% and of B is 10%.\n\n" +
        "Growth is measured as increase in cell number, leaf area, length, fruit volume, girth or dry weight. Instruments: measuring scale, horizontal microscope, **auxanometer** (arc and Pfeffer's), and the **crescograph** of **J. C. Bose**, which magnifies growth 10,000 times.",
      table: {
        columns: ["Leaf", "Initial area", "Gain per day", "RGR"],
        rows: [
          { cells: ["A", "5 cm²", "5 cm²", "100%"] },
          { cells: ["B", "50 cm²", "5 cm²", "10%"] },
        ],
      },
      pyqExampleId: "ed79f553-3b67-4b47-8f32-ac256f83c0ad",
      selfCheckExample: {
        prompt: "A 20 cm² leaf grows to 24 cm² in a day. Find its AGR and RGR.",
        steps: ["AGR = 24 − 20 = 4 cm² per day.", "RGR = 4 ÷ 20 = 0.2, that is 20%."],
        answer: "AGR 4 cm² per day; RGR 20%.",
      },
      practiceSet: [
        { prompt: "Who developed the crescograph?", answer: "Sir J. C. Bose" },
        { prompt: "Define RGR.", answer: "Growth per unit time per unit initial size (AGR divided by the initial value)" },
      ],
      traps: [
        {
          title: "Equal AGR does not mean equal RGR",
          body: "AGR is the **amount** gained; RGR divides it by the **starting size**. A small organ can have a much higher RGR for the same AGR.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbpg-arith-geom",
      name: "Arithmetic and geometric growth",
      intuition:
        "If only one daughter cell keeps dividing, growth adds the same amount each time: a straight line. If both keep dividing, the number doubles each time: a steep curve.",
      definition:
        "- **Arithmetic growth:** after mitosis **one** daughter cell keeps dividing and the other differentiates. Growth increases by a **constant amount** (2, 4, 6, 8 cm). Plotting length against time gives a **linear curve**. Example: a root elongating at a constant rate.\n" +
        "- **Geometric growth:** **both** daughter cells keep dividing. Growth is slow at first, then **exponential**, giving a J-shaped curve, expressed by \\(W_1 = W_0 e^{rt}\\), where \\(W_0\\) is the initial size, \\(W_1\\) the final size, \\(r\\) the growth rate and \\(e\\) the base of natural logarithms.\n" +
        "- An embryo shows both: a geometric phase while all cells divide, then an arithmetic phase.",
      formula: {
        label: "Arithmetic growth",
        latex: "L_t = L_0 + rt",
        symbols: [
          { symbol: "\\(L_t\\)", meaning: "length at time t" },
          { symbol: "\\(L_0\\)", meaning: "length at time zero" },
          { symbol: "\\(r\\)", meaning: "growth rate (constant)" },
          { symbol: "\\(t\\)", meaning: "time of growth" },
        ],
      },
      authoredExample: {
        prompt: "A root is 3 cm long and grows at a constant 0.5 cm per day. How long will it be after 8 days?",
        steps: [
          "\\(L_t = L_0 + rt\\).",
          "\\(L_t = 3 + 0.5 \\times 8 = 3 + 4\\).",
        ],
        answer: "7 cm.",
      },
      pyqExampleId: "078de6b8-00db-49a2-b6ca-83fa9d228b9b",
      selfCheckExample: {
        prompt: "Which type of growth gives a straight-line graph of length against time?",
        steps: ["A constant rate adds the same length each day."],
        answer: "Arithmetic growth.",
      },
      practiceSet: [
        { prompt: "A cell divides and both daughters keep dividing. What growth is this?", answer: "Geometric growth" },
        { prompt: "Give an example of arithmetic growth.", answer: "Elongation of a root at a constant rate" },
      ],
      traps: [
        {
          title: "One daughter or both",
          body: "**Arithmetic**: only **one** daughter cell goes on dividing. **Geometric**: **both** do.",
        },
      ],
    },
  ],
};
