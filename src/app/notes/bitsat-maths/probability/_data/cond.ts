import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_PR_COND_NOTE: SubtopicNote = {
  subtopicName: "Conditional Probability, Bayes' Theorem and Random Variables",
  title: "Conditional Probability, Bayes' Theorem and Random Variables",
  oneLineDefinition:
    "Probability on a reduced sample space, two independent throws and the binomial distribution.",
  whyItMatters:
    "4 questions. A condition shrinks the list of outcomes, and a binomial is fixed by n and p.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmpr-given",
      name: "Probability on a reduced sample space",
      intuition:
        "Once something is known to have happened, only those outcomes remain.",
      definition:
        "- \\(P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}\\)\n" +
        "- For equally likely outcomes: \\(\\dfrac{n(A\\cap B)}{n(B)}\\).\n" +
        "- List the outcomes of the **given** event first.\n" +
        "- \\((2,6)\\) and \\((6,2)\\) are different outcomes.",
      visualizationSlug: "conditional-restrict",
      formula: {
        label: "Conditional probability",
        latex: "P(A\\mid B)=\\dfrac{n(A\\cap B)}{n(B)}",
      },
      authoredExample: {
        prompt: "Two dice show a total of \\(7\\). Find the chance that one of them shows \\(2\\).",
        steps: [
          "There are \\(6\\) outcomes with total \\(7\\).",
          "Two of them hold a \\(2\\).",
        ],
        answer: "\\(\\dfrac13\\)",
      },
      selfCheckExample: {
        prompt: "The first die shows \\(4\\). Find the chance that the total exceeds \\(7\\).",
        steps: [
          "The second die must be \\(4,5\\) or \\(6\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      practiceSet: [
        { prompt: "Outcomes with total \\(10\\) on two dice?", answer: "\\(3\\)" },
        { prompt: "\\(P(A\\cap B)=0.2\\), \\(P(B)=0.5\\). \\(P(A\\mid B)\\)?", answer: "\\(0.4\\)" },
        { prompt: "Total is \\(4\\). Chance both dice are equal?", answer: "\\(\\dfrac13\\)" },
        { prompt: "\\(P(B\\mid B)\\)?", answer: "\\(1\\)" },
      ],
      pyqExampleId: "852ae772-ba0c-46f2-b968-9c5bc295b5eb",
      traps: [
        {
          title: "Dividing by 36",
          body: "The denominator is the number of outcomes in the given event, not the whole sample space.",
        },
        {
          title: "Order of the dice",
          body: "Count both orders of a pair with different numbers, and only one for a double.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmpr-trials",
      name: "One odd and one even in two throws",
      intuition:
        "Two independent trials multiply. A result that can happen in two orders is counted twice.",
      definition:
        "- Independent events: \\(P(A\\cap B)=P(A)P(B)\\).\n" +
        "- **Exactly one** of two: \\(p(1-q)+q(1-p)\\).\n" +
        "- With the same chance \\(p\\) on both: \\(2p(1-p)\\).\n" +
        "- A sum of two numbers is odd only when exactly one is odd.",
      formula: {
        label: "Exactly one success in two trials",
        latex: "P=2p(1-p)",
      },
      authoredExample: {
        prompt: "A coin with \\(P(H)=0.7\\) is tossed twice. Find the chance of exactly one head.",
        steps: [
          "\\(2\\times0.7\\times0.3\\).",
        ],
        answer: "\\(0.42\\)",
      },
      selfCheckExample: {
        prompt: "\\(A\\) and \\(B\\) are independent with chances \\(\\dfrac12\\) and \\(\\dfrac13\\). Find the chance that exactly one happens.",
        steps: [
          "\\(\\dfrac12\\cdot\\dfrac23+\\dfrac13\\cdot\\dfrac12\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      practiceSet: [
        { prompt: "Fair coin, two tosses: exactly one head?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(p=\\dfrac15\\): exactly one success in two?", answer: "\\(\\dfrac{8}{25}\\)" },
        { prompt: "Is odd plus odd odd?", answer: "No" },
        { prompt: "\\(p=\\dfrac13\\): no success in two?", answer: "\\(\\dfrac49\\)" },
      ],
      pyqExampleId: "cb37cd74-7089-4d62-a3c9-d1a7f1d125a0",
      traps: [
        {
          title: "One order only",
          body: "Odd then even and even then odd are different results. Count both.",
        },
        {
          title: "Adding chances",
          body: "The chances of the two throws are multiplied, not added.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmpr-binomial",
      name: "Mean, variance and mode of a binomial",
      intuition:
        "The mean and variance fix both \\(n\\) and \\(p\\). Dividing one by the other gives \\(q\\) at once.",
      definition:
        "- Mean \\(=np\\), variance \\(=npq\\), with \\(q=1-p\\).\n" +
        "- \\(q=\\dfrac{\\text{variance}}{\\text{mean}}\\)\n" +
        "- **Mode**: the whole number part of \\((n+1)p\\).\n" +
        "- If \\((n+1)p\\) is a whole number, \\((n+1)p\\) and \\((n+1)p-1\\) are both modes.\n" +
        "- **Median**: equals the mean when \\(np\\) is a whole number.",
      visualizationSlug: "binomial-mean-spread",
      formula: {
        label: "Mode of a binomial",
        latex: "\\text{mode}=\\lfloor (n+1)p\\rfloor",
      },
      authoredExample: {
        prompt: "A binomial distribution has mean \\(6\\) and variance \\(2\\). Find its mode.",
        steps: [
          "\\(q=\\dfrac13\\), \\(p=\\dfrac23\\), \\(n=9\\).",
          "\\((n+1)p=\\dfrac{20}{3}\\).",
        ],
        answer: "\\(6\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(n\\) and \\(p\\) if the mean is \\(5\\) and the variance is \\(4\\).",
        steps: [
          "\\(q=\\dfrac45\\), so \\(p=\\dfrac15\\).",
        ],
        answer: "\\(n=25,\\ p=\\dfrac15\\)",
      },
      practiceSet: [
        { prompt: "Mean when \\(n=12\\), \\(p=\\dfrac14\\)?", answer: "\\(3\\)" },
        { prompt: "Variance when \\(n=10\\), \\(p=\\dfrac12\\)?", answer: "\\(2.5\\)" },
        { prompt: "Modes when \\(n=9\\), \\(p=\\dfrac12\\)?", answer: "\\(4\\) and \\(5\\)" },
        { prompt: "Can the variance exceed the mean?", answer: "No" },
      ],
      pyqExampleId: "31398833-f6f3-43cf-8630-5e4b301738ab",
      traps: [
        {
          title: "p and q swapped",
          body: "Variance divided by mean gives \\(q\\). Subtract from \\(1\\) to get \\(p\\).",
        },
        {
          title: "Using np for the mode",
          body: "The mode uses \\((n+1)p\\) and takes the whole number part.",
        },
      ],
    },
  ],
};
