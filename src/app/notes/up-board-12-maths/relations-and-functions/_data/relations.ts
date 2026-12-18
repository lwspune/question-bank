import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_RF_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Types of Relations",
  title: "Relations and their Types",
  oneLineDefinition:
    "A relation from A to B is any subset of A × B; on a single set it is tested for three properties, reflexive, symmetric and transitive, each checked pair by pair.",
  whyItMatters:
    "21 questions, between 4 and 7 in every year from 2023 to 2026, almost all of them short. The number of relations 2 to the power mn came 4 times, twice in 2023 and once each in 2024 and 2025. Five MCQs give a relation by a rule on N and ask which pair belongs to it. Eight ask which of the three properties a relation has, among them the relation a ≤ b² on the reals in 2024 and 2026 and a listed relation on {1, 2, 3} proved in 2026. Equal ordered pairs came in 2025 and again in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmrf-count",
      name: "Ordered pairs, relations and how many there are",
      intuition:
        "A × B is the full list of pairs you could form, first from A, second from B. A relation simply picks some of them. Each pair is either picked or not, two choices, so the number of possible relations is 2 multiplied by itself once for every pair.",
      definition:
        "- **Ordered pairs** are equal only when the first parts are equal **and** the second parts are equal: \\((a, b) = (c, d) \\iff a = c,\\ b = d\\).\n" +
        "- **Cartesian product** \\(A \\times B = \\{(a, b) : a \\in A,\\ b \\in B\\}\\); if \\(n(A) = m\\) and \\(n(B) = n\\), then \\(n(A \\times B) = mn\\).\n" +
        "- A **relation** R from A to B is any subset of \\(A \\times B\\). When \\((a, b) \\in R\\) we write \\(a\\,R\\,b\\).\n" +
        "- Every subset counts, so the **number of relations** from A to B is \\(2^{mn}\\), including the empty relation \\(\\phi\\) and the whole of \\(A \\times B\\).\n" +
        "- To **list** a relation, go through \\(A \\times B\\) and keep each pair that obeys the rule. A rule no pair obeys gives the empty relation.\n" +
        "- The relation from B to A with every pair reversed is the **inverse relation** \\(R^{-1}\\).",
      formula: {
        label: "Number of relations",
        latex: "n(A) = m,\\ n(B) = n \\;\\Rightarrow\\; n(A \\times B) = mn, \\qquad \\text{number of relations} = 2^{mn}",
      },
      authoredExample: {
        prompt: "A has 2 elements and B has 4. How many relations are there from A to B?",
        steps: [
          "\\(n(A \\times B) = 2 \\times 4 = 8\\) pairs.",
          "Each pair is in or out of the relation: \\(2^{8} = 256\\).",
        ],
        answer: "256",
      },
      selfCheckExample: {
        prompt: "If \\((x + 1, 7) = (4, y - 2)\\), find x and y.",
        steps: ["First parts: \\(x + 1 = 4\\), so \\(x = 3\\).", "Second parts: \\(y - 2 = 7\\), so \\(y = 9\\)."],
        answer: "x = 3, y = 9",
      },
      practiceSet: [
        { prompt: "How many relations are there from a set of 1 element to a set of 3 elements?", answer: "2³ = 8" },
        { prompt: "List the relation \"greater than\" from A = {2, 3} to B = {1, 2, 3}.", answer: "{(2, 1), (3, 1), (3, 2)}" },
        { prompt: "On A = {1, 2, 3}, R = {(a, b) : a + b = 10}. What is R?", answer: "The empty relation φ: no pair adds up to 10" },
      ],
      pyqExampleId: "5094aafd-e0a6-4726-a785-e9b17e25d2f2",
      traps: [
        {
          title: "Counting relations as mn",
          body: "mn is the number of PAIRS in A × B. The number of relations is the number of subsets of those pairs, 2 to the power mn.",
        },
        {
          title: "Reversing the order",
          body: "(a, b) and (b, a) are different pairs. A relation from B to A is a different set from the one from A to B: reverse every pair.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmrf-rule",
      name: "Which pair belongs to a relation given by a rule",
      intuition:
        "A relation given by a rule is a membership test. Put the two numbers of a pair into the rule, check every condition that comes with it, and the pair is in only if all of them hold.",
      definition:
        "- A relation such as \\(R = \\{(a, b) : a = b - k,\\ b > c\\}\\) on N contains \\((a, b)\\) when **both** conditions hold.\n" +
        "- Test the equation first: \\(a = b - k\\) means the second number is the first plus k.\n" +
        "- Then test the side condition on b. A pair can satisfy the equation and still fail the condition.\n" +
        "- Both numbers must also lie in the set the relation is defined on (natural numbers here, so no 0 or negatives).",
      formula: {
        label: "Membership test",
        latex: "(a, b) \\in R \\iff \\text{every condition in the rule holds for } a \\text{ and } b",
      },
      authoredExample: {
        prompt: "On N, \\(R = \\{(a, b) : b = a + 4,\\ a > 2\\}\\). Which of (1, 5), (3, 8), (5, 9) belong to R?",
        steps: [
          "(1, 5): \\(5 = 1 + 4\\) holds, but \\(a = 1\\) is not greater than 2. Out.",
          "(3, 8): \\(3 + 4 = 7 \\ne 8\\). Out.",
          "(5, 9): \\(9 = 5 + 4\\) and \\(5 > 2\\). In.",
        ],
        answer: "Only (5, 9)",
      },
      selfCheckExample: {
        prompt: "On N, \\(R = \\{(x, y) : y = 2x\\}\\). Is (3, 6) in R? Is (6, 3)?",
        steps: ["\\(6 = 2 \\times 3\\), so (3, 6) is in R.", "\\(3 \\ne 2 \\times 6\\), so (6, 3) is not."],
        answer: "(3, 6) yes; (6, 3) no",
      },
      practiceSet: [
        { prompt: "On N, R = {(a, b) : a = b − 3, b > 5}. Is (2, 5) in R?", answer: "No: 2 = 5 − 3 holds but b = 5 is not greater than 5" },
        { prompt: "On N, R = {(a, b) : b = a + 6}. Write two pairs in R.", answer: "For example (1, 7) and (4, 10)" },
      ],
      pyqExampleId: "d89d94ca-7bdd-48c6-a3ad-e6cb1ee61156",
      traps: [
        {
          title: "Forgetting the side condition",
          body: "The options are built so that one wrong pair satisfies the equation but not the inequality on b. Check the condition after the equation, every time.",
        },
        {
          title: "Reading a = b − k backwards",
          body: "a = b − k makes b the larger number. Write it as b = a + k before testing pairs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmrf-rst",
      name: "Reflexive, symmetric and transitive",
      intuition:
        "Each property is a promise about pairs. Reflexive: every element is related to itself. Symmetric: every pair comes with its reverse. Transitive: two linked steps can always be taken as one. To show a property holds you prove it for every element; to show it fails one counterexample is enough.",
      definition:
        "- **Reflexive:** \\((a, a) \\in R\\) for **every** a in the set.\n" +
        "- **Symmetric:** \\((a, b) \\in R \\Rightarrow (b, a) \\in R\\).\n" +
        "- **Transitive:** \\((a, b) \\in R\\) and \\((b, c) \\in R \\Rightarrow (a, c) \\in R\\).\n" +
        "- For a **listed** relation on a small set: check the diagonal pairs, then the reverse of each pair, then every chain of two pairs.\n" +
        "- For a **rule** on numbers: try a = b for reflexive, swap a and b for symmetric, and look for a chain that breaks transitivity. Small numbers, 0 and fractions make good counterexamples.\n" +
        "- Relations like \"b = a + 1\" on a finite set usually fail all three; \"is similar to\" on triangles passes all three.",
      formula: {
        label: "The three tests",
        latex: "(a, a) \\in R; \\qquad (a, b) \\in R \\Rightarrow (b, a) \\in R; \\qquad (a, b), (b, c) \\in R \\Rightarrow (a, c) \\in R",
      },
      authoredExample: {
        prompt: "On the set Z of integers, \\(a\\,R\\,b\\) if \\(a \\le b\\). Which of the three properties does R have?",
        steps: [
          "Reflexive: \\(a \\le a\\) for every a. Yes.",
          "Symmetric: \\(2 \\le 5\\) but \\(5 \\le 2\\) is false. No.",
          "Transitive: \\(a \\le b\\) and \\(b \\le c\\) give \\(a \\le c\\). Yes.",
        ],
        answer: "Reflexive and transitive, but not symmetric",
      },
      selfCheckExample: {
        prompt: "On the set of lines in a plane, \\(L_1\\,R\\,L_2\\) if \\(L_1 \\perp L_2\\). Is R reflexive? Symmetric?",
        steps: ["No line is perpendicular to itself, so not reflexive.", "If \\(L_1 \\perp L_2\\) then \\(L_2 \\perp L_1\\), so symmetric."],
        answer: "Not reflexive; symmetric",
      },
      practiceSet: [
        { prompt: "On {1, 2, 3}, is R = {(1, 1), (2, 2), (3, 3), (1, 3)} symmetric?", answer: "No: (1, 3) is in R but (3, 1) is not" },
        { prompt: "On the reals, a R b if a − b is an integer. Is R reflexive?", answer: "Yes: a − a = 0 is an integer" },
        { prompt: "On N, a R b if a = 2b. Give a counterexample to transitivity.", answer: "(8, 4) and (4, 2) are in R but (8, 2) is not, since 8 ≠ 4" },
      ],
      pyqExampleId: "9bbe4639-b75c-42df-ad57-ba1b5a783b48",
      traps: [
        {
          title: "Reflexive means every element",
          body: "One missing diagonal pair (a, a) makes a relation not reflexive. On a listed set check every element, not just the ones that appear in the pairs.",
        },
        {
          title: "Proving a rule fails with a general argument",
          body: "To show a property fails, one numerical counterexample is the whole proof: name the pairs and show the needed pair is missing.",
        },
        {
          title: "a ≤ b² tested only with whole numbers",
          body: "On the reals, a ≤ a² fails for a = 1/2, so the relation is not reflexive. Fractions are where these rules break.",
        },
      ],
    },
  ],
};
