import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_PR_RANDOM_NOTE: SubtopicNote = {
  subtopicName: "Random Variables and their Probability Distributions",
  title: "Random Variables and their Probability Distributions",
  oneLineDefinition:
    "A random variable gives each outcome a number; its distribution lists every value with its probability, and the mean is the sum of value times probability.",
  whyItMatters:
    "2 questions, both written: in 2023 a 5-mark answer builds the distribution of heads in two tosses and finds the mean 1, and in 2024 a 2-mark answer finds the mean 3/2 of a printed table. Both end in the same sum, Σ x·p.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmpr-distribution",
      name: "Building a probability distribution",
      intuition:
        "List every value the variable can take, count how many outcomes give each value, and turn the counts into probabilities. If they do not add up to 1, a case is missing.",
      definition:
        "- A **random variable** X assigns a number to each outcome (number of heads, number of sixes, sum of two dice).\n" +
        "- Its **probability distribution** is the table of values \\(x_i\\) with probabilities \\(p_i\\).\n" +
        "- Every \\(p_i \\geq 0\\) and \\(\\sum p_i = 1\\).\n" +
        "- Write the sample space first, then group outcomes by the value of X.",
      formula: {
        label: "Condition on a distribution",
        latex: "p_i \\geq 0, \\quad \\sum p_i = 1",
      },
      authoredExample: {
        prompt: "Two cards are drawn with replacement from a pack of 52. X is the number of aces. Find the distribution of X.",
        steps: [
          "Each draw is an ace with probability \\(\\dfrac{1}{13}\\) and not an ace with \\(\\dfrac{12}{13}\\).",
          "\\(P(X = 0) = \\left(\\dfrac{12}{13}\\right)^2 = \\dfrac{144}{169}\\), \\(P(X = 1) = 2 \\cdot \\dfrac{1}{13} \\cdot \\dfrac{12}{13} = \\dfrac{24}{169}\\), \\(P(X = 2) = \\dfrac{1}{169}\\).",
          "Check: \\(144 + 24 + 1 = 169\\).",
        ],
        answer: "X = 0, 1, 2 with probabilities \\(\\dfrac{144}{169}, \\dfrac{24}{169}, \\dfrac{1}{169}\\)",
      },
      selfCheckExample: {
        prompt: "A distribution has values 0, 1, 2 with probabilities \\(k\\), \\(2k\\), \\(3k\\). Find \\(k\\).",
        steps: ["\\(6k = 1\\)."],
        answer: "\\(k = \\dfrac{1}{6}\\)",
      },
      practiceSet: [
        { prompt: "A die is thrown. X = 1 if a six shows, else 0. Write the distribution.", answer: "\\(P(X = 0) = \\dfrac{5}{6}\\), \\(P(X = 1) = \\dfrac{1}{6}\\)" },
        { prompt: "Can 0.4, 0.5, 0.3 be a probability distribution?", answer: "No, they add up to 1.2" },
      ],
      pyqExampleId: "ec323418-86b8-4355-9252-ffae7f1dd5bb",
      traps: [
        {
          title: "Counting HT and TH once",
          body: "In two tosses, one head comes from HT and from TH, so \\(P(X = 1) = \\dfrac{2}{4}\\), not \\(\\dfrac{1}{3}\\). The three values are not equally likely.",
        },
        {
          title: "Probabilities that do not add to 1",
          body: "Add the row before using it. A total other than 1 means an outcome was missed or counted twice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmpr-mean",
      name: "Mean of a random variable",
      intuition:
        "The mean is a weighted average: each value counts as much as its probability. It is the long-run average over many repeats, so it need not be a value X can take.",
      definition:
        "- Mean (expectation): \\(\\mu = E(X) = \\sum x_i p_i\\).\n" +
        "- Multiply each value by its probability, then add.\n" +
        "- Variance: \\(\\sigma^2 = \\sum x_i^2 p_i - \\mu^2\\).",
      formula: {
        label: "Mean",
        latex: "E(X) = \\sum x_i\\, p_i",
      },
      authoredExample: {
        prompt: "A fair die is thrown. Find the mean of the number shown.",
        steps: [
          "Each of 1 to 6 has probability \\(\\dfrac{1}{6}\\).",
          "\\(E(X) = \\dfrac{1 + 2 + 3 + 4 + 5 + 6}{6} = \\dfrac{21}{6}\\).",
        ],
        answer: "\\(\\dfrac{7}{2}\\)",
      },
      selfCheckExample: {
        prompt: "X takes 1 and 2 with probabilities 0.4 and 0.6. Find E(X).",
        steps: ["\\(0.4 + 1.2\\)."],
        answer: "1.6",
      },
      practiceSet: [
        { prompt: "X takes 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Find the mean.", answer: "1.1" },
        { prompt: "For the same X, find the variance.", answer: "\\(1.7 - 1.21 = 0.49\\)" },
      ],
      pyqExampleId: "3162d70f-cf5a-4703-8e67-395d67a993e2",
      traps: [
        {
          title: "Averaging the values alone",
          body: "Adding the values and dividing by how many there are ignores the probabilities. It is right only when every value is equally likely.",
        },
        {
          title: "Expecting the mean to be a possible value",
          body: "A mean of \\(\\dfrac{3}{2}\\) heads is correct even though X is always a whole number.",
        },
      ],
    },
  ],
};
