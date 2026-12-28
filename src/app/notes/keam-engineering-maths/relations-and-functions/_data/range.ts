import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_RF_RANGE_NOTE: SubtopicNote = {
  subtopicName: "Range of a Function",
  title: "Range of a Function",
  oneLineDefinition:
    "All the outputs a function really takes, found by starting from a part whose range you know and following the steps outward.",
  whyItMatters:
    "12 questions, five of them from 2025. Six use sin x or cos x, and three use the greatest integer function. Nearly all are EASY once you work from the inside out.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemrf-inside-out",
      name: "Working from the inside out",
      visualizationSlug: "function-domain-range-graph",
      intuition:
        "Start with the innermost piece whose range you already know: a square is at least 0, and so is a square root. Then apply the remaining steps to that interval one at a time. An increasing step keeps the ends in order. A decreasing step swaps them.",
      definition:
        "- \\((x+a)^2\\), \\(\\sqrt{\\ }\\) and \\(|\\ |\\) take every value in \\([0,\\infty)\\).\n" +
        "- Adding \\(k\\) shifts the interval. Multiplying by a negative number flips it.\n" +
        "- \\(\\sqrt{(x+a)^2}=|x+a|\\), so a perfect square under a root has range \\([0,\\infty)\\).\n" +
        "- \\(\\log\\) maps \\((0,\\infty)\\) onto all of \\(\\mathbb{R}\\).",
      authoredExample: {
        prompt: "Find the range of \\(f(x)=5-\\sqrt{x+2}\\).",
        steps: [
          "\\(\\sqrt{x+2}\\) takes every value in \\([0,\\infty)\\).",
          "Multiply by \\(-1\\): \\((-\\infty,0]\\).",
          "Add 5: \\((-\\infty,5]\\).",
        ],
        answer: "\\((-\\infty,5]\\)",
      },
      selfCheckExample: {
        prompt: "Find the range of \\(f(x)=3(x-4)^2-7\\).",
        steps: ["\\(3(x-4)^2\\) takes every value in \\([0,\\infty)\\).", "Subtract 7."],
        answer: "\\([-7,\\infty)\\)",
      },
      practiceSet: [
        { prompt: "Range of \\(-2(x-1)^2\\)?", answer: "\\((-\\infty,0]\\)" },
        { prompt: "Range of \\(\\sqrt{x^2-6x+9}\\)?", answer: "\\([0,\\infty)\\)", method: "It equals \\(|x-3|\\)" },
        { prompt: "Range of \\(|x|+3\\)?", answer: "\\([3,\\infty)\\)" },
        { prompt: "Range of \\(\\log_e(x^2)\\), \\(x\\ne0\\)?", answer: "\\(\\mathbb{R}\\)" },
      ],
      pyqExampleId: "2bfc8c8f-1965-4ca7-9592-02d857e63c61",
      traps: [
        {
          title: "The number under the root is not the range",
          body: "In \\(5-\\sqrt{x+2}\\) the 2 decides the domain and the 5 decides the range. KEAM has offered the domain interval as a wrong option.",
        },
        {
          title: "The log of a square can be negative",
          body: "\\(\\log(x^2)\\) is not \\([0,\\infty)\\). When \\(x^2\\) is below 1 its logarithm is negative, so every real number is reached.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-trig-range",
      name: "Ranges built on sin x and cos x",
      intuition:
        "\\(a\\sin x+b\\cos x\\) is a single wave of height \\(\\sqrt{a^2+b^2}\\), so it runs over a closed interval around 0. Add the constant, and then take the reciprocal or the power last.",
      definition:
        "- \\(k\\sin(\\ldots)\\) and \\(k\\cos(\\ldots)\\) range over \\([-|k|,|k|]\\), whatever linear expression is inside.\n" +
        "- \\(a\\sin x+b\\cos x+c\\) ranges over \\([c-\\sqrt{a^2+b^2},\\ c+\\sqrt{a^2+b^2}]\\).\n" +
        "- **Reciprocal:** if the denominator runs over \\([m,M]\\) with \\(m>0\\), then \\(\\dfrac{1}{\\text{denominator}}\\) runs over \\(\\left[\\dfrac1M,\\dfrac1m\\right]\\).\n" +
        "- **Power** \\(b^t\\): keeps the order when \\(b>1\\), swaps the ends when \\(0<b<1\\).",
      formula: {
        label: "Range of a sin x + b cos x + c",
        latex: "\\left[\\,c-\\sqrt{a^2+b^2},\\ c+\\sqrt{a^2+b^2}\\,\\right]",
      },
      authoredExample: {
        prompt: "Find the range of \\(f(x)=\\dfrac{12}{15+5\\sin x-12\\cos x}\\).",
        steps: [
          "\\(\\sqrt{5^2+12^2}=13\\), so \\(5\\sin x-12\\cos x\\) runs over \\([-13,13]\\).",
          "The denominator runs over \\([2,28]\\), which is always positive.",
          "Divide 12 by each end and swap them: \\(\\dfrac{12}{28}=\\dfrac37\\) and \\(\\dfrac{12}{2}=6\\).",
        ],
        answer: "\\(\\left[\\dfrac37,6\\right]\\)",
      },
      selfCheckExample: {
        prompt: "Find the range of \\(f(x)=\\left(\\dfrac12\\right)^{2-\\cos x}\\).",
        steps: [
          "\\(2-\\cos x\\) runs over \\([1,3]\\).",
          "The base is less than 1, so the ends swap: \\(\\left(\\tfrac12\\right)^3=\\tfrac18\\) and \\(\\left(\\tfrac12\\right)^1=\\tfrac12\\).",
        ],
        answer: "\\(\\left[\\dfrac18,\\dfrac12\\right]\\)",
      },
      practiceSet: [
        { prompt: "Range of \\(4\\sin(3x+1)\\)?", answer: "\\([-4,4]\\)" },
        { prompt: "Range of \\(8\\sin x+6\\cos x\\)?", answer: "\\([-10,10]\\)" },
        { prompt: "Range of \\(\\dfrac{1}{3+\\sin x}\\)?", answer: "\\(\\left[\\tfrac14,\\tfrac12\\right]\\)" },
        { prompt: "Range of \\(2^{\\sin x}\\)?", answer: "\\(\\left[\\tfrac12,2\\right]\\)" },
      ],
      pyqExampleId: "a716567c-b078-4c4b-9d85-c829a327b9d3",
      traps: [
        {
          title: "Do not add the two coefficients",
          body: "\\(\\sin x\\) and \\(\\cos x\\) are never both 1 at the same \\(x\\). The largest value of \\(5\\sin x-12\\cos x\\) is 13, not 17.",
        },
        {
          title: "Numbers inside the bracket do not change the range",
          body: "In \\(4\\sin(3x+1)\\), the 3 and the 1 squeeze and shift the wave sideways. Only the 4 sets its height.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-gif",
      name: "The greatest integer function",
      visualizationSlug: "greatest-integer-staircase",
      intuition:
        "\\([x]\\) is the whole number at or just to the left of \\(x\\) on the number line. For a negative number, left means more negative. The output is always an integer, so the range is a set of separate numbers and never an interval.",
      definition:
        "- \\([x]=n\\) when \\(n\\le x<n+1\\).\n" +
        "- \\([2.7]=2\\), \\([-2.7]=-3\\), \\([5]=5\\).\n" +
        "- For \\([kx]\\), multiply first and then take the greatest integer.\n" +
        "- For \\([g(x)]\\), find the range of \\(g\\), then list every integer that \\([\\ ]\\) can return, including the one at the top end if \\(g\\) reaches it.",
      formula: {
        label: "Greatest integer",
        latex: "[x]=n\\quad\\text{when}\\quad n\\le x<n+1",
      },
      authoredExample: {
        prompt: "Find the range of \\(f(x)=[2\\sin x]\\).",
        steps: [
          "\\(2\\sin x\\) takes every value in \\([-2,2]\\).",
          "From \\(-2\\) up to just below 2 the greatest integers are \\(-2,-1,0,1\\).",
          "\\(2\\sin x\\) does reach 2, at \\(x=\\dfrac{\\pi}{2}\\), and \\([2]=2\\).",
        ],
        answer: "\\(\\{-2,-1,0,1,2\\}\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=[3x]\\). Find the image of \\(\\{-1.5,\\ 0.9\\}\\).",
        steps: ["\\([-4.5]=-5\\).", "\\([2.7]=2\\)."],
        answer: "\\(\\{-5,2\\}\\)",
      },
      practiceSet: [
        { prompt: "\\([-0.2]\\)?", answer: "\\(-1\\)" },
        { prompt: "\\([-6]\\)?", answer: "\\(-6\\)" },
        { prompt: "\\([4x]\\) at \\(x=1.6\\)?", answer: "\\([6.4]=6\\)" },
        { prompt: "Range of \\([\\sin^2x]\\)?", answer: "\\(\\{0,1\\}\\)" },
      ],
      pyqExampleId: "67a9a3c8-8b49-4ddc-a656-0cc15588b6d4",
      traps: [
        {
          title: "Dropping the decimals goes wrong for negatives",
          body: "\\([-4.5]\\) is \\(-5\\), not \\(-4\\). The answer must be less than or equal to the number.",
        },
        {
          title: "Take the greatest integer last",
          body: "\\([3x]\\) is not \\(3[x]\\). At \\(x=0.9\\) the first is 2 and the second is 0.",
        },
      ],
    },
  ],
};
