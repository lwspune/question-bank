import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_PR_CONDITIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conditional Probability and Independence",
  title: "Conditional Probability and Independence",
  oneLineDefinition:
    "Probability when something is already known, successive draws, and events that do not affect each other.",
  whyItMatters:
    "17 questions, 9 from 2025. Find P(A ∩ B) first, whatever is asked.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kempr-given",
      name: "Conditional probability",
      intuition:
        "\"Given \\(B\\)\" makes \\(B\\) the new sample space. Only the part of \\(A\\) inside \\(B\\) still counts.",
      definition:
        "- \\(P(A|B)=\\dfrac{P(A\\cap B)}{P(B)}\\).\n" +
        "- \\(P(A\\cap B')=P(A)-P(A\\cap B)\\).\n" +
        "- \\(P(A'|B')=\\dfrac{1-P(A\\cup B)}{1-P(B)}\\).\n" +
        "- \\(P(A\\cap B)=P(A|B)\\,P(B)=P(B|A)\\,P(A)\\).\n" +
        "- For dice, list only the outcomes that agree with what is known.",
      visualizationSlug: "conditional-restrict",
      formula: {
        label: "Conditional probability",
        latex: "P(A|B)=\\dfrac{P(A\\cap B)}{P(B)}",
      },
      authoredExample: {
        prompt: "\\(P(A)=0.6\\), \\(P(B)=0.5\\), \\(P(A\\cup B)=0.9\\). Find \\(P(A|B')\\).",
        steps: [
          "\\(P(A\\cap B)=0.6+0.5-0.9=0.2\\).",
          "\\(P(A\\cap B')=0.4\\) and \\(P(B')=0.5\\).",
        ],
        answer: "0.8",
      },
      selfCheckExample: {
        prompt: "Two dice are thrown and the first shows 6. Find the probability that the sum is at least 10.",
        steps: [
          "The second must show 4, 5 or 6.",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      practiceSet: [
        { prompt: "\\(P(A\\cap B)=\\dfrac{1}{12}\\), \\(P(B)=\\dfrac13\\). \\(P(A|B)\\)?", answer: "\\(\\dfrac14\\)" },
        { prompt: "\\(P(B|A)=0.3\\), \\(P(A)=0.5\\). \\(P(A\\cap B)\\)?", answer: "0.15" },
        { prompt: "A die shows an even number. Probability of 2?", answer: "\\(\\dfrac13\\)" },
        { prompt: "\\(P(A|B)=1\\). What does it say?", answer: "\\(B\\) is inside \\(A\\), apart from probability 0" },
      ],
      pyqExampleId: "8ebb32ca-9d0f-4f82-a505-68fa9d7f1d07",
      traps: [
        {
          title: "Divide by the condition",
          body: "In \\(P(A|B)\\) the denominator is \\(P(B)\\). For \\(P(A|B')\\) it is \\(P(B')=1-P(B)\\).",
        },
        {
          title: "Do not add conditionals",
          body: "\\(P(A|B)+P(A|B')\\) is not 1. It is \\(P(A|B)+P(A'|B)\\) that equals 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kempr-steps",
      name: "Successive draws and total probability",
      intuition:
        "For events in steps, multiply along the path. If there are several paths to the same event, add them.",
      definition:
        "- \\(P(A\\cap B)=P(A)\\,P(B|A)\\).\n" +
        "- Without replacement: the second draw has one object fewer, and one colour may have fewer too.\n" +
        "- Total probability: \\(P(A)=P(B)P(A|B)+P(B')P(A|B')\\).",
      visualizationSlug: "probability-tree",
      formula: {
        label: "Total probability",
        latex: "P(A)=P(B)\\,P(A|B)+P(B')\\,P(A|B')",
      },
      authoredExample: {
        prompt: "Machine 1 makes 60% of the items, 2% of them faulty. Machine 2 makes the rest, 5% of them faulty. Find the probability that an item is faulty.",
        steps: [
          "\\(0.6\\cdot0.02+0.4\\cdot0.05=0.012+0.020\\).",
        ],
        answer: "0.032",
      },
      selfCheckExample: {
        prompt: "A bag has 3 green and 7 blue balls. Two are drawn one by one without replacement. Find the probability of green first and then blue.",
        steps: [
          "\\(\\dfrac{3}{10}\\cdot\\dfrac79\\).",
        ],
        answer: "\\(\\dfrac{7}{30}\\)",
      },
      practiceSet: [
        { prompt: "Same bag: both green?", answer: "\\(\\dfrac{1}{15}\\)" },
        { prompt: "\\(P(A)=0.8\\), \\(P(B|A)=0.5\\). \\(P(A\\cap B)\\)?", answer: "0.4" },
        { prompt: "\\(P(B)=\\dfrac12\\), \\(P(A|B)=\\dfrac13\\), \\(P(A|B')=\\dfrac23\\). \\(P(A)\\)?", answer: "\\(\\dfrac12\\)" },
        { prompt: "Two aces from 52 cards without replacement?", answer: "\\(\\dfrac{1}{221}\\)" },
      ],
      pyqExampleId: "142cf5c6-2357-440c-a6d7-6e18ea5dc529",
      traps: [
        {
          title: "Use what is left",
          body: "After 3 white marbles leave a box of 10, the second draw is from 7. \\(\\dfrac{^4C_3}{^7C_3}\\) is right, and \\(\\dfrac{^4C_3}{^{10}C_3}\\) is not.",
        },
        {
          title: "Order given means one path",
          body: "\"First white, then black\" is one path. Do not double it. Double only when the order is free.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kempr-independent",
      name: "Independent events and repeated trials",
      intuition:
        "If one event does not change the chance of the other, the probability of both is the product.",
      definition:
        "- Independent: \\(P(A\\cap B)=P(A)P(B)\\).\n" +
        "- Then \\(P(A\\cup B)=1-P(A')P(B')\\).\n" +
        "- With replacement, the draws are independent.\n" +
        "- First success on trial \\(k\\): \\(q^{k-1}p\\), where \\(q=1-p\\).",
      formula: {
        label: "Independent events",
        latex: "P(A\\cup B)=1-P(A')\\,P(B')",
      },
      authoredExample: {
        prompt: "\\(A\\) and \\(B\\) are independent, \\(P(A)=0.3\\), \\(P(B)=0.6\\). Find the probability that exactly one occurs.",
        steps: [
          "\\(0.3\\cdot0.4+0.7\\cdot0.6=0.12+0.42\\).",
        ],
        answer: "0.54",
      },
      selfCheckExample: {
        prompt: "A player hits a target with probability \\(\\dfrac13\\) each time. Find the probability that the first hit is on the third shot.",
        steps: [
          "\\(\\left(\\dfrac23\\right)^2\\cdot\\dfrac13\\).",
        ],
        answer: "\\(\\dfrac{4}{27}\\)",
      },
      practiceSet: [
        { prompt: "Independent, \\(P(A)=\\dfrac12\\), \\(P(B)=\\dfrac25\\). Both?", answer: "\\(\\dfrac15\\)" },
        { prompt: "The same: at least one?", answer: "\\(\\dfrac{7}{10}\\)" },
        { prompt: "Coin until a head: \\(P(X=4)\\)?", answer: "\\(\\dfrac{1}{16}\\)" },
        { prompt: "\\(P(A)=0.5\\), \\(P(B)=0.4\\), \\(P(A\\cap B)=0.2\\). Independent?", answer: "Yes" },
      ],
      pyqExampleId: "6fe2a5bc-bce1-4183-9669-8bee9ab597e5",
      traps: [
        {
          title: "Independent is not exclusive",
          body: "Exclusive events have intersection 0. Independent events have intersection \\(P(A)P(B)\\). With \\(P(A)=0.4\\) and union 0.7, treating them as exclusive gives 0.3, a printed option.",
        },
        {
          title: "Which power is larger?",
          body: "\\(\\dfrac{P(X=2)}{P(X=5)}\\) is above 1, because a long wait is less likely. So the answer is \\(\\dfrac{216}{125}\\) and not \\(\\dfrac{125}{216}\\).",
        },
      ],
    },
  ],
};
