import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_GROWTH_CURVE_NOTE: SubtopicNote = {
  subtopicName: "Growth Curve",
  title: "Growth Curve: Linear, Exponential and Sigmoid",
  oneLineDefinition:
    "The three kinds of growth curve, the S-shaped (sigmoid) curve of lag, log and stationary phases, and the grand period of growth.",
  whyItMatters:
    "2 questions: one from 9 April 2025 Shift I (label A, B and C on a drawn curve: lag, exponential, stationary) and one from 25 April 2026 Shift I (which graph explains the three phases: sigmoid). Know the order of the phases on the S and both are quick.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpg-sigmoid",
      name: "The sigmoid growth curve",
      intuition:
        "Plot a plant's size against time and you get an S. At first it hardly rises (cells are still dividing), then it climbs steeply (cells elongate), then it flattens (cells mature). The bottom bend, the steep middle and the flat top are the three phases of growth.",
      definition:
        "A **growth curve** is a graph of total growth against time. There are three types: **linear, exponential and sigmoid**.\n\n" +
        "- **Arithmetic growth** gives a **linear** curve; **geometric growth** gives an **exponential** (J-shaped) curve.\n" +
        "- For the three phases of growth the rate differs: **lag phase** slow, **exponential (log) phase** faster and reaching its maximum, **stationary phase** gradually slowing down.\n" +
        "- Plotting growth against time across all three phases gives an **S-shaped (sigmoid)** curve.\n" +
        "- The total time needed for all the phases is the **grand period of growth**.",
      table: {
        columns: ["Part of the S", "Phase", "Rate of growth", "Matching cell phase"],
        rows: [
          {
            cells: ["Lower bend (first)", "Lag", "Slow", "Cell division"],
            noteAmber: "9 April 2025 Shift I: on the drawn curve, A is the lag phase, B the exponential phase and C the stationary phase.",
            pyqExampleId: "b5bce69d-55f4-4196-8e34-a37e47c6a172",
          },
          { cells: ["Steep middle", "Exponential (log)", "Fastest, reaches maximum", "Cell elongation"] },
          { cells: ["Flat top (last)", "Stationary", "Slows down gradually", "Cell maturation"] },
        ],
      },
      pyqExampleId: "d582882d-2f10-4465-a788-2cda1a591cfe",
      selfCheckExample: {
        prompt: "On a growth curve, the part between the first bend and the flat top rises most steeply. Name that phase and say what the cells are doing there.",
        steps: [
          "The steepest rise is the exponential, or log, phase.",
          "It matches cell elongation, when cells take in water and enlarge fast.",
        ],
        answer: "The exponential (log) phase; the cells are elongating.",
      },
      practiceSet: [
        { prompt: "Name the three types of growth curve.", answer: "Linear, exponential and sigmoid" },
        { prompt: "What is the total time needed for all phases of growth called?", answer: "The grand period of growth" },
        { prompt: "What shape of curve does geometric growth give?", answer: "Exponential (J-shaped)" },
        { prompt: "Which phase of the sigmoid curve comes last?", answer: "The stationary phase" },
      ],
      traps: [
        {
          title: "Three phases make an S, not a J",
          body: "A **J-shaped** curve is geometric growth that has not levelled off. Once the **stationary phase** is added, the curve bends over into an **S (sigmoid)**. For a question on all three phases, pick sigmoid.",
        },
        {
          title: "Lag comes first, stationary last",
          body: "Options reorder the labels (stationary, log, lag). Read the curve from the left: **lag, then log, then stationary**.",
        },
      ],
    },
  ],
};
