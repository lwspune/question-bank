import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_LC_ALGEBRAIC_NOTE: SubtopicNote = {
  subtopicName: "Algebraic Limits",
  title: "Algebraic Limits",
  oneLineDefinition:
    "Removing the factor that makes a fraction zero over zero, by factorising, by a conjugate or by a rule.",
  whyItMatters:
    "21 questions, 17 of them EASY. Substitute first, then remove the factor that vanishes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemlc-factor",
      name: "Factorise and cancel",
      intuition:
        "If both parts are zero at \\(x=a\\), both contain the factor \\(x-a\\). Cancel it, and the limit is an ordinary value.",
      definition:
        "- Two fractions subtracted: put them over one denominator first.\n" +
        "- \\(\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}=na^{n-1}\\).\n" +
        "- A sum such as \\(x+x^2+x^3-3\\) splits into \\((x-1)+(x^2-1)+(x^3-1)\\).\n" +
        "- If the denominator is not zero at \\(x=a\\), just substitute.",
      formula: {
        label: "Standard power limit",
        latex: "\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}=na^{n-1}",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{x\\to3}\\left(\\dfrac{1}{x-3}-\\dfrac{6}{x^2-9}\\right)\\).",
        steps: [
          "\\(x^2-9=(x-3)(x+3)\\), so the expression is \\(\\dfrac{x+3-6}{(x-3)(x+3)}\\).",
          "Cancel \\(x-3\\): \\(\\dfrac{1}{x+3}\\).",
        ],
        answer: "\\(\\dfrac16\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\lim_{x\\to2}\\dfrac{x^n-2^n}{x-2}=80\\). Find \\(n\\).",
        steps: [
          "\\(n\\cdot2^{n-1}=80\\).",
          "\\(5\\cdot16=80\\).",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to2}\\dfrac{x^2+x-6}{x-2}\\)?", answer: "5" },
        { prompt: "\\(\\lim_{t\\to0}\\dfrac{(3+t)^2-9}{t}\\)?", answer: "6" },
        { prompt: "\\(\\lim_{x\\to1}\\dfrac{x+x^2+x^3-3}{x-1}\\)?", answer: "6" },
        { prompt: "\\(\\lim_{x\\to4}\\dfrac{x-4}{\\sqrt x-2}\\)?", answer: "4" },
      ],
      pyqExampleId: "c9fd65d5-4912-4d92-a4b2-d9316b405adf",
      traps: [
        {
          title: "Substitute before anything else",
          body: "If the bottom is not zero, there is nothing to cancel. \\(\\lim_{x\\to1}\\dfrac{x-1}{5\\sqrt x-1}=\\dfrac04=0\\).",
        },
        {
          title: "Keep the minus sign",
          body: "\\(\\dfrac{1}{2x+1}-\\dfrac13\\) has numerator \\(-2(x-1)\\). KEAM printed \\(\\dfrac29\\) as well as \\(-\\dfrac29\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemlc-rationalise",
      name: "Multiply by the conjugate",
      intuition:
        "A difference with a root in it hides its factor. Multiplying by the conjugate squares the root away, and the hidden factor appears.",
      definition:
        "- \\((\\sqrt A-B)(\\sqrt A+B)=A-B^2\\).\n" +
        "- Multiply top and bottom by the same conjugate. Leave the new bracket unexpanded.\n" +
        "- After cancelling, the bracket becomes a plain number.",
      formula: {
        label: "Conjugate",
        latex: "(\\sqrt A-\\sqrt B)(\\sqrt A+\\sqrt B)=A-B",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{x\\to4}\\dfrac{\\sqrt{x^2+9}-5}{x-4}\\).",
        steps: [
          "Multiply by \\(\\sqrt{x^2+9}+5\\): the top is \\(x^2-16=(x-4)(x+4)\\).",
          "\\(\\dfrac{x+4}{\\sqrt{x^2+9}+5}\\) at \\(x=4\\).",
        ],
        answer: "\\(\\dfrac45\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\lim_{x\\to0}\\dfrac{\\sqrt{1+5x}-\\sqrt{1-5x}}{x}\\).",
        steps: [
          "Top becomes \\(10x\\).",
          "\\(\\dfrac{10}{1+1}\\).",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\sqrt{x+9}-3}{x}\\)?", answer: "\\(\\dfrac16\\)" },
        { prompt: "\\(\\lim_{x\\to5}\\dfrac{x-5}{\\sqrt{x+4}-3}\\)?", answer: "6" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{x}{\\sqrt{4+x}-2}\\)?", answer: "4" },
        { prompt: "\\(\\lim_{x\\to2}\\dfrac{4-x^2}{3-\\sqrt{x^2+5}}\\)?", answer: "6" },
      ],
      pyqExampleId: "10d86c2f-4d67-4c35-90df-0c2221ccdbcf",
      traps: [
        {
          title: "Which part goes on top",
          body: "If the root is in the denominator, the bracket \\(\\sqrt{\\ }+B\\) ends up on top and the answer is a sum such as \\(4+4\\), not its reciprocal.",
        },
        {
          title: "Track the order of subtraction",
          body: "\\(\\sqrt{A}-\\sqrt{A+\\sin x}\\) gives \\(-\\sin x\\) on top. KEAM printed \\(\\dfrac14\\) and \\(-\\dfrac14\\) together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemlc-unknown",
      name: "Limit rules, unknown constants and derivatives",
      intuition:
        "A finite limit over a zero denominator forces the numerator to be zero there too. That one condition finds the constant. If the fraction looks like \\(\\dfrac{f(x)-f(a)}{x-a}\\), the limit is simply \\(f'(a)\\).",
      definition:
        "- The limit of a sum, product or quotient is found part by part, if each part has a limit and the denominator's limit is not 0.\n" +
        "- Denominator tends to 0 and the limit is finite: numerator \\(=0\\) at that point.\n" +
        "- \\(\\lim_{x\\to a}\\dfrac{f(x)-f(a)}{x-a}=f'(a)\\).",
      formula: {
        label: "Derivative in disguise",
        latex: "\\lim_{x\\to a}\\dfrac{f(x)-f(a)}{x-a}=f'(a)",
      },
      authoredExample: {
        prompt: "\\(\\lim_{x\\to2}\\dfrac{x^2+ax+b}{x-2}=7\\). Find \\(a\\) and \\(b\\).",
        steps: [
          "The numerator is 0 at 2: \\(4+2a+b=0\\).",
          "Its derivative at 2 is the limit: \\(4+a=7\\), so \\(a=3\\).",
          "\\(b=-10\\).",
        ],
        answer: "\\(a=3\\), \\(b=-10\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(2)=5\\) and \\(f'(2)=3\\). Find \\(\\lim_{x\\to2}\\dfrac{xf(2)-2f(x)}{x-2}\\).",
        steps: [
          "Differentiate top and bottom: \\(f(2)-2f'(2)\\).",
        ],
        answer: "\\(-1\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lim f=4\\), \\(\\lim g=2\\). \\(\\lim\\dfrac{f+g}{g}\\)?", answer: "3" },
        { prompt: "\\(f(x)=\\sqrt{x+5}\\). \\(\\lim_{x\\to4}\\dfrac{f(x)-f(4)}{x-4}\\)?", answer: "\\(\\dfrac16\\)" },
        { prompt: "\\(\\lim fg=27\\), \\(\\lim\\dfrac fg=3\\). \\(\\lim f\\)?", answer: "\\(\\pm9\\)" },
        { prompt: "\\(\\lim_{x\\to5}\\dfrac{3x-k}{x-5}\\) is finite. \\(k\\)?", answer: "15" },
      ],
      pyqExampleId: "f923218e-eaaf-43e4-843e-068b7eb1b65c",
      traps: [
        {
          title: "Both signs for a square",
          body: "From \\(l^2=64\\) both \\(l=8\\) and \\(l=-8\\) are possible, and the second limit takes the same sign. The answer carries \\(\\pm\\).",
        },
        {
          title: "Read what is asked",
          body: "If the question wants \\(a+b\\), the first condition alone may give it. Finding \\(a\\) and \\(b\\) separately takes longer.",
        },
      ],
    },
  ],
};
