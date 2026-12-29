import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_PR_CONDITIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conditional Probability and Independent Events",
  title: "Conditional Probability and Independent Events",
  oneLineDefinition:
    "Probability when something is already known, and events that do not influence each other.",
  whyItMatters:
    "7 questions, 2 of them from 2022 and 3 from 2025. Two short formulas cover the page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmpr-given",
      name: "Conditional probability",
      intuition:
        "Once you know that \\(B\\) has happened, everything outside \\(B\\) is gone. \\(B\\) becomes the whole world, and you ask which part of it is also in \\(A\\).",
      definition:
        "- \\(P(A|B)=\\dfrac{P(A\\cap B)}{P(B)}\\), with \\(P(B)\\ne0\\).\n" +
        "- \\(P(A\\cap B)=P(A|B)P(B)=P(B|A)P(A)\\).\n" +
        "- \\(A\\subset B\\): \\(A\\cap B=A\\), so \\(P(A|B)=\\dfrac{P(A)}{P(B)}\\ge P(A)\\) and \\(P(B|A)=1\\).\n" +
        "- \\(P(A'\\cap B')=1-P(A\\cup B)\\).",
      visualizationSlug: "conditional-restrict",
      formula: {
        label: "Product rule, two ways",
        latex: "P(A|B)\\,P(B)=P(A\\cap B)=P(B|A)\\,P(A)",
      },
      authoredExample: {
        prompt: "\\(P(A)=0.6\\), \\(P(B)=0.5\\) and \\(P(A|B)=0.4\\). Find \\(P(A'\\cap B')\\).",
        steps: [
          "\\(P(A\\cap B)=0.4\\times0.5=0.2\\).",
          "\\(P(A\\cup B)=0.6+0.5-0.2=0.9\\).",
          "\\(1-0.9\\).",
        ],
        answer: "0.1",
      },
      selfCheckExample: {
        prompt: "\\(P(A)=\\dfrac38\\), \\(P(B|A)=\\dfrac13\\) and \\(P(A|B)=\\dfrac14\\). Find \\(P(B)\\).",
        steps: [
          "\\(P(A\\cap B)=\\dfrac13\\cdot\\dfrac38=\\dfrac18\\).",
          "\\(P(B)=\\dfrac18\\div\\dfrac14\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      practiceSet: [
        { prompt: "\\(P(A\\cap B)=0.12\\), \\(P(B)=0.3\\). \\(P(A|B)\\)?", answer: "0.4" },
        { prompt: "One die shows an even number. \\(P(\\text{it is }2)\\)?", answer: "\\(\\dfrac13\\)" },
        { prompt: "\\(A\\subset B\\), \\(P(A)=0.2\\), \\(P(B)=0.8\\). \\(P(A|B)\\)?", answer: "0.25" },
        { prompt: "\\(P(A|B)=0.7\\). \\(P(A'|B)\\)?", answer: "0.3" },
      ],
      pyqExampleId: "477a6965-762c-4877-8bd7-534b276f74f7",
      traps: [
        {
          title: "Divide by the condition",
          body: "\\(P(A|B)\\) has \\(P(B)\\) below, and \\(P(B|A)\\) has \\(P(A)\\) below. Both have the same top.",
        },
        {
          title: "Equal probability is not equal events",
          body: "\\(P(A|B)=P(B|A)\\) gives \\(P(A)=P(B)\\). It does not make \\(A\\) and \\(B\\) the same event, although \\(A=B\\) was printed as an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmpr-independent",
      name: "Independent events",
      intuition:
        "Two events are independent if knowing one tells you nothing about the other. Then \\(P(A|B)\\) is just \\(P(A)\\), and the probability of both is the product.",
      definition:
        "- Independent: \\(P(A\\cap B)=P(A)P(B)\\).\n" +
        "- Then \\(A',B\\) and \\(A,B'\\) and \\(A',B'\\) are independent as well.\n" +
        "- Neither: \\(P(A')P(B')\\). At least one: \\(1-P(A')P(B')\\).\n" +
        "- Mutually exclusive events with nonzero probabilities are never independent.",
      visualizationSlug: "exclusive-vs-independent",
      formula: {
        label: "At least one of two",
        latex: "P(A\\cup B)=1-P(A')\\,P(B')",
      },
      authoredExample: {
        prompt: "\\(A\\) and \\(B\\) are independent with \\(P(A')=0.4\\) and \\(P(A\\cup B)=0.8\\). Find \\(P(B)\\).",
        steps: [
          "\\(1-0.8=P(A')P(B')\\).",
          "\\(0.2=0.4\\,P(B')\\), so \\(P(B')=0.5\\).",
        ],
        answer: "0.5",
      },
      selfCheckExample: {
        prompt: "Two students solve a problem independently with probabilities \\(\\dfrac25\\) and \\(\\dfrac13\\). Find the probability that it is solved.",
        steps: [
          "Neither: \\(\\dfrac35\\cdot\\dfrac23=\\dfrac25\\).",
          "\\(1-\\dfrac25\\).",
        ],
        answer: "\\(\\dfrac35\\)",
      },
      practiceSet: [
        { prompt: "Independent, \\(P(A)=0.3\\), \\(P(B)=0.6\\). Both?", answer: "0.18" },
        { prompt: "Same events: neither?", answer: "0.28" },
        { prompt: "\\(P(A)=\\dfrac12\\), \\(P(B)=\\dfrac15\\), \\(P(A\\cap B)=\\dfrac{1}{10}\\). Independent?", answer: "Yes" },
        { prompt: "Two coins. \\(P(\\text{two heads})\\)?", answer: "\\(\\dfrac14\\)" },
      ],
      pyqExampleId: "cec21d94-c4d4-485b-aa04-b11d47b69510",
      traps: [
        {
          title: "Exclusive is not independent",
          body: "If \\(A\\) and \\(B\\) cannot happen together, then \\(A\\) happening tells you that \\(B\\) did not. That is as dependent as two events can be.",
        },
        {
          title: "Neither is not 1 minus both",
          body: "For the man and his wife, both live with probability \\(\\dfrac1{12}\\). \"Neither\" is \\(\\dfrac34\\cdot\\dfrac23=\\dfrac12\\), not \\(\\dfrac{11}{12}\\).",
        },
      ],
    },
  ],
};
