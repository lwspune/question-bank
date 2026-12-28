import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_PR_EVENTS_NOTE: SubtopicNote = {
  subtopicName: "Events and the Addition Rule",
  title: "Events and the Addition Rule",
  oneLineDefinition:
    "Probabilities that add to 1, and the link between a union and an intersection.",
  whyItMatters:
    "8 questions, 8 of them EASY. The words exhaustive and exclusive tell you what adds to 1.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kempr-total",
      name: "Probabilities that add to 1",
      intuition:
        "Exactly one outcome of an experiment happens. So the probabilities of all separate outcomes together make 1.",
      definition:
        "- Mutually exclusive: no common outcome. Exhaustive: together they cover everything.\n" +
        "- Both: \\(P(A)+P(B)+P(C)=1\\).\n" +
        "- \\(aP(A)=bP(B)=cP(C)=t\\): write each as a fraction of \\(t\\) and add.\n" +
        "- Every probability must also lie between 0 and 1.",
      formula: {
        label: "Exclusive and exhaustive",
        latex: "P(A)+P(B)+P(C)=1",
      },
      authoredExample: {
        prompt: "\\(A,B,C\\) are mutually exclusive and exhaustive, with \\(3P(A)=2P(B)=6P(C)\\). Find \\(P(B)\\).",
        steps: [
          "Call it \\(t\\): \\(\\dfrac t3+\\dfrac t2+\\dfrac t6=t=1\\).",
          "\\(P(B)=\\dfrac t2\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      selfCheckExample: {
        prompt: "Four outcomes have probabilities \\(k,\\ 3k,\\ 5k,\\ 10k^2\\). Find \\(k\\).",
        steps: [
          "\\(10k^2+9k-1=0\\), so \\((10k-1)(k+1)=0\\).",
        ],
        answer: "\\(\\dfrac{1}{10}\\)",
      },
      practiceSet: [
        { prompt: "Outcomes \\(k,2k,3k,4k\\). \\(k\\)?", answer: "\\(\\dfrac{1}{10}\\)" },
        { prompt: "\\(P(E)=0.35\\). \\(P(E')\\)?", answer: "0.65" },
        { prompt: "\\(P(A)=2P(B)\\), exclusive and exhaustive. \\(P(B)\\)?", answer: "\\(\\dfrac13\\)" },
        { prompt: "Die: are \\(\\{1,2\\}\\) and \\(\\{3,4\\}\\) exhaustive?", answer: "No" },
      ],
      pyqExampleId: "f22e0535-7faa-4f1f-a0fd-9eb2c6c79e88",
      traps: [
        {
          title: "Largest coefficient, smallest probability",
          body: "If \\(2P(A)=3P(B)=4P(C)\\), then \\(P(A)\\) is the largest. Dividing in the ratio \\(2:3:4\\) is wrong.",
        },
        {
          title: "Check the sum of each option",
          body: "Three fractions over 190 must have tops that add to 190. A sum of 191 is not permitted, however close it is.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kempr-union",
      name: "Union, intersection and complements",
      intuition:
        "Adding \\(P(A)\\) and \\(P(B)\\) counts the common part twice. Subtract it once to get the union.",
      definition:
        "- \\(P(A\\cup B)=P(A)+P(B)-P(A\\cap B)\\).\n" +
        "- Mutually exclusive: \\(P(A\\cap B)=0\\).\n" +
        "- \\(P(A'\\cap B')=1-P(A\\cup B)\\) and \\(P(A'\\cup B')=1-P(A\\cap B)\\).\n" +
        "- \"At least one\" is the union.",
      visualizationSlug: "venn-two-events",
      formula: {
        label: "Addition rule",
        latex: "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)",
      },
      authoredExample: {
        prompt: "\\(P(A)=0.5\\), \\(P(B)=0.4\\) and \\(P(A'\\cap B')=0.2\\). Find \\(P(A\\cap B)\\).",
        steps: [
          "\\(P(A\\cup B)=1-0.2=0.8\\).",
          "\\(0.5+0.4-0.8\\).",
        ],
        answer: "0.1",
      },
      selfCheckExample: {
        prompt: "\\(P(A')+P(B')=1.1\\) and \\(P(A\\cap B)=0.3\\). Find \\(P(A\\cup B)\\).",
        steps: [
          "\\(P(A)+P(B)=2-1.1=0.9\\).",
        ],
        answer: "0.6",
      },
      practiceSet: [
        { prompt: "Exclusive, \\(P(A)=\\dfrac14\\), \\(P(B)=\\dfrac13\\). Union?", answer: "\\(\\dfrac{7}{12}\\)" },
        { prompt: "\\(P(A\\cup B)=0.75\\). Neither?", answer: "0.25" },
        { prompt: "\\(P(A)=0.6\\), \\(P(A\\cap B)=0.25\\). Only \\(A\\)?", answer: "0.35" },
        { prompt: "\\(P(A\\cap B)=0.4\\). \\(P(A'\\cup B')\\)?", answer: "0.6" },
      ],
      pyqExampleId: "987c4d0a-e2cb-4d10-b9d0-f700209b901d",
      traps: [
        {
          title: "Prime over the bracket",
          body: "\\(P(A'\\cup B')\\) comes from the intersection, not from the union. The two symbols exchange when the primes move inside.",
        },
        {
          title: "Complement first",
          body: "If \\(P(B')=0.8\\) is given, \\(P(B)=0.2\\). Putting 0.8 into the addition rule gives a negative or too large number.",
        },
      ],
    },
  ],
};
