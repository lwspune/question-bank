import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IN_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Definite Integrals",
  title: "Properties of Definite Integrals",
  oneLineDefinition:
    "Replace x by a − x (or a + b − x) and the integral keeps its value; add or compare the two forms to finish. On [−a, a], an odd function integrates to 0.",
  whyItMatters:
    "6 questions, the most of any page here. Every paper's compulsory Part E asked the proof that the integral of f(x) from 0 to a equals that of f(a − x), then a use of it: (sin x − cos x)/(1 + sin x cos x) (2024), log(1 + tan x) (2025), √(sin x)/(√(sin x) + √(cos x)) (March 2026) and √x/(√x + √(4 − x)) (April 2026). Both 2026 papers also set a one-mark MCQ on an odd function over [−a, a].",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamin-kingadd",
      name: "Proving the a − x property, and adding the two forms",
      intuition:
        "Running along an interval backwards covers the same values of f, so the area is the same. In use, the trick is to write the integral twice, once as it is and once with a − x, so that adding them cancels the hard part and leaves something easy.",
      definition:
        "- **Proof (NCERT's P4):** in \\(\\int_0^a f(a - x)\\,dx\\), put \\(t = a - x\\), so \\(dx = -dt\\).\n" +
        "- When \\(x = 0\\), \\(t = a\\); when \\(x = a\\), \\(t = 0\\). So \\(\\int_0^a f(a - x)\\,dx = -\\int_a^0 f(t)\\,dt\\).\n" +
        "- Reversing the limits removes the minus: \\(= \\int_0^a f(t)\\,dt\\), and by P0 this is \\(\\int_0^a f(x)\\,dx\\).\n" +
        "- The general form P3 is \\(\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx\\); P4 is the case with lower limit 0.\n" +
        "- **Use:** call the integral I. Write I again with x replaced by \\(a - x\\) everywhere. Add: if the two numerators add to the common denominator, \\(2I = \\int_0^a 1\\,dx = a\\), so \\(I = \\dfrac{a}{2}\\).",
      formula: {
        label: "The a − x property (P4) and P3",
        latex: "\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx, \\qquad \\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_2^8 \\dfrac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{10 - x}}\\,dx\\).",
        steps: [
          "Let I be the integral. Here \\(a + b = 10\\), so by P3 replace x by \\(10 - x\\): \\(\\sqrt{10 - x}\\) becomes \\(\\sqrt{x}\\) and the other way round.",
          "\\(I = \\int_2^8 \\dfrac{\\sqrt{10 - x}}{\\sqrt{10 - x} + \\sqrt{x}}\\,dx\\).",
          "Add the two forms: \\(2I = \\int_2^8 \\dfrac{\\sqrt{x} + \\sqrt{10 - x}}{\\sqrt{x} + \\sqrt{10 - x}}\\,dx = \\int_2^8 1\\,dx = 6\\).",
          "So \\(I = 3\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_0^{\\pi/2} \\dfrac{\\sin^3 x}{\\sin^3 x + \\cos^3 x}\\,dx\\).",
        steps: ["Replacing x by \\(\\dfrac{\\pi}{2} - x\\) swaps sin and cos; adding gives \\(2I = \\dfrac{\\pi}{2}\\)."],
        answer: "\\(\\dfrac{\\pi}{4}\\)",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\int_0^1 x(1 - x)^5\\,dx\\).", answer: "\\(\\dfrac{1}{42}\\)" },
        { prompt: "Evaluate \\(\\int_0^{\\pi} x\\sin x\\,dx\\) using the a − x property.", answer: "\\(\\pi\\)" },
      ],
      pyqExampleId: "7f29da5c-b639-490f-b9e0-4dccc2352d44",
      traps: [
        {
          title: "A proof that keeps the old limits",
          body: "When \\(t = a - x\\), the limits change too: x from 0 to a becomes t from a to 0. Writing \\(\\int_0^a\\) straight after the substitution skips the step that carries the mark.",
        },
        {
          title: "Replacing only some of the x's",
          body: "In \\(\\dfrac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{10 - x}}\\), every x becomes \\(10 - x\\), including the one inside \\(\\sqrt{10 - x}\\), which becomes \\(\\sqrt{x}\\). Changing the top alone gives a wrong second form.",
        },
        {
          title: "Forgetting to halve",
          body: "Adding the two forms gives 2I. The answer is half of what is left: in \\(\\int_0^{\\pi/2}\\) with numerators that add to the denominator, \\(2I = \\dfrac{\\pi}{2}\\) and \\(I = \\dfrac{\\pi}{4}\\), not \\(\\dfrac{\\pi}{2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamin-kingsign",
      name: "When a − x gives minus I, or a constant minus I",
      intuition:
        "Sometimes the second form is not a partner to add but the same integral with a sign or a constant attached. Then I = −I, which forces I = 0, or I = k − I, which gives I = k/2. Write the second form out in full and see which case you have.",
      definition:
        "- After replacing x by \\(a - x\\), simplify with an identity: \\(\\sin\\left(\\dfrac{\\pi}{2} - x\\right) = \\cos x\\), \\(\\tan\\left(\\dfrac{\\pi}{4} - x\\right) = \\dfrac{1 - \\tan x}{1 + \\tan x}\\).\n" +
        "- If the new integrand is the old one with its sign changed, \\(I = -I\\), so \\(2I = 0\\) and \\(I = 0\\).\n" +
        "- If a log of a quotient appears, split it: \\(\\log\\dfrac{p}{q} = \\log p - \\log q\\). One part is the original I, the other a constant to integrate.\n" +
        "- Then \\(I = k - I\\) gives \\(I = \\dfrac{k}{2}\\).",
      formula: {
        label: "Two endings of the a − x method",
        latex: "I = -I \\Rightarrow I = 0, \\qquad I = k - I \\Rightarrow I = \\frac{k}{2}",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_0^{\\pi/2} \\log(\\tan x)\\,dx\\).",
        steps: [
          "Let I be the integral. Replace x by \\(\\dfrac{\\pi}{2} - x\\): \\(\\tan\\left(\\dfrac{\\pi}{2} - x\\right) = \\cot x\\).",
          "\\(I = \\int_0^{\\pi/2} \\log(\\cot x)\\,dx = \\int_0^{\\pi/2} \\log\\dfrac{1}{\\tan x}\\,dx = -\\int_0^{\\pi/2} \\log(\\tan x)\\,dx = -I\\).",
          "\\(2I = 0\\).",
        ],
        answer: "0",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_0^1 \\log\\left(\\dfrac{1 - x}{x}\\right)dx\\).",
        steps: ["Replacing x by \\(1 - x\\) turns \\(\\dfrac{1 - x}{x}\\) into \\(\\dfrac{x}{1 - x}\\), so the log changes sign and \\(I = -I\\)."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\int_0^{\\pi} \\dfrac{x}{1 + \\sin x}\\,dx\\).", answer: "\\(\\pi\\)" },
        { prompt: "Evaluate \\(\\int_0^{\\pi/2} \\sin 2x\\,\\log(\\tan x)\\,dx\\).", answer: "0" },
      ],
      pyqExampleId: "2076cd81-5fe8-469e-bec0-7f1338af5734",
      traps: [
        {
          title: "The log of a quotient",
          body: "\\(\\log\\dfrac{p}{q} = \\log p - \\log q\\), not \\(\\dfrac{\\log p}{\\log q}\\). The split is what brings I back on the right side.",
        },
        {
          title: "Stopping at I = −I",
          body: "\\(I = -I\\) is not a contradiction: it means \\(2I = 0\\), so the value is 0. Write that line; the answer 0 is the mark.",
        },
        {
          title: "Integrating the constant over the right length",
          body: "In \\(I = \\int_0^{c} k\\,dx - I\\), the constant integrates to \\(kc\\), the constant times the length of the interval, before you halve.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamin-oddfn",
      name: "Odd and even functions on [−a, a]",
      intuition:
        "On an interval centred at 0, an odd function is the mirror image of itself with its sign flipped, so the area below the axis on one side cancels the area above it on the other. An even function's two halves are equal, so the integral is twice one half.",
      definition:
        "- P7: if \\(f(-x) = -f(x)\\) (odd), \\(\\int_{-a}^{a} f(x)\\,dx = 0\\); if \\(f(-x) = f(x)\\) (even), \\(\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx\\).\n" +
        "- Test by putting \\(-x\\) for x. Odd powers of x and of \\(\\sin x\\) are odd; even powers, \\(\\cos x\\) and \\(|x|\\) are even.\n" +
        "- odd × even = odd, odd × odd = even, even × even = even.\n" +
        "- A sum splits: integrate the odd part (giving 0) and the even part separately.",
      formula: {
        label: "Odd and even functions (P7)",
        latex:
          "\\int_{-a}^{a} f(x)\\,dx = \\begin{cases} 2\\int_0^a f(x)\\,dx & f \\text{ even} \\\\ 0 & f \\text{ odd} \\end{cases}",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_{-2}^{2} (x^3 + x^2)\\,dx\\).",
        steps: [
          "\\(x^3\\) is odd, so its part is 0. \\(x^2\\) is even.",
          "\\(\\int_{-2}^{2} x^2\\,dx = 2\\int_0^2 x^2\\,dx = 2\\left[\\dfrac{x^3}{3}\\right]_0^2 = 2 \\cdot \\dfrac{8}{3}\\).",
        ],
        answer: "\\(\\dfrac{16}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_{-\\pi/4}^{\\pi/4} x^3\\cos x\\,dx\\).",
        steps: ["\\(x^3\\) is odd and \\(\\cos x\\) is even, so the product is odd."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\int_{-1}^{1} |x|\\,dx\\).", answer: "1" },
        { prompt: "Evaluate \\(\\int_{-\\pi/2}^{\\pi/2} \\cos x\\,dx\\).", answer: "2" },
      ],
      pyqExampleId: "87f8d21e-b5dc-4c95-a928-26f464624c59",
      traps: [
        {
          title: "An even power of sine is not odd",
          body: "\\(\\sin^2(-x) = \\sin^2 x\\), so \\(\\sin^2 x\\) is even and \\(\\int_{-a}^{a} \\sin^2 x\\,dx\\) is not 0. Only odd powers of \\(\\sin x\\) are odd.",
        },
        {
          title: "The interval must be symmetric",
          body: "\\(\\int_0^{\\pi} \\sin^3 x\\,dx\\) is not 0: the property needs limits \\(-a\\) and \\(a\\). Here \\(\\sin^3 x \\ge 0\\) all the way, so the integral is positive.",
        },
        {
          title: "Picking the length of the interval",
          body: "For an odd function on \\([-a, a]\\) the answer is 0, whatever a is. An option equal to 2a, or to the power in the integrand, is the hurried pick.",
        },
      ],
    },
  ],
};
