import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_SS_PRODUCTS_NOTE: SubtopicNote = {
  subtopicName: "Products of Terms and the GP Condition",
  title: "Products of Terms and the GP Condition",
  oneLineDefinition:
    "Using the middle term for a product, and the rule that its square is the product of its neighbours.",
  whyItMatters:
    "17 questions, 9 of them in 2025. The middle term does most of the work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemss-middle",
      name: "Product of the first few terms",
      intuition:
        "Terms at equal distances from the middle multiply to the square of the middle term. So the product of an odd number of terms is a pure power of the middle one.",
      definition:
        "- Three terms: product \\(=T_2^3\\). Five terms: product \\(=T_3^5\\).\n" +
        "- Four terms: product \\(=(T_2T_3)^2\\).\n" +
        "- For unknown terms choose \\(\\dfrac ar,\\ a,\\ ar\\).\n" +
        "- Dividing the product of 4 terms by the product of 3 gives \\(T_4\\).",
      formula: {
        label: "Odd number of terms",
        latex: "T_1T_2T_3=T_2^3,\\qquad T_1T_2\\cdots T_5=T_3^5",
      },
      authoredExample: {
        prompt: "Three numbers in GP have product 216 and sum 26. Find them.",
        steps: [
          "The middle number is \\(\\sqrt[3]{216}=6\\).",
          "The others add to 20 and multiply to 36.",
        ],
        answer: "2, 6 and 18",
      },
      selfCheckExample: {
        prompt: "\\(T_1T_2T_3=125\\) and \\(T_1T_2T_3T_4T_5=1\\). Find \\(r\\).",
        steps: [
          "\\(T_2=5\\) and \\(T_3=1\\).",
        ],
        answer: "\\(\\dfrac15\\)",
      },
      practiceSet: [
        { prompt: "\\(T_2=7\\). \\(T_1T_2T_3\\)?", answer: "343" },
        { prompt: "\\(T_3=3\\). \\(T_1T_2\\cdots T_5\\)?", answer: "243" },
        { prompt: "\\(T_1T_2T_3T_4=81\\), positive terms. \\(T_2T_3\\)?", answer: "9" },
        { prompt: "\\(2,p,q,s,162\\) in GP. \\(q\\) (positive)?", answer: "18" },
      ],
      pyqExampleId: "ebab96ff-daee-4c08-8372-19d57f1c3ed6",
      traps: [
        {
          title: "Middle of five is the third",
          body: "The product of the first five terms gives \\(T_3\\), not \\(T_2\\). With \\(T_2\\) also given, the ratio is \\(\\dfrac{T_3}{T_2}\\).",
        },
        {
          title: "Four terms have no middle",
          body: "For four terms use the pair: \\(T_1T_4=T_2T_3\\). The product is the square of \\(T_2T_3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemss-condition",
      name: "When three numbers are in GP",
      intuition:
        "Equal ratios \\(\\dfrac ba=\\dfrac cb\\) give \\(b^2=ac\\). This one equation is enough to find an unknown, and it does not need \\(a\\) and \\(r\\) at all.",
      definition:
        "- \\(a,b,c\\) in GP: \\(b^2=ac\\). In AP: \\(2b=a+c\\).\n" +
        "- Four terms \\(a,x,y,b\\) in GP: \\(\\dfrac xa=\\dfrac yx=\\dfrac by\\), and \\((x+y)^2=(a+x)(y+b)\\).\n" +
        "- If the terms of a GP are raised to a power or inverted, the result is a GP again. Its ratio changes in the same way.",
      formula: {
        label: "GP condition",
        latex: "b^2=ac",
      },
      authoredExample: {
        prompt: "\\(k-2,\\ k+4,\\ k+16\\) are the first three terms of a GP. Find \\(k\\) and the ratio.",
        steps: [
          "\\((k+4)^2=(k-2)(k+16)\\).",
          "\\(8k+16=14k-32\\), so \\(k=8\\).",
          "Terms: \\(6,12,24\\).",
        ],
        answer: "\\(k=8\\), ratio 2",
      },
      selfCheckExample: {
        prompt: "\\(a,b,c\\) are in GP with ratio 3. What is the ratio of \\(\\dfrac{1}{a^2},\\dfrac{1}{b^2},\\dfrac{1}{c^2}\\)?",
        steps: [
          "Squares: ratio 9. Inverses: ratio \\(\\dfrac19\\).",
        ],
        answer: "\\(\\dfrac19\\)",
      },
      practiceSet: [
        { prompt: "\\(4,x,9\\) in GP with \\(x>0\\). \\(x\\)?", answer: "6" },
        { prompt: "\\(x,10,20\\) in GP. \\(x\\)?", answer: "5" },
        { prompt: "\\(a,b,c\\) in GP. \\(\\dfrac{b}{a}\\cdot\\dfrac{b}{c}\\)?", answer: "1" },
        { prompt: "Is \\(5,5,5\\) a GP?", answer: "Yes, with ratio 1" },
      ],
      pyqExampleId: "9d472826-af43-448f-b304-f90be8f8aaab",
      traps: [
        {
          title: "Each root is a separate GP",
          body: "A quadratic for \\(k\\) gives two progressions with two different ratios. If the question asks for possible values, both belong in the answer.",
        },
        {
          title: "Equal numbers still count",
          body: "\\(2,2,2\\) is both an AP and a GP. KEAM used this: a sum of squares equal to 0 made all three numbers 2.",
        },
      ],
    },
  ],
};
