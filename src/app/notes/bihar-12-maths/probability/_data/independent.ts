import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_PR_INDEPENDENT_NOTE: SubtopicNote = {
  subtopicName: "Independent Events",
  title: "Independent Events",
  oneLineDefinition:
    "Events are independent when one happening does not change the chance of the other, and then the chance of both is the product of their chances.",
  whyItMatters:
    "6 questions: 2 in 2023, 1 in 2024, 1 in 2025 and 2 in 2026, three MCQs, two 2-mark answers and one 5-mark answer. Four test the definition P(A ∩ B) = P(A)P(B), including a 2026 proof that A and B are independent. Two apply it to experiments: a ball from each of two bags (2023), and the 2025 5-mark answer on two people contradicting each other, 35% of the time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmpr-indep",
      name: "The test for independence",
      intuition:
        "If knowing A tells you nothing about B, then the chance of B given A is just the chance of B, and the multiplication theorem becomes a plain product.",
      definition:
        "- A and B are **independent** when \\(P(A \\cap B) = P(A)\\,P(B)\\).\n" +
        "- To prove it: find \\(P(A \\cap B)\\) (often from the addition theorem) and compare with \\(P(A)P(B)\\).\n" +
        "- For three independent events: \\(P(A \\cap B \\cap C) = P(A)P(B)P(C)\\).\n" +
        "- If A and B are independent, so are A′ and B′: \\(P(A' \\cap B') = P(A')P(B')\\).\n" +
        "- Independent is not the same as mutually exclusive (\\(P(A \\cap B) = 0\\)).",
      formula: {
        label: "Independence",
        latex: "P(A \\cap B) = P(A) \\cdot P(B)",
      },
      authoredExample: {
        prompt: "A and B are independent with \\(P(A) = 0.4\\) and \\(P(B) = 0.5\\). Find \\(P(A \\cup B)\\).",
        steps: [
          "\\(P(A \\cap B) = 0.4 \\times 0.5 = 0.2\\).",
          "\\(P(A \\cup B) = 0.4 + 0.5 - 0.2\\).",
        ],
        answer: "0.7",
      },
      selfCheckExample: {
        prompt: "A and B are independent with \\(P(A) = \\dfrac{1}{2}\\), \\(P(B) = \\dfrac{1}{3}\\). Find \\(P(A \\cap B)\\).",
        steps: ["Multiply."],
        answer: "\\(\\dfrac{1}{6}\\)",
      },
      practiceSet: [
        { prompt: "\\(P(A) = 0.3\\), \\(P(B) = 0.4\\), \\(P(A \\cap B) = 0.2\\). Are A and B independent?", answer: "No, \\(0.3 \\times 0.4 = 0.12 \\neq 0.2\\)" },
        { prompt: "Three independent events have probabilities \\(\\dfrac{1}{2}\\), \\(\\dfrac{2}{3}\\), \\(\\dfrac{3}{4}\\). Find the probability that all three happen.", answer: "\\(\\dfrac{1}{4}\\)" },
      ],
      pyqExampleId: "efeec077-b667-477d-8511-aac21fa5e588",
      traps: [
        {
          title: "Adding instead of multiplying",
          body: "For independent events with 0.3 and 0.4, \\(P(A \\cap B) = 0.12\\). Adding gives 0.7, printed as the last option in 2023.",
        },
        {
          title: "Calling the addition theorem the test",
          body: "\\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\) is true for all events. The test for independence is the product rule.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmpr-indepuse",
      name: "Independent trials in practice",
      intuition:
        "Separate bags, separate people and separate tosses do not affect each other. Break the wanted result into cases, multiply along each case, and add the cases.",
      definition:
        "- One ball from each of two bags: multiply the two separate chances.\n" +
        "- Exactly one of A, B: \\(P(A)P(B') + P(A')P(B)\\).\n" +
        "- At least one of A, B: \\(1 - P(A')P(B')\\).\n" +
        "- Two people contradict each other when exactly one of them tells the truth.",
      formula: {
        label: "Exactly one of two independent events",
        latex: "P(\\text{exactly one}) = P(A)P(B') + P(A')P(B)",
      },
      authoredExample: {
        prompt: "A hits a target with probability \\(\\dfrac{1}{2}\\) and B with probability \\(\\dfrac{1}{3}\\), independently. Find the probability that the target is hit.",
        steps: [
          "The target is missed only if both miss: \\(\\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{1}{3}\\).",
          "Hit \\(= 1 - \\dfrac{1}{3}\\).",
        ],
        answer: "\\(\\dfrac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Two fair coins are tossed. Find the probability of two heads.",
        steps: ["\\(\\dfrac{1}{2} \\times \\dfrac{1}{2}\\)."],
        answer: "\\(\\dfrac{1}{4}\\)",
      },
      practiceSet: [
        { prompt: "In the example above, find the probability that exactly one of A and B hits.", answer: "\\(\\dfrac{1}{2}\\)" },
        { prompt: "A die is thrown and a coin is tossed. Find the probability of a six and a head.", answer: "\\(\\dfrac{1}{12}\\)" },
      ],
      pyqExampleId: "b9e754fa-fc3e-4640-8899-ce97562f247b",
      traps: [
        {
          title: "Only one case of exactly one",
          body: "Contradicting needs A true and B false, **or** A false and B true. Counting only the first gives 15% instead of 35%.",
        },
        {
          title: "Adding probabilities from separate bags",
          body: "One ball from each bag is a joint result, so multiply: \\(\\dfrac{4}{9} \\times \\dfrac{5}{11} = \\dfrac{20}{99}\\).",
        },
      ],
    },
  ],
};
