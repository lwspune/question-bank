import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_IN_INDEFINITE_NOTE: SubtopicNote = {
  subtopicName: "Methods of Indefinite Integration",
  title: "Methods of Indefinite Integration",
  oneLineDefinition:
    "Integrating term by term after simplifying, substitution and partial fractions, the standard forms with a² ± x², and the eˣ(f + f′) form.",
  whyItMatters:
    "This page has 10 questions, at least two every year. Four are eˣ times a bracket that is a function plus its derivative, one in every paper. Two simplify first and integrate term by term, three need a substitution or partial fractions, and one matches four standard forms with their integrals.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmin-basics",
      name: "Simplify, then integrate term by term",
      intuition:
        "Integration undoes differentiation, and the only rules that work directly are for single terms. So a product, a power of a sum or a fraction is first turned into a sum of simple terms: expand, cancel, or divide each term by the bottom. Then integrate each term on its own and add one constant at the end.",
      definition:
        "- \\(\\displaystyle\\int x^n\\,dx = \\frac{x^{n+1}}{n + 1} + C\\) for \\(n \\ne -1\\), and \\(\\displaystyle\\int \\frac{1}{x}\\,dx = \\log|x| + C\\).\n" +
        "- \\(\\displaystyle\\int e^x\\,dx = e^x + C\\), \\(\\displaystyle\\int a^x\\,dx = \\frac{a^x}{\\log a} + C\\), \\(\\displaystyle\\int \\sin x\\,dx = -\\cos x + C\\), \\(\\displaystyle\\int \\cos x\\,dx = \\sin x + C\\), \\(\\displaystyle\\int \\sec^2 x\\,dx = \\tan x + C\\).\n" +
        "- There is no product rule for integrals: expand a product or a power of a sum first.\n" +
        "- A fraction with a single term at the bottom splits: \\(\\dfrac{x^2 + 3}{x} = x + \\dfrac{3}{x}\\).\n" +
        "- \\(e^{k\\log x} = x^k\\), which often turns a strange looking integrand into a power of x.",
      formula: {
        label: "Power rule for integrals",
        latex: "\\int x^n\\,dx = \\frac{x^{n+1}}{n + 1} + C \\ (n \\ne -1), \\qquad \\int \\frac{1}{x}\\,dx = \\log|x| + C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int \\frac{(x - 1)^2}{x}\\,dx\\).",
        steps: [
          "Expand and divide: \\(\\dfrac{x^2 - 2x + 1}{x} = x - 2 + \\dfrac{1}{x}\\).",
          "Integrate each term.",
        ],
        answer: "\\(\\dfrac{x^2}{2} - 2x + \\log|x| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int e^{3\\log x}\\,dx\\).",
        steps: [
          "\\(e^{3\\log x} = x^3\\).",
        ],
        answer: "\\(\\dfrac{x^4}{4} + C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int \\frac{1 + x}{\\sqrt{x}}\\,dx\\)", answer: "\\(2\\sqrt{x} + \\dfrac{2}{3}x^{3/2} + C\\)" },
        { prompt: "\\(\\displaystyle\\int 2^x\\,dx\\)", answer: "\\(\\dfrac{2^x}{\\log 2} + C\\)" },
        { prompt: "\\(\\displaystyle\\int (2x + 3)(x - 1)\\,dx\\)", answer: "\\(\\dfrac{2x^3}{3} + \\dfrac{x^2}{2} - 3x + C\\)" },
      ],
      pyqExampleId: "6e163e27-5974-4f36-b36b-22e39fa3c237",
      traps: [
        {
          title: "Expand before you integrate",
          body: "The integral of a square is not the square of an integral, and the integral of a product is not the product of integrals. Multiply out first.",
        },
        {
          title: "Exponentials of logs are powers",
          body: "e raised to k log x is x to the power k. Spotting this first turns a frightening fraction of exponentials into a quotient of powers of x that cancels.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmin-substitution",
      name: "Substitution and partial fractions",
      intuition:
        "Substitution is the chain rule run backwards. Look for a function whose derivative also sits in the integrand; call that function t, and the whole integral collapses to a simple one in t. Partial fractions handle a fraction of polynomials whose bottom factorises: split it into simple fractions, each of which integrates to a log.",
      definition:
        "- **Substitution:** if the integrand is \\(f(g(x))\\,g'(x)\\), put \\(t = g(x)\\), \\(dt = g'(x)\\,dx\\), integrate in t and put \\(g(x)\\) back.\n" +
        "- When sin x and cos x sit in the bottom with total power 2, dividing top and bottom by \\(\\cos^2 x\\) gives tan x and \\(\\sec^2 x\\), ready for \\(t = \\tan x\\).\n" +
        "- **Partial fractions:** \\(\\dfrac{1}{(x - a)(x - b)} = \\dfrac{1}{a - b}\\Big(\\dfrac{1}{x - a} - \\dfrac{1}{x - b}\\Big)\\). The top must have lower degree than the bottom; divide first if it does not.\n" +
        "- For \\(\\dfrac{1}{x(x^n - 1)}\\), multiply top and bottom by \\(x^{n-1}\\) and put \\(t = x^n\\).\n" +
        "- In a multiple choice question, differentiating each option is a fair check: the right one gives back the integrand.",
      formula: {
        label: "Substitution",
        latex: "\\int f(g(x))\\,g'(x)\\,dx = \\int f(t)\\,dt, \\qquad t = g(x)",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int \\frac{(\\log x)^2}{x}\\,dx\\).",
        steps: [
          "Put \\(t = \\log x\\), so \\(dt = \\dfrac{dx}{x}\\).",
          "\\(\\displaystyle\\int t^2\\,dt = \\frac{t^3}{3} + C\\).",
        ],
        answer: "\\(\\dfrac{(\\log x)^3}{3} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int \\frac{dx}{(x - 1)(x + 2)}\\).",
        steps: [
          "\\(\\dfrac{1}{(x - 1)(x + 2)} = \\dfrac{1}{3}\\Big(\\dfrac{1}{x - 1} - \\dfrac{1}{x + 2}\\Big)\\).",
        ],
        answer: "\\(\\dfrac{1}{3}\\log\\Big|\\dfrac{x - 1}{x + 2}\\Big| + C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int \\frac{2x}{1 + x^2}\\,dx\\)", answer: "\\(\\log(1 + x^2) + C\\)" },
        { prompt: "\\(\\displaystyle\\int \\sin^3 x\\cos x\\,dx\\)", answer: "\\(\\dfrac{\\sin^4 x}{4} + C\\)" },
        { prompt: "\\(\\displaystyle\\int \\frac{dx}{x(x + 1)}\\)", answer: "\\(\\log\\Big|\\dfrac{x}{x + 1}\\Big| + C\\)" },
      ],
      pyqExampleId: "c40ba974-6791-4af9-a79b-5d324fa9ba3b",
      traps: [
        {
          title: "Change dx as well",
          body: "Putting t = g(x) changes dx too: dx = dt / g′(x). Replacing x by t and leaving dx alone gives a wrong integral.",
        },
        {
          title: "Divide first when the top is too big",
          body: "Partial fractions work only when the top has lower degree than the bottom. Otherwise divide, and integrate the quotient separately.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmin-standard",
      name: "Standard forms with a² and x²",
      intuition:
        "A handful of integrals with a squared constant and x² come up so often that they are learnt as formulas. Each has a recognisable shape: a sum of squares gives an inverse tangent, a square root of a difference gives an inverse sine, and the rest give logs. Bring the integrand to one of these shapes, by taking out a coefficient or completing the square, and read off the answer.",
      definition:
        "- \\(\\displaystyle\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a} + C\\)\n" +
        "- \\(\\displaystyle\\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\log\\Big|\\frac{x - a}{x + a}\\Big| + C\\) and \\(\\displaystyle\\int \\frac{dx}{a^2 - x^2} = \\frac{1}{2a}\\log\\Big|\\frac{a + x}{a - x}\\Big| + C\\)\n" +
        "- \\(\\displaystyle\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\frac{x}{a} + C\\)\n" +
        "- \\(\\displaystyle\\int \\frac{dx}{\\sqrt{x^2 \\pm a^2}} = \\log\\Big|x + \\sqrt{x^2 \\pm a^2}\\Big| + C\\)\n" +
        "- \\(\\displaystyle\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\frac{x}{a} + C\\)\n" +
        "- For \\(px^2 + qx + r\\) at the bottom, complete the square to reach one of these.",
      formula: {
        label: "Two of the standard forms",
        latex: "\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a} + C, \\qquad \\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\frac{x}{a} + C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int \\frac{dx}{x^2 + 9}\\).",
        steps: [
          "This is the form with \\(a^2 = 9\\), so a = 3.",
        ],
        answer: "\\(\\dfrac{1}{3}\\tan^{-1}\\dfrac{x}{3} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int \\frac{dx}{\\sqrt{x^2 + 9}}\\).",
        steps: [
          "The form \\(\\dfrac{1}{\\sqrt{x^2 + a^2}}\\) with a = 3.",
        ],
        answer: "\\(\\log\\Big|x + \\sqrt{x^2 + 9}\\Big| + C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int \\frac{dx}{4x^2 + 1}\\)", answer: "\\(\\dfrac{1}{2}\\tan^{-1} 2x + C\\)" },
        { prompt: "\\(\\displaystyle\\int \\frac{dx}{x^2 - 1}\\)", answer: "\\(\\dfrac{1}{2}\\log\\Big|\\dfrac{x - 1}{x + 1}\\Big| + C\\)" },
        { prompt: "\\(\\displaystyle\\int \\frac{dx}{x^2 + 2x + 5}\\)", answer: "\\(\\dfrac{1}{2}\\tan^{-1}\\dfrac{x + 1}{2} + C\\)" },
      ],
      pyqExampleId: "2dcd3f6b-0231-4b66-b251-fa81de566d55",
      traps: [
        {
          title: "Take out the coefficient of x²",
          body: "For 1/(4x² + 1), the form needs x² alone: write it as (1/4) times 1/(x² + 1/4), or put t = 2x. Using a = 1 directly loses a factor.",
        },
        {
          title: "Complete the square first",
          body: "x² + 2x + 5 is (x + 1)² + 4, a sum of squares, so the answer is an inverse tangent of (x + 1)/2, not a log.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmin-ex-forms",
      name: "The form eˣ times a function plus its derivative",
      intuition:
        "Differentiating eˣ f(x) by the product rule gives eˣ f(x) + eˣ f′(x), that is eˣ times f plus f′. So whenever the integrand is eˣ times a bracket that splits into some function and its derivative, the answer is eˣ times that function, with no further work. The skill is spotting which part of the bracket is f.",
      definition:
        "- \\(\\displaystyle\\int e^x\\,[f(x) + f'(x)]\\,dx = e^x f(x) + C\\).\n" +
        "- Split the bracket into two parts and test: is one part the derivative of the other?\n" +
        "- Simplify the bracket first: split a fraction into separate terms, which often shows f and f′.\n" +
        "- The same idea with \\(e^{-x}\\): \\(\\displaystyle\\int e^{-x}[f(x) - f'(x)]\\,dx = -e^{-x} f(x) + C\\).\n" +
        "- Check any answer by differentiating it with the product rule.",
      formula: {
        label: "The eˣ form",
        latex: "\\int e^x\\,[f(x) + f'(x)]\\,dx = e^x f(x) + C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int e^x(\\sin x + \\cos x)\\,dx\\).",
        steps: [
          "With \\(f(x) = \\sin x\\), \\(f'(x) = \\cos x\\): the bracket is f + f′.",
        ],
        answer: "\\(e^x \\sin x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int e^x(\\tan x + \\sec^2 x)\\,dx\\).",
        steps: [
          "\\(\\sec^2 x\\) is the derivative of \\(\\tan x\\).",
        ],
        answer: "\\(e^x \\tan x + C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int e^x(x + 1)\\,dx\\)", answer: "\\(x e^x + C\\)" },
        { prompt: "\\(\\displaystyle\\int e^x(x^2 + 2x)\\,dx\\)", answer: "\\(x^2 e^x + C\\)" },
        { prompt: "\\(\\displaystyle\\int e^x\\Big(\\frac{1}{x} - \\frac{1}{x^2}\\Big)dx\\)", answer: "\\(\\dfrac{e^x}{x} + C\\)" },
      ],
      pyqExampleId: "20330c47-6164-4be7-a4ee-5746174f3f08",
      traps: [
        {
          title: "Differentiate to check",
          body: "Two options often differ only in a sign inside the bracket. Differentiate eˣ f(x) for each: only one gives back the integrand.",
        },
        {
          title: "Signs flip with e to the minus x",
          body: "With e⁻ˣ the bracket must be f − f′, and the answer carries a minus sign: −e⁻ˣ f(x). Using the eˣ rule unchanged gives the wrong sign.",
        },
      ],
    },
  ],
};
