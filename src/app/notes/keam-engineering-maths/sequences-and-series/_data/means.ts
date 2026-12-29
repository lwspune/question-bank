import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_SS_MEANS_NOTE: SubtopicNote = {
  subtopicName: "Arithmetic and Geometric Means",
  title: "Arithmetic and Geometric Means",
  oneLineDefinition:
    "Inserting geometric means, linking the two means of two numbers, and finding least values.",
  whyItMatters:
    "16 questions, 12 of them EASY. The sum and the product of two numbers are all you need.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemss-insert",
      name: "Inserting geometric means",
      intuition:
        "Means placed between two numbers make one GP with them. So \\(k\\) means give \\(k+2\\) terms, and the last number is \\(k+1\\) steps from the first.",
      definition:
        "- \\(k\\) geometric means between \\(a\\) and \\(b\\): \\(r^{k+1}=\\dfrac ba\\).\n" +
        "- One mean: \\(\\sqrt{ab}\\) (for positive numbers).\n" +
        "- The means are \\(ar,\\ ar^2,\\dots,ar^k\\).",
      formula: {
        label: "Ratio for k means",
        latex: "r=\\left(\\dfrac ba\\right)^{\\dfrac{1}{k+1}}",
      },
      authoredExample: {
        prompt: "\\(g_1\\) and \\(g_2\\) are two geometric means between 3 and 24. Find \\(g_1^2+g_2^2\\).",
        steps: [
          "\\(r^3=8\\), so \\(r=2\\).",
          "\\(g_1=6\\) and \\(g_2=12\\).",
        ],
        answer: "180",
      },
      selfCheckExample: {
        prompt: "Insert three positive geometric means between 5 and 80.",
        steps: [
          "\\(r^4=16\\), so \\(r=2\\).",
        ],
        answer: "10, 20, 40",
      },
      practiceSet: [
        { prompt: "GM of 4 and 25?", answer: "10" },
        { prompt: "4 means between \\(a\\) and \\(b\\). \\(\\dfrac ba\\)?", answer: "\\(r^5\\)" },
        { prompt: "Two means between 1 and 1000?", answer: "10 and 100" },
        { prompt: "Product of the two GMs between \\(a\\) and \\(b\\)?", answer: "\\(ab\\)" },
      ],
      pyqExampleId: "538b2a7e-2a98-4b0c-9739-5cb3acf96c97",
      traps: [
        {
          title: "Steps, not means",
          body: "Three means need the fourth root, because there are four steps. KEAM printed the cube root beside it.",
        },
        {
          title: "Cube first",
          body: "When only \\(g_1^3\\) and \\(g_2^3\\) are needed, use \\(r^3\\) directly. You do not have to find \\(r\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemss-two",
      name: "AM and GM of two numbers",
      intuition:
        "The arithmetic mean gives the sum of the two numbers, and the geometric mean gives their product. From these you can find any symmetric expression, or the numbers themselves.",
      definition:
        "- \\(A=\\dfrac{a+b}{2}\\) and \\(G=\\sqrt{ab}\\), so \\(a+b=2A\\) and \\(ab=G^2\\).\n" +
        "- \\(a^2+b^2=4A^2-2G^2\\).\n" +
        "- The numbers are the roots of \\(t^2-2At+G^2=0\\).\n" +
        "- \\(A=G\\) only when \\(a=b\\).",
      formula: {
        label: "From the means",
        latex: "a^2+b^2=4A^2-2G^2",
      },
      authoredExample: {
        prompt: "Two positive numbers have AM 17 and GM 8. Find them.",
        steps: [
          "\\(a+b=34\\) and \\(ab=64\\).",
          "\\(t^2-34t+64=0\\): \\((t-2)(t-32)=0\\).",
        ],
        answer: "2 and 32",
      },
      selfCheckExample: {
        prompt: "\\(A:G=3:2\\) for two positive numbers. Find \\((a^2+b^2):ab\\).",
        steps: [
          "\\(a+b=6k\\) and \\(ab=4k^2\\).",
          "\\(36k^2-8k^2=28k^2\\).",
        ],
        answer: "\\(7:1\\)",
      },
      practiceSet: [
        { prompt: "AM of 3 and 27?", answer: "15" },
        { prompt: "GM of 3 and 27?", answer: "9" },
        { prompt: "Roots of \\(x^2-20x+49=0\\): their GM?", answer: "7" },
        { prompt: "\\(a=4\\), AM of \\(a\\) and \\(c\\) is 10. GM?", answer: "8" },
      ],
      pyqExampleId: "3837d0ca-f66a-4d10-8f5e-2e131b2badb3",
      traps: [
        {
          title: "Square the GM",
          body: "The product is \\(G^2\\), not \\(G\\). With \\(G=6\\) the product of the roots is 36, and then the leading coefficient must be used as well.",
        },
        {
          title: "Sum is twice the AM",
          body: "\\(x+y=2a\\). Using \\(a\\) for the sum gives \\(a^2-2b^2\\), which KEAM printed as an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemss-least",
      name: "AM and GM inequality for least values",
      intuition:
        "For positive numbers the AM is never less than the GM. If the product is fixed, the sum is smallest when all the numbers are equal.",
      definition:
        "- \\(\\dfrac{a_1+\\dots+a_n}{n }\\ge(a_1\\cdots a_n)^{1/n}\\) for positive numbers.\n" +
        "- Equality only when all are equal.\n" +
        "- \\(x+\\dfrac1x\\ge2\\) for \\(x>0\\).\n" +
        "- Apply it to the quantities in the product, even if they are sums such as \\(a+b\\).",
      visualizationSlug: "am-gm-hm-means",
      formula: {
        label: "AM and GM",
        latex: "\\dfrac{a+b+c}{3}\\ge\\sqrt[3]{abc}",
      },
      authoredExample: {
        prompt: "\\(x>0\\). Find the least value of \\(4x+\\dfrac{9}{x}\\).",
        steps: [
          "\\(4x+\\dfrac9x\\ge2\\sqrt{36}\\).",
          "Equality when \\(4x=\\dfrac9x\\), so \\(x=\\dfrac32\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "\\(a,b,c>0\\) and \\(abc=64\\). Find the least value of \\(a+b+c\\).",
        steps: [
          "\\(a+b+c\\ge3\\sqrt[3]{64}\\).",
        ],
        answer: "12",
      },
      practiceSet: [
        { prompt: "Least value of \\(x+\\dfrac{25}{x}\\) for \\(x>0\\)?", answer: "10" },
        { prompt: "\\(xy=9\\), both positive. Least \\(x+y\\)?", answer: "6" },
        { prompt: "\\(x+y=10\\), both positive. Greatest \\(xy\\)?", answer: "25" },
        { prompt: "Least value of \\(\\left(a+\\dfrac1a\\right)^3\\) for \\(a>0\\)?", answer: "8" },
      ],
      pyqExampleId: "fcb13d75-3f09-4ca3-b6f6-a0ab79c9f5ff",
      traps: [
        {
          title: "Positive numbers only",
          body: "\\(x+\\dfrac1x\\) is at most \\(-2\\) when \\(x<0\\). The question must say positive before you use the inequality.",
        },
        {
          title: "Check that equality is possible",
          body: "The bound is the least value only if all the numbers can be equal together. For \\(x=y=1\\) both brackets are 2, so 4 is really reached.",
        },
      ],
    },
  ],
};
