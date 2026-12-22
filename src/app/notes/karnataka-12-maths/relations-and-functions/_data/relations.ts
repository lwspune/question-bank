import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_RF_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Types of Relations",
  title: "Types of Relations",
  oneLineDefinition:
    "A relation in a set A is a set of ordered pairs from A × A; it can be empty, universal, reflexive, symmetric or transitive, and each property is tested on its own.",
  whyItMatters:
    "6 questions, the most of any page: 2 in 2024, 2 in 2025 and 2 in 2026. Four are the first MCQ of the paper, Q1: the definition of a reflexive relation (2025) and which properties a relation listed on {1, 2, 3} has (2024, and both 2026 papers). The other two are 3-mark answers: show that a ≤ b on R is reflexive and transitive but not symmetric (2024), and check a ≤ b³ on R for all three properties (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamrf-defs",
      name: "The three properties and the trivial relations",
      intuition:
        "Picture each element of the set as a person and each pair (a, b) as an arrow from a to b. Reflexive means every person has an arrow to themself. Symmetric means every arrow has a return arrow. Transitive means two arrows in a row always come with the shortcut arrow.",
      definition:
        "- A **relation** R in a set A is a subset of \\(A \\times A\\). If \\((a, b) \\in R\\), a is related to b.\n" +
        "- **Empty relation**: no element is related to any element, so \\(R = \\phi\\). **Universal relation**: every element is related to every element, so \\(R = A \\times A\\). These two are the **trivial relations**.\n" +
        "- **Reflexive**: \\((a, a) \\in R\\) for every \\(a \\in A\\).\n" +
        "- **Symmetric**: \\((a_1, a_2) \\in R\\) implies \\((a_2, a_1) \\in R\\), for all \\(a_1, a_2 \\in A\\).\n" +
        "- **Transitive**: \\((a_1, a_2) \\in R\\) and \\((a_2, a_3) \\in R\\) imply \\((a_1, a_3) \\in R\\), for all \\(a_1, a_2, a_3 \\in A\\).",
      formula: {
        label: "Reflexive",
        latex: "(a, a) \\in R \\quad \\text{for every } a \\in A",
      },
      authoredExample: {
        prompt:
          "In the set \\(A = \\{4, 5, 6, 7\\}\\), let \\(R_1 = \\{(a, b) : a + b = 20\\}\\) and \\(R_2 = \\{(a, b) : |a - b| < 5\\}\\). Name each relation.",
        steps: [
          "The largest sum of two elements is \\(7 + 7 = 14\\), which is less than 20.",
          "So no pair is in \\(R_1\\): \\(R_1 = \\phi\\), the empty relation.",
          "The largest difference is \\(|4 - 7| = 3\\), which is less than 5.",
          "So all \\(4 \\times 4 = 16\\) pairs are in \\(R_2\\): \\(R_2 = A \\times A\\), the universal relation.",
        ],
        answer: "\\(R_1\\) is the empty relation and \\(R_2\\) is the universal relation",
      },
      selfCheckExample: {
        prompt: "In the set \\(\\{8, 9\\}\\), is \\(R = \\{(8, 8)\\}\\) reflexive?",
        steps: ["Reflexive needs \\((9, 9)\\) as well, and it is missing."],
        answer: "No",
      },
      practiceSet: [
        {
          prompt: "How many pairs does the universal relation in a set of 5 elements have?",
          answer: "\\(5 \\times 5 = 25\\)",
        },
        {
          prompt: "Fill in the blank: the empty relation and the universal relation are called ______ relations.",
          answer: "trivial",
        },
      ],
      pyqExampleId: "d4700889-0270-45f1-b714-7d63f6766afe",
      traps: [
        {
          title: "Reflexive for at least one element",
          body: "The hurried pick is 'at least one \\((a, a)\\) is in R'. Reflexive needs \\((a, a)\\) for EVERY element of the set: in \\(\\{3, 6, 9\\}\\), the relation \\(\\{(3, 3), (6, 6)\\}\\) is not reflexive, because \\((9, 9)\\) is missing.",
        },
        {
          title: "Symmetric and transitive swapped",
          body: "Symmetric talks about ONE pair and its reverse: \\((a, b)\\) brings \\((b, a)\\). Transitive talks about TWO pairs in a chain: \\((a, b)\\) and \\((b, c)\\) bring \\((a, c)\\). An MCQ on the definitions offers both, so match the number of pairs in the condition.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamrf-listed",
      name: "Testing a relation listed pair by pair",
      intuition:
        "When R is written out as a list, the test is a search. For reflexive, look for every loop (a, a). For symmetric, look for the reverse of each pair. For transitive, look at every chain of two pairs and look for the shortcut.",
      definition:
        "- **Reflexive**: check that \\((a, a)\\) is in R for every element of the SET, not only the elements written in R.\n" +
        "- **Symmetric**: for each pair \\((a, b)\\) with \\(a \\ne b\\), look for \\((b, a)\\). A loop \\((a, a)\\) is its own reverse.\n" +
        "- **Transitive**: for each chain \\((a, b), (b, c)\\), look for \\((a, c)\\). A chain that uses a loop always passes, because \\((a, a), (a, c)\\) gives \\((a, c)\\) again.\n" +
        "- So a relation made only of loops is always symmetric and transitive, even when it is not reflexive.\n" +
        "- To show a property fails, name the pair or the chain that breaks it.",
      formula: {
        label: "Transitive",
        latex: "(a, b) \\in R \\text{ and } (b, c) \\in R \\;\\Rightarrow\\; (a, c) \\in R",
      },
      authoredExample: {
        prompt:
          "In the set \\(\\{4, 5, 6\\}\\), \\(R = \\{(4, 4), (5, 5), (6, 6), (4, 5), (5, 4), (5, 6)\\}\\). Which of reflexive, symmetric and transitive is R?",
        steps: [
          "Reflexive: \\((4, 4), (5, 5), (6, 6)\\) are all in R. Yes.",
          "Symmetric: \\((5, 6) \\in R\\) but \\((6, 5) \\notin R\\). No.",
          "Transitive: \\((4, 5) \\in R\\) and \\((5, 6) \\in R\\), but \\((4, 6) \\notin R\\). No.",
        ],
        answer: "R is reflexive, but neither symmetric nor transitive",
      },
      selfCheckExample: {
        prompt:
          "In the set \\(\\{7, 8, 9\\}\\), \\(R = \\{(7, 8), (8, 7)\\}\\). Is R symmetric? Is it transitive?",
        steps: [
          "Each pair has its reverse, so R is symmetric.",
          "The chain \\((7, 8), (8, 7)\\) needs \\((7, 7)\\), which is not in R.",
        ],
        answer: "Symmetric but not transitive",
      },
      practiceSet: [
        {
          prompt: "In the set \\(\\{2, 4, 6\\}\\), is \\(R = \\{(2, 4), (4, 6), (2, 6)\\}\\) transitive?",
          answer: "Yes: the only chain is \\((2, 4), (4, 6)\\), and \\((2, 6)\\) is in R",
        },
        {
          prompt:
            "In the set \\(\\{x, y, z\\}\\), which pair must be added to \\(R = \\{(x, y), (y, z)\\}\\) to make it transitive?",
          answer: "\\((x, z)\\) alone",
        },
      ],
      pyqExampleId: "c2b0a16a-255e-4b10-b3ea-f8865684a4f3",
      traps: [
        {
          title: "Calling a relation of loops 'neither'",
          body: "A relation such as \\(\\{(5, 5)\\}\\) in \\(\\{5, 6\\}\\) looks too small to have any property, and the hurried pick is 'neither symmetric nor transitive'. It is both: a loop is its own reverse, and every chain of loops ends on a loop already in R.",
        },
        {
          title: "Reflexive checked on the written pairs",
          body: "In the set \\(\\{5, 7, 9\\}\\), \\(\\{(5, 5), (7, 7)\\}\\) is not reflexive. Look at the set first, list its elements, and check a loop for each one.",
        },
        {
          title: "A pair and its reverse need both loops",
          body: "If \\((6, 9)\\) and \\((9, 6)\\) are in R, the chains \\((6, 9), (9, 6)\\) and \\((9, 6), (6, 9)\\) need \\((6, 6)\\) and \\((9, 9)\\). Leaving out these chains is the usual way a student calls a relation transitive when it is not.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamrf-rule",
      name: "Testing a relation given by a rule on R",
      intuition:
        "When R is given by a rule on all real numbers, you cannot list it. A property that holds is proved with letters, for every a, b, c. A property that fails is shown with one set of real numbers that break it, and the numbers are the evidence.",
      definition:
        "- **Holds**: prove it with general elements. Write the condition, use algebra, and reach the conclusion.\n" +
        "- **Fails**: give actual numbers and show the rule is true for the given pairs but false for the needed one.\n" +
        "- For a rule with \\(\\le\\), squares or cubes, try numbers between 0 and 1 and negative numbers: they behave differently from whole numbers.\n" +
        "- A 3-mark answer takes reflexive, symmetric and transitive one a line and ends with a sentence naming which hold.",
      formula: {
        label: "Not symmetric",
        latex: "(a, b) \\in R \\text{ but } (b, a) \\notin R \\text{ for some } a, b",
      },
      authoredExample: {
        prompt:
          "Check whether the relation \\(R = \\{(a, b) : a \\le b + 1\\}\\) in \\(\\mathbb{R}\\) is reflexive, symmetric or transitive.",
        steps: [
          "Reflexive: \\(a \\le a + 1\\) for every real a, so \\((a, a) \\in R\\). R is reflexive.",
          "Symmetric: \\((2, 9) \\in R\\) since \\(2 \\le 10\\), but \\((9, 2) \\notin R\\) since \\(9 > 3\\). R is not symmetric.",
          "Transitive: \\((5, 4) \\in R\\) since \\(5 \\le 5\\), and \\((4, 3) \\in R\\) since \\(4 \\le 4\\).",
          "But \\((5, 3) \\notin R\\) since \\(5 > 4\\). R is not transitive.",
        ],
        answer: "R is reflexive, but neither symmetric nor transitive",
      },
      selfCheckExample: {
        prompt: "Is the relation \\(R = \\{(a, b) : a < b\\}\\) in \\(\\mathbb{R}\\) reflexive?",
        steps: ["\\(7 < 7\\) is false, so \\((7, 7) \\notin R\\)."],
        answer: "No",
      },
      practiceSet: [
        {
          prompt: "Is the relation \\(R = \\{(a, b) : a = 2b\\}\\) in \\(\\mathbb{R}\\) symmetric?",
          answer: "No: \\((6, 3) \\in R\\) but \\((3, 6) \\notin R\\), since \\(3 \\ne 12\\)",
        },
        {
          prompt: "Is the relation \\(R = \\{(a, b) : ab \\ge 0\\}\\) in \\(\\mathbb{R}\\) transitive?",
          answer: "No: \\((5, 0)\\) and \\((0, -5)\\) are in R, but \\((5, -5)\\) is not, since \\(-25 < 0\\)",
        },
      ],
      pyqExampleId: "dfbc4ce7-7c9f-461c-ad92-8fd1af61805e",
      traps: [
        {
          title: "Trying only whole numbers",
          body: "For \\(R = \\{(a, b) : a \\le b^2\\}\\), every whole number a passes \\(a \\le a^2\\), so a student calls R reflexive. But \\(0.2 > 0.04\\), so \\((0.2, 0.2) \\notin R\\) and R is not reflexive.",
        },
        {
          title: "Proving 'holds' with one example",
          body: "Showing \\(4 \\le 9\\) and \\(9 \\le 11\\) give \\(4 \\le 11\\) proves nothing for all numbers. Write it with letters: \\(a \\le b\\) and \\(b \\le c\\) give \\(a \\le c\\). Use particular numbers only to show a property fails.",
        },
      ],
    },
  ],
};
