import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_PR_MULTIPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Multiplication Theorem on Probability",
  title: "Multiplication Theorem on Probability",
  oneLineDefinition:
    "The chance that two events both happen is the chance of the first times the chance of the second once the first has happened.",
  whyItMatters:
    "2 questions, both the OR of the 3-mark Q19 and both solved examples of the NCERT book: in 2023, two balls drawn without replacement from an urn of 10 black and 5 white, both black; in 2024, three cards drawn without replacement, the first two kings and the third an ace. Each answer is a chain of fractions in which every draw is out of one card or ball fewer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmpr-chain",
      name: "The multiplication rule for successive draws",
      intuition:
        "Turn the conditional probability formula round. To get both events, take the chance of the first, then multiply by the chance of the second in the world the first has left behind: a smaller bag, a smaller pack, fewer of the wanted kind.",
      definition:
        "- \\(P(E \\cap F) = P(E)\\,P(F \\mid E)\\), with \\(P(E) \\neq 0\\); equally \\(P(E \\cap F) = P(F)\\,P(E \\mid F)\\), with \\(P(F) \\neq 0\\).\n" +
        "- For three events: \\(P(E \\cap F \\cap G) = P(E)\\,P(F \\mid E)\\,P(G \\mid E \\cap F)\\). The rule extends the same way to four or more events.\n" +
        "- Without replacement, each later draw is out of one item fewer, and the wanted kind loses one only if an earlier draw took one of it.\n" +
        "- Write the answer as: name the events, write each factor with a line saying why, multiply, and cancel to the lowest terms.",
      formula: {
        label: "Multiplication rule",
        latex: "P(E \\cap F \\cap G) = P(E)\\,P(F \\mid E)\\,P(G \\mid E \\cap F)",
      },
      authoredExample: {
        prompt: "A bag has 6 red and 4 green balls. Two balls are drawn one after the other without replacement. Find the probability that the first is red and the second is green.",
        steps: [
          "E: the first ball is red, \\(P(E) = \\dfrac{6}{10}\\).",
          "After a red ball, 9 balls are left and all 4 green ones are still there: \\(P(F \\mid E) = \\dfrac{4}{9}\\).",
          "\\(P(E \\cap F) = \\dfrac{6}{10} \\times \\dfrac{4}{9} = \\dfrac{24}{90}\\).",
        ],
        answer: "\\(\\dfrac{4}{15}\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(E) = 0.6\\) and \\(P(F \\mid E) = 0.5\\). Find \\(P(E \\cap F)\\).",
        steps: ["\\(0.6 \\times 0.5\\)."],
        answer: "0.3",
      },
      practiceSet: [
        { prompt: "Two cards are drawn one after the other without replacement from a pack of 52. Find the probability that the first is a heart and the second a spade.", answer: "\\(\\dfrac{13}{204}\\)" },
        { prompt: "\\(P(F) = 0.4\\) and \\(P(E \\mid F) = 0.25\\). Find \\(P(E \\cap F)\\).", answer: "0.1" },
      ],
      pyqExampleId: "f2374c94-3119-440e-a911-a3604355d7c1",
      traps: [
        {
          title: "Not updating after a draw",
          body: "Without replacement the second factor is out of one fewer. For two black balls from 10 black and 5 white the factors are \\(\\dfrac{10}{15}\\) and \\(\\dfrac{9}{14}\\); writing \\(\\dfrac{10}{15}\\) twice treats it as drawing with replacement.",
        },
        {
          title: "A count that does not change",
          body: "If the first draw took a red ball, the green balls are untouched: the second factor for green keeps all of them on top, with one fewer only at the bottom.",
        },
        {
          title: "Order told, or not told",
          body: "\"First red, second green\" is one order only. \"One red and one green\" allows both orders, so add the two chains: with 6 red and 4 green, \\(\\dfrac{4}{15} + \\dfrac{4}{15} = \\dfrac{8}{15}\\).",
        },
      ],
    },
  ],
};
