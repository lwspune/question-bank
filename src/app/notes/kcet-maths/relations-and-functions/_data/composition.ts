import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_RF_COMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Composite and Inverse Functions",
  title: "Composite and Inverse Functions",
  oneLineDefinition:
    "Applying one function after another, finding a pair of functions from its composites, and reversing a function.",
  whyItMatters:
    "5 questions, 2 of them from 2023 and 2 from 2024. Work from the inside out and check the inner domain.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmrf-compose",
      name: "Composite functions",
      intuition:
        "\\((g\\circ f)(x)\\) is two machines in a row: \\(f\\) works first, and \\(g\\) takes its output. So the function written next to \\(x\\) is always the first to act.",
      definition:
        "- \\((g\\circ f)(x)=g(f(x))\\): replace every \\(x\\) in \\(g\\) by the whole of \\(f(x)\\), in brackets.\n" +
        "- The input must be in the domain of the inner function, or the composite has no value.\n" +
        "- \\(\\sqrt{x^2}=|x|\\) for every real \\(x\\), but \\((\\sqrt x)^2=x\\) only for \\(x\\ge0\\).\n" +
        "- To find which pair gives a composite, put each printed pair into the simpler of the two rules.",
      visualizationSlug: "composition-machine",
      formula: {
        label: "Inner function first",
        latex: "(g\\circ f)(x)=g\\big(f(x)\\big)",
      },
      authoredExample: {
        prompt: "\\(f(x)=2x^2+1\\) and \\(g(x)=\\dfrac{x}{x-4}\\). Find \\((g\\circ f)(x)\\).",
        steps: [
          "Put \\(2x^2+1\\) in place of \\(x\\) in \\(g\\).",
          "Denominator: \\(2x^2+1-4=2x^2-3\\).",
        ],
        answer: "\\(\\dfrac{2x^2+1}{2x^2-3}\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=x+3\\) and \\(g(x)=\\sqrt x\\) with \\(x\\ge0\\). Does \\((f\\circ g)(-1)\\) exist? Does \\((g\\circ f)(-1)\\)?",
        steps: [
          "\\(g(-1)\\) is not defined.",
          "\\(f(-1)=2\\) and \\(g(2)=\\sqrt2\\).",
        ],
        answer: "The first does not exist, the second is \\(\\sqrt2\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=3x\\), \\(g(x)=x-2\\). \\((g\\circ f)(4)\\)?", answer: "10" },
        { prompt: "Same functions: \\((f\\circ g)(4)\\)?", answer: "6" },
        { prompt: "\\(f(x)=x^2\\). \\((f\\circ f)(2)\\)?", answer: "16" },
        { prompt: "\\(f(x)=\\cos x\\), \\(g(x)=x^3\\). \\((g\\circ f)(x)\\)?", answer: "\\(\\cos^3x\\)" },
      ],
      pyqExampleId: "6af6c5a2-9496-492d-b659-c107613e0c6d",
      traps: [
        {
          title: "Inside first, even if the end looks fine",
          body: "\\((\\sqrt{-4})^2\\) looks like it should give a number. But \\(\\sqrt{-4}\\) is not real, so \\((f\\circ g)(-4)\\) does not exist.",
        },
        {
          title: "Sign of the middle term",
          body: "\\((3x^2-5)^2=9x^4-30x^2+25\\). Losing the middle term, or its sign, leads to another printed denominator.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmrf-inverse",
      name: "Inverse of a function",
      intuition:
        "The inverse undoes the function. On the graph, input and output change places, so every point \\((p,q)\\) moves to \\((q,p)\\). That is a reflection in the line \\(y=x\\).",
      definition:
        "- Write \\(y=f(x)\\), solve for \\(x\\), then exchange the letters.\n" +
        "- When a square root appears, the domain of \\(f\\) tells you its sign.\n" +
        "- Domain of \\(f^{-1}\\) = range of \\(f\\). Range of \\(f^{-1}\\) = domain of \\(f\\).\n" +
        "- If \\(f\\) is not one-one, \\(f^{-1}(k)\\) still means the set of all \\(x\\) with \\(f(x)=k\\).",
      visualizationSlug: "inverse-reflection-line",
      formula: {
        label: "Reflection in y = x",
        latex: "(p,q)\\in f\\ \\Rightarrow\\ (q,p)\\in f^{-1}",
      },
      authoredExample: {
        prompt: "\\(f(x)=(x+2)^2\\) for \\(x\\ge-2\\). Find \\(f^{-1}(x)\\).",
        steps: [
          "\\(y=(x+2)^2\\) gives \\(x+2=\\pm\\sqrt y\\).",
          "\\(x\\ge-2\\), so \\(x+2=\\sqrt y\\).",
        ],
        answer: "\\(\\sqrt x-2\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=\\sin x\\) on \\(R\\). Find the set \\(f^{-1}(1)\\).",
        steps: [
          "\\(\\sin x=1\\) at \\(\\dfrac\\pi2\\), and again after every \\(2\\pi\\).",
        ],
        answer: "\\(\\left\\{2n\\pi+\\dfrac\\pi2:n\\in Z\\right\\}\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=5x-2\\). \\(f^{-1}(x)\\)?", answer: "\\(\\dfrac{x+2}{5}\\)" },
        { prompt: "\\(f(x)=x^3\\). \\(f^{-1}(27)\\)?", answer: "3" },
        { prompt: "\\(f(4)=9\\) and \\(f\\) is one-one. \\(f^{-1}(9)\\)?", answer: "4" },
        { prompt: "\\(f(x)=e^x\\). \\(f^{-1}(x)\\)?", answer: "\\(\\log_ex\\)" },
      ],
      pyqExampleId: "069f8669-bf6a-4bab-9dc7-1dcaf718e098",
      traps: [
        {
          title: "Which root?",
          body: "For \\(x\\ge1\\) the bracket \\(x-1\\) is not negative, so take \\(+\\sqrt y\\). The option \\(-\\sqrt x+1\\) belongs to the other half of the parabola.",
        },
        {
          title: "The constant moves outside",
          body: "Undo the last step first. \\((x-1)^2\\) becomes \\(\\sqrt x+1\\), not \\(\\sqrt{x-1}\\).",
        },
      ],
    },
  ],
};
