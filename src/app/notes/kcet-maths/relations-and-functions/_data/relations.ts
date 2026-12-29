import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_RF_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Relations and Equivalence Classes",
  title: "Relations and Equivalence Classes",
  oneLineDefinition:
    "Listing the pairs of a relation, counting all relations between two sets, and finding equivalence classes.",
  whyItMatters:
    "6 questions, 2 of them from 2026. The same relation, 3a + 2b = 27, was asked in both 2022 and 2023.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmrf-pairs",
      name: "Listing the pairs of a relation",
      intuition:
        "A relation is a set of ordered pairs. A pair belongs to it only if both numbers come from the right set and the rule holds. So test the pair, one condition at a time.",
      definition:
        "- \\(aRb\\) means the same as \\((a,b)\\in R\\).\n" +
        "- On \\(N\\) the numbers are 1, 2, 3, … Zero, fractions and negative numbers are out.\n" +
        "- To list all pairs, solve for one letter and try values of the other.\n" +
        "- Two conditions joined by a comma must both hold.",
      visualizationSlug: "sets-relation-digraph",
      formula: {
        label: "Listing on natural numbers",
        latex: "pa+qb=c\\ \\Rightarrow\\ b=\\dfrac{c-pa}{q}\\in N",
      },
      authoredExample: {
        prompt: "\\(R\\) is defined on \\(N\\) by \\(aRb\\) if \\(2a+5b=30\\). List \\(R\\).",
        steps: [
          "\\(a=\\dfrac{30-5b}{2}\\), so \\(b\\) must be even.",
          "\\(b=2\\): \\(a=10\\). \\(b=4\\): \\(a=5\\).",
          "\\(b=6\\): \\(a=0\\), which is not in \\(N\\).",
        ],
        answer: "\\(\\{(10,2),(5,4)\\}\\)",
      },
      selfCheckExample: {
        prompt: "\\(R=\\{(a,b):a=b+3,\\ a<9\\}\\) on \\(N\\). Is \\((9,6)\\) in \\(R\\)?",
        steps: [
          "\\(9=6+3\\) holds.",
          "\\(a<9\\) fails for \\(a=9\\).",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Is \\((4,1)\\) in \\(\\{(a,b):a+b=5\\}\\) on \\(N\\)?", answer: "Yes" },
        { prompt: "\\(a+4b=9\\) on \\(N\\). How many pairs?", answer: "2" },
        { prompt: "\\(R=\\{(x,x^2):x\\in\\{1,2,3\\}\\}\\). Range?", answer: "\\(\\{1,4,9\\}\\)" },
        { prompt: "\\(x+y=4\\) on \\(N\\). How many pairs?", answer: "3" },
      ],
      pyqExampleId: "88fb4fbb-a49b-450a-a631-c4e07d1a752a",
      traps: [
        {
          title: "Zero is not in N",
          body: "For \\(3a+2b=27\\) the pair \\((9,0)\\) satisfies the equation, and KCET printed a list that contains it. It is wrong, because 0 is not a natural number.",
        },
        {
          title: "Order of the pair",
          body: "\\((1,12)\\) and \\((12,1)\\) are different pairs. A list with every pair turned round, such as \\((2,1),(9,3)\\), looks familiar but fails the rule.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmrf-number",
      name: "How many relations",
      intuition:
        "Every relation from \\(A\\) to \\(B\\) is a subset of \\(A\\times B\\). So counting relations is counting subsets of a set with \\(n(A)\\,n(B)\\) elements.",
      definition:
        "- Relations from \\(A\\) to \\(B\\): \\(2^{mn}\\), with \\(m=n(A)\\) and \\(n=n(B)\\).\n" +
        "- Relations on one set with \\(m\\) elements: \\(2^{m^2}\\).\n" +
        "- Functions from \\(A\\) to \\(B\\): \\(n^m\\). This is a different count.\n" +
        "- Write the given number as a power of 2 and compare the powers.",
      visualizationSlug: "sets-cartesian-grid",
      formula: {
        label: "Number of relations",
        latex: "2^{n(A)\\cdot n(B)}",
      },
      authoredExample: {
        prompt: "\\(n(A)=3\\) and there are 4096 relations from \\(A\\) to \\(B\\). Find \\(n(B)\\).",
        steps: [
          "\\(4096=2^{12}\\).",
          "\\(3\\,n(B)=12\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "How many relations are there on a set with 3 elements?",
        steps: [
          "\\(2^{3\\times3}\\).",
        ],
        answer: "512",
      },
      practiceSet: [
        { prompt: "\\(n(A)=2\\), \\(n(B)=3\\). Relations from \\(A\\) to \\(B\\)?", answer: "64" },
        { prompt: "Relations on a set with 2 elements?", answer: "16" },
        { prompt: "\\(n(A)=3\\), \\(n(B)=2\\). Functions from \\(A\\) to \\(B\\)?", answer: "8" },
        { prompt: "\\(2^{n(A)n(B)}=256\\) and \\(n(A)=4\\). \\(n(B)\\)?", answer: "2" },
      ],
      pyqExampleId: "017811ac-9b9b-4690-ba9f-302092ecfb24",
      traps: [
        {
          title: "Stop at the size",
          body: "\\(1024=2^{10}\\) and \\(2\\,n(B)=10\\), so \\(n(B)=5\\). The option \\(2^5\\) is there for students who do not finish the comparison.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmrf-equivalence",
      name: "Equivalence relations and classes",
      intuition:
        "An equivalence relation cuts the set into groups of related elements. So counting equivalence relations is counting the ways to cut the set, and a class is the full group of one element.",
      definition:
        "- Equivalence: reflexive, symmetric and transitive.\n" +
        "- Class of \\(a\\): everything related to \\(a\\), including \\(a\\).\n" +
        "- A set of 3 elements can be cut in 5 ways, so it has 5 equivalence relations.\n" +
        "- For \\((a,b)R(c,d)\\) when \\(ad=bc\\), the class of \\((p,q)\\) is all pairs with the same ratio \\(\\dfrac pq\\).\n" +
        "- Take the ratio in lowest terms, then multiply by 1, 2, 3, … while both numbers stay in the set.",
      formula: {
        label: "Same ratio, same class",
        latex: "ad=bc\\ \\Leftrightarrow\\ \\dfrac ab=\\dfrac cd",
      },
      authoredExample: {
        prompt: "\\(A=\\{1,2,\\dots,20\\}\\) and \\((a,b)R(c,d)\\) when \\(ad=bc\\). How many pairs are in the class of \\((4,10)\\)?",
        steps: [
          "\\(\\dfrac{4}{10}=\\dfrac25\\) in lowest terms.",
          "Pairs \\((2k,5k)\\) with \\(5k\\le20\\): \\(k=1,2,3,4\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "\\(A=\\{p,q,r\\}\\). How many equivalence relations on \\(A\\) do not relate any two different elements?",
        steps: [
          "Every element must be alone in its group.",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Equivalence relations on a set with 2 elements?", answer: "2" },
        { prompt: "On \\(Z\\), \\(aRb\\) if \\(a-b\\) is divisible by 5. Number of classes?", answer: "5" },
        { prompt: "Smallest equivalence relation on \\(\\{1,2\\}\\)?", answer: "\\(\\{(1,1),(2,2)\\}\\)" },
        { prompt: "Is \"is perpendicular to\", for lines in a plane, transitive?", answer: "No" },
      ],
      pyqExampleId: "a16a26e6-9cf2-44ee-8f12-2d007af03dd2",
      traps: [
        {
          title: "Start of the set",
          body: "In \\(\\{2,3,\\dots,18\\}\\) the pair must stay inside the set at both ends. For the ratio \\(\\dfrac32\\) the largest is \\((18,12)\\), so there are 6 pairs.",
        },
        {
          title: "Forced pairs",
          body: "If \\((b,c)\\) is in, then \\(b\\) and \\(c\\) share a group. Only \\(a\\) is free: alone or with them. That gives 2, not all 5.",
        },
      ],
    },
  ],
};
