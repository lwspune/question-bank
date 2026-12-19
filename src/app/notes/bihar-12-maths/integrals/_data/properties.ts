import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IN_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Definite Integrals",
  title: "Properties of Definite Integrals",
  oneLineDefinition:
    "Odd and even functions, the a − x property and splitting the interval give many definite integrals without finding an antiderivative.",
  whyItMatters:
    "24 questions, the most of any page in this chapter: 6 in 2023, 5 in 2024, 7 in 2025 and 6 in 2026, with 18 MCQs, 5 two-mark and 1 five-mark answer. Thirteen use odd and even functions on a symmetric interval, most often an odd power of sin x times a power of cos x over [−1, 1]. Nine use the a − x property: √(cos x)/(√(sin x) + √(cos x)) and its relatives over [0, π/2], √x/(√x + √(a − x)) over [0, a], log tan x, and log cos x for 5 marks (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmin-oddeven",
      name: "Odd and even functions on a symmetric interval",
      intuition:
        "An odd function's graph has as much area below the axis on one side as above it on the other, so over [−a, a] they cancel. An even function's two halves are equal, so take twice one half.",
      definition:
        "- f is odd if \\(f(-x) = -f(x)\\): then \\(\\int_{-a}^{a} f(x)\\,dx = 0\\).\n" +
        "- f is even if \\(f(-x) = f(x)\\): then \\(\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx\\).\n" +
        "- Odd: \\(x\\), \\(x^3\\), \\(\\sin x\\), \\(\\tan x\\), their odd powers, \\(\\log\\dfrac{k + x}{k - x}\\). Even: \\(x^2\\), \\(\\cos x\\), \\(|x|\\), \\(e^{|x|}\\), any even power.\n" +
        "- odd × even = odd; odd × odd = even. So \\(\\sin^m x\\cos^n x\\) is odd exactly when m is odd.\n" +
        "- The interval must be symmetric, from \\(-a\\) to \\(a\\).",
      formula: {
        label: "Symmetric interval",
        latex: "\\int_{-a}^{a} f(x)\\,dx = \\begin{cases} 2\\int_0^a f(x)\\,dx & f \\text{ even} \\\\ 0 & f \\text{ odd} \\end{cases}",
      },
      authoredExample: {
        prompt: "Find \\(\\int_{-\\pi/4}^{\\pi/4} (x^3 + x\\cos x + \\tan^5 x + 1)\\,dx\\).",
        steps: [
          "\\(x^3\\), \\(x\\cos x\\) (odd × even) and \\(\\tan^5 x\\) are odd: their integrals are 0.",
          "\\(\\int_{-\\pi/4}^{\\pi/4} 1\\,dx = \\dfrac{\\pi}{2}\\).",
        ],
        answer: "\\(\\dfrac{\\pi}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_{-1}^{1} (x^2 + x^5)\\,dx\\).",
        steps: ["\\(x^5\\) is odd (gives 0); \\(x^2\\) is even: \\(2\\int_0^1 x^2\\,dx\\)."],
        answer: "\\(\\dfrac{2}{3}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int_{-\\pi/2}^{\\pi/2} \\sin^2 x\\,dx\\).", answer: "\\(\\dfrac{\\pi}{2}\\)" },
        { prompt: "Find \\(\\int_{-1}^{1} e^{|x|}\\,dx\\).", answer: "\\(2(e - 1)\\)" },
      ],
      pyqExampleId: "2ae81472-bff8-4b08-b8b0-eafa089a9164",
      traps: [
        {
          title: "odd × odd is even",
          body: "\\(x\\sin x\\) is even, so \\(\\int_{-1}^{1} x\\sin x\\,dx\\) is not 0. Check the parity of the whole product, not of one factor.",
        },
        {
          title: "An interval that is not symmetric",
          body: "\\(\\int_0^{\\pi} \\sin^3 x\\,dx = \\dfrac{4}{3}\\), not 0. The odd-function shortcut needs limits \\(-a\\) and \\(a\\).",
        },
        {
          title: "An even power hides inside",
          body: "\\(\\sin^2 x\\cos^3 x\\) is even (sin is squared). Only an odd power of sin, or of x, makes the product odd.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-king",
      name: "The a − x property",
      intuition:
        "Replacing x by a − x does not change the integral over [0, a]. Writing the integral both ways and adding often makes the integrand collapse to a constant.",
      definition:
        "- \\(\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx\\), and more generally \\(\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx\\).\n" +
        "- On \\(\\left[0, \\dfrac{\\pi}{2}\\right]\\) it swaps sin with cos and tan with cot. On \\([0, \\pi]\\), \\(\\sin(\\pi - x) = \\sin x\\).\n" +
        "- Method: call the integral I, write the new form, add the two, simplify, divide by 2.\n" +
        "- Results to recognise: \\(\\int_0^{\\pi/2} \\dfrac{g(\\sin x)}{g(\\sin x) + g(\\cos x)}\\,dx = \\dfrac{\\pi}{4}\\); \\(\\int_0^{\\pi/2} \\log\\sin x\\,dx = \\int_0^{\\pi/2} \\log\\cos x\\,dx = -\\dfrac{\\pi}{2}\\log 2\\).",
      formula: {
        label: "The a − x property",
        latex: "\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int_0^{\\pi} x\\sin x\\,dx\\) using the a − x property.",
        steps: [
          "\\(I = \\int_0^{\\pi} (\\pi - x)\\sin(\\pi - x)\\,dx = \\int_0^{\\pi} (\\pi - x)\\sin x\\,dx\\).",
          "Adding: \\(2I = \\pi\\int_0^{\\pi} \\sin x\\,dx = \\pi \\cdot 2\\).",
          "So \\(I = \\pi\\).",
        ],
        answer: "\\(\\pi\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_0^1 x(1 - x)^5\\,dx\\).",
        steps: ["Replace x by \\(1 - x\\): \\(\\int_0^1 (1 - x)x^5\\,dx = \\dfrac{1}{6} - \\dfrac{1}{7}\\)."],
        answer: "\\(\\dfrac{1}{42}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int_0^{\\pi/4} \\log(1 + \\tan x)\\,dx\\).", answer: "\\(\\dfrac{\\pi}{8}\\log 2\\)" },
        { prompt: "Find \\(\\int_0^{\\pi} \\dfrac{x}{1 + \\sin x}\\,dx\\).", answer: "\\(\\pi\\)" },
      ],
      pyqExampleId: "a6238b7f-2ca1-4669-a324-e2d12d5e9fa3",
      traps: [
        {
          title: "Substituting only part of the integrand",
          body: "Every x becomes a − x, including the x in a factor like x sin x: it becomes \\((\\pi - x)\\sin(\\pi - x)\\).",
        },
        {
          title: "Forgetting to divide by 2",
          body: "Adding the two forms gives 2I. The answer is half of what the added integral comes to.",
        },
        {
          title: "The sign of the log integrals",
          body: "\\(\\log\\sin x\\) is negative on \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\), so its integral is \\(-\\dfrac{\\pi}{2}\\log 2\\). A positive option is wrong at sight.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-limitrules",
      name: "Reversing limits and splitting the interval",
      intuition:
        "Swapping the limits changes the sign. Splitting the interval lets you remove a modulus: on each piece the expression inside has one sign.",
      definition:
        "- \\(\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx\\), so \\(\\int_a^a f(x)\\,dx = 0\\).\n" +
        "- \\(\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx\\) for any c.\n" +
        "- For \\(|g(x)|\\), split where \\(g(x) = 0\\); integrate \\(g\\) where it is positive and \\(-g\\) where it is negative.",
      formula: {
        label: "Splitting the interval",
        latex: "\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int_0^3 |x - 1|\\,dx\\).",
        steps: [
          "\\(x - 1 < 0\\) on \\([0, 1)\\) and \\(\\ge 0\\) on \\([1, 3]\\).",
          "\\(\\int_0^1 (1 - x)\\,dx + \\int_1^3 (x - 1)\\,dx = \\dfrac{1}{2} + 2\\).",
        ],
        answer: "\\(\\dfrac{5}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_{-1}^{3} |x|\\,dx\\).",
        steps: ["\\(\\int_{-1}^{0} (-x)\\,dx + \\int_0^3 x\\,dx = \\dfrac{1}{2} + \\dfrac{9}{2}\\)."],
        answer: "5",
      },
      practiceSet: [
        { prompt: "Find \\(\\int_0^2 |x^2 - 1|\\,dx\\).", answer: "2" },
        { prompt: "If \\(\\int_0^3 f(x)\\,dx = 7\\) and \\(\\int_0^5 f(x)\\,dx = 12\\), find \\(\\int_3^5 f(x)\\,dx\\).", answer: "5" },
      ],
      pyqExampleId: "b2f802fa-5626-4d53-907a-28efd3562408",
      traps: [
        {
          title: "Ignoring the modulus",
          body: "Without splitting, \\(\\int_0^3 (x - 1)\\,dx = \\dfrac{3}{2}\\). The modulus makes the negative part count as positive area, giving \\(\\dfrac{5}{2}\\).",
        },
        {
          title: "Splitting at the wrong point",
          body: "Split where the expression inside the modulus is zero: \\(|x - 4|\\) splits at 4, not at the midpoint of the interval.",
        },
        {
          title: "Reversed limits keep their sign",
          body: "\\(\\int_5^2 f\\,dx = -\\int_2^5 f\\,dx\\). Adding the two gives 0, not twice either one.",
        },
      ],
    },
  ],
};
