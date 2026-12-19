import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_PR_BINOMIAL_NOTE: SubtopicNote = {
  subtopicName: "Bernoulli Trials and Binomial Distribution",
  title: "Bernoulli Trials and Binomial Distribution",
  oneLineDefinition:
    "When the same yes-or-no trial is repeated n times independently, the chance of exactly r successes is nCr pʳ qⁿ⁻ʳ.",
  whyItMatters:
    "4 questions: 1 in 2023, 2 in 2024 and 1 in 2026, one MCQ, one 2-mark answer and two 5-mark answers. Three are coins (exactly 3 heads in 5 tosses, exactly 6 in 10, exactly 5 in 10), and the 2024 5-mark answer asks for doublets at least twice in four throws of two dice, 19/144.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmpr-binomial",
      name: "Exactly r successes",
      intuition:
        "Pick which r of the n trials are successes (nCr ways). Each such arrangement has probability pʳ qⁿ⁻ʳ, and they never overlap, so multiply.",
      definition:
        "- **Bernoulli trials**: a fixed number n of independent trials, each with two results, success probability p the same every time, \\(q = 1 - p\\).\n" +
        "- \\(P(X = r) = {}^nC_r\\, p^r q^{n - r}\\), for \\(r = 0, 1, \\ldots, n\\).\n" +
        "- With a fair coin \\(p = q = \\dfrac{1}{2}\\), so \\(P(X = r) = {}^nC_r \\left(\\dfrac{1}{2}\\right)^n\\).\n" +
        "- Mean \\(np\\), variance \\(npq\\).",
      formula: {
        label: "Binomial probability",
        latex: "P(X = r) = {}^nC_r\\, p^r\\, q^{\\,n - r}",
      },
      authoredExample: {
        prompt: "A die is thrown 4 times. Find the probability of exactly 2 sixes.",
        steps: [
          "\\(n = 4\\), \\(p = \\dfrac{1}{6}\\), \\(q = \\dfrac{5}{6}\\).",
          "\\({}^4C_2 \\left(\\dfrac{1}{6}\\right)^2 \\left(\\dfrac{5}{6}\\right)^2 = 6 \\times \\dfrac{25}{1296}\\).",
        ],
        answer: "\\(\\dfrac{25}{216}\\)",
      },
      selfCheckExample: {
        prompt: "A fair coin is tossed 4 times. Find the probability of exactly 2 heads.",
        steps: ["\\({}^4C_2 \\times \\dfrac{1}{16}\\)."],
        answer: "\\(\\dfrac{3}{8}\\)",
      },
      practiceSet: [
        { prompt: "A coin is tossed 6 times. Find the probability of exactly 4 heads.", answer: "\\(\\dfrac{15}{64}\\)" },
        { prompt: "Find the mean and variance of the number of heads in 8 tosses of a coin.", answer: "Mean 4, variance 2" },
      ],
      pyqExampleId: "115b1e9d-c325-404e-b600-e50f3fa31edc",
      traps: [
        {
          title: "Forgetting the failures' factor",
          body: "Exactly 6 heads in 10 tosses is \\({}^{10}C_6 \\left(\\dfrac{1}{2}\\right)^6 \\left(\\dfrac{1}{2}\\right)^4 = {}^{10}C_6 \\left(\\dfrac{1}{2}\\right)^{10}\\). The option with power 6 drops the four tails.",
        },
        {
          title: "Leaving out nCr",
          body: "\\(\\left(\\dfrac{1}{2}\\right)^{10}\\) alone is the chance of one particular order. There are \\({}^{10}C_5 = 252\\) orders with 5 heads.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmpr-atleast",
      name: "At least and at most",
      intuition:
        "At least two means two, three, four and so on: many terms. The complement, none or one, is two terms, so subtract those from 1.",
      definition:
        "- \\(P(X \\geq 1) = 1 - P(X = 0) = 1 - q^n\\).\n" +
        "- \\(P(X \\geq 2) = 1 - P(X = 0) - P(X = 1)\\).\n" +
        "- \\(P(X \\leq r)\\) adds the terms from 0 to r.\n" +
        "- Name p first: a doublet with two dice has \\(p = \\dfrac{6}{36} = \\dfrac{1}{6}\\).",
      formula: {
        label: "At least one success",
        latex: "P(X \\geq 1) = 1 - q^{\\,n}",
      },
      authoredExample: {
        prompt: "A coin is tossed 5 times. Find the probability of at least one head.",
        steps: [
          "No head at all: \\(\\left(\\dfrac{1}{2}\\right)^5 = \\dfrac{1}{32}\\).",
          "\\(1 - \\dfrac{1}{32}\\).",
        ],
        answer: "\\(\\dfrac{31}{32}\\)",
      },
      selfCheckExample: {
        prompt: "A die is thrown 3 times. Find the probability of at least one six.",
        steps: ["\\(1 - \\left(\\dfrac{5}{6}\\right)^3\\)."],
        answer: "\\(\\dfrac{91}{216}\\)",
      },
      practiceSet: [
        { prompt: "A coin is tossed 6 times. Find the probability of at most 1 head.", answer: "\\(\\dfrac{7}{64}\\)" },
        { prompt: "A coin is tossed 3 times. Find the probability of at least 2 heads.", answer: "\\(\\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "7d4c7dca-ad76-4496-b3c7-1fd4370a8cf2",
      traps: [
        {
          title: "At least two minus only zero",
          body: "\\(P(X \\geq 2)\\) takes away both \\(P(X = 0)\\) and \\(P(X = 1)\\). Subtracting only \\(P(X = 0)\\) gives at least one.",
        },
        {
          title: "Doublet probability as 1/36",
          body: "Any of the six doublets counts, so \\(p = \\dfrac{1}{6}\\). \\(\\dfrac{1}{36}\\) is one particular doublet, such as (6, 6).",
        },
      ],
    },
  ],
};
