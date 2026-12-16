import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RN_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Rational Numbers",
  title: "Properties of Rational Numbers",
  oneLineDefinition:
    "Rational numbers can be added, subtracted and multiplied in any grouping and order the laws allow, 0 and 1 are the identities, and every rational number has an additive inverse while every non-zero one has a reciprocal.",
  whyItMatters:
    "Four of the chapter's 14 questions are on properties: one asks whether multiplication of integers is associative, one names the additive identity, one adds the additive and multiplicative inverses of a fraction, and one tests two statements about subtraction and the distributive law.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9rnpr-laws",
      name: "Closure, commutative, associative and distributive laws",
      intuition:
        "Some operations do not care about order or grouping: 2 + 5 is 5 + 2, and (2 × 3) × 4 is 2 × (3 × 4). Others do: 5 − 2 is not 2 − 5, and 8 ÷ 2 is not 2 ÷ 8. Knowing which is which lets you answer \"which statement is true\" questions at once.",
      definition:
        "- **Closure**: the answer is again a number of the same kind. Rational numbers are closed under +, − and ×, and under ÷ except by 0. Integers are **not** closed under ÷ (1 ÷ 2 is not an integer).\n" +
        "- **Commutative** (order does not matter): true for + and ×, false for − and ÷.\n" +
        "- **Associative** (grouping does not matter): true for + and ×, false for − and ÷.\n" +
        "- **Distributive**: a × (b + c) = a × b + a × c. Addition does **not** distribute over multiplication: a + (b × c) is not (a + b) × (a + c).",
      table: {
        columns: ["Property", "Addition", "Subtraction", "Multiplication", "Division"],
        rows: [
          { cells: ["Closure (rational numbers)", "Yes", "Yes", "Yes", "Yes, except division by 0"] },
          { cells: ["Closure (integers)", "Yes", "Yes", "Yes", "No"] },
          { cells: ["Commutative", "Yes: a + b = b + a", "No", "Yes: a × b = b × a", "No"] },
          { cells: ["Associative", "Yes", "No", "Yes", "No"] },
        ],
        caption: "The same pattern holds for integers and for rational numbers, apart from closure under division.",
      },
      selfCheckExample: {
        prompt: "Is subtraction of rational numbers commutative? Give an example.",
        steps: ["Try 5 and 2: 5 − 2 = 3 but 2 − 5 = −3."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Are integers closed under division?", answer: "No: 1 ÷ 2 is not an integer" },
        { prompt: "Which property does 3 × (4 + 5) = 3 × 4 + 3 × 5 show?", answer: "The distributive law" },
        { prompt: "Is (8 ÷ 4) ÷ 2 equal to 8 ÷ (4 ÷ 2)?", answer: "No: 1 and 4, so division is not associative" },
        { prompt: "Which property does (2 × 3) × 4 = 2 × (3 × 4) show?", answer: "Associative property of multiplication" },
      ],
      pyqExampleId: "60197b28-0c8f-40e4-a2f2-9f8f8d1862a7",
      traps: [
        {
          title: "Treating subtraction like addition",
          body: "a + b = b + a always, but a − b = b − a only when a = b. Subtraction is neither commutative nor associative.",
        },
        {
          title: "Distributing addition over multiplication",
          body: "Multiplication distributes over addition. The reverse is false: 2 + (3 × 4) = 14, while (2 + 3) × (2 + 4) = 30.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9rnpr-inverse",
      name: "Identities and inverses",
      intuition:
        "Adding 0 or multiplying by 1 leaves a number unchanged, so 0 and 1 are the identities. An inverse undoes a number: add −a to get back to 0, multiply by 1⁄a to get back to 1.",
      definition:
        "- **Additive identity**: 0, since a + 0 = a. **Multiplicative identity**: 1, since a × 1 = a.\n" +
        "- **Additive inverse** of a is **−a**: a + (−a) = 0.\n" +
        "- **Multiplicative inverse** (reciprocal) of a⁄b is **b⁄a**: their product is 1. Turn the fraction upside down and **keep the sign**.\n" +
        "- **0 has no reciprocal**. 1 and −1 are their own reciprocals.",
      formula: {
        label: "Inverses",
        latex: "a + (-a) = 0 \\qquad \\frac{a}{b} \\times \\frac{b}{a} = 1 \\ (a, b \\ne 0)",
        symbols: [
          { symbol: "−a", meaning: "the additive inverse of a" },
          { symbol: "b⁄a", meaning: "the reciprocal of a⁄b" },
        ],
      },
      authoredExample: {
        prompt: "Subtract the multiplicative inverse of \\(-\\frac{3}{5}\\) from its additive inverse.",
        steps: [
          "Additive inverse: \\(\\frac{3}{5}\\). Multiplicative inverse: \\(-\\frac{5}{3}\\) (the sign stays).",
          "\\(\\frac{3}{5} - \\left(-\\frac{5}{3}\\right) = \\frac{3}{5} + \\frac{5}{3} = \\frac{9 + 25}{15} = \\frac{34}{15}\\).",
        ],
        answer: "\\(\\frac{34}{15}\\)",
      },
      selfCheckExample: {
        prompt: "What is the multiplicative inverse of \\(-\\frac{7}{4}\\)?",
        steps: ["Turn it upside down and keep the sign."],
        answer: "\\(-\\frac{4}{7}\\)",
      },
      practiceSet: [
        { prompt: "What is the additive identity for rational numbers?", answer: "0" },
        { prompt: "What is the multiplicative inverse of 0.25?", answer: "4" },
        { prompt: "Which rational number has no multiplicative inverse?", answer: "0" },
        { prompt: "Find the additive inverse of \\(-\\frac{11}{6}\\).", answer: "\\(\\frac{11}{6}\\)" },
      ],
      pyqExampleId: "4180b30c-a7dc-41b7-bfe6-4b2925701d1b",
      traps: [
        {
          title: "Changing the sign of the reciprocal",
          body: "The reciprocal of −2⁄5 is −5⁄2, not 5⁄2. Only the additive inverse changes the sign.",
        },
        {
          title: "Swapping the two identities",
          body: "0 is the identity for addition and 1 is the identity for multiplication, not the other way round.",
        },
      ],
    },
  ],
};
