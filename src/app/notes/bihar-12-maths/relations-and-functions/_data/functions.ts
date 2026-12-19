import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_RF_FUNCTIONS_NOTE: SubtopicNote = {
  subtopicName: "One-One and Onto Functions",
  title: "One-One and Onto Functions",
  oneLineDefinition:
    "A function is one-one when different inputs give different outputs, and onto when every element of the co-domain is an output; both together make it a bijection.",
  whyItMatters:
    "7 questions: 2 in 2023, 1 in 2024, 3 in 2025 and 1 in 2026, six MCQs and one 2-mark answer. The condition for onto, f(A) = B, was asked in 2024 and 2025, and for into, f(A) ⊂ B, in 2026. Three count functions (all functions, one-one functions, bijections), and the 2025 2-mark answer proves x² is many-one into on R.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmrf-onto",
      name: "One-one, many-one, onto, into",
      intuition:
        "One-one asks whether two inputs ever share an output. Onto asks whether any output is left unused. Each question has its own test.",
      definition:
        "- **One-one** (injective): \\(f(x_1) = f(x_2) \\Rightarrow x_1 = x_2\\). Otherwise **many-one**.\n" +
        "- **Onto** (surjective): range = co-domain, \\(f(A) = B\\).\n" +
        "- **Into**: the range is a proper subset of the co-domain, \\(f(A) \\subset B\\).\n" +
        "- **Bijective**: one-one and onto.\n" +
        "- To show many-one, give two inputs with the same output; to show into, give an element of B with no pre-image.",
      formula: {
        label: "Onto",
        latex: "f : A \\to B \\text{ is onto} \\iff f(A) = B",
      },
      authoredExample: {
        prompt: "Show that \\(f : R \\to R\\), \\(f(x) = 2x + 1\\) is one-one and onto.",
        steps: [
          "One-one: \\(2x_1 + 1 = 2x_2 + 1 \\Rightarrow x_1 = x_2\\).",
          "Onto: for any real y, \\(x = \\dfrac{y - 1}{2}\\) is real and \\(f(x) = y\\).",
        ],
        answer: "f is a bijection",
      },
      selfCheckExample: {
        prompt: "Is \\(f : R \\to R\\), \\(f(x) = |x|\\) one-one?",
        steps: ["\\(f(2) = f(-2)\\)."],
        answer: "No, it is many-one",
      },
      practiceSet: [
        { prompt: "Is \\(f : N \\to N\\), \\(f(x) = 2x\\) onto?", answer: "No: 3 has no pre-image (into)" },
        { prompt: "Is \\(f : R \\to R\\), \\(f(x) = x^3\\) one-one and onto?", answer: "Yes, both" },
      ],
      pyqExampleId: "44c5bcea-0f17-4fb4-b0ba-4f1ab0138d43",
      traps: [
        {
          title: "f(A) ⊂ B for onto",
          body: "Every function has \\(f(A) \\subseteq B\\). Onto needs equality, \\(f(A) = B\\); the proper subset is the condition for into.",
        },
        {
          title: "Many-one from the formula alone",
          body: "\\(x^2\\) is many-one on R because \\(f(1) = f(-1)\\), but one-one on \\([0, \\infty)\\). The domain decides.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmrf-count",
      name: "Counting functions",
      intuition:
        "Send the elements of A one at a time and multiply the number of choices. For one-one functions each choice removes one target.",
      definition:
        "- If \\(n(A) = m\\) and \\(n(B) = n\\), the number of functions from A to B is \\(n^m\\).\n" +
        "- One-one functions (\\(m \\leq n\\)): \\(n(n - 1)\\cdots(n - m + 1) = {}^nP_m\\).\n" +
        "- Bijections from a set of n elements to itself: \\(n!\\).",
      formula: {
        label: "Number of functions",
        latex: "n(B)^{\\,n(A)}",
      },
      authoredExample: {
        prompt: "\\(A = \\{a, b, c\\}\\) and \\(B = \\{p, q, r, s\\}\\). Count the functions and the one-one functions from A to B.",
        steps: [
          "Each of 3 elements has 4 choices: \\(4^3 = 64\\).",
          "One-one: \\(4 \\times 3 \\times 2 = 24\\).",
        ],
        answer: "64 functions, 24 one-one",
      },
      selfCheckExample: {
        prompt: "How many bijections are there from \\(\\{1, 2, 3, 4\\}\\) to itself?",
        steps: ["\\(4!\\)."],
        answer: "24",
      },
      practiceSet: [
        { prompt: "How many functions are there from a 3-element set to a 2-element set?", answer: "8" },
        { prompt: "How many one-one functions are there from a 4-element set to a 2-element set?", answer: "0" },
      ],
      pyqExampleId: "8add2029-b11d-437a-96cf-4e958ea1f915",
      traps: [
        {
          title: "Power the wrong way round",
          body: "From \\(A = \\{1, 2\\}\\) to \\(B = \\{a, b, c\\}\\) there are \\(3^2 = 9\\) functions: the base is the size of B. \\(2^3 = 8\\) counts the other direction.",
        },
        {
          title: "One-one counted as all",
          body: "With 2 elements into 3, one-one gives \\(3 \\times 2 = 6\\); 9 also allows both elements to share a target.",
        },
      ],
    },
  ],
};
