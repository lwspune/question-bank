import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_PR_MULTIPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Multiplication Theorem on Probability",
  title: "Multiplication Theorem on Probability",
  oneLineDefinition:
    "The chance that two events both happen is the chance of the first times the chance of the second once the first has happened.",
  whyItMatters:
    "4 questions. Two were Part A MCQs: two cards drawn without replacement, both black (2024), and P(A ∩ B) from P(A) and P(B|A) (2025). Two were the 2-mark Q29: two balls drawn one after the other without replacement from an urn, both black (2025), and two balls drawn with replacement from a box, the first black and the second red (2026 Exam 2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kampr-theorem",
      name: "The multiplication theorem",
      intuition:
        "Turn the conditional probability formula round. Multiply both sides of \\(P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)}\\) by \\(P(A)\\) and you get the chance of both: the chance of A, times the chance of B in the world where A has already happened.",
      definition:
        "- \\(P(A \\cap B) = P(A)\\,P(B \\mid A)\\), with \\(P(A) \\neq 0\\).\n" +
        "- The same event can be built the other way: \\(P(A \\cap B) = P(B)\\,P(A \\mid B)\\), with \\(P(B) \\neq 0\\).\n" +
        "- For three events: \\(P(E \\cap F \\cap G) = P(E)\\,P(F \\mid E)\\,P(G \\mid E \\cap F)\\).\n" +
        "- Each factor pairs with the right partner: the unconditional chance of one event and the chance of the OTHER event given it.",
      formula: {
        label: "Multiplication theorem",
        latex: "P(A \\cap B) = P(A)\\,P(B \\mid A) = P(B)\\,P(A \\mid B)",
      },
      authoredExample: {
        prompt: "\\(P(E) = \\dfrac{2}{5}\\), \\(P(F \\mid E) = \\dfrac{3}{8}\\) and \\(P(F) = \\dfrac{3}{4}\\). Find \\(P(E \\cap F)\\) and \\(P(E \\mid F)\\).",
        steps: [
          "\\(P(E \\cap F) = P(E)\\,P(F \\mid E) = \\dfrac{2}{5} \\times \\dfrac{3}{8} = \\dfrac{6}{40} = \\dfrac{3}{20}\\).",
          "\\(P(E \\mid F) = \\dfrac{P(E \\cap F)}{P(F)} = \\dfrac{3/20}{3/4} = \\dfrac{3}{20} \\times \\dfrac{4}{3} = \\dfrac{1}{5}\\).",
        ],
        answer: "\\(P(E \\cap F) = \\dfrac{3}{20}\\), \\(P(E \\mid F) = \\dfrac{1}{5}\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(B) = 0.8\\) and \\(P(A \\mid B) = 0.45\\). Find \\(P(A \\cap B)\\).",
        steps: ["\\(0.8 \\times 0.45\\)."],
        answer: "0.36",
      },
      practiceSet: [
        { prompt: "\\(P(A \\cap B) = 0.24\\) and \\(P(A) = 0.6\\). Find \\(P(B \\mid A)\\).", answer: "0.4" },
        { prompt: "\\(P(F) = 0.7\\) and \\(P(E \\mid F) = 0.9\\). Find \\(P(E \\cap F)\\).", answer: "0.63" },
      ],
      pyqExampleId: "8ba77cce-2a23-4c22-ba23-d84cd933498e",
      traps: [
        {
          title: "Multiplying the two plain chances",
          body: "\\(P(A \\cap B) = P(A)\\,P(B)\\) is true only for independent events. When the question gives \\(P(B \\mid A)\\), that is the factor to use, not \\(P(B)\\).",
        },
        {
          title: "A wrongly paired product",
          body: "\\(P(A)\\,P(A \\mid B)\\) is not a rule. Each product pairs one event's chance with the chance of the other event given the first: \\(P(A)\\,P(B \\mid A)\\) or \\(P(B)\\,P(A \\mid B)\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kampr-draws",
      name: "Successive draws, with and without replacement",
      intuition:
        "Draw one item, then another. If the first item goes back, the second draw faces the same box as before. If it stays out, the box now has one item fewer, and one fewer of the kind that was drawn.",
      definition:
        "- **Without replacement:** \\(P(\\text{first wanted and second wanted}) = P(\\text{first})\\,P(\\text{second} \\mid \\text{first})\\). The second fraction has one fewer item in the denominator, and one fewer on top only if the first draw took that kind.\n" +
        "- **With replacement:** the box is the same for the second draw, so the draws are independent and the two chances simply multiply.\n" +
        "- \"First X, then Y\" fixes the order. \"One X and one Y\" allows both orders, so add the two chains.\n" +
        "- A 2-mark answer names each event, writes each fraction with a reason (\"after one black ball is taken, ... remain\"), multiplies and cancels.",
      formula: {
        label: "Two draws without replacement",
        latex: "P(E \\cap F) = P(E)\\,P(F \\mid E)",
      },
      authoredExample: {
        prompt: "A box has 8 green and 4 yellow balls. Two balls are drawn one after the other. Find the probability that both are yellow (a) without replacement, (b) with replacement.",
        steps: [
          "The box has 12 balls. \\(P(\\text{first yellow}) = \\dfrac{4}{12}\\).",
          "(a) After a yellow ball is kept out, 11 balls remain and 3 are yellow: \\(P = \\dfrac{4}{12} \\times \\dfrac{3}{11} = \\dfrac{12}{132} = \\dfrac{1}{11}\\).",
          "(b) After the ball is put back, the box is as before: \\(P = \\dfrac{4}{12} \\times \\dfrac{4}{12} = \\dfrac{1}{9}\\).",
        ],
        answer: "(a) \\(\\dfrac{1}{11}\\), (b) \\(\\dfrac{1}{9}\\)",
      },
      selfCheckExample: {
        prompt: "Two cards are drawn one after the other without replacement from a pack of 52. Find the probability that both are aces.",
        steps: ["\\(\\dfrac{4}{52} \\times \\dfrac{3}{51} = \\dfrac{12}{2652}\\)."],
        answer: "\\(\\dfrac{1}{221}\\)",
      },
      practiceSet: [
        { prompt: "A bag has 6 red and 2 white balls. Two balls are drawn with replacement. Find the probability that the first is red and the second is white.", answer: "\\(\\dfrac{6}{8} \\times \\dfrac{2}{8} = \\dfrac{3}{16}\\)" },
        { prompt: "A box has 3 defective and 9 good bulbs. Two bulbs are taken out one after the other without replacement. Find the probability that both are defective.", answer: "\\(\\dfrac{3}{12} \\times \\dfrac{2}{11} = \\dfrac{1}{22}\\)" },
      ],
      pyqExampleId: "cd7355a1-786c-4a0a-b7a8-b0804ea475c0",
      traps: [
        {
          title: "Not updating the box",
          body: "Without replacement, the second fraction is out of one item fewer. Writing the first fraction twice treats the draws as if the ball went back.",
        },
        {
          title: "Updating when the ball went back",
          body: "With replacement nothing changes between draws. Taking one off the second denominator answers a without-replacement question that was not asked.",
        },
        {
          title: "Both black from a pack",
          body: "A pack has 26 black cards out of 52. After one black card is drawn and kept out, 25 black cards remain out of 51. A hurried student writes \\(\\dfrac{1}{2} \\times \\dfrac{1}{2} = \\dfrac{1}{4}\\), the with-replacement answer.",
        },
      ],
    },
  ],
};
