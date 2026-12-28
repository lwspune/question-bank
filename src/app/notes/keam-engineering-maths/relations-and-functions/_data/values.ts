import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_RF_VALUES_NOTE: SubtopicNote = {
  subtopicName: "Function Values and Kinds of Functions",
  title: "Function Values and Kinds of Functions",
  oneLineDefinition:
    "Putting values into a function correctly, using a rule that f obeys, and naming a function as one-one, even, odd or periodic.",
  whyItMatters:
    "13 questions across all three years. Most are one or two lines: substitute, use a log or index law, or replace x by 1 − x. The others ask for the number of mappings, whether a function is one-one or even, or its period.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemrf-evaluate",
      name: "Finding values and pre-images",
      intuition:
        "\\(f(\\text{anything})\\) means: put that anything wherever \\(x\\) stands. Going backwards, the pre-images of a number are all the inputs that give it, so you solve an equation. In a piecewise function, an answer counts only if it lies in the piece you used.",
      definition:
        "- **Value:** replace every \\(x\\) by the input, in brackets.\n" +
        "- **Pre-image:** \\(f^{-1}(k)\\) is the set of all \\(x\\) with \\(f(x)=k\\). It exists as a set even when \\(f\\) has no inverse function.\n" +
        "- **Piecewise:** solve in each piece, then keep only roots inside that piece.\n" +
        "- **Laws to have ready:** \\(a^{mn}=(a^m)^n\\), \\(\\log m+\\log n=\\log mn\\), and \\(\\dfrac{1}{\\log_a b}=\\log_b a\\).",
      formula: {
        label: "Flipping a logarithm",
        latex: "\\frac{1}{\\log_a b}=\\log_b a",
      },
      authoredExample: {
        prompt:
          "\\(f(x)=x+4\\) for \\(x<1\\), and \\(f(x)=x^2-2\\) for \\(x\\ge1\\). Find every \\(x\\) with \\(f(x)=7\\).",
        steps: [
          "First piece: \\(x+4=7\\) gives \\(x=3\\). This is not less than 1, so reject it.",
          "Second piece: \\(x^2-2=7\\) gives \\(x=3\\) or \\(x=-3\\). Only \\(x=3\\) is at least 1.",
        ],
        answer: "\\(x=3\\), from the second piece",
      },
      selfCheckExample: {
        prompt: "Find \\(x\\) if \\(\\dfrac{1}{\\log_3 x}+\\dfrac{1}{\\log_7 x}=2\\) and \\(x>1\\).",
        steps: [
          "Flip each term: \\(\\log_x3+\\log_x7=\\log_x21\\).",
          "\\(\\log_x21=2\\) means \\(x^2=21\\).",
        ],
        answer: "\\(x=\\sqrt{21}\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=x^2-4x\\). Find the pre-images of 12.", answer: "\\(\\{-2,6\\}\\)" },
        { prompt: "\\(f(x)=a^{2x}\\) and \\(a^3=5\\). Find \\(f(3)\\).", answer: "25" },
        { prompt: "\\(f(x)=\\dfrac{1}{x+1}\\). Find \\(f\\left(\\dfrac1a\\right)\\).", answer: "\\(\\dfrac{a}{a+1}\\)" },
        { prompt: "\\(f(x)=\\log_e(2x)\\). Write \\(f(x)+f(x^2)\\) as one logarithm.", answer: "\\(\\log_e(4x^3)\\)" },
      ],
      pyqExampleId: "4207e342-6716-4f4e-94d9-e6b03373ee41",
      traps: [
        {
          title: "A constant inside each log gets multiplied each time",
          body: "\\(f(x)=\\log(kx)\\) gives \\(f(x^2)=\\log(kx^2)\\), not \\(\\log(k^2x^2)\\). Only \\(x\\) is replaced. Adding three such terms gives \\(k^3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-equations",
      name: "When f obeys a rule",
      intuition:
        "Some questions hide the formula and give a rule such as \\(f(x+y)=f(x)+f(y)\\), or one linking \\(f(x)\\) and \\(f(1-x)\\). Put in well-chosen values. If \\(x\\) and \\(1-x\\) both appear, swapping them gives a second equation, and you solve the pair like simultaneous equations.",
      definition:
        "- \\(f(x+y)=f(x)+f(y)\\): \\(f(0)=0\\), and \\(f(n)=n\\,f(1)\\) for whole numbers \\(n\\).\n" +
        "- \\(p\\,f(x)+q\\,f(1-x)=g(x)\\): replace \\(x\\) by \\(1-x\\) to get \\(p\\,f(1-x)+q\\,f(x)=g(1-x)\\), then eliminate \\(f(1-x)\\).\n" +
        "- \\(f(x)=\\dfrac{a^x}{a^x+\\sqrt a}\\) always satisfies \\(f(x)+f(1-x)=1\\).",
      formula: {
        label: "Solving a pair with f(x) and f(1 − x)",
        latex: "f(x)=\\frac{p\\,g(x)-q\\,g(1-x)}{p^2-q^2}",
      },
      authoredExample: {
        prompt: "\\(2f(x)+f(1-x)=3x\\) for all real \\(x\\). Find \\(f(x)\\).",
        steps: [
          "Replace \\(x\\) by \\(1-x\\): \\(2f(1-x)+f(x)=3-3x\\).",
          "Double the given equation: \\(4f(x)+2f(1-x)=6x\\).",
          "Subtract: \\(3f(x)=6x-(3-3x)=9x-3\\).",
        ],
        answer: "\\(f(x)=3x-1\\)",
      },
      selfCheckExample: {
        prompt:
          "\\(f(x)=\\dfrac{9^x}{9^x+3}\\). Find \\(f\\left(\\tfrac15\\right)+f\\left(\\tfrac45\\right)\\).",
        steps: ["\\(\\sqrt9=3\\) and \\(\\tfrac15+\\tfrac45=1\\), so the pair has the form \\(f(x)+f(1-x)\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "\\(f(x+y)=f(x)+f(y)\\) and \\(f(1)=4\\). Find \\(f(5)\\).", answer: "20" },
        { prompt: "\\(f(x+y)=f(x)+f(y)\\) for all real \\(x,y\\). Find \\(f(0)\\).", answer: "0" },
        { prompt: "\\(f(x)+f(1-x)=1\\) for all \\(x\\). Find \\(f\\left(\\tfrac12\\right)\\).", answer: "\\(\\tfrac12\\)" },
        { prompt: "\\(g(x)=2x+5\\). Write \\(g(1-x)\\).", answer: "\\(7-2x\\)" },
      ],
      pyqExampleId: "895e553f-d21f-4316-ac34-229ead634967",
      traps: [
        {
          title: "Change the right side too",
          body: "When \\(x\\) becomes \\(1-x\\), the right side changes as well: \\(x+5\\) becomes \\(6-x\\). Leaving it as it was gives a neat but wrong function.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-kinds",
      name: "One-one, even, odd and periodic functions",
      intuition:
        "One-one means no two inputs share an output, so the second set needs at least as many elements as the first. Even and odd are decided by one step: find \\(f(-x)\\) and compare. The period is the smallest shift that brings the graph back onto itself.",
      definition:
        "- From a set of \\(m\\) elements to a set of \\(n\\) elements there are \\(n^m\\) mappings. A one-one function exists only when \\(m\\le n\\).\n" +
        "- **Even:** \\(f(-x)=f(x)\\). **Odd:** \\(f(-x)=-f(x)\\).\n" +
        "- odd × odd = even, even × even = even, odd × even = odd.\n" +
        "- **Period:** the smallest \\(T>0\\) with \\(f(x+T)=f(x)\\) for all \\(x\\). \\(|\\sin x|\\) and \\(|\\cos x|\\) each have period \\(\\pi\\).",
      formula: {
        label: "Mappings from m elements to n elements",
        latex: "n^m",
      },
      authoredExample: {
        prompt: "Find the period of \\(f(x)=\\sin^4x+\\cos^4x\\).",
        steps: [
          "Shift by \\(\\dfrac{\\pi}{2}\\): \\(\\sin\\) becomes \\(\\cos\\), and \\(\\cos\\) becomes \\(-\\sin\\). The fourth powers just swap, so \\(\\dfrac{\\pi}{2}\\) works.",
          "Check that nothing smaller works: \\(f(x)=1-2\\sin^2x\\cos^2x=1-\\tfrac12\\sin^22x=\\tfrac34+\\tfrac14\\cos4x\\).",
          "\\(\\cos4x\\) has period \\(\\dfrac{2\\pi}{4}\\).",
        ],
        answer: "\\(\\dfrac{\\pi}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(f(x)=x^3\\cos x\\) even, odd or neither?",
        steps: ["\\(f(-x)=(-x)^3\\cos(-x)=-x^3\\cos x=-f(x)\\)."],
        answer: "Odd",
      },
      practiceSet: [
        { prompt: "How many mappings are there from a set of 2 elements to a set of 5 elements?", answer: "\\(5^2=25\\)" },
        { prompt: "Can a function from a set of 4 elements to a set of 3 elements be one-one?", answer: "No" },
        { prompt: "Is \\(x\\sin x\\) even or odd?", answer: "Even" },
        { prompt: "Find the period of \\(|\\sin x|\\).", answer: "\\(\\pi\\)" },
      ],
      pyqExampleId: "fafe12f1-46f0-4e38-a177-c496c64bf3cc",
      traps: [
        {
          title: "Which number is the power",
          body: "The first set gives the power. Each of its \\(m\\) elements chooses one of \\(n\\) images, so the count is \\(n^m\\), not \\(m^n\\).",
        },
        {
          title: "A period of each term may not be the smallest",
          body: "Two terms can swap places before each one repeats. After finding a common period, test half of it as well.",
        },
      ],
    },
  ],
};
