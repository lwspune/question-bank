import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_RF_COMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Composite and Inverse Functions",
  title: "Composite and Inverse Functions",
  oneLineDefinition:
    "Feeding one function into another, where that is allowed, and undoing a function to get its inverse.",
  whyItMatters:
    "17 questions, the biggest page of the chapter, and ten of them are from 2026. They ask for a composite, its value or its domain, or for an inverse. Functions that undo themselves came up three times in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemrf-compose",
      name: "Composing two functions",
      visualizationSlug: "composition-machine",
      intuition:
        "\\((f\\circ g)(x)=f(g(x))\\): the function nearest \\(x\\) acts first. For a number, work it out in two small steps instead of building the full formula. When \\(f(g(x))\\) is given and you need \\(f\\) at a number, choose the \\(x\\) that makes \\(g(x)\\) equal to that number.",
      definition:
        "- \\((f\\circ g)(x)=f(g(x))\\): \\(g\\) first, then \\(f\\).\n" +
        "- In general \\(f\\circ g\\ne g\\circ f\\).\n" +
        "- **To find \\(f(k)\\) from \\(f(g(x))\\):** solve \\(g(x)=k\\), then put that \\(x\\) into the given expression.\n" +
        "- **For one coefficient** of \\(f(f(x))\\), collect only the terms that can produce that power.",
      formula: {
        label: "Composite function",
        latex: "(f\\circ g)(x)=f\\big(g(x)\\big)",
      },
      authoredExample: {
        prompt: "\\(g(x)=3x-2\\) and \\(f(g(x))=x^2-5x\\). Find \\(f(10)\\).",
        steps: [
          "Make the inside equal to 10: \\(3x-2=10\\), so \\(x=4\\).",
          "Then \\(f(10)=f(g(4))=4^2-5\\times4=-4\\).",
        ],
        answer: "\\(-4\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=x^2+6x\\) and \\(g(x)=e^x-3\\). Simplify \\((f\\circ g)(x)\\).",
        steps: [
          "\\((e^x-3)^2+6(e^x-3)=e^{2x}-6e^x+9+6e^x-18\\).",
          "The \\(e^x\\) terms cancel.",
        ],
        answer: "\\(e^{2x}-9\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=x-5\\), \\(g(x)=3x^2\\). Find \\((g\\circ f)(x)\\).", answer: "\\(3(x-5)^2\\)" },
        { prompt: "\\(f(x)=2x+1\\), \\(g(x)=x^2-3\\). Find \\((f\\circ g)(2)\\).", answer: "3" },
        { prompt: "\\(f(x)=2x+1\\), \\(g(x)=x^2-3\\). Find \\((g\\circ f)(2)\\).", answer: "22" },
        { prompt: "\\(f(x+3)=5x\\). Find \\(f(4)\\).", answer: "5" },
      ],
      pyqExampleId: "63450c22-4c52-4b5e-ae6b-18b0d08c083b",
      traps: [
        {
          title: "Putting the number in for x instead of for g(x)",
          body: "Given \\(f(g(x))\\), the value \\(f(10)\\) is not what you get from \\(x=10\\). It is \\(g(x)\\) that must equal 10.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-composite-domain",
      name: "Domain of a composite function",
      intuition:
        "The output of \\(g\\) becomes the input of \\(f\\), so \\(g(x)\\) must land inside the domain of \\(f\\). Write that as an inequality in \\(g(x)\\) and solve for \\(x\\).",
      definition:
        "- \\(x\\) must be in the domain of \\(g\\), **and** \\(g(x)\\) must be in the domain of \\(f\\).\n" +
        "- Outer \\(\\log\\): \\(g(x)>0\\).\n" +
        "- Outer \\(\\sin^{-1}\\) or \\(\\cos^{-1}\\): \\(-1\\le g(x)\\le1\\).\n" +
        "- Outer square root: \\(g(x)\\ge0\\).\n" +
        "- For a base \\(b>1\\): \\(-1\\le\\log_bx\\le1\\) means \\(\\dfrac1b\\le x\\le b\\).",
      formula: {
        label: "Domain of f after g",
        latex: "\\{\\,x\\in D_g:\\ g(x)\\in D_f\\,\\}",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\sin^{-1}x\\) and \\(g(x)=\\dfrac{x+1}{4}\\). Find the domain of \\(f\\circ g\\).",
        steps: [
          "\\(\\sin^{-1}\\) needs its input in \\([-1,1]\\): \\(-1\\le\\dfrac{x+1}{4}\\le1\\).",
          "Multiply by 4: \\(-4\\le x+1\\le4\\).",
          "Subtract 1: \\(-5\\le x\\le3\\).",
        ],
        answer: "\\([-5,3]\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=\\log_ex\\) and \\(g(x)=9-x^2\\). Find the domain of \\(f\\circ g\\).",
        steps: ["Need \\(9-x^2>0\\), so \\(x^2<9\\).", "The inequality is strict, so the ends are open."],
        answer: "\\((-3,3)\\)",
      },
      practiceSet: [
        { prompt: "Domain of \\(\\cos^{-1}(x+6)\\)?", answer: "\\([-7,-5]\\)" },
        { prompt: "Domain of \\(\\sin^{-1}(\\log_2x)\\)?", answer: "\\(\\left[\\tfrac12,2\\right]\\)" },
        { prompt: "Domain of \\(\\log_e(4-x)\\)?", answer: "\\((-\\infty,4)\\)" },
        { prompt: "Domain of \\(\\sin^{-1}(3x)\\)?", answer: "\\(\\left[-\\tfrac13,\\tfrac13\\right]\\)" },
      ],
      pyqExampleId: "df2fb062-efe3-4365-995b-3b3a70db410d",
      traps: [
        {
          title: "Use the condition of the outer function",
          body: "In \\(\\cos^{-1}(\\log x)\\), the condition \\(x>0\\) alone is not enough. The logarithm must also land between \\(-1\\) and 1, and that is what decides the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-find-inverse",
      name: "Finding an inverse function",
      visualizationSlug: "inverse-reflection-line",
      intuition:
        "Write \\(y=f(x)\\) and solve for \\(x\\). That undoes the steps in reverse order. When a square is involved, the given domain tells you which square root to keep.",
      definition:
        "- \\(y=f(x)\\) and \\(x=f^{-1}(y)\\) say the same thing.\n" +
        "- Domain of \\(f^{-1}\\) = range of \\(f\\). Range of \\(f^{-1}\\) = domain of \\(f\\).\n" +
        "- If \\(f(x)=(x+a)^2+b\\) for \\(x\\le-a\\), then \\(x+a\\) is negative or zero, so \\(f^{-1}(x)=-a-\\sqrt{x-b}\\).\n" +
        "- To find \\(f^{-1}(g(x))\\), get \\(f^{-1}\\) first, then put \\(g(x)\\) into it.",
      formula: {
        label: "Domain of the inverse",
        latex: "D_{f^{-1}}=\\text{range of }f",
      },
      authoredExample: {
        prompt: "\\(f(x)=x^2-6x+10\\) for \\(x\\le3\\). Find \\(f^{-1}(x)\\) and its domain.",
        steps: [
          "Complete the square: \\(y=(x-3)^2+1\\).",
          "For \\(x\\le3\\), \\((x-3)^2\\) takes every value from 0 up, so the range of \\(f\\) is \\([1,\\infty)\\).",
          "\\((x-3)^2=y-1\\), and \\(x-3\\le0\\), so \\(x-3=-\\sqrt{y-1}\\).",
        ],
        answer: "\\(f^{-1}(x)=3-\\sqrt{x-1}\\), with domain \\([1,\\infty)\\)",
      },
      selfCheckExample: {
        prompt: "Find the inverse of \\(f(x)=\\dfrac{2x}{x+5}\\), \\(x\\ne-5\\).",
        steps: ["\\(y(x+5)=2x\\), so \\(5y=x(2-y)\\).", "\\(x=\\dfrac{5y}{2-y}\\)."],
        answer: "\\(f^{-1}(x)=\\dfrac{5x}{2-x}\\), \\(x\\ne2\\)",
      },
      practiceSet: [
        { prompt: "Inverse of \\(4x-7\\)?", answer: "\\(\\dfrac{x+7}{4}\\)" },
        { prompt: "\\(f(x)=x-2\\), \\(g(x)=x^2\\). Find \\(f^{-1}(g(x))\\).", answer: "\\(x^2+2\\)" },
        { prompt: "Inverse of \\(x^2\\) on \\(x\\le0\\)?", answer: "\\(-\\sqrt x\\), \\(x\\ge0\\)" },
        {
          prompt: "Inverse of \\(5\\sin x\\) on \\(\\left[-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}\\right]\\)?",
          answer: "\\(\\sin^{-1}\\dfrac x5\\)",
        },
      ],
      pyqExampleId: "de3d3183-ab3a-431d-af87-26d936cd1732",
      traps: [
        {
          title: "Check the sign of the square root",
          body: "If the domain is to the left of the vertex, the inverse carries \\(-\\sqrt{\\ }\\). Test one point: for \\(f(x)=(x-3)^2+1\\) on \\(x\\le3\\), \\(f(2)=2\\), so \\(f^{-1}(2)\\) must be 2, not 4.",
        },
        {
          title: "Inverse is not reciprocal",
          body: "\\(f^{-1}(x)\\) undoes \\(f\\). It is not \\(\\dfrac{1}{f(x)}\\), which KEAM has printed among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-self-inverse",
      name: "Functions that undo themselves",
      intuition:
        "If \\(f(f(x))=x\\), then applying \\(f\\) twice does nothing. So any even number of uses gives back \\(x\\), and any odd number gives \\(f(x)\\). A huge power such as \\(f^{1000}\\) in the question is a sign to test this first.",
      definition:
        "- \\(f^2\\) means \\(f(f(x))\\) here, not \\((f(x))^2\\).\n" +
        "- \\(f(x)=\\dfrac{ax+b}{cx-a}\\), with \\(a^2+bc\\ne0\\), always satisfies \\(f(f(x))=x\\). The sign to look for: the two \\(a\\)'s are equal and opposite.\n" +
        "- A line \\(f(x)=mx+k\\) with \\(k\\ne0\\) is its own inverse only when \\(m=-1\\).",
      formula: {
        label: "Self-inverse pattern",
        latex: "f(x)=\\frac{ax+b}{cx-a}\\ \\Rightarrow\\ f(f(x))=x",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\dfrac{7x+4}{3x-7}\\), and \\(f^n\\) means \\(f\\) applied \\(n\\) times. Find \\(f^{51}(2)\\).",
        steps: [
          "The numbers 7 and \\(-7\\) match the pattern, so \\(f(f(x))=x\\).",
          "51 is odd, so 50 of the uses cancel in pairs and \\(f^{51}=f\\).",
          "\\(f(2)=\\dfrac{14+4}{6-7}=-18\\).",
        ],
        answer: "\\(-18\\)",
      },
      selfCheckExample: {
        prompt: "For which \\(p\\) is \\(f(x)=\\dfrac{5x+2}{x+p}\\) its own inverse?",
        steps: ["The pattern needs the bottom constant to be the negative of the top coefficient."],
        answer: "\\(p=-5\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=9-x\\). Find \\(f(f(4))\\).", answer: "4" },
        { prompt: "\\(f(x)=\\dfrac6x\\), \\(x\\ne0\\). Find \\(f\\) applied 7 times to 2.", answer: "3" },
        { prompt: "Is \\(\\dfrac{4x+1}{x-4}\\) its own inverse?", answer: "Yes" },
        { prompt: "Is \\(\\dfrac{4x+1}{x+4}\\) its own inverse?", answer: "No: the two 4s have the same sign" },
      ],
      pyqExampleId: "5f830918-096a-4fdd-bd57-03e5c3275e46",
      traps: [
        {
          title: "Odd number of uses",
          body: "The answer is the starting number only when \\(f\\) is applied an even number of times. For an odd number you still have one \\(f\\) left to work out.",
        },
      ],
    },
  ],
};
