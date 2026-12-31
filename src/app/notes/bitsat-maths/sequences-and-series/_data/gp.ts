import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_SQ_GP_NOTE: SubtopicNote = {
  subtopicName: "Geometric Progressions",
  title: "Geometric Progressions",
  oneLineDefinition:
    "Infinite sums and sequences that mix arithmetic and geometric patterns.",
  whyItMatters:
    "6 questions. Naming the terms well leaves a single quadratic or linear equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmsq-infinite",
      name: "Sum of an infinite GP",
      intuition:
        "If the ratio is smaller than \\(1\\) in size, the terms shrink so fast that their total is finite.",
      definition:
        "- \\(S_\\infty=\\dfrac{a}{1-r}\\) when \\(|r|<1\\).\n" +
        "- The squares form a GP with first term \\(a^2\\) and ratio \\(r^2\\).\n" +
        "- So \\(\\sum\\) of squares \\(=\\dfrac{a^2}{1-r^2}\\).\n" +
        "- Dividing that by \\(S_\\infty\\) gives \\(\\dfrac{a}{1+r}\\).",
      visualizationSlug: "jee-infinite-gp-sum",
      formula: {
        label: "Sum to infinity",
        latex: "S_\\infty=\\dfrac{a}{1-r},\\quad |r|<1",
      },
      authoredExample: {
        prompt: "A GP has sum \\(6\\), and the squares of its terms add to \\(12\\). Find \\(r\\).",
        steps: [
          "\\(\\dfrac{a}{1-r}=6\\) and \\(\\dfrac{a}{1+r}=2\\).",
          "\\(6-6r=2+2r\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      selfCheckExample: {
        prompt: "A GP with first term \\(2\\) has sum \\(4\\). Find \\(r\\).",
        steps: [
          "\\(\\dfrac{2}{1-r}=4\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      practiceSet: [
        { prompt: "\\(1+\\dfrac13+\\dfrac19+\\dots\\)?", answer: "\\(\\dfrac32\\)" },
        { prompt: "\\(8-4+2-\\dots\\)?", answer: "\\(\\dfrac{16}{3}\\)" },
        { prompt: "\\(1+\\dfrac14+\\dfrac1{16}+\\dots\\)?", answer: "\\(\\dfrac43\\)" },
        { prompt: "\\(0.777\\dots\\) as a fraction?", answer: "\\(\\dfrac79\\)" },
      ],
      pyqExampleId: "480ec62e-4717-486d-a386-7122927a221c",
      traps: [
        {
          title: "Ratio of the squares",
          body: "The squared series has ratio \\(r^2\\), so its denominator is \\(1-r^2\\).",
        },
        {
          title: "Ratio in place of term",
          body: "Finish by finding the term that is asked. The value of \\(r\\) is only a middle step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmsq-mixed",
      name: "Numbers in AP and GP together",
      intuition:
        "Each AP gives a linear link and each GP gives a product link. Substitute the linear one into the other.",
      definition:
        "- **AP** \\(x,y,z\\): \\(2y=x+z\\).\n" +
        "- **GP** \\(x,y,z\\): \\(y^2=xz\\).\n" +
        "- **HP** \\(x,y,z\\): \\(\\dfrac2y=\\dfrac1x+\\dfrac1z\\).\n" +
        "- Write every unknown in terms of one of them.\n" +
        "- Use the condition on size or sign to reject a root.",
      formula: {
        label: "Middle term tests",
        latex: "2y=x+z\\ \\text{(AP)},\\quad y^2=xz\\ \\text{(GP)}",
      },
      authoredExample: {
        prompt: "\\(4,a,b\\) are in AP and \\(b,c,8\\) are in GP, all positive, with \\(a+b+c=41\\). Find \\(c\\).",
        steps: [
          "\\(a=\\dfrac{4+b}{2}\\) and \\(b=\\dfrac{c^2}{8}\\).",
          "\\(3c^2+16c-624=0\\).",
        ],
        answer: "\\(c=12\\)",
      },
      selfCheckExample: {
        prompt: "Three numbers in AP add to \\(15\\). Adding \\(1,3,9\\) to them gives a GP. The common difference is positive. Find the numbers.",
        steps: [
          "Take \\(5-d,\\ 5,\\ 5+d\\).",
          "\\(64=(6-d)(14+d)\\) gives \\(d=2\\).",
        ],
        answer: "\\(3,5,7\\)",
      },
      practiceSet: [
        { prompt: "\\(2,x,14\\) in AP. \\(x\\)?", answer: "\\(8\\)" },
        { prompt: "\\(x,6,9\\) in GP. \\(x\\)?", answer: "\\(4\\)" },
        { prompt: "Positive GM of \\(4\\) and \\(9\\)?", answer: "\\(6\\)" },
        { prompt: "Three numbers in AP with sum \\(S\\). Middle one?", answer: "\\(\\dfrac S3\\)" },
      ],
      pyqExampleId: "12593c6c-fc34-4fb0-9c85-3be194fa3747",
      traps: [
        {
          title: "Which three are in which",
          body: "Read carefully which numbers form the AP and which form the GP. Swapping them changes both equations.",
        },
        {
          title: "Both roots kept",
          body: "A quadratic gives two values. The stated range or sign keeps only one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmsq-joined",
      name: "Sequences that share terms",
      intuition:
        "Where two progressions overlap, one term is both the end of one and the start of the other. Name it once.",
      definition:
        "- **AP term**: \\(a+(n-1)d\\).\n" +
        "- **GP term**: \\(ar^{\\,n-1}\\).\n" +
        "- In \\(2m+1\\) terms the middle one is term \\(m+1\\).\n" +
        "- The GP that starts at term \\(k\\) of the whole list has its own count from \\(1\\).\n" +
        "- When the first and last numbers are equal, use one letter for both.",
      formula: {
        label: "Position inside the second block",
        latex: "T_j=T_k\\cdot r^{\\,j-k}",
      },
      authoredExample: {
        prompt: "Seven terms: the first four are in AP with \\(d=3\\), the last four in GP with \\(r=2\\). The 2nd term equals the 6th. Find the 4th term.",
        steps: [
          "Let the first term be \\(a\\). Term 4 is \\(a+9\\).",
          "\\(a+3=4(a+9)\\) gives \\(a=-11\\).",
        ],
        answer: "\\(-2\\)",
      },
      selfCheckExample: {
        prompt: "Four numbers: the first three in GP, the last three in AP with \\(d=4\\), and the first equals the last. Find the last.",
        steps: [
          "Take \\(x,\\ x-8,\\ x-4,\\ x\\).",
          "\\((x-8)^2=x(x-4)\\).",
        ],
        answer: "\\(\\dfrac{16}{3}\\)",
      },
      practiceSet: [
        { prompt: "Middle position in \\(31\\) terms?", answer: "\\(16\\)th" },
        { prompt: "11th term of an AP with first term \\(a\\), \\(d=3\\)?", answer: "\\(a+30\\)" },
        { prompt: "5th term of a GP with first term \\(2\\), ratio \\(3\\)?", answer: "\\(162\\)" },
        { prompt: "\\(n\\)th term if the \\(k\\)th is \\(T\\) in a GP of ratio \\(r\\)?", answer: "\\(Tr^{\\,n-k}\\)" },
      ],
      pyqExampleId: "404e3977-f75e-40e6-993e-b02dcacf3e8f",
      traps: [
        {
          title: "Counting the block",
          body: "Term \\(k\\) of the second block is not term \\(k\\) of the whole list. Count again from the shared term.",
        },
        {
          title: "Which middle",
          body: "Each block has its own middle term, and the full sequence has another. Find the one asked.",
        },
        {
          title: "Other numbers asked",
          body: "Some questions ask for the two inner numbers. Do not stop at the end value.",
        },
      ],
    },
  ],
};
