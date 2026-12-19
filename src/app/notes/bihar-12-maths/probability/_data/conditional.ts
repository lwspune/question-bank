import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_PR_CONDITIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conditional Probability",
  title: "Conditional Probability",
  oneLineDefinition:
    "The probability of A given B is the chance of both divided by the chance of B: once B is known, B becomes the whole sample space.",
  whyItMatters:
    "15 questions, the most in this chapter: 2 in 2023, 4 in 2024, 5 in 2025 and 4 in 2026, eleven MCQs and four 2-mark answers. Eight are basic probability (a king from a pack, a doublet, odds, the addition theorem). Seven use P(A/B) = P(A ∩ B)/P(B), and P(A/B) = 4/9 from P(A ∩ B) = 4 and P(B) = 9 parts was set in 2023 (out of 11) and again in 2026 (out of 13).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmpr-basic",
      name: "Probability, odds and the addition theorem",
      intuition:
        "Probability counts favourable cases over all equally likely cases. When two events overlap, adding their probabilities counts the overlap twice, so take it off once.",
      definition:
        "- \\(P(E) = \\dfrac{\\text{favourable cases}}{\\text{total cases}}\\), between 0 and 1.\n" +
        "- Odds **in favour** \\(a : b\\) give \\(P(E) = \\dfrac{a}{a + b}\\); odds **against** \\(a : b\\) give \\(P(E) = \\dfrac{b}{a + b}\\).\n" +
        "- Addition theorem: \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\).\n" +
        "- \\(P(A') = 1 - P(A)\\), and \\(P(A' \\cap B') = 1 - P(A \\cup B)\\) (neither A nor B).\n" +
        "- Two dice give 36 equally likely pairs; a pack has 52 cards, 4 of each rank and 13 of each suit.",
      formula: {
        label: "Addition theorem",
        latex: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
      },
      authoredExample: {
        prompt: "A card is drawn from a pack of 52. Find the probability that it is red or a king.",
        steps: [
          "\\(P(\\text{red}) = \\dfrac{26}{52}\\), \\(P(\\text{king}) = \\dfrac{4}{52}\\), \\(P(\\text{red king}) = \\dfrac{2}{52}\\).",
          "\\(\\dfrac{26 + 4 - 2}{52} = \\dfrac{28}{52}\\).",
        ],
        answer: "\\(\\dfrac{7}{13}\\)",
      },
      selfCheckExample: {
        prompt: "The odds in favour of an event are 2 : 5. Find its probability.",
        steps: ["\\(\\dfrac{2}{2 + 5}\\)."],
        answer: "\\(\\dfrac{2}{7}\\)",
      },
      practiceSet: [
        { prompt: "\\(P(A) = 0.5\\), \\(P(B) = 0.3\\), \\(P(A \\cap B) = 0.2\\). Find \\(P(A \\cup B)\\) and \\(P(A' \\cap B')\\).", answer: "0.6 and 0.4" },
        { prompt: "Two dice are thrown. Find the probability of a sum of 10.", answer: "\\(\\dfrac{1}{12}\\)" },
      ],
      pyqExampleId: "1ea7defc-0150-42b3-9eeb-b8fcb338ebc9",
      traps: [
        {
          title: "Odds against read as odds in favour",
          body: "Odds against A of 3 : 7 mean 7 favourable to 3 unfavourable, so \\(P(A) = \\dfrac{7}{10}\\). \\(\\dfrac{3}{10}\\) is the chance that A does not happen.",
        },
        {
          title: "Adding the overlap",
          body: "The addition theorem subtracts \\(P(A \\cap B)\\). The option with \\(+P(A \\cap B)\\) counts the overlap three times over.",
        },
        {
          title: "Doublets out of 36",
          body: "A doublet is (1,1) to (6,6): 6 of the 36 pairs, so \\(\\dfrac{1}{6}\\). \\(\\dfrac{5}{36}\\) forgets one of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmpr-conditional",
      name: "P(A/B) and the reduced sample space",
      intuition:
        "Knowing that B happened throws away every outcome outside B. Count A's outcomes inside B and divide by the size of B.",
      definition:
        "- \\(P(A/B) = \\dfrac{P(A \\cap B)}{P(B)}\\), with \\(P(B) \\neq 0\\). Also written \\(P(A \\mid B)\\).\n" +
        "- \\(P(B/A) = \\dfrac{P(A \\cap B)}{P(A)}\\): the given event is always the denominator.\n" +
        "- With equally likely outcomes: \\(P(A/B) = \\dfrac{n(A \\cap B)}{n(B)}\\).\n" +
        "- Complements: \\(P(A'/B') = \\dfrac{P(A' \\cap B')}{P(B')} = \\dfrac{1 - P(A \\cup B)}{1 - P(B)}\\).",
      formula: {
        label: "Conditional probability",
        latex: "P(A/B) = \\frac{P(A \\cap B)}{P(B)}",
      },
      authoredExample: {
        prompt: "A family has two children. Given that at least one is a boy, find the probability that both are boys.",
        steps: [
          "Sample space BB, BG, GB, GG. The given event (at least one boy) is BB, BG, GB: 3 outcomes.",
          "Both boys inside it: BB, 1 outcome.",
        ],
        answer: "\\(\\dfrac{1}{3}\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(A \\cap B) = 0.2\\) and \\(P(B) = 0.5\\). Find \\(P(A/B)\\).",
        steps: ["\\(\\dfrac{0.2}{0.5}\\)."],
        answer: "0.4",
      },
      practiceSet: [
        { prompt: "A number is chosen from 1 to 10. Given that it is even, find the probability that it is a multiple of 3.", answer: "\\(\\dfrac{1}{5}\\)" },
        { prompt: "\\(P(A) = 0.4\\), \\(P(B) = 0.5\\), \\(P(A \\cup B) = 0.7\\). Find \\(P(A/B)\\).", answer: "0.4" },
      ],
      pyqExampleId: "bdc99f80-d188-4905-a639-68d5c596dac9",
      traps: [
        {
          title: "Dividing by the wrong event",
          body: "\\(P(B/A)\\) divides by \\(P(A)\\). With \\(P(A) = \\dfrac{1}{3}\\), \\(P(A \\cap B) = \\dfrac{1}{5}\\): \\(P(B/A) = \\dfrac{3}{5}\\). Dividing by \\(P(B) = \\dfrac{1}{4}\\) gives \\(\\dfrac{4}{5}\\), a printed option.",
        },
        {
          title: "Using P(A) on top",
          body: "\\(P(A/B)\\) has \\(P(A \\cap B)\\) on top, not \\(P(A)\\). With 7, 9 and 4 parts, \\(\\dfrac{7}{9}\\) is the wrong option; \\(\\dfrac{4}{9}\\) is right.",
        },
        {
          title: "Neither is not 1 minus both",
          body: "\\(P(A' \\cap B') = 1 - P(A \\cup B)\\), not \\(1 - P(A \\cap B)\\). Find the union first with the addition theorem.",
        },
      ],
    },
  ],
};
