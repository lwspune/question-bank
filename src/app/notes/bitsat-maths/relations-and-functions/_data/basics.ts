import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_RF_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Relations, Domain, Range and Special Functions",
  title: "Relations, Domain, Range and Special Functions",
  oneLineDefinition:
    "Testing a relation, finding where a function is defined and handling brackets and modulus.",
  whyItMatters:
    "4 questions, 3 of them EASY. Definitions applied line by line are enough here.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmrf-relation",
      name: "Types of relation",
      intuition:
        "Three tests describe a relation. If it passes all three, it sorts the set into separate classes.",
      definition:
        "- **Reflexive**: \\((a,a)\\) is in \\(R\\) for every \\(a\\).\n" +
        "- **Symmetric**: \\((a,b)\\) in \\(R\\) gives \\((b,a)\\) in \\(R\\).\n" +
        "- **Transitive**: \\((a,b)\\) and \\((b,c)\\) give \\((a,c)\\).\n" +
        "- **Equivalence**: all three together.\n" +
        "- One counterexample is enough to reject a property.",
      visualizationSlug: "sets-relation-digraph",
      formula: {
        label: "Equivalence relation",
        latex: "\\text{reflexive}+\\text{symmetric}+\\text{transitive}",
      },
      authoredExample: {
        prompt: "On the natural numbers, \\(aRb\\) means \\(a\\le b\\). Which properties hold?",
        steps: [
          "\\(a\\le a\\) is true.",
          "\\(1\\le2\\) but not \\(2\\le1\\).",
          "\\(a\\le b\\le c\\) gives \\(a\\le c\\).",
        ],
        answer: "Reflexive and transitive, not symmetric",
      },
      selfCheckExample: {
        prompt: "On the integers, \\(aRb\\) means \\(|a-b|\\le1\\). Is it transitive?",
        steps: [
          "\\(1R2\\) and \\(2R3\\), but \\(|1-3|=2\\).",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Is \"is parallel to or equal to\" symmetric on lines?", answer: "Yes" },
        { prompt: "Is \\(a<b\\) reflexive?", answer: "No" },
        { prompt: "Is \"\\(a\\) divides \\(b\\)\" symmetric on \\(N\\)?", answer: "No" },
        { prompt: "Is \\(a=b\\) an equivalence relation?", answer: "Yes" },
      ],
      pyqExampleId: "0ed6c0e2-67a7-430d-8352-de5a45d74c25",
      traps: [
        {
          title: "Testing one pair only",
          body: "A property must hold for every element. One working example proves nothing.",
        },
        {
          title: "Stopping early",
          body: "An option may name only one property. Check all three before you choose it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmrf-domain",
      name: "Domain and equations with logs",
      intuition:
        "Each part of an expression sets its own condition. The domain is where all of them hold.",
      definition:
        "- \\(\\sqrt{g}\\) needs \\(g\\ge0\\).\n" +
        "- \\(\\log g\\) needs \\(g>0\\).\n" +
        "- A denominator must not be \\(0\\).\n" +
        "- Take the **common part** of all conditions.\n" +
        "- In \\(\\sqrt{g}=h\\), also need \\(h\\ge0\\).\n" +
        "- \\(|x|=c>0\\) gives two values of \\(x\\).",
      visualizationSlug: "function-domain-range-graph",
      formula: {
        label: "Domain of a sum",
        latex: "D_{f+g}=D_f\\cap D_g",
      },
      authoredExample: {
        prompt: "Find the domain of \\(\\sqrt{x-2}+\\log(5-x)\\).",
        steps: [
          "\\(x\\ge2\\) and \\(x<5\\).",
        ],
        answer: "\\([2,5)\\)",
      },
      selfCheckExample: {
        prompt: "How many real \\(x\\) satisfy \\(\\sqrt{2+\\log_2|x|}=\\log_2|x|\\)?",
        steps: [
          "\\(t=\\log_2|x|\\ge0\\) and \\(t^2-t-2=0\\).",
          "Only \\(t=2\\) works, so \\(|x|=4\\).",
        ],
        answer: "\\(2\\)",
      },
      practiceSet: [
        { prompt: "Domain of \\(\\sqrt{9-x^2}\\)?", answer: "\\([-3,3]\\)" },
        { prompt: "Domain of \\(\\log(x+3)\\)?", answer: "\\((-3,\\infty)\\)" },
        { prompt: "Domain of \\(\\dfrac{1}{\\sqrt{x}}\\)?", answer: "\\((0,\\infty)\\)" },
        { prompt: "Solutions of \\(|x|=8\\)?", answer: "Two" },
      ],
      pyqExampleId: "46c9a733-3664-42d8-91ba-e4d27c12d0c2",
      traps: [
        {
          title: "Open and closed ends",
          body: "A square root allows its end point. A logarithm never allows zero inside.",
        },
        {
          title: "Union in place of overlap",
          body: "All conditions must hold together, so take the intersection.",
        },
        {
          title: "Extra root of the square",
          body: "After squaring, reject any value that makes the other side negative.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmrf-special",
      name: "Greatest integer and modulus",
      intuition:
        "The greatest integer function moves down to the integer on the left. The modulus removes the sign.",
      definition:
        "- \\([x]\\) is the largest integer not above \\(x\\).\n" +
        "- For negative numbers it moves away from zero: \\([-2.3]=-3\\).\n" +
        "- \\(|x|\\) is the distance from \\(0\\).\n" +
        "- Work from the **inside** of a composite outwards.",
      visualizationSlug: "greatest-integer-staircase",
      formula: {
        label: "Floor property",
        latex: "[x]\\le x<[x]+1",
      },
      authoredExample: {
        prompt: "Evaluate \\([2.7]+\\big|[-2.3]\\big|\\).",
        steps: [
          "\\([2.7]=2\\) and \\([-2.3]=-3\\).",
        ],
        answer: "\\(5\\)",
      },
      selfCheckExample: {
        prompt: "With \\(f(x)=[x]\\) and \\(g(x)=|x|\\), find \\(g(f(-0.5))-f(g(-0.5))\\).",
        steps: [
          "\\(g(-1)=1\\) and \\(f(0.5)=0\\).",
        ],
        answer: "\\(1\\)",
      },
      practiceSet: [
        { prompt: "\\([-0.2]\\)?", answer: "\\(-1\\)" },
        { prompt: "\\([5]\\)?", answer: "\\(5\\)" },
        { prompt: "\\([\\sqrt{10}]\\)?", answer: "\\(3\\)" },
        { prompt: "\\(\\big|[-4.5]\\big|\\)?", answer: "\\(5\\)" },
      ],
      pyqExampleId: "97f6daf4-db04-4a33-afc9-aa5ea844de74",
      traps: [
        {
          title: "Cutting off decimals",
          body: "For a negative number, dropping the decimal part gives the wrong integer. Go to the left.",
        },
        {
          title: "Order of the functions",
          body: "\\(f(g(x))\\) and \\(g(f(x))\\) usually differ. Keep the order.",
        },
      ],
    },
  ],
};
