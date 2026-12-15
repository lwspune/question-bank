import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_PR_RANDOM_NOTE: SubtopicNote = {
  subtopicName: "Random Variables, Mean and Variance",
  title: "Random Variables, Mean and Variance",
  oneLineDefinition:
    "A random variable and its probability distribution, finding an unknown constant in a distribution, and the mean and variance.",
  whyItMatters:
    "This page has 7 questions, six of them EASY, from 2023 to 2025. Four give a distribution with an unknown constant, find it from the total of 1 and then a probability or a mean. Three ask for the mean or variance of a count, such as the number of heads in a few tosses.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmpr-distribution",
      name: "A probability distribution and its unknown constant",
      intuition:
        "A random variable gives a number to each outcome of an experiment, such as the number of heads. Its probability distribution lists each value with its probability. These probabilities are never negative and they add up to 1, and that one fact is enough to find an unknown constant in a table.",
      definition:
        "- Each \\(P(X = x_i)\\) lies between 0 and 1, and \\(\\sum P(X = x_i) = 1\\).\n" +
        "- To find an unknown k: add every probability in the table, set the total to 1 and solve.\n" +
        "- If the equation for k is a quadratic, keep the root that makes every probability between 0 and 1.\n" +
        "- \\(P(a \\le X \\le b)\\) is the sum of the probabilities of the values from a to b; watch whether each end is included.\n" +
        "- \"Otherwise 0\" means no other value is possible.",
      formula: {
        label: "Total probability of a distribution",
        latex: "\\sum_i P(X = x_i) = 1, \\qquad 0 \\le P(X = x_i) \\le 1",
      },
      authoredExample: {
        prompt: "X takes the values 0, 1, 2, 3 with probabilities k, 2k, 3k, 4k. Find k and P(X ≥ 2).",
        steps: [
          "\\(k + 2k + 3k + 4k = 10k = 1\\), so \\(k = \\dfrac{1}{10}\\).",
          "\\(P(X \\ge 2) = 3k + 4k\\).",
        ],
        answer: "\\(k = \\dfrac{1}{10}\\), \\(P(X \\ge 2) = \\dfrac{7}{10}\\)",
      },
      selfCheckExample: {
        prompt: "P(X = x) = cx for x = 1, 2, 3 and 0 otherwise. Find c.",
        steps: [
          "c + 2c + 3c = 1.",
        ],
        answer: "\\(c = \\dfrac{1}{6}\\)",
      },
      practiceSet: [
        { prompt: "X takes only 0, 1, 2, with P(X = 0) = 0.2 and P(X = 1) = 0.5. Find P(X = 2).", answer: "0.3" },
        { prompt: "With the same X, find P(X ≤ 1).", answer: "0.7" },
        { prompt: "X takes 1, 2 with probabilities k² and k. Find k.", answer: "\\(\\dfrac{\\sqrt{5} - 1}{2}\\) (the positive root)" },
      ],
      pyqExampleId: "74a8d7e1-4167-4023-bd96-fafa8083a15b",
      traps: [
        {
          title: "A probability cannot be negative",
          body: "When the equation for k has two roots, one of them usually makes some probability negative or above 1. Reject it.",
        },
        {
          title: "Strict or not at the ends",
          body: "P(X < 2) leaves out X = 2, while P(X ≤ 2) includes it. One value's probability is the whole difference between the two answers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmpr-mean-variance",
      name: "Mean and variance",
      intuition:
        "The mean, or expectation, of a random variable is the average value it takes over many repeats: each value weighted by its probability. The variance measures the spread around that mean. For a count of successes in n independent trials, each with success chance p, both have short formulas.",
      definition:
        "- **Mean:** \\(E(X) = \\sum x_i\\,P(X = x_i)\\).\n" +
        "- **Variance:** \\(\\text{Var}(X) = E(X^2) - [E(X)]^2\\), where \\(E(X^2) = \\sum x_i^2\\,P(X = x_i)\\).\n" +
        "- **Count of successes** in n independent trials, each with success chance p: mean np, variance np(1 − p).\n" +
        "- The standard deviation is the square root of the variance.",
      formula: {
        label: "Mean and variance",
        latex: "E(X) = \\sum x_i p_i, \\qquad \\text{Var}(X) = \\sum x_i^2 p_i - \\Big(\\sum x_i p_i\\Big)^2",
      },
      authoredExample: {
        prompt: "X takes 1, 2, 3 with probabilities 0.2, 0.5, 0.3. Find its mean and variance.",
        steps: [
          "\\(E(X) = 0.2 + 1.0 + 0.9 = 2.1\\).",
          "\\(E(X^2) = 0.2 + 2.0 + 2.7 = 4.9\\).",
          "\\(\\text{Var}(X) = 4.9 - 2.1^2 = 4.9 - 4.41\\).",
        ],
        answer: "Mean 2.1, variance 0.49",
      },
      selfCheckExample: {
        prompt: "Find the mean number of heads in four tosses of a coin.",
        steps: [
          "A count of successes with n = 4, p = 1/2: mean np.",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Mean number of sixes in three throws of a die.", answer: "\\(\\dfrac{1}{2}\\)" },
        { prompt: "X takes 0 and 1 with probabilities 0.4 and 0.6. Find Var(X).", answer: "0.24" },
        { prompt: "Variance of the number of sixes in six throws of a die.", answer: "\\(\\dfrac{5}{6}\\)" },
      ],
      pyqExampleId: "d65b4c3d-675e-4326-a437-69efe5617890",
      traps: [
        {
          title: "Subtract the square of the mean",
          body: "The variance is E(X²) minus the square of E(X). E(X²) alone is not the variance, and neither is E(X) squared.",
        },
        {
          title: "Weight each value",
          body: "The mean is not the plain average of the values X can take. Each value counts in proportion to its probability.",
        },
      ],
    },
  ],
};
