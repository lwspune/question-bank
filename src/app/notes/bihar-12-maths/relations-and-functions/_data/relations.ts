import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_RF_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Types of Relations",
  title: "Types of Relations",
  oneLineDefinition:
    "A relation on a set is a set of ordered pairs; it can be reflexive, symmetric or transitive, and all three together make an equivalence relation.",
  whyItMatters:
    "3 questions, all MCQs: one in 2024 asks which pair belongs to R = {(a, b) : a = b − 2, b > 6}, and two in 2026 ask for n(A × B) from n(A) = 4, n(B) = 2 and the type of the relation less than on the real numbers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmrf-pairs",
      name: "Relations as sets of ordered pairs",
      intuition:
        "A relation from A to B is just a choice of some pairs (a, b) from A × B. To test a pair, put its two numbers into every condition of the rule.",
      definition:
        "- \\(A \\times B = \\{(a, b) : a \\in A, b \\in B\\}\\), and \\(n(A \\times B) = n(A) \\cdot n(B)\\).\n" +
        "- A **relation** R from A to B is any subset of \\(A \\times B\\); a relation on A is a subset of \\(A \\times A\\).\n" +
        "- \\((a, b) \\in R\\) only if the pair satisfies **every** condition in the rule.\n" +
        "- Order matters: \\((a, b)\\) and \\((b, a)\\) are different pairs.",
      formula: {
        label: "Size of a Cartesian product",
        latex: "n(A \\times B) = n(A) \\cdot n(B)",
      },
      authoredExample: {
        prompt: "R is the relation on N given by \\(R = \\{(a, b) : b = a + 3, a < 5\\}\\). Is \\((4, 7) \\in R\\)? Is \\((5, 8) \\in R\\)?",
        steps: [
          "(4, 7): \\(7 = 4 + 3\\) and \\(4 < 5\\), both hold.",
          "(5, 8): \\(8 = 5 + 3\\) holds, but \\(5 < 5\\) fails.",
        ],
        answer: "\\((4, 7) \\in R\\), \\((5, 8) \\notin R\\)",
      },
      selfCheckExample: {
        prompt: "If \\(n(A) = 3\\) and \\(n(B) = 5\\), find \\(n(A \\times B)\\).",
        steps: ["Multiply."],
        answer: "15",
      },
      practiceSet: [
        { prompt: "How many relations are there from a set of 2 elements to a set of 3 elements?", answer: "\\(2^6 = 64\\)" },
        { prompt: "\\(A = \\{1, 2\\}\\). List \\(A \\times A\\).", answer: "(1, 1), (1, 2), (2, 1), (2, 2)" },
      ],
      pyqExampleId: "3c5775b0-0308-4900-a2df-a7df7145e776",
      traps: [
        {
          title: "Checking only one condition",
          body: "(2, 4) satisfies \\(a = b - 2\\) but not \\(b > 6\\). A pair must pass both.",
        },
        {
          title: "Adding instead of multiplying",
          body: "\\(n(A \\times B) = 4 \\times 2 = 8\\). Adding gives 6, and \\(4^2 = 16\\) is also printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmrf-rst",
      name: "Reflexive, symmetric, transitive",
      intuition:
        "Test each property with a quick example. One counterexample is enough to say a property fails; to say it holds you need it for every element.",
      definition:
        "- **Reflexive**: \\((a, a) \\in R\\) for every a.\n" +
        "- **Symmetric**: \\((a, b) \\in R \\Rightarrow (b, a) \\in R\\).\n" +
        "- **Transitive**: \\((a, b), (b, c) \\in R \\Rightarrow (a, c) \\in R\\).\n" +
        "- **Equivalence**: all three. Equal to and parallel to are equivalence relations; less than is transitive only.",
      formula: {
        label: "Transitive",
        latex: "(a, b) \\in R,\\ (b, c) \\in R \\;\\Rightarrow\\; (a, c) \\in R",
      },
      authoredExample: {
        prompt: "R on the set of lines in a plane: \\(L_1 R L_2\\) if \\(L_1\\) is perpendicular to \\(L_2\\). Which properties hold?",
        steps: [
          "No line is perpendicular to itself: not reflexive.",
          "If \\(L_1 \\perp L_2\\) then \\(L_2 \\perp L_1\\): symmetric.",
          "\\(L_1 \\perp L_2\\) and \\(L_2 \\perp L_3\\) make \\(L_1\\) parallel to \\(L_3\\): not transitive.",
        ],
        answer: "Symmetric only",
      },
      selfCheckExample: {
        prompt: "Is the relation \\(a \\leq b\\) on R symmetric?",
        steps: ["\\(1 \\leq 2\\) but not \\(2 \\leq 1\\)."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Which properties does \\(a \\leq b\\) on R have?", answer: "Reflexive and transitive, not symmetric" },
        { prompt: "Is \\(R = \\{(1, 1), (2, 2), (3, 3)\\}\\) on \\(\\{1, 2, 3\\}\\) an equivalence relation?", answer: "Yes" },
      ],
      pyqExampleId: "2c3e63f6-75a0-4a72-a6a2-676374344725",
      traps: [
        {
          title: "Calling less than reflexive",
          body: "\\(a < a\\) is never true, so less than is not reflexive. Less than or equal to is.",
        },
        {
          title: "One example proves a property",
          body: "\\(2 < 3\\) and \\(3 < 2\\) cannot both hold, so less than is not symmetric. A single pair that works never proves a property holds for all.",
        },
      ],
    },
  ],
};
