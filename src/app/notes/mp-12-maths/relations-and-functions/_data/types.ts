import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_RF_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Relations",
  title: "Types of Relations",
  oneLineDefinition:
    "A relation in a set A is any set of pairs taken from A × A; the empty relation and A × A are the two trivial ones, and a relation may be reflexive, symmetric or transitive.",
  whyItMatters:
    "5 questions: 2 in 2023 and 1 each in 2024, 2025 and 2026. Two are 1-mark parts: what a trivial relation is (2023) and which pair belongs to a relation given by a rule (2026 MCQ). The other three are the 2-mark Q6 or its OR (2023, 2024, 2025): a relation is listed pair by pair, and you show which of reflexive, symmetric and transitive it is and which it is not.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmrf-trivial",
      name: "Reading a relation: empty, universal and member pairs",
      intuition:
        "A relation is a rule that picks some pairs out of A × A. If the rule picks no pair at all, you have the empty relation; if it picks every pair, you have the universal relation. To test one pair, put its two numbers into every part of the rule.",
      definition:
        "- A **relation** R in a set A is a subset of \\(A \\times A\\). If \\((a, b) \\in R\\) we say a is related to b and write a R b.\n" +
        "- **Empty relation**: no element of A is related to any element, so \\(R = \\phi\\).\n" +
        "- **Universal relation**: every element is related to every element, so \\(R = A \\times A\\).\n" +
        "- The empty and the universal relation are called the **trivial relations**.\n" +
        "- A pair belongs to R only when it passes **every** condition written in the rule. The order matters: \\((a, b)\\) and \\((b, a)\\) are different pairs.",
      formula: {
        label: "The two trivial relations",
        latex: "R = \\phi \\quad \\text{(empty)}, \\qquad R = A \\times A \\quad \\text{(universal)}",
      },
      authoredExample: {
        prompt:
          "In the set \\(A = \\{2, 4, 6\\}\\), let \\(R_1 = \\{(a, b) : a + b \\text{ is odd}\\}\\) and \\(R_2 = \\{(a, b) : a + b \\text{ is even}\\}\\). Name each relation.",
        steps: [
          "Every element of A is even, and the sum of two even numbers is even.",
          "So no pair has an odd sum: \\(R_1 = \\phi\\), the empty relation.",
          "Every pair has an even sum, so all 9 pairs of \\(A \\times A\\) are in \\(R_2\\): \\(R_2 = A \\times A\\), the universal relation.",
        ],
        answer: "\\(R_1\\) is the empty relation and \\(R_2\\) is the universal relation (both trivial)",
      },
      selfCheckExample: {
        prompt:
          "In the set \\(A = \\{10, 20, 30\\}\\), \\(R = \\{(a, b) : a - b = 5\\}\\). Which kind of relation is R?",
        steps: ["Any difference of two elements is a multiple of 10, never 5."],
        answer: "The empty relation",
      },
      practiceSet: [
        {
          prompt: "How many pairs does the universal relation in a set of 4 elements contain?",
          answer: "\\(4 \\times 4 = 16\\)",
        },
        {
          prompt: "Name the relation \\(R = \\{(a, b) : a + b > 0\\}\\) in the set \\(\\{7, 8, 9\\}\\).",
          answer: "The universal relation: every sum is positive",
        },
      ],
      pyqExampleId: "ed20488f-a14b-4a50-b63f-86d807d386ef",
      traps: [
        {
          title: "Checking only one condition of the rule",
          body: "In \\(R = \\{(a, b) : a = b - 5,\\ b > 20\\}\\) on N, the pair \\((10, 15)\\) satisfies \\(a = b - 5\\) but fails \\(b > 20\\), so it is not in R. The pair \\((16, 21)\\) passes both and is in R.",
        },
        {
          title: "Calling the diagonal a trivial relation",
          body: "The relation \\(\\{(a, a) : a \\in A\\}\\) is reflexive, but it is not trivial. The only two trivial relations are the empty relation and \\(A \\times A\\); a 1-mark answer must name both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmrf-props",
      name: "Testing reflexive, symmetric and transitive",
      intuition:
        "Each property is a promise about pairs. To say a property holds, check it for every element or pair. To say it fails, one pair that breaks it is enough, and you must write that pair down.",
      definition:
        "- **Reflexive**: \\((a, a) \\in R\\) for every a in A.\n" +
        "- **Symmetric**: \\((a_1, a_2) \\in R\\) implies \\((a_2, a_1) \\in R\\).\n" +
        "- **Transitive**: \\((a_1, a_2) \\in R\\) and \\((a_2, a_3) \\in R\\) together imply \\((a_1, a_3) \\in R\\).\n" +
        "- A 2-mark answer takes the three properties one a line: name the property, test it, and for a property that fails, write the pair that breaks it.",
      formula: {
        label: "Transitive",
        latex: "(a_1, a_2) \\in R \\text{ and } (a_2, a_3) \\in R \\;\\Rightarrow\\; (a_1, a_3) \\in R",
      },
      authoredExample: {
        prompt:
          "R is the relation in the set \\(\\{5, 6, 7, 8, 9\\}\\) given by \\(R = \\{(a, b) : b = a + 2\\}\\). Check whether R is reflexive, symmetric or transitive.",
        steps: [
          "List R: \\(R = \\{(5, 7), (6, 8), (7, 9)\\}\\).",
          "Reflexive: \\((5, 5) \\notin R\\), since \\(5 \\ne 5 + 2\\). Not reflexive.",
          "Symmetric: \\((5, 7) \\in R\\) but \\((7, 5) \\notin R\\). Not symmetric.",
          "Transitive: \\((5, 7) \\in R\\) and \\((7, 9) \\in R\\), but \\((5, 9) \\notin R\\), since \\(9 \\ne 5 + 2\\). Not transitive.",
        ],
        answer: "R is neither reflexive, nor symmetric, nor transitive",
      },
      selfCheckExample: {
        prompt:
          "Is \\(R = \\{(4, 4), (5, 5), (6, 6), (4, 6)\\}\\) in the set \\(\\{4, 5, 6\\}\\) symmetric?",
        steps: ["\\((4, 6) \\in R\\) but \\((6, 4) \\notin R\\)."],
        answer: "No",
      },
      practiceSet: [
        {
          prompt: "Is \\(R = \\{(7, 8), (8, 9)\\}\\) in the set \\(\\{7, 8, 9\\}\\) transitive?",
          answer: "No: \\((7, 8)\\) and \\((8, 9)\\) are in R but \\((7, 9)\\) is not",
        },
        {
          prompt: "Is \\(R = \\{(10, 10), (11, 11)\\}\\) in the set \\(\\{10, 11, 12\\}\\) reflexive?",
          answer: "No: \\((12, 12) \\notin R\\)",
        },
      ],
      pyqExampleId: "321c723a-9515-42ac-a2a7-7d20c4c8904b",
      traps: [
        {
          title: "Missing the chain that comes back",
          body: "If \\((5, 9)\\) and \\((9, 5)\\) are both in R, transitivity needs \\((5, 5)\\) and \\((9, 9)\\) as well. A student who checks only chains with three different elements misses this, and it is why a symmetric relation that has a pair \\((a, b)\\) with \\(a \\ne b\\) but not \\((a, a)\\) cannot be transitive.",
        },
        {
          title: "Reflexive for the elements that appear",
          body: "Reflexive needs \\((a, a)\\) for every element of the SET, not only for the elements written in R. In the set \\(\\{6, 7, 8\\}\\), \\(\\{(6, 6), (7, 7)\\}\\) is not reflexive because \\((8, 8)\\) is missing.",
        },
        {
          title: "Saying not symmetric without the pair",
          body: "Writing only 'not symmetric' is not a full answer. Show it: name a pair \\((a, b)\\) in R and say that \\((b, a)\\) is not in R.",
        },
      ],
    },
  ],
};
