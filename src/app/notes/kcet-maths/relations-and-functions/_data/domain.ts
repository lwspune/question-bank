import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_RF_DOMAIN_NOTE: SubtopicNote = {
  subtopicName: "Domain, Logarithm and Greatest Integer Function",
  title: "Domain, Logarithm and Greatest Integer Function",
  oneLineDefinition:
    "Finding where a function is defined, the shape of the logarithm graph, and working with the greatest integer function.",
  whyItMatters:
    "6 questions, with at least one in every year except 2023. Each domain is a short list of conditions that must all hold.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmrf-domain",
      name: "Domain from conditions",
      intuition:
        "A formula breaks down in three places: a zero denominator, a negative number under a square root, and a number that is not positive inside a logarithm. List each danger, then keep the \\(x\\) that avoid all of them.",
      definition:
        "- \\(\\sqrt{g}\\) needs \\(g\\ge0\\). \\(\\dfrac1{\\sqrt g}\\) needs \\(g>0\\).\n" +
        "- \\(\\log g\\) needs \\(g>0\\). \\(\\dfrac1{\\log g}\\) also needs \\(g\\ne1\\).\n" +
        "- \\((x-p)(x-q)>0\\) with \\(p<q\\): outside, \\(x<p\\) or \\(x>q\\).\n" +
        "- \\(\\dfrac{x-p}{q-x}\\ge0\\) with \\(p<q\\): between, \\(p\\le x<q\\).\n" +
        "- Removing one point splits an interval into a union of two.",
      visualizationSlug: "function-domain-range-graph",
      formula: {
        label: "Quotient under a root",
        latex: "\\dfrac{x-p}{q-x}\\ge0\\ \\Rightarrow\\ p\\le x<q\\quad(p<q)",
      },
      authoredExample: {
        prompt: "Find the domain of \\(\\dfrac{1}{\\log_{10}(5-x)}+\\sqrt{x-1}\\).",
        steps: [
          "\\(5-x>0\\) gives \\(x<5\\).",
          "\\(5-x\\ne1\\) gives \\(x\\ne4\\).",
          "\\(x-1\\ge0\\) gives \\(x\\ge1\\).",
        ],
        answer: "\\([1,4)\\cup(4,5)\\)",
      },
      selfCheckExample: {
        prompt: "Find the domain of \\(\\dfrac{1}{\\sqrt{(x-3)(8-x)}}\\).",
        steps: [
          "\\((x-3)(8-x)>0\\).",
          "The product is positive between the roots.",
        ],
        answer: "\\((3,8)\\)",
      },
      practiceSet: [
        { prompt: "Domain of \\(\\sqrt{x-6}\\)?", answer: "\\([6,\\infty)\\)" },
        { prompt: "Domain of \\(\\log(4-x)\\)?", answer: "\\((-\\infty,4)\\)" },
        { prompt: "Domain of \\(\\dfrac{1}{x^2-25}\\)?", answer: "\\(R-\\{-5,5\\}\\)" },
        { prompt: "Domain of \\(\\sqrt{9-x^2}\\)?", answer: "\\([-3,3]\\)" },
      ],
      pyqExampleId: "a1fcc9fd-bf7b-47fc-80d5-4c93ffdc43b0",
      traps: [
        {
          title: "Union, not intersection",
          body: "\\([-2,0)\\cup(0,1)\\) is the interval without 0. With \\(\\cap\\) the same two pieces have nothing in common, and KCET printed that version too.",
        },
        {
          title: "Root in a denominator",
          body: "\\(\\sqrt g\\) allows \\(g=0\\), but \\(\\dfrac{1}{\\sqrt g}\\) does not. That one point decides between a square and a round bracket.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmrf-log",
      name: "Graph of the logarithm",
      intuition:
        "\\(y=\\log_bx\\) asks: which power of \\(b\\) gives \\(x\\)? A power of a positive base is always positive, so \\(x\\) must be positive. The power itself can be any real number.",
      definition:
        "- Domain \\((0,\\infty)\\), range \\(R\\).\n" +
        "- \\(\\log_b1=0\\), so the graph always passes through \\((1,0)\\). It also passes through \\((b,1)\\).\n" +
        "- Base \\(b>1\\): increasing. Base between 0 and 1: decreasing.\n" +
        "- It is the mirror image of \\(y=b^x\\) in the line \\(y=x\\).",
      formula: {
        label: "Two points on every log graph",
        latex: "\\log_b1=0,\\qquad\\log_bb=1",
      },
      authoredExample: {
        prompt: "Is \\(y=\\log_{0.5}x\\) increasing or decreasing, and where does it cut the x-axis?",
        steps: [
          "The base is between 0 and 1.",
          "\\(\\log_{0.5}1=0\\).",
        ],
        answer: "Decreasing, and it cuts the x-axis at \\((1,0)\\)",
      },
      selfCheckExample: {
        prompt: "For which \\(x\\) is \\(\\log_3x\\) negative?",
        steps: [
          "\\(\\log_31=0\\) and the graph rises.",
        ],
        answer: "\\(0<x<1\\)",
      },
      practiceSet: [
        { prompt: "\\(\\log_7 7\\)?", answer: "1" },
        { prompt: "\\(\\log_2\\dfrac18\\)?", answer: "\\(-3\\)" },
        { prompt: "Range of \\(\\log_{10}x\\)?", answer: "\\(R\\)" },
        { prompt: "Does \\(\\log_4x\\) have a value at \\(x=0\\)?", answer: "No" },
      ],
      pyqExampleId: "168961ba-86ca-4523-883f-d51f57fd3919",
      traps: [
        {
          title: "Domain and range exchanged",
          body: "The domain is \\(R^+\\) and the range is \\(R\\). KCET printed both statements the wrong way round.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmrf-gif",
      name: "Greatest integer function",
      intuition:
        "\\([x]\\) is the integer you reach by going left from \\(x\\) until you stand on an integer. So one value of \\([x]\\) stands for a whole step of the staircase, not for one number.",
      definition:
        "- \\([x]=n\\) means \\(n\\le x<n+1\\).\n" +
        "- An equation in \\([x]\\): solve it for \\([x]\\) first, then turn each integer into an interval.\n" +
        "- \\([-x]=-[x]-1\\) when \\(x\\) is not an integer.\n" +
        "- For \\([\\text{number}]\\), get the decimal value first.",
      visualizationSlug: "greatest-integer-staircase",
      formula: {
        label: "One value, one step",
        latex: "[x]=n\\ \\Rightarrow\\ n\\le x<n+1",
      },
      authoredExample: {
        prompt: "Solve \\([x]^2-7[x]+12=0\\).",
        steps: [
          "\\(([x]-3)([x]-4)=0\\), so \\([x]=3\\) or 4.",
          "\\(3\\le x<4\\) or \\(4\\le x<5\\).",
        ],
        answer: "\\(x\\in[3,5)\\)",
      },
      selfCheckExample: {
        prompt: "Find \\([\\sqrt{20}]\\) and \\([-\\sqrt{20}]\\).",
        steps: [
          "\\(\\sqrt{20}\\approx4.47\\).",
        ],
        answer: "4 and \\(-5\\)",
      },
      practiceSet: [
        { prompt: "\\([-2.3]\\)?", answer: "\\(-3\\)" },
        { prompt: "\\([7.99]\\)?", answer: "7" },
        { prompt: "\\([e]\\)?", answer: "2" },
        { prompt: "\\([x]=-1\\). Range of \\(x\\)?", answer: "\\([-1,0)\\)" },
      ],
      pyqExampleId: "c73be002-335c-4926-9b81-cb2a895d20e9",
      traps: [
        {
          title: "The last step is included",
          body: "\\([x]=3\\) runs up to 4, not to 3. So \\([x]=2\\) or 3 together give \\([2,4)\\).",
        },
        {
          title: "Negative numbers go down",
          body: "\\(\\pi^2\\approx9.87\\), so \\([-\\pi^2]=-10\\) and not \\(-9\\). This changes \\(\\sin[-\\pi^2]x\\) into \\(-\\sin10x\\).",
        },
      ],
    },
  ],
};
