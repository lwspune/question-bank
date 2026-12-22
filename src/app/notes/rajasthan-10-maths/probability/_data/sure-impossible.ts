import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_PR_SURE_NOTE: SubtopicNote = {
  subtopicName: "Sure, Impossible and Complementary Events",
  title: "Sure, Impossible and Complementary Events: 0, 1 and P(not E)",
  oneLineDefinition:
    "An impossible event has probability 0, a sure event has probability 1, every probability lies from 0 to 1, and an event and its complement add to 1.",
  whyItMatters:
    "5 questions, all one-mark parts, from 2024 to 2026. Two blanks asked for the probability of an impossible event (a die showing more than 6 in 2024, and the plain definition in 2026). An MCQ in 2025 asked which number cannot be a probability. The complement rule came twice: P(not E) from P(E) = 0.05 (2024 MCQ) and the other player's chance of winning a match (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtmpr-zero-to-one",
      name: "Impossible, sure and the range from 0 to 1",
      intuition:
        "If no outcome suits the event, the top of the fraction is 0, so the probability is 0. If every outcome suits it, the top equals the bottom, so the probability is 1. Any other event sits in between, because the favourable outcomes can never be more than all the outcomes.",
      definition:
        "- An event that **cannot happen** is an **impossible event**: \\(P(E) = 0\\).\n" +
        "- An event that **must happen** is a **sure** (certain) event: \\(P(E) = 1\\).\n" +
        "- For every event, \\(0 \\le P(E) \\le 1\\).\n" +
        "- So a probability can never be negative, and never more than 1. A fraction like \\(\\dfrac{5}{4}\\), a decimal like 1.2 or a percentage over 100% cannot be a probability.",
      table: {
        columns: ["Event (one die thrown)", "Favourable outcomes", "Probability"],
        rows: [
          {
            cells: ["Getting 8", "None", "0, an impossible event"],
            noteAmber: "Board 2026 asked the probability of an impossible event; Board 2024 asked it for a number past the top face of a die.",
            pyqExampleId: "fb5d3a83-f064-418d-b0fd-59d1abf7c274",
          },
          {
            cells: ["Getting a number less than 7", "1, 2, 3, 4, 5, 6", "1, a sure event"],
          },
          {
            cells: ["Getting an even number", "2, 4, 6", "\\(\\dfrac{1}{2}\\), between 0 and 1"],
          },
          {
            cells: ["Any event at all", "From none up to all six", "From 0 up to 1, never outside"],
            noteAmber: "Board 2025 asked which of four numbers cannot be a probability.",
            pyqExampleId: "e22422c9-24ba-410f-a02f-53feb4b1530d",
          },
        ],
      },
      pyqExampleId: "fb5d3a83-f064-418d-b0fd-59d1abf7c274",
      practiceSet: [
        {
          prompt: "Can 1.08 be the probability of an event? Give a reason.",
          answer: "No. A probability is never more than 1, and 1.08 is more than 1.",
        },
        {
          prompt: "Fill in the blank: the probability of a sure event is ______.",
          answer: "1",
        },
        {
          prompt: "A bag holds only blue balls. One ball is drawn. What is the probability that it is blue, and what kind of event is this?",
          answer: "1, a sure event, because every ball in the bag is blue.",
        },
      ],
      traps: [
        {
          title: "Picking the improper fraction",
          body: "Of four choices, the one that cannot be a probability is the one below 0 or above 1. Check each fraction: if the top is bigger than the bottom, it is more than 1.",
        },
        {
          title: "Saying \"impossible\" is 1 or \"sure\" is 0",
          body: "Impossible means no favourable outcome, so 0. Sure means every outcome is favourable, so 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpr-complement",
      name: "Complementary events: P(E) + P(not E) = 1",
      intuition:
        "Every outcome either belongs to E or does not. So E and \"not E\" share the whole of the chance between them, and the two probabilities must add to exactly 1.",
      definition:
        "- The event **not E** (written \\(\\overline{E}\\)) happens exactly when E does not happen. E and \\(\\overline{E}\\) are **complementary events**.\n" +
        "- \\(P(E) + P(\\overline{E}) = 1\\), so \\(P(\\overline{E}) = 1 - P(E)\\).\n" +
        "- Use it whenever \"not\" is easier to count, or when only one of the two probabilities is given.\n" +
        "- In a match between two players, \"A wins\" and \"B wins\" are complementary only when the match cannot end in a draw.",
      formula: {
        label: "Event and its complement",
        latex: "P(E) + P(\\overline{E}) = 1",
        symbols: [
          { symbol: "\\(\\overline{E}\\)", meaning: "the event not E" },
        ],
      },
      authoredExample: {
        prompt: "The probability that it will rain tomorrow is 0.36. What is the probability that it will not rain tomorrow?",
        steps: [
          "\"Rain\" and \"no rain\" are complementary events.",
          "\\(P(\\text{no rain}) = 1 - P(\\text{rain}) = 1 - 0.36\\).",
        ],
        answer: "0.64",
      },
      selfCheckExample: {
        prompt: "For an event E, \\(P(E) = \\dfrac{3}{8}\\). Find \\(P(\\text{not } E)\\).",
        steps: [
          "\\(P(\\text{not } E) = 1 - \\dfrac{3}{8}\\).",
        ],
        answer: "\\(\\dfrac{5}{8}\\)",
      },
      practiceSet: [
        {
          prompt: "The probability that a bulb taken from a lot is defective is \\(\\dfrac{1}{20}\\). Find the probability that it is not defective.",
          answer: "\\(1 - \\dfrac{1}{20} = \\dfrac{19}{20}\\)",
        },
        {
          prompt: "If \\(P(\\text{not } E) = 0.27\\), find \\(P(E)\\).",
          answer: "\\(1 - 0.27 = 0.73\\)",
        },
      ],
      pyqExampleId: "0fa0c264-47e1-455e-bd2c-8735c2d708e1",
      traps: [
        {
          title: "Subtracting from 100 or from the total",
          body: "When probabilities are fractions or decimals, subtract from 1, not from 100 and not from the number of outcomes.",
        },
        {
          title: "Slips in decimal subtraction",
          body: "Line up the decimal points: \\(1.00 - 0.36 = 0.64\\). Writing 0.74 or 0.46 is the usual slip. Check that your two answers add back to 1.",
        },
      ],
    },
  ],
};
