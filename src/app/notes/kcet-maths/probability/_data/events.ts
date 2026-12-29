import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_PR_EVENTS_NOTE: SubtopicNote = {
  subtopicName: "Outcomes and the Addition Rule",
  title: "Outcomes and the Addition Rule",
  oneLineDefinition:
    "Finding a probability by counting outcomes or by using the total of 1, and combining two events with the addition rule.",
  whyItMatters:
    "6 questions, 5 of them EASY. Total probability is 1, and that one fact answers most of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmpr-count",
      name: "Counting outcomes and the total of 1",
      intuition:
        "If all outcomes are equally likely, a probability is a fraction of the outcomes. If they are not, each outcome has its own weight, and all the weights add up to 1.",
      definition:
        "- Equally likely outcomes: \\(P(A)=\\dfrac{n(A)}{n(S)}\\).\n" +
        "- Unequal outcomes: add the weights of the outcomes in \\(A\\). All weights add up to 1.\n" +
        "- Two dice: 36 outcomes. Three coins: 8 outcomes.\n" +
        "- Functions from \\(m\\) elements to \\(k\\) elements: \\(k^m\\). Onto a set of 2 elements: \\(2^m-2\\).\n" +
        "- \"Not\" is often shorter: \\(P(A)=1-P(A')\\).",
      visualizationSlug: "dice-sum-grid",
      formula: {
        label: "All outcomes together",
        latex: "P(w_1)+P(w_2)+\\dots+P(w_n)=1",
      },
      authoredExample: {
        prompt: "An experiment has four outcomes with probabilities \\(\\dfrac14,\\ p,\\ \\dfrac18\\) and \\(2p\\). Find \\(p\\).",
        steps: [
          "\\(3p+\\dfrac38=1\\).",
          "\\(3p=\\dfrac58\\).",
        ],
        answer: "\\(\\dfrac{5}{24}\\)",
      },
      selfCheckExample: {
        prompt: "A function from a set of 3 elements to a set of 2 elements is chosen at random. What is the probability that it is onto?",
        steps: [
          "All functions: \\(2^3=8\\).",
          "Only the 2 constant functions are not onto.",
        ],
        answer: "\\(\\dfrac34\\)",
      },
      practiceSet: [
        { prompt: "Two dice. \\(P(\\text{sum}=7)\\)?", answer: "\\(\\dfrac16\\)" },
        { prompt: "Three coins. \\(P(\\text{at least one head})\\)?", answer: "\\(\\dfrac78\\)" },
        { prompt: "One card from 52. \\(P(\\text{king})\\)?", answer: "\\(\\dfrac{1}{13}\\)" },
        { prompt: "\\(P(A)=0.37\\). \\(P(A')\\)?", answer: "0.63" },
      ],
      pyqExampleId: "12bd34e0-bc83-4463-b772-f39812ec304d",
      traps: [
        {
          title: "Faces, not numbers",
          body: "A die with the numbers 1, 1, 2, 2, 2, 3 still has 6 equally likely faces. The three numbers do not have probability \\(\\dfrac13\\) each.",
        },
        {
          title: "Add them as a pair",
          body: "From \\(12a+12b=1\\) you get \\(a+b=\\dfrac1{12}\\). You cannot find \\(a\\) and \\(b\\) separately, and you do not need them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmpr-addition",
      name: "The addition rule",
      intuition:
        "Adding \\(P(A)\\) and \\(P(B)\\) counts the common part twice. Take it away once. If the events cannot happen together, there is no common part and you simply add.",
      definition:
        "- \\(P(A\\cup B)=P(A)+P(B)-P(A\\cap B)\\).\n" +
        "- At least one: \\(A\\cup B\\). Both: \\(A\\cap B\\). Neither: \\(1-P(A\\cup B)\\).\n" +
        "- Mutually exclusive: \\(P(A\\cap B)=0\\).\n" +
        "- \\(P(A')+P(B')=2-P(A)-P(B)\\).",
      visualizationSlug: "venn-two-events",
      formula: {
        label: "Sum of the two probabilities",
        latex: "P(A)+P(B)=P(A\\cup B)+P(A\\cap B)",
      },
      authoredExample: {
        prompt: "\\(P(A\\cup B)=0.75\\) and \\(P(A\\cap B)=0.15\\). Find \\(P(A')+P(B')\\).",
        steps: [
          "\\(P(A)+P(B)=0.90\\).",
          "\\(2-0.90\\).",
        ],
        answer: "1.1",
      },
      selfCheckExample: {
        prompt: "\\(A\\) and \\(B\\) are mutually exclusive with \\(P(A)=\\dfrac13\\) and \\(P(B)=\\dfrac16\\). Find the probability of neither.",
        steps: [
          "\\(P(A\\cup B)=\\dfrac12\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      practiceSet: [
        { prompt: "\\(P(A)=0.5\\), \\(P(B)=0.4\\), \\(P(A\\cap B)=0.3\\). \\(P(A\\cup B)\\)?", answer: "0.6" },
        { prompt: "\\(P(A\\cup B)=0.9\\). Neither?", answer: "0.1" },
        { prompt: "\\(P(A)=0.6\\), \\(P(A\\cap B)=0.25\\). Only \\(A\\)?", answer: "0.35" },
        { prompt: "One die. \\(P(\\text{even or }5)\\)?", answer: "\\(\\dfrac23\\)" },
      ],
      pyqExampleId: "0e1179d3-f576-4c8d-bc3c-41afd87834e8",
      traps: [
        {
          title: "Two complements, two ones",
          body: "\\(P(\\bar A)+P(\\bar B)\\) is \\(2-0.8=1.2\\). It can be more than 1, because it is a sum of two probabilities and not a probability itself.",
        },
        {
          title: "Neither and either",
          body: "\\(\\dfrac45\\) is the probability that one of the two events happens, and it was printed. \"Neither\" is what is left, \\(\\dfrac15\\).",
        },
      ],
    },
  ],
};
