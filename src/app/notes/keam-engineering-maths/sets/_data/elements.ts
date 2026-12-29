import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_SE_ELEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Subsets, Lists and Products of Sets",
  title: "Subsets, Lists and Products of Sets",
  oneLineDefinition:
    "Counting subsets with conditions, listing the elements of a set, and the size of a Cartesian product.",
  whyItMatters:
    "6 questions, 3 from 2025. Small sets can be listed, and it is the safest method.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemse-subsets",
      name: "Counting subsets",
      intuition:
        "For each element there are two choices, in or out. An element that is fixed by a condition has no choice.",
      definition:
        "- A set with \\(m\\) elements has \\(2^m\\) subsets and \\(2^m-1\\) proper subsets.\n" +
        "- Subsets with exactly \\(r\\) elements: \\(^mC_r\\).\n" +
        "- With conditions: \\(2^{\\text{free elements}}\\).\n" +
        "- \\(2^m-2^k=2^k(2^{m-k}-1)\\): a power of 2 times an odd number.",
      formula: {
        label: "Number of subsets",
        latex: "2^m=2^k\\cdot2^{m-k}",
      },
      authoredExample: {
        prompt: "How many subsets of \\(\\{a,b,c,d,e,f\\}\\) contain \\(a\\) and \\(b\\) but not \\(c\\)?",
        steps: [
          "Free: \\(d,e,f\\).",
          "\\(2^3\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "\\(2^m-2^k=112\\). Find \\(m\\) and \\(k\\).",
        steps: [
          "\\(112=16\\cdot7\\), so \\(2^k=16\\) and \\(2^{m-k}=8\\).",
        ],
        answer: "\\(m=7\\), \\(k=4\\)",
      },
      practiceSet: [
        { prompt: "Subsets of a set with 5 elements?", answer: "32" },
        { prompt: "Subsets of 6 elements with exactly 3?", answer: "20" },
        { prompt: "Proper subsets of \\(\\{1,2,3\\}\\)?", answer: "7" },
        { prompt: "Subsets of \\(\\phi\\)?", answer: "1" },
      ],
      pyqExampleId: "587bbd5b-67e5-4e8d-9a03-5c1ddae05bb9",
      traps: [
        {
          title: "Read the difference",
          body: "\\(A\\setminus B=\\{d\\}\\) says that \\(d\\) is not in \\(B\\) and all other elements of \\(A\\) are. Only elements outside \\(A\\) are free.",
        },
        {
          title: "Both sizes",
          body: "\"2 or 6 elements\" means \\(^8C_2+{}^8C_6=56\\). KEAM printed 28, which is only one of them.",
        },
        {
          title: "Factor first",
          body: "For \\(2^m-2^k=48\\) do not guess. \\(48=16\\cdot3\\) gives \\(k=4\\) at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemse-list",
      name: "Listing elements and products",
      intuition:
        "If the conditions leave only a few possible values, write them all. For a product of two sets, the size is the product of the sizes.",
      definition:
        "- \\(n(A\\times B)=n(A)\\,n(B)\\).\n" +
        "- For \\(ax^2+by^2=c\\) in integers, test the few squares that are small enough.\n" +
        "- Each nonzero value has two signs, and 0 has one.\n" +
        "- For an intersection, list the smaller set and test each element.",
      visualizationSlug: "sets-cartesian-grid",
      formula: {
        label: "Cartesian product",
        latex: "n(A\\times B)=n(A)\\cdot n(B)",
      },
      authoredExample: {
        prompt: "How many integer pairs satisfy \\(x^2+y^2=25\\)?",
        steps: [
          "\\((0,\\pm5)\\) and \\((\\pm5,0)\\): 4.",
          "\\((\\pm3,\\pm4)\\) and \\((\\pm4,\\pm3)\\): 8.",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "\\(n(A\\times B)=77\\) and both sets have more than one element. Find the two sizes.",
        steps: [
          "\\(77=7\\cdot11\\).",
        ],
        answer: "7 and 11",
      },
      practiceSet: [
        { prompt: "\\(n(A)=3\\), \\(n(B)=6\\). \\(n(A\\times B)\\)?", answer: "18" },
        { prompt: "Integer pairs with \\(x^2+y^2=1\\)?", answer: "4" },
        { prompt: "Common elements of \\(\\{2,4,6,8\\}\\) and multiples of 4?", answer: "\\(\\{4,8\\}\\)" },
        { prompt: "\\(n(A)=2\\). \\(n(A\\times A)\\)?", answer: "4" },
      ],
      pyqExampleId: "8a36773e-58fa-4c63-82a3-6c86ea7dd5de",
      traps: [
        {
          title: "Count the signs",
          body: "\\(x=\\pm4\\) with \\(y=\\pm1\\) gives 4 pairs, not 2. Two such families give 8.",
        },
        {
          title: "Less than or up to",
          body: "\"Multiple of 2 less than 36\" stops at 34. So 36 is not in the set, and the options with 36 are wrong.",
        },
        {
          title: "More than one element",
          body: "\\(155=1\\cdot155\\) is also a factorisation. The words \"more than one element\" remove it.",
        },
      ],
    },
  ],
};
