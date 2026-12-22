import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_PR_MULTIPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Multiplication Theorem on Probability",
  title: "Multiplication Theorem on Probability",
  oneLineDefinition:
    "To find the chance that two things both happen, multiply the chance of the first by the chance of the second after the first has happened.",
  whyItMatters:
    "1 question, the 2026 MCQ 1(xvi): two cards drawn at random without replacement from a pack of 52, find the chance both are black. It is one line of work, a product of two fractions in which the second draw has one card fewer, and the same rule drives every without replacement draw in the Bayes' theorem questions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmpr-oneafter",
      name: "Draws one after another",
      intuition:
        "The conditional probability formula, multiplied out, says: the chance of both is the chance of the first, times the chance of the second in what is left. After a draw without replacement, what is left is smaller, so the second fraction changes.",
      definition:
        "- \\(P(E \\cap F) = P(E)\\,P(F \\mid E)\\), with \\(P(E) \\neq 0\\). It also equals \\(P(F)\\,P(E \\mid F)\\), with \\(P(F) \\neq 0\\).\n" +
        "- For three events, \\(P(E \\cap F \\cap G) = P(E)\\,P(F \\mid E)\\,P(G \\mid E \\cap F)\\).\n" +
        "- **Without replacement:** every later draw is out of one item fewer, and the kind you want loses one only if an earlier draw took one of that kind.\n" +
        "- **With replacement:** the item goes back, so each draw has the same fraction.\n" +
        "- Choosing all at once with combinations, \\(\\dfrac{{}^aC_r}{{}^nC_r}\\), gives the same answer as the chain of fractions.",
      formula: {
        label: "Multiplication theorem",
        latex: "P(E \\cap F) = P(E)\\,P(F \\mid E)",
      },
      authoredExample: {
        prompt: "An urn has 5 white and 7 blue balls. Three balls are drawn one after another without replacement. Find the probability that all three are blue.",
        steps: [
          "First blue: \\(\\dfrac{7}{12}\\).",
          "Second blue, with 11 balls and 6 blue left: \\(\\dfrac{6}{11}\\).",
          "Third blue, with 10 balls and 5 blue left: \\(\\dfrac{5}{10}\\).",
          "\\(P = \\dfrac{7}{12} \\times \\dfrac{6}{11} \\times \\dfrac{5}{10} = \\dfrac{210}{1320}\\).",
        ],
        answer: "\\(\\dfrac{7}{44}\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(E) = 0.5\\) and \\(P(F \\mid E) = 0.7\\). Find \\(P(E \\cap F)\\).",
        steps: ["\\(0.5 \\times 0.7\\)."],
        answer: "0.35",
      },
      practiceSet: [
        { prompt: "A box has 4 good and 3 faulty bulbs. Two bulbs are taken out one after another without replacement. Find the probability that the first is good and the second is faulty.", answer: "\\(\\dfrac{2}{7}\\)" },
        { prompt: "A box has 4 good and 3 faulty bulbs. A bulb is taken out, put back, and a second bulb is taken out. Find the probability that both are faulty.", answer: "\\(\\dfrac{9}{49}\\)" },
        { prompt: "\\(P(F) = 0.6\\) and \\(P(E \\mid F) = 0.5\\). Find \\(P(E \\cap F)\\).", answer: "0.3" },
      ],
      pyqExampleId: "d746c05c-f4e4-49dc-8ec3-c06cc8257ad8",
      traps: [
        {
          title: "Keeping the old total",
          body: "Without replacement the second fraction is out of one fewer. For two faulty bulbs from 4 good and 3 faulty, the factors are \\(\\dfrac{3}{7}\\) and \\(\\dfrac{2}{6}\\); writing \\(\\dfrac{3}{7}\\) twice is drawing with replacement.",
        },
        {
          title: "Reducing the wrong kind",
          body: "If the first bulb was good, the faulty bulbs are untouched: the second factor for faulty is \\(\\dfrac{3}{6}\\), with one fewer only at the bottom.",
        },
        {
          title: "One of each means two orders",
          body: "\"First good, then faulty\" is one order. \"One good and one faulty\" allows either order: \\(\\dfrac{2}{7} + \\dfrac{2}{7} = \\dfrac{4}{7}\\), the same as \\(\\dfrac{{}^4C_1 \\times {}^3C_1}{{}^7C_2} = \\dfrac{12}{21}\\).",
        },
      ],
    },
  ],
};
