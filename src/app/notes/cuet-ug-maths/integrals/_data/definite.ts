import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_IN_DEFINITE_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Definite Integrals and their Properties",
  title: "Evaluating Definite Integrals and their Properties",
  oneLineDefinition:
    "Evaluating a definite integral from an antiderivative or a substitution, and the properties that settle many of them without one: replacing x by a + b − x, odd and even functions, and splitting at a modulus.",
  whyItMatters:
    "Every one of this page's 8 questions is MODERATE, two or three every year from 2024. Three evaluate an integral directly, one of them after finding f from an equation in f(x) and f(1/x). Three are settled by replacing x with the sum of the limits minus x, and two use odd functions, a modulus or a match of four integrals with their values.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmin-evaluate",
      name: "Evaluating a definite integral",
      intuition:
        "A definite integral is a number: the change in any antiderivative between the two limits. Find an antiderivative F, then work out F at the top limit minus F at the bottom. With a substitution, change the limits to the new variable as well, and you never need to go back to x.",
      definition:
        "- **Fundamental theorem:** if \\(F' = f\\), then \\(\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)\\). No constant C.\n" +
        "- **Substitution:** with \\(t = g(x)\\), the limits become g(a) and g(b).\n" +
        "- A quotient whose top is the derivative of a simpler quotient integrates to that quotient: test by differentiating likely candidates.\n" +
        "- **Equation in f(x) and f(1/x):** write the equation again with 1/x in place of x, then solve the two equations for f(x) before integrating.",
      formula: {
        label: "Fundamental theorem of calculus",
        latex: "\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad F' = f",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\displaystyle\\int_0^{\\pi/2} \\sin x\\cos^2 x\\,dx\\).",
        steps: [
          "Put \\(t = \\cos x\\), \\(dt = -\\sin x\\,dx\\). Limits: x = 0 gives t = 1, x = π/2 gives t = 0.",
          "\\(\\displaystyle\\int_1^0 -t^2\\,dt = \\int_0^1 t^2\\,dt = \\frac{1}{3}\\).",
        ],
        answer: "\\(\\dfrac{1}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\displaystyle\\int_1^e \\frac{\\log x}{x}\\,dx\\).",
        steps: [
          "Put \\(t = \\log x\\): limits 0 to 1, integral \\(\\int_0^1 t\\,dt\\).",
        ],
        answer: "\\(\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^2 (3x^2 - 1)\\,dx\\)", answer: "6" },
        { prompt: "\\(\\displaystyle\\int_0^1 x e^{x^2}\\,dx\\)", answer: "\\(\\dfrac{e - 1}{2}\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/4} \\tan x\\,dx\\)", answer: "\\(\\dfrac{1}{2}\\log 2\\)" },
      ],
      pyqExampleId: "dcc4256c-c249-457b-8a45-d425b08d4f79",
      traps: [
        {
          title: "New variable, new limits",
          body: "After a substitution the old limits belong to x. Either change them to the new variable or put x back before using them, never a mix of the two.",
        },
        {
          title: "Top limit minus bottom limit",
          body: "F(b) − F(a), in that order. Swapping the limits changes the sign of the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmin-king",
      name: "Replacing x by a + b − x",
      intuition:
        "Running along an interval from the other end does not change its area. So an integral from a to b keeps its value when x is replaced by a + b − x. When that swap turns the integrand into a partner, such as sin into cos or tan into cot, adding the integral to its swapped form leaves something simple, often just 1, and the integral is half of that.",
      definition:
        "- \\(\\displaystyle\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx\\). With a = 0: \\(\\displaystyle\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx\\).\n" +
        "- On \\([0, \\tfrac{\\pi}{2}]\\), or any interval whose ends add to \\(\\tfrac{\\pi}{2}\\), the swap turns sin into cos and tan into cot.\n" +
        "- Call the integral I, write the swapped form, and add: 2I is an easier integral. If the swap gives the negative of the integrand, then I = −I and I = 0.\n" +
        "- On a symmetric interval [−a, a] the swap is x into −x. For \\(\\dfrac{g(x)}{1 + e^{x}}\\) with g even, adding the two forms removes the exponential: the integral is \\(\\displaystyle\\int_0^a g(x)\\,dx\\).",
      formula: {
        label: "The a + b − x property",
        latex: "\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\displaystyle I = \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx\\).",
        steps: [
          "Replacing x by \\(\\tfrac{\\pi}{2} - x\\): \\(I = \\displaystyle\\int_0^{\\pi/2} \\frac{\\cos x}{\\cos x + \\sin x}\\,dx\\).",
          "Add: \\(2I = \\displaystyle\\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}\\).",
        ],
        answer: "\\(\\dfrac{\\pi}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\displaystyle\\int_2^8 \\frac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{10 - x}}\\,dx\\).",
        steps: [
          "Here a + b = 10, so the swap turns \\(\\sqrt{x}\\) into \\(\\sqrt{10 - x}\\) and back.",
          "Adding: 2I is the integral of 1 from 2 to 8.",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/2} \\frac{\\cos^3 x}{\\sin^3 x + \\cos^3 x}\\,dx\\)", answer: "\\(\\dfrac{\\pi}{4}\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/2} \\log(\\tan x)\\,dx\\)", answer: "0" },
        { prompt: "\\(\\displaystyle\\int_{-1}^{1} \\frac{x^2}{1 + e^x}\\,dx\\)", answer: "\\(\\dfrac{1}{3}\\)" },
      ],
      pyqExampleId: "5cd25984-8daf-42bb-adc9-61d2f06826c8",
      traps: [
        {
          title: "The limits do not change",
          body: "Replacing x by a + b − x keeps the same limits a and b. Only the integrand changes.",
        },
        {
          title: "Add the two forms, then halve",
          body: "The swap gives a second expression for the same I. Adding the two gives 2I, so the last step is to halve. Forgetting it doubles the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmin-odd-split",
      name: "Odd and even functions, and splitting at a modulus",
      intuition:
        "On an interval symmetric about 0, an odd function has as much area below the axis as above, so its integral is 0 without any working. An even function has equal halves, so integrate over one half and double. A modulus is a different formula on each side of the point where its inside is zero, so split the integral there.",
      definition:
        "- f is **odd** when \\(f(-x) = -f(x)\\) (x³, sin x, x cos x) and **even** when \\(f(-x) = f(x)\\) (x², cos x, |x|). A product of an odd and an even function is odd.\n" +
        "- \\(\\displaystyle\\int_{-a}^{a} f(x)\\,dx = 0\\) for odd f, and \\(2\\displaystyle\\int_0^a f(x)\\,dx\\) for even f.\n" +
        "- **Additivity:** \\(\\displaystyle\\int_a^b f = \\int_a^c f + \\int_c^b f\\). For |x − c| on an interval containing c, split at c: c − x to the left, x − c to the right.",
      formula: {
        label: "Odd and even functions on a symmetric interval",
        latex: "\\int_{-a}^{a} f(x)\\,dx = 0 \\ (f \\text{ odd}), \\qquad \\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx \\ (f \\text{ even})",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\displaystyle\\int_0^5 |x - 3|\\,dx\\).",
        steps: [
          "Split at 3: \\(\\displaystyle\\int_0^3 (3 - x)\\,dx = \\frac{9}{2}\\).",
          "\\(\\displaystyle\\int_3^5 (x - 3)\\,dx = 2\\).",
        ],
        answer: "\\(\\dfrac{13}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\displaystyle\\int_{-\\pi}^{\\pi} x^2 \\sin x\\,dx\\).",
        steps: [
          "x² is even and sin x is odd, so the product is odd.",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_{-1}^{1} |x|\\,dx\\)", answer: "1" },
        { prompt: "\\(\\displaystyle\\int_{-2}^{2} (x^3 + x^2)\\,dx\\)", answer: "\\(\\dfrac{16}{3}\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{2\\pi} |\\sin x|\\,dx\\)", answer: "4" },
      ],
      pyqExampleId: "c9761562-ff14-4f9d-b448-6892225b4ff6",
      traps: [
        {
          title: "Odd needs symmetric limits",
          body: "The integral of an odd function is 0 only from −a to a. From 0 to a it is usually not 0.",
        },
        {
          title: "Split where the modulus changes",
          body: "Integrating |x − c| as x − c over the whole interval counts the part left of c as negative area. Split at c and use c − x there.",
        },
      ],
    },
  ],
};
