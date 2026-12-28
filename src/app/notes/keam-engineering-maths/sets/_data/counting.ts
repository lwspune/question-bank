import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_SE_COUNTING_NOTE: SubtopicNote = {
  subtopicName: "Counting with Venn Diagrams",
  title: "Counting with Venn Diagrams",
  oneLineDefinition:
    "Numbers in a union, an intersection, a difference and a complement, for two or three sets.",
  whyItMatters:
    "8 questions, 3 from 2026. Find the intersection, and every other region follows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemse-two",
      name: "Two sets",
      intuition:
        "Adding \\(n(A)\\) and \\(n(B)\\) counts the common elements twice. So they are subtracted once.",
      definition:
        "- \\(n(A\\cup B)=n(A)+n(B)-n(A\\cap B)\\).\n" +
        "- \\(n(A-B)=n(A)-n(A\\cap B)\\).\n" +
        "- \\(n(A\\cup B)=n(A-B)+n(A\\cap B)+n(B-A)\\).\n" +
        "- \\(n(A')=n(U)-n(A)\\) and \\(A'\\cap B'=(A\\cup B)'\\).\n" +
        "- Exactly one: \\(n(A\\cup B)-n(A\\cap B)\\).",
      visualizationSlug: "sets-venn-two",
      formula: {
        label: "Union of two sets",
        latex: "n(A\\cup B)=n(A)+n(B)-n(A\\cap B)",
      },
      authoredExample: {
        prompt: "\\(n(U)=80\\), \\(n(A)=45\\), \\(n(B)=30\\) and 15 elements are in neither set. Find \\(n(A\\cap B)\\).",
        steps: [
          "\\(n(A\\cup B)=80-15=65\\).",
          "\\(45+30-65\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "\\(n(A-B)=12\\), \\(n(B-A)=9\\) and \\(n(A\\cup B)=26\\). Find \\(n(A\\cap B)\\).",
        steps: [
          "\\(26-12-9\\).",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "\\(n(A)=18\\), \\(n(A\\cap B)=7\\). \\(n(A-B)\\)?", answer: "11" },
        { prompt: "\\(n(U)=40\\), \\(n(B)=13\\). \\(n(B')\\)?", answer: "27" },
        { prompt: "Disjoint sets with 6 and 9 elements: union?", answer: "15" },
        { prompt: "\\(A\\subset B\\), \\(n(A)=4\\), \\(n(B)=10\\). \\(n(A\\cup B)\\)?", answer: "10" },
      ],
      pyqExampleId: "92eb465a-7323-4d7f-904c-634315cb08c2",
      traps: [
        {
          title: "One more step",
          body: "If \\(n(A')\\) is asked, \\(n(A)\\) is not the end. From 66 you still need \\(116-66=50\\).",
        },
        {
          title: "Not both",
          body: "\\((A\\cap B)'\\cap(A\\cup B)\\) is \"exactly one of the two\". Subtract the common part from the union: \\(67-13=54\\).",
        },
        {
          title: "Difference is not subtraction of sizes",
          body: "\\(n(A-B)\\) is not \\(n(A)-n(B)\\). Only the common elements leave \\(A\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemse-three",
      name: "Three sets and multiples",
      intuition:
        "With three sets the pairs are subtracted, and then the centre has been removed once too often. So it is added again.",
      definition:
        "- \\(n(A\\cup B\\cup C)=\\sum n(A)-\\sum n(A\\cap B)+n(A\\cap B\\cap C)\\).\n" +
        "- Exactly two \\(=\\sum n(A\\cap B)-3n(A\\cap B\\cap C)\\).\n" +
        "- Multiples of \\(k\\) up to \\(N\\): the whole part of \\(\\dfrac Nk\\).\n" +
        "- Multiples of both \\(k\\) and \\(m\\): multiples of their LCM.",
      visualizationSlug: "sets-venn-three",
      formula: {
        label: "Exactly two of three",
        latex: "\\sum n(A\\cap B)-3\\,n(A\\cap B\\cap C)",
      },
      authoredExample: {
        prompt: "In a class of 60, 30 like Maths, 28 Physics and 22 Chemistry. 12 like M and P, 10 like P and C, 9 like M and C, and 4 like all three. How many like none?",
        steps: [
          "\\(30+28+22-(12+10+9)+4=53\\).",
          "\\(60-53\\).",
        ],
        answer: "7",
      },
      selfCheckExample: {
        prompt: "How many integers from 1 to 60 are divisible by 4 or 5?",
        steps: [
          "\\(15+12-3\\).",
        ],
        answer: "24",
      },
      practiceSet: [
        { prompt: "Same class: exactly two subjects?", answer: "19" },
        { prompt: "Multiples of 6 up to 100?", answer: "16" },
        { prompt: "Up to 30, divisible by 2 and 3?", answer: "5" },
        { prompt: "Up to 30, divisible by 2 or 3?", answer: "20" },
      ],
      pyqExampleId: "818ec3d1-946a-4d01-85e6-8bcb0787ff69",
      traps: [
        {
          title: "Three times the centre",
          body: "Each pair contains the centre. So the centre is counted 3 times in \\(S=105\\), and exactly two is \\(105-60=45\\). Subtracting 20 once gives 85, which is printed.",
        },
        {
          title: "LCM, not product",
          body: "Divisible by 4 and 6 means divisible by 12, not by 24. The product is right only when the numbers have no common factor.",
        },
        {
          title: "At least two",
          body: "At least two = exactly two + all three. The word \"exactly\" changes the answer.",
        },
      ],
    },
  ],
};
