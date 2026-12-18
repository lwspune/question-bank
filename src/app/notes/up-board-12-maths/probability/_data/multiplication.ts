import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_PR_MULTIPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Multiplication Theorem on Probability",
  title: "Multiplication Theorem on Probability",
  oneLineDefinition:
    "P(A ∩ B) = P(A) · P(B|A): multiply the chance of the first event by the chance of the second once the first has happened.",
  whyItMatters:
    "9 questions: 2 in 2023, 2 in 2024, 4 in 2025 and 1 in 2026. Drawing two balls without replacement came in 2024 and 2025 (10 black and 5 white, then 10 white and 5 black), and 500 students with a share in Class XII in 2023 and 2024. The others: two kings then an ace from a pack (2023), P(A ∩ B) from P(A) and P(B|A) (2025), P(A ∪ B) with P(B|A) given (2026), and two proofs (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmpr-chain",
      name: "Events one after another",
      intuition:
        "Without replacement, the bag changes after each draw. So the second probability is conditional on the first, and the chances multiply along the chain.",
      definition:
        "- \\(P(A \\cap B) = P(A)\\,P(B \\mid A)\\).\n" +
        "- For three events: \\(P(A \\cap B \\cap C) = P(A)\\,P(B \\mid A)\\,P(C \\mid A \\cap B)\\).\n" +
        "- Without replacement, reduce both the count of that kind and the total by 1 after each draw.\n" +
        "- \"x% of the girls are in Class XII\" is a conditional probability: P(XII | girl).",
      formula: {
        label: "Multiplication theorem",
        latex: "P(A \\cap B \\cap C) = P(A)\\,P(B \\mid A)\\,P(C \\mid A \\cap B)",
      },
      authoredExample: {
        prompt: "A bag has 6 red and 4 blue balls. Two are drawn without replacement. Find the probability that both are red.",
        steps: [
          "\\(P(\\text{first red}) = \\dfrac{6}{10}\\), then \\(P(\\text{second red} \\mid \\text{first red}) = \\dfrac{5}{9}\\).",
          "\\(\\dfrac{6}{10} \\times \\dfrac{5}{9}\\).",
        ],
        answer: "1/3",
      },
      selfCheckExample: {
        prompt: "Two cards are drawn without replacement. Find the probability that both are aces.",
        steps: ["\\(\\dfrac{4}{52} \\times \\dfrac{3}{51}\\)."],
        answer: "1/221",
      },
      practiceSet: [
        { prompt: "Three cards are drawn without replacement. Find the probability that all are hearts.", answer: "11/850" },
        { prompt: "40% of 300 students are girls, and a quarter of the girls play chess. Find the probability that a random student is a girl who plays chess.", answer: "0.1" },
      ],
      pyqExampleId: "8be1b637-094a-4626-84d8-9cf9b2dc7e5c",
      traps: [
        {
          title: "Forgetting to reduce",
          body: "After one ball is taken out, the total is one less. With replacement it would stay the same.",
        },
        {
          title: "A percentage of a part",
          body: "\"20% of the 300 boys\" is 60 boys, so out of 800 students the probability is 60/800, not 20%.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmpr-addmult",
      name: "Combining the addition and multiplication rules",
      intuition:
        "Many short questions give a conditional probability and ask for a union. Get P(A ∩ B) first from the multiplication rule, then use the addition rule.",
      definition:
        "- From \\(P(B \\mid A)\\): \\(P(A \\cap B) = P(A)\\,P(B \\mid A)\\).\n" +
        "- Addition theorem: \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\).\n" +
        "- Mutually exclusive events: \\(P(A \\cap B) = 0\\), so \\(P(A \\cup B) = P(A) + P(B)\\).",
      formula: {
        label: "Addition theorem",
        latex: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
      },
      authoredExample: {
        prompt: "P(A) = 0.5, P(B) = 0.6 and P(B|A) = 0.4. Find P(A ∪ B).",
        steps: [
          "\\(P(A \\cap B) = 0.5 \\times 0.4 = 0.2\\).",
          "\\(P(A \\cup B) = 0.5 + 0.6 - 0.2\\).",
        ],
        answer: "0.9",
      },
      selfCheckExample: {
        prompt: "A and B are mutually exclusive. What is P(A ∩ B)?",
        steps: ["They cannot happen together."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "P(A) = 0.2 and P(B|A) = 0.5. Find P(A ∩ B).", answer: "0.1" },
        { prompt: "P(A) = 0.3, P(B) = 0.4 and P(A|B) = 0.5. Find P(A ∪ B).", answer: "0.5" },
      ],
      pyqExampleId: "4153d12c-92d0-4a98-b3b2-fbdb736ed723",
      traps: [
        {
          title: "Multiplying the wrong pair",
          body: "P(B|A) goes with P(A), and P(A|B) with P(B).",
        },
        {
          title: "Exclusive is not independent",
          body: "Mutually exclusive events have P(A ∩ B) = 0; independent ones have P(A ∩ B) = P(A)P(B).",
        },
      ],
    },
  ],
};
