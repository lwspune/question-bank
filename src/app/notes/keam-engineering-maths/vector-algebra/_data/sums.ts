import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_VA_SUMS_NOTE: SubtopicNote = {
  subtopicName: "Lengths of Sums and Products of Sums",
  title: "Lengths of Sums and Products of Sums",
  oneLineDefinition:
    "Squaring a sum of vectors to link its length with the dot products inside it.",
  whyItMatters:
    "20 questions, 9 of them in 2025. No components are needed for most of them, only the three numbers in the square.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemva-square",
      name: "Square the sum",
      intuition:
        "A vector's dot product with itself is its length squared. So squaring \\(\\vec a+\\vec b\\) works like ordinary algebra, with \\(\\vec a\\cdot\\vec b\\) as the middle term.",
      definition:
        "- \\(|\\vec a\\pm\\vec b|^2=|\\vec a|^2+|\\vec b|^2\\pm2|\\vec a||\\vec b|\\cos\\theta\\).\n" +
        "- \\(|\\vec a+\\vec b|^2-|\\vec a-\\vec b|^2=4\\,\\vec a\\cdot\\vec b\\).\n" +
        "- For unit vectors \\(|\\vec a-\\vec b|^2=2-2\\cos\\theta\\).\n" +
        "- If \\(\\vec b=\\vec a+\\vec c\\), square it in this form and the angle appears.",
      visualizationSlug: "parallelogram-diagonals",
      formula: {
        label: "Length of a sum",
        latex: "|\\vec a+\\vec b|^2=|\\vec a|^2+|\\vec b|^2+2\\,\\vec a\\cdot\\vec b",
      },
      authoredExample: {
        prompt: "\\(|\\vec a|=3\\), \\(|\\vec b|=5\\) and \\(|\\vec a+\\vec b|=7\\). Find the angle between \\(\\vec a\\) and \\(\\vec b\\).",
        steps: [
          "\\(49=9+25+30\\cos\\theta\\).",
          "\\(\\cos\\theta=\\dfrac12\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\vec a\\) and \\(\\vec b\\) are unit vectors with \\(|\\vec a-\\vec b|=\\sqrt3\\). Find \\(\\theta\\).",
        steps: [
          "\\(2-2\\cos\\theta=3\\), so \\(\\cos\\theta=-\\dfrac12\\).",
        ],
        answer: "\\(120^\\circ\\)",
      },
      practiceSet: [
        { prompt: "\\(|\\vec a|=3\\), \\(|\\vec b|=4\\), \\(\\vec a\\perp\\vec b\\). \\(|\\vec a+\\vec b|\\)?", answer: "5" },
        { prompt: "\\(|\\vec a|=|\\vec b|=2\\), angle \\(60^\\circ\\). \\(|\\vec a+\\vec b|\\)?", answer: "\\(2\\sqrt3\\)" },
        { prompt: "Unit vectors, \\(|\\vec a+\\vec b|=1\\). \\(\\theta\\)?", answer: "\\(120^\\circ\\)" },
        { prompt: "\\(|\\vec a+\\vec b|=5\\), \\(|\\vec a-\\vec b|=3\\). \\(\\vec a\\cdot\\vec b\\)?", answer: "4" },
      ],
      pyqExampleId: "5f81db72-a24a-41b7-bd3f-65a951766e6a",
      traps: [
        {
          title: "Do not add the lengths",
          body: "\\(|\\vec a+\\vec b|\\) equals \\(|\\vec a|+|\\vec b|\\) only when they point the same way. For 5 and 10 at \\(60^\\circ\\) it is \\(5\\sqrt7\\), and KEAM printed 15.",
        },
        {
          title: "Angles from an axis",
          body: "If two vectors make \\(25^\\circ\\) and \\(85^\\circ\\) with the same axis, the angle between them is the difference, \\(60^\\circ\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemva-difference",
      name: "Product of a sum and a difference",
      intuition:
        "The cross terms cancel, so \\((\\vec p+\\vec q)\\cdot(\\vec p-\\vec q)\\) is a difference of two squared lengths. Look for this shape even when the brackets hold three vectors.",
      definition:
        "- \\((\\vec p+\\vec q)\\cdot(\\vec p-\\vec q)=|\\vec p|^2-|\\vec q|^2\\).\n" +
        "- If \\(\\vec p+\\vec q\\perp\\vec p-\\vec q\\), then \\(|\\vec p|=|\\vec q|\\).\n" +
        "- \\((m\\vec a)\\cdot(n\\vec b)=mn\\,(\\vec a\\cdot\\vec b)\\).\n" +
        "- \\(\\vec a=\\dfrac12\\left[(\\vec a+\\vec b)+(\\vec a-\\vec b)\\right]\\).",
      formula: {
        label: "Difference of squares",
        latex: "(\\vec p+\\vec q)\\cdot(\\vec p-\\vec q)=|\\vec p|^2-|\\vec q|^2",
      },
      authoredExample: {
        prompt: "\\(\\vec a+\\vec b=6\\hat i+\\lambda\\hat j+2\\hat k\\) and \\(\\vec a-\\vec b=2\\hat i+4\\hat j-\\lambda\\hat k\\) are perpendicular. Find \\(\\vec a\\).",
        steps: [
          "\\(12+4\\lambda-2\\lambda=0\\), so \\(\\lambda=-6\\).",
          "Add: \\(2\\vec a=8\\hat i-2\\hat j+8\\hat k\\).",
        ],
        answer: "\\(4\\hat i-\\hat j+4\\hat k\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\vec a\\) and \\(\\vec b\\) are unit vectors at \\(60^\\circ\\). Find \\(|\\vec a-(\\vec a\\cdot\\vec b)\\vec b|^2\\).",
        steps: [
          "It is \\(1-2\\cos^2\\theta+\\cos^2\\theta=\\sin^2\\theta\\).",
        ],
        answer: "\\(\\dfrac34\\)",
      },
      practiceSet: [
        { prompt: "\\(|\\vec a|=5\\), \\(|\\vec b|=2\\). \\((\\vec a+\\vec b)\\cdot(\\vec a-\\vec b)\\)?", answer: "21" },
        { prompt: "\\(\\vec a\\cdot\\vec b=3\\). \\((2\\vec a)\\cdot(5\\vec b)\\)?", answer: "30" },
        { prompt: "\\(|\\vec a|=2\\), \\(|\\vec b|=1\\). \\((\\vec a+2\\vec b)\\cdot(\\vec a-2\\vec b)\\)?", answer: "0" },
        { prompt: "\\(|\\vec a|=|\\vec b|\\). Angle between \\(\\vec a+\\vec b\\) and \\(\\vec a-\\vec b\\)?", answer: "\\(90^\\circ\\)" },
      ],
      pyqExampleId: "3ac3f20f-7382-49c7-96c1-d4c0c65f5a5b",
      traps: [
        {
          title: "Square the coefficients",
          body: "\\((2\\vec a+3\\vec b)\\cdot(2\\vec a-3\\vec b)=4|\\vec a|^2-9|\\vec b|^2\\). Both the number and the length are squared.",
        },
        {
          title: "Two factors, two multipliers",
          body: "\\((3\\vec a)\\cdot(3\\vec b)=9\\,\\vec a\\cdot\\vec b\\). KEAM printed the value with a single 3 as option A.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemva-closed",
      name: "Three vectors that add to zero",
      intuition:
        "Squaring \\(\\vec a+\\vec b+\\vec c\\) gives the three squares plus twice the three dot products. If the sum is zero, the dot products are fixed by the lengths alone.",
      definition:
        "- \\(|\\vec a+\\vec b+\\vec c|^2=|\\vec a|^2+|\\vec b|^2+|\\vec c|^2+2(\\vec a\\cdot\\vec b+\\vec b\\cdot\\vec c+\\vec c\\cdot\\vec a)\\).\n" +
        "- Sides of a triangle taken in order add to \\(\\vec0\\).\n" +
        "- If each vector is perpendicular to the sum of the other two, the three dot products add to 0.",
      formula: {
        label: "Square of three vectors",
        latex: "|\\vec a+\\vec b+\\vec c|^2=\\sum|\\vec a|^2+2\\sum\\vec a\\cdot\\vec b",
      },
      authoredExample: {
        prompt: "\\(\\vec a+\\vec b+\\vec c=\\vec0\\), with lengths 2, 3 and 4. Find \\(\\vec a\\cdot\\vec b+\\vec b\\cdot\\vec c+\\vec c\\cdot\\vec a\\) and \\(\\vec a\\cdot\\vec b\\).",
        steps: [
          "\\(4+9+16+2S=0\\), so \\(S=-\\dfrac{29}{2}\\).",
          "\\(|\\vec a+\\vec b|^2=|\\vec c|^2\\): \\(4+9+2\\,\\vec a\\cdot\\vec b=16\\).",
        ],
        answer: "\\(-\\dfrac{29}{2}\\) and \\(\\dfrac32\\)",
      },
      selfCheckExample: {
        prompt: "Lengths 1, 2, 2, and each vector is perpendicular to the sum of the other two. Find \\(|\\vec a+\\vec b+\\vec c|\\).",
        steps: [
          "The dot products add to 0.",
          "\\(\\sqrt{1+4+4}\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Three unit vectors add to \\(\\vec0\\). Sum of the dot products?", answer: "\\(-\\dfrac32\\)" },
        { prompt: "Lengths 1, 1, \\(\\sqrt2\\), sum \\(\\vec0\\). Sum of the dot products?", answer: "\\(-2\\)" },
        { prompt: "Three mutually perpendicular vectors of lengths 2, 3, 6. \\(|\\vec a+\\vec b+\\vec c|\\)?", answer: "7" },
        { prompt: "\\(\\vec a+\\vec b=-\\vec c\\). \\(|\\vec a+\\vec b|\\)?", answer: "\\(|\\vec c|\\)" },
      ],
      pyqExampleId: "f517b3c6-32f6-4bc5-9ef5-cd7a068732a6",
      traps: [
        {
          title: "Halve at the end",
          body: "\\(2S=-50\\) gives \\(S=-25\\). Stopping at the double is a common slip, so write the factor 2 outside the bracket.",
        },
        {
          title: "Negative sum, positive modulus",
          body: "In 2024 KEAM asked for the sum and the answer was \\(-25\\). In 2026 it put a modulus around the same sum, and the answer was 25.",
        },
      ],
    },
  ],
};
