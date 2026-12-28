import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_RF_DOMAIN_NOTE: SubtopicNote = {
  subtopicName: "Domain of a Function",
  title: "Domain of a Function",
  oneLineDefinition:
    "All the inputs for which every root, fraction and logarithm in the formula makes sense at the same time.",
  whyItMatters:
    "12 questions, all EASY and spread over all three years. Ten contain a square root. Quick marks, as long as the sign of the quadratic and the type of each bracket are right.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemrf-quadratic",
      name: "Square root of a linear or quadratic expression",
      intuition:
        "A square root needs its inside to be zero or positive. For an upward parabola that means outside the roots. For a downward one it means between them. Making the \\(x^2\\) term positive first removes the guesswork.",
      definition:
        "- \\(\\sqrt{g(x)}\\) needs \\(g(x)\\ge0\\).\n" +
        "- With \\(\\alpha<\\beta\\): \\((x-\\alpha)(x-\\beta)\\ge0\\) gives \\(x\\le\\alpha\\) or \\(x\\ge\\beta\\).\n" +
        "- \\((x-\\alpha)(x-\\beta)\\le0\\) gives \\(\\alpha\\le x\\le\\beta\\).\n" +
        "- Multiplying an inequality by \\(-1\\) reverses its sign.",
      formula: {
        label: "Outside the roots, or between them",
        latex:
          "(x-\\alpha)(x-\\beta)\\ge0:\\ (-\\infty,\\alpha]\\cup[\\beta,\\infty)\\qquad (x-\\alpha)(x-\\beta)\\le0:\\ [\\alpha,\\beta]",
      },
      authoredExample: {
        prompt: "Find the domain of \\(f(x)=\\sqrt{10+3x-x^2}\\).",
        steps: [
          "Need \\(10+3x-x^2\\ge0\\).",
          "Multiply by \\(-1\\) and reverse the sign: \\(x^2-3x-10\\le0\\).",
          "Factorise: \\((x-5)(x+2)\\le0\\), which holds between the roots.",
        ],
        answer: "\\([-2,5]\\)",
      },
      selfCheckExample: {
        prompt: "Find the domain of \\(f(x)=\\sqrt{x^2-9x+14}\\).",
        steps: ["\\((x-2)(x-7)\\ge0\\).", "The product is positive outside the roots."],
        answer: "\\((-\\infty,2]\\cup[7,\\infty)\\)",
      },
      practiceSet: [
        { prompt: "Domain of \\(\\sqrt{9-2x}\\)?", answer: "\\(\\left(-\\infty,\\tfrac92\\right]\\)" },
        { prompt: "Domain of \\(\\sqrt{x^2-25}\\)?", answer: "\\((-\\infty,-5]\\cup[5,\\infty)\\)" },
        { prompt: "Domain of \\(\\sqrt{36-x^2}\\)?", answer: "\\([-6,6]\\)" },
        { prompt: "Domain of \\(\\sqrt{x^2+4}\\)?", answer: "\\(\\mathbb{R}\\)" },
      ],
      pyqExampleId: "a1835073-fd0d-453c-ad3b-74cf012bc6f5",
      traps: [
        {
          title: "The options differ only in the brackets",
          body: "KEAM prints the same two numbers with different mixes of round and square brackets. A square root of 0 is allowed, so both ends are closed. An end is open only when it makes a denominator zero, or sits inside a logarithm.",
        },
        {
          title: "Do not solve with the minus sign still in front",
          body: "Reading \\(10+3x-x^2\\ge0\\) as \"outside the roots\" gives the exact opposite set. Test \\(x=0\\): the inside is 10, so 0 must be in the domain.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-combined",
      name: "Several conditions at once",
      intuition:
        "Each part of the formula sets its own condition, and \\(x\\) must pass all of them. Solve each one alone, mark them on one number line, and keep the overlap. This is the same whether the parts are added, multiplied or divided.",
      definition:
        "- Domain of \\(f+g\\), \\(f-g\\) and \\(fg\\): (domain of \\(f\\)) \\(\\cap\\) (domain of \\(g\\)).\n" +
        "- A denominator must not be 0. A logarithm needs its inside to be strictly positive.\n" +
        "- \\(\\sqrt{\\dfrac{x-a}{b-x}}\\) with \\(a<b\\): the domain is \\([a,b)\\). The top may be 0, the bottom may not.\n" +
        "- \\(a\\le|x|\\le b\\) with \\(a>0\\) means \\([-b,-a]\\cup[a,b]\\).",
      formula: {
        label: "Domain of a sum or product",
        latex: "D_{f+g}=D_{fg}=D_f\\cap D_g",
      },
      authoredExample: {
        prompt: "Find the domain of \\(f(x)=\\dfrac{\\log_e(x+3)}{x^2-x-2}\\).",
        steps: [
          "Logarithm: \\(x+3>0\\), so \\(x>-3\\).",
          "Denominator: \\((x-2)(x+1)\\ne0\\), so \\(x\\ne2\\) and \\(x\\ne-1\\).",
          "Both excluded points lie inside \\(x>-3\\), so both must be taken out.",
        ],
        answer: "\\((-3,\\infty)-\\{-1,2\\}\\)",
      },
      selfCheckExample: {
        prompt: "Find the domain of \\(f(x)=\\sqrt{\\dfrac{x-3}{8-x}}\\).",
        steps: [
          "The fraction is zero or positive when \\(3\\le x<8\\).",
          "\\(x=8\\) makes the denominator 0, so that end stays open.",
        ],
        answer: "\\([3,8)\\)",
      },
      practiceSet: [
        { prompt: "Domain of \\(\\sqrt{x-1}+\\sqrt{6-x}\\)?", answer: "\\([1,6]\\)" },
        { prompt: "Domain of \\(\\sqrt{|x|-2}\\)?", answer: "\\((-\\infty,-2]\\cup[2,\\infty)\\)" },
        { prompt: "Domain of \\(\\dfrac{x}{x^2+2x+5}\\)?", answer: "\\(\\mathbb{R}\\)", method: "\\((x+1)^2+4>0\\) always" },
        { prompt: "Domain of \\(\\sqrt{x-9}\\cdot\\sqrt{4-x}\\)?", answer: "The empty set: no \\(x\\) passes both conditions" },
      ],
      pyqExampleId: "c36e2451-08b8-48b1-aae2-fbc92ae28216",
      traps: [
        {
          title: "Exclude a point only if it was allowed",
          body: "If the logarithm already forces \\(x>6\\), then a denominator zero at \\(x=1\\) changes nothing. Find the overlap first, then remove points that are still inside it.",
        },
        {
          title: "Do not multiply the two roots together first",
          body: "\\(\\sqrt{x-9}\\,\\sqrt{x-4}\\) needs \\(x\\ge9\\). Writing it as one root, \\(\\sqrt{(x-9)(x-4)}\\), wrongly lets in \\(x\\le4\\).",
        },
      ],
    },
  ],
};
