import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_SE_SUBSETS_NOTE: SubtopicNote = {
  subtopicName: "Counting Subsets",
  title: "Counting Subsets",
  oneLineDefinition:
    "How many subsets a finite set has, with and without conditions, and how to find two set sizes from their subset counts.",
  whyItMatters:
    "4 questions, 2 of them from 2026. All come from one fact: a set with n elements has 2 to the power n subsets.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmse-count",
      name: "Subsets with a condition",
      intuition:
        "To build a subset, go through the elements one by one and decide: in or out. Two choices for each element gives \\(2\\times2\\times\\dots\\), so \\(2^n\\) subsets. A condition only changes which elements are still free.",
      definition:
        "- A set with \\(n\\) elements has \\(2^n\\) subsets. The empty set and the set itself are both counted.\n" +
        "- Non-empty subsets: \\(2^n-1\\). Proper subsets: \\(2^n-1\\).\n" +
        "- \"Containing only\" some elements: count the subsets of that smaller set.\n" +
        "- Exactly \\(k\\) elements: \\(^nC_k\\).\n" +
        "- \"At least\" is quicker from the other side: all subsets minus the small ones.",
      formula: {
        label: "Subsets of a set with n elements",
        latex: "2^n={}^nC_0+{}^nC_1+\\dots+{}^nC_n",
      },
      authoredExample: {
        prompt: "\\(B=\\{1,2,\\dots,15\\}\\). How many non-empty subsets of \\(B\\) contain only multiples of 4?",
        steps: [
          "The multiples of 4 in \\(B\\) are 4, 8 and 12.",
          "A set of 3 elements has \\(2^3=8\\) subsets.",
          "Leave out the empty set: \\(8-1\\).",
        ],
        answer: "7",
      },
      selfCheckExample: {
        prompt: "A set has 5 elements. How many of its subsets have at least 3 elements?",
        steps: [
          "\\(^5C_3+{}^5C_4+{}^5C_5\\).",
          "\\(10+5+1\\).",
        ],
        answer: "16",
      },
      practiceSet: [
        { prompt: "Subsets of a set with 7 elements?", answer: "128" },
        { prompt: "Non-empty subsets of \\(\\{p,q,r,s\\}\\)?", answer: "15" },
        { prompt: "Two-element subsets of a set with 9 elements?", answer: "36" },
        { prompt: "Subsets of \\(\\{1,2,3,4\\}\\) that contain 1?", answer: "8" },
      ],
      pyqExampleId: "ba28857f-ed3c-4c56-a13d-975bc26e6911",
      traps: [
        {
          title: "Does the empty set count?",
          body: "Five odd numbers give 32 subsets and 31 non-empty ones, and KCET printed both. The 2026 question said non-empty. The 2022 question did not, and its key was still 31, because a set with nothing in it does not contain odd numbers.",
        },
        {
          title: "Only is not at least one",
          body: "\"Containing only even numbers\" means that no other number is allowed. \"Containing at least one even number\" lets the other numbers in, and gives a much bigger count.",
        },
        {
          title: "At least 2 leaves out two groups",
          body: "Remove the empty set and also every one-element subset. Removing only one of the two groups is the usual slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmse-compare",
      name: "Two sets and their subset counts",
      intuition:
        "The difference of two powers of 2 has only one such form. Take out the smaller power, and an odd number is left inside the bracket. That fixes both sizes.",
      definition:
        "- \\(2^m-2^n=2^n(2^{m-n}-1)\\).\n" +
        "- The bracket is odd. So \\(2^n\\) is the full power of 2 inside the given number.\n" +
        "- One extra element doubles the number of subsets.\n" +
        "- Powers to know: 8, 16, 32, 64, 128, 256, 512, 1024.",
      formula: {
        label: "Factor out the smaller power",
        latex: "2^m-2^n=2^n\\left(2^{m-n}-1\\right)",
      },
      authoredExample: {
        prompt: "One set has 240 more subsets than another. Find the two sizes.",
        steps: [
          "\\(240=16\\times15\\).",
          "\\(2^n=16\\), so \\(n=4\\).",
          "\\(2^{m-n}-1=15\\), so \\(m-n=4\\) and \\(m=8\\).",
        ],
        answer: "8 and 4 elements",
      },
      selfCheckExample: {
        prompt: "The first set has 2 more elements than the second, and 96 more subsets. Find the size of the second set.",
        steps: [
          "\\(2^n(2^2-1)=96\\).",
          "\\(2^n=32\\).",
        ],
        answer: "5 elements",
      },
      practiceSet: [
        { prompt: "\\(2^m-2^n=28\\). Find \\(m,n\\).", answer: "\\(m=5,\\ n=2\\)" },
        { prompt: "\\(2^m=512\\). \\(m\\)?", answer: "9" },
        { prompt: "One element is added to a set. The number of subsets?", answer: "It doubles" },
        { prompt: "\\(2^m-2^n=112\\). Find \\(m,n\\).", answer: "\\(m=7,\\ n=4\\)" },
      ],
      pyqExampleId: "7a85bccf-1fdc-4eef-b0db-365c99357a15",
      traps: [
        {
          title: "Try the options",
          body: "With four pairs printed, put each into \\(2^m-2^n\\). It takes a few seconds, and only one pair works.",
        },
        {
          title: "Keep the order",
          body: "\"Respectively\" means that \\(m\\) comes first. The set with more subsets is the larger one, so \\(m>n\\).",
        },
        {
          title: "Difference of sizes is not enough",
          body: "The pair (5, 1) differs by 4 and gives \\(32-2=30\\). The pair (8, 4) also differs by 4 and gives \\(256-16=240\\). You need both numbers.",
        },
      ],
    },
  ],
};
