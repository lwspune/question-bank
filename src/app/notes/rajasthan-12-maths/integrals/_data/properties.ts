import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_IN_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Definite Integrals",
  title: "Properties of Definite Integrals",
  oneLineDefinition:
    "On limits −a to a an odd function integrates to 0 and an even one to twice its half; on 0 to a, replacing x by a − x leaves the integral unchanged, and adding the two forms often cancels the hard part.",
  whyItMatters:
    "2 questions: sin²x from −π/4 to π/4 for 4 marks (2023, the OR, NCERT's Example 29), and log(1 + cos x) from 0 to π for 6 marks on the 2020 paper, which rests on NCERT's Example 34 (log sin x from 0 to π/2). In a property answer, the marks go to naming the property you use at each line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmin-evenodd",
      name: "Even and odd integrands on symmetric limits",
      intuition:
        "On an interval centred at 0, the graph of an odd function has equal and opposite areas on the two sides, so they cancel. An even function's graph is a mirror image, so the whole is twice the right half.",
      definition:
        "- P7: \\(\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx\\) if \\(f(-x) = f(x)\\), and \\(= 0\\) if \\(f(-x) = -f(x)\\).\n" +
        "- Test by putting \\(-x\\) in place of x. Even: \\(x^2\\), \\(\\cos x\\), \\(|x|\\), \\(\\sin^2 x\\). Odd: \\(x^3\\), \\(\\sin x\\), \\(\\tan x\\).\n" +
        "- A sum can be split: the odd terms give 0, the even terms are doubled over \\([0, a]\\).\n" +
        "- In the answer, show the test \\(f(-x) = \\pm f(x)\\) and name P7 before using it.",
      formula: {
        label: "Odd and even functions (P7)",
        latex:
          "\\int_{-a}^{a} f(x)\\,dx = \\begin{cases} 2\\int_0^a f(x)\\,dx & f(-x) = f(x) \\\\ 0 & f(-x) = -f(x) \\end{cases}",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_{-1}^{1} (4x^3 + 5x^4 + \\sin x)\\,dx\\).",
        steps: [
          "\\(4x^3\\) and \\(\\sin x\\) are odd: by P7 their integrals over \\([-1, 1]\\) are 0.",
          "\\(5x^4\\) is even: \\(2\\int_0^1 5x^4\\,dx = 2[x^5]_0^1 = 2\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_{-\\pi/2}^{\\pi/2} \\sin^7 x\\,dx\\).",
        steps: ["\\(\\sin^7(-x) = -\\sin^7 x\\): the integrand is odd, so by P7 the integral is 0."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\int_{-2}^{2} |x|\\,dx\\).", answer: "4" },
        { prompt: "Evaluate \\(\\int_{-\\pi/4}^{\\pi/4} x^3\\sec^2 x\\,dx\\).", answer: "0" },
      ],
      pyqExampleId: "272d38c0-edb2-41ad-92ee-6308b8f03549",
      traps: [
        {
          title: "Calling a product of odd functions odd",
          body: "\\(x\\tan x\\) is even: odd × odd = even. Its integral over \\([-a, a]\\) is twice the integral over \\([0, a]\\), not 0.",
        },
        {
          title: "Using P7 on limits that are not symmetric",
          body: "\\(x^5\\) is odd, but \\(\\int_0^1 x^5\\,dx = \\dfrac{1}{6}\\). P7 needs the limits \\(-a\\) and \\(a\\).",
        },
        {
          title: "Stopping at 2 times the integral",
          body: "For an even function P7 only halves the interval. The integral over \\([0, a]\\) must still be worked out to a number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmin-kinglog",
      name: "The a − x property and the log sin integral",
      intuition:
        "Replacing x by a − x runs along the same interval from the other end, so the value does not change. Written both ways and added, the two forms often combine into something much simpler. The same trick, used twice, gives NCERT's result for the integral of log sin x.",
      definition:
        "- P4: \\(\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx\\); P3: \\(\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx\\).\n" +
        "- Method: call the integral I, write I again with \\(a - x\\) (or \\(a + b - x\\)), add the two, simplify, and halve.\n" +
        "- P6: \\(\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx\\) if \\(f(2a - x) = f(x)\\).\n" +
        "- NCERT's Example 34: \\(\\int_0^{\\pi/2} \\log\\sin x\\,dx = \\int_0^{\\pi/2} \\log\\cos x\\,dx = -\\dfrac{\\pi}{2}\\log 2\\).\n" +
        "- Its outline: P4 turns \\(\\log\\sin x\\) into \\(\\log\\cos x\\); adding, \\(2I = \\int_0^{\\pi/2} \\log\\sin 2x\\,dx - \\dfrac{\\pi}{2}\\log 2\\); with \\(t = 2x\\) and P6 the first integral is I again; so \\(I = -\\dfrac{\\pi}{2}\\log 2\\).\n" +
        "- A question on another log integral, such as \\(\\log(1 + \\cos x)\\), is turned into this one with a half-angle identity and a substitution.",
      formula: {
        label: "Replacing x by a − x (P4)",
        latex: "\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_0^1 x(1 - x)^5\\,dx\\).",
        steps: [
          "By P4 with \\(a = 1\\), replace x by \\(1 - x\\): \\(\\int_0^1 (1 - x)x^5\\,dx\\).",
          "\\(\\int_0^1 (x^5 - x^6)\\,dx = \\left[\\dfrac{x^6}{6} - \\dfrac{x^7}{7}\\right]_0^1 = \\dfrac{1}{6} - \\dfrac{1}{7}\\).",
        ],
        answer: "\\(\\dfrac{1}{42}\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_0^{\\pi/2} \\log(\\tan x)\\,dx\\).",
        steps: [
          "By P4, \\(I = \\int_0^{\\pi/2} \\log(\\cot x)\\,dx = -\\int_0^{\\pi/2} \\log(\\tan x)\\,dx = -I\\).",
          "\\(2I = 0\\).",
        ],
        answer: "0",
      },
      practiceSet: [
        {
          prompt: "Evaluate \\(\\int_2^5 \\dfrac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{7 - x}}\\,dx\\).",
          answer: "\\(\\dfrac{3}{2}\\)",
        },
        {
          prompt: "Using \\(\\int_0^{\\pi/2} \\log\\sin x\\,dx = -\\dfrac{\\pi}{2}\\log 2\\), evaluate \\(\\int_0^{\\pi/2} \\log(2\\sin x)\\,dx\\).",
          answer: "0",
        },
      ],
      pyqExampleId: "287ba1dd-8a05-4c77-938d-b6a98b3e4b37",
      traps: [
        {
          title: "a − x on limits that do not start at 0",
          body: "On \\([2, 5]\\) the swap is \\(x \\to 7 - x\\), the sum of the limits minus x (P3). Using \\(5 - x\\) changes the interval.",
        },
        {
          title: "Losing the log 2 term",
          body: "\\(\\log(\\sin x\\cos x) = \\log\\sin 2x - \\log 2\\), because \\(\\sin x\\cos x = \\dfrac{\\sin 2x}{2}\\). Dropping \\(\\log 2\\) loses the whole answer.",
        },
        {
          title: "A positive answer for log sin x",
          body: "On \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\), \\(\\sin x\\) lies between 0 and 1, so \\(\\log\\sin x\\) is negative. Its integral must come out negative; a positive value means a sign slip.",
        },
      ],
    },
  ],
};
