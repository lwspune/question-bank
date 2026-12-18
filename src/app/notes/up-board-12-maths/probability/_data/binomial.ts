import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_PR_BINOMIAL_NOTE: SubtopicNote = {
  subtopicName: "Bernoulli Trials and Binomial Distribution",
  title: "Bernoulli Trials and Binomial Distribution",
  oneLineDefinition:
    "In n independent trials, each a success with probability p, the chance of exactly r successes is ⁿCᵣ pʳ qⁿ⁻ʳ, where q = 1 − p.",
  whyItMatters:
    "1 question, in 2024: a die thrown three times, the probability that exactly one of the numbers is odd. Three independent throws with the same chance of success are Bernoulli trials.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmpr-binomial",
      name: "Exactly r successes in n trials",
      intuition:
        "Any one arrangement of r successes and n − r failures has probability pʳqⁿ⁻ʳ. There are ⁿCᵣ such arrangements, so multiply.",
      definition:
        "- **Bernoulli trials:** a fixed number n of independent trials, each with two outcomes, success with the same probability p.\n" +
        "- \\(P(X = r) = {}^{n}C_r\\,p^r q^{n-r}\\), \\(r = 0, 1, \\dots, n\\), with \\(q = 1 - p\\).\n" +
        "- \\(P(\\text{at least one}) = 1 - q^n\\).\n" +
        "- Read 'exactly', 'at least' and 'at most' carefully: each is a different sum.",
      formula: {
        label: "Binomial probability",
        latex: "P(X = r) = {}^{n}C_r\\,p^r q^{n-r}",
      },
      authoredExample: {
        prompt: "A coin is tossed 4 times. Find the probability of exactly 3 heads.",
        steps: [
          "\\(n = 4\\), \\(p = q = \\dfrac{1}{2}\\).",
          "\\({}^{4}C_3\\left(\\dfrac{1}{2}\\right)^3\\left(\\dfrac{1}{2}\\right) = \\dfrac{4}{16}\\).",
        ],
        answer: "1/4",
      },
      selfCheckExample: {
        prompt: "A die is thrown 5 times and a six counts as success. Give n and p.",
        steps: ["Five trials; one face of six."],
        answer: "n = 5, p = 1/6",
      },
      practiceSet: [
        { prompt: "A die is thrown 3 times. Find the probability of exactly two sixes.", answer: "5/72" },
        { prompt: "For n = 4 and p = 1/3, find P(X = 0).", answer: "16/81" },
      ],
      pyqExampleId: "4bcd236c-f6d8-49f8-af22-6827d0041e3b",
      traps: [
        {
          title: "Leaving out ⁿCᵣ",
          body: "\\(p^r q^{n-r}\\) is one arrangement. Multiply by \\({}^{n}C_r\\) for all of them.",
        },
        {
          title: "Exactly or at least",
          body: "'Exactly one' is \\(P(X = 1)\\); 'at least one' is \\(1 - P(X = 0)\\). Check which the question means.",
        },
      ],
    },
  ],
};
