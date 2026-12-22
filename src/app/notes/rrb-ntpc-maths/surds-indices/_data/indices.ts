import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_SI_INDICES_NOTE: SubtopicNote = {
  subtopicName: "Laws of Indices",
  title: "Laws of Indices",
  oneLineDefinition:
    "Indices follow a short list of laws, and every law needs the powers to stand on the same base, so the first move is always to rewrite each number as a power of one base.",
  whyItMatters:
    "Seven questions in the bank, four EASY and three MODERATE. Five multiply three powers of a fraction and its reciprocal and set the result equal to a power with an unknown in the index; two work on base 5, one with decimal indices and one asking for the integral part of x. All seven fall to the same two moves: write everything on one base, then equate the indices.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbsiin-laws",
      name: "The laws of indices on one base",
      intuition:
        "A power counts how many times a number is multiplied by itself. Multiplying two powers of the same number adds the counts, dividing takes one count away from the other, and raising a power to a power multiplies the counts.",
      definition:
        "- **Product, quotient, power:** \\(a^m \\times a^n = a^{m+n}\\), \\(a^m \\div a^n = a^{m-n}\\), \\((a^m)^n = a^{mn}\\).\n" +
        "- **Zero, negative and fractional indices:** \\(a^0 = 1\\), \\(a^{-n} = \\frac{1}{a^n}\\), \\(a^{\\frac{1}{n}} = \\sqrt[n]{a}\\).\n" +
        "- **Rewrite on one base first:** \\(8 = 2^3\\), \\(27 = 3^3\\), \\(125 = 5^3\\), \\(49 = 7^2\\), \\(\\frac{1}{9} = 3^{-2}\\).\n" +
        "- **Decimal indices obey the same laws:** \\(125^{1.2} = (5^3)^{1.2} = 5^{3.6}\\).\n" +
        "- **Equating indices:** if \\(a^p = a^q\\) and \\(a\\) is not 0, 1 or \\(-1\\), then \\(p = q\\).\n" +
        "- **Integral part** means the whole-number part: if \\(x = 25.4\\), its integral part is 25.",
      formula: {
        label: "Laws of indices",
        latex: "a^m a^n = a^{m+n} \\quad \\frac{a^m}{a^n} = a^{m-n} \\quad (a^m)^n = a^{mn} \\quad a^{-n} = \\frac{1}{a^n} \\quad a^{\\frac{1}{n}} = \\sqrt[n]{a}",
      },
      authoredExample: {
        prompt: "If \\(8^{1.5} \\times 4^{2.25} \\div 2^{3.5} = 2^k\\), find \\(k\\).",
        steps: [
          "Rewrite on base 2: \\(8^{1.5} = (2^3)^{1.5} = 2^{4.5}\\) and \\(4^{2.25} = (2^2)^{2.25} = 2^{4.5}\\).",
          "Multiply by adding and divide by subtracting: \\(k = 4.5 + 4.5 - 3.5 = 5.5\\).",
        ],
        answer: "5.5",
      },
      selfCheckExample: {
        prompt: "If \\(3^{2x - 1} = (3^3)^{9}\\), find \\(x\\).",
        steps: [
          "\\((3^3)^9 = 3^{27}\\).",
          "Equate the indices: \\(2x - 1 = 27\\), so \\(x = 14\\).",
        ],
        answer: "14",
      },
      practiceSet: [
        { prompt: "What is \\(2^5 \\times 2^3 \\div 2^6\\)?", answer: "4", method: "\\(2^{5 + 3 - 6} = 2^2 = 4\\)." },
        { prompt: "Write \\(27^{4}\\) as a power of 3.", answer: "\\(3^{12}\\)" },
        { prompt: "If \\(7^{2x} = 49^{5}\\), find \\(x\\).", answer: "5", method: "\\(49^5 = 7^{10}\\), so \\(2x = 10\\)." },
        {
          prompt: "If \\(2^{4x + 1} = (2^3)^{6}\\), find the integral part of \\(x\\).",
          answer: "4",
          method: "\\(4x + 1 = 18\\), so \\(x = 4.25\\), whose integral part is 4.",
        },
      ],
      pyqExampleId: "d857bab6-59ef-4b3c-89ff-81fa7ac391f9",
      traps: [
        {
          title: "Multiplying indices in a product",
          body:
            "\\(2^3 \\times 2^4\\) is \\(2^7\\). The indices are multiplied only for a power of a power: \\((2^3)^4 = 2^{12}\\).",
        },
        {
          title: "Equating indices on different bases",
          body:
            "\\(4^x = 8^3\\) does not give \\(x = 3\\). Put both on base 2 first: \\(2^{2x} = 2^9\\), so \\(x = 4.5\\).",
        },
        {
          title: "Rounding instead of taking the integral part",
          body:
            "If \\(x = 12.8\\), its integral part is 12, not 13. The integral part drops the decimal; it never rounds up.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbsiin-reciprocal",
      name: "Reciprocal bases and an unknown in the index",
      intuition:
        "A fraction and the same fraction upside down are one base with opposite signs in the index: 3/2 is 2/3 to the power −1. So a product that mixes the two is really a product on one base, and its indices simply add, with a minus for every flipped factor.",
      definition:
        "- **Flipping a base flips the sign of its index:** \\(\\left(\\frac{b}{a}\\right)^{n} = \\left(\\frac{a}{b}\\right)^{-n}\\).\n" +
        "- **Method:** choose one base. Each factor written on that base keeps its index; each factor written upside down counts with a minus. Add them. Write the right side on the same base and equate the indices.\n" +
        "- **Fast route:** choose the base the right side is already written on. Then the right side's index stays as it is, and you equate it straight to the signed total.\n" +
        "- **Fast check:** put your value of \\(m\\) back into the right side's index and see that it equals the signed total.",
      formula: {
        label: "Equating indices across reciprocal bases",
        latex: "\\left(\\frac{a}{b}\\right)^{p} \\left(\\frac{b}{a}\\right)^{q} \\left(\\frac{a}{b}\\right)^{r} = \\left(\\frac{b}{a}\\right)^{E} \\;\\Rightarrow\\; -p + q - r = E",
      },
      authoredExample: {
        prompt: "Find \\(m\\) if \\(\\left(\\frac{7}{3}\\right)^{10} \\times \\left(\\frac{3}{7}\\right)^{4} \\times \\left(\\frac{7}{3}\\right)^{6} = \\left(\\frac{3}{7}\\right)^{4m - 8}\\).",
        steps: [
          "Work on the right side's base, \\(\\frac{3}{7}\\). The factors written as \\(\\frac{7}{3}\\) count with a minus: \\(-10 + 4 - 6 = -12\\).",
          "Equate: \\(4m - 8 = -12\\), so \\(4m = -4\\) and \\(m = -1\\).",
          "Check: \\(4(-1) - 8 = -12\\).",
        ],
        answer: "\\(-1\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(m\\) if \\(\\left(\\frac{5}{2}\\right)^{3} \\times \\left(\\frac{2}{5}\\right)^{12} \\times \\left(\\frac{5}{2}\\right)^{4} = \\left(\\frac{2}{5}\\right)^{2m + 1}\\).",
        steps: [
          "On base \\(\\frac{2}{5}\\): \\(-3 + 12 - 4 = 5\\).",
          "\\(2m + 1 = 5\\), so \\(m = 2\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Write \\(\\left(\\frac{4}{9}\\right)^{-3}\\) with a positive index.", answer: "\\(\\left(\\frac{9}{4}\\right)^{3}\\)" },
        { prompt: "Write \\(\\left(\\frac{6}{5}\\right)^{9} \\times \\left(\\frac{5}{6}\\right)^{4}\\) as one power of \\(\\frac{6}{5}\\).", answer: "\\(\\left(\\frac{6}{5}\\right)^{5}\\)" },
        {
          prompt: "Find \\(m\\) if \\(\\left(\\frac{8}{3}\\right)^{2} \\times \\left(\\frac{3}{8}\\right)^{7} = \\left(\\frac{3}{8}\\right)^{m + 1}\\).",
          answer: "4",
          method: "On base \\(\\frac{3}{8}\\): \\(-2 + 7 = 5\\), so \\(m + 1 = 5\\).",
        },
      ],
      pyqExampleId: "b4d83f3a-cb55-482c-a6a5-22c03024bd2b",
      traps: [
        {
          title: "Not flipping the sign of the right side",
          body:
            "If you add the indices on base \\(\\frac{a}{b}\\) but the right side is written on \\(\\frac{b}{a}\\), its index changes sign. \\(\\left(\\frac{2}{3}\\right)^{5} = \\left(\\frac{3}{2}\\right)^{k}\\) gives \\(k = -5\\), not 5.",
        },
        {
          title: "Adding every index as a plus",
          body:
            "In \\(\\left(\\frac{5}{4}\\right)^{6} \\times \\left(\\frac{4}{5}\\right)^{2}\\), the total on base \\(\\frac{5}{4}\\) is \\(6 - 2 = 4\\), not 8. A factor written upside down counts with a minus.",
        },
      ],
    },
  ],
};
