import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_RN_DECIMAL_NOTE: SubtopicNote = {
  subtopicName: "Decimal Expansions of Rational Numbers",
  title: "Terminating and Repeating Decimals",
  oneLineDefinition:
    "A fraction in lowest terms has a terminating decimal exactly when its denominator has no prime factor other than 2 and 5; otherwise its decimal repeats, and a decimal that neither ends nor repeats is irrational.",
  whyItMatters:
    "6 questions, from every paper of 2024 to 2026. One was a Section B written answer (2026): show without dividing that 77/210 is a non-terminating repeating decimal. Five were Section A MCQs: which fraction terminates, writing 0.105 and 0.505 as p over a power of 2 times a power of 5, adding two repeating decimals, and the name for a decimal that neither ends nor repeats. The present NCERT book has dropped this section, but the Bihar paper still asks it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmrn-decimal-kinds",
      name: "Terminating or repeating, without dividing",
      intuition:
        "A fraction ends as a decimal only if its denominator can be turned into a power of 10. Since 10 = 2 × 5, that is possible only when the denominator, in lowest terms, is made of 2s and 5s alone.",
      definition:
        "- Write the fraction \\(\\dfrac{p}{q}\\) in **lowest terms** first.\n" +
        "- If \\(q = 2^n \\times 5^m\\) (\\(n, m\\) whole numbers), the decimal **terminates**.\n" +
        "- If \\(q\\) has any other prime factor (3, 7, 11, ...), the decimal is **non-terminating repeating**.\n" +
        "- Every rational number terminates or repeats. A decimal that does **neither** is irrational.\n" +
        "- The present NCERT book has dropped this section; the Bihar paper asked it in 2024, 2025 and 2026.",
      formula: {
        label: "Terminating test",
        latex: "q = 2^n \\times 5^m",
      },
      authoredExample: {
        prompt: "Without long division, say whether \\(\\dfrac{39}{260}\\) has a terminating decimal expansion.",
        steps: [
          "13 divides both: \\(\\dfrac{39}{260} = \\dfrac{3}{20}\\) in lowest terms.",
          "\\(20 = 2^2 \\times 5\\): no prime other than 2 and 5.",
        ],
        answer: "It terminates (it is 0.15)",
      },
      selfCheckExample: {
        prompt: "Show without division that \\(\\dfrac{45}{84}\\) is a non-terminating repeating decimal.",
        steps: [
          "\\(\\dfrac{45}{84} = \\dfrac{15}{28}\\) in lowest terms.",
          "\\(28 = 2^2 \\times 7\\), and 7 is a prime other than 2 and 5.",
        ],
        answer: "So \\(\\dfrac{45}{84}\\) is a non-terminating repeating decimal",
      },
      practiceSet: [
        { prompt: "Does \\(\\dfrac{17}{125}\\) terminate?", answer: "Yes: \\(125 = 5^3\\), and it is 0.136" },
        { prompt: "Does \\(\\dfrac{21}{2^2 \\times 3 \\times 7}\\) terminate?", answer: "Yes: in lowest terms it is \\(\\dfrac{1}{4} = 0.25\\)" },
        { prompt: "What kind of number is \\(0.1010010001\\ldots\\), where the run of zeros between the ones keeps growing?", answer: "Irrational: it neither ends nor repeats" },
      ],
      pyqExampleId: "c2bd2cda-711b-45b0-82f7-b104e34799f4",
      traps: [
        {
          title: "Testing before cancelling",
          body: "\\(\\dfrac{6}{15}\\) has a 3 in its denominator, but in lowest terms it is \\(\\dfrac{2}{5}\\), which terminates. Cancel first, then look at the denominator.",
        },
        {
          title: "Calling a long decimal irrational",
          body: "\\(\\dfrac{1}{7} = 0.142857142857\\ldots\\) goes on for ever but repeats, so it is rational. Irrational means it never repeats.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmrn-decimal-to-fraction",
      name: "Writing a decimal as a fraction",
      intuition:
        "A terminating decimal is a whole number over a power of 10. Cancel it and the denominator is left with only 2s and 5s. A decimal whose digits repeat from the point is a fraction with 9s below: one 9 for each repeating digit.",
      definition:
        "- **Terminating:** \\(0.abc = \\dfrac{abc}{1000}\\). Cancel to lowest terms; the denominator is then \\(2^n \\times 5^m\\).\n" +
        "- **One digit repeating:** \\(0.\\overline{d} = \\dfrac{d}{9}\\).\n" +
        "- **Two digits repeating:** \\(0.\\overline{ab} = \\dfrac{ab}{99}\\).\n" +
        "- To add repeating decimals, change each to a fraction first, then add.",
      formula: {
        label: "Power of ten",
        latex: "\\dfrac{p}{10^k} = \\dfrac{p}{2^k \\times 5^k}",
      },
      authoredExample: {
        prompt: "Write 0.0875 in the form \\(\\dfrac{p}{2^n \\times 5^m}\\).",
        steps: [
          "\\(0.0875 = \\dfrac{875}{10000}\\)",
          "Divide top and bottom by 125: \\(\\dfrac{7}{80}\\).",
          "\\(80 = 2^4 \\times 5\\).",
        ],
        answer: "\\(\\dfrac{7}{2^4 \\times 5^1}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(0.\\overline{6} + 0.\\overline{12}\\) as a fraction in its simplest form.",
        steps: [
          "\\(0.\\overline{6} = \\dfrac{6}{9} = \\dfrac{66}{99}\\) and \\(0.\\overline{12} = \\dfrac{12}{99}\\).",
          "Sum \\(= \\dfrac{78}{99}\\)",
        ],
        answer: "\\(\\dfrac{26}{33}\\)",
      },
      practiceSet: [
        { prompt: "Write 0.36 in the form \\(\\dfrac{p}{2^n \\times 5^m}\\).", answer: "\\(\\dfrac{36}{100} = \\dfrac{9}{25} = \\dfrac{9}{2^0 \\times 5^2}\\)" },
        { prompt: "Write \\(0.\\overline{7}\\) as a fraction.", answer: "\\(\\dfrac{7}{9}\\)" },
      ],
      pyqExampleId: "d2f5e3f0-2a30-4425-a12c-7b013e1ffd1b",
      traps: [
        {
          title: "Not cancelling first",
          body: "\\(0.45 = \\dfrac{45}{100} = \\dfrac{9}{20} = \\dfrac{9}{2^2 \\times 5}\\). The options give the fraction in lowest terms, so cancel before you split the denominator into 2s and 5s.",
        },
        {
          title: "Treating a repeating decimal as a terminating one",
          body: "\\(0.\\overline{3} = 0.333\\ldots = \\dfrac{3}{9} = \\dfrac{1}{3}\\). The fraction \\(\\dfrac{3}{10}\\) is 0.3 exactly, a different number.",
        },
      ],
    },
  ],
};
