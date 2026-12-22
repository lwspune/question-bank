import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_IN_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Definite Integrals",
  title: "Properties of Definite Integrals",
  oneLineDefinition:
    "Split the interval where a modulus changes sign, use odd and even functions on [−a, a], and write the integral again with a + b − x and add the two forms.",
  whyItMatters:
    "9 questions, the most of any page here and asked every year: four in 2023, one in 2024, two in 2025 and two in 2026, three for 2 marks and six for 4 marks. Eight of them are NCERT's own solved examples or Exercise 7.10 questions: |x³ − x| from −1 to 2, sin⁵x cos⁴x from −1 to 1, x sin x/(1 + cos²x) from 0 to π (2023 and 2025), sin⁴x/(sin⁴x + cos⁴x), 1/(1 + √tan x) from π/6 to π/3, cos⁵x/(sin⁵x + cos⁵x) and x√(2 − x) from 0 to 2. The ninth, log cos x from 0 to π/2 (2026), is the twin of NCERT's log sin x example.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmin-modsplit",
      name: "Splitting the interval, and reversing the limits",
      intuition:
        "A modulus cannot be integrated as it stands. Find where the expression inside is zero, split the interval there, and on each piece drop the modulus with the right sign. Every piece then comes out positive.",
      definition:
        "- P1: \\(\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx\\); in particular \\(\\int_a^a f(x)\\,dx = 0\\).\n" +
        "- P2: \\(\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx\\).\n" +
        "- For \\(|g(x)|\\): factorise g and mark every zero that lies inside \\([a, b]\\). On each piece write \\(g\\) where \\(g \\ge 0\\) and \\(-g\\) where \\(g \\le 0\\).\n" +
        "- Test the sign on each piece with one value of x, then add the pieces.",
      formula: {
        label: "Splitting the interval (P2)",
        latex: "\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_0^{\\pi} |\\cos x|\\,dx\\).",
        steps: [
          "\\(\\cos x \\ge 0\\) on \\(\\left[0, \\dfrac{\\pi}{2}\\right]\\) and \\(\\cos x \\le 0\\) on \\(\\left[\\dfrac{\\pi}{2}, \\pi\\right]\\).",
          "By P2: \\(\\int_0^{\\pi/2} \\cos x\\,dx + \\int_{\\pi/2}^{\\pi} (-\\cos x)\\,dx = [\\sin x]_0^{\\pi/2} - [\\sin x]_{\\pi/2}^{\\pi}\\).",
          "\\(= (1 - 0) - (0 - 1) = 2\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_{-3}^{1} |x + 1|\\,dx\\).",
        steps: [
          "Split at \\(x = -1\\): \\(\\int_{-3}^{-1} -(x + 1)\\,dx + \\int_{-1}^{1} (x + 1)\\,dx = 2 + 2\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\int_0^2 |2x - 1|\\,dx\\).", answer: "\\(\\dfrac{5}{2}\\)" },
        {
          prompt: "If \\(\\int_1^6 f(x)\\,dx = 9\\) and \\(\\int_4^6 f(x)\\,dx = 5\\), find \\(\\int_1^4 f(x)\\,dx\\).",
          answer: "4",
        },
      ],
      pyqExampleId: "5b36d47c-caba-47bf-b38f-a8b0b7c27673",
      traps: [
        {
          title: "Ignoring the modulus",
          body: "\\(\\int_{-4}^{4} |x|\\,dx = 16\\), while \\(\\int_{-4}^{4} x\\,dx = 0\\). Without the split, the negative piece cancels the positive one instead of adding to it.",
        },
        {
          title: "Missing a zero inside the interval",
          body: "A cubic such as \\(x^3 - 9x = x(x - 3)(x + 3)\\) has three zeros. Find every zero between the limits, or one piece keeps the wrong sign.",
        },
        {
          title: "Swapped limits change the sign",
          body: "\\(\\int_7^3 f(x)\\,dx = -\\int_3^7 f(x)\\,dx\\). Adding the two gives 0, not twice either one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmin-symmetric",
      name: "Odd and even functions on [−a, a]",
      intuition:
        "On an interval centred at 0, an odd function's area on the left cancels its area on the right, so the integral is 0. An even function's two halves are equal, so the integral is twice one half.",
      definition:
        "- P7: if \\(f(-x) = f(x)\\) (even), \\(\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx\\); if \\(f(-x) = -f(x)\\) (odd), \\(\\int_{-a}^{a} f(x)\\,dx = 0\\).\n" +
        "- Test by putting \\(-x\\) for x. \\(\\sin(-x) = -\\sin x\\) and \\(\\cos(-x) = \\cos x\\), so an odd power of \\(\\sin x\\) is odd and any power of \\(\\cos x\\) is even.\n" +
        "- odd × even = odd, odd × odd = even, even × even = even.\n" +
        "- In a 2-mark answer, show \\(f(-x) = -f(x)\\), say the function is odd, then quote the property. The answer 0 on its own is not enough.",
      formula: {
        label: "Odd and even functions (P7)",
        latex:
          "\\int_{-a}^{a} f(x)\\,dx = \\begin{cases} 2\\int_0^a f(x)\\,dx & f \\text{ even} \\\\ 0 & f \\text{ odd} \\end{cases}",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_{-2}^{2} (x^3\\cos x + 3x^2)\\,dx\\).",
        steps: [
          "\\(x^3\\cos x\\) is odd × even, so it is odd: its integral is 0.",
          "\\(3x^2\\) is even: \\(2\\int_0^2 3x^2\\,dx = 2[x^3]_0^2 = 16\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_{-1}^{1} \\log\\dfrac{3 - x}{3 + x}\\,dx\\).",
        steps: [
          "Put \\(-x\\) for x: \\(\\log\\dfrac{3 + x}{3 - x} = -\\log\\dfrac{3 - x}{3 + x}\\), so the function is odd.",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\int_{-1}^{1} (x^4 + x^7)\\,dx\\).", answer: "\\(\\dfrac{2}{5}\\)" },
        {
          prompt: "Evaluate \\(\\int_{-\\pi/2}^{\\pi/2} (x^2\\sin x + \\cos x)\\,dx\\).",
          answer: "2",
        },
      ],
      pyqExampleId: "7b9186b9-0ba9-47c8-b460-3ee0409ea51c",
      traps: [
        {
          title: "odd × odd is even",
          body: "\\(x\\sin x\\) is even, because both factors are odd. Its integral over \\([-a, a]\\) is twice the integral over \\([0, a]\\), not 0.",
        },
        {
          title: "Limits that are not symmetric",
          body: "The rule needs limits \\(-a\\) and \\(a\\). \\(x^3\\) is odd, yet \\(\\int_0^2 x^3\\,dx = 4\\), not 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmin-addback",
      name: "Write the integral with a + b − x, then add",
      intuition:
        "Replacing x by a + b − x runs the interval backwards, so the value does not change. Written both ways and added, many integrands collapse to 1, and the answer is half the length of the interval.",
      definition:
        "- P3: \\(\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx\\). P4 is the case a = 0: \\(\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx\\).\n" +
        "- When the limits add to \\(\\dfrac{\\pi}{2}\\), as for \\(\\left[0, \\dfrac{\\pi}{2}\\right]\\) or \\(\\left[\\dfrac{\\pi}{8}, \\dfrac{3\\pi}{8}\\right]\\), x becomes \\(\\dfrac{\\pi}{2} - x\\): sin and cos swap, tan and cot swap.\n" +
        "- Method: (1) call the integral I; (2) write I again with \\(a + b - x\\); (3) add the two forms; (4) the integrand often becomes 1, so \\(2I = b - a\\); (5) divide by 2.\n" +
        "- The log integral (NCERT Example 34): \\(I = \\int_0^{\\pi/2} \\log\\sin x\\,dx = \\int_0^{\\pi/2} \\log\\cos x\\,dx\\) by P4. Adding, \\(2I = \\int_0^{\\pi/2} \\log\\dfrac{\\sin 2x}{2}\\,dx = \\int_0^{\\pi/2} \\log\\sin 2x\\,dx - \\dfrac{\\pi}{2}\\log 2\\).\n" +
        "- Then put \\(2x = t\\) and use P6, \\(\\int_0^{\\pi} \\log\\sin t\\,dt = 2\\int_0^{\\pi/2} \\log\\sin t\\,dt\\): the first integral is I again, so \\(2I = I - \\dfrac{\\pi}{2}\\log 2\\) and \\(I = -\\dfrac{\\pi}{2}\\log 2\\).",
      formula: {
        label: "Replace x by a + b − x (P3)",
        latex: "\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_3^5 \\dfrac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{8 - x}}\\,dx\\).",
        steps: [
          "Here \\(a + b = 8\\), so x becomes \\(8 - x\\): \\(I = \\int_3^5 \\dfrac{\\sqrt{8 - x}}{\\sqrt{8 - x} + \\sqrt{x}}\\,dx\\).",
          "Adding the two forms: \\(2I = \\int_3^5 \\dfrac{\\sqrt{x} + \\sqrt{8 - x}}{\\sqrt{x} + \\sqrt{8 - x}}\\,dx = \\int_3^5 1\\,dx = 2\\).",
          "So \\(I = 1\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_0^4 \\dfrac{e^x}{e^x + e^{4 - x}}\\,dx\\).",
        steps: [
          "With \\(4 - x\\) the integrand becomes \\(\\dfrac{e^{4 - x}}{e^{4 - x} + e^x}\\). The two forms add to 1, so \\(2I = 4\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        {
          prompt: "Evaluate \\(\\int_1^6 \\dfrac{(7 - x)^2}{x^2 + (7 - x)^2}\\,dx\\).",
          answer: "\\(\\dfrac{5}{2}\\)",
        },
        {
          prompt: "Evaluate \\(\\int_0^{\\pi/2} \\dfrac{\\sin x - \\cos x}{1 + \\sin x\\cos x}\\,dx\\).",
          answer: "0",
        },
      ],
      pyqExampleId: "f628606a-c432-49a7-a163-3c081c6b656a",
      traps: [
        {
          title: "Forgetting to halve",
          body: "Adding the two forms gives 2I. The value of I is half of what the added integral comes to.",
        },
        {
          title: "Using a − x when the lower limit is not 0",
          body: "On \\(\\left[\\dfrac{\\pi}{8}, \\dfrac{3\\pi}{8}\\right]\\), replace x by \\(\\dfrac{\\pi}{8} + \\dfrac{3\\pi}{8} - x = \\dfrac{\\pi}{2} - x\\), not by \\(\\dfrac{3\\pi}{8} - x\\). P4 needs the lower limit 0.",
        },
        {
          title: "The sign of the log integral",
          body: "\\(\\log\\sin x < 0\\) on \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\), so \\(\\int_0^{\\pi/2} \\log\\sin x\\,dx\\) must be negative: \\(-\\dfrac{\\pi}{2}\\log 2\\). A positive answer is wrong at sight.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmin-xfactor",
      name: "A factor of x, removed by a − x",
      intuition:
        "When x multiplies a function of sin x on [0, π], replacing x by π − x leaves the function alone and turns x into π − x. Adding the two forms removes x, leaving π times an integral you can do. The same move turns x√(a − x) or x(a − x)ⁿ into plain powers.",
      definition:
        "- On \\([0, \\pi]\\): \\(\\sin(\\pi - x) = \\sin x\\) and \\(\\cos(\\pi - x) = -\\cos x\\), so \\(\\cos^2(\\pi - x) = \\cos^2 x\\).\n" +
        "- If \\(g(\\pi - x) = g(x)\\), adding \\(I = \\int_0^{\\pi} x\\,g(x)\\,dx\\) to its P4 form gives \\(2I = \\pi\\int_0^{\\pi} g(x)\\,dx\\).\n" +
        "- Check that g is unchanged by \\(\\pi - x\\) before you use it: \\(\\sin x\\cos x\\) changes sign, so the shortcut fails for it.\n" +
        "- For \\(\\int_0^a x\\sqrt{a - x}\\,dx\\) or \\(\\int_0^a x(a - x)^n\\,dx\\), P4 moves the root or the power onto x alone: \\(\\int_0^a (a - x)\\sqrt{x}\\,dx\\), a sum of powers of x.\n" +
        "- After adding, a substitution such as \\(\\cos x = t\\) often finishes the integral: change the limits with it.",
      formula: {
        label: "The x factor on [0, π]",
        latex: "\\int_0^{\\pi} x\\,g(x)\\,dx = \\frac{\\pi}{2}\\int_0^{\\pi} g(x)\\,dx \\quad \\text{when } g(\\pi - x) = g(x)",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_0^1 x(1 - x)^4\\,dx\\).",
        steps: [
          "By P4, x becomes \\(1 - x\\): \\(I = \\int_0^1 (1 - x)x^4\\,dx = \\int_0^1 (x^4 - x^5)\\,dx\\).",
          "\\(= \\left[\\dfrac{x^5}{5} - \\dfrac{x^6}{6}\\right]_0^1 = \\dfrac{1}{5} - \\dfrac{1}{6}\\).",
        ],
        answer: "\\(\\dfrac{1}{30}\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_0^{2\\pi} x\\sin^2 x\\,dx\\).",
        steps: [
          "\\(\\sin^2(2\\pi - x) = \\sin^2 x\\), so \\(2I = 2\\pi\\int_0^{2\\pi} \\sin^2 x\\,dx = 2\\pi \\cdot \\pi\\).",
        ],
        answer: "\\(\\pi^2\\)",
      },
      practiceSet: [
        {
          prompt: "Evaluate \\(\\int_0^{\\pi} x\\sin^2 x\\cos^2 x\\,dx\\).",
          answer: "\\(\\dfrac{\\pi^2}{16}\\)",
        },
        { prompt: "Evaluate \\(\\int_0^1 x\\sqrt[3]{1 - x}\\,dx\\).", answer: "\\(\\dfrac{9}{28}\\)" },
      ],
      pyqExampleId: "096f6a09-0416-4b57-a960-f7defb9b30fb",
      traps: [
        {
          title: "The shortcut on the wrong integrand",
          body: "\\(\\int_0^{\\pi} x\\sin x\\cos x\\,dx\\) is not \\(\\dfrac{\\pi}{2}\\int_0^{\\pi} \\sin x\\cos x\\,dx = 0\\): \\(\\sin x\\cos x\\) changes sign under \\(\\pi - x\\). By parts its value is \\(-\\dfrac{\\pi}{4}\\).",
        },
        {
          title: "Changing only some of the x's",
          body: "Every x becomes \\(\\pi - x\\): the lone x in front as well as the x inside sin and cos. Change one and not the other, and the two forms do not add up to anything useful.",
        },
        {
          title: "New limits after a substitution",
          body: "For \\(t = \\cos x\\), the limits 0 and \\(\\dfrac{\\pi}{2}\\) become 1 and 0. Keeping the old limits with the new variable gives a wrong number.",
        },
      ],
    },
  ],
};
