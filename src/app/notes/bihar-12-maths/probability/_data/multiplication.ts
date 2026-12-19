import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_PR_MULTIPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Multiplication Theorem on Probability",
  title: "Multiplication Theorem on Probability",
  oneLineDefinition:
    "The chance that A and B both happen is the chance of A times the chance of B once A has happened.",
  whyItMatters:
    "1 question, a 2025 MCQ asking which statement is the multiplication theorem: P(A ∩ B) = P(A)·P(B/A). The wrong option P(A ∩ B) = P(A)·P(B) holds only for independent events, which is exactly the difference this page explains.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmpr-multiply",
      name: "The multiplication theorem",
      intuition:
        "Rearrange the conditional probability formula. To get both, take the chance of the first and multiply by the chance of the second given the first, which matters when the first changes what is left.",
      definition:
        "- \\(P(A \\cap B) = P(A)\\,P(B/A) = P(B)\\,P(A/B)\\).\n" +
        "- Drawing without replacement changes the second probability: the pack or bag is smaller and may have fewer of the wanted kind.\n" +
        "- For three events: \\(P(A \\cap B \\cap C) = P(A)\\,P(B/A)\\,P(C/A \\cap B)\\).\n" +
        "- Only when A and B are independent does \\(P(B/A) = P(B)\\), giving \\(P(A)P(B)\\).",
      formula: {
        label: "Multiplication theorem",
        latex: "P(A \\cap B) = P(A) \\cdot P(B/A)",
      },
      authoredExample: {
        prompt: "Two cards are drawn one after the other without replacement. Find the probability that both are aces.",
        steps: [
          "\\(P(\\text{first ace}) = \\dfrac{4}{52}\\).",
          "Given the first was an ace, 3 aces remain in 51 cards: \\(\\dfrac{3}{51}\\).",
          "Multiply: \\(\\dfrac{4}{52} \\times \\dfrac{3}{51} = \\dfrac{12}{2652}\\).",
        ],
        answer: "\\(\\dfrac{1}{221}\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(A) = 0.5\\) and \\(P(B/A) = 0.4\\). Find \\(P(A \\cap B)\\).",
        steps: ["Multiply."],
        answer: "0.2",
      },
      practiceSet: [
        { prompt: "An urn has 10 black and 5 white balls. Two are drawn without replacement. Find the probability that both are black.", answer: "\\(\\dfrac{3}{7}\\)" },
        { prompt: "\\(P(B) = 0.6\\) and \\(P(A/B) = 0.5\\). Find \\(P(A \\cap B)\\).", answer: "0.3" },
      ],
      pyqExampleId: "6e5d9537-bc40-4dac-b844-a20d2a204421",
      traps: [
        {
          title: "Independence assumed",
          body: "\\(P(A \\cap B) = P(A)P(B)\\) is the special case for independent events. The general theorem has \\(P(B/A)\\).",
        },
        {
          title: "Not updating after a draw",
          body: "Without replacement, the second draw is out of one fewer: \\(\\dfrac{3}{51}\\), not \\(\\dfrac{4}{52}\\) again.",
        },
      ],
    },
  ],
};
