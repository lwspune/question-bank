import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_SS_AP_NOTE: SubtopicNote = {
  subtopicName: "General Term and Arithmetic Progressions",
  title: "General Term and Arithmetic Progressions",
  oneLineDefinition:
    "Writing the nth term of a series from its pattern, and using the common difference with three terms in AP.",
  whyItMatters:
    "3 questions, 2 of them from 2023. Two of them turn on writing or changing three terms in the right way.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmss-nth",
      name: "The nth term from a pattern",
      intuition:
        "A series of fractions is two patterns at once. Read the numerators as one sequence and the denominators as another. Then join the two formulas.",
      definition:
        "- AP: \\(a_n=a+(n-1)d\\). Odd numbers: \\(2n-1\\). Even numbers: \\(2n\\).\n" +
        "- Powers that start at \\(x^0\\): \\(x^{n-1}\\). Powers that start at \\(x^1\\): \\(x^n\\).\n" +
        "- Always test with \\(n=1\\) and \\(n=2\\).\n" +
        "- From a sum: \\(a_n=S_n-S_{n-1}\\) for \\(n\\ge2\\).",
      formula: {
        label: "nth term of an AP",
        latex: "a_n=a+(n-1)d",
      },
      authoredExample: {
        prompt: "Find the \\(n\\)th term of \\(\\dfrac25+\\dfrac{4}{5^2}+\\dfrac{6}{5^3}+\\dots\\)",
        steps: [
          "Numerators: \\(2n\\).",
          "Denominators: \\(5^n\\), because the first is \\(5^1\\).",
        ],
        answer: "\\(\\dfrac{2n}{5^n}\\)",
      },
      selfCheckExample: {
        prompt: "\\(S_n=n^2+3n\\). Find the 5th term.",
        steps: [
          "\\(S_5=40\\) and \\(S_4=28\\).",
        ],
        answer: "12",
      },
      practiceSet: [
        { prompt: "10th term of \\(4,7,10,\\dots\\)?", answer: "31" },
        { prompt: "\\(n\\)th term of \\(3,9,27,\\dots\\)?", answer: "\\(3^n\\)" },
        { prompt: "\\(n\\)th term of \\(1,4,9,16,\\dots\\)?", answer: "\\(n^2\\)" },
        { prompt: "Which term of \\(5,9,13,\\dots\\) is 41?", answer: "10th" },
      ],
      pyqExampleId: "80a57fad-06f5-496c-b0ed-0a11cc6fa5a9",
      traps: [
        {
          title: "Where the power starts",
          body: "The first term is 1, so its denominator is \\(7^0\\). The \\(n\\)th power is \\(n-1\\). The option \\(\\dfrac{2n-1}{7^n}\\) gives \\(\\dfrac17\\) for the first term.",
        },
        {
          title: "One test is not enough",
          body: "For \\(n=1\\), \\(2n-1\\) and \\(n^2\\) both give 1. Test with \\(n=2\\) as well.",
        },
        {
          title: "2n + 1 starts at 3",
          body: "\\(2n+1\\) gives 3, 5, 7. It is the odd sequence without its first member.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmss-three",
      name: "Three terms in AP",
      intuition:
        "In an AP the middle term is the average of its neighbours. So if three numbers in AP have a known sum, the middle one is a third of it, and you know it before any algebra.",
      definition:
        "- \\(a,b,c\\) in AP: \\(2b=a+c\\).\n" +
        "- Take three terms as \\(a-d,\\ a,\\ a+d\\). Their sum is \\(3a\\).\n" +
        "- Adding the same number to all terms, or multiplying all by the same nonzero number, keeps an AP.\n" +
        "- Angles of a triangle in AP: the middle one is always \\(60^\\circ\\).",
      formula: {
        label: "Test for an AP",
        latex: "2b=a+c",
      },
      authoredExample: {
        prompt: "Three numbers in AP have sum 27 and product 648. Find them.",
        steps: [
          "\\(3a=27\\), so \\(a=9\\).",
          "\\(9(81-d^2)=648\\) gives \\(d^2=9\\).",
        ],
        answer: "6, 9, 12",
      },
      selfCheckExample: {
        prompt: "The angles of a triangle are in AP and the smallest is \\(36^\\circ\\). Find the largest.",
        steps: [
          "Middle angle \\(60^\\circ\\), so \\(d=24^\\circ\\).",
        ],
        answer: "\\(84^\\circ\\)",
      },
      practiceSet: [
        { prompt: "\\(4,x,18\\) in AP. \\(x\\)?", answer: "11" },
        { prompt: "\\(k,\\,2k+1,\\,4k-1\\) in AP. \\(k\\)?", answer: "3" },
        { prompt: "Mean of \\(x-d,\\ x,\\ x+d\\)?", answer: "\\(x\\)" },
        { prompt: "\\(a,b,c\\) in AP. Are \\(5a,5b,5c\\) in AP?", answer: "Yes" },
      ],
      pyqExampleId: "de792e49-0fa4-4fc4-aec5-0968b6029030",
      traps: [
        {
          title: "The question may need less",
          body: "The third angle is the middle one, which is \\(60^\\circ\\) for every such triangle. So its sine is \\(\\dfrac{\\sqrt3}{2}\\), whatever the other condition says.",
        },
        {
          title: "Add 1 to each term",
          body: "\\(p\\left(\\dfrac1q+\\dfrac1r\\right)+1=\\dfrac{pq+qr+rp}{qr}\\). All three terms now have the same numerator, and it can be divided out.",
        },
        {
          title: "Three in AP, not in GP",
          body: "After dividing, \\(\\dfrac1{qr},\\dfrac1{rp},\\dfrac1{pq}\\) are in AP. Multiply by \\(pqr\\), and it is \\(p,q,r\\) that are in AP.",
        },
      ],
    },
  ],
};
