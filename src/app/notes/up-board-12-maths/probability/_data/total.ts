import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_PR_TOTAL_NOTE: SubtopicNote = {
  subtopicName: "Theorem of Total Probability",
  title: "Theorem of Total Probability",
  oneLineDefinition:
    "If E₁, E₂, … split the sample space, then P(A) = Σ P(Eᵢ) · P(A|Eᵢ): add the chance of A through every case.",
  whyItMatters:
    "2 questions, both in 2025, the same problem twice: a building contract with a 0.65 chance of a strike, finished on time with probability 0.80 if there is no strike and 0.32 if there is. The total probability is also the denominator of every Bayes' theorem question.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmpr-total",
      name: "Adding over the cases",
      intuition:
        "A can happen in several mutually exclusive situations. Work out the chance of each situation and of A inside it, multiply, and add.",
      definition:
        "- \\(E_1, E_2, \\dots, E_n\\) form a **partition**: they do not overlap and together cover every outcome.\n" +
        "- \\(P(A) = P(E_1)P(A \\mid E_1) + P(E_2)P(A \\mid E_2) + \\dots + P(E_n)P(A \\mid E_n)\\).\n" +
        "- For two cases, E and E′: \\(P(E') = 1 - P(E)\\).\n" +
        "- A tree diagram helps: multiply along each branch, add the branches that end in A.",
      formula: {
        label: "Total probability",
        latex: "P(A) = \\sum_{i=1}^{n} P(E_i)\\,P(A \\mid E_i)",
      },
      authoredExample: {
        prompt: "Machines X and Y make 60% and 40% of the items; 2% of X's and 5% of Y's are defective. Find the probability that an item is defective.",
        steps: [
          "\\(0.6 \\times 0.02 + 0.4 \\times 0.05\\).",
          "\\(= 0.012 + 0.020\\).",
        ],
        answer: "0.032",
      },
      selfCheckExample: {
        prompt: "Can 'rain' and 'no rain' be used as the partition?",
        steps: ["They do not overlap and one of them always happens."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "A coin chooses bag I (3 red, 2 blue) or bag II (1 red, 4 blue). Find P(red ball).", answer: "2/5" },
        { prompt: "P(rain) = 0.3, P(late | rain) = 0.5, P(late | no rain) = 0.1. Find P(late).", answer: "0.22" },
      ],
      pyqExampleId: "d012c177-b04e-4013-a638-62e058e15fa9",
      traps: [
        {
          title: "Pairing the wrong numbers",
          body: "Match each condition to its own case: the 'strike' probability goes with the 'on time if strike' probability.",
        },
        {
          title: "Forgetting a case",
          body: "If only P(strike) is given, the other case has probability 1 − P(strike). Include it.",
        },
      ],
    },
  ],
};
