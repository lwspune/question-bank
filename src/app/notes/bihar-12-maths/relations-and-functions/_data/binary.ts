import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_RF_BINARY_NOTE: SubtopicNote = {
  subtopicName: "Binary Operations",
  title: "Binary Operations",
  oneLineDefinition:
    "A binary operation combines two elements of a set into one element of the same set; work out the inner bracket first.",
  whyItMatters:
    "7 questions: 2 in 2023, 1 in 2024, 2 in 2025 and 2 in 2026, six MCQs and one 2-mark answer. All six MCQs evaluate a nested expression such as (2 ∗ 3) ∗ 4, and 4 o (1 o 2) with a o b = a³ + b³ came in both 2025 and 2026, answer 793. The 2023 2-mark answer proves an operation is not commutative.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmrf-binop",
      name: "Evaluating a binary operation",
      intuition:
        "The rule tells you what to do with the first and second elements. Work out the inner bracket to a single number, then feed that number into the rule again.",
      definition:
        "- A **binary operation** \\(*\\) on A is a function \\(A \\times A \\to A\\): \\(a * b\\) is again in A.\n" +
        "- Evaluate brackets from the inside out.\n" +
        "- Keep the positions: in \\(a * b = 2a + b\\) the first element is doubled, not the second.",
      formula: {
        label: "Nested evaluation",
        latex: "(a * b) * c: \\text{ first } d = a * b, \\text{ then } d * c",
      },
      authoredExample: {
        prompt: "\\(a * b = ab + 1\\). Find \\((2 * 5) * 3\\).",
        steps: [
          "\\(2 * 5 = 10 + 1 = 11\\).",
          "\\(11 * 3 = 33 + 1\\).",
        ],
        answer: "34",
      },
      selfCheckExample: {
        prompt: "\\(a * b = a - b\\). Find \\(6 * (5 * 1)\\).",
        steps: ["\\(5 * 1 = 4\\), then \\(6 * 4\\)."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "\\(a * b = a + b + ab\\). Find \\((1 * 2) * 1\\).", answer: "11" },
        { prompt: "\\(a * b = 3a - b\\). Find \\(4 * (2 * 1)\\).", answer: "7" },
      ],
      pyqExampleId: "2f384a83-20e6-4ce4-a9e4-e574d0146bd9",
      traps: [
        {
          title: "Swapping the roles",
          body: "\\(a * b = 2a + b\\) gives \\((2 * 3) * 4 = 7 * 4 = 18\\), but \\(a * b = a + 2b\\) gives \\(8 * 4 = 16\\). The 2024 and 2026 papers set exactly these two.",
        },
        {
          title: "Outer bracket first",
          body: "In \\(4 \\circ (1 \\circ 2)\\) find \\(1 \\circ 2 = 9\\) first; then \\(4^3 + 9^3 = 793\\). The printed 729 is \\(9^3\\) alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmrf-commutative",
      name: "Commutative and associative",
      intuition:
        "Commutative means the order of the two elements does not matter. To show an operation is not commutative, one pair where the order matters is enough.",
      definition:
        "- **Commutative**: \\(a * b = b * a\\) for all a, b.\n" +
        "- **Associative**: \\((a * b) * c = a * (b * c)\\) for all a, b, c.\n" +
        "- Addition and multiplication on R are both; subtraction and division are neither.\n" +
        "- To disprove, give one counterexample with actual numbers.",
      formula: {
        label: "Commutative",
        latex: "a * b = b * a \\quad \\forall\\, a, b",
      },
      authoredExample: {
        prompt: "Show that \\(a * b = a + 2b\\) on R is not commutative.",
        steps: [
          "\\(1 * 2 = 1 + 4 = 5\\) and \\(2 * 1 = 2 + 2 = 4\\).",
          "\\(5 \\neq 4\\).",
        ],
        answer: "Not commutative",
      },
      selfCheckExample: {
        prompt: "Is \\(a * b = a + b - ab\\) commutative on R?",
        steps: ["Swapping a and b gives the same expression."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Is division on the non-zero reals commutative?", answer: "No: \\(6 \\div 2 \\neq 2 \\div 6\\)" },
        { prompt: "Is \\(a * b = a + b\\) associative on R?", answer: "Yes" },
      ],
      pyqExampleId: "a272ca47-b52a-41ce-acc7-47cc42229c66",
      traps: [
        {
          title: "Using letters to disprove",
          body: "\\(a - b \\neq b - a\\) in general is not a proof by itself. Give numbers: \\(3 - 2 = 1\\) but \\(2 - 3 = -1\\).",
        },
        {
          title: "Equal for one pair proves nothing",
          body: "\\(2 - 2 = 2 - 2\\), but commutative needs every pair. Pick two different numbers.",
        },
      ],
    },
  ],
};
