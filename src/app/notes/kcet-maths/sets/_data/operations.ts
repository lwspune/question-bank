import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_SE_OPERATIONS_NOTE: SubtopicNote = {
  subtopicName: "Set Operations and Sizes",
  title: "Set Operations and Sizes",
  oneLineDefinition:
    "Listing the elements of a set, finding unions and differences, and the possible sizes of a union, an intersection and a product.",
  whyItMatters:
    "4 questions, 2 of them from 2025. The sets are small, so write them out and read the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmse-list",
      name: "Listing and combining sets",
      intuition:
        "A rule such as \\(\\{x:x^2=9\\}\\) hides a short list. Once you have the list, every operation is only a matter of keeping or crossing out elements.",
      definition:
        "- Solve the condition, then check which kind of number is allowed: natural, integer or real.\n" +
        "- \\(A\\cup B\\): in at least one. \\(A\\cap B\\): in both. \\(A-B\\): in \\(A\\) but not in \\(B\\).\n" +
        "- Work inside the brackets first.\n" +
        "- Empty set: no allowed number satisfies the condition.",
      visualizationSlug: "set-operations-venn",
      formula: {
        label: "Difference of sets",
        latex: "A-B=\\{x:x\\in A\\text{ and }x\\notin B\\}",
      },
      authoredExample: {
        prompt: "\\(P=\\{x:x^2=16,\\ x\\in Z\\}\\), \\(Q=\\{x:x\\in N,\\ 3\\le x\\le6\\}\\) and \\(S=\\{5,6,7\\}\\). Find \\((Q-S)\\cup P\\).",
        steps: [
          "\\(P=\\{-4,4\\}\\) and \\(Q=\\{3,4,5,6\\}\\).",
          "\\(Q-S=\\{3,4\\}\\).",
          "Join with \\(P\\). Write 4 once.",
        ],
        answer: "\\(\\{-4,3,4\\}\\)",
      },
      selfCheckExample: {
        prompt: "Which of these is empty: \\(\\{x\\in N:x+5=2\\}\\) or \\(\\{x\\in Z:x+5=2\\}\\)?",
        steps: [
          "\\(x=-3\\) in both cases.",
          "\\(-3\\) is an integer but not a natural number.",
        ],
        answer: "The first one",
      },
      practiceSet: [
        { prompt: "\\(\\{1,2,3,4\\}-\\{3,4,5\\}\\)?", answer: "\\(\\{1,2\\}\\)" },
        { prompt: "Primes less than 10?", answer: "\\(\\{2,3,5,7\\}\\)" },
        { prompt: "\\(\\{x\\in R:x^2+7=0\\}\\)?", answer: "Empty set" },
        { prompt: "\\(\\{x\\in R:x^2-x-6=0\\}\\)?", answer: "\\(\\{-2,3\\}\\)" },
      ],
      pyqExampleId: "fa7e9710-840c-4401-98f8-b28cd1e384a9",
      traps: [
        {
          title: "Both square roots",
          body: "\\(x^2=9\\) in integers gives \\(-3\\) and \\(3\\). Forgetting the negative one leads to \\(\\{3,4\\}\\) in place of \\(\\{-3,3,4\\}\\).",
        },
        {
          title: "Order of a difference",
          body: "\\(B-C\\) removes from \\(B\\) whatever is in \\(C\\). \\(C-B\\) is a different set.",
        },
        {
          title: "Real or not",
          body: "\\(x^2+1=0\\) has no solution in real numbers, so its set is empty. The other three equations in that question have real roots.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmse-sizes",
      name: "Possible sizes and products of sets",
      intuition:
        "Slide the smaller set over the larger one. When it sits fully inside, the union is as small as possible and the intersection as large as possible. When they do not touch, it is the other way round.",
      definition:
        "- \\(n(A\\cup B)\\) lies between the larger size and the sum of the sizes.\n" +
        "- \\(n(A\\cap B)\\) lies between 0 and the smaller size, when nothing else limits the sets.\n" +
        "- \\(n(A\\cup B)+n(A\\cap B)=n(A)+n(B)\\) in every case.\n" +
        "- \\(n(A\\times B)=n(A)\\cdot n(B)\\).",
      visualizationSlug: "sets-venn-two",
      formula: {
        label: "Limits of a union",
        latex: "\\max(p,q)\\le n(A\\cup B)\\le p+q",
      },
      authoredExample: {
        prompt: "\\(n(A)=5\\) and \\(n(B)=9\\). Find the smallest and the largest value of \\(n(A\\cup B)\\).",
        steps: [
          "Smallest: \\(A\\) is inside \\(B\\), so 9.",
          "Largest: no common element, so \\(5+9\\).",
        ],
        answer: "9 and 14",
      },
      selfCheckExample: {
        prompt: "\\(n(A\\times B)=11\\). Find \\(n(A)+n(B)\\).",
        steps: [
          "11 is a prime, so the sizes are 1 and 11.",
        ],
        answer: "12",
      },
      practiceSet: [
        { prompt: "\\(n(A)=4\\), \\(n(B)=7\\). Largest \\(n(A\\cap B)\\)?", answer: "4" },
        { prompt: "\\(n(A)=4\\), \\(n(B)=5\\). \\(n(A\\times B)\\)?", answer: "20" },
        { prompt: "\\(n(A)=8\\), \\(n(B)=10\\), \\(n(A\\cup B)=13\\). \\(n(A\\cap B)\\)?", answer: "5" },
        { prompt: "\\(n(A\\times B)=13\\). The two sizes?", answer: "1 and 13" },
      ],
      pyqExampleId: "87c4d75e-88df-4a3e-aacf-5e3f82a0dd5e",
      traps: [
        {
          title: "Minimum union",
          body: "A union can never be smaller than the larger set. With 3 and 6 elements the minimum is 6, not 3.",
        },
        {
          title: "Prime product",
          body: "\\(pq=7\\) has only one pair, 1 and 7. So \\(p^2+q^2=1+49=50\\). The option 49 forgets the 1.",
        },
        {
          title: "A product is not a union",
          body: "\\(n(A\\times B)\\) multiplies the sizes. \\(n(A\\cup B)\\) adds them and then removes the common part.",
        },
      ],
    },
  ],
};
