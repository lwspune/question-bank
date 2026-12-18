import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_PR_BAYES_NOTE: SubtopicNote = {
  subtopicName: "Bayes' Theorem",
  title: "Bayes' Theorem",
  oneLineDefinition:
    "Bayes' theorem reverses a condition: knowing the result A, P(Eᵢ|A) is one branch's share of the total probability of A.",
  whyItMatters:
    "2 questions: 2023 (three containers of black, white and red balls; given a black ball, the chance it came from container III) and 2024 (two bags of red and black balls; given a red ball, the chance it came from the first bag). Both follow the same three lines: the branches, their total, one branch's share.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmpr-bayes",
      name: "Finding the cause from the result",
      intuition:
        "The result could have come through several routes. The chance it came through one particular route is that route's probability divided by the sum over all routes.",
      definition:
        "- \\(E_1, \\dots, E_n\\) partition the sample space and A is the observed result.\n" +
        "- \\(P(E_i \\mid A) = \\dfrac{P(E_i)\\,P(A \\mid E_i)}{\\sum_j P(E_j)\\,P(A \\mid E_j)}\\).\n" +
        "- The denominator is the total probability of A.\n" +
        "- A bag or container chosen at random among n gives \\(P(E_i) = \\dfrac{1}{n}\\).",
      formula: {
        label: "Bayes' theorem",
        latex: "P(E_i \\mid A) = \\frac{P(E_i)\\,P(A \\mid E_i)}{\\sum_{j} P(E_j)\\,P(A \\mid E_j)}",
      },
      authoredExample: {
        prompt: "Machines X and Y make 60% and 40% of the items; 2% of X's and 5% of Y's are defective. An item is defective. Find the probability that X made it.",
        steps: [
          "Branches: \\(0.6 \\times 0.02 = 0.012\\) and \\(0.4 \\times 0.05 = 0.020\\); total 0.032.",
          "\\(\\dfrac{0.012}{0.032}\\).",
        ],
        answer: "3/8",
      },
      selfCheckExample: {
        prompt: "A coin chooses bag I (3 red, 2 blue) or bag II (1 red, 4 blue). A red ball is drawn. Find P(bag I).",
        steps: ["\\(\\dfrac{\\frac{1}{2}\\cdot\\frac{3}{5}}{\\frac{1}{2}\\cdot\\frac{3}{5} + \\frac{1}{2}\\cdot\\frac{1}{5}}\\)."],
        answer: "3/4",
      },
      practiceSet: [
        { prompt: "P(rain) = 0.3, P(late | rain) = 0.5, P(late | no rain) = 0.1. You were late. Find P(rain).", answer: "15/22" },
        { prompt: "Bag I has 1 white, 2 black; bag II has 2 white, 1 black. A bag is chosen at random and a white ball drawn. Find P(bag II).", answer: "2/3" },
      ],
      pyqExampleId: "7aefc681-6c9e-460f-98c1-a4e74e0ebba4",
      traps: [
        {
          title: "Reversing the condition",
          body: "P(red | bag I) is given by the bag; P(bag I | red) is what Bayes finds. Do not confuse the two.",
        },
        {
          title: "Dropping the prior",
          body: "Each branch is P(Eᵢ) × P(A|Eᵢ). Leaving out P(Eᵢ) works only when all the P(Eᵢ) are equal.",
        },
      ],
    },
  ],
};
